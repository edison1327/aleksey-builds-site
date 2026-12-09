import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { logAction } from "@/lib/auditLog";
import { Loader2 } from "lucide-react";
import { PANEL_QUOTE_TYPES, buildPanelQuoteMessage, rentalDays, type PanelQuoteType } from "@/lib/quoteMessage";
import {
  DEFAULT_HOURS_PER_DAY,
  computeQuotePrice,
  formatPEN,
  rateUnitLabel,
  type ExcavatorRate,
} from "@/lib/excavatorPricing";

const NO_RATE = "none";

const schema = z
  .object({
    name: z.string().trim().min(1, "El nombre es requerido").max(100, "Máximo 100 caracteres"),
    email: z.string().trim().email("Correo no válido").max(255, "Máximo 255 caracteres"),
    phone: z.string().trim().max(20, "Máximo 20 caracteres"),
    item: z.string().trim().min(1, "Indica el equipo o servicio").max(150, "Máximo 150 caracteres"),
    company: z.string().trim().max(150, "Máximo 150 caracteres"),
    projectLocation: z.string().trim().max(200, "Máximo 200 caracteres"),
    notes: z.string().trim().max(1000, "Máximo 1000 caracteres"),
    startDate: z.string(),
    endDate: z.string(),
  })
  .refine((v) => !v.startDate || !v.endDate || v.endDate >= v.startDate, {
    path: ["endDate"],
    message: "La fecha fin no puede ser anterior al inicio",
  });

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  item: "",
  company: "",
  projectLocation: "",
  notes: "",
  startDate: "",
  endDate: "",
};

interface AdminQuoteFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

/** Lets the team register a quote received by phone, WhatsApp or in person; it lands in Cotizaciones as "Pendiente". */
const AdminQuoteForm = ({ open, onOpenChange, onCreated }: AdminQuoteFormProps) => {
  const [type, setType] = useState<PanelQuoteType>("machinery");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [rates, setRates] = useState<ExcavatorRate[]>([]);
  const [includesIgv, setIncludesIgv] = useState(false);
  const [rateId, setRateId] = useState(NO_RATE);
  const [hoursPerDay, setHoursPerDay] = useState(String(DEFAULT_HOURS_PER_DAY));
  const { toast } = useToast();
  const { user } = useAuth();

  // Price list and IGV setting, to preview the total; the database computes the stored one.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    supabase
      .from("excavator_rates")
      .select("*")
      .order("sort_order")
      .then(({ data }) => {
        if (!cancelled) setRates(((data as ExcavatorRate[] | null) ?? []).filter((r) => r.is_active));
      });
    supabase
      .from("site_settings")
      .select("*")
      .order("created_at")
      .then(({ data }) => {
        const row = (data as { excavator_prices_include_igv?: boolean }[] | null)?.[0];
        if (!cancelled) setIncludesIgv(Boolean(row?.excavator_prices_include_igv));
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const rate = type === "machinery" ? rates.find((r) => r.id === rateId) : undefined;
  const days = rentalDays(form.startDate, form.endDate);
  const pricePreview = rate
    ? computeQuotePrice({ unit: rate.unit, rate: Number(rate.rate), days, hoursPerDay: Number(hoursPerDay), includesIgv })
    : null;

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const table = PANEL_QUOTE_TYPES.find((t) => t.value === type)!.table;
    const column = table === "services" ? "title" : "name";
    supabase
      .from(table)
      .select("*")
      .order(column)
      .then(({ data }) => {
        if (cancelled) return;
        const names = ((data as Record<string, unknown>[] | null) ?? [])
          .map((row) => String(row[column] ?? row.name ?? row.title ?? "").trim())
          .filter(Boolean);
        setSuggestions(Array.from(new Set(names)));
      });
    return () => {
      cancelled = true;
    };
  }, [open, type]);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((err) => {
        const key = String(err.path[0]);
        if (!next[key]) next[key] = err.message;
      });
      setErrors(next);
      return;
    }
    if (rate && !pricePreview) {
      setErrors({
        price: days > 0 ? "Las horas por día deben estar entre 1 y 24." : "Indica las fechas de inicio y fin para calcular el total.",
      });
      return;
    }

    setIsSaving(true);
    try {
      const v = parsed.data;
      const { data, error } = await supabase
        .from("contact_messages")
        .insert({
          name: v.name,
          email: v.email,
          phone: v.phone || null,
          status: "pending",
          message: buildPanelQuoteMessage({
            type,
            item: v.item,
            startDate: v.startDate,
            endDate: v.endDate,
            company: v.company,
            projectLocation: v.projectLocation,
            notes: v.notes,
            registeredBy: user?.email ?? undefined,
          }),
          ...(rate
            ? {
                quote_rate_id: rate.id,
                quote_days: days,
                quote_hours_per_day: rate.unit === "hour" ? Number(hoursPerDay) : null,
              }
            : {}),
        })
        .select("id")
        .maybeSingle();
      if (error) throw error;

      if (data?.id) logAction("create", "contact_messages", data.id);
      // The quote is saved either way; the email to the client is a courtesy that may fail.
      let emailed = false;
      if (data?.id) {
        const { error: mailError } = await supabase.functions.invoke("send-quote-status-email", {
          body: { messageId: data.id },
        });
        emailed = !mailError;
      }
      toast({
        title: "Cotización registrada",
        description: emailed
          ? "Ya aparece en la lista como Pendiente y se envió un correo al cliente."
          : "Ya aparece en la lista como Pendiente. No se pudo enviar el correo al cliente.",
      });
      setForm(EMPTY);
      setErrors({});
      setRateId(NO_RATE);
      setHoursPerDay(String(DEFAULT_HOURS_PER_DAY));
      onCreated();
      onOpenChange(false);
    } catch (err) {
      console.error("Error creating quote:", err);
      toast({
        title: "No se pudo registrar la cotización",
        description: err instanceof Error ? err.message : (err as { message?: string })?.message ?? "",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const field = (key: keyof typeof EMPTY, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={`quote-${key}`}>{label}</Label>
      <Input
        id={`quote-${key}`}
        value={form[key]}
        onChange={set(key)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `quote-${key}-error` : undefined}
        {...props}
      />
      {errors[key] && (
        <p id={`quote-${key}-error`} className="text-xs text-destructive">
          {errors[key]}
        </p>
      )}
    </div>
  );

  const itemLabel = type === "service" ? "Servicio solicitado *" : "Equipo solicitado *";

  return (
    <Dialog open={open} onOpenChange={(next) => !isSaving && onOpenChange(next)}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nueva cotización</DialogTitle>
          <DialogDescription>
            Registra una solicitud recibida por teléfono, WhatsApp o en persona. Se guarda en Cotizaciones con el mismo
            seguimiento de estados y comentarios.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-5" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            {field("name", "Nombre del cliente *", { maxLength: 100, autoComplete: "off" })}
            {field("email", "Correo *", { type: "email", maxLength: 255, autoComplete: "off" })}
            {field("phone", "Teléfono", { type: "tel", maxLength: 20, autoComplete: "off" })}
            {field("company", "Empresa", { maxLength: 150, autoComplete: "off" })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="quote-type">Tipo de cotización *</Label>
              <Select value={type} onValueChange={(value) => setType(value as PanelQuoteType)}>
                <SelectTrigger id="quote-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PANEL_QUOTE_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              {field("item", itemLabel, {
                maxLength: 150,
                list: "quote-item-suggestions",
                placeholder: "Escribe o elige de la lista",
                autoComplete: "off",
              })}
              <datalist id="quote-item-suggestions">
                {suggestions.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </div>
            {field("startDate", "Fecha de inicio", { type: "date" })}
            {field("endDate", "Fecha de fin", { type: "date", min: form.startDate || undefined })}
          </div>

          {type === "machinery" && rates.length > 0 && (
            <div className="rounded-lg border p-4 space-y-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="quote-rate">Tipo de excavadora (precio)</Label>
                  <Select
                    value={rateId}
                    onValueChange={(value) => {
                      setRateId(value);
                      setErrors((prev) => ({ ...prev, price: "" }));
                    }}
                  >
                    <SelectTrigger id="quote-rate">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={NO_RATE}>Sin precio por ahora</SelectItem>
                      {rates.map((r) => (
                        <SelectItem key={r.id} value={r.id}>
                          {r.name} · {formatPEN(Number(r.rate))} {rateUnitLabel(r.unit)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {rate?.unit === "hour" && (
                  <div className="space-y-1.5">
                    <Label htmlFor="quote-hours">Horas por día</Label>
                    <Input
                      id="quote-hours"
                      type="number"
                      inputMode="decimal"
                      min={1}
                      max={24}
                      step={0.5}
                      value={hoursPerDay}
                      onChange={(e) => {
                        setHoursPerDay(e.target.value);
                        setErrors((prev) => ({ ...prev, price: "" }));
                      }}
                    />
                  </div>
                )}
              </div>
              {rate && (
                <p className="text-sm" aria-live="polite">
                  {pricePreview ? (
                    <>
                      Total{pricePreview.tax == null ? " (IGV incluido)" : " con IGV"}:{" "}
                      <span className="font-semibold text-primary">{formatPEN(pricePreview.total)}</span>
                      <span className="text-muted-foreground">
                        {" "}· {days} día{days > 1 ? "s" : ""}
                        {pricePreview.tax != null && ` · subtotal ${formatPEN(pricePreview.subtotal)}`}
                      </span>
                    </>
                  ) : (
                    <span className="text-muted-foreground">Indica las fechas de inicio y fin para ver el total.</span>
                  )}
                </p>
              )}
              {errors.price && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.price}
                </p>
              )}
            </div>
          )}

          {field("projectLocation", "Ubicación del proyecto", { maxLength: 200, autoComplete: "off" })}

          <div className="space-y-1.5">
            <Label htmlFor="quote-notes">Detalle de la solicitud</Label>
            <Textarea
              id="quote-notes"
              rows={4}
              maxLength={1000}
              value={form.notes}
              onChange={set("notes")}
              aria-invalid={Boolean(errors.notes)}
              placeholder="Lo que pidió el cliente, cantidades, condiciones..."
            />
            {errors.notes && <p className="text-xs text-destructive">{errors.notes}</p>}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSaving}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Guardar cotización
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AdminQuoteForm;

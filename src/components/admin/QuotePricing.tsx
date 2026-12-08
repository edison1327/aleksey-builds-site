import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import QuotePriceSummary from "@/components/QuotePriceSummary";
import { useToast } from "@/hooks/use-toast";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { logAction } from "@/lib/auditLog";
import {
  DEFAULT_HOURS_PER_DAY,
  MAX_QUOTE_DAYS,
  QUOTE_PRICE_COLUMNS,
  computeQuotePrice,
  formatPEN,
  quoteDaysFromMessage,
  rateUnitLabel,
  type ExcavatorRate,
  type StoredQuotePrice,
} from "@/lib/excavatorPricing";

const NONE = "none";

interface QuotePricingProps {
  quote: StoredQuotePrice & { id: string; message: string };
  onSaved: (price: StoredQuotePrice) => void;
}

/** Lets the team choose the excavator type and days of a quote; the database computes and stores the total. */
const QuotePricing = ({ quote, onSaved }: QuotePricingProps) => {
  const { toast } = useToast();
  const { data: settings } = useSiteSettings();
  const [rateId, setRateId] = useState(NONE);
  const [days, setDays] = useState("");
  const [hours, setHours] = useState(String(DEFAULT_HOURS_PER_DAY));
  const [saving, setSaving] = useState(false);

  const { data: rates = [] } = useQuery({
    queryKey: ["excavator-rates"],
    queryFn: async () => {
      const { data, error } = await supabase.from("excavator_rates").select("*").order("sort_order").order("name");
      if (error) throw error;
      return (data ?? []) as ExcavatorRate[];
    },
  });

  useEffect(() => {
    setRateId(quote.quote_rate_id ?? NONE);
    setDays(String(quote.quote_days ?? (quoteDaysFromMessage(quote.message) || "")));
    setHours(String(quote.quote_hours_per_day ?? DEFAULT_HOURS_PER_DAY));
    // Only when another quote is opened; saving must not reset what is on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quote.id]);

  // An inactive type stays selectable only for the quote that already uses it.
  const options = rates.filter((r) => r.is_active || r.id === quote.quote_rate_id);
  const rate = rates.find((r) => r.id === rateId);
  const preview = rate
    ? computeQuotePrice({
        unit: rate.unit,
        rate: Number(rate.rate),
        days: Number(days),
        hoursPerDay: Number(hours),
        includesIgv: Boolean(settings?.excavator_prices_include_igv),
      })
    : null;

  const save = async () => {
    if (rate && !preview) {
      toast({ title: "Revisa los días y las horas", description: `Los días van de 1 a ${MAX_QUOTE_DAYS} y las horas por día de 1 a 24.`, variant: "destructive" });
      return;
    }
    setSaving(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .update({
        quote_rate_id: rate ? rate.id : null,
        quote_days: rate ? Number(days) : null,
        quote_hours_per_day: rate && rate.unit === "hour" ? Number(hours) : null,
      })
      .eq("id", quote.id)
      .select(QUOTE_PRICE_COLUMNS)
      .single();
    setSaving(false);
    if (error) {
      toast({ title: "No se pudo calcular el total", description: error.message, variant: "destructive" });
      return;
    }
    logAction("update", "contact_messages", quote.id);
    onSaved(data as StoredQuotePrice);
    toast({
      title: rate ? "Total calculado" : "Precio quitado",
      description: rate ? "El cliente ya lo ve en Mis solicitudes." : undefined,
    });
  };

  return (
    <Card>
      <CardContent className="pt-4 space-y-4">
        <p className="text-xs font-semibold uppercase text-muted-foreground">Precio</p>
        <QuotePriceSummary price={quote} />
        {options.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aún no hay precios cargados. Agrégalos en "Precios de excavadoras" para calcular el total.
          </p>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-3">
                <Label htmlFor="pricing-rate">Tipo de excavadora</Label>
                <Select value={rateId} onValueChange={setRateId}>
                  <SelectTrigger id="pricing-rate"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NONE}>Sin precio</SelectItem>
                    {options.map((r) => (
                      <SelectItem key={r.id} value={r.id}>
                        {r.name} · {formatPEN(Number(r.rate))} {rateUnitLabel(r.unit)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {rate && (
                <div className="space-y-1.5">
                  <Label htmlFor="pricing-days">Días</Label>
                  <Input id="pricing-days" type="number" inputMode="numeric" min={1} max={MAX_QUOTE_DAYS} step={1}
                    value={days} onChange={(e) => setDays(e.target.value)} />
                </div>
              )}
              {rate?.unit === "hour" && (
                <div className="space-y-1.5">
                  <Label htmlFor="pricing-hours">Horas por día</Label>
                  <Input id="pricing-hours" type="number" inputMode="decimal" min={1} max={24} step={0.5}
                    value={hours} onChange={(e) => setHours(e.target.value)} />
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {rate
                  ? preview
                    ? <>Total con el precio actual: <span className="font-semibold text-foreground">{formatPEN(preview.total)}</span></>
                    : "Indica los días para ver el total."
                  : "Elige un tipo para calcular el total."}
              </p>
              <Button size="sm" onClick={save} disabled={saving || (!rate && !quote.quote_rate_id)}>
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {rate ? "Calcular y guardar" : "Quitar precio"}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default QuotePricing;

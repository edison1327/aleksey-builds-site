import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSiteSettings, useUpdateSiteSettings } from "@/hooks/useSiteSettings";
import { logAction } from "@/lib/auditLog";
import { RATE_UNITS, formatPEN, rateUnitLabel, type ExcavatorRate } from "@/lib/excavatorPricing";

interface Draft {
  id?: string;
  name: string;
  description: string;
  unit: string;
  rate: string;
  is_active: boolean;
  sort_order: number;
}

const EMPTY: Draft = { name: "", description: "", unit: "hour", rate: "", is_active: true, sort_order: 0 };

/** Panel screen for the price of each excavator type; quotes take their total from this list. */
const AdminExcavatorRates = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: settings } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");

  const { data: rates = [], isLoading, isError } = useQuery({
    queryKey: ["excavator-rates"],
    queryFn: async () => {
      const { data, error } = await supabase.from("excavator_rates").select("*").order("sort_order").order("name");
      if (error) throw error;
      return (data ?? []) as ExcavatorRate[];
    },
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["excavator-rates"] });
  const fail = (title: string) => (err: unknown) =>
    toast({ title, description: err instanceof Error ? err.message : (err as { message?: string })?.message ?? "", variant: "destructive" });

  const save = useMutation({
    mutationFn: async (d: Draft) => {
      const row = {
        name: d.name.trim(),
        description: d.description.trim() || null,
        unit: d.unit,
        rate: Number(d.rate),
        is_active: d.is_active,
        sort_order: d.sort_order,
      };
      const query = d.id
        ? supabase.from("excavator_rates").update(row).eq("id", d.id).select("id").single()
        : supabase.from("excavator_rates").insert(row).select("id").single();
      const { data, error } = await query;
      if (error) throw error;
      logAction(d.id ? "update" : "create", "excavator_rates", data.id);
    },
    onSuccess: () => {
      toast({ title: "Precio guardado" });
      setDraft(null);
      refresh();
    },
    onError: fail("No se pudo guardar el precio"),
  });

  const toggle = useMutation({
    mutationFn: async (rate: ExcavatorRate) => {
      const { error } = await supabase.from("excavator_rates").update({ is_active: !rate.is_active }).eq("id", rate.id);
      if (error) throw error;
    },
    onSuccess: refresh,
    onError: fail("No se pudo cambiar el estado"),
  });

  const remove = useMutation({
    mutationFn: async (rate: ExcavatorRate) => {
      const { error } = await supabase.from("excavator_rates").delete().eq("id", rate.id);
      if (error) throw error;
      logAction("delete", "excavator_rates", rate.id);
    },
    onSuccess: () => {
      toast({ title: "Tipo eliminado", description: "Las cotizaciones ya calculadas conservan su total." });
      refresh();
    },
    onError: fail("No se pudo eliminar"),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const rate = Number(draft.rate);
    if (!draft.name.trim()) return setError("Escribe el nombre del tipo de excavadora.");
    if (!(rate > 0) || rate > 1_000_000) return setError("El precio debe ser mayor que cero.");
    setError("");
    save.mutate(draft);
  };

  const edit = (rate: ExcavatorRate) => {
    setError("");
    setDraft({
      id: rate.id,
      name: rate.name,
      description: rate.description ?? "",
      unit: rate.unit,
      rate: String(rate.rate),
      is_active: rate.is_active,
      sort_order: rate.sort_order,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Precios de excavadoras</CardTitle>
            <CardDescription>
              Cada cotización toma de aquí el precio del tipo elegido y calcula sola el total. Cambiar un precio no altera
              las cotizaciones ya calculadas.
            </CardDescription>
          </div>
          <Button onClick={() => { setError(""); setDraft({ ...EMPTY, sort_order: rates.length }); }}>
            <Plus className="mr-1 h-4 w-4" /> Nuevo tipo
          </Button>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
          ) : isError ? (
            <p className="py-10 text-center text-sm text-destructive">No se pudieron cargar los precios. Recarga la página.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipo de excavadora</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rates.map((rate) => (
                  <TableRow key={rate.id}>
                    <TableCell>
                      <p className="font-medium">{rate.name}</p>
                      {rate.description && <p className="text-xs text-muted-foreground">{rate.description}</p>}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{formatPEN(Number(rate.rate))} {rateUnitLabel(rate.unit)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={rate.is_active}
                          onCheckedChange={() => toggle.mutate(rate)}
                          aria-label={`Ofrecer ${rate.name} en las cotizaciones`}
                        />
                        <Badge variant={rate.is_active ? "default" : "secondary"}>{rate.is_active ? "Activo" : "Oculto"}</Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <Button size="sm" variant="outline" onClick={() => edit(rate)}>
                        <Pencil className="mr-1 h-3.5 w-3.5" /> Editar
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="ml-1"
                        aria-label={`Eliminar ${rate.name}`}
                        onClick={() => { if (window.confirm(`¿Eliminar "${rate.name}" de la lista de precios?`)) remove.mutate(rate); }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {rates.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                      Aún no hay precios. Agrega el primer tipo de excavadora para que las cotizaciones calculen su total.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">IGV</CardTitle>
          <CardDescription>Se aplica a las cotizaciones que se calculen desde ahora.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Switch
            id="rates-include-igv"
            checked={Boolean(settings?.excavator_prices_include_igv)}
            disabled={!settings || updateSettings.isPending}
            onCheckedChange={(checked) =>
              updateSettings.mutate(
                { excavator_prices_include_igv: checked },
                {
                  onSuccess: () => toast({ title: checked ? "Los precios ya incluyen IGV" : "Se sumará 18% de IGV al total" }),
                  onError: fail("No se pudo guardar"),
                },
              )
            }
          />
          <Label htmlFor="rates-include-igv" className="cursor-pointer">
            Los precios de la lista ya incluyen IGV
            <span className="block text-xs font-normal text-muted-foreground">
              Si está apagado, cada cotización suma 18% de IGV al subtotal.
            </span>
          </Label>
        </CardContent>
      </Card>

      <Dialog open={!!draft} onOpenChange={(open) => !open && !save.isPending && setDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Editar tipo de excavadora" : "Nuevo tipo de excavadora"}</DialogTitle>
            <DialogDescription>El precio se usa para calcular el total de las cotizaciones.</DialogDescription>
          </DialogHeader>
          {draft && (
            <form onSubmit={submit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="rate-name">Nombre *</Label>
                <Input id="rate-name" maxLength={80} value={draft.name} placeholder="Ej.: Excavadora sobre orugas 20 t"
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="rate-unit">Se cobra *</Label>
                  <Select value={draft.unit} onValueChange={(unit) => setDraft({ ...draft, unit })}>
                    <SelectTrigger id="rate-unit"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {RATE_UNITS.map((u) => <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="rate-price">Precio en soles *</Label>
                  <Input id="rate-price" type="number" inputMode="decimal" min="0" step="0.01" value={draft.rate}
                    onChange={(e) => setDraft({ ...draft, rate: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rate-description">Descripción</Label>
                <Textarea id="rate-description" rows={2} maxLength={300} value={draft.description}
                  placeholder="Opcional: capacidad, si incluye operador, combustible..."
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              </div>
              <div className="flex items-center gap-3">
                <Switch id="rate-active" checked={draft.is_active} onCheckedChange={(is_active) => setDraft({ ...draft, is_active })} />
                <Label htmlFor="rate-active" className="cursor-pointer">Ofrecer en las cotizaciones</Label>
              </div>
              {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={() => setDraft(null)} disabled={save.isPending}>Cancelar</Button>
                <Button type="submit" disabled={save.isPending}>
                  {save.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Guardar
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminExcavatorRates;

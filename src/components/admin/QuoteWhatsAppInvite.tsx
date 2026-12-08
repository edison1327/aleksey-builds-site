import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Copy, ExternalLink, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import {
  QUOTE_INVITE_INTRO,
  prefilledQuoteFormUrl,
  quoteInviteMessage,
  whatsappDigits,
  whatsappInviteLink,
} from "@/lib/quoteMessage";

interface QuoteWhatsAppInviteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EMPTY = { name: "", email: "", phone: "", company: "", projectLocation: "", notes: "" };
type EquipmentType = "none" | "maquinaria" | "vehiculo";

/**
 * Prepares the public quote form for one client: the team writes what it already knows, and the link opens
 * the form with that data in place so the client only reviews it and sends it from their phone.
 */
const QuoteWhatsAppInvite = ({ open, onOpenChange }: QuoteWhatsAppInviteProps) => {
  const { data: settings } = useSiteSettings();
  const { toast } = useToast();
  const siteUrl = settings?.site_url?.trim() || window.location.origin;
  const [form, setForm] = useState(EMPTY);
  const [equipmentType, setEquipmentType] = useState<EquipmentType>("none");
  const [equipmentId, setEquipmentId] = useState("");
  const [intro, setIntro] = useState(QUOTE_INVITE_INTRO);

  useEffect(() => {
    if (open) {
      setForm(EMPTY);
      setEquipmentType("none");
      setEquipmentId("");
      setIntro(QUOTE_INVITE_INTRO);
    }
  }, [open]);

  // Same catalogue the public form offers, so the chosen equipment can be preselected there.
  const { data: equipment = [] } = useQuery({
    queryKey: ["quote-invite-equipment", equipmentType],
    enabled: open && equipmentType !== "none",
    queryFn: async () => {
      const { data, error } = await supabase
        .from(equipmentType === "vehiculo" ? "vehicles" : "machinery")
        .select("id, name")
        .eq("is_active", true)
        .eq("is_available", true)
        .order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const link = prefilledQuoteFormUrl(siteUrl, {
    ...form,
    equipmentType: equipmentType === "none" ? undefined : equipmentType,
    equipmentId,
  });
  // The same link on this address, to review it without leaving the panel's site.
  const previewLink = prefilledQuoteFormUrl(window.location.origin, {
    ...form,
    equipmentType: equipmentType === "none" ? undefined : equipmentType,
    equipmentId,
  });
  const phoneInvalid = form.phone.trim() !== "" && !whatsappDigits(form.phone);
  const canSend = intro.trim() !== "" && !phoneInvalid;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      toast({ title: "Enlace copiado" });
    } catch {
      toast({ title: "No se pudo copiar el enlace", variant: "destructive" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Enviar formulario por WhatsApp</DialogTitle>
          <DialogDescription>
            Completa lo que ya sepas del cliente: el enlace abre el formulario de cotización con esos datos escritos.
            El cliente solo revisa, completa lo que falte y envía; la solicitud llega a Cotizaciones.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="invite-name">Nombre del cliente</Label>
              <Input id="invite-name" maxLength={100} value={form.name} onChange={set("name")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-company">Empresa</Label>
              <Input id="invite-company" maxLength={100} value={form.company} onChange={set("company")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-email">Correo</Label>
              <Input id="invite-email" type="email" maxLength={255} value={form.email} onChange={set("email")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-phone">Teléfono (WhatsApp)</Label>
              <Input
                id="invite-phone"
                type="tel"
                inputMode="tel"
                maxLength={20}
                placeholder="987 654 321"
                value={form.phone}
                onChange={set("phone")}
                aria-invalid={phoneInvalid}
                aria-describedby="invite-phone-help"
              />
              <p id="invite-phone-help" className={`text-xs ${phoneInvalid ? "text-destructive" : "text-muted-foreground"}`}>
                {phoneInvalid
                  ? "El número parece incompleto."
                  : "Vacío: WhatsApp te deja elegir el contacto. A los celulares de 9 dígitos se les agrega +51."}
              </p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-type">Tipo de equipo</Label>
              <Select
                value={equipmentType}
                onValueChange={(value) => {
                  setEquipmentType(value as EquipmentType);
                  setEquipmentId("");
                }}
              >
                <SelectTrigger id="invite-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Que lo elija el cliente</SelectItem>
                  <SelectItem value="maquinaria">Maquinaria</SelectItem>
                  <SelectItem value="vehiculo">Vehículo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-equipment">Equipo</Label>
              <Select value={equipmentId} onValueChange={setEquipmentId} disabled={equipmentType === "none" || equipment.length === 0}>
                <SelectTrigger id="invite-equipment">
                  <SelectValue
                    placeholder={
                      equipmentType === "none" ? "Elige primero el tipo" : equipment.length === 0 ? "Sin equipos disponibles" : "Selecciona un equipo"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {equipment.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-location">Ubicación del proyecto</Label>
            <Input id="invite-location" maxLength={200} value={form.projectLocation} onChange={set("projectLocation")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-notes">Detalle de la solicitud</Label>
            <Textarea id="invite-notes" rows={2} maxLength={500} value={form.notes} onChange={set("notes")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-message">Mensaje de WhatsApp</Label>
            <Textarea id="invite-message" rows={3} maxLength={500} value={intro} onChange={(e) => setIntro(e.target.value)} />
            <p className="text-xs text-muted-foreground">El enlace se agrega al final del mensaje:</p>
            <p className="break-all rounded-md bg-muted/60 px-3 py-2 text-xs" data-testid="invite-link">
              {link}
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={copyLink}>
              <Copy className="mr-2 h-4 w-4" />
              Copiar enlace
            </Button>
            <Button asChild variant="outline">
              <a href={previewLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Ver como cliente
              </a>
            </Button>
          </div>
          {canSend ? (
            <Button asChild>
              <a
                href={whatsappInviteLink(form.phone, quoteInviteMessage(intro, link))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenChange(false)}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Abrir WhatsApp
              </a>
            </Button>
          ) : (
            <Button disabled>
              <MessageCircle className="mr-2 h-4 w-4" />
              Abrir WhatsApp
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default QuoteWhatsAppInvite;

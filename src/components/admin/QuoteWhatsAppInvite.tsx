import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { defaultQuoteInvite, whatsappDigits, whatsappInviteLink } from "@/lib/quoteMessage";

interface QuoteWhatsAppInviteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Opens WhatsApp with a message that carries the public quote form, so the client fills it in on their phone. */
const QuoteWhatsAppInvite = ({ open, onOpenChange }: QuoteWhatsAppInviteProps) => {
  const { data: settings } = useSiteSettings();
  const siteUrl = settings?.site_url?.trim() || window.location.origin;
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (open) {
      setPhone("");
      setMessage(defaultQuoteInvite(siteUrl));
    }
  }, [open, siteUrl]);

  const phoneInvalid = phone.trim() !== "" && !whatsappDigits(phone);
  const canSend = message.trim() !== "" && !phoneInvalid;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Enviar formulario por WhatsApp</DialogTitle>
          <DialogDescription>
            Se abre WhatsApp con el mensaje listo. El cliente toca el enlace, llena el formulario en su teléfono y la
            solicitud llega a Cotizaciones.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="invite-phone">Teléfono del cliente (opcional)</Label>
            <Input
              id="invite-phone"
              type="tel"
              inputMode="tel"
              maxLength={20}
              placeholder="987 654 321"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={phoneInvalid}
              aria-describedby="invite-phone-help"
            />
            <p id="invite-phone-help" className={`text-xs ${phoneInvalid ? "text-destructive" : "text-muted-foreground"}`}>
              {phoneInvalid
                ? "El número parece incompleto."
                : "Si lo dejas vacío, WhatsApp te deja elegir el contacto. A los celulares de 9 dígitos se les agrega +51."}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-message">Mensaje</Label>
            <Textarea
              id="invite-message"
              rows={5}
              maxLength={600}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          {canSend ? (
            <Button asChild>
              <a
                href={whatsappInviteLink(phone, message.trim())}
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

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Loader2, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useSiteSettings, useUpdateSiteSettings } from "@/hooks/useSiteSettings";
import { logAction } from "@/lib/auditLog";
import {
  CERTIFICATION_LABEL_MAX,
  CERTIFICATIONS_MAX,
  DEFAULT_PRIVACY_MARKDOWN,
  PRIVACY_MAX,
  normalizeCertifications,
  resolvePrivacyContent,
} from "@/lib/legalContent";

/** Panel screen for the privacy policy text and the certifications strip of the footer. */
const AdminLegalContent = () => {
  const { data: settings, isLoading } = useSiteSettings();
  const update = useUpdateSiteSettings();
  const { toast } = useToast();

  const [privacy, setPrivacy] = useState("");
  const [certifications, setCertifications] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);
  const [newCertification, setNewCertification] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Fill the form once; later refetches must not overwrite what is being typed.
  useEffect(() => {
    if (!settings || loaded) return;
    setPrivacy(resolvePrivacyContent(settings.privacy_content));
    setCertifications(normalizeCertifications(settings.certifications));
    setVisible(settings.certifications_visible !== false);
    setLoaded(true);
  }, [settings, loaded]);

  const savePrivacy = async () => {
    const text = privacy.trim();
    if (!text) {
      toast({ title: "Escribe el texto de la política", variant: "destructive" });
      return;
    }
    try {
      await update.mutateAsync({ privacy_content: text, privacy_updated_at: new Date().toISOString() });
      if (settings?.id) logAction("update", "site_settings", settings.id);
      toast({ title: "Política de privacidad guardada", description: "Ya se ve en la página de privacidad con la fecha de hoy." });
    } catch (err) {
      toast({ title: "No se pudo guardar la política", description: err instanceof Error ? err.message : "", variant: "destructive" });
    }
  };

  const addCertification = () => {
    const next = normalizeCertifications([...certifications, newCertification]);
    if (next.length === certifications.length) {
      toast({ title: "Esa certificación ya está en la lista o está vacía", variant: "destructive" });
      return;
    }
    setCertifications(next);
    setNewCertification("");
  };

  const saveCertifications = async () => {
    try {
      await update.mutateAsync({ certifications: normalizeCertifications(certifications), certifications_visible: visible });
      if (settings?.id) logAction("update", "site_settings", settings.id);
      toast({ title: "Certificaciones guardadas", description: "El pie de página ya muestra los cambios." });
    } catch (err) {
      toast({ title: "No se pudieron guardar las certificaciones", description: err instanceof Error ? err.message : "", variant: "destructive" });
    }
  };

  if (isLoading || !loaded) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Cargando…
      </div>
    );
  }

  const isFull = certifications.length >= CERTIFICATIONS_MAX;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Privacidad y certificaciones</h2>
        <p className="text-muted-foreground">Texto de la política de privacidad y franja de certificaciones del pie de página.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Certificaciones del pie de página</CardTitle>
          <CardDescription>
            Muestra solo las certificaciones que la empresa tiene vigentes. Con la lista vacía, la franja no aparece.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Switch id="certifications-visible" checked={visible} onCheckedChange={setVisible} />
            <Label htmlFor="certifications-visible">Mostrar la franja de certificaciones</Label>
          </div>

          {certifications.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay certificaciones en la lista.</p>
          ) : (
            <ul className="space-y-2">
              {certifications.map((label) => (
                <li key={label} className="flex items-center justify-between gap-3 rounded-md border px-3 py-2">
                  <span className="text-sm">{label}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Quitar ${label}`}
                    onClick={() => setCertifications(certifications.filter((item) => item !== label))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-1">
              <Label htmlFor="new-certification">Nueva certificación</Label>
              <Input
                id="new-certification"
                value={newCertification}
                maxLength={CERTIFICATION_LABEL_MAX}
                placeholder="Ej.: ISO 9001"
                disabled={isFull}
                onChange={(e) => setNewCertification(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCertification();
                  }
                }}
              />
            </div>
            <Button type="button" variant="outline" onClick={addCertification} disabled={isFull}>
              <Plus className="mr-2 h-4 w-4" /> Agregar
            </Button>
          </div>
          {isFull && <p className="text-xs text-muted-foreground">Máximo {CERTIFICATIONS_MAX} certificaciones.</p>}

          <Button onClick={saveCertifications} disabled={update.isPending}>
            <Save className="mr-2 h-4 w-4" /> Guardar certificaciones
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Política de privacidad</CardTitle>
          <CardDescription>
            Texto completo de la página de privacidad. Al guardar, la fecha de "Última actualización" pasa a ser la de hoy.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="privacy-content">Texto de la política</Label>
            <Textarea
              id="privacy-content"
              value={privacy}
              maxLength={PRIVACY_MAX}
              rows={22}
              className="font-mono text-sm"
              onChange={(e) => setPrivacy(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Para un título de sección empieza la línea con "## ", para una lista con "- ", y rodea un texto con ** para ponerlo en
              negrita. {privacy.length.toLocaleString("es-PE")} de {PRIVACY_MAX.toLocaleString("es-PE")} caracteres.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={savePrivacy} disabled={update.isPending}>
              <Save className="mr-2 h-4 w-4" /> Guardar política
            </Button>
            <Button type="button" variant="outline" onClick={() => setPrivacy(DEFAULT_PRIVACY_MARKDOWN)}>
              <RotateCcw className="mr-2 h-4 w-4" /> Restaurar texto original
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/privacidad" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> Ver página
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLegalContent;

import { useState, useEffect } from "react";
import { useSiteSettings, useUpdateSiteSettings } from "@/hooks/useSiteSettings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Save, ImageIcon, Sun, Moon, Layout } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import ImageUpload from "./ImageUpload";
import { publishFavicon } from "@/lib/faviconPublish";
import { Preloader } from "@/components/Preloader";
import {
  PRELOADER_DEFAULTS,
  PRELOADER_MAX_MS,
  PRELOADER_MIN_MS,
  PRELOADER_TEXT_MAX,
  clampPreloaderDuration,
} from "@/lib/preloaderSettings";

const AdminSiteSettings = () => {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();
  
  const [formData, setFormData] = useState({
    company_name: "",
    tagline: "",
    tagline_en: "",
    logo_url: "",
    logo_url_dark: "",
    footer_logo_url: "",
    footer_logo_url_dark: "",
    footer_description: "",
    footer_description_en: "",
    footer_copyright: "",
    footer_copyright_en: "",
    site_url: "",
    favicon_url: "",
    preloader_text: "",
    preloader_logo_url: "",
  });
  // Seconds, as typed; converted and limited when saving.
  const [preloaderSeconds, setPreloaderSeconds] = useState(String(PRELOADER_DEFAULTS.durationMs / 1000));
  const [previewing, setPreviewing] = useState(false);
  const preloaderMs = clampPreloaderDuration(parseFloat(preloaderSeconds.replace(",", ".")) * 1000);

  useEffect(() => {
    if (settings) {
      setFormData({
        company_name: settings.company_name || "",
        tagline: settings.tagline || "",
        tagline_en: settings.tagline_en || "",
        logo_url: settings.logo_url || "",
        logo_url_dark: settings.logo_url_dark || "",
        footer_logo_url: settings.footer_logo_url || "",
        footer_logo_url_dark: settings.footer_logo_url_dark || "",
        footer_description: settings.footer_description || "",
        footer_description_en: settings.footer_description_en || "",
        footer_copyright: settings.footer_copyright || "",
        footer_copyright_en: settings.footer_copyright_en || "",
        site_url: settings.site_url || "",
        favicon_url: settings.favicon_url || "",
        preloader_text: settings.preloader_text ?? "",
        preloader_logo_url: settings.preloader_logo_url || "",
      });
      setPreloaderSeconds(String(clampPreloaderDuration(settings.preloader_duration_ms) / 1000));
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // The icon is published before saving, so the tab and search engines never point at a missing image.
      if (formData.favicon_url && formData.favicon_url !== (settings?.favicon_url || "")) {
        await publishFavicon(formData.favicon_url);
      }
      await updateSettings.mutateAsync({
        ...formData,
        logo_url_dark: formData.logo_url_dark || null,
        footer_logo_url: formData.footer_logo_url || null,
        footer_logo_url_dark: formData.footer_logo_url_dark || null,
        site_url: formData.site_url || null,
        favicon_url: formData.favicon_url || null,
        preloader_text: formData.preloader_text.trim(),
        preloader_logo_url: formData.preloader_logo_url || null,
        preloader_duration_ms: preloaderMs,
      });
      setPreloaderSeconds(String(preloaderMs / 1000));
      toast.success("Configuración actualizada correctamente");
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error("Error al actualizar la configuración");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {previewing && (
        <Preloader
          override={{
            text: formData.preloader_text.trim(),
            logoUrl: formData.preloader_logo_url || null,
            durationMs: preloaderMs,
          }}
          onDone={() => setPreviewing(false)}
        />
      )}
      <Card className="border-none shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-t-xl">
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-primary" />
            Configuración del Sitio
          </CardTitle>
          <CardDescription>
            Gestiona los logos independientes y la información general del sitio
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Logos Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Layout className="h-5 w-5" /> Gestión de Logos Independientes
                </h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Navbar Logos */}
                <div className="space-y-6 p-6 border rounded-xl bg-muted/30 shadow-sm">
                  <h4 className="font-bold flex items-center gap-2 text-primary uppercase tracking-wider text-sm">
                    Logo del Menú Principal (Navbar)
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Sun className="h-4 w-4 text-orange-500" /> Modo Claro
                      </Label>
                      <ImageUpload
                        value={formData.logo_url}
                        onChange={(url) => setFormData({ ...formData, logo_url: url })}
                        folder="logos"
                        optimizeMaxDim={800}
                        fit="contain"
                        previewClassName="light bg-background"
                        hint="Mejor un PNG horizontal con fondo transparente."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Moon className="h-4 w-4 text-blue-400" /> Modo Oscuro
                      </Label>
                      <ImageUpload
                        value={formData.logo_url_dark}
                        onChange={(url) => setFormData({ ...formData, logo_url_dark: url })}
                        folder="logos"
                        optimizeMaxDim={800}
                        fit="contain"
                        previewClassName="dark bg-background"
                        hint="Mejor un PNG horizontal con fondo transparente."
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Logos */}
                <div className="space-y-6 p-6 border rounded-xl bg-muted/30 shadow-sm">
                  <h4 className="font-bold flex items-center gap-2 text-primary uppercase tracking-wider text-sm">
                    Logo del Pie de Página (Footer)
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Sun className="h-4 w-4 text-orange-500" /> Modo Claro
                      </Label>
                      <ImageUpload
                        value={formData.footer_logo_url}
                        onChange={(url) => setFormData({ ...formData, footer_logo_url: url })}
                        folder="logos"
                        optimizeMaxDim={800}
                        fit="contain"
                        previewClassName="light bg-secondary"
                        hint="Mejor un PNG horizontal con fondo transparente."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Moon className="h-4 w-4 text-blue-400" /> Modo Oscuro
                      </Label>
                      <ImageUpload
                        value={formData.footer_logo_url_dark}
                        onChange={(url) => setFormData({ ...formData, footer_logo_url_dark: url })}
                        folder="logos"
                        optimizeMaxDim={800}
                        fit="contain"
                        previewClassName="dark bg-secondary"
                        hint="Mejor un PNG horizontal con fondo transparente."
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* General Info Section */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-semibold border-b pb-2">Información General</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company_name">Nombre de la Empresa</Label>
                  <Input
                    id="company_name"
                    value={formData.company_name}
                    onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                    placeholder="ALEKSEY"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="site_url">URL del Sitio (Dominio)</Label>
                  <Input
                    id="site_url"
                    value={formData.site_url}
                    onChange={(e) => setFormData({ ...formData, site_url: e.target.value })}
                    placeholder="https://aleksey.com.pe"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Favicon del Sitio</Label>
                  <ImageUpload
                    value={formData.favicon_url}
                    onChange={(url) => setFormData({ ...formData, favicon_url: url })}
                    folder="logos"
                    optimizeMaxDim={512}
                    fit="contain"
                    hint="Mejor el símbolo solo, sin texto, en formato cuadrado."
                  />
                  <p className="text-xs text-muted-foreground">
                    Al guardar se convierte en un icono cuadrado y la pestaña del navegador cambia enseguida. Para Google hace falta publicar el sitio de nuevo, y puede tardar varios días en mostrar el cambio.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Eslogan / Subtítulo</Label>
                  <Input
                    value={formData.tagline || ""}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Descripción del Footer</Label>
                <Textarea
                  value={formData.footer_description || ""}
                  onChange={(e) => setFormData({ ...formData, footer_description: e.target.value })} 
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Texto de Copyright</Label>
                <Input
                  value={formData.footer_copyright || ""}
                  onChange={(e) => setFormData({ ...formData, footer_copyright: e.target.value })}
                />
              </div>
            </div>

            {/* Loading screen */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-semibold border-b pb-2">Pantalla de carga</h3>
              <p className="text-sm text-muted-foreground">
                Aparece al abrir cualquier página del sitio. No se muestra a quienes tienen activada la opción de
                reducir el movimiento en su dispositivo.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Isotipo</Label>
                  <ImageUpload
                    value={formData.preloader_logo_url}
                    onChange={(url) => setFormData({ ...formData, preloader_logo_url: url })}
                    folder="logos"
                    optimizeMaxDim={256}
                    fit="contain"
                    hint="Déjalo vacío para usar el isotipo animado de ALEKSEY."
                  />
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="preloader_text">Texto</Label>
                    <Input
                      id="preloader_text"
                      value={formData.preloader_text}
                      maxLength={PRELOADER_TEXT_MAX}
                      onChange={(e) => setFormData({ ...formData, preloader_text: e.target.value })}
                      placeholder="Cargando..."
                    />
                    <p className="text-xs text-muted-foreground">Déjalo vacío para mostrar solo el isotipo.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preloader_duration">Duración (segundos)</Label>
                    <Input
                      id="preloader_duration"
                      type="number"
                      inputMode="decimal"
                      min={PRELOADER_MIN_MS / 1000}
                      max={PRELOADER_MAX_MS / 1000}
                      step={0.1}
                      value={preloaderSeconds}
                      onChange={(e) => setPreloaderSeconds(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Entre {PRELOADER_MIN_MS / 1000} y {PRELOADER_MAX_MS / 1000} segundos.
                    </p>
                  </div>

                  <Button type="button" variant="outline" onClick={() => setPreviewing(true)}>
                    Ver vista previa
                  </Button>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={updateSettings.isPending}
              className="w-full md:w-auto gap-2"
              size="lg"
            >
              {updateSettings.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Guardar Configuración de Marca
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSiteSettings;
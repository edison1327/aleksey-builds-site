import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Save, TriangleAlert } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { mergeHomeSections, type HomeSection, type HomeSectionKey } from "@/hooks/useHomeSections";

interface SectionInfo {
  name: string;
  help: string;
  /** Label of the button field; sections without a single button leave it out. */
  button?: string;
  extra?: Array<{ key: string; label: string }>;
  /** Table whose active items fill the section. */
  itemsTable?: "services" | "vehicles" | "machinery" | "projects" | "testimonials";
  itemsMenu?: string;
}

const SECTION_INFO: Record<HomeSectionKey, SectionInfo> = {
  services: {
    name: "Servicios", help: "Tarjetas de construcción e ingeniería.", itemsTable: "services", itemsMenu: "Servicios",
    extra: [
      { key: "construction_title", label: "Título del grupo Construcción" },
      { key: "construction_button", label: "Botón de Construcción" },
      { key: "engineering_title", label: "Título del grupo Ingeniería" },
      { key: "engineering_button", label: "Botón de Ingeniería" },
    ],
  },
  vehicles: { name: "Vehículos", help: "Los tres primeros vehículos activos.", button: "Texto del botón", itemsTable: "vehicles", itemsMenu: "Vehículos" },
  machinery: { name: "Maquinaria", help: "Las tres primeras máquinas activas.", button: "Texto del botón", itemsTable: "machinery", itemsMenu: "Maquinaria" },
  projects: { name: "Proyectos", help: "Los tres primeros proyectos activos.", button: "Texto del botón", itemsTable: "projects", itemsMenu: "Proyectos" },
  testimonials: {
    name: "Testimonios", help: "Carrusel de testimonios y tres cifras. Las cifras se editan en Hero.", itemsTable: "testimonials", itemsMenu: "Testimonios",
    extra: [
      { key: "stat_clients", label: "Etiqueta de clientes satisfechos" },
      { key: "stat_projects", label: "Etiqueta de proyectos completados" },
      { key: "stat_years", label: "Etiqueta de años de experiencia" },
    ],
  },
  cta: { name: "Llamado a contactar", help: "Franja de color con un botón que lleva al formulario.", button: "Texto del botón" },
  contact: { name: "Contacto", help: "Formulario y datos de contacto. Los datos se editan en Contacto.", button: "Texto del botón de enviar" },
};

const AdminHomeSections = () => {
  const [sections, setSections] = useState<HomeSection[]>([]);
  const [activeItems, setActiveItems] = useState<Partial<Record<HomeSectionKey, number>>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase.from("home_sections").select("*");
      if (error) toast({ title: "No se pudieron cargar las secciones", description: error.message, variant: "destructive" });
      setSections(mergeHomeSections(data as Array<Partial<HomeSection> & { key: string }> | null));

      const counted = await Promise.all(
        (Object.entries(SECTION_INFO) as Array<[HomeSectionKey, SectionInfo]>)
          .filter(([, info]) => info.itemsTable)
          .map(async ([key, info]) => {
            const { count } = await supabase.from(info.itemsTable!).select("id", { count: "exact", head: true }).eq("is_active", true);
            return [key, count ?? 0] as const;
          }),
      );
      setActiveItems(Object.fromEntries(counted));
      setIsLoading(false);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = (key: HomeSectionKey, changes: Partial<HomeSection>) =>
    setSections((current) => current.map((item) => (item.key === key ? { ...item, ...changes } : item)));

  const move = (index: number, step: -1 | 1) =>
    setSections((current) => {
      const target = index + step;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  const handleSave = async () => {
    setIsSaving(true);
    const rows = sections.map((item, index) => ({
      key: item.key,
      title: item.title.trim(),
      subtitle: item.subtitle.trim(),
      button_label: item.button_label.trim(),
      extra: item.extra,
      is_visible: item.is_visible,
      sort_order: index + 1,
    }));
    const { error } = await supabase.from("home_sections").upsert(rows, { onConflict: "key" });
    setIsSaving(false);
    if (error) {
      toast({ title: "No se pudieron guardar los cambios", description: error.message, variant: "destructive" });
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["home-sections"] });
    toast({ title: "Guardado", description: "Las secciones de inicio se actualizaron." });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold">Secciones de inicio</h2>
          <p className="text-muted-foreground">
            Edita los títulos, textos y botones de cada sección de la página de inicio, cambia su orden u ocúltala.
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2">
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Guardar cambios
        </Button>
      </div>

      <div className="space-y-4">
        {sections.map((item, index) => {
          const info = SECTION_INFO[item.key];
          const empty = info.itemsTable !== undefined && activeItems[item.key] === 0;
          return (
            <Card key={item.key} className={item.is_visible ? "" : "opacity-70"}>
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 space-y-0">
                <div className="space-y-1">
                  <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
                    <span className="text-muted-foreground">{index + 1}.</span> {info.name}
                    {!item.is_visible && <Badge variant="secondary">Oculta</Badge>}
                    {info.itemsTable && !empty && (
                      <Badge variant="outline">{activeItems[item.key]} activos</Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{info.help}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => move(index, -1)} disabled={index === 0}
                    aria-label={`Subir ${info.name}`}>
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => move(index, 1)} disabled={index === sections.length - 1}
                    aria-label={`Bajar ${info.name}`}>
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <label className="flex items-center gap-2 pl-2 text-sm font-medium">
                    {item.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    Visible
                    <Switch checked={item.is_visible} onCheckedChange={(checked) => update(item.key, { is_visible: checked })}
                      aria-label={`Mostrar ${info.name} en el inicio`} />
                  </label>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {empty && (
                  <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      No hay elementos activos, por eso esta sección no aparece en el inicio. Activa o crea elementos en el
                      menú {info.itemsMenu}.
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium" htmlFor={`${item.key}-title`}>Título</label>
                    <Input id={`${item.key}-title`} value={item.title} maxLength={120}
                      onChange={(e) => update(item.key, { title: e.target.value })} />
                  </div>
                  {info.button && (
                    <div>
                      <label className="text-sm font-medium" htmlFor={`${item.key}-button`}>{info.button}</label>
                      <Input id={`${item.key}-button`} value={item.button_label} maxLength={60}
                        onChange={(e) => update(item.key, { button_label: e.target.value })} />
                    </div>
                  )}
                  <div className="lg:col-span-2">
                    <label className="text-sm font-medium" htmlFor={`${item.key}-subtitle`}>Descripción</label>
                    <Textarea id={`${item.key}-subtitle`} value={item.subtitle} rows={2} maxLength={300}
                      onChange={(e) => update(item.key, { subtitle: e.target.value })} />
                  </div>
                  {info.extra?.map((field) => (
                    <div key={field.key}>
                      <label className="text-sm font-medium" htmlFor={`${item.key}-${field.key}`}>{field.label}</label>
                      <Input id={`${item.key}-${field.key}`} value={item.extra[field.key] ?? ""} maxLength={80}
                        onChange={(e) => update(item.key, { extra: { ...item.extra, [field.key]: e.target.value } })} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminHomeSections;

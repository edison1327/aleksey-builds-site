import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type HomeSectionKey = "services" | "vehicles" | "machinery" | "projects" | "testimonials" | "cta" | "contact";

export interface HomeSection {
  key: HomeSectionKey;
  title: string;
  subtitle: string;
  button_label: string;
  extra: Record<string, string>;
  is_visible: boolean;
  sort_order: number;
}

/** Sample items are shown only when this is on; otherwise a section with no active items is hidden. */
export const SHOW_EXAMPLES_WHEN_EMPTY = false;

const section = (
  key: HomeSectionKey, sort_order: number, title: string, subtitle: string, button_label = "", extra: Record<string, string> = {},
): HomeSection => ({ key, sort_order, title, subtitle, button_label, extra, is_visible: true });

/** Wording used until the saved sections load, and for any field left empty in the panel. */
export const HOME_SECTION_DEFAULTS: Record<HomeSectionKey, HomeSection> = {
  services: section("services", 1, "NUESTROS SERVICIOS",
    "Ofrecemos una gama completa de servicios para satisfacer todas sus necesidades de construcción e ingeniería", "", {
      construction_title: "Construcción", construction_button: "VER MÁS CONSTRUCCIÓN",
      engineering_title: "Ingeniería", engineering_button: "VER MÁS INGENIERÍA",
    }),
  vehicles: section("vehicles", 2, "ALQUILER VEHÍCULOS",
    "Flota de vehículos comerciales para todas sus necesidades de transporte", "VER MÁS VEHÍCULOS"),
  machinery: section("machinery", 3, "MAQUINARIA PESADA",
    "Alquiler de equipos de última generación para proyectos de cualquier escala", "VER MÁS MAQUINARIA"),
  projects: section("projects", 4, "NUESTROS PROYECTOS",
    "Descubre algunos de nuestros proyectos más destacados que demuestran nuestra capacidad y experiencia.", "Ver Todos los Proyectos"),
  testimonials: section("testimonials", 5, "TESTIMONIOS",
    "Lo que dicen nuestros clientes sobre nuestra experiencia trabajando juntos", "", {
      stat_clients: "Clientes Satisfechos", stat_projects: "Proyectos Completados", stat_years: "Años de Experiencia",
    }),
  cta: section("cta", 6, "¿LISTO PARA COMENZAR SU PROYECTO?",
    "Contáctenos hoy para una consulta gratuita y descubra cómo podemos hacer realidad su visión", "CONTACTAR AHORA"),
  contact: section("contact", 7, "CONTÁCTANOS", "Estamos listos para hacer realidad tu próximo proyecto", "ENVIAR MENSAJE"),
};

/** Saved sections merged over the defaults, in the order they appear on the home page. */
export function mergeHomeSections(rows: Array<Partial<HomeSection> & { key: string }> | null | undefined): HomeSection[] {
  const saved = new Map((rows ?? []).map((row) => [row.key, row]));
  return (Object.values(HOME_SECTION_DEFAULTS) as HomeSection[])
    .map((fallback) => {
      const row = saved.get(fallback.key);
      if (!row) return fallback;
      const extra = { ...fallback.extra };
      for (const [name, value] of Object.entries((row.extra ?? {}) as Record<string, unknown>)) {
        if (typeof value === "string" && value.trim()) extra[name] = value;
      }
      return {
        ...fallback,
        title: row.title?.trim() || fallback.title,
        subtitle: row.subtitle?.trim() || fallback.subtitle,
        button_label: row.button_label?.trim() || fallback.button_label,
        extra,
        is_visible: row.is_visible ?? true,
        sort_order: row.sort_order ?? fallback.sort_order,
      };
    })
    .sort((a, b) => a.sort_order - b.sort_order);
}

export const useHomeSections = () =>
  useQuery({
    queryKey: ["home-sections"],
    queryFn: async () => {
      const { data, error } = await supabase.from("home_sections").select("*");
      if (error) throw error;
      return mergeHomeSections(data as Array<Partial<HomeSection> & { key: string }>);
    },
    staleTime: 60_000,
  });

/** Texts of one home section; the built-in wording until the saved one loads. */
export const useHomeSection = (key: HomeSectionKey): HomeSection => {
  const { data } = useHomeSections();
  return data?.find((item) => item.key === key) ?? HOME_SECTION_DEFAULTS[key];
};

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type CatalogKey = "machinery" | "vehicles";
export type CatalogAvailability = Record<CatalogKey, boolean>;

/** Public pages that list a catalogue; their links disappear when the catalogue has no active items. */
export const CATALOG_ROUTES: Record<string, CatalogKey> = {
  "/maquinaria": "machinery",
  "/vehiculos": "vehicles",
};

/** Used until the counts load, so links to a stocked catalogue never flash out. */
export const CATALOG_AVAILABLE: CatalogAvailability = { machinery: true, vehicles: true };

/** Whether a link may be shown: false only when it leads to a catalogue with no active items. */
export function isCatalogLinkAvailable(path: string, availability: CatalogAvailability): boolean {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const catalog = CATALOG_ROUTES[clean];
  return catalog ? availability[catalog] : true;
}

export function filterCatalogLinks<T extends { path: string }>(links: T[], availability: CatalogAvailability): T[] {
  return links.filter((link) => isCatalogLinkAvailable(link.path, availability));
}

const countActive = async (table: CatalogKey) => {
  const { count, error } = await supabase.from(table).select("id", { count: "exact", head: true }).eq("is_active", true);
  if (error) throw error;
  return (count ?? 0) > 0;
};

/** Which catalogues have at least one item marked active in the panel. */
export const useCatalogAvailability = (): CatalogAvailability => {
  const { data } = useQuery({
    queryKey: ["catalog-availability"],
    queryFn: async (): Promise<CatalogAvailability> => {
      const [machinery, vehicles] = await Promise.all([countActive("machinery"), countActive("vehicles")]);
      return { machinery, vehicles };
    },
    // Rechecked on every page so a change in the panel shows without waiting.
    staleTime: 0,
  });
  return data ?? CATALOG_AVAILABLE;
};

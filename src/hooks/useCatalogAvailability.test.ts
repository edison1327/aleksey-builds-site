import { describe, expect, it } from "vitest";
import { filterCatalogLinks, isCatalogLinkAvailable } from "./useCatalogAvailability";

const links = [{ path: "/" }, { path: "/vehiculos" }, { path: "/maquinaria" }, { path: "/proyectos" }];

describe("catalogue links", () => {
  it("hides the machinery link when no machine is active", () => {
    const shown = filterCatalogLinks(links, { machinery: false, vehicles: true });
    expect(shown.map((l) => l.path)).toEqual(["/", "/vehiculos", "/proyectos"]);
  });

  it("keeps every link when both catalogues have active items", () => {
    expect(filterCatalogLinks(links, { machinery: true, vehicles: true })).toHaveLength(4);
  });

  it("matches the page with a hash, query or trailing slash and leaves other pages alone", () => {
    const none = { machinery: false, vehicles: false };
    expect(isCatalogLinkAvailable("/maquinaria/#card-1", none)).toBe(false);
    expect(isCatalogLinkAvailable("/vehiculos?x=1", none)).toBe(false);
    expect(isCatalogLinkAvailable("/cotizar?tipo=maquinaria", none)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { HOME_SECTION_DEFAULTS, mergeHomeSections } from "./useHomeSections";

describe("mergeHomeSections", () => {
  it("uses the texts saved in the panel", () => {
    const vehicles = mergeHomeSections([{ key: "vehicles", title: "NUESTRA FLOTA", subtitle: "Camiones", button_label: "VER FLOTA" }])
      .find((s) => s.key === "vehicles");
    expect(vehicles).toMatchObject({ title: "NUESTRA FLOTA", subtitle: "Camiones", button_label: "VER FLOTA" });
  });

  it("orders sections as set in the panel and keeps hidden ones marked", () => {
    const sections = mergeHomeSections([
      { key: "contact", sort_order: 0 },
      { key: "services", sort_order: 9, is_visible: false },
    ]);
    expect(sections[0].key).toBe("contact");
    expect(sections[sections.length - 1]).toMatchObject({ key: "services", is_visible: false });
  });

  it("never leaves a heading empty", () => {
    const cta = mergeHomeSections([{ key: "cta", title: "  ", extra: {} }]).find((s) => s.key === "cta");
    expect(cta?.title).toBe(HOME_SECTION_DEFAULTS.cta.title);
    expect(mergeHomeSections(null)).toHaveLength(7);
  });
});

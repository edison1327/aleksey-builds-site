import { describe, expect, it } from "vitest";
import { buildPanelQuoteMessage, isQuoteMessage, rentalDays } from "./quoteMessage";

describe("quotes registered from the panel", () => {
  it("are recognised by Cotizaciones for every type", () => {
    for (const type of ["machinery", "vehicle", "service"] as const) {
      expect(isQuoteMessage(buildPanelQuoteMessage({ type, item: "Excavadora CAT 320" }))).toBe(true);
    }
    expect(isQuoteMessage("Hola, quiero información")).toBe(false);
  });

  it("writes the rental period only when both dates form a valid range", () => {
    const withDates = buildPanelQuoteMessage({ type: "machinery", item: "Rodillo", startDate: "2026-12-10", endDate: "2026-12-12" });
    expect(withDates).toContain("- Fecha inicio: 10/12/2026");
    expect(withDates).toContain("- Duración: 3 días");
    expect(buildPanelQuoteMessage({ type: "machinery", item: "Rodillo", startDate: "2026-12-10" })).not.toContain("Período de alquiler");
    expect(rentalDays("2026-12-12", "2026-12-10")).toBe(0);
    expect(rentalDays("2026-12-10", "2026-12-10")).toBe(1);
  });
});

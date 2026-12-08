import { describe, expect, it } from "vitest";
import { computeQuotePrice, describeQuotePrice, isExcavatorEquipment, quoteDaysFromMessage } from "./excavatorPricing";

describe("computeQuotePrice", () => {
  it("multiplies an hourly price by the hours per day and the days, then adds 18% IGV", () => {
    expect(computeQuotePrice({ unit: "hour", rate: 45, days: 5, hoursPerDay: 8, includesIgv: false })).toEqual({
      units: 40,
      subtotal: 1800,
      tax: 324,
      total: 2124,
    });
  });

  it("multiplies a daily price by the days and adds nothing when prices already include IGV", () => {
    expect(computeQuotePrice({ unit: "day", rate: 350.5, days: 3, includesIgv: true })).toEqual({
      units: 3,
      subtotal: 1051.5,
      tax: null,
      total: 1051.5,
    });
  });

  it("assumes 8 hours per day when none is given", () => {
    expect(computeQuotePrice({ unit: "hour", rate: 100, days: 1, includesIgv: true })?.total).toBe(800);
  });

  it("gives no total without days, with a zero price or with impossible hours", () => {
    expect(computeQuotePrice({ unit: "day", rate: 100, days: 0, includesIgv: false })).toBeNull();
    expect(computeQuotePrice({ unit: "day", rate: 0, days: 2, includesIgv: false })).toBeNull();
    expect(computeQuotePrice({ unit: "hour", rate: 100, days: 2, hoursPerDay: 25, includesIgv: false })).toBeNull();
  });
});

describe("quote price helpers", () => {
  it("reads the rental days from a quote text", () => {
    expect(quoteDaysFromMessage("Período de alquiler:\n- Duración: 12 días")).toBe(12);
    expect(quoteDaysFromMessage("Sin fechas")).toBe(0);
  });

  it("explains how the stored total was reached", () => {
    const text = describeQuotePrice({ quote_unit: "hour", quote_unit_price: 45, quote_hours_per_day: 8, quote_days: 5 });
    expect(text).toContain("por hora × 8 h por día × 5 días");
  });

  it("recognises excavators by name or category only", () => {
    expect(isExcavatorEquipment("Excavadora Hidráulica", null)).toBe(true);
    expect(isExcavatorEquipment("CAT 320", "Retroexcavadoras")).toBe(true);
    expect(isExcavatorEquipment("Grúa Torre", "Grúas")).toBe(false);
  });
});

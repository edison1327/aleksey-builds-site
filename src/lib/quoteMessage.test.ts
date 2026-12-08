import { describe, expect, it } from "vitest";
import {
  buildPanelQuoteMessage,
  defaultQuoteInvite,
  isQuoteMessage,
  prefilledQuoteFormUrl,
  rentalDays,
  whatsappDigits,
  whatsappInviteLink,
} from "./quoteMessage";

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

describe("WhatsApp invitation to the quote form", () => {
  it("links to the quote form of the site", () => {
    expect(defaultQuoteInvite("https://aleksey.com.pe/")).toContain("https://aleksey.com.pe/cotizar");
  });

  it("adds Peru's code to a 9-digit mobile and keeps numbers that already have one", () => {
    expect(whatsappDigits("987 654 321")).toBe("51987654321");
    expect(whatsappDigits("+51 987-654-321")).toBe("51987654321");
    expect(whatsappDigits("12")).toBe("");
  });

  it("opens WhatsApp with the message, with or without a number", () => {
    expect(whatsappInviteLink("987654321", "Hola y adiós")).toBe("https://wa.me/51987654321?text=Hola%20y%20adi%C3%B3s");
    expect(whatsappInviteLink("", "Hola")).toBe("https://wa.me/?text=Hola");
  });
});

describe("quote form prefilled by the team for a client", () => {
  it("carries the data the team wrote and leaves empty fields out", () => {
    const url = new URL(
      prefilledQuoteFormUrl("https://aleksey.com.pe/", {
        name: " Ana Pérez ",
        email: "ana@obra.pe",
        phone: "",
        company: "Obra SAC",
        projectLocation: "Huaraz",
        notes: "Excavación de 2 semanas",
        equipmentType: "maquinaria",
        equipmentId: "abc-123",
      }),
    );
    expect(url.origin + url.pathname).toBe("https://aleksey.com.pe/cotizar");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      tipo: "maquinaria",
      id: "abc-123",
      nombre: "Ana Pérez",
      email: "ana@obra.pe",
      empresa: "Obra SAC",
      ubicacion: "Huaraz",
      mensaje: "Excavación de 2 semanas",
    });
  });

  it("is the plain form link when nothing was filled in, and ignores a type without equipment", () => {
    expect(prefilledQuoteFormUrl("https://aleksey.com.pe", {})).toBe("https://aleksey.com.pe/cotizar");
    expect(prefilledQuoteFormUrl("https://aleksey.com.pe", { equipmentType: "vehiculo" })).toBe("https://aleksey.com.pe/cotizar");
  });
});

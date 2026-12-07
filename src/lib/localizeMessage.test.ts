import { afterEach, beforeEach, describe, expect, it } from "vitest";
import i18n from "@/i18n/config";
import { GENERIC_ERROR, localizeMessage } from "./localizeMessage";

beforeEach(async () => { await i18n.changeLanguage("es"); });
afterEach(async () => { await i18n.changeLanguage("es"); });

describe("localizeMessage", () => {
  it("shows known server messages in Spanish", () => {
    expect(localizeMessage("Invalid login credentials")).toBe("Correo o contraseña incorrectos.");
    expect(localizeMessage("Password is known to be weak and easy to guess, please choose a different one."))
      .toContain("filtraciones");
    expect(localizeMessage('new row violates row-level security policy for table "invoices"'))
      .toBe("No tienes permiso para realizar esta acción.");
    expect(localizeMessage("For security purposes, you can only request this after 42 seconds."))
      .toBe("Por seguridad, espera 42 segundos antes de volver a intentarlo.");
  });

  it("leaves Spanish messages untouched", () => {
    for (const text of ["Usuario creado correctamente", "El correo ya está registrado", "Error", "No se pudo pujar", "Estado actualizado"]) {
      expect(localizeMessage(text, true)).toBe(text);
    }
  });

  it("never shows unrecognised English text in an error", () => {
    expect(localizeMessage("The widget could not be frobnicated for this tenant", true)).toBe(GENERIC_ERROR);
  });

  it("keeps the original wording while the site is in English", async () => {
    await i18n.changeLanguage("en");
    expect(localizeMessage("Invalid login credentials", true)).toBe("Invalid login credentials");
  });

  it("passes non-text content through", () => {
    expect(localizeMessage(undefined, true)).toBeUndefined();
  });
});

import { describe, expect, it } from "vitest";
import { userManagementError } from "./userManagementError";

const failure = (body: unknown, status = 400) => Object.assign(new Error("Edge Function returned a non-2xx status code"), {
  context: new Response(JSON.stringify(body), { status }),
});

describe("userManagementError", () => {
  it("reads the actual rejection instead of discarding the response", async () => {
    const error = failure({ error: "El correo ya está registrado" });
    expect(await userManagementError(error, "fallback")).toBe("El correo ya está registrado");
    expect(error.context.bodyUsed).toBe(false);
  });

  it("recognizes the leaked-password rejection from the deployed function", async () => {
    const error = failure({ error: "Password is known to be weak and easy to guess, please choose a different one." });
    expect(await userManagementError(error, "fallback")).not.toBe("fallback");
    expect(await userManagementError(error, "fallback")).not.toContain("non-2xx");
  });

  it("recognizes structured password rejections", async () => {
    const error = failure({ code: "weak_password" });
    expect(await userManagementError(error, "fallback")).not.toBe("fallback");
  });

  it("handles non-JSON failures without throwing", async () => {
    const error = Object.assign(new Error("Edge Function returned a non-2xx status code"), {
      context: new Response("Unavailable", { status: 503 }),
    });
    expect(await userManagementError(error, "fallback")).toBe("fallback");
  });

  it("preserves normal application errors", async () => {
    expect(await userManagementError(new Error("Datos inválidos"), "fallback")).toBe("Datos inválidos");
  });

  it("explains in Spanish a leaked password rejected when a user sets their own password", async () => {
    const error = Object.assign(new Error("Password is known to be weak and easy to guess, please choose a different one."), {
      name: "AuthWeakPasswordError", code: "weak_password", status: 422,
    });
    const message = await userManagementError(error, "fallback");
    expect(message).toContain("filtraciones");
    expect(message).not.toMatch(/Password is known/);
  });

  it("explains in Spanish that the new password must differ from the current one", async () => {
    const error = Object.assign(new Error("New password should be different from the old password."), { code: "same_password" });
    expect(await userManagementError(error, "fallback")).toBe("La nueva contraseña debe ser distinta de la actual.");
  });
});

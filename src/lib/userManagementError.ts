const WEAK_PASSWORD_MESSAGE = "La contraseña es débil o aparece en filtraciones conocidas. Elige una contraseña nueva, única y más segura.";
const SAME_PASSWORD_MESSAGE = "La nueva contraseña debe ser distinta de la actual.";

function readableMessage(value: unknown): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const payload = value as Record<string, unknown>;
  const message = typeof payload.error === "string" ? payload.error
    : typeof payload.message === "string" ? payload.message : undefined;
  if (payload.code === "weak_password" || payload.name === "AuthWeakPasswordError"
    || (message && /weak|pwned|leaked|breach|easy to guess/i.test(message))) {
    return WEAK_PASSWORD_MESSAGE;
  }
  if (payload.code === "same_password" || (message && /different from the old password/i.test(message))) {
    return SAME_PASSWORD_MESSAGE;
  }
  if (message && /non-2xx|Failed to send a request|Failed to fetch/i.test(message)) return undefined;
  return message;
}

/** Read the rejected function response before falling back to the client error. */
export async function userManagementError(error: unknown, fallback: string): Promise<string> {
  if (error && typeof error === "object" && "context" in error && error.context instanceof Response) {
    try {
      const message = readableMessage(await error.context.clone().json());
      if (message) return message;
    } catch {
      // An empty or non-JSON response must not hide the actionable fallback.
    }
    if (error.context.status === 401) return "Tu sesión ha caducado. Vuelve a iniciar sesión e inténtalo nuevamente.";
    if (error.context.status === 403) return "No tienes permiso para realizar este cambio.";
  }
  return readableMessage(error) ?? fallback;
}
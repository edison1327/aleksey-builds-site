import i18n from "@/i18n/config";

/** Known English messages from the backend, sign-in service and file storage, with their Spanish wording. */
const RULES: Array<[RegExp, string | ((m: RegExpMatchArray) => string)]> = [
  // Contraseñas
  [/weak and easy to guess|pwned|leaked password|data breach|weak_password/i,
    "La contraseña es débil o aparece en filtraciones conocidas. Elige una contraseña nueva, única y más segura."],
  [/different from the old password|same_password/i, "La nueva contraseña debe ser distinta de la actual."],
  [/password should be at least (\d+) characters/i, (m) => `La contraseña debe tener al menos ${m[1]} caracteres.`],
  [/password should contain/i, "La contraseña no cumple los requisitos de seguridad."],
  // Inicio de sesión y cuentas
  [/invalid login credentials/i, "Correo o contraseña incorrectos."],
  [/email not confirmed/i, "Debes confirmar tu correo antes de iniciar sesión."],
  [/already (been )?registered|user already exists|email.*already.*(exists|in use)/i, "Este correo ya está registrado."],
  [/signups? (are )?(not allowed|disabled)/i, "El registro de nuevas cuentas está deshabilitado."],
  [/(unable to validate|invalid) email|email address.*invalid/i, "El correo electrónico no es válido."],
  [/user not found/i, "No se encontró el usuario."],
  [/user.*banned/i, "Esta cuenta está suspendida."],
  [/you can only request this after (\d+) seconds?/i, (m) => `Por seguridad, espera ${m[1]} segundos antes de volver a intentarlo.`],
  [/rate limit|too many requests/i, "Demasiados intentos. Espera unos minutos y vuelve a intentarlo."],
  [/(token|link|otp).*(expired|invalid)|otp_expired/i, "El enlace o código ha caducado o no es válido. Solicita uno nuevo."],
  [/invalid (totp|mfa) code|mfa.*(invalid|failed)/i, "El código de verificación no es válido."],
  [/session (missing|not found|expired)|jwt expired|invalid jwt|not authenticated|refresh token/i,
    "Tu sesión ha caducado. Vuelve a iniciar sesión."],
  [/reauthentication/i, "Por seguridad, vuelve a iniciar sesión para continuar."],
  // Permisos y datos
  [/row-level security|permission denied|not authorized|unauthorized|forbidden|insufficient privilege/i,
    "No tienes permiso para realizar esta acción."],
  [/duplicate key|unique constraint|already exists/i, "Ya existe un registro con esos datos."],
  [/foreign key constraint/i, "No se puede completar: este registro está vinculado a otros datos."],
  [/not-null constraint|null value in column/i, "Falta completar un campo obligatorio."],
  [/check constraint/i, "Alguno de los datos ingresados no es válido."],
  [/invalid input (syntax|value)/i, "Alguno de los datos tiene un formato no válido."],
  [/value too long/i, "Alguno de los textos es demasiado largo."],
  [/out of range/i, "Alguno de los valores está fuera del rango permitido."],
  [/multiple \(or no\) rows|no rows|PGRST116/i, "No se encontró el registro solicitado."],
  // Archivos
  [/maximum allowed size|payload too large|file.*too (large|big)/i, "El archivo supera el tamaño máximo permitido."],
  [/mime type.*not supported|invalid mime|file type.*not (allowed|supported)/i, "El tipo de archivo no está permitido."],
  [/(bucket|object|file) not found/i, "No se encontró el archivo."],
  // Conexión y servidor
  [/failed to fetch|networkerror|load failed|network request failed|failed to send a request/i,
    "No hay conexión con el servidor. Revisa tu internet e inténtalo nuevamente."],
  [/timeout|timed out/i, "La operación tardó demasiado. Inténtalo nuevamente."],
  [/non-2xx|internal server error|unexpected error|something went wrong/i,
    "No se pudo completar la operación. Inténtalo nuevamente."],
  [/not found/i, "No se encontró lo solicitado."],
];

const ENGLISH = new Set(("the is are was were be been to of for with from this that these you your not cannot can could should must " +
  "please failed unable invalid missing required already exists when while only has have does did an and or at on in").split(" "));
const SPANISH = new Set(("el la los las de del que es para con se un una por al ya debe son fue ha han tu su en y o " +
  "error").split(" "));

/** True when the text reads as English rather than Spanish. */
export function looksEnglish(text: string): boolean {
  if (/[áéíóúñ¿¡]/i.test(text)) return false;
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const english = words.filter((w) => ENGLISH.has(w) && !SPANISH.has(w)).length;
  const spanish = words.filter((w) => SPANISH.has(w)).length;
  return english >= 2 && english > spanish;
}

export const GENERIC_ERROR = "No se pudo completar la operación. Inténtalo nuevamente.";

/**
 * Wording shown to the user for a message that may come raw from the backend.
 * Spanish text passes through; while the site is in English nothing is changed.
 * `isError` replaces unrecognised English text with a generic Spanish error.
 */
export function localizeMessage<T>(message: T, isError = false): T | string {
  if (typeof message !== "string" || !message.trim()) return message;
  if ((i18n.language || "es").toLowerCase().startsWith("en")) return message;
  if (/[áéíóúñ¿¡]/i.test(message)) return message;
  for (const [pattern, spanish] of RULES) {
    const match = message.match(pattern);
    if (match) return typeof spanish === "string" ? spanish : spanish(match);
  }
  if (isError && looksEnglish(message)) {
    console.warn("[mensaje sin traducir]", message);
    return GENERIC_ERROR;
  }
  return message;
}

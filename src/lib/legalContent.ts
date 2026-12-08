/** Limits and defaults for the privacy policy text and the footer certifications edited in the panel. */
export const PRIVACY_MAX = 30000;
export const CERTIFICATIONS_MAX = 12;
export const CERTIFICATION_LABEL_MAX = 40;

/** Date shown while the policy has never been saved from the panel. */
export const DEFAULT_PRIVACY_UPDATED = "2026-06-21T12:00:00Z";

/** Text shown until an administrator saves their own; written in Markdown. */
export const DEFAULT_PRIVACY_MARKDOWN = `Esta política describe cómo ALEKSEY Ingeniería y Construcción (en adelante, "ALEKSEY") trata los datos personales que recopila a través de este sitio web, así como el uso de cookies. Esta página es mantenida por ALEKSEY para responder preguntas frecuentes de los visitantes; no constituye una certificación independiente.

## 1. Responsable del tratamiento

ALEKSEY Ingeniería y Construcción, con sede en Lima, Perú. Para consultas sobre privacidad puedes escribirnos a [contacto@aleksey.pe](mailto:contacto@aleksey.pe).

## 2. Datos que recopilamos

- Datos que tú nos proporcionas al rellenar formularios de contacto, cotización o postulación (nombre, email, teléfono, mensaje, CV).
- Datos técnicos básicos del navegador necesarios para el funcionamiento del sitio.
- Datos de uso agregados, solo si aceptas las cookies de análisis.

## 3. Finalidad

- Atender tu solicitud de contacto o cotización.
- Gestionar postulaciones a vacantes.
- Mejorar la experiencia del sitio (solo con consentimiento).

## 4. Base legal

El tratamiento se basa en tu consentimiento al enviar un formulario o aceptar las cookies, y en nuestro interés legítimo de mantener el sitio seguro y operativo.

## 5. Cookies

Usamos dos categorías de cookies:

- **Esenciales:** necesarias para que el sitio funcione (sesión, preferencias de idioma y tema, seguridad). No requieren consentimiento.
- **De análisis (opcional):** nos ayudan a entender qué contenidos son útiles. Solo se cargan si haces clic en "Aceptar" en el aviso de cookies.

Puedes cambiar tu elección en cualquier momento borrando los datos del sitio desde tu navegador.

## 6. Conservación

Conservamos los datos el tiempo necesario para atender la solicitud y cumplir obligaciones legales. Los CV de postulantes se conservan hasta 12 meses salvo que solicites su eliminación antes.

## 7. Tus derechos

Puedes solicitar acceso, rectificación, supresión, oposición o portabilidad de tus datos escribiendo a [contacto@aleksey.pe](mailto:contacto@aleksey.pe).

## 8. Subencargados

El sitio se aloja en infraestructura de Lovable y utiliza Supabase como base de datos y autenticación, y Resend para el envío de correos transaccionales cuando corresponda.

## 9. Cambios

Podemos actualizar esta política; publicaremos cualquier cambio en esta misma página indicando la fecha de la última actualización.`;

/** Saved policy text, or the default while none has been saved. */
export const resolvePrivacyContent = (saved: string | null | undefined): string =>
  saved && saved.trim() ? saved : DEFAULT_PRIVACY_MARKDOWN;

/** Clean list of certification names: trimmed, without blanks or repeats, within the limits. */
export const normalizeCertifications = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    const label = item.trim().slice(0, CERTIFICATION_LABEL_MAX);
    const key = label.toLowerCase();
    if (!label || seen.has(key)) continue;
    seen.add(key);
    result.push(label);
    if (result.length === CERTIFICATIONS_MAX) break;
  }
  return result;
};

/** Certifications the footer shows: none when the strip is hidden or the list is empty. */
export const footerCertifications = (
  settings: { certifications?: unknown; certifications_visible?: boolean | null } | null | undefined,
): string[] => (settings?.certifications_visible === false ? [] : normalizeCertifications(settings?.certifications));

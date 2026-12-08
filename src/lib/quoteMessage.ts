// Text format of a quote stored in `contact_messages.message`. Cotizaciones recognises a quote
// by its opening marker, so anything that registers one builds the text here.

export const QUOTE_MARKERS = [
  "[cotización de alquiler]",
  "[cotización de maquinaria",
  "[cotizacion de maquinaria",
  "[cotización de vehículo",
  "[cotizacion de vehiculo",
  "[cotización de servicio",
  "[cotizacion de servicio",
];

export const isQuoteMessage = (message: string): boolean => {
  const lower = message.toLowerCase();
  return QUOTE_MARKERS.some((marker) => lower.includes(marker));
};

export const PANEL_QUOTE_TYPES = [
  { value: "machinery", label: "Maquinaria", table: "machinery" },
  { value: "vehicle", label: "Vehículo", table: "vehicles" },
  { value: "service", label: "Servicio", table: "services" },
] as const;

export type PanelQuoteType = (typeof PANEL_QUOTE_TYPES)[number]["value"];

export interface PanelQuoteInput {
  type: PanelQuoteType;
  /** Equipment or service being quoted. */
  item: string;
  /** ISO dates (yyyy-mm-dd); the period is written only when both are given. */
  startDate?: string;
  endDate?: string;
  company?: string;
  projectLocation?: string;
  notes?: string;
  /** Person of the team who registered it. */
  registeredBy?: string;
}

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

/** Inclusive number of days between two ISO dates; 0 when the range is missing or reversed. */
export const rentalDays = (start?: string, end?: string): number => {
  if (!start || !end) return 0;
  const diff = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  if (!Number.isFinite(diff) || diff < 0) return 0;
  return Math.round(diff / 86_400_000) + 1;
};

/** Quote text for a request registered by the team from the panel. */
export const buildPanelQuoteMessage = (input: PanelQuoteInput): string => {
  const label = PANEL_QUOTE_TYPES.find((t) => t.value === input.type)?.label ?? "Servicio";
  const item = input.item.trim();
  const lines = [`[Cotización de ${label}: ${item}]`, "", `Tipo: ${label}`, `${input.type === "service" ? "Servicio" : "Equipo"}: ${item}`];

  const days = rentalDays(input.startDate, input.endDate);
  if (days > 0) {
    lines.push(
      "",
      "Período de alquiler:",
      `- Fecha inicio: ${formatDate(input.startDate!)}`,
      `- Fecha fin: ${formatDate(input.endDate!)}`,
      `- Duración: ${days} día${days > 1 ? "s" : ""}`,
    );
  }

  lines.push(
    "",
    "Datos del cliente:",
    `- Empresa: ${input.company?.trim() || "N/A"}`,
    `- Ubicación del proyecto: ${input.projectLocation?.trim() || "N/A"}`,
    "",
    "Mensaje adicional:",
    input.notes?.trim() || "Sin mensaje adicional",
    "",
    `Origen: Registrada desde el panel${input.registeredBy?.trim() ? ` por ${input.registeredBy.trim()}` : ""}`,
  );

  return lines.join("\n");
};

/** Public page where a client fills in the quote form. */
export const QUOTE_FORM_PATH = "/cotizar";

export const quoteFormUrl = (siteUrl: string): string => `${siteUrl.trim().replace(/\/+$/, "")}${QUOTE_FORM_PATH}`;

export const QUOTE_INVITE_INTRO =
  "Hola, te saluda el equipo de ALEKSEY. Para preparar tu cotización, completa este formulario desde tu teléfono:";

/** Invitation text: the greeting followed by the link on its own line. */
export const quoteInviteMessage = (intro: string, url: string): string => `${intro.trim()}\n${url}`;

export const defaultQuoteInvite = (siteUrl: string): string => quoteInviteMessage(QUOTE_INVITE_INTRO, quoteFormUrl(siteUrl));

/** Client data the team fills in beforehand; the quote form opens with it already written. */
export interface QuotePrefill {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  projectLocation?: string;
  notes?: string;
  equipmentType?: "maquinaria" | "vehiculo";
  equipmentId?: string;
}

/** Link to the quote form carrying the given data; empty fields are left out, and the equipment needs its type. */
export const prefilledQuoteFormUrl = (siteUrl: string, prefill: QuotePrefill): string => {
  const params = new URLSearchParams();
  const add = (key: string, value?: string) => {
    const clean = value?.trim();
    if (clean) params.set(key, clean);
  };
  if (prefill.equipmentType && prefill.equipmentId?.trim()) {
    params.set("tipo", prefill.equipmentType);
    params.set("id", prefill.equipmentId.trim());
  }
  add("nombre", prefill.name);
  add("email", prefill.email);
  add("telefono", prefill.phone);
  add("empresa", prefill.company);
  add("ubicacion", prefill.projectLocation);
  add("mensaje", prefill.notes);
  const query = params.toString();
  return query ? `${quoteFormUrl(siteUrl)}?${query}` : quoteFormUrl(siteUrl);
};

/** Digits WhatsApp expects; a 9-digit Peruvian mobile gets the country code. Empty when no usable number. */
export const whatsappDigits = (phone: string): string => {
  const digits = (phone || "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length === 9 && digits.startsWith("9")) return `51${digits}`;
  return digits.length >= 8 ? digits : "";
};

/** WhatsApp link with the message ready to send; without a number WhatsApp asks which contact to send it to. */
export const whatsappInviteLink = (phone: string, message: string): string =>
  `https://wa.me/${whatsappDigits(phone)}?text=${encodeURIComponent(message)}`;

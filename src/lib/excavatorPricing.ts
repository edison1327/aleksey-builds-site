// Price of a quote from the excavator price list. The database computes and stores the real total
// (trigger `calc_quote_total`); this mirrors the same rule to preview it while a form is being filled in.

export const IGV_RATE = 0.18;
export const DEFAULT_HOURS_PER_DAY = 8;
export const MAX_QUOTE_DAYS = 730;

export const RATE_UNITS = [
  { value: "hour", label: "Por hora", short: "por hora" },
  { value: "day", label: "Por día", short: "por día" },
] as const;

export type RateUnit = (typeof RATE_UNITS)[number]["value"];

export interface ExcavatorRate {
  id: string;
  name: string;
  description: string | null;
  unit: string;
  rate: number;
  is_active: boolean;
  sort_order: number;
}

/** Price columns of a quote row, as stored by the database. */
export const QUOTE_PRICE_COLUMNS =
  "quote_rate_id, quote_days, quote_hours_per_day, quote_rate_name, quote_unit, quote_unit_price, quote_subtotal, quote_tax, quote_tax_included, quote_total";

export interface StoredQuotePrice {
  quote_rate_id?: string | null;
  quote_days?: number | null;
  quote_hours_per_day?: number | null;
  quote_rate_name?: string | null;
  quote_unit?: string | null;
  quote_unit_price?: number | null;
  quote_subtotal?: number | null;
  quote_tax?: number | null;
  quote_tax_included?: boolean | null;
  quote_total?: number | null;
}

export interface QuotePriceInput {
  unit: string;
  rate: number;
  days: number;
  /** Only used when the type is charged by the hour; 8 when left out. */
  hoursPerDay?: number | null;
  /** True when the listed prices already include IGV, so nothing is added. */
  includesIgv: boolean;
}

export interface QuotePrice {
  /** Hours or days charged. */
  units: number;
  subtotal: number;
  /** IGV added on top; null when the prices already include it. */
  tax: number | null;
  total: number;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Total of a quote; null while the price, the days or the hours are missing or out of range. */
export const computeQuotePrice = (input: QuotePriceInput): QuotePrice | null => {
  const rate = Number(input.rate);
  const days = Number(input.days);
  if (!(rate > 0) || !Number.isInteger(days) || days < 1 || days > MAX_QUOTE_DAYS) return null;

  let units = days;
  if (input.unit === "hour") {
    const hours = Number(input.hoursPerDay ?? DEFAULT_HOURS_PER_DAY);
    if (!(hours >= 1 && hours <= 24)) return null;
    units = days * hours;
  }

  const subtotal = round2(rate * units);
  const tax = input.includesIgv ? null : round2(subtotal * IGV_RATE);
  return { units, subtotal, tax, total: round2(subtotal + (tax ?? 0)) };
};

export const formatPEN = (n: number): string =>
  new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export const rateUnitLabel = (unit: string | null | undefined): string =>
  RATE_UNITS.find((u) => u.value === unit)?.short ?? "";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** How a stored total was reached, e.g. "S/ 45.00 por hora × 8 h por día × 5 días". */
export const describeQuotePrice = (price: StoredQuotePrice): string => {
  if (price.quote_unit_price == null || price.quote_days == null) return "";
  const parts = [`${formatPEN(Number(price.quote_unit_price))} ${rateUnitLabel(price.quote_unit)}`];
  if (price.quote_unit === "hour" && price.quote_hours_per_day != null) {
    parts.push(`${Number(price.quote_hours_per_day)} h por día`);
  }
  parts.push(plural(Number(price.quote_days), "día", "días"));
  return parts.join(" × ");
};

/** Rental days written in a quote text ("Duración: 5 días"); 0 when the text has none. */
export const quoteDaysFromMessage = (message: string): number => {
  const match = /Duraci[oó]n:\s*(\d+)\s*d[ií]a/i.exec(message || "");
  return match ? Number(match[1]) : 0;
};

/** True for catalogue equipment the excavator price list applies to. */
export const isExcavatorEquipment = (name?: string | null, category?: string | null): boolean =>
  /excavad/i.test(`${name ?? ""} ${category ?? ""}`);

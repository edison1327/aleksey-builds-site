// Values of the loading screen, edited in the panel (Logo & Sitio → Pantalla de carga).

export interface PreloaderSettings {
  /** Text under the mark; empty hides it. */
  text: string;
  /** Uploaded mark; null uses the built-in animated one. */
  logoUrl: string | null;
  durationMs: number;
}

export const PRELOADER_MIN_MS = 500;
export const PRELOADER_MAX_MS = 5000;
export const PRELOADER_TEXT_MAX = 40;

export const PRELOADER_DEFAULTS: PreloaderSettings = {
  text: "Cargando...",
  logoUrl: null,
  durationMs: 1400,
};

const CACHE_KEY = "preloader-settings";

export const clampPreloaderDuration = (ms: unknown): number => {
  const n = Number(ms);
  if (!Number.isFinite(n)) return PRELOADER_DEFAULTS.durationMs;
  return Math.min(PRELOADER_MAX_MS, Math.max(PRELOADER_MIN_MS, Math.round(n)));
};

interface PreloaderRow {
  preloader_text?: string | null;
  preloader_logo_url?: string | null;
  preloader_duration_ms?: number | null;
}

export const resolvePreloaderSettings = (row: PreloaderRow | null | undefined): PreloaderSettings => {
  if (!row) return PRELOADER_DEFAULTS;
  return {
    text: (row.preloader_text ?? "").trim().slice(0, PRELOADER_TEXT_MAX),
    logoUrl: row.preloader_logo_url?.trim() || null,
    durationMs:
      row.preloader_duration_ms == null
        ? PRELOADER_DEFAULTS.durationMs
        : clampPreloaderDuration(row.preloader_duration_ms),
  };
};

/** Visitors who asked their browser for less motion never see the loading screen. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The database is the source; this copy only lets the next visit start with the saved values
// instead of waiting for them.
export const readCachedPreloaderSettings = (): PreloaderSettings | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    return resolvePreloaderSettings({
      preloader_text: v.text,
      preloader_logo_url: v.logoUrl,
      preloader_duration_ms: v.durationMs,
    });
  } catch {
    return null;
  }
};

export const cachePreloaderSettings = (settings: PreloaderSettings) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(settings));
  } catch {
    /* storage unavailable */
  }
};

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Preloader } from "./Preloader";
import { clampPreloaderDuration, resolvePreloaderSettings } from "@/lib/preloaderSettings";

const row = { preloader_text: "Un momento", preloader_logo_url: null as string | null, preloader_duration_ms: 2000 };

vi.mock("@/hooks/useSiteSettings", () => ({
  useSiteSettings: () => ({ data: row, isLoading: false }),
}));

const setReducedMotion = (reduced: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

describe("Preloader", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
  });
  afterEach(() => vi.useRealTimers());

  it("is skipped for visitors who prefer reduced motion", () => {
    setReducedMotion(true);
    render(<Preloader />);
    expect(screen.queryByLabelText("Cargando contenido")).toBeNull();
  });

  it("shows the saved text and stays for the saved duration", () => {
    setReducedMotion(false);
    render(<Preloader />);
    expect(screen.getByText("Un momento")).toBeInTheDocument();

    act(() => void vi.advanceTimersByTime(1900));
    expect(screen.getByLabelText("Cargando contenido")).toBeInTheDocument();

    act(() => void vi.advanceTimersByTime(700));
    expect(screen.queryByLabelText("Cargando contenido")).toBeNull();
  });

  it("shows the uploaded mark instead of the built-in one", () => {
    setReducedMotion(false);
    row.preloader_logo_url = "https://example.com/mark.png";
    const { container } = render(<Preloader />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe("https://example.com/mark.png");
    expect(container.querySelector("svg")).toBeNull();
    row.preloader_logo_url = null;
  });
});

describe("preloader settings", () => {
  it("keeps the duration between 0.5 and 5 seconds", () => {
    expect(clampPreloaderDuration(100)).toBe(500);
    expect(clampPreloaderDuration(9000)).toBe(5000);
    expect(clampPreloaderDuration(2300)).toBe(2300);
  });

  it("falls back to the defaults when nothing is saved", () => {
    expect(resolvePreloaderSettings(null)).toEqual({ text: "Cargando...", logoUrl: null, durationMs: 1400 });
    expect(resolvePreloaderSettings({ preloader_text: "", preloader_logo_url: "", preloader_duration_ms: 1400 }).text).toBe("");
  });
});

import { useEffect, useRef, useState } from "react";
import { usePreloaderSettings } from "@/hooks/usePreloaderSettings";
import { prefersReducedMotion, type PreloaderSettings } from "@/lib/preloaderSettings";

interface LoaderMarkProps {
  logoUrl?: string | null;
  text?: string;
  variant?: "build" | "pulse";
  size?: "sm" | "lg";
}

/** The mark and text shared by the loading screen and the page-change loader. */
export function LoaderMark({ logoUrl, text, variant = "build", size = "lg" }: LoaderMarkProps) {
  // Smaller on phones; an uploaded mark may be wider than tall, so only its height is fixed.
  const box = size === "lg" ? "h-20 w-20 sm:h-24 sm:w-24" : "h-14 w-14 sm:h-16 sm:w-16";
  const imageBox = size === "lg" ? "h-20 sm:h-24" : "h-14 sm:h-16";

  // An uploaded mark that cannot be loaded (deleted file, no connection) gives way to the built-in one.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const imageUrl = logoUrl && logoUrl !== failedUrl ? logoUrl : null;

  return (
    <div className="flex w-full max-w-sm flex-col items-center justify-center px-6">
      <style>{`
        @keyframes facetAssemble {
          0% { opacity: 0; transform: scale(0.75) translateY(8px); }
          30%, 75% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: scale(0.92); }
        }
        @keyframes facetShimmer {
          0%, 100% { opacity: 1; filter: brightness(1); }
          50% { opacity: 0.45; filter: brightness(1.15); }
        }
        .loader-build .facet {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          animation: facetAssemble 1.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .loader-pulse .facet,
        .loader-image {
          animation: facetShimmer 1.4s ease-in-out infinite;
        }
        .facet-1 { animation-delay: 0.00s !important; }
        .facet-2 { animation-delay: 0.10s !important; }
        .facet-3 { animation-delay: 0.20s !important; }
        .facet-4 { animation-delay: 0.30s !important; }
        .facet-5 { animation-delay: 0.40s !important; }
        .facet-6 { animation-delay: 0.52s !important; }
        @media (prefers-reduced-motion: reduce) {
          .loader-build .facet,
          .loader-pulse .facet,
          .loader-image { animation: none; opacity: 1; }
        }
      `}</style>

      {imageUrl ? (
        <img src={imageUrl} alt="" decoding="async" onError={() => setFailedUrl(imageUrl)} className={`loader-image ${imageBox} w-auto max-w-[70vw] object-contain sm:max-w-xs`} />
      ) : (
        <svg
          aria-hidden="true"
          className={`${box} overflow-visible ${variant === "build" ? "loader-build" : "loader-pulse"}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <polygon className="facet facet-1" points="229.5,403.1 155.5,301.5 75.2,405.5" fill="#F0AEAF" />
          <polygon className="facet facet-2" points="16.2,299.5 75.2,405.5 155.5,301.5" fill="#D63734" />
          <polygon className="facet facet-3" points="155.5,301.5 90.6,201.6 16.2,299.5" fill="#E25A5E" />
          <polygon className="facet facet-4" points="230.3,203.8 94.9,207.8 155.5,301.5" fill="#E5898A" />
          <polygon className="facet facet-5" points="230.3,203.8 165.0,104.9 90.6,201.6 94.9,207.8" fill="#ECAEAF" />
          <polygon className="facet facet-6" points="165.0,104.9 365.1,407.0 495.7,404.8 295.6,106.9" fill="#D11217" />
        </svg>
      )}

      {text && (
        <span className="mt-3 max-w-full animate-pulse break-words text-center text-[11px] font-medium uppercase leading-relaxed tracking-[0.14em] text-muted-foreground motion-reduce:animate-none sm:text-xs sm:tracking-[0.2em]">
          {text}
        </span>
      )}
    </div>
  );
}

interface PreloaderProps {
  variant?: "build" | "pulse";
  /** Values to show instead of the saved ones (the panel's preview); also shown with reduced motion. */
  override?: PreloaderSettings;
  onDone?: () => void;
}

export function Preloader({ variant = "build", override, onDone }: PreloaderProps) {
  const saved = usePreloaderSettings();
  const settings = override ?? saved.settings;
  const ready = override ? true : saved.ready;

  // Skipped entirely for visitors who asked their browser for less motion.
  const [visible, setVisible] = useState(() => Boolean(override) || !prefersReducedMotion());
  const [fading, setFading] = useState(false);
  const startedAt = useRef(Date.now());
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!visible) return;
    // Counted from the first paint, so a duration that arrives late does not restart the wait.
    const remaining = Math.max(0, settings.durationMs - (Date.now() - startedAt.current));
    const fadeTimer = setTimeout(() => setFading(true), remaining);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      onDoneRef.current?.();
    }, remaining + 500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [settings.durationMs, visible]);

  if (!visible) return null;

  return (
    <div
      aria-label="Cargando contenido"
      className={`fixed inset-0 z-[200] flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-background pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* On a first visit nothing is drawn until the saved mark is known, so it never swaps mid-screen. */}
      {ready && <LoaderMark logoUrl={settings.logoUrl} text={settings.text} variant={variant} />}
    </div>
  );
}

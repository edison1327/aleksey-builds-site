import { useEffect, useState } from "react";

interface PreloaderProps {
  minDuration?: number;
  variant?: "build" | "pulse";
  text?: string;
}

export function Preloader({
  minDuration = 1400,
  variant = "build",
  text = "Cargando...",
}: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), minDuration);
    const removeTimer = setTimeout(() => setVisible(false), minDuration + 500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [minDuration]);

  if (!visible) return null;

  return (
    <div
      aria-label="Cargando contenido"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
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
        .loader-pulse .facet {
          animation: facetShimmer 1.4s ease-in-out infinite;
        }
        .facet-1 { animation-delay: 0.00s !important; }
        .facet-2 { animation-delay: 0.10s !important; }
        .facet-3 { animation-delay: 0.20s !important; }
        .facet-4 { animation-delay: 0.30s !important; }
        .facet-5 { animation-delay: 0.40s !important; }
        .facet-6 { animation-delay: 0.52s !important; }
      `}</style>

      <svg
        className={`h-24 w-24 overflow-visible ${
          variant === "build" ? "loader-build" : "loader-pulse"
        }`}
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

      {text && (
        <span className="mt-3 animate-pulse text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {text}
        </span>
      )}
    </div>
  );
}

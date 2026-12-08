import { useEffect, useRef, useState, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { LoaderMark } from "./Preloader";
import { usePreloaderSettings } from "@/hooks/usePreloaderSettings";
import { prefersReducedMotion } from "@/lib/preloaderSettings";

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [displayChildren, setDisplayChildren] = useState(children);
  // Same mark and text as the loading screen; no overlay for visitors who asked for less motion.
  const { settings } = usePreloaderSettings();
  const [reducedMotion] = useState(prefersReducedMotion);
  const loader = <LoaderMark size="sm" logoUrl={settings.logoUrl} text={settings.text} />;

  const latestChildren = useRef(children);
  latestChildren.current = children;
  const transitioning = useRef(false);

  // The overlay runs once per page change. Every timer is cancelled when another change arrives,
  // so quick taps never leave the overlay stuck or the previous page on screen.
  useEffect(() => {
    transitioning.current = true;
    setIsLoading(true);
    setIsVisible(false);

    let loadTimer: ReturnType<typeof setTimeout> | undefined;
    let frame: number | undefined;
    const exitTimer = setTimeout(() => {
      setDisplayChildren(latestChildren.current);
      loadTimer = setTimeout(() => {
        transitioning.current = false;
        setIsLoading(false);
        frame = requestAnimationFrame(() => setIsVisible(true));
      }, 300);
    }, 150);

    return () => {
      clearTimeout(exitTimer);
      if (loadTimer) clearTimeout(loadTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  // Updates within the same page are shown directly, without bringing the overlay back.
  useEffect(() => {
    if (!transitioning.current) setDisplayChildren(children);
  }, [children]);

  return (
    <>
      {/* Loading overlay */}
      {!reducedMotion && (
        <div
          className={`fixed inset-0 z-50 flex h-[100dvh] items-center justify-center overflow-hidden bg-background transition-opacity duration-300 ${
            isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {loader}
        </div>
      )}

      {/* Page Content */}
      <div
        className={`transition-opacity duration-300 ease-out ${
          isVisible 
            ? "opacity-100" 
            : "opacity-0 pointer-events-none"
        }`}
      >
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 flex h-[100dvh] items-center justify-center overflow-hidden bg-background">{loader}</div>
          }
        >
          {displayChildren}
        </Suspense>
      </div>
    </>
  );
};

export default PageTransition;

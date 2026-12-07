import { useEffect, useState, Suspense } from "react";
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

  useEffect(() => {
    // Start loading state and hide content
    setIsLoading(true);
    setIsVisible(false);
    
    // Small delay for exit animation
    const exitTimer = setTimeout(() => {
      setDisplayChildren(children);
      
      // End loading and start enter animation
      const loadTimer = setTimeout(() => {
        setIsLoading(false);
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      }, 300);

      return () => clearTimeout(loadTimer);
    }, 150);

    return () => clearTimeout(exitTimer);
  }, [location.pathname, children]);

  return (
    <>
      {/* Loading overlay */}
      {!reducedMotion && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-300 ${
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
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">{loader}</div>
          }
        >
          {displayChildren}
        </Suspense>
      </div>
    </>
  );
};

export default PageTransition;

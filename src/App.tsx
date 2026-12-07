import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/hooks/useAuth";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";
import AnimatedRoutes from "@/components/AnimatedRoutes";
import Navbar from "@/components/Navbar";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ThemeProvider } from "@/components/ThemeProvider";
import ShortcutsHelpDialog from "@/components/ShortcutsHelpDialog";
import InstallAppBanner from "@/components/InstallAppBanner";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";
import { useSiteFavicon } from "@/hooks/useSiteFavicon";
import StructuredData from "@/components/StructuredData";
import { Preloader } from "@/components/Preloader";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 60_000,
    },
  },
});

const AppShell = () => {
  const { pathname } = useLocation();
  const hideNavbar = pathname.startsWith("/admin");
  const hideChatWidget = pathname.startsWith("/admin");
  useGlobalShortcuts(!hideNavbar);
  useSiteFavicon();

  return (
    <>
      {!hideNavbar && <Navbar />}
      {!hideNavbar && <StructuredData />}
      <ErrorBoundary>
        <AnimatedRoutes />
      </ErrorBoundary>
      {!hideChatWidget && (
        <ErrorBoundary fallback={<></>}>
          <ChatWidget />
        </ErrorBoundary>
      )}
      {!hideChatWidget && <CookieBanner />}
      {!hideChatWidget && <InstallAppBanner />}
      <ShortcutsHelpDialog />
    </>
  );
};

const App = () => (
  <ErrorBoundary>
    <HelmetProvider>
      <ThemeProvider>
        <Preloader minDuration={1400} />
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <AppShell />
              </BrowserRouter>
            </TooltipProvider>
          </AuthProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  </ErrorBoundary>
);

export default App;

import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LogOut, Home, Building2, FolderOpen, Truck, Car, 
  Mail, Users, Settings, LayoutDashboard, Info, Briefcase, Heart, Image,
  Menu, Search, ChevronLeft, ChevronRight, X, Quote, Navigation, BarChart3, Share2,
  FileText, TrendingUp, UserCog, MessageSquareQuote, Newspaper, History, Command, CalendarRange, Activity, Database, Bug, FolderLock, Gift, Kanban, MapPin, Webhook, Bell, AlarmClock, Trash2, Wrench, ClipboardCheck, ShoppingCart
  , WifiOff, FileSignature, Handshake, Zap, AlertTriangle, Brain, KeyRound, ClipboardList, FileSpreadsheet, Layers, Award, Timer, ShieldCheck, Calculator } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, Area, AreaChart, PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import AdminHero from "@/components/admin/AdminHero";
import AdminServices from "@/components/admin/AdminServices";
import AdminProjects from "@/components/admin/AdminProjects";
import AdminMachinery from "@/components/admin/AdminMachinery";
import AdminVehicles from "@/components/admin/AdminVehicles";
import AdminContact from "@/components/admin/AdminContact";
import AdminHomeSections from "@/components/admin/AdminHomeSections";
import AdminLegalContent from "@/components/admin/AdminLegalContent";
import AdminExcavatorRates from "@/components/admin/AdminExcavatorRates";
import AdminMessages from "@/components/admin/AdminMessages";
import AdminQuotes from "@/components/admin/AdminQuotes";
import AdminJobApplications from "@/components/admin/AdminJobApplications";
import AdminJobPositions from "@/components/admin/AdminJobPositions";
import AdminBenefits from "@/components/admin/AdminBenefits";
import AdminAbout from "@/components/admin/AdminAbout";
import AdminSiteSettings from "@/components/admin/AdminSiteSettings";
import AdminTestimonials from "@/components/admin/AdminTestimonials";
import AdminNavigation from "@/components/admin/AdminNavigation";
import AdminTeamStats from "@/components/admin/AdminTeamStats";
import AdminSocialLinks from "@/components/admin/AdminSocialLinks";
import AdminUsers from "@/components/admin/AdminUsers";
import AdminRolesPermissions from "@/components/admin/AdminRolesPermissions";
import AdminResponseTemplates from "@/components/admin/AdminResponseTemplates";
import AdminBookings from "@/components/admin/AdminBookings";
// Heavy panels are lazy-loaded to reduce initial admin bundle
const AdminBlog = lazy(() => import("@/components/admin/AdminBlog"));
const AdminAuditLog = lazy(() => import("@/components/admin/AdminAuditLog"));
const AdminSiteHealth = lazy(() => import("@/components/admin/AdminSiteHealth"));
const AdminMediaLibrary = lazy(() => import("@/components/admin/AdminMediaLibrary"));
const AdminBackup = lazy(() => import("@/components/admin/AdminBackup"));
const AdminAnalytics = lazy(() => import("@/components/admin/AdminAnalytics"));
const AdminErrorLog = lazy(() => import("@/components/admin/AdminErrorLog"));
const AdminClientDocuments = lazy(() => import("@/components/admin/AdminClientDocuments"));
const AdminReferrals = lazy(() => import("@/components/admin/AdminReferrals"));
const AdminPipeline = lazy(() => import("@/components/admin/AdminPipeline"));
const AdminLocations = lazy(() => import("@/components/admin/AdminLocations"));
const AdminWebhooks = lazy(() => import("@/components/admin/AdminWebhooks"));
const AdminNotificationsInbox = lazy(() => import("@/components/admin/AdminNotificationsInbox"));
const AdminReminderTemplates = lazy(() => import("@/components/admin/AdminReminderTemplates"));
const AdminTrash = lazy(() => import("@/components/admin/AdminTrash"));
const AdminIntegrations = lazy(() => import("@/components/admin/AdminIntegrations"));
const AdminOperationsCalendar = lazy(() => import("@/components/admin/AdminOperationsCalendar"));
const AdminInventory = lazy(() => import("@/components/admin/AdminInventory"));
const AdminWorkOrders = lazy(() => import("@/components/admin/AdminWorkOrders"));
const AdminIncidents = lazy(() => import("@/components/admin/AdminIncidents"));

const AdminCostsMetrics = lazy(() => import("@/components/admin/AdminCostsMetrics"));
const AdminPdfSettings = lazy(() => import("@/components/admin/AdminPdfSettings"));
const AdminOfflinePending = lazy(() => import("@/components/admin/AdminOfflinePending"));
const AdminInvoices = lazy(() => import("@/components/admin/AdminInvoices"));
const AdminContracts = lazy(() => import("@/components/admin/AdminContracts"));
const AdminSuppliers = lazy(() => import("@/components/admin/AdminSuppliers"));
const AdminPurchasing = lazy(() => import("@/components/admin/AdminPurchasing"));
const AdminHR = lazy(() => import("@/components/admin/AdminHR"));
const AdminBI = lazy(() => import("@/components/admin/AdminBI"));
const AdminWarehouse = lazy(() => import("@/components/admin/AdminWarehouse"));
const AdminPredictive = lazy(() => import("@/components/admin/AdminPredictive"));
const AdminDocuments = lazy(() => import("@/components/admin/AdminDocuments"));
const AdminMarketing = lazy(() => import("@/components/admin/AdminMarketing"));
const AdminBranches = lazy(() => import("@/components/admin/AdminBranches"));
const AdminApiKeys = lazy(() => import("@/components/admin/AdminApiKeys"));
const AdminRfqs = lazy(() => import("@/components/admin/AdminRfqs"));
const AdminFrameworkAgreements = lazy(() => import("@/components/admin/AdminFrameworkAgreements"));
const AdminPools = lazy(() => import("@/components/admin/AdminPools"));
const AdminDispatch = lazy(() => import("@/components/admin/AdminDispatch"));
const AdminInspections = lazy(() => import("@/components/admin/AdminInspections"));
const AdminLoyalty = lazy(() => import("@/components/admin/AdminLoyalty"));
const AdminAssistant = lazy(() => import("@/components/admin/AdminAssistant"));
const AdminAlertsCenter = lazy(() => import("@/components/admin/AdminAlertsCenter"));
const AdminReportsCenter = lazy(() => import("@/components/admin/AdminReportsCenter"));
const AdminApprovals = lazy(() => import("@/components/admin/AdminApprovals"));
const AdminChat = lazy(() => import("@/components/admin/AdminChat"));
const AdminStatusManager = lazy(() => import("@/components/admin/AdminStatusManager"));
const AdminSLA = lazy(() => import("@/components/admin/AdminSLA"));
import { BranchProvider } from "@/hooks/useBranch";
import BranchSwitcher from "@/components/admin/BranchSwitcher";
import CommandPalette from "@/components/admin/CommandPalette";
import ShortcutsHelp from "@/components/admin/ShortcutsHelp";
import NotificationCenter from "@/components/admin/NotificationCenter";
import NotificationsBell from "@/components/admin/NotificationsBell";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import RealtimeNotificationsList from "@/components/admin/RealtimeNotificationsList";
import UserMenu from "@/components/admin/UserMenu";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useAdminBadges } from "@/hooks/useAdminBadges";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";
import logoLight from "@/assets/logo-aleksey-light.png";
import logoDark from "@/assets/logo-aleksey.png";


import { useToast } from "@/hooks/use-toast";

// Safety alias: prevents runtime ReferenceError if any code still references Tooltip
const Tooltip = RechartsTooltip;

const Admin = () => {
  const { user, isAdmin, isManager, isAdminOrManager, isStaff, isLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { resolvedTheme } = useTheme();

  const getTabFromHash = () => {
    if (typeof window === "undefined") return "dashboard";
    const h = window.location.hash.replace(/^#/, "");
    return h || "dashboard";
  };
  const [activeTab, setActiveTab] = useState<string>(getTabFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [menuSearch, setMenuSearch] = useState("");
  const [newMessagesCount, setNewMessagesCount] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const { data: siteSettings } = useSiteSettings();
  
  const logoFallback = resolvedTheme === "dark" ? logoDark : logoLight;
  const logoUrl = (resolvedTheme === "dark" ? siteSettings?.logo_url_dark : siteSettings?.logo_url) || siteSettings?.logo_url || logoFallback;

  // Persist active tab in URL hash so it survives refresh and reflects in back/forward

  useEffect(() => {
    const current = window.location.hash.replace(/^#/, "");
    if (current !== activeTab) {
      window.history.replaceState(null, "", `#${activeTab}`);
    }
  }, [activeTab]);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Global keyboard shortcuts: Ctrl/Cmd+K (palette), "?" (help), "g <key>" (goto)
  useEffect(() => {
    let gotoPending = false;
    let gotoTimer: number | undefined;
    const isTypingTarget = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable;
    };
    const gotoMap: Record<string, string> = {
      d: "dashboard",
      m: "messages",
      p: "pipeline",
      i: "inbox",
      a: "analytics",
      u: "users",
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (isTypingTarget(e.target)) return;
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setHelpOpen(true);
        return;
      }
      if (gotoPending) {
        const target = gotoMap[e.key.toLowerCase()];
        gotoPending = false;
        if (gotoTimer) window.clearTimeout(gotoTimer);
        if (target) {
          e.preventDefault();
          setActiveTab(target);
        }
        return;
      }
      if (e.key.toLowerCase() === "g") {
        gotoPending = true;
        gotoTimer = window.setTimeout(() => { gotoPending = false; }, 1200);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (gotoTimer) window.clearTimeout(gotoTimer);
    };
  }, []);

  const { counts: badgeCounts } = useAdminBadges();

  useEffect(() => {
    if (!isLoading && (!user || !isStaff)) {
      navigate("/admin/login");
    }
  }, [user, isStaff, isLoading, navigate]);

  useEffect(() => {
    // Subscribe to realtime updates for new messages/quotes notification
    const channel = supabase
      .channel(`admin-notifications-${Math.random().toString(36).slice(2)}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'contact_messages'
        },
        (payload) => {
          const message = payload.new as { message?: string; name?: string };
          const isQuote = message.message?.startsWith('[Cotización');
          
          setNewMessagesCount(prev => prev + 1);
          
          toast({
            title: isQuote ? "Nueva cotización recibida" : "Nuevo mensaje recibido",
            description: `De: ${message.name || 'Usuario'}`,
            duration: 5000,
          });
        }
      )
      .subscribe();

    // Fetch initial unread count
    const fetchUnreadCount = async () => {
      const { count } = await supabase
        .from('contact_messages')
        .select('id', { count: 'exact', head: true })
        .eq('is_read', false);
      setNewMessagesCount(count || 0);
    };
    fetchUnreadCount();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user || !isStaff) {
    return null;
  }

  const allMenuItems: Array<{
    id: string;
    label: string;
    icon: typeof LayoutDashboard;
    category: string;
    badgeKey?: keyof typeof badgeCounts;
    adminOnly?: boolean;
    managerOk?: boolean;
  }> = [
    { id: "dashboard", label: "Resumen", icon: LayoutDashboard, category: "general" },
    { id: "analytics", label: "Analítica", icon: TrendingUp, category: "general" },
    { id: "site", label: "Logo & Sitio", icon: Image, category: "general", adminOnly: true },
    { id: "pdfsettings", label: "PDFs & Marca", icon: FileText, category: "general", adminOnly: true },
    { id: "offline-pending", label: "Pendientes offline", icon: WifiOff, category: "general", adminOnly: true },
    { id: "media", label: "Biblioteca de medios", icon: Image, category: "general" },
    { id: "navigation", label: "Navegación", icon: Navigation, category: "general" },
    { id: "social", label: "Redes Sociales", icon: Share2, category: "general" },
    { id: "users", label: "Usuarios", icon: UserCog, category: "general", adminOnly: true, managerOk: true },
    { id: "roles", label: "Roles y permisos", icon: ShieldCheck, category: "general", adminOnly: true },
    { id: "locations", label: "Sedes", icon: MapPin, category: "general", adminOnly: true },
    { id: "hero", label: "Portada", icon: Home, category: "contenido" },
    { id: "homesections", label: "Secciones de inicio", icon: Layers, category: "contenido" },
    { id: "legal", label: "Privacidad y certificaciones", icon: ShieldCheck, category: "contenido", adminOnly: true },
    { id: "about", label: "Nosotros", icon: Info, category: "contenido" },
    { id: "teamstats", label: "Estadísticas", icon: BarChart3, category: "contenido" },
    { id: "services", label: "Servicios", icon: Building2, category: "contenido" },
    { id: "projects", label: "Proyectos", icon: FolderOpen, category: "contenido" },
    { id: "testimonials", label: "Testimonios", icon: Quote, category: "contenido" },
    { id: "machinery", label: "Maquinaria", icon: Truck, category: "contenido" },
    { id: "vehicles", label: "Vehículos", icon: Car, category: "contenido" },
    { id: "contact", label: "Contacto", icon: Settings, category: "comunicacion" },
    { id: "messages", label: "Mensajes", icon: Mail, category: "comunicacion", badgeKey: "messages" },
    { id: "quotes", label: "Solicitudes", icon: FileText, category: "comunicacion", badgeKey: "quotes" },
    { id: "excavator-rates", label: "Precios de excavadoras", icon: Calculator, category: "comunicacion", adminOnly: true },
    { id: "bookings", label: "Reservas", icon: CalendarRange, category: "comunicacion", badgeKey: "bookings" },
    { id: "calendar", label: "Calendario operativo", icon: CalendarRange, category: "operaciones" },
    { id: "inventory", label: "Inventario & Mantto.", icon: Wrench, category: "operaciones" },
    { id: "workorders", label: "Órdenes de trabajo", icon: ClipboardCheck, category: "operaciones" },
    { id: "incidents", label: "Incidencias de campo", icon: AlertTriangle, category: "operaciones" },

    { id: "costs", label: "Costos & Métricas", icon: TrendingUp, category: "operaciones" },
    { id: "bi", label: "BI & Presupuestos", icon: TrendingUp, category: "operaciones", adminOnly: true },
    { id: "warehouse", label: "Data Warehouse", icon: BarChart3, category: "operaciones", adminOnly: true },
    { id: "predictive", label: "Inteligencia Predictiva", icon: Brain, category: "operaciones", adminOnly: true },
    { id: "documents", label: "Centro de Documentos", icon: FolderLock, category: "operaciones" },
    { id: "invoices", label: "Facturación", icon: FileText, category: "operaciones", adminOnly: true },
    { id: "contracts", label: "Contratos", icon: FileSignature, category: "operaciones", adminOnly: true },
    { id: "suppliers", label: "Proveedores", icon: Handshake, category: "operaciones", adminOnly: true },
    { id: "purchasing", label: "Compras", icon: ShoppingCart, category: "operaciones", adminOnly: true },
    { id: "rfqs", label: "RFQs (Cotizaciones)", icon: ClipboardList, category: "operaciones", adminOnly: true },
    { id: "framework", label: "Contratos Marco", icon: FileSpreadsheet, category: "operaciones", adminOnly: true },
    { id: "pools", label: "Pool de compras", icon: Layers, category: "operaciones", adminOnly: true },
    { id: "dispatch", label: "Despacho y rutas", icon: Truck, category: "operaciones", adminOnly: true },
    { id: "inspections", label: "Inspecciones", icon: ClipboardCheck, category: "operaciones" },
    { id: "templates", label: "Plantillas", icon: MessageSquareQuote, category: "comunicacion", adminOnly: true },
    { id: "client-docs", label: "Docs. Clientes", icon: FolderLock, category: "comunicacion" },
    { id: "referrals", label: "Referidos", icon: Gift, category: "comunicacion" },
    { id: "loyalty", label: "Fidelización", icon: Award, category: "comunicacion", adminOnly: true },
    { id: "pipeline", label: "Pipeline CRM", icon: Kanban, category: "comunicacion" },
    { id: "marketing", label: "Marketing & CRM", icon: Zap, category: "comunicacion", adminOnly: true },
    { id: "blog", label: "Blog", icon: Newspaper, category: "contenido" },
    { id: "positions", label: "Vacantes", icon: Briefcase, category: "rrhh" },
    { id: "benefits", label: "Beneficios", icon: Heart, category: "rrhh" },
    { id: "applications", label: "Postulaciones", icon: Users, category: "rrhh", badgeKey: "applications" },
    { id: "hr", label: "Empleados & Nómina", icon: Users, category: "rrhh", adminOnly: true },
    { id: "audit", label: "Auditoría", icon: History, category: "general", adminOnly: true },
    { id: "health", label: "Salud del Sitio", icon: Activity, category: "general" },
    { id: "backup", label: "Backup", icon: Database, category: "general", adminOnly: true },
    { id: "errors", label: "Errores", icon: Bug, category: "general", adminOnly: true },
    { id: "webhooks", label: "Webhooks", icon: Webhook, category: "general", adminOnly: true },
    { id: "integrations", label: "Integraciones", icon: Zap, category: "general", adminOnly: true },
    { id: "inbox", label: "Bandeja notificaciones", icon: Bell, category: "comunicacion" },
    { id: "reminders", label: "Plantillas recordatorios", icon: AlarmClock, category: "comunicacion", adminOnly: true },
    { id: "trash", label: "Papelera", icon: Trash2, category: "general", adminOnly: true },
    { id: "branches", label: "Sucursales & Empresas", icon: Building2, category: "general", adminOnly: true },
    { id: "api-keys", label: "API Keys", icon: KeyRound, category: "general", adminOnly: true },
    { id: "assistant", label: "Asistente IA", icon: Brain, category: "general", adminOnly: true },
    { id: "alerts", label: "Centro de alertas", icon: AlertTriangle, category: "general", adminOnly: true },
    { id: "reports", label: "Reportes personalizados", icon: FileSpreadsheet, category: "general" },
    { id: "approvals", label: "Aprobaciones y firmas", icon: FileSignature, category: "general" },
    { id: "chat", label: "Chat interno", icon: MessageSquareQuote, category: "comunicacion" },
    { id: "status", label: "Portal de estado", icon: Activity, category: "general", adminOnly: true },
    { id: "sla", label: "SLA y tiempos", icon: Timer, category: "operaciones", adminOnly: true },
  ];

  const menuItems = allMenuItems.filter(
    (m) => isAdmin || (isManager && m.managerOk) || !m.adminOnly
  );

  const categories = [
    { id: "general", label: "General" },
    { id: "contenido", label: "Contenido" },
    { id: "comunicacion", label: "Comunicación" },
    { id: "operaciones", label: "Operaciones" },
    { id: "rrhh", label: "Recursos Humanos" },
  ];

  const handleMenuClick = (id: string) => {
    setActiveTab(id);
    setSidebarOpen(false);
    setMenuSearch("");
  };

  const normalizeMenuSearch = (value: string) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const searchWords = normalizeMenuSearch(menuSearch).split(/\s+/).filter(Boolean);
  const filteredMenuItems = menuItems.filter((item) => {
    const category = categories.find((c) => c.id === item.category)?.label || "";
    const searchable = normalizeMenuSearch(`${item.label} ${category} ${item.id}`);
    return searchWords.every((word) => searchable.includes(word));
  });
  const visibleCategories = categories.filter((category) =>
    filteredMenuItems.some((item) => item.category === category.id)
  );

  const renderSidebar = (isMobile: boolean = false) => (
    <div className="flex flex-col h-full min-h-0">
      {/* Sidebar Header */}
      <div className={cn(
        "p-4 shrink-0 border-b border-border/60",
        sidebarCollapsed && !isMobile && "px-2"
      )}>
        {(!sidebarCollapsed || isMobile) ? (
          <div className="flex items-center gap-3">

            {logoUrl ? (
              <img 
                src={logoUrl} 
                alt={siteSettings?.company_name || "Logo"} 
                className="h-9 w-14 shrink-0 object-contain logo-transition"
              />
            ) : (
              <div className="bg-primary rounded-lg p-2">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-sm truncate">
                {siteSettings?.company_name || "ALEKSEY"}
              </p>

              <p className="text-xs text-muted-foreground truncate">Administración</p>
            </div>
            {!isMobile && (
              <Button variant="ghost" size="icon"
                onClick={() => setSidebarCollapsed(true)}
                className="shrink-0 text-muted-foreground hover:scale-100 min-h-11 min-w-11"
                title="Ocultar menú"
                aria-label="Ocultar menú"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Button variant="ghost" size="icon"
              onClick={() => setSidebarCollapsed(false)}
              className="text-primary min-h-11 min-w-11 hover:scale-100"
              title="Mostrar menú"
              aria-label="Mostrar menú"
            >
              <ChevronRight className="h-5 w-5 text-primary-foreground" />
            </Button>
          </div>
        )}
      </div>


      <div className="shrink-0 px-3 py-4 border-b border-border/60">
        {sidebarCollapsed && !isMobile ? (
          <Button variant="ghost" size="icon" className="min-h-11 min-w-11 hover:scale-100"
            title="Buscar en el panel" aria-label="Buscar en el panel"
            onClick={() => setPaletteOpen(true)}>
            <Search className="h-5 w-5" />
          </Button>
        ) : (
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
            <Input value={menuSearch} onChange={(event) => setMenuSearch(event.target.value)}
              aria-label="Buscar menús" placeholder="Buscar menús…"
              className="h-11 pl-9 pr-11 bg-muted/40 border-border/70"
              onKeyDown={(event) => {
                if (event.key === "Escape") setMenuSearch("");
                if (event.key === "Enter" && searchWords.length && filteredMenuItems[0]) {
                  handleMenuClick(filteredMenuItems[0].id);
                }
              }} />
            {menuSearch && (
              <Button variant="ghost" size="icon" aria-label="Limpiar búsqueda"
                className="absolute right-0 top-0 h-11 w-11 hover:scale-100"
                onClick={() => setMenuSearch("")}><X className="h-4 w-4" /></Button>
            )}
          </div>
        )}
      </div>

      {/* Menu Items */}
      <ScrollArea className="flex-1 min-h-0 py-3">
        <nav aria-label="Menú de administración" className="space-y-5 px-3">
          {filteredMenuItems.length === 0 && (
            <div role="status" className="px-2 py-8 text-center text-sm text-muted-foreground">
              <Search className="mx-auto mb-3 h-6 w-6" />
              No se encontraron menús.
            </div>
          )}
          {visibleCategories.map((category) => (
            <div key={category.id}>
              {(!sidebarCollapsed || isMobile) && (
                <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-normal mb-2 flex items-center justify-between gap-2">
                  <span>{category.label}</span>
                  <span className="text-[10px] tabular-nums font-normal">{filteredMenuItems.filter((item) => item.category === category.id).length}</span>
                </p>
              )}
              <div className="space-y-1">
                {filteredMenuItems
                  .filter((item) => item.category === category.id)
                  .map((item) => {
                    const badgeCount = item.badgeKey ? badgeCounts[item.badgeKey] : 0;
                    const showBadge = badgeCount > 0;
                    return (
                      <Button variant="ghost"
                        key={item.id}
                        aria-label={item.label}
                        aria-current={activeTab === item.id ? "page" : undefined}
                        onClick={() => {
                          handleMenuClick(item.id);
                          if (item.id === 'messages') {
                            setNewMessagesCount(0);
                          }
                        }}
                        className={cn(
                          "w-full h-auto min-h-11 flex items-center justify-start gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-normal text-left transition-colors hover:scale-100 active:scale-100 relative border border-transparent",
                          activeTab === item.id
                            ? "bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 hover:text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          sidebarCollapsed && !isMobile && "justify-center px-2"
                        )}
                        title={sidebarCollapsed && !isMobile ? `${item.label}${showBadge ? ` (${badgeCount})` : ''}` : undefined}
                      >
                        <div className="relative">
                          <item.icon className="h-5 w-5 shrink-0" />
                          {showBadge && (
                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-4 min-w-4 px-1 bg-destructive text-destructive-foreground text-[10px] font-bold items-center justify-center">
                                {badgeCount > 99 ? '99+' : badgeCount}
                              </span>
                            </span>
                          )}
                        </div>
                        {(!sidebarCollapsed || isMobile) && (
                          <span className="flex items-center gap-2 flex-1 min-w-0 justify-between">
                            <span className="break-words leading-5">{item.label}</span>
                            {showBadge && (
                              <span className={cn(
                                "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                                activeTab === item.id
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-destructive text-destructive-foreground animate-pulse"
                              )}>
                                {badgeCount > 99 ? '99+' : badgeCount}
                              </span>
                            )}
                          </span>
                        )}
                      </Button>
                    );
                  })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Sidebar Footer */}
      <div className={cn(
        "p-3 shrink-0 border-t border-border/60 space-y-2 bg-muted/20",
        sidebarCollapsed && !isMobile && "px-2"
      )}>
        {/* User Menu */}
        <UserMenu collapsed={sidebarCollapsed && !isMobile} />
        
        {/* Notification Center in sidebar */}
        <div className={cn(
          "flex items-center gap-2",
          sidebarCollapsed && !isMobile ? "justify-center" : "justify-start"
        )}>
          <NotificationsBell
            collapsed={sidebarCollapsed && !isMobile}
            onNavigate={(link) => {
              const hash = link.split("#")[1];
              if (hash) setActiveTab(hash);
            }}
          />
          {(!sidebarCollapsed || isMobile) && (
            <span className="text-xs text-muted-foreground">Notificaciones</span>
          )}
        </div>
        <Link to="/" className="block">
          <Button 
            variant="outline" 
            size="sm" 
            className={cn(
              "w-full gap-2 justify-start",
              sidebarCollapsed && !isMobile && "justify-center px-2"
            )}
          >
            <Home className="h-4 w-4" />
            {(!sidebarCollapsed || isMobile) && <span>Ver sitio</span>}
          </Button>
        </Link>
      </div>
    </div>
  );

  const renderContent = () => {
    // A module opened by its address must also be one this role has in its menu.
    if (!menuItems.some((m) => m.id === activeTab)) {
      return <DashboardOverview onNavigateToMessages={() => setActiveTab("messages")} />;
    }
    switch (activeTab) {
      case "dashboard": return <DashboardOverview onNavigateToMessages={() => setActiveTab("messages")} />;
      case "analytics": return <AdminAnalytics />;
      case "site": return <AdminSiteSettings />;
      case "navigation": return <AdminNavigation />;
      case "social": return <AdminSocialLinks />;
      case "users": return <AdminUsers />;
      case "roles": return <AdminRolesPermissions />;
      case "hero": return <AdminHero />;
      case "homesections": return <AdminHomeSections />;
      case "legal": return <AdminLegalContent />;
      case "about": return <AdminAbout />;
      case "teamstats": return <AdminTeamStats />;
      case "services": return <AdminServices />;
      case "projects": return <AdminProjects />;
      case "testimonials": return <AdminTestimonials />;
      case "machinery": return <AdminMachinery />;
      case "vehicles": return <AdminVehicles />;
      case "contact": return <AdminContact />;
      case "messages": return <AdminMessages />;
      case "quotes": return <AdminQuotes />;
      case "excavator-rates": return <AdminExcavatorRates />;
      case "bookings": return <AdminBookings />;
      case "calendar": return <AdminOperationsCalendar />;
      case "inventory": return <AdminInventory />;
      case "workorders": return <AdminWorkOrders />;
      case "incidents": return <AdminIncidents />;

      case "costs": return <AdminCostsMetrics />;
      case "bi": return <AdminBI />;
      case "warehouse": return <AdminWarehouse />;
      case "predictive": return <AdminPredictive />;
      case "documents": return <AdminDocuments />;
      case "branches": return <AdminBranches />;
      case "api-keys": return <AdminApiKeys />;
      case "invoices": return <AdminInvoices />;
      case "contracts": return <AdminContracts />;
      case "suppliers": return <AdminSuppliers />;
      case "purchasing": return <AdminPurchasing />;
      case "rfqs": return <AdminRfqs />;
      case "framework": return <AdminFrameworkAgreements />;
      case "pools": return <AdminPools />;
      case "dispatch": return <AdminDispatch />;
      case "inspections": return <AdminInspections />;
      case "hr": return <AdminHR />;
      case "pdfsettings": return <AdminPdfSettings />;
      case "offline-pending": return <AdminOfflinePending />;
      case "templates": return <AdminResponseTemplates />;
      case "blog": return <AdminBlog />;
      case "positions": return <AdminJobPositions />;
      case "benefits": return <AdminBenefits />;
      case "applications": return <AdminJobApplications />;
      case "audit": return <AdminAuditLog />;
      case "media": return <AdminMediaLibrary />;
      case "health": return <AdminSiteHealth />;
      case "backup": return <AdminBackup />;
      case "errors": return <AdminErrorLog />;
      case "client-docs": return <AdminClientDocuments />;
      case "referrals": return <AdminReferrals />;
      case "loyalty": return <AdminLoyalty />;
      case "assistant": return <AdminAssistant />;
      case "alerts": return <AdminAlertsCenter />;
      case "reports": return <AdminReportsCenter />;
      case "approvals": return <AdminApprovals />;
      case "chat": return <AdminChat />;
      case "status": return <AdminStatusManager />;
      case "sla": return <AdminSLA />;
      case "pipeline": return <AdminPipeline />;
      case "locations": return <AdminLocations />;
      case "webhooks": return <AdminWebhooks />;
      case "inbox": return <AdminNotificationsInbox />;
      case "reminders": return <AdminReminderTemplates />;
      case "trash": return <AdminTrash />;
      case "integrations": return <AdminIntegrations />;
      case "marketing": return <AdminMarketing />;
      default: return <DashboardOverview onNavigateToMessages={() => setActiveTab("messages")} />;
    }
  };

  return (
    <BranchProvider>
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex">
      {/* Skip to main content link for keyboard users */}
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Saltar al contenido principal
      </a>
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={menuItems.map((m) => ({
          id: m.id,
          label: m.label,
          category: categories.find((c) => c.id === m.category)?.label || m.category,
          icon: m.icon,
        }))}
        onSelect={handleMenuClick}
      />
      <ShortcutsHelp open={helpOpen} onOpenChange={setHelpOpen} />

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:flex shrink-0 flex-col bg-card border-r border-border/60 transition-all duration-300 motion-reduce:transition-none sticky top-0 h-dvh",
        sidebarCollapsed ? "w-[72px]" : "w-72"
      )}>
        {renderSidebar(false)}
      </aside>


      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile/Tablet Header */}
        <header className="lg:hidden bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 py-3">
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0" aria-label="Abrir menú">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72">
                {renderSidebar(true)}
              </SheetContent>
            </Sheet>
            
            <div className="flex items-center gap-2 min-w-0">
              {logoUrl ? (
                <img 
                  src={logoUrl} 
                  alt={siteSettings?.company_name || "Logo"} 
                  className="h-7 object-contain logo-transition"
                />
              ) : (
                <span className="font-heading font-bold text-sm truncate">
                  {siteSettings?.company_name || "ALEKSEY"} CMS
                </span>
              )}
            </div>


            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Buscar en el panel" title="Buscar en el panel" onClick={() => setPaletteOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
              <div className="hidden md:block"><BranchSwitcher /></div>
              <OfflineIndicator />
              <NotificationsBell onNavigate={(link) => { const h = link.split("#")[1]; if (h) setActiveTab(h); }} />
              <Link to="/">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Home className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Current Section Indicator */}
          <div className="px-4 pb-3">
            <div className="flex items-center gap-2 text-sm">
              {(() => {
                const currentItem = menuItems.find(item => item.id === activeTab);
                if (currentItem) {
                  return (
                    <>
                      <currentItem.icon className="h-4 w-4 text-primary" />
                      <span className="font-medium">{currentItem.label}</span>
                    </>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        </header>

        {/* Content */}
        <main id="admin-main" tabIndex={-1} className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto focus:outline-none">
          <div className="max-w-7xl mx-auto animate-fade-in">
            <ErrorBoundary
              key={activeTab}
              fallback={
                <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center">
                  <h2 className="text-lg font-semibold text-foreground mb-2">
                    No se pudo cargar esta sección
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    Ocurrió un error en este módulo. Cambia de sección o recarga la página.
                  </p>
                  <Button onClick={() => window.location.reload()}>Recargar</Button>
                </div>
              }
            >
              <Suspense fallback={<div className="flex items-center justify-center py-16"><div className="h-8 w-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" /></div>}>
                {renderContent()}
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
    </BranchProvider>
  );
};

const DashboardOverview = ({ onNavigateToMessages }: { onNavigateToMessages: () => void }) => {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    pendingMessages: 0,
    respondedMessages: 0,
    totalMessages: 0,
    pendingApplications: 0,
    reviewedApplications: 0,
    totalApplications: 0,
    machinery: 0,
    vehicles: 0,
    testimonials: 0,
  });
  const [recentMessages, setRecentMessages] = useState<{ id: string; name: string; email: string; status: string; created_at: string }[]>([]);
  const [recentApplications, setRecentApplications] = useState<{ id: string; name: string; position: string; status: string; created_at: string }[]>([]);
  const [messagesData, setMessagesData] = useState<{ month: string; count: number }[]>([]);
  const [quotesData, setQuotesData] = useState<{ month: string; count: number }[]>([]);
  const [quotesByTypeData, setQuotesByTypeData] = useState<{ type: string; count: number; fill: string }[]>([]);
  const [projectsData, setProjectsData] = useState<{ year: string; count: number }[]>([]);
  const [machineryData, setMachineryData] = useState<{ category: string; count: number }[]>([]);
  const [vehiclesData, setVehiclesData] = useState<{ category: string; count: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch all counts in parallel
        const [
          servicesRes, 
          projectsRes, 
          pendingMessagesRes, 
          respondedMessagesRes,
          totalMessagesRes,
          pendingAppsRes, 
          reviewedAppsRes,
          totalAppsRes,
          machineryRes, 
          vehiclesRes,
          testimonialsRes,
          recentMessagesRes,
          recentAppsRes,
        ] = await Promise.all([
          supabase.from("services").select("id", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("projects").select("id", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("status", "pending"),
          supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("status", "responded"),
          supabase.from("contact_messages").select("id", { count: "exact", head: true }),
          supabase.from("job_applications").select("id", { count: "exact", head: true }).eq("status", "pending"),
          supabase.from("job_applications").select("id", { count: "exact", head: true }).neq("status", "pending"),
          supabase.from("job_applications").select("id", { count: "exact", head: true }),
          supabase.from("machinery").select("id, category", { count: "exact" }).eq("is_active", true),
          supabase.from("vehicles").select("id, category", { count: "exact" }).eq("is_active", true),
          supabase.from("testimonials").select("id", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("contact_messages").select("id, name, email, status, created_at").order("created_at", { ascending: false }).limit(5),
          supabase.from("job_applications").select("id, name, position, status, created_at").order("created_at", { ascending: false }).limit(5),
        ]);

        setStats({
          services: servicesRes.count || 0,
          projects: projectsRes.count || 0,
          pendingMessages: pendingMessagesRes.count || 0,
          respondedMessages: respondedMessagesRes.count || 0,
          totalMessages: totalMessagesRes.count || 0,
          pendingApplications: pendingAppsRes.count || 0,
          reviewedApplications: reviewedAppsRes.count || 0,
          totalApplications: totalAppsRes.count || 0,
          machinery: machineryRes.count || 0,
          vehicles: vehiclesRes.count || 0,
          testimonials: testimonialsRes.count || 0,
        });

        setRecentMessages(recentMessagesRes.data || []);
        setRecentApplications(recentAppsRes.data || []);

        // Group machinery by category
        const machineryByCategory: Record<string, number> = {};
        machineryRes.data?.forEach((item) => {
          const cat = item.category || "Sin categoría";
          machineryByCategory[cat] = (machineryByCategory[cat] || 0) + 1;
        });
        setMachineryData(
          Object.entries(machineryByCategory)
            .map(([category, count]) => ({ category, count }))
            .sort((a, b) => b.count - a.count)
        );

        // Group vehicles by category
        const vehiclesByCategory: Record<string, number> = {};
        vehiclesRes.data?.forEach((item) => {
          const cat = item.category || "Sin categoría";
          vehiclesByCategory[cat] = (vehiclesByCategory[cat] || 0) + 1;
        });
        setVehiclesData(
          Object.entries(vehiclesByCategory)
            .map(([category, count]) => ({ category, count }))
            .sort((a, b) => b.count - a.count)
        );

        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        
        const { data: messages } = await supabase
          .from("contact_messages")
          .select("created_at, message")
          .gte("created_at", sixMonthsAgo.toISOString());

        const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
        const messagesByMonth: Record<string, number> = {};
        const quotesByMonth: Record<string, number> = {};
        const quotesByType: Record<string, number> = {
          "Maquinaria": 0,
          "Vehículos": 0,
          "Servicios": 0,
        };
        
        for (let i = 5; i >= 0; i--) {
          const date = new Date();
          date.setMonth(date.getMonth() - i);
          const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
          messagesByMonth[key] = 0;
          quotesByMonth[key] = 0;
        }

        messages?.forEach((msg) => {
          const date = new Date(msg.created_at);
          const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
          if (messagesByMonth[key] !== undefined) {
            messagesByMonth[key]++;
            // Check if it's a quote request
            const messageText = msg.message?.toLowerCase() || '';
            const isQuote = messageText.includes('[cotización') || messageText.includes('[cotizacion');
            
            if (isQuote) {
              quotesByMonth[key]++;
              // Detect type from message content - using exact format from QuickQuoteForm
              if (messageText.includes('[cotización de maquinaria') || messageText.includes('[cotizacion de maquinaria')) {
                quotesByType["Maquinaria"]++;
              } else if (messageText.includes('[cotización de vehículo') || messageText.includes('[cotizacion de vehiculo')) {
                quotesByType["Vehículos"]++;
              } else if (messageText.includes('[cotización de servicio') || messageText.includes('[cotizacion de servicio')) {
                quotesByType["Servicios"]++;
              }
            }
          }
        });

        setMessagesData(
          Object.entries(messagesByMonth).map(([month, count]) => ({ month, count }))
        );

        setQuotesData(
          Object.entries(quotesByMonth).map(([month, count]) => ({ month, count }))
        );

        const typeColors: Record<string, string> = {
          "Maquinaria": "hsl(25, 95%, 53%)",
          "Vehículos": "hsl(187, 85%, 43%)",
          "Servicios": "hsl(250, 80%, 60%)",
        };

        setQuotesByTypeData(
          Object.entries(quotesByType)
            .map(([type, count]) => ({ type, count, fill: typeColors[type] }))
            .filter(item => item.count > 0)
        );

        const { data: projects } = await supabase
          .from("projects")
          .select("year")
          .eq("is_active", true)
          .not("year", "is", null);

        const projectsByYear: Record<string, number> = {};
        projects?.forEach((proj) => {
          if (proj.year) {
            const yearStr = proj.year.toString();
            projectsByYear[yearStr] = (projectsByYear[yearStr] || 0) + 1;
          }
        });

        const sortedYears = Object.entries(projectsByYear)
          .sort(([a], [b]) => parseInt(a) - parseInt(b))
          .slice(-5)
          .map(([year, count]) => ({ year, count }));

        setProjectsData(sortedYears);

      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();

    // Subscribe to realtime updates for contact_messages
    const channel = supabase
      .channel(`dashboard-quotes-${Math.random().toString(36).slice(2)}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'contact_messages'
        },
        () => {
          console.log('New quote/message received, refreshing stats...');
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const statCards = [
    { label: "Servicios", value: stats.services, description: "Servicios activos", icon: Building2, color: "from-blue-500 to-blue-600" },
    { label: "Proyectos", value: stats.projects, description: "Proyectos publicados", icon: FolderOpen, color: "from-emerald-500 to-emerald-600" },
    { label: "Maquinaria", value: stats.machinery, description: "Equipos disponibles", icon: Truck, color: "from-orange-500 to-orange-600" },
    { label: "Vehículos", value: stats.vehicles, description: "Vehículos disponibles", icon: Car, color: "from-cyan-500 to-cyan-600" },
    { label: "Testimonios", value: stats.testimonials, description: "Testimonios activos", icon: Quote, color: "from-pink-500 to-pink-600" },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      pending: { label: "Pendiente", className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
      responded: { label: "Respondido", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
      reviewed: { label: "Revisado", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
      accepted: { label: "Aceptado", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400" },
      rejected: { label: "Rechazado", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    };
    const config = statusConfig[status] || { label: status, className: "bg-gray-100 text-gray-800" };
    return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${config.className}`}>{config.label}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl p-4 md:p-6 border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2">
              Bienvenido al Panel de Administración
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Gestiona todo el contenido de tu sitio web desde aquí.
            </p>
          </div>
          <NotificationsBell onNavigate={(link) => { const h = link.split("#")[1]; if (h && onNavigateToMessages && h === "messages") onNavigateToMessages(); }} />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
            <CardHeader className="pb-2 relative p-3 md:p-6">
              <div className="flex items-center justify-between">
                <CardDescription className="font-medium text-xs md:text-sm">{stat.label}</CardDescription>
                <div className={`bg-gradient-to-br ${stat.color} p-1.5 md:p-2 rounded-lg shadow-lg`}>
                  <stat.icon className="h-3 w-3 md:h-4 md:w-4 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl md:text-4xl font-bold">
                {isLoading ? (
                  <span className="inline-block w-8 md:w-12 h-8 md:h-10 bg-muted animate-pulse rounded" />
                ) : (
                  stat.value
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 md:p-6 pt-0">
              <p className="text-xs md:text-sm text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Realtime Notifications & Messages Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Realtime Notifications List */}
        <RealtimeNotificationsList onNavigateToMessages={onNavigateToMessages} />

        {/* Messages Summary */}
        {/* Messages Summary */}
        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Mail className="h-4 w-4 md:h-5 md:w-5 text-amber-500" />
                </div>
                Mensajes de Contacto
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-amber-600">{stats.pendingMessages}</p>
                <p className="text-xs text-muted-foreground">Pendientes</p>
              </div>
              <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-green-600">{stats.respondedMessages}</p>
                <p className="text-xs text-muted-foreground">Respondidos</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.totalMessages}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground mb-3">Últimos mensajes</p>
              {recentMessages.length > 0 ? (
                recentMessages.slice(0, 4).map((msg) => (
                  <div key={msg.id} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm truncate">{msg.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{msg.email}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      {getStatusBadge(msg.status || 'pending')}
                      <span className="text-xs text-muted-foreground hidden md:inline">{formatDate(msg.created_at)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No hay mensajes recientes</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Applications Summary */}
        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-purple-500/10 via-purple-500/5 to-transparent p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Users className="h-4 w-4 md:h-5 md:w-5 text-purple-500" />
                </div>
                Postulaciones de Empleo
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-amber-600">{stats.pendingApplications}</p>
                <p className="text-xs text-muted-foreground">Pendientes</p>
              </div>
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-blue-600">{stats.reviewedApplications}</p>
                <p className="text-xs text-muted-foreground">Revisadas</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-xl">
                <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.totalApplications}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground mb-3">Últimas postulaciones</p>
              {recentApplications.length > 0 ? (
                recentApplications.slice(0, 4).map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm truncate">{app.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{app.position}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      {getStatusBadge(app.status || 'pending')}
                      <span className="text-xs text-muted-foreground hidden md:inline">{formatDate(app.created_at)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No hay postulaciones recientes</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-amber-500/10">
                    <Mail className="h-4 w-4 md:h-5 md:w-5 text-amber-500" />
                  </div>
                  Mensajes por Mes
                </CardTitle>
                <CardDescription className="text-xs md:text-sm mt-1">Últimos 6 meses</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">
                  {messagesData.reduce((acc, curr) => acc + curr.count, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Total mensajes</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 p-4 md:p-6">
            {isLoading ? (
              <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
            ) : (
              <ChartContainer
                config={{
                  count: { label: "Mensajes", color: "hsl(38, 92%, 50%)" },
                }}
                className="h-48 md:h-64"
              >
                <BarChart data={messagesData} barCategoryGap="20%">
                  <defs>
                    <linearGradient id="messagesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(38, 92%, 50%)" stopOpacity={1} />
                      <stop offset="100%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    vertical={false}
                    className="stroke-muted/50" 
                  />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                    dx={-8}
                  />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="url(#messagesGradient)" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={50}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-emerald-500/10">
                    <FolderOpen className="h-4 w-4 md:h-5 md:w-5 text-emerald-500" />
                  </div>
                  Proyectos por Año
                </CardTitle>
                <CardDescription className="text-xs md:text-sm mt-1">Distribución de proyectos</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">
                  {projectsData.reduce((acc, curr) => acc + curr.count, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Total proyectos</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 p-4 md:p-6">
            {isLoading ? (
              <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
            ) : projectsData.length > 0 ? (
              <ChartContainer
                config={{
                  count: { label: "Proyectos", color: "hsl(152, 69%, 40%)" },
                }}
                className="h-48 md:h-64"
              >
                <BarChart data={projectsData} barCategoryGap="20%">
                  <defs>
                    <linearGradient id="projectsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(152, 69%, 40%)" stopOpacity={1} />
                      <stop offset="100%" stopColor="hsl(152, 69%, 40%)" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    vertical={false}
                    className="stroke-muted/50" 
                  />
                  <XAxis 
                    dataKey="year" 
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    dy={8}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                    dx={-8}
                  />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="url(#projectsGradient)" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={50}
                  />
                </BarChart>
              </ChartContainer>
            ) : (
              <div className="h-48 md:h-64 flex items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl border border-dashed border-border">
                <div className="text-center">
                  <div className="p-3 rounded-full bg-muted/50 w-fit mx-auto mb-3">
                    <FolderOpen className="h-8 w-8 md:h-10 md:w-10 opacity-50" />
                  </div>
                  <p className="text-sm font-medium">No hay datos disponibles</p>
                  <p className="text-xs text-muted-foreground mt-1">Agrega proyectos con año asignado</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quote Trend Chart */}
      <Card className="border-none shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-rose-500/10 via-rose-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-rose-500/10">
                  <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-rose-500" />
                </div>
                Tendencia de Cotizaciones
              </CardTitle>
              <CardDescription className="text-xs md:text-sm mt-1">Solicitudes de cotización por mes</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">
                {quotesData.reduce((acc, curr) => acc + curr.count, 0)}
              </p>
              <p className="text-xs text-muted-foreground">Total cotizaciones</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 p-4 md:p-6">
          {isLoading ? (
            <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
          ) : (
            <ChartContainer
              config={{
                count: { label: "Cotizaciones", color: "hsl(350, 89%, 60%)" },
              }}
              className="h-48 md:h-64"
            >
              <AreaChart data={quotesData}>
                <defs>
                  <linearGradient id="quotesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(350, 89%, 60%)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(350, 89%, 60%)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false}
                  className="stroke-muted/50" 
                />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={false}
                  axisLine={false}
                  dy={8}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                  dx={-8}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  cursor={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone"
                  dataKey="count" 
                  stroke="hsl(350, 89%, 60%)" 
                  strokeWidth={3}
                  fill="url(#quotesGradient)"
                  dot={{ fill: 'hsl(350, 89%, 60%)', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: 'hsl(350, 89%, 60%)', stroke: 'hsl(var(--background))', strokeWidth: 2 }}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      {/* Quotes by Type Chart */}
      <Card className="border-none shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-violet-500/10 via-violet-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-violet-500/10">
                  <FileText className="h-4 w-4 md:h-5 md:w-5 text-violet-500" />
                </div>
                Cotizaciones por Tipo
              </CardTitle>
              <CardDescription className="text-xs md:text-sm mt-1">Desglose por categoría de solicitud</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">
                {quotesByTypeData.reduce((acc, curr) => acc + curr.count, 0)}
              </p>
              <p className="text-xs text-muted-foreground">Total cotizaciones</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 p-4 md:p-6">
          {isLoading ? (
            <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
          ) : quotesByTypeData.length > 0 ? (
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-full md:w-1/2 h-48 md:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={quotesByTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="count"
                      strokeWidth={0}
                    >
                      {quotesByTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name, props) => [`${value} solicitudes`, props.payload.type]}
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full md:w-1/2 space-y-3">
                {quotesByTypeData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="font-medium text-sm">{item.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold">{item.count}</span>
                      <span className="text-xs text-muted-foreground">
                        ({Math.round((item.count / quotesByTypeData.reduce((a, b) => a + b.count, 0)) * 100)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-48 md:h-64 flex items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl border border-dashed border-border">
              <div className="text-center">
                <div className="p-3 rounded-full bg-muted/50 w-fit mx-auto mb-3">
                  <FileText className="h-8 w-8 md:h-10 md:w-10 opacity-50" />
                </div>
                <p className="text-sm font-medium">No hay cotizaciones registradas</p>
                <p className="text-xs text-muted-foreground mt-1">Las solicitudes de cotización aparecerán aquí</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-orange-500/10">
                    <Truck className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
                  </div>
                  Maquinaria por Categoría
                </CardTitle>
                <CardDescription className="text-xs md:text-sm mt-1">Distribución de equipos</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">{stats.machinery}</p>
                <p className="text-xs text-muted-foreground">Total equipos</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 p-4 md:p-6">
            {isLoading ? (
              <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
            ) : machineryData.length > 0 ? (
              <ChartContainer
                config={{
                  count: { label: "Equipos", color: "hsl(25, 95%, 53%)" },
                }}
                className="h-48 md:h-64"
              >
                <BarChart data={machineryData} barCategoryGap="20%" layout="vertical">
                  <defs>
                    <linearGradient id="machineryGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="hsl(25, 95%, 53%)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="hsl(25, 95%, 53%)" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    horizontal={false}
                    className="stroke-muted/50" 
                  />
                  <XAxis 
                    type="number"
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <YAxis 
                    type="category"
                    dataKey="category"
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    width={90}
                  />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="url(#machineryGradient)" 
                    radius={[0, 8, 8, 0]}
                    maxBarSize={30}
                  />
                </BarChart>
              </ChartContainer>
            ) : (
              <div className="h-48 md:h-64 flex items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl border border-dashed border-border">
                <div className="text-center">
                  <div className="p-3 rounded-full bg-muted/50 w-fit mx-auto mb-3">
                    <Truck className="h-8 w-8 md:h-10 md:w-10 opacity-50" />
                  </div>
                  <p className="text-sm font-medium">No hay maquinaria registrada</p>
                  <p className="text-xs text-muted-foreground mt-1">Agrega equipos desde la sección Maquinaria</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-cyan-500/10 via-cyan-500/5 to-transparent rounded-t-xl p-4 md:p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500/10">
                    <Car className="h-4 w-4 md:h-5 md:w-5 text-cyan-500" />
                  </div>
                  Vehículos por Categoría
                </CardTitle>
                <CardDescription className="text-xs md:text-sm mt-1">Distribución de flota</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">{stats.vehicles}</p>
                <p className="text-xs text-muted-foreground">Total vehículos</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 p-4 md:p-6">
            {isLoading ? (
              <div className="h-48 md:h-64 bg-muted animate-pulse rounded-lg" />
            ) : vehiclesData.length > 0 ? (
              <ChartContainer
                config={{
                  count: { label: "Vehículos", color: "hsl(187, 85%, 43%)" },
                }}
                className="h-48 md:h-64"
              >
                <BarChart data={vehiclesData} barCategoryGap="20%" layout="vertical">
                  <defs>
                    <linearGradient id="vehiclesGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="hsl(187, 85%, 43%)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="hsl(187, 85%, 43%)" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid 
                    strokeDasharray="3 3" 
                    horizontal={false}
                    className="stroke-muted/50" 
                  />
                  <XAxis 
                    type="number"
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <YAxis 
                    type="category"
                    dataKey="category"
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                    tickLine={false}
                    axisLine={false}
                    width={90}
                  />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="url(#vehiclesGradient)" 
                    radius={[0, 8, 8, 0]}
                    maxBarSize={30}
                  />
                </BarChart>
              </ChartContainer>
            ) : (
              <div className="h-48 md:h-64 flex items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl border border-dashed border-border">
                <div className="text-center">
                  <div className="p-3 rounded-full bg-muted/50 w-fit mx-auto mb-3">
                    <Car className="h-8 w-8 md:h-10 md:w-10 opacity-50" />
                  </div>
                  <p className="text-sm font-medium">No hay vehículos registrados</p>
                  <p className="text-xs text-muted-foreground mt-1">Agrega vehículos desde la sección Vehículos</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;

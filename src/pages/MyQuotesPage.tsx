import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, FileText, Calculator, MessageSquare, LogOut, Plus, Download, RotateCw } from "lucide-react";
import Footer from "@/components/Footer";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Helmet } from "react-helmet-async";
import { downloadQuotePdf } from "@/lib/quotePdf";
import MessageThread from "@/components/MessageThread";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClientRequestTracking from "@/components/portal/ClientRequestTracking";
import { isQuoteMessage } from "@/lib/quoteMessage";
import { requestStatusLabel } from "@/lib/requestStatus";
import QuotePriceSummary from "@/components/QuotePriceSummary";
import { QUOTE_PRICE_COLUMNS, formatPEN, type StoredQuotePrice } from "@/lib/excavatorPricing";
import ClientBookings from "@/components/portal/ClientBookings";
import ClientDocuments from "@/components/portal/ClientDocuments";
import LeaveReviewForm from "@/components/portal/LeaveReviewForm";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

interface MyMessage extends StoredQuotePrice {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  status: string;
  created_at: string;
}

const isQuote = (m: MyMessage) => isQuoteMessage(m.message);

const STATUS_VARIANT: Record<string, "default" | "secondary" | "outline"> = {
  pending: "default",
  read: "secondary",
  in_progress: "default",
  responded: "secondary",
  closed: "outline",
};

const statusBadge = (status: string) => (
  <Badge variant={STATUS_VARIANT[status] ?? "outline"}>{requestStatusLabel(status)}</Badge>
);

const MyQuotesPage = () => {
  const { user, isLoading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<MyMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [openThread, setOpenThread] = useState<MyMessage | null>(null);
  const [unread, setUnread] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!authLoading && !user) navigate("/portal/login");
  }, [user, authLoading, navigate]);

  const computeUnread = (msgs: MyMessage[]) => {
    (async () => {
      const ids = msgs.map((m) => m.id);
      if (ids.length === 0) return;
      const { data } = await (supabase as any)
        .from("message_replies")
        .select("message_id, created_at, author_role, is_internal")
        .in("message_id", ids)
        .eq("author_role", "admin")
        .eq("is_internal", false);
      const counts: Record<string, number> = {};
      (data || []).forEach((r: any) => {
        const key = `portal_seen_${r.message_id}`;
        const seen = Number(localStorage.getItem(key) || 0);
        if (new Date(r.created_at).getTime() > seen) {
          counts[r.message_id] = (counts[r.message_id] || 0) + 1;
        }
      });
      setUnread(counts);
    })();
  };

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data, error } = await supabase
        .from("contact_messages")
        .select(`id, name, email, phone, message, status, created_at, user_id, ${QUOTE_PRICE_COLUMNS}`)
        .or(`user_id.eq.${user.id},email.eq.${user.email}`)
        .is("deleted_at", null)
        .order("created_at", { ascending: false });
      if (!error && data) {
        setMessages(data as unknown as MyMessage[]);
        computeUnread(data as unknown as MyMessage[]);
      }
      setLoading(false);
    };
    load();

    const ch = supabase
      .channel("portal-replies")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "message_replies" },
        (payload: any) => {
          const r = payload.new;
          if (r.author_role !== "admin" || r.is_internal) return;
          setUnread((prev) => ({ ...prev, [r.message_id]: (prev[r.message_id] || 0) + 1 }));
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [user]);

  const openChat = (m: MyMessage) => {
    setOpenThread(m);
    localStorage.setItem(`portal_seen_${m.id}`, String(Date.now()));
    setUnread((prev) => { const n = { ...prev }; delete n[m.id]; return n; });
  };

  const handleDownloadPdf = async (m: MyMessage) => {
    try {
      await downloadQuotePdf({
        companyName: "ALEKSEY",
        companyTagline: "Ingeniería y Construcción",
        quoteId: m.id,
        date: new Date(m.created_at),
        title: isQuote(m) ? "Solicitud de Cotización" : "Mensaje de Contacto",
        customer: { name: m.name, email: m.email, phone: m.phone || undefined },
        details: [
          { label: "Estado", value: requestStatusLabel(m.status) },
          { label: "Fecha", value: format(new Date(m.created_at), "PPp", { locale: es }) },
          ...(m.quote_total != null
            ? [{ label: m.quote_tax == null ? "Total (IGV incluido)" : "Total con IGV", value: formatPEN(Number(m.quote_total)) }]
            : []),
        ],
        message: m.message,
      }, `solicitud-${m.id.slice(0, 8)}.pdf`);
      toast({ title: "PDF descargado" });
    } catch (e: any) {
      toast({ title: "Error al generar PDF", description: e.message, variant: "destructive" });
    }
  };

  const handleReQuote = (m: MyMessage) => {
    // Extract original equipment hint and pre-fill quote
    navigate("/cotizar");
  };

  // Lets an assistant in the visitor's browser read what this page already shows.
  useWebMCP({
    name: "list_shown_requests",
    description:
      "Lista las solicitudes y cotizaciones que la página Mis solicitudes muestra a la persona que inició sesión, con su estado y total si lo tiene.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: () =>
      runWebMCPTool("list_shown_requests", () => {
        if (authLoading || loading) return "Las solicitudes todavía se están cargando.";
        if (messages.length === 0) return "No hay solicitudes.";
        return messages
          .map((m) => {
            const total = m.quote_total != null ? ` · Total ${formatPEN(Number(m.quote_total))}` : "";
            const date = format(new Date(m.created_at), "P", { locale: es });
            return `${m.id}: ${isQuote(m) ? "Cotización" : "Mensaje"} · ${requestStatusLabel(m.status)} · ${date}${total}`;
          })
          .join("\n");
      }),
  });

  if (authLoading || loading) {
    return <div className="min-h-dvh flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const quotes = messages.filter(isQuote);
  const contacts = messages.filter((m) => !isQuote(m));
  const pending = messages.filter((m) => m.status === "pending").length;

  return (
    <div className="min-h-dvh bg-background">
      <Helmet>
        <title>Mis solicitudes | Portal del cliente</title>
        <meta name="description" content="Consulta, descarga y chatea sobre tus solicitudes de cotización." />
      </Helmet>
      <section className="pt-32 pb-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">Mis solicitudes</h1>
              <p className="text-secondary-foreground/80 mt-1">Hola, {user?.email}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Link to="/cotizar"><Button><Plus className="h-4 w-4 mr-1" /> Nueva cotización</Button></Link>
              <Link to="/referidos"><Button variant="secondary">🎁 Referidos</Button></Link>
              <Button variant="outline" onClick={async () => { await signOut(); navigate("/"); }}>
                <LogOut className="h-4 w-4 mr-1" /> Cerrar sesión
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Card><CardContent className="pt-4"><p className="text-2xl font-bold">{messages.length}</p><p className="text-xs text-muted-foreground">Total</p></CardContent></Card>
            <Card><CardContent className="pt-4"><p className="text-2xl font-bold text-amber-600">{pending}</p><p className="text-xs text-muted-foreground">Pendientes</p></CardContent></Card>
            <Card><CardContent className="pt-4"><p className="text-2xl font-bold text-blue-600">{quotes.length}</p><p className="text-xs text-muted-foreground">Cotizaciones</p></CardContent></Card>
            <Card><CardContent className="pt-4"><p className="text-2xl font-bold text-purple-600">{contacts.length}</p><p className="text-xs text-muted-foreground">Mensajes</p></CardContent></Card>
          </div>

          <Tabs defaultValue="solicitudes" className="w-full">
            <TabsList className="grid grid-cols-4 w-full max-w-xl">
              <TabsTrigger value="solicitudes">Solicitudes</TabsTrigger>
              <TabsTrigger value="reservas">Reservas</TabsTrigger>
              <TabsTrigger value="documentos">Documentos</TabsTrigger>
              <TabsTrigger value="resenas">Reseñas</TabsTrigger>
            </TabsList>

            <TabsContent value="solicitudes" className="mt-4">
              {messages.length === 0 ? (
                <Card>
                  <CardContent className="py-16 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Aún no tienes solicitudes registradas.</p>
                    <Link to="/cotizar"><Button>Solicitar primera cotización</Button></Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {messages.map((m) => {
                    const quote = isQuote(m);
                    return (
                      <Card key={m.id}>
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between gap-3 flex-wrap">
                            <div className="flex items-center gap-2">
                              {quote ? <Calculator className="h-5 w-5 text-blue-600" /> : <MessageSquare className="h-5 w-5 text-purple-600" />}
                              <CardTitle className="text-base">{quote ? "Solicitud de cotización" : "Mensaje de contacto"}</CardTitle>
                              {statusBadge(m.status)}
                            </div>
                            <p className="text-xs text-muted-foreground">{format(new Date(m.created_at), "PPp", { locale: es })}</p>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <pre className="text-sm whitespace-pre-wrap font-sans line-clamp-6 text-muted-foreground">{m.message}</pre>
                          <QuotePriceSummary price={m} />
                          <div className="flex gap-2 flex-wrap">
                            <Button size="sm" variant={unread[m.id] ? "default" : "outline"} onClick={() => openChat(m)} className="relative">
                              <MessageSquare className="h-3.5 w-3.5 mr-1" /> Seguimiento y chat
                              {unread[m.id] ? (
                                <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold">
                                  {unread[m.id]}
                                </span>
                              ) : null}
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDownloadPdf(m)}>
                              <Download className="h-3.5 w-3.5 mr-1" /> PDF
                            </Button>
                            {quote && (
                              <Button size="sm" variant="ghost" onClick={() => handleReQuote(m)}>
                                <RotateCw className="h-3.5 w-3.5 mr-1" /> Re-cotizar
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="reservas" className="mt-4">
              {user?.email && <ClientBookings email={user.email} />}
            </TabsContent>

            <TabsContent value="documentos" className="mt-4">
              {user && <ClientDocuments userId={user.id} />}
            </TabsContent>

            <TabsContent value="resenas" className="mt-4">
              <LeaveReviewForm />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Dialog open={!!openThread} onOpenChange={(v) => !v && setOpenThread(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Solicitud del {openThread && format(new Date(openThread.created_at), "PP", { locale: es })}</DialogTitle>
          </DialogHeader>
          {openThread && (
            <ClientRequestTracking messageId={openThread.id} status={openThread.status} createdAt={openThread.created_at} />
          )}
          {openThread && user && (
            <MessageThread
              messageId={openThread.id}
              currentUserId={user.id}
              currentUserName={user.email}
              asRole="customer"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default MyQuotesPage;

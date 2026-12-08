import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { ArrowRight, Inbox, Loader2, MessageSquareText, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { requestStatusLabel } from "@/lib/requestStatus";

interface ClientRequestTrackingProps {
  messageId: string;
  status: string;
  createdAt: string;
}

const when = (value: string) => format(new Date(value), "dd MMM yyyy, HH:mm", { locale: es });

/** What a client sees of their own request: its state changes and the comments the team shared with them. */
const ClientRequestTracking = ({ messageId, status, createdAt }: ClientRequestTrackingProps) => {
  const { data: events = [], isLoading, isError } = useQuery({
    queryKey: ["my-request-tracking", messageId, status],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_my_request_tracking", { _message_id: messageId });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <section className="rounded-lg border bg-card p-4 space-y-3" aria-label="Seguimiento">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading font-semibold">Seguimiento</h3>
        <p className="text-sm">
          <span className="text-muted-foreground">Estado actual: </span>
          <span className="font-medium">{requestStatusLabel(status)}</span>
        </p>
      </div>
      <ol className="space-y-3 border-l border-border pl-4">
        <li className="flex items-start gap-2 text-sm">
          <Inbox className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
          <div>
            <p>Solicitud recibida</p>
            <p className="text-xs text-muted-foreground">{when(createdAt)}</p>
          </div>
        </li>
        {isLoading && (
          <li className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Cargando historial…
          </li>
        )}
        {isError && <li className="text-sm text-destructive">No se pudo cargar el historial.</li>}
        {events.map((event) =>
          event.kind === "comment" ? (
            <li key={event.id} className="flex items-start gap-2 text-sm">
              <MessageSquareText className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="whitespace-pre-wrap break-words rounded-md bg-muted/60 px-3 py-2">{event.body}</p>
                <p className="text-xs text-muted-foreground mt-1">Equipo ALEKSEY · {when(event.created_at)}</p>
              </div>
            </li>
          ) : (
            <li key={event.id} className="flex items-start gap-2 text-sm">
              <RefreshCw className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
              <div>
                <p className="flex flex-wrap items-center gap-1.5">
                  <span className="text-muted-foreground">{requestStatusLabel(event.from_status)}</span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <span className="font-medium">{requestStatusLabel(event.to_status)}</span>
                </p>
                <p className="text-xs text-muted-foreground">{when(event.created_at)}</p>
              </div>
            </li>
          ),
        )}
      </ol>
    </section>
  );
};

export default ClientRequestTracking;

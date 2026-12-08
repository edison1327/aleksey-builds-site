import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { ArrowRight, Inbox, Loader2, MessageSquareText, RefreshCw, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { REQUEST_STATUSES, requestStatusLabel } from "@/lib/requestStatus";

interface TrackingEvent {
  id: string;
  kind: string;
  from_status: string | null;
  to_status: string | null;
  body: string | null;
  visible_to_client: boolean;
  author_name: string | null;
  created_at: string;
}

interface RequestTrackingProps {
  messageId: string;
  status: string;
  createdAt: string;
  onStatusChange: (status: string) => void;
}

const MAX_COMMENT = 2000;
const when = (value: string) => format(new Date(value), "dd MMM yyyy, HH:mm", { locale: es });

/** Status, history and internal comments of one contact request or quote. */
const RequestTracking = ({ messageId, status, createdAt, onStatusChange }: RequestTrackingProps) => {
  const [comment, setComment] = useState("");
  const [shareWithClient, setShareWithClient] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const queryClient = useQueryClient();
  // The status is part of the key so a change made elsewhere reloads the history.
  const queryKey = ["request-tracking", messageId, status];

  const { data: events = [], isLoading, isError } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_message_events")
        .select("id, kind, from_status, to_status, body, visible_to_client, author_name, created_at")
        .eq("message_id", messageId)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as TrackingEvent[];
    },
  });

  const reload = () => queryClient.invalidateQueries({ queryKey: ["request-tracking", messageId] });

  const changeStatus = async (next: string) => {
    if (next === status) return;
    setIsSaving(true);
    const { error } = await supabase.from("contact_messages").update({ status: next }).eq("id", messageId);
    setIsSaving(false);
    if (error) {
      toast({ title: "No se pudo cambiar el estado", description: error.message, variant: "destructive" });
      return;
    }
    onStatusChange(next);
    toast({ title: "Estado actualizado", description: requestStatusLabel(next) });
  };

  const addComment = async () => {
    const body = comment.trim();
    if (!body) return;
    setIsSaving(true);
    const { error } = await supabase.from("contact_message_events").insert({ message_id: messageId, kind: "comment", body, visible_to_client: shareWithClient });
    setIsSaving(false);
    if (error) {
      toast({ title: "No se pudo guardar el comentario", description: error.message, variant: "destructive" });
      return;
    }
    setComment("");
    setShareWithClient(false);
    reload();
  };

  const removeComment = async (id: string) => {
    if (!confirm("¿Eliminar este comentario?")) return;
    const { error } = await supabase.from("contact_message_events").delete().eq("id", id);
    if (error) {
      toast({ title: "No se pudo eliminar el comentario", description: error.message, variant: "destructive" });
      return;
    }
    reload();
  };

  return (
    <section className="rounded-lg border bg-card p-4 space-y-4" aria-label="Seguimiento">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-heading font-semibold">Seguimiento</h3>
          <p className="text-xs text-muted-foreground">El cliente ve los cambios de estado y solo los comentarios que marques como visibles.</p>
        </div>
        <div className="w-full sm:w-52 space-y-1">
          <Label htmlFor={`status-${messageId}`} className="text-xs text-muted-foreground">Estado</Label>
          <Select value={status} onValueChange={changeStatus} disabled={!isAdmin || isSaving}>
            <SelectTrigger id={`status-${messageId}`}>
              <SelectValue>{requestStatusLabel(status)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {REQUEST_STATUSES.map((item) => (
                <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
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
                <p className="text-xs text-muted-foreground mt-1">
                  {event.author_name || "Sistema"} · {when(event.created_at)} ·{" "}
                  <span className={event.visible_to_client ? "font-medium text-primary" : undefined}>
                    {event.visible_to_client ? "Visible para el cliente" : "Interno"}
                  </span>
                </p>
              </div>
              {isAdmin && (
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => removeComment(event.id)} aria-label="Eliminar comentario">
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              )}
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
                <p className="text-xs text-muted-foreground">
                  {event.author_name || "Sistema"} · {when(event.created_at)}
                </p>
              </div>
            </li>
          ),
        )}
      </ol>

      {isAdmin && (
        <div className="space-y-2">
          <Label htmlFor={`comment-${messageId}`}>Nuevo comentario</Label>
          <Textarea
            id={`comment-${messageId}`}
            value={comment}
            onChange={(e) => setComment(e.target.value.slice(0, MAX_COMMENT))}
            placeholder="Ej.: Llamé al cliente, enviaremos la propuesta el lunes."
            rows={2}
          />
          <div className="flex items-center gap-2">
            <Checkbox
              id={`share-${messageId}`}
              checked={shareWithClient}
              onCheckedChange={(value) => setShareWithClient(value === true)}
            />
            <Label htmlFor={`share-${messageId}`} className="text-sm font-normal">
              Visible para el cliente en su portal
            </Label>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">{comment.length}/{MAX_COMMENT}</span>
            <Button size="sm" onClick={addComment} disabled={isSaving || !comment.trim()}>
              {isSaving && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
              Agregar comentario
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default RequestTracking;

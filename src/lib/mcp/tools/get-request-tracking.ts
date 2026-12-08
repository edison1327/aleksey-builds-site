import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requestStatusLabel } from "../../requestStatus";
import { failed, notSignedIn, supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_request_tracking",
  title: "Seguimiento de una solicitud",
  description:
    "Devuelve el historial de una solicitud propia: cambios de estado y comentarios que el equipo compartió con el cliente. Usa el id que entrega list_my_requests.",
  inputSchema: {
    request_id: z.string().uuid().describe("Id de la solicitud, tal como lo devuelve list_my_requests."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ request_id }, ctx) => {
    if (!ctx.isAuthenticated()) return notSignedIn();
    // The function returns only the caller's own request, and only what was marked visible to the client.
    const { data, error } = await supabaseForUser(ctx).rpc("get_my_request_tracking", { _message_id: request_id });
    if (error) return failed();
    const events = ((data ?? []) as Record<string, unknown>[]).map((event) => ({
      kind: event.kind === "comment" ? "comentario" : "cambio de estado",
      from_status: event.from_status ? requestStatusLabel(event.from_status as string) : null,
      to_status: event.to_status ? requestStatusLabel(event.to_status as string) : null,
      comment: (event.body as string | null) ?? null,
      created_at: event.created_at as string,
    }));
    return { content: [{ type: "text", text: JSON.stringify(events) }], structuredContent: { events } };
  },
});

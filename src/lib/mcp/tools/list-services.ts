import { defineTool } from "@lovable.dev/mcp-js";
import { failed, notSignedIn, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_services",
  title: "Servicios",
  description: "Lista los servicios publicados en el sitio, con su descripción y características.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    if (!ctx.isAuthenticated()) return notSignedIn();
    const { data, error } = await supabaseForUser(ctx)
      .from("services")
      .select("id, title, description, features")
      .eq("is_active", true)
      .order("sort_order")
      .limit(100);
    if (error) return failed();
    const services = (data ?? []).map((row) => ({
      id: row.id as string,
      title: row.title as string,
      description: (row.description as string | null) ?? null,
      features: ((row.features as string[] | null) ?? []).map(String),
    }));
    return { content: [{ type: "text", text: JSON.stringify(services) }], structuredContent: { services } };
  },
});

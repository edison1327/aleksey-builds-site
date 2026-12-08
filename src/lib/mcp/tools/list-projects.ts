import { defineTool } from "@lovable.dev/mcp-js";
import { failed, notSignedIn, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_projects",
  title: "Proyectos",
  description: "Lista los proyectos publicados en el sitio, con su categoría, ubicación y año.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    if (!ctx.isAuthenticated()) return notSignedIn();
    const { data, error } = await supabaseForUser(ctx)
      .from("projects")
      .select("id, title, description, category, location, year, slug")
      .eq("is_active", true)
      .is("deleted_at", null)
      .order("sort_order")
      .limit(100);
    if (error) return failed();
    const projects = (data ?? []).map((row) => ({
      id: row.id as string,
      title: row.title as string,
      description: (row.description as string | null) ?? null,
      category: (row.category as string | null) ?? null,
      location: (row.location as string | null) ?? null,
      year: (row.year as number | null) ?? null,
      slug: (row.slug as string | null) ?? null,
    }));
    return { content: [{ type: "text", text: JSON.stringify(projects) }], structuredContent: { projects } };
  },
});

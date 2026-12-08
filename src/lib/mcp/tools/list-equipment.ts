import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { failed, notSignedIn, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_equipment",
  title: "Maquinaria y vehículos",
  description: "Lista la maquinaria o los vehículos publicados en el catálogo del sitio, con su categoría, marca, modelo y disponibilidad.",
  inputSchema: {
    kind: z.enum(["maquinaria", "vehiculos"]).describe("Qué catálogo consultar."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ kind }, ctx) => {
    if (!ctx.isAuthenticated()) return notSignedIn();
    const { data, error } = await supabaseForUser(ctx)
      .from(kind === "maquinaria" ? "machinery" : "vehicles")
      .select("id, name, description, category, brand, model, is_available")
      .eq("is_active", true)
      .order("sort_order")
      .limit(100);
    if (error) return failed();
    const items = (data ?? []).map((row) => ({
      id: row.id as string,
      name: row.name as string,
      description: (row.description as string | null) ?? null,
      category: (row.category as string | null) ?? null,
      brand: (row.brand as string | null) ?? null,
      model: (row.model as string | null) ?? null,
      available: Boolean(row.is_available),
    }));
    return { content: [{ type: "text", text: JSON.stringify(items) }], structuredContent: { items } };
  },
});

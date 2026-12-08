import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requestStatusLabel } from "../../requestStatus";
import { isQuoteMessage } from "../../quoteMessage";
import { failed, notSignedIn, supabaseForUser } from "../supabase";

const COLUMNS =
  "id, message, status, created_at, quote_rate_name, quote_days, quote_hours_per_day, quote_unit, quote_subtotal, quote_tax, quote_tax_included, quote_total";

export default defineTool({
  name: "list_my_requests",
  title: "Mis solicitudes",
  description:
    "Lista las solicitudes de contacto y cotizaciones de la cuenta que inició sesión, con su estado y, si lo tiene, el total calculado en soles.",
  inputSchema: {
    limit: z.number().int().min(1).max(50).optional().describe("Cuántas solicitudes devolver, de la más reciente a la más antigua (por defecto 20)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    if (!ctx.isAuthenticated()) return notSignedIn();
    const userId = ctx.getUserId();
    const email = ctx.getUserEmail();
    // Same scope as "Mis solicitudes": the caller's own requests, even for panel staff.
    const own = [`user_id.eq.${userId}`];
    if (email && /^[^\s",()\\]+@[^\s",()\\]+$/.test(email)) own.push(`email.eq."${email}"`);
    const { data, error } = await supabaseForUser(ctx)
      .from("contact_messages")
      .select(COLUMNS)
      .or(own.join(","))
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(limit ?? 20);
    if (error) return failed();
    const requests = (data ?? []).map((row) => ({
      id: row.id as string,
      type: isQuoteMessage(row.message as string) ? "cotización" : "mensaje",
      status: requestStatusLabel(row.status as string),
      created_at: row.created_at as string,
      message: row.message as string,
      quote:
        row.quote_total == null
          ? null
          : {
              excavator_type: (row.quote_rate_name as string | null) ?? null,
              days: (row.quote_days as number | null) ?? null,
              hours_per_day: row.quote_hours_per_day == null ? null : Number(row.quote_hours_per_day),
              subtotal_pen: row.quote_subtotal == null ? null : Number(row.quote_subtotal),
              igv_pen: row.quote_tax == null ? null : Number(row.quote_tax),
              igv_included_in_price: Boolean(row.quote_tax_included),
              total_pen: Number(row.quote_total),
            },
    }));
    return { content: [{ type: "text", text: JSON.stringify(requests) }], structuredContent: { requests } };
  },
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminQuoteForm from "./AdminQuoteForm";
import { isQuoteMessage } from "@/lib/quoteMessage";

const insert = vi.fn();
const invoke = vi.fn(() => Promise.resolve({ data: { success: true }, error: null }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: { invoke: (...args: unknown[]) => invoke(...(args as [])) },
    from: (table: string) => ({
      select: () => ({ order: () => Promise.resolve({ data: [], error: null }) }),
      insert: (row: unknown) => {
        insert(table, row);
        return { select: () => ({ maybeSingle: () => Promise.resolve({ data: { id: "q1" }, error: null }) }) };
      },
    }),
  },
}));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: { email: "admin@aleksey.com.pe" } }) }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: vi.fn() }) }));
vi.mock("@/lib/auditLog", () => ({ logAction: vi.fn() }));

describe("AdminQuoteForm", () => {
  beforeEach(() => insert.mockClear());

  it("does not save a quote without client name, email and item", async () => {
    render(<AdminQuoteForm open onOpenChange={() => {}} onCreated={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Guardar cotización" }));
    expect(await screen.findByText("El nombre es requerido")).toBeInTheDocument();
    expect(insert).not.toHaveBeenCalled();
  });

  it("saves the request as a pending quote that Cotizaciones recognises", async () => {
    const onCreated = vi.fn();
    render(<AdminQuoteForm open onOpenChange={() => {}} onCreated={onCreated} />);
    fireEvent.change(screen.getByLabelText("Nombre del cliente *"), { target: { value: "Ana Torres" } });
    fireEvent.change(screen.getByLabelText("Correo *"), { target: { value: "ana@example.com" } });
    fireEvent.change(screen.getByLabelText("Equipo solicitado *"), { target: { value: "Excavadora CAT 320" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cotización" }));

    await waitFor(() => expect(onCreated).toHaveBeenCalled());
    const [table, row] = insert.mock.calls[0] as [string, { status: string; message: string; name: string }];
    expect(table).toBe("contact_messages");
    expect(row.status).toBe("pending");
    expect(row.name).toBe("Ana Torres");
    expect(isQuoteMessage(row.message)).toBe(true);
    expect(row.message).toContain("Excavadora CAT 320");
    // Registering a quote emails the client about it.
    expect(invoke).toHaveBeenCalledWith("send-quote-status-email", { body: { messageId: "q1" } });
  });
});

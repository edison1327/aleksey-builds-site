import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

function ShortcutHarness({ enabled = true }: { enabled?: boolean }) {
  useGlobalShortcuts(enabled);
  const location = useLocation();

  return (
    <>
      <output data-testid="location">{location.pathname}</output>
      <input aria-label="Campo de prueba" defaultValue="Texto sin guardar" />
    </>
  );
}

function renderShortcuts(enabled = true) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={["/"]}>
        <ShortcutHarness enabled={enabled} />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("useGlobalShortcuts", () => {
  it("abre la cotización con Ctrl+K cuando los atajos públicos están activos", () => {
    renderShortcuts();

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    expect(screen.getByTestId("location")).toHaveTextContent("/cotizar");
  });

  it("no navega con Ctrl+K cuando los atajos públicos están desactivados en admin", () => {
    renderShortcuts(false);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    expect(screen.getByTestId("location")).toHaveTextContent("/");
  });

  it("no abandona un formulario ni borra su contenido con Ctrl+K", () => {
    renderShortcuts();
    const input = screen.getByRole("textbox", { name: "Campo de prueba" });

    fireEvent.keyDown(input, { key: "k", ctrlKey: true });

    expect(screen.getByTestId("location")).toHaveTextContent("/");
    expect(input).toHaveValue("Texto sin guardar");
  });
});

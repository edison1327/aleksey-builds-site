import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Loader2, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const SCOPE_LABELS: Record<string, string> = {
  openid: "Confirmar tu identidad",
  email: "Ver tu correo electrónico",
  profile: "Ver tu perfil básico",
};

type ConsentDetails = {
  client?: { name?: string | null } | null;
  redirect_uri?: string | null;
  scope?: string | null;
  user?: { email?: string | null } | null;
};

const hostOf = (url: string | null | undefined) => {
  try {
    return url ? new URL(url).host : null;
  } catch {
    return null;
  }
};

/** Where a signed-in person approves or rejects an assistant's request to use the app as them. */
export default function OAuthConsent() {
  const [params] = useSearchParams();
  const authorizationId = params.get("authorization_id") ?? "";
  const [details, setDetails] = useState<ConsentDetails | null>(null);
  const [account, setAccount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!authorizationId) return setError("El enlace de conexión está incompleto. Vuelve a iniciar la conexión desde tu asistente.");
      const { data: current } = await supabase.auth.getSession();
      if (!current.session) {
        const next = window.location.pathname + window.location.search;
        window.location.href = "/portal/login?next=" + encodeURIComponent(next);
        return;
      }
      const { data, error: failure } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
      if (!active) return;
      if (failure) return setError("Esta solicitud de conexión no es válida o ya venció. Vuelve a iniciarla desde tu asistente.");
      const result = data as (ConsentDetails & { redirect_url?: string; redirect_to?: string }) | null;
      const immediate = result?.redirect_url ?? result?.redirect_to;
      if (immediate && !result?.client) {
        window.location.href = immediate;
        return;
      }
      setAccount(current.session.user.email ?? "");
      setDetails(result);
    })();
    return () => {
      active = false;
    };
  }, [authorizationId]);

  const decide = async (approve: boolean) => {
    setBusy(true);
    const { data, error: failure } = approve
      ? await supabase.auth.oauth.approveAuthorization(authorizationId)
      : await supabase.auth.oauth.denyAuthorization(authorizationId);
    const result = data as { redirect_url?: string; redirect_to?: string } | null;
    const target = result?.redirect_url ?? result?.redirect_to;
    if (failure || !target) {
      setBusy(false);
      return setError(
        approve
          ? "No se pudo completar la conexión. Vuelve a iniciarla desde tu asistente."
          : "No se pudo cancelar la conexión. Puedes cerrar esta página; no se concedió ningún acceso.",
      );
    }
    window.location.href = target;
  };

  const switchAccount = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const clientName = details?.client?.name || "una aplicación";
  const clientHost = hostOf(details?.redirect_uri);
  const scopes = (details?.scope ?? "").split(/\s+/).filter(Boolean);

  return (
    <div className="min-h-dvh bg-background flex items-center justify-center px-4 py-16">
      <Helmet>
        <title>Conectar una aplicación | ALEKSEY</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Card className="w-full max-w-md border-none shadow-xl">
        {error ? (
          <CardHeader className="text-center">
            <CardTitle>No se pudo conectar</CardTitle>
            <CardDescription role="alert">{error}</CardDescription>
          </CardHeader>
        ) : !details ? (
          <CardContent className="py-16 flex justify-center" aria-label="Cargando">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </CardContent>
        ) : (
          <>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Conectar {clientName} con ALEKSEY</CardTitle>
              <CardDescription>
                {clientName} podrá usar las herramientas de este sitio en tu nombre.
                {clientHost && <> La conexión vuelve a <strong>{clientHost}</strong>.</>}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-lg bg-muted p-4 text-sm">
                <p className="text-muted-foreground">Has iniciado sesión como</p>
                <p className="font-medium break-all">{account}</p>
                <button type="button" onClick={switchAccount} className="text-primary text-xs mt-1 hover:underline">
                  Usar otra cuenta
                </button>
              </div>
              <ul className="text-sm space-y-2 list-disc pl-5">
                {scopes.map((scope) => (
                  <li key={scope}>{SCOPE_LABELS[scope] ?? `Permiso adicional solicitado: ${scope}`}</li>
                ))}
                <li>Consultar tus solicitudes, cotizaciones y su seguimiento</li>
                <li>Consultar el catálogo publicado del sitio</li>
              </ul>
              <p className="text-xs text-muted-foreground">
                Esto no amplía tus permisos: la aplicación solo verá lo mismo que tú puedes ver con tu cuenta.
              </p>
              <div className="flex flex-col gap-2">
                <Button disabled={busy} onClick={() => decide(true)}>
                  {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Permitir
                </Button>
                <Button variant="outline" disabled={busy} onClick={() => decide(false)}>
                  Cancelar conexión
                </Button>
              </div>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}

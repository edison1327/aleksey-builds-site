// Emails the client of a quote its current state and the comments shared with them.
// Called from the panel when a quote is registered; only administrators may call it.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.23.8';
import { isAdminRequest } from '../_shared/require-admin.ts';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const RESEND_FROM = Deno.env.get('RESEND_FROM') ?? 'ALEKSEY <onboarding@resend.dev>';
const DEFAULT_SITE_URL = 'https://aleksey.com.pe';

// Mirrors src/lib/requestStatus.ts, which the function cannot import.
const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  read: 'Leída',
  in_progress: 'En proceso',
  responded: 'Respondida',
  closed: 'Cerrada',
};
const statusLabel = (s: string | null) => (s ? STATUS_LABELS[s] ?? s : 'Sin estado');

const BodySchema = z.object({ messageId: z.string().uuid() });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Lima' });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
  if (!(await isAdminRequest(req))) return json({ error: 'No autorizado' }, 401);
  if (!RESEND_API_KEY) return json({ error: 'El envío de correos no está configurado' }, 500);

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'Cuerpo de la solicitud inválido' }, 400);
  }
  const parsed = BodySchema.safeParse(payload);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: message, error } = await db
    .from('contact_messages')
    .select('id, name, email, message, status, created_at')
    .eq('id', parsed.data.messageId)
    .is('deleted_at', null)
    .maybeSingle();
  if (error) return json({ error: 'No se pudo leer la cotización' }, 500);
  if (!message) return json({ error: 'Cotización no encontrada' }, 404);

  // Only comments the team marked as visible to the client leave the panel.
  const { data: comments } = await db
    .from('contact_message_events')
    .select('body, created_at')
    .eq('message_id', message.id)
    .eq('kind', 'comment')
    .eq('visible_to_client', true)
    .order('created_at', { ascending: true });

  const { data: settings } = await db.from('site_settings').select('site_url').limit(1).maybeSingle();
  const siteUrl = (settings?.site_url || DEFAULT_SITE_URL).replace(/\/+$/, '');

  const commentsHtml = (comments ?? []).length
    ? `<h2 style="font-size:16px;margin:24px 0 8px;">Comentarios de nuestro equipo</h2>` +
      (comments ?? [])
        .map(
          (c) =>
            `<div style="background:#f8f9fa;padding:12px 16px;border-radius:6px;margin:0 0 8px;">
               <p style="margin:0 0 4px;color:#6b7280;font-size:12px;">${escapeHtml(formatDate(c.created_at))}</p>
               <p style="margin:0;white-space:pre-wrap;">${escapeHtml(c.body ?? '')}</p>
             </div>`,
        )
        .join('')
    : `<p style="color:#6b7280;">Todavía no hay comentarios. Te avisaremos por este medio o por teléfono cuando tengamos novedades.</p>`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a;">
      <div style="background:#dc2626;padding:20px;border-radius:8px 8px 0 0;">
        <h1 style="color:#fff;margin:0;font-size:22px;">Registramos tu cotización, ${escapeHtml(message.name)}</h1>
      </div>
      <div style="background:#ffffff;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
        <p>Nuestro equipo registró tu solicitud de cotización el ${escapeHtml(formatDate(message.created_at))}.</p>
        <p style="font-size:16px;"><strong>Estado actual:</strong> ${escapeHtml(statusLabel(message.status))}</p>
        <div style="background:#f8f9fa;padding:16px;border-radius:6px;margin:16px 0;">
          <p style="margin:0 0 8px;"><strong>Detalle de la solicitud</strong></p>
          <pre style="white-space:pre-wrap;font-family:inherit;font-size:13px;margin:0;">${escapeHtml(message.message)}</pre>
        </div>
        ${commentsHtml}
        <p style="margin-top:24px;">Para ver el seguimiento y escribirnos, entra con este mismo correo:</p>
        <p><a href="${siteUrl}/mis-solicitudes" style="background:#dc2626;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;display:inline-block;">Ver mis solicitudes</a></p>
        <p style="color:#6b7280;font-size:12px;margin-top:24px;">ALEKSEY · Ingeniería y Construcción</p>
      </div>
    </div>`;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: RESEND_FROM,
      to: [message.email],
      subject: `Tu cotización en ALEKSEY · ${statusLabel(message.status)}`,
      html,
    }),
  });
  if (!response.ok) {
    const details = await response.text();
    console.error(`Resend request failed [${response.status}]: ${details}`);
    return json({ error: 'No se pudo enviar el correo al cliente', status: response.status, details }, 502);
  }
  return json({ success: true });
});

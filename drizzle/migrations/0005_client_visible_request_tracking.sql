ALTER TABLE public.contact_message_events
  ADD COLUMN IF NOT EXISTS visible_to_client boolean NOT NULL DEFAULT false;

COMMENT ON COLUMN public.contact_message_events.visible_to_client IS
  'Comment shared with the client in their portal; status changes are always shown.';

-- Clients read the tracking of their own requests only through this function,
-- which leaves out internal comments and who on the team wrote each entry.
CREATE OR REPLACE FUNCTION public.get_my_request_tracking(_message_id uuid)
RETURNS TABLE (id uuid, kind text, from_status text, to_status text, body text, created_at timestamptz)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT e.id, e.kind, e.from_status, e.to_status,
         CASE WHEN e.kind = 'comment' THEN e.body END,
         e.created_at
  FROM public.contact_message_events e
  JOIN public.contact_messages cm ON cm.id = e.message_id
  WHERE e.message_id = _message_id
    AND auth.uid() IS NOT NULL
    AND cm.deleted_at IS NULL
    AND (cm.user_id = auth.uid() OR cm.email::text = (auth.jwt() ->> 'email'))
    AND (e.kind = 'status' OR e.visible_to_client)
  ORDER BY e.created_at
$$;

REVOKE EXECUTE ON FUNCTION public.get_my_request_tracking(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_request_tracking(uuid) TO authenticated, service_role;
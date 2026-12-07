ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_status_allowed
  CHECK (status IN ('pending','read','in_progress','responded','closed'));

CREATE TABLE public.contact_message_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES public.contact_messages(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('status','comment')),
  from_status text,
  to_status text,
  body text CHECK (body IS NULL OR length(body) <= 2000),
  author_id uuid,
  author_name text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_message_events_content CHECK (
    (kind = 'comment' AND body IS NOT NULL AND length(btrim(body)) > 0)
    OR (kind = 'status' AND to_status IS NOT NULL)
  )
);

CREATE INDEX contact_message_events_message_idx ON public.contact_message_events (message_id, created_at);

GRANT SELECT, INSERT, DELETE ON public.contact_message_events TO authenticated;
GRANT ALL ON public.contact_message_events TO service_role;

ALTER TABLE public.contact_message_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage request tracking"
ON public.contact_message_events
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Editors and viewers read request tracking"
ON public.contact_message_events
FOR SELECT
TO authenticated
USING (public.has_role_text(auth.uid(), 'editor') OR public.has_role_text(auth.uid(), 'viewer'));

-- The author is always the signed-in user, never a value sent by the browser.
CREATE OR REPLACE FUNCTION public.contact_message_events_set_author()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.author_id := auth.uid();
  NEW.author_name := COALESCE(NULLIF(auth.jwt() ->> 'email', ''), 'Sistema');
  NEW.created_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_contact_message_events_set_author
BEFORE INSERT ON public.contact_message_events
FOR EACH ROW EXECUTE FUNCTION public.contact_message_events_set_author();

-- Every status change of a request is written to its tracking history.
CREATE OR REPLACE FUNCTION public.log_contact_message_status()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO public.contact_message_events (message_id, kind, from_status, to_status)
    VALUES (NEW.id, 'status', OLD.status, NEW.status);
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_log_contact_message_status
AFTER UPDATE OF status ON public.contact_messages
FOR EACH ROW EXECUTE FUNCTION public.log_contact_message_status();

REVOKE EXECUTE ON FUNCTION public.contact_message_events_set_author() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.log_contact_message_status() FROM PUBLIC, anon, authenticated;
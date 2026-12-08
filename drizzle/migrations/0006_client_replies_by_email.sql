-- A request registered by the team has no account attached, only the client's email.
-- Clients already read such requests by email; let them use the conversation on them too.
DROP POLICY IF EXISTS "Customers reply to their own messages" ON public.message_replies;
CREATE POLICY "Customers reply to their own messages" ON public.message_replies
FOR INSERT TO authenticated
WITH CHECK (
  author_role = 'customer'
  AND author_id = auth.uid()
  AND is_internal = false
  AND EXISTS (
    SELECT 1 FROM public.contact_messages cm
    WHERE cm.id = message_replies.message_id
      AND (cm.user_id = auth.uid() OR cm.email::text = (auth.jwt() ->> 'email'))
  )
);

DROP POLICY IF EXISTS "Customers view replies on their own messages" ON public.message_replies;
CREATE POLICY "Customers view replies on their own messages" ON public.message_replies
FOR SELECT TO authenticated
USING (
  is_internal = false
  AND EXISTS (
    SELECT 1 FROM public.contact_messages cm
    WHERE cm.id = message_replies.message_id
      AND (cm.user_id = auth.uid() OR cm.email::text = (auth.jwt() ->> 'email'))
  )
);
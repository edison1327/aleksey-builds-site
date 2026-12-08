-- Internal reports and actions ran with full rights for any caller. Each now answers only to the
-- team roles that use it (or to the backend itself); other callers get no rows or an error.
CREATE OR REPLACE FUNCTION public.is_backend_caller()
RETURNS boolean LANGUAGE sql STABLE SET search_path = public
AS $$ SELECT COALESCE(auth.role(), 'service_role') = 'service_role' $$;

DO $do$
DECLARE
  r record; d text; head text; body text; g text; pos int; k int;
  fin text := '(public.is_backend_caller() OR public.is_admin_or_manager(auth.uid()))';
  ops text := '(public.is_backend_caller() OR public.is_admin_or_manager(auth.uid()) OR public.has_role_text(auth.uid(), ''editor''))';
BEGIN
  FOR r IN
    SELECT p.oid, p.proname, l.lanname
    FROM pg_proc p JOIN pg_language l ON l.oid = p.prolang
    WHERE p.pronamespace = 'public'::regnamespace
      AND p.proname = ANY (ARRAY[
        'get_active_framework_agreements','get_cash_forecast','get_consolidated_pnl','get_cross_sell',
        'get_customer_churn','get_demand_forecast','get_monthly_pnl','get_project_pnl',
        'get_dispatch_board','get_expiring_documents','get_loyalty_balance','get_user_branches',
        'auto_invite_top_suppliers','close_expired_auctions'])
  LOOP
    g := CASE r.proname
      WHEN 'get_dispatch_board' THEN ops
      WHEN 'get_expiring_documents' THEN ops
      WHEN 'get_loyalty_balance' THEN '(public.is_backend_caller() OR public.is_admin_or_manager(auth.uid()) OR lower(_email) = lower(auth.jwt() ->> ''email''))'
      WHEN 'get_user_branches' THEN '(public.is_backend_caller() OR public.is_admin_or_manager(auth.uid()) OR _user_id = auth.uid())'
      ELSE fin END;
    d := pg_get_functiondef(r.oid);
    pos := strpos(d, 'AS $function$');
    head := left(d, pos - 1);
    body := substring(d from pos + 13);
    k := strpos(reverse(body), reverse('$function$'));
    body := left(body, length(body) - (k + 9));
    IF body LIKE '%_guarded%' OR body LIKE '%No autorizado%' THEN CONTINUE; END IF;
    IF r.lanname = 'sql' THEN
      body := regexp_replace(body, ';\s*$', '');
      EXECUTE head || 'AS $function$' || E'\n  SELECT * FROM (' || body || E'\n  ) _guarded\n  WHERE ' || g || E';\n$function$';
    ELSE
      pos := strpos(body, 'BEGIN');
      EXECUTE head || 'AS $function$' || left(body, pos + 4)
        || E'\n  IF NOT ' || g || E' THEN RAISE EXCEPTION ''No autorizado'' USING ERRCODE = ''42501''; END IF;'
        || substring(body from pos + 5) || '$function$';
    END IF;
  END LOOP;
END $do$;

REVOKE EXECUTE ON FUNCTION public.get_active_framework_agreements(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_consolidated_pnl(date, date) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_dispatch_board(timestamptz, timestamptz) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_expiring_documents(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_loyalty_balance(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.close_expired_auctions() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_cash_forecast() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_monthly_pnl() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_project_pnl() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_customer_churn() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_cross_sell() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_demand_forecast() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_user_branches(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.auto_invite_top_suppliers(uuid, integer) FROM PUBLIC, anon;

-- Hours an employee records start unapproved; only the team approves them.
DROP POLICY IF EXISTS "Employees insert own time" ON public.time_entries;
CREATE POLICY "Employees insert own time" ON public.time_entries
FOR INSERT TO authenticated
WITH CHECK (
  approved = false
  AND EXISTS (SELECT 1 FROM public.employees e WHERE e.id = time_entries.employee_id AND e.user_id = auth.uid())
);

-- Editors manage staff records and hours, but never their own.
DROP POLICY IF EXISTS "Staff manage employees" ON public.employees;
CREATE POLICY "Admins manage employees" ON public.employees
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Editors manage other employees" ON public.employees
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'editor'::public.app_role) AND user_id IS DISTINCT FROM auth.uid())
WITH CHECK (public.has_role(auth.uid(), 'editor'::public.app_role) AND user_id IS DISTINCT FROM auth.uid());

DROP POLICY IF EXISTS "Staff manage time entries" ON public.time_entries;
CREATE POLICY "Admins manage time entries" ON public.time_entries
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Editors manage others time entries" ON public.time_entries
FOR ALL TO authenticated
USING (
  public.has_role(auth.uid(), 'editor'::public.app_role)
  AND NOT EXISTS (SELECT 1 FROM public.employees e WHERE e.id = time_entries.employee_id AND e.user_id = auth.uid())
)
WITH CHECK (
  public.has_role(auth.uid(), 'editor'::public.app_role)
  AND NOT EXISTS (SELECT 1 FROM public.employees e WHERE e.id = time_entries.employee_id AND e.user_id = auth.uid())
);

-- Nobody approves a request they raised themselves.
DROP POLICY IF EXISTS "Admin can insert approvals" ON public.approval_requests;
CREATE POLICY "Admin can insert approvals" ON public.approval_requests
FOR INSERT TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (
    requested_by = auth.uid()
    AND delegated_to IS DISTINCT FROM auth.uid()
    AND status = 'pending'
    AND approved_by IS NULL
    AND approved_at IS NULL
  )
);
DROP POLICY IF EXISTS "Admin or delegate can update approvals" ON public.approval_requests;
CREATE POLICY "Admin or delegate can update approvals" ON public.approval_requests
FOR UPDATE TO authenticated
USING (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (delegated_to = auth.uid() AND requested_by IS DISTINCT FROM auth.uid())
)
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (delegated_to = auth.uid() AND requested_by IS DISTINCT FROM auth.uid())
);
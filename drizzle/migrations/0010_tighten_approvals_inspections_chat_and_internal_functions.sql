-- 1. Approvals: only an admin or manager can be a delegate, and only one can decide.
DROP POLICY IF EXISTS "Admin can insert approvals" ON public.approval_requests;
CREATE POLICY "Admin can insert approvals" ON public.approval_requests
FOR INSERT TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (
    requested_by = auth.uid()
    AND delegated_to IS DISTINCT FROM auth.uid()
    AND (delegated_to IS NULL OR public.is_admin_or_manager(delegated_to))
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
  OR (delegated_to = auth.uid() AND requested_by IS DISTINCT FROM auth.uid() AND public.is_admin_or_manager(auth.uid()))
)
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (delegated_to = auth.uid() AND requested_by IS DISTINCT FROM auth.uid() AND public.is_admin_or_manager(auth.uid()))
);

-- 2. Inspections: the result is computed from the answers, never taken from the form.
ALTER TABLE public.equipment_inspections DROP CONSTRAINT IF EXISTS equipment_inspections_status_check;
ALTER TABLE public.equipment_inspections ADD CONSTRAINT equipment_inspections_status_check
  CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'with_observations'::text, 'rejected'::text]));
ALTER TABLE public.equipment_inspections ALTER COLUMN status SET DEFAULT 'pending';

CREATE OR REPLACE FUNCTION public.tg_inspection_force_pending()
RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public' AS $$
BEGIN
  NEW.status := 'pending';
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS trg_inspection_force_pending ON public.equipment_inspections;
CREATE TRIGGER trg_inspection_force_pending BEFORE INSERT ON public.equipment_inspections
FOR EACH ROW EXECUTE FUNCTION public.tg_inspection_force_pending();

CREATE OR REPLACE FUNCTION public.recalc_inspection_status(_inspection_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE _tpl uuid; _critical_fail boolean; _fail boolean; _missing boolean; _status text;
BEGIN
  SELECT template_id INTO _tpl FROM public.equipment_inspections WHERE id = _inspection_id;
  IF NOT FOUND THEN RETURN; END IF;

  SELECT COALESCE(bool_or(r.is_fail AND COALESCE(ti.critical, r.critical, false)), false),
         COALESCE(bool_or(r.is_fail), false)
    INTO _critical_fail, _fail
  FROM public.inspection_responses r
  LEFT JOIN public.inspection_template_items ti ON ti.id = r.item_id
  WHERE r.inspection_id = _inspection_id;

  IF _tpl IS NULL THEN
    _missing := NOT EXISTS (SELECT 1 FROM public.inspection_responses r WHERE r.inspection_id = _inspection_id);
  ELSE
    _missing := EXISTS (
      SELECT 1 FROM public.inspection_template_items ti
      WHERE ti.template_id = _tpl
        AND NOT EXISTS (SELECT 1 FROM public.inspection_responses r
                        WHERE r.inspection_id = _inspection_id AND r.item_id = ti.id)
    ) OR NOT EXISTS (SELECT 1 FROM public.inspection_responses r WHERE r.inspection_id = _inspection_id);
  END IF;

  _status := CASE
    WHEN _critical_fail THEN 'rejected'
    WHEN _missing THEN 'pending'
    WHEN _fail THEN 'with_observations'
    ELSE 'approved'
  END;

  UPDATE public.equipment_inspections SET status = _status
  WHERE id = _inspection_id AND status IS DISTINCT FROM _status;
END; $$;
REVOKE EXECUTE ON FUNCTION public.recalc_inspection_status(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.recalc_inspection_status(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.tg_inspection_responses_recalc()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE _id uuid;
BEGIN
  FOR _id IN SELECT DISTINCT inspection_id FROM changed_rows WHERE inspection_id IS NOT NULL LOOP
    PERFORM public.recalc_inspection_status(_id);
  END LOOP;
  RETURN NULL;
END; $$;
REVOKE EXECUTE ON FUNCTION public.tg_inspection_responses_recalc() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_inspection_responses_recalc_ins ON public.inspection_responses;
CREATE TRIGGER trg_inspection_responses_recalc_ins AFTER INSERT ON public.inspection_responses
REFERENCING NEW TABLE AS changed_rows FOR EACH STATEMENT EXECUTE FUNCTION public.tg_inspection_responses_recalc();
DROP TRIGGER IF EXISTS trg_inspection_responses_recalc_upd ON public.inspection_responses;
CREATE TRIGGER trg_inspection_responses_recalc_upd AFTER UPDATE ON public.inspection_responses
REFERENCING NEW TABLE AS changed_rows FOR EACH STATEMENT EXECUTE FUNCTION public.tg_inspection_responses_recalc();
DROP TRIGGER IF EXISTS trg_inspection_responses_recalc_del ON public.inspection_responses;
CREATE TRIGGER trg_inspection_responses_recalc_del AFTER DELETE ON public.inspection_responses
REFERENCING OLD TABLE AS changed_rows FOR EACH STATEMENT EXECUTE FUNCTION public.tg_inspection_responses_recalc();

-- The incident for a rejected inspection is now raised when the computed result becomes "rejected".
DROP TRIGGER IF EXISTS trg_inspection_incident_on_status ON public.equipment_inspections;
CREATE TRIGGER trg_inspection_incident_on_status AFTER UPDATE OF status ON public.equipment_inspections
FOR EACH ROW WHEN (NEW.status = 'rejected' AND OLD.status IS DISTINCT FROM NEW.status)
EXECUTE FUNCTION public.tg_inspection_create_incident();

-- 3. Internal chat: joining on your own is only for open channels or ones you created.
CREATE OR REPLACE FUNCTION public.can_join_channel(_channel_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.chat_channels c
    WHERE c.id = _channel_id AND (NOT c.is_private OR c.created_by = _user_id)
  )
$$;
REVOKE EXECUTE ON FUNCTION public.can_join_channel(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_join_channel(uuid, uuid) TO authenticated, service_role;

DROP POLICY IF EXISTS "Users can join channels" ON public.chat_channel_members;
CREATE POLICY "Users can join channels" ON public.chat_channel_members
FOR INSERT TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  OR (user_id = auth.uid() AND public.can_join_channel(channel_id, auth.uid()))
);

DROP POLICY IF EXISTS "Users manage own membership" ON public.chat_channel_members;
CREATE POLICY "Users manage own membership" ON public.chat_channel_members
FOR UPDATE TO authenticated
USING (user_id = auth.uid())
WITH CHECK (
  user_id = auth.uid()
  AND (public.is_channel_member(channel_id, auth.uid()) OR public.can_join_channel(channel_id, auth.uid()))
);

-- 4. Employees: nobody sets their own pay or links their own account to a record.
CREATE OR REPLACE FUNCTION public.tg_employees_block_self_pay()
RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public' AS $$
DECLARE _uid uuid := auth.uid();
BEGIN
  IF _uid IS NULL OR public.is_backend_caller() THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    IF NEW.user_id = _uid THEN
      RAISE EXCEPTION 'No puedes vincular tu propia cuenta a una ficha de empleado. Pídeselo a otro administrador.' USING ERRCODE = '42501';
    END IF;
    RETURN NEW;
  END IF;
  IF NEW.user_id = _uid AND OLD.user_id IS DISTINCT FROM _uid THEN
    RAISE EXCEPTION 'No puedes vincular tu propia cuenta a una ficha de empleado. Pídeselo a otro administrador.' USING ERRCODE = '42501';
  END IF;
  IF OLD.user_id = _uid AND (
       NEW.hourly_rate IS DISTINCT FROM OLD.hourly_rate
    OR NEW.monthly_base IS DISTINCT FROM OLD.monthly_base
    OR NEW.currency IS DISTINCT FROM OLD.currency
  ) THEN
    RAISE EXCEPTION 'No puedes cambiar tu propia tarifa o sueldo. Pídeselo a otro administrador.' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS trg_employees_block_self_pay ON public.employees;
CREATE TRIGGER trg_employees_block_self_pay BEFORE INSERT OR UPDATE ON public.employees
FOR EACH ROW EXECUTE FUNCTION public.tg_employees_block_self_pay();

-- 5. Supplier functions skip row-level security, so they check the caller themselves.
CREATE OR REPLACE FUNCTION public.get_top_suppliers(_category text DEFAULT NULL::text, _limit integer DEFAULT 10)
 RETURNS TABLE(supplier_id uuid, name text, category text, email text, rating numeric, evaluations_count bigint, last_evaluated_at date, would_rehire_pct numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT s.id, s.name, s.category, s.email,
         COALESCE(s.rating, 0),
         COALESCE(ev.cnt, 0),
         ev.last_at,
         COALESCE(ev.rehire_pct, 0)
  FROM public.suppliers s
  LEFT JOIN (
    SELECT supplier_id,
           count(*)::bigint AS cnt,
           MAX(evaluated_at) AS last_at,
           ROUND(AVG(CASE WHEN would_rehire THEN 100 ELSE 0 END), 1) AS rehire_pct
    FROM public.supplier_evaluations
    GROUP BY supplier_id
  ) ev ON ev.supplier_id = s.id
  WHERE s.status = 'active'
    AND (public.is_backend_caller() OR public.has_role(auth.uid(), 'admin'::public.app_role))
    AND (_category IS NULL OR _category = '' OR s.category ILIKE '%'||_category||'%')
  ORDER BY COALESCE(s.rating,0) DESC NULLS LAST, COALESCE(ev.cnt,0) DESC
  LIMIT _limit;
$function$;

CREATE OR REPLACE FUNCTION public.get_pending_supplier_evaluations()
 RETURNS TABLE(subcontract_id uuid, subcontract_code text, subcontract_title text, supplier_id uuid, supplier_name text, end_date date, days_overdue integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT s.id, s.code, s.title, s.supplier_id, sup.name,
         s.end_date,
         GREATEST(0, (CURRENT_DATE - COALESCE(s.end_date, s.updated_at::date))::int) AS days_overdue
  FROM public.subcontracts s
  LEFT JOIN public.suppliers sup ON sup.id = s.supplier_id
  WHERE s.status = 'completed'
    AND (public.is_backend_caller() OR public.has_role(auth.uid(), 'admin'::public.app_role))
    AND NOT EXISTS (SELECT 1 FROM public.supplier_evaluations e WHERE e.subcontract_id = s.id)
  ORDER BY COALESCE(s.end_date, s.updated_at::date) ASC;
$function$;

CREATE OR REPLACE FUNCTION public.award_supplier_badges()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE _awarded INT := 0; _s RECORD; _b RECORD; _match BOOLEAN;
  _evals BIGINT; _rehire NUMERIC; _days INT; _has_cert BOOLEAN;
BEGIN
  IF NOT (public.is_backend_caller() OR public.has_role(auth.uid(), 'admin'::public.app_role)) THEN
    RAISE EXCEPTION 'Solo un administrador puede otorgar insignias.' USING ERRCODE = '42501';
  END IF;

  FOR _s IN SELECT * FROM public.suppliers WHERE status='active' LOOP
    SELECT count(*), COALESCE(AVG(CASE WHEN would_rehire THEN 100 ELSE 0 END),0)
      INTO _evals, _rehire
      FROM public.supplier_evaluations WHERE supplier_id = _s.id;
    _days := GREATEST(0, (CURRENT_DATE - _s.created_at::date));
    SELECT EXISTS(
      SELECT 1 FROM public.supplier_certifications
      WHERE supplier_id=_s.id AND (expires_at IS NULL OR expires_at > CURRENT_DATE)
    ) INTO _has_cert;

    FOR _b IN SELECT * FROM public.supplier_badges WHERE is_active = true LOOP
      _match := true;
      IF (_b.criteria ? 'min_rating') AND COALESCE(_s.rating,0) < (_b.criteria->>'min_rating')::numeric THEN _match := false; END IF;
      IF (_b.criteria ? 'min_evals') AND _evals < (_b.criteria->>'min_evals')::bigint THEN _match := false; END IF;
      IF (_b.criteria ? 'min_rehire_pct') AND _rehire < (_b.criteria->>'min_rehire_pct')::numeric THEN _match := false; END IF;
      IF (_b.criteria ? 'min_days') AND _days < (_b.criteria->>'min_days')::int THEN _match := false; END IF;
      IF (_b.criteria ? 'needs_active_cert') AND (_b.criteria->>'needs_active_cert')::boolean AND NOT _has_cert THEN _match := false; END IF;

      IF _match THEN
        INSERT INTO public.supplier_badge_awards (supplier_id, badge_id, notes)
        VALUES (_s.id, _b.id, 'Auto-otorgada')
        ON CONFLICT (supplier_id, badge_id) DO NOTHING;
        IF FOUND THEN _awarded := _awarded + 1; END IF;
      END IF;
    END LOOP;
  END LOOP;
  RETURN _awarded;
END; $function$;
REVOKE EXECUTE ON FUNCTION public.award_supplier_badges() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.award_supplier_badges() TO authenticated, service_role;

-- 6. Rate limiting is recorded by the server only.
CREATE OR REPLACE FUNCTION public.check_rate_limit(_bucket text, _identifier text, _max_requests integer, _window_seconds integer)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _count int;
BEGIN
  IF NOT public.is_backend_caller() THEN
    RAISE EXCEPTION 'No autorizado.' USING ERRCODE = '42501';
  END IF;

  DELETE FROM public.rate_limits
  WHERE created_at < now() - interval '1 day';

  SELECT count(*) INTO _count
  FROM public.rate_limits
  WHERE bucket = _bucket
    AND identifier = _identifier
    AND created_at > now() - make_interval(secs => _window_seconds);

  IF _count >= _max_requests THEN
    RETURN false;
  END IF;

  INSERT INTO public.rate_limits (bucket, identifier)
  VALUES (_bucket, _identifier);

  RETURN true;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.check_rate_limit(text, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_rate_limit(text, text, integer, integer) TO service_role;
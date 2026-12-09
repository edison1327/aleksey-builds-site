CREATE OR REPLACE FUNCTION public.tg_inspection_create_incident()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.status = 'rejected' AND NEW.work_order_id IS NOT NULL THEN
    INSERT INTO public.work_order_incidents (work_order_id, reported_by, severity, title, description, created_at)
    VALUES (NEW.work_order_id, NEW.operator_id, 'high', 'Inspección rechazada',
      'Inspección '||NEW.moment||' RECHAZADA. '||COALESCE(NEW.notes,''), now());
  END IF;
  RETURN NEW;
END; $function$;
REVOKE EXECUTE ON FUNCTION public.tg_inspection_create_incident() FROM PUBLIC, anon, authenticated;
-- Work schedules per employee
CREATE TABLE public.employee_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  weekday smallint NOT NULL CHECK (weekday BETWEEN 1 AND 7),
  start_time time NOT NULL,
  end_time time NOT NULL,
  note text CHECK (note IS NULL OR char_length(note) <= 200),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (employee_id, weekday),
  CHECK (end_time <> start_time)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.employee_schedules TO authenticated;
GRANT ALL ON public.employee_schedules TO service_role;

ALTER TABLE public.employee_schedules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff manage employee schedules" ON public.employee_schedules
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role) OR public.has_role(auth.uid(), 'editor'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) OR public.has_role(auth.uid(), 'editor'::public.app_role));

CREATE POLICY "Employees see own schedule" ON public.employee_schedules
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.employees e WHERE e.id = employee_schedules.employee_id AND e.user_id = auth.uid()));

CREATE TRIGGER trg_employee_schedules_updated_at BEFORE UPDATE ON public.employee_schedules
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Price list per excavator type
CREATE TABLE public.excavator_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 80),
  description text CHECK (description IS NULL OR char_length(description) <= 300),
  unit text NOT NULL DEFAULT 'hour' CHECK (unit IN ('hour', 'day')),
  rate numeric(12,2) NOT NULL CHECK (rate > 0 AND rate <= 1000000),
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.excavator_rates TO authenticated;
GRANT ALL ON public.excavator_rates TO service_role;

ALTER TABLE public.excavator_rates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage excavator rates" ON public.excavator_rates
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Panel staff read excavator rates" ON public.excavator_rates
  FOR SELECT TO authenticated
  USING (public.has_role_text(auth.uid(), 'editor') OR public.has_role_text(auth.uid(), 'viewer'));

CREATE TRIGGER trg_excavator_rates_updated_at BEFORE UPDATE ON public.excavator_rates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Deliberately public: the quote form lists the active types by name. It never returns the price.
CREATE OR REPLACE FUNCTION public.get_excavator_types()
RETURNS TABLE(id uuid, name text, description text, unit text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT r.id, r.name, r.description, r.unit
  FROM public.excavator_rates r
  WHERE r.is_active
  ORDER BY r.sort_order, r.name
$$;
REVOKE EXECUTE ON FUNCTION public.get_excavator_types() FROM public;
GRANT EXECUTE ON FUNCTION public.get_excavator_types() TO anon, authenticated, service_role;

ALTER TABLE public.site_settings
  ADD COLUMN excavator_prices_include_igv boolean NOT NULL DEFAULT false;

-- Price of a quote: the first three are chosen by whoever registers it, the rest is always computed here.
ALTER TABLE public.contact_messages
  ADD COLUMN quote_rate_id uuid,
  ADD COLUMN quote_days integer,
  ADD COLUMN quote_hours_per_day numeric(4,1),
  ADD COLUMN quote_rate_name text,
  ADD COLUMN quote_unit text,
  ADD COLUMN quote_unit_price numeric(12,2),
  ADD COLUMN quote_subtotal numeric(14,2),
  ADD COLUMN quote_tax numeric(14,2),
  ADD COLUMN quote_tax_included boolean,
  ADD COLUMN quote_total numeric(14,2);

CREATE OR REPLACE FUNCTION public.calc_quote_total()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  r public.excavator_rates%ROWTYPE;
  incl boolean;
  units numeric;
BEGIN
  IF NEW.quote_rate_id IS NULL THEN
    NEW.quote_days := NULL;
    NEW.quote_hours_per_day := NULL;
    NEW.quote_rate_name := NULL;
    NEW.quote_unit := NULL;
    NEW.quote_unit_price := NULL;
    NEW.quote_subtotal := NULL;
    NEW.quote_tax := NULL;
    NEW.quote_tax_included := NULL;
    NEW.quote_total := NULL;
    RETURN NEW;
  END IF;

  SELECT * INTO r FROM public.excavator_rates WHERE id = NEW.quote_rate_id;
  IF NOT FOUND OR (TG_OP = 'INSERT' AND NOT r.is_active) THEN
    RAISE EXCEPTION 'El tipo de excavadora elegido ya no está disponible.';
  END IF;

  IF NEW.quote_days IS NULL OR NEW.quote_days < 1 OR NEW.quote_days > 730 THEN
    RAISE EXCEPTION 'Indica los días de alquiler (entre 1 y 730).';
  END IF;

  IF r.unit = 'hour' THEN
    NEW.quote_hours_per_day := COALESCE(NEW.quote_hours_per_day, 8);
    IF NEW.quote_hours_per_day < 1 OR NEW.quote_hours_per_day > 24 THEN
      RAISE EXCEPTION 'Las horas por día deben estar entre 1 y 24.';
    END IF;
    units := NEW.quote_days * NEW.quote_hours_per_day;
  ELSE
    NEW.quote_hours_per_day := NULL;
    units := NEW.quote_days;
  END IF;

  SELECT COALESCE(bool_or(s.excavator_prices_include_igv), false) INTO incl FROM public.site_settings s;

  NEW.quote_rate_name := r.name;
  NEW.quote_unit := r.unit;
  NEW.quote_unit_price := r.rate;
  NEW.quote_subtotal := round(r.rate * units, 2);
  NEW.quote_tax_included := incl;
  NEW.quote_tax := CASE WHEN incl THEN NULL ELSE round(NEW.quote_subtotal * 0.18, 2) END;
  NEW.quote_total := NEW.quote_subtotal + COALESCE(NEW.quote_tax, 0);
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.calc_quote_total() FROM public, anon, authenticated;

CREATE TRIGGER trg_calc_quote_total
  BEFORE INSERT OR UPDATE OF quote_rate_id, quote_days, quote_hours_per_day ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.calc_quote_total();
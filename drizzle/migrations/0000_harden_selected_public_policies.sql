ALTER TABLE public.status_incidents
  ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT true;

COMMENT ON COLUMN public.status_incidents.is_public IS
  'Controls whether the incident and its updates are visible on the public status portal.';

ALTER POLICY "Public reads incidents"
  ON public.status_incidents
  USING (is_public = true);

ALTER POLICY "Public reads incident updates"
  ON public.status_incident_updates
  USING (
    EXISTS (
      SELECT 1
      FROM public.status_incidents AS incident
      WHERE incident.id = status_incident_updates.incident_id
        AND incident.is_public = true
    )
  );

CREATE OR REPLACE FUNCTION public.validate_referral_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  owner uuid;
BEGIN
  IF NEW.code_used IS NULL OR NEW.code_used !~ '^[A-Z0-9]{4,16}$' THEN
    RAISE EXCEPTION 'Se requiere un codigo de referido valido';
  END IF;

  SELECT user_id INTO owner
  FROM public.referral_codes
  WHERE code = NEW.code_used;

  IF owner IS NULL THEN
    RAISE EXCEPTION 'Codigo de referido invalido';
  END IF;

  NEW.referrer_user_id := owner;
  NEW.referred_user_id := auth.uid();
  NEW.status := 'registered'::referral_status;
  NEW.reward_note := NULL;
  NEW.converted_at := NULL;
  RETURN NEW;
END;
$$;

ALTER POLICY "Public can register a referral"
  ON public.referrals
  WITH CHECK (
    status = 'registered'::referral_status
    AND referrer_user_id IS NOT NULL
    AND referred_user_id IS NOT DISTINCT FROM auth.uid()
    AND code_used ~ '^[A-Z0-9]{4,16}$'
    AND reward_note IS NULL
    AND converted_at IS NULL
  );

ALTER POLICY "Anyone can log errors"
  ON public.error_log
  WITH CHECK (
    resolved = false
    AND user_id IS NOT DISTINCT FROM auth.uid()
    AND severity IN ('info', 'warning', 'error', 'fatal')
    AND char_length(message) BETWEEN 1 AND 2000
    AND (stack IS NULL OR char_length(stack) <= 8000)
    AND (url IS NULL OR char_length(url) <= 2048)
    AND (user_agent IS NULL OR char_length(user_agent) <= 1000)
  );

ALTER POLICY "Anyone can submit job applications"
  ON public.job_applications
  WITH CHECK (
    status = 'pending'
    AND assigned_to IS NULL
    AND char_length(name) BETWEEN 2 AND 120
    AND char_length(email) BETWEEN 3 AND 254
    AND email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    AND char_length(phone) BETWEEN 6 AND 30
    AND (
      position = 'Otra'
      OR EXISTS (
        SELECT 1
        FROM public.job_positions AS job
        WHERE job.is_active = true
          AND job.title = job_applications.position
      )
    )
    AND (message IS NULL OR char_length(message) <= 5000)
    AND (
      resume_url IS NULL
      OR (
        char_length(resume_url) <= 500
        AND resume_url !~ '^https?://'
        AND position('..' in resume_url) = 0
      )
    )
  );
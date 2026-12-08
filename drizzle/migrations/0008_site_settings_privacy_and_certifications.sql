ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS privacy_content text,
  ADD COLUMN IF NOT EXISTS privacy_updated_at timestamptz,
  ADD COLUMN IF NOT EXISTS certifications jsonb NOT NULL DEFAULT '["ISO 9001","ISO 45001","ISO 14001","OHSAS 18001"]'::jsonb,
  ADD COLUMN IF NOT EXISTS certifications_visible boolean NOT NULL DEFAULT true;

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_privacy_content_length CHECK (privacy_content IS NULL OR char_length(privacy_content) <= 30000),
  ADD CONSTRAINT site_settings_certifications_is_list CHECK (jsonb_typeof(certifications) = 'array' AND jsonb_array_length(certifications) <= 12);
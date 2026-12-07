ALTER TABLE public.site_settings
  ADD COLUMN preloader_text text DEFAULT 'Cargando...',
  ADD COLUMN preloader_logo_url text,
  ADD COLUMN preloader_duration_ms integer NOT NULL DEFAULT 1400;

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_preloader_duration_range CHECK (preloader_duration_ms BETWEEN 500 AND 5000),
  ADD CONSTRAINT site_settings_preloader_text_length CHECK (preloader_text IS NULL OR char_length(preloader_text) <= 40);
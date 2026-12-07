CREATE TABLE public.home_sections (
  key text PRIMARY KEY,
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  button_label text NOT NULL DEFAULT '',
  extra jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.home_sections TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.home_sections TO authenticated;
GRANT ALL ON public.home_sections TO service_role;

ALTER TABLE public.home_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view home sections" ON public.home_sections
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage home sections" ON public.home_sections
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Editors manage home sections" ON public.home_sections
  FOR ALL TO authenticated
  USING (public.has_role_text(auth.uid(), 'editor'))
  WITH CHECK (public.has_role_text(auth.uid(), 'editor'));

CREATE TRIGGER home_sections_touch_updated_at BEFORE UPDATE ON public.home_sections
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.home_sections (key, sort_order, title, subtitle, button_label, extra) VALUES
  ('services', 1, 'NUESTROS SERVICIOS', 'Ofrecemos una gama completa de servicios para satisfacer todas sus necesidades de construcción e ingeniería', '',
    '{"construction_title":"Construcción","construction_button":"VER MÁS CONSTRUCCIÓN","engineering_title":"Ingeniería","engineering_button":"VER MÁS INGENIERÍA"}'),
  ('vehicles', 2, 'ALQUILER VEHÍCULOS', 'Flota de vehículos comerciales para todas sus necesidades de transporte', 'VER MÁS VEHÍCULOS', '{}'),
  ('machinery', 3, 'MAQUINARIA PESADA', 'Alquiler de equipos de última generación para proyectos de cualquier escala', 'VER MÁS MAQUINARIA', '{}'),
  ('projects', 4, 'NUESTROS PROYECTOS', 'Descubre algunos de nuestros proyectos más destacados que demuestran nuestra capacidad y experiencia.', 'Ver Todos los Proyectos', '{}'),
  ('testimonials', 5, 'TESTIMONIOS', 'Lo que dicen nuestros clientes sobre nuestra experiencia trabajando juntos', '',
    '{"stat_clients":"Clientes Satisfechos","stat_projects":"Proyectos Completados","stat_years":"Años de Experiencia"}'),
  ('cta', 6, '¿LISTO PARA COMENZAR SU PROYECTO?', 'Contáctenos hoy para una consulta gratuita y descubra cómo podemos hacer realidad su visión', 'CONTACTAR AHORA', '{}'),
  ('contact', 7, 'CONTÁCTANOS', 'Estamos listos para hacer realidad tu próximo proyecto', 'ENVIAR MENSAJE', '{}');
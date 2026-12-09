import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ProjectsSection from "@/components/ProjectsSection";
import Vehicles from "@/components/Vehicles";
import Machinery from "@/components/Machinery";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import SkipToContent from "@/components/SkipToContent";
import SEO from "@/components/SEO";
import { HOME_SECTION_DEFAULTS, useHomeSections, type HomeSectionKey } from "@/hooks/useHomeSections";

const SECTION_COMPONENTS: Record<HomeSectionKey, () => JSX.Element | null> = {
  services: Services,
  vehicles: Vehicles,
  machinery: Machinery,
  projects: ProjectsSection,
  testimonials: Testimonials,
  cta: CallToAction,
  contact: Contact,
};

const Index = () => {
  // Order and visibility of the sections come from the panel ("Secciones de inicio").
  const { data: savedSections } = useHomeSections();
  const sections = (savedSections ?? Object.values(HOME_SECTION_DEFAULTS)).filter((s) => s.is_visible);

  return (
    <div className="min-h-dvh">
      <SkipToContent />
      <SEO
        title="ALEKSEY | Alquiler de excavadoras y maquinaria en Perú"
        description="Alquiler de excavadoras y maquinaria pesada en Perú. ALEKSEY, en San Marcos, Huari, Áncash. Consulta el catálogo y solicita una cotización para tu proyecto."
        path="/"
      />
      <main id="main-content">
        <Hero />
        {sections.map(({ key }) => {
          const Section = SECTION_COMPONENTS[key];
          return <Section key={key} />;
        })}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;

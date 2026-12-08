import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

/** Own address for the contact section, so menu links to /contacto work even when the home hides it. */
const ContactPage = () => (
  <div className="min-h-dvh bg-background pt-20">
    <SEO
      title="Contacto — ALEKSEY"
      description="Escríbenos o llámanos: el equipo de ALEKSEY responde tus consultas sobre construcción, ingeniería y alquiler de equipos."
      path="/contacto"
    />
    <main id="main-content">
      <Contact />
    </main>
    <Footer />
  </div>
);

export default ContactPage;

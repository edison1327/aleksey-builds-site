import ReactMarkdown from "react-markdown";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { DEFAULT_PRIVACY_UPDATED, resolvePrivacyContent } from "@/lib/legalContent";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Lima" });

/** The policy text is edited in the panel ("Privacidad y certificaciones"). */
const PrivacyPage = () => {
  const { data: settings, isLoading } = useSiteSettings();
  const content = resolvePrivacyContent(settings?.privacy_content);
  const updated = (settings?.privacy_content?.trim() && settings?.privacy_updated_at) || DEFAULT_PRIVACY_UPDATED;

  return (
    <div className="min-h-dvh bg-background">
      <SEO
        title="Política de Privacidad — ALEKSEY"
        description="Información sobre el tratamiento de datos personales, cookies y derechos de los usuarios del sitio web de ALEKSEY."
        path="/privacidad"
      />

      <section className="pt-32 pb-12 bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground">
            Política de privacidad y cookies
          </h1>
          {!isLoading && (
            <p className="mt-4 text-secondary-foreground/80">Última actualización: {formatDate(updated)}</p>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-neutral dark:prose-invert">
          {/* Wait for the saved text so the default one never flashes first. */}
          {!isLoading && <ReactMarkdown>{content}</ReactMarkdown>}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;

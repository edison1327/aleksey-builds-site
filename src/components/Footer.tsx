import { Facebook, Instagram, Linkedin, Twitter, Youtube, MessageCircle, MapPin, Phone, Mail, Clock, ShieldCheck, Award, HardHat, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useContactInfo, useNavigationGroups, useSocialLinks, useHeroContent } from "@/hooks/useSiteData";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { footerCertifications } from "@/lib/legalContent";
import { filterCatalogLinks, useCatalogAvailability } from "@/hooks/useCatalogAvailability";
import logoAlekseyFallback from "@/assets/logo-aleksey.png";


const defaultContact = {
  address: "Av. Principal 123, Ciudad Capital",
  city: "Venezuela",
  phone: "+58 414 123 4567",
  email: "info@aleksey.com",
  business_hours: "Lun - Vie: 8:00 AM - 6:00 PM",
};

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  MessageCircle,
};

import { useTranslation } from "react-i18next";
import { useLocalizedField } from "@/lib/i18nField";
import { useTheme } from "@/components/ThemeProvider";

const Footer = () => {
  const { t } = useTranslation();
  const { data: contactInfo } = useContactInfo();
  const { data: siteSettings } = useSiteSettings();
  const { data: savedFooterGroups } = useNavigationGroups("footer_");
  const catalogAvailability = useCatalogAvailability();
  // A catalogue with no active items in the panel has no footer link.
  const footerGroups = savedFooterGroups
    .map((group) => ({ ...group, links: filterCatalogLinks(group.links, catalogAvailability) }))
    .filter((group) => group.links.length > 0);
  const { data: socialLinks } = useSocialLinks();
  const { data: hero } = useHeroContent();
  const tr = useLocalizedField();

  const { resolvedTheme } = useTheme();
  const logoUrl = (resolvedTheme === "dark" ? siteSettings?.footer_logo_url_dark : siteSettings?.footer_logo_url) || 
                  siteSettings?.footer_logo_url || 
                  (resolvedTheme === "dark" ? siteSettings?.logo_url_dark : siteSettings?.logo_url) ||
                  siteSettings?.logo_url || 
                  logoAlekseyFallback;
  const companyName = siteSettings?.company_name || "ALEKSEY";
  const footerDescription = tr(siteSettings as any, "footer_description") || (siteSettings as any)?.footer_description || "Soluciones integrales en construcción, ingeniería y alquiler de maquinaria pesada.";
  const footerCopyright = tr(siteSettings as any, "footer_copyright") || (siteSettings as any)?.footer_copyright || "Todos los derechos reservados.";

  const address = tr(contactInfo as any, "address") || contactInfo?.address || defaultContact.address;
  const city = contactInfo?.city || defaultContact.city;
  const country = contactInfo?.country || "";
  const phone = contactInfo?.phone || defaultContact.phone;
  const email = contactInfo?.email || defaultContact.email;
  const businessHours = tr(contactInfo as any, "business_hours") || contactInfo?.business_hours || defaultContact.business_hours;

  const fullAddress = country ? `${address}, ${city}, ${country}` : `${address}, ${city}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  const getSocialIcon = (iconName: string | null) => {
    if (!iconName) return Facebook;
    return socialIcons[iconName] || Facebook;
  };

  // Live metrics from hero_content (CMS-driven, with sane fallbacks)
  const metrics = [
    { label: t("footer.metrics.projects"), value: hero?.projects_count ?? 120 },
    { label: t("footer.metrics.years"), value: hero?.years_count ?? 15 },
    { label: t("footer.metrics.employees"), value: hero?.employees_count ?? 80 },
    { label: t("footer.metrics.active"), value: hero?.active_projects_count ?? 12 },
  ];

  // Names come from the panel ("Privacidad y certificaciones"); the icons simply rotate.
  const certificationIcons = [ShieldCheck, HardHat, Leaf, Award];
  const certifications = footerCertifications(siteSettings).map((label, index) => ({
    label,
    icon: certificationIcons[index % certificationIcons.length],
  }));

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Metrics band */}
      <div className="border-b border-secondary-foreground/10 bg-gradient-to-r from-secondary via-secondary to-primary/5">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {metrics.map((m) => (
              <div key={m.label} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary leading-none mb-2">
                  +{m.value}
                </div>
                <div className="text-xs md:text-sm text-secondary-foreground/70 uppercase tracking-[0.12em]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img 
                src={logoUrl} 
                alt={`${companyName} - Ingeniería y Construcción`} 
                className={cn(
                  "h-10 object-contain logo-transition",
                  // Only apply brightness filter if we're using a local fallback (which is colored) and theme is light
                  !siteSettings?.footer_logo_url && !siteSettings?.footer_logo_url_dark && 
                  !siteSettings?.logo_url && !siteSettings?.logo_url_dark && 
                  resolvedTheme === "light" && "brightness-0"
                )} 

              />
            </div>
            <p className="text-secondary-foreground/80 leading-relaxed mb-6">
              {footerDescription}
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3">
              {socialLinks.length > 0 ? (
                socialLinks.map((link) => {
                  const IconComponent = getSocialIcon(link.icon);
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-secondary-foreground/10 p-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={link.platform}
                    >
                      <IconComponent className="h-5 w-5" />
                    </a>
                  );
                })
              ) : (
                <>
                  <a
                    href="#"
                    className="bg-secondary-foreground/10 p-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-secondary-foreground/10 p-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-secondary-foreground/10 p-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="bg-secondary-foreground/10 p-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Grupos de enlaces dinámicos del footer */}
          {footerGroups.length > 0 ? (
            footerGroups.map((group) => (
              <div key={group.location}>
                <h3 className="font-heading font-bold text-lg mb-4 tracking-wide">{tr(group as any, "title") || group.title}</h3>
                <ul className="space-y-2 text-secondary-foreground/80">
                  {group.links.map((link) => (
                    <li key={link.id}>
                      {link.path.startsWith("/#") ? (
                        <a href={link.path} className="hover:text-primary transition-colors">
                          {tr(link as any, "label") || link.label}
                        </a>
                      ) : (
                        <Link to={link.path} className="hover:text-primary transition-colors">
                          {tr(link as any, "label") || link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <>
              <div>
                <h3 className="font-heading font-bold text-lg mb-4 tracking-wide">{t("footer.services")}</h3>
                <ul className="space-y-2 text-secondary-foreground/80">
                  <li><Link to="/construccion" className="hover:text-primary transition-colors">{t("nav.construction")}</Link></li>
                  <li><Link to="/ingenieria" className="hover:text-primary transition-colors">{t("nav.engineering")}</Link></li>
                  {catalogAvailability.vehicles && <li><Link to="/vehiculos" className="hover:text-primary transition-colors">{t("nav.vehicles")}</Link></li>}
                  {catalogAvailability.machinery && <li><Link to="/maquinaria" className="hover:text-primary transition-colors">{t("nav.machinery")}</Link></li>}
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-4 tracking-wide">{t("footer.company")}</h3>
                <ul className="space-y-2 text-secondary-foreground/80">
                  <li><Link to="/nosotros" className="hover:text-primary transition-colors">{t("nav.about")}</Link></li>
                  <li><Link to="/proyectos" className="hover:text-primary transition-colors">{t("nav.projects")}</Link></li>
                  <li><a href="/#contact" className="hover:text-primary transition-colors">{t("nav.contact")}</a></li>
                  <li><Link to="/convocatoria" className="hover:text-primary transition-colors">{t("nav.careers")}</Link></li>
                </ul>
              </div>
            </>
          )}


          {/* Contacto */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 tracking-wide">{t("footer.contact")}</h3>
            <ul className="space-y-3 text-secondary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {fullAddress}
                  <span className="block text-xs text-secondary-foreground/55 mt-0.5">
                    {t("footer.viewOnMaps")}
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">{phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-primary transition-colors">{email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications strip */}
        {certifications.length > 0 && (
        <div className="border-t border-secondary-foreground/15 pt-6 pb-2">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-secondary-foreground/60">
            <span className="text-xs uppercase tracking-[0.18em] font-semibold">{t("footer.certifications")}</span>
            {certifications.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs">
                <Icon className="h-4 w-4 text-primary/80" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        )}

        <div className="border-t border-secondary-foreground/15 mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-secondary-foreground/60 text-sm">
          <p>
            © {new Date().getFullYear()} {companyName}. {footerCopyright}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacidad" className="hover:text-primary transition-colors">
              {t("footer.privacy")}
            </Link>
            <span aria-hidden="true" className="opacity-30">•</span>
            <Link to="/convocatoria" className="hover:text-primary transition-colors">
              {t("footer.careersLink")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
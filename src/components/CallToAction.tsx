import { Button } from "./ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useHomeSection } from "@/hooks/useHomeSections";

const CallToAction = () => {
  const { ref, isVisible } = useScrollAnimation();
  const section = useHomeSection("cta");

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="py-24 bg-primary">
      <div className={`container mx-auto px-4 text-center opacity-0 ${isVisible ? "animate-scale-in" : ""}`}>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4 tracking-wide">
          {section.title}
        </h2>
        <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8">
          {section.subtitle}
        </p>
        <Button
          size="lg"
          onClick={scrollToContact}
          variant="secondary"
          className="font-heading tracking-wider px-8"
        >
          {section.button_label}
        </Button>
      </div>
    </section>
  );
};

export default CallToAction;

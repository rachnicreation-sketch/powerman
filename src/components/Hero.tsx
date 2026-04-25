import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  const { settings } = useAdminData();
  
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink">
      <img
        src={settings.heroImage}
        alt="Plateforme pétrolière offshore"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />

      <div className="container relative z-10 pb-20 pt-32 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 fade-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
                Pointe-Noire · République du Congo
              </span>
            </div>
            <h1 className="font-display text-ink-foreground text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.95] text-balance">
              {settings.heroTitle}
            </h1>
            <p className="mt-8 text-ink-foreground/70 text-lg max-w-xl leading-relaxed">
              {settings.heroDescription}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 rounded-sm h-14 px-8 text-base shadow-orange">
                <a href="#services">
                  Découvrir nos services <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground rounded-sm h-14 px-8 text-base">
                <a href="#contact">Demander un devis</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-6 lg:gap-4 lg:border-l lg:border-ink-foreground/20 lg:pl-8">
            {[
              { n: "40+", l: "Années d'expérience" },
              { n: "5 000", l: "Profils en base" },
              { n: "6", l: "Domaines d'expertise" },
              { n: "100%", l: "Engagement QHSE" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl lg:text-4xl font-bold text-primary">{s.n}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-ink-foreground/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-ink-foreground/10 bg-ink/50 backdrop-blur overflow-hidden">
        <div className="flex marquee whitespace-nowrap py-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 gap-12 pr-12 text-ink-foreground/50 font-display text-sm uppercase tracking-[0.3em]">
              <span>Pétrole & Gaz</span><span>·</span>
              <span>Engineering</span><span>·</span>
              <span>Construction</span><span>·</span>
              <span>QHSE</span><span>·</span>
              <span>Management</span><span>·</span>
              <span>Administration</span><span>·</span>
              <span>Formation</span><span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { useAdminData } from "@/hooks/useAdminData";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export const Services = () => {
  const { services: servicesData } = useAdminData();
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Nos services</span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance">
              Six expertises, une seule promesse.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            De l'ingénierie au chantier, en passant par la gestion administrative et la sécurité — nous couvrons l'ensemble de la chaîne industrielle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((s) => (
             <Link key={s.n} to={`/services/${s.id}`}>
              <article
                className="group relative bg-card border border-border rounded-sm overflow-hidden hover:shadow-elegant transition-smooth flex flex-col h-full"
              >
              {s.img ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={s.img}
                    alt={s.title}
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-smooth duration-700"
                  />
                  <div className="absolute top-4 left-4 font-display font-bold text-ink-foreground text-sm bg-ink/70 backdrop-blur px-3 py-1 rounded-sm">
                    {s.n}
                  </div>
                </div>
              ) : (
                <div className="aspect-[4/3] bg-gradient-dark flex items-center justify-center">
                  <span className="font-display text-7xl font-bold text-primary/30">{s.n}</span>
                </div>
              )}

              <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-smooth" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 bg-muted text-foreground/70 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

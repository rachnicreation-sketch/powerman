import { useAdminData } from "@/hooks/useAdminData";

export const Partners = () => {
  const { partners: partnersData } = useAdminData();
  
  // Prepare a flattened list of partners repeated 10 times for a truly infinite feel
  const repeatedPartners = [...Array(10)].flatMap((_, i) => 
    partnersData.slice(0, 4).map(p => ({ ...p, uniqueId: `${p.id}-${i}` }))
  );

  return (
    <section id="partenaires" className="py-24 lg:py-32 bg-muted/20 border-y border-border">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Partenaires</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-balance">
            Ceux qui nous font confiance.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Des leaders industriels nous renouvellent leur confiance depuis plusieurs décennies.
          </p>
        </div>

        <div className="relative overflow-hidden min-h-[160px] flex items-center">
          {/* Main marquee container */}
          <div className="flex animate-marquee flex-nowrap items-center gap-20">
            {repeatedPartners.map((partner) => (
              <div
                key={partner.uniqueId}
                className="shrink-0 flex items-center justify-center px-10"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-16 lg:h-20 w-auto object-contain transition-all duration-500 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAdminData } from "@/hooks/useAdminData";

const ServiceDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { services } = useAdminData();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Service introuvable</h1>
        <Button asChild>
          <Link to="/services">Retour aux services</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 pt-32 pb-24 lg:pb-32">
        <div className="container max-w-5xl">
          <Button asChild variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-foreground">
            <Link to="/services">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voir tous les services
            </Link>
          </Button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="font-display font-bold text-primary text-xl">{service.n}</div>
                  <div className="h-px w-12 bg-border" />
                  <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-medium">Expertise</span>
                </div>
                <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance mb-6">
                  {service.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {service.tags.map((t) => (
                  <span key={t} className="text-sm px-3 py-1.5 bg-muted text-foreground/80 rounded-sm font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <div className="prose prose-lg dark:prose-invert max-w-none pt-4 border-t border-border">
                <p className="text-foreground/90 leading-relaxed">
                  {service.content}
                </p>
              </div>

              <div className="pt-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-8 text-base shadow-orange w-full sm:w-auto">
                  <Link to="/contact">
                    Besoin de ce service ? <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            {service.img ? (
              <div className="lg:sticky lg:top-32 relative aspect-[4/5] rounded-sm overflow-hidden shadow-elegant bg-muted">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-dark opacity-10"></div>
              </div>
            ) : (
              <div className="lg:sticky lg:top-32 relative aspect-[4/5] rounded-sm overflow-hidden border border-border bg-card flex flex-col items-center justify-center p-12 text-center group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl rounded-full" />
                <span className="font-display text-9xl font-bold text-primary/10 group-hover:text-primary/20 transition-smooth mb-8">
                  {service.title.substring(0, 1)}
                </span>
                <p className="text-muted-foreground font-medium relative z-10 max-w-xs text-balance">
                  Découvrez l'excellence Powerman & Sitman dans le domaine {service.title}.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetails;

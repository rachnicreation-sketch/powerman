import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Calendar, Clock, Send } from "lucide-react";

import { useAdminData } from "@/hooks/useAdminData";

const OffreDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { jobs } = useAdminData();
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Offre introuvable</h1>
        <Button asChild>
          <Link to="/offres">Retour aux offres</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24 lg:pb-32">
        <div className="container max-w-4xl">
          <Button asChild variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-foreground">
            <Link to="/offres">
              <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux offres
            </Link>
          </Button>

          <div className="bg-card border border-border p-8 lg:p-12 rounded-sm shadow-soft">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-sm font-bold">
                Réf: {job.ref}
              </span>
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] text-balance mb-8">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground pb-8 mb-8 border-b border-border">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> <span className="font-medium text-foreground">{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> <span className="font-medium text-foreground">{job.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Publié le <span className="font-medium text-foreground">{job.date}</span>
              </div>
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
              <h3 className="font-display text-2xl font-semibold mb-4">Description du poste</h3>
              <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                {job.description || "Description non disponible."}
              </p>
              
              <h3 className="font-display text-2xl font-semibold mb-4 mt-8">Profil recherché</h3>
              <ul className="list-disc pl-5 text-foreground/80 space-y-2">
                <li>Expérience avérée dans un poste similaire.</li>
                <li>Connaissance du secteur industriel ou pétrolier appréciée.</li>
                <li>Rigueur, autonomie et sens de l'organisation.</li>
              </ul>
            </div>

            <div className="bg-ink p-8 rounded-sm text-ink-foreground flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-display text-xl font-bold mb-2">Cette offre vous correspond ?</h4>
                <p className="text-ink-foreground/70 text-sm">Envoyez-nous votre CV et lettre de motivation.</p>
              </div>
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-8 shadow-orange">
                Postuler maintenant <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OffreDetails;

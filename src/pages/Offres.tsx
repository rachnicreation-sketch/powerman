import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";

import { useAdminData } from "@/hooks/useAdminData";

const Offres = () => {
  const { jobs } = useAdminData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = jobs.filter((job) => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24 lg:pb-32">
        <div className="container">
          <div className="max-w-3xl mb-16 lg:mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Carrières</span>
            </div>
            <h1 className="font-display text-4xl lg:text-7xl font-bold leading-[1.05] text-balance mb-8">
              Rejoignez l'élite industrielle du Congo.
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nous recherchons constamment des talents passionnés et rigoureux pour accompagner nos clients dans les secteurs du pétrole, de l'énergie et de la construction.
            </p>
          </div>

          <div className="mb-12 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher un poste..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-muted/30 border-border rounded-sm focus-visible:ring-primary"
              />
            </div>
            <Button size="lg" className="h-14 px-8 bg-ink text-ink-foreground hover:bg-ink/90 rounded-sm shadow-elegant">
              Filtrer
            </Button>
          </div>

          <div className="grid gap-4">
            {filteredJobs.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">Aucune offre ne correspond à votre recherche.</div>
            ) : (
              filteredJobs.map((job) => (
              <div
                key={job.id}
                className="group bg-card border border-border p-6 lg:p-8 rounded-sm hover:border-primary/50 hover:shadow-elegant transition-smooth flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-sm font-bold">
                      Réf: {job.ref}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" /> {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" /> {job.type}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> Publié le {job.date}
                    </div>
                  </div>
                </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {job.pdfUrl && (
                      <Button asChild variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 rounded-sm h-12 px-6">
                        <a href={job.pdfUrl} target="_blank" rel="noopener noreferrer">
                          Consulter PDF
                        </a>
                      </Button>
                    )}
                    <Button asChild variant="outline" className="border-border hover:border-primary hover:text-primary rounded-sm h-12 px-6 group/btn">
                      <Link to={`/offres/${job.id}`}>
                        Détails de l'offre <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
              </div>
            )))}
          </div>

          <div className="mt-20 p-8 lg:p-12 bg-ink text-ink-foreground rounded-sm relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Candidature Spontanée</h2>
                <p className="text-ink-foreground/70 leading-relaxed mb-6">
                  Vous ne trouvez pas de poste correspondant à votre profil ? Envoyez-nous votre CV et nous vous contacterons dès qu'une opportunité se présentera.
                </p>
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-12 shadow-orange">
                  <a href="mailto:info-contact@powerman-congo.com?subject=Candidature Spontanée">Déposer mon CV</a>
                </Button>
              </div>
              <div className="hidden lg:flex justify-end">
                <Briefcase className="h-32 w-32 text-primary/20 translate-x-10 rotate-12" />
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Offres;

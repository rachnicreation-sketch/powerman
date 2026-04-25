import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { useAdminData } from "@/hooks/useAdminData";
import { Bell, Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const AnnouncementsPage = () => {
  const { announcements } = useAdminData();
  const activeAnnouncements = announcements.filter(a => a.isActive);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24 lg:pb-32">
        <div className="container max-w-4xl">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">Annonces & Actualités</span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] text-balance mb-6">
              Restez informé de nos dernières actualités.
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Retrouvez ici toutes les alertes, événements et mises à jour importantes de Powerman Congo.
            </p>
          </div>

          <div className="space-y-6">
            {activeAnnouncements.length === 0 ? (
              <div className="p-12 text-center bg-card border border-border rounded-sm">
                <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-display text-xl font-bold mb-2">Aucune annonce</h3>
                <p className="text-muted-foreground">Il n'y a pas d'actualités pour le moment.</p>
              </div>
            ) : (
              activeAnnouncements.map((ann) => (
                <div 
                  key={ann.id} 
                  className={cn(
                    "flex flex-col sm:flex-row gap-6 p-6 sm:p-8 rounded-sm border bg-card hover:shadow-elegant transition-smooth",
                    ann.type === "urgent" ? "border-l-4 border-l-destructive" :
                    ann.type === "success" ? "border-l-4 border-l-green-500" : "border-l-4 border-l-primary"
                  )}
                >
                  {ann.image ? (
                    <div className="w-full sm:w-48 h-48 sm:h-32 rounded-sm overflow-hidden shrink-0 border border-border">
                      <img src={ann.image} alt={ann.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-full sm:w-24 h-24 rounded-sm flex items-center justify-center bg-muted/50 border border-border shrink-0">
                      {ann.type === "info" && <Info className="h-8 w-8 text-blue-400 opacity-50" />}
                      {ann.type === "urgent" && <AlertTriangle className="h-8 w-8 text-destructive opacity-50" />}
                      {ann.type === "success" && <CheckCircle2 className="h-8 w-8 text-green-400 opacity-50" />}
                    </div>
                  )}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className={cn(
                        "text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm",
                        ann.type === "urgent" ? "bg-destructive/10 text-destructive border border-destructive/20" :
                        ann.type === "success" ? "bg-green-500/10 text-green-500 border border-green-500/20" :
                        "bg-primary/10 text-primary border border-primary/20"
                      )}>
                        {ann.type === "info" ? "Information" : ann.type}
                      </span>
                      <span className="text-muted-foreground font-mono text-xs">{ann.date}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold">{ann.title}</h3>
                    <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                      {ann.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AnnouncementsPage;

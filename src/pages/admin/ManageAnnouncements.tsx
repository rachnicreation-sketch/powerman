import { useState } from "react";
import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Bell, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Announcement } from "@/data/announcements";

const ManageAnnouncements = () => {
  const { announcements, addAnnouncement, removeAnnouncement, toggleAnnouncement } = useAdminData();
  const [isAdding, setIsAdding] = useState(false);
  const [newAnn, setNewAnn] = useState<Partial<Announcement>>({
    title: "",
    content: "",
    type: "info",
    isActive: true,
    image: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.title || !newAnn.content) {
      toast.error("Veuillez remplir les champs obligatoires");
      return;
    }

    const annToAdd: Announcement = {
      id: Math.random().toString(36).substr(2, 9),
      title: newAnn.title || "",
      content: newAnn.content || "",
      date: new Date().toLocaleDateString(),
      type: (newAnn.type as any) || "info",
      isActive: true,
      image: newAnn.image,
    };

    addAnnouncement(annToAdd);
    setIsAdding(false);
    setNewAnn({ title: "", content: "", type: "info", isActive: true, image: "" });
    toast.success("Annonce publiée");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold font-display">Annonces & News</h2>
          <p className="text-muted-foreground">Gérez les actualités et les alertes de la page d'accueil.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary text-primary-foreground">
          {isAdding ? "Annuler" : <><Plus className="mr-2 h-4 w-4" /> Nouvelle Annonce</>}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle className="text-lg">Créer une annonce</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Titre</label>
                  <Input 
                    placeholder="ex: Nouveau Partenariat" 
                    value={newAnn.title}
                    onChange={(e) => setNewAnn({...newAnn, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <select 
                    className="w-full h-10 px-3 border border-input bg-background rounded-md text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                    value={newAnn.type}
                    onChange={(e) => setNewAnn({...newAnn, type: e.target.value as any})}
                  >
                    <option value="info">Information (Bleu)</option>
                    <option value="urgent">Urgent (Rouge)</option>
                    <option value="success">Succès (Vert)</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Lien Image (Optionnel)</label>
                  <Input 
                    placeholder="URL de l'image (ex: /src/assets/news.jpg)" 
                    value={newAnn.image || ""}
                    onChange={(e) => setNewAnn({...newAnn, image: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Contenu</label>
                <Textarea 
                  placeholder="Détails de l'annonce..." 
                  className="min-h-[100px]"
                  value={newAnn.content}
                  onChange={(e) => setNewAnn({...newAnn, content: e.target.value})}
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" className="bg-ink text-ink-foreground">Publier l'annonce</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {announcements.length === 0 ? (
          <div className="text-center py-10 bg-card border border-dashed rounded-lg text-muted-foreground">
            Aucune annonce pour le moment.
          </div>
        ) : (
          announcements.map((ann) => (
            <Card key={ann.id} className={cn("overflow-hidden border-l-4", 
              ann.type === "urgent" ? "border-l-destructive" : 
              ann.type === "success" ? "border-l-green-500" : "border-l-primary"
            )}>
              <CardContent className="p-6">
                <div className="flex justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <Badge variant={ann.type === "urgent" ? "destructive" : "outline"} className="uppercase text-[10px]">
                        {ann.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{ann.date}</span>
                      {!ann.isActive && <Badge variant="secondary" className="bg-muted">Inactif</Badge>}
                    </div>
                    <div className="flex gap-4 items-start">
                      {ann.image && (
                        <div className="w-16 h-16 rounded-sm overflow-hidden bg-muted shrink-0">
                          <img src={ann.image} alt="Visuel annonce" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-lg">{ann.title}</h3>
                        <p className="text-muted-foreground text-sm">{ann.content}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => toggleAnnouncement(ann.id)}
                      title={ann.isActive ? "Désactiver" : "Activer"}
                    >
                      {ann.isActive ? <XCircle className="h-4 w-4 text-orange-500" /> : <CheckCircle2 className="h-4 w-4 text-green-500" />}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        removeAnnouncement(ann.id);
                        toast.success("Annonce supprimée");
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageAnnouncements;

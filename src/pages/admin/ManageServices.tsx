import { useState } from "react";
import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, ImageIcon, LayoutGrid, FileText, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Service } from "@/data/services";

const ManageServices = () => {
  const { services, updateService, addService, removeService } = useAdminData();
  const [selectedService, setSelectedService] = useState<Service | null>(services[0] || null);
  const [editForm, setEditForm] = useState<Service | null>(services[0] || null);

  const handleSelect = (service: Service) => {
    setSelectedService(service);
    setEditForm(service);
  };

  const handleSave = () => {
    if (editForm) {
      if (!services.find(s => s.id === editForm.id)) {
        addService(editForm);
        toast.success("Service créé avec succès");
      } else {
        updateService(editForm);
        toast.success("Service mis à jour avec succès");
      }
      setSelectedService(editForm);
    }
  };

  const handleAddNew = () => {
    const newService: Service = {
      id: "service-" + Math.random().toString(36).substr(2, 6),
      n: String(services.length + 1).padStart(2, "0"),
      title: "Nouveau Service",
      desc: "",
      content: "",
      tags: [],
      img: "",
    };
    setEditForm(newService);
    setSelectedService(newService);
  };

  const handleDelete = () => {
    if (editForm) {
      removeService(editForm.id);
      setEditForm(services[0] || null);
      setSelectedService(services[0] || null);
      toast.success("Service supprimé");
    }
  };

  if (services.length === 0) return <div>Chargement des services...</div>;

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Sidebar - List of Services */}
      <Card className="lg:col-span-1 border-border bg-muted/30">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-lg">Services du Groupe</CardTitle>
            <CardDescription>Sélectionnez un service.</CardDescription>
          </div>
          <Button size="icon" variant="outline" onClick={handleAddNew} title="Nouveau service">
            <Plus className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-2">
          <div className="space-y-1">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => handleSelect(service)}
                className={cn(
                  "w-full text-left px-4 py-3 text-sm font-medium rounded-sm transition-colors flex items-center gap-3",
                  selectedService?.id === service.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                <div className="h-2 w-2 rounded-full bg-current shrink-0" />
                <span className="truncate">{service.title}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Editor Area */}
      {editForm && (
        <Card className="lg:col-span-2 border-border shadow-lg">
          <CardHeader className="border-b border-border mb-6 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-display">{editForm.title}</CardTitle>
              <CardDescription>Configuration technique et visuelle du service.</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleDelete} variant="destructive" size="icon">
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button onClick={handleSave} className="bg-ink text-ink-foreground">
                <Save className="mr-2 h-4 w-4" /> Enregistrer
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="content" className="space-y-6">
              <TabsList className="bg-muted/50 p-1">
                <TabsTrigger value="content" className="gap-2">
                  <FileText className="h-4 w-4" /> Contenu
                </TabsTrigger>
                <TabsTrigger value="visual" className="gap-2">
                  <ImageIcon className="h-4 w-4" /> Visuels
                </TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-6 animate-in fade-in">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Titre Complet</label>
                    <Input 
                      value={editForm.title}
                      onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description Courte</label>
                    <Textarea 
                      className="min-h-[80px]"
                      value={editForm.desc}
                      onChange={(e) => setEditForm({...editForm, desc: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contenu Détaillé</label>
                    <Textarea 
                      className="min-h-[150px] leading-relaxed"
                      value={editForm.content}
                      onChange={(e) => setEditForm({...editForm, content: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ID Technique (Lecture seule)</label>
                    <Input value={editForm.id} disabled className="bg-muted text-muted-foreground" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="visual" className="space-y-6 animate-in fade-in">
                <div className="space-y-6">
                  <div className="p-4 bg-muted/30 rounded-sm space-y-4">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <ImageIcon className="h-4 w-4" /> Image Principale
                    </label>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="h-32 w-48 bg-muted rounded-sm overflow-hidden border border-border">
                          <img 
                            src={editForm.img || ""} 
                            alt="Preview" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-4">
                          <div className="space-y-2">
                            <label className="text-xs text-muted-foreground font-bold uppercase">URL de l'image (Locale ou Distante)</label>
                            <Input 
                              value={editForm.img || ""}
                              onChange={(e) => setEditForm({...editForm, img: e.target.value})}
                              placeholder="/src/assets/..."
                            />
                          </div>
                        <p className="text-xs text-muted-foreground italic">
                          Tip: Pour utiliser une image locale, saisissez son chemin relatif. Pour une image externe, l'URL complète.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ManageServices;

import { useState } from "react";
import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Save, ImageIcon, Globe, Type } from "lucide-react";
import { toast } from "sonner";
import FileUpload from "@/components/admin/FileUpload";

const ManageSettings = () => {
  const { settings, updateSettings } = useAdminData();
  const [form, setForm] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    toast.success("Paramètres mis à jour");
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-display">Paramètres du Site</h2>
        <p className="text-muted-foreground">Gérez les textes et les images globales de la plateforme.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card className="border-border shadow-lg">
          <CardHeader className="border-b border-border bg-muted/20">
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Page d'Accueil (Hero)
            </CardTitle>
            <CardDescription>Modifiez l'accroche principale et l'image de fond du site.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Type className="h-4 w-4" /> Titre Principal
              </label>
              <Input 
                value={form.heroTitle}
                onChange={(e) => setForm({...form, heroTitle: e.target.value})}
                className="text-lg font-bold"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Description d'introduction</label>
              <Textarea 
                value={form.heroDescription}
                onChange={(e) => setForm({...form, heroDescription: e.target.value})}
                className="min-h-[100px] leading-relaxed"
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <ImageIcon className="h-4 w-4" /> Image du Hero (Arrière-plan)
              </label>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div className="aspect-video bg-muted rounded-sm overflow-hidden border border-border">
                  <img src={form.heroImage} alt="Hero Preview" className="w-full h-full object-cover" />
                </div>
                 <div className="space-y-4">
                   <FileUpload 
                     label="Changer l'image du Hero"
                     value={form.heroImage}
                     onUploadComplete={(url) => setForm({...form, heroImage: url})}
                     accept="image/*"
                   />
                   <p className="text-xs text-muted-foreground italic">
                     L'image sera utilisée en arrière-plan de la page d'accueil.
                   </p>
                 </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="bg-ink text-ink-foreground px-12">
            <Save className="mr-2 h-4 w-4" /> Enregistrer toutes les modifications
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ManageSettings;

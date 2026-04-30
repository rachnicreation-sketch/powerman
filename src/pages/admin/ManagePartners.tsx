import { useState } from "react";
import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Users, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Partner } from "@/data/partners";
import FileUpload from "@/components/admin/FileUpload";

const ManagePartners = () => {
  const { partners, addPartner, removePartner } = useAdminData();
  const [isAdding, setIsAdding] = useState(false);
  const [newPartner, setNewPartner] = useState<Partial<Partner>>({
    name: "",
    logo: "",
    sector: "Industrie",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartner.name || !newPartner.logo) {
      toast.error("Veuillez remplir les champs obligatoires");
      return;
    }

    const partnerToAdd: Partner = {
      id: Math.random().toString(36).substr(2, 9),
      name: newPartner.name || "",
      logo: newPartner.logo || "",
      sector: newPartner.sector || "Industrie",
    };

    addPartner(partnerToAdd);
    setIsAdding(false);
    setNewPartner({ name: "", logo: "", sector: "Industrie" });
    toast.success("Partenaire ajouté");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold font-display">Partenaires & Clients</h2>
          <p className="text-muted-foreground">Gérez les logos qui défilent dans le carrousel des partenaires.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary text-primary-foreground">
          {isAdding ? "Annuler" : <><Plus className="mr-2 h-4 w-4" /> Ajouter un partenaire</>}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle className="text-lg">Nouveau Partenaire</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nom de l'entreprise</label>
                <Input 
                  placeholder="ex: TotalEnergies" 
                  value={newPartner.name}
                  onChange={(e) => setNewPartner({...newPartner, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Secteur</label>
                <Input 
                  placeholder="ex: Pétrole & Gaz" 
                  value={newPartner.sector}
                  onChange={(e) => setNewPartner({...newPartner, sector: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <FileUpload 
                  label="Logo du Partenaire"
                  value={newPartner.logo}
                  onUploadComplete={(url) => setNewPartner({...newPartner, logo: url})}
                  accept="image/*"
                />
              </div>
              <div className="md:col-span-3 flex justify-end">
                <Button type="submit" className="bg-ink text-ink-foreground">Enregistrer</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {partners.map((partner) => (
          <Card key={partner.id} className="overflow-hidden group hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-20 w-32 bg-muted/30 rounded-sm flex items-center justify-center p-2 border border-border">
                  <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold">{partner.name}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">{partner.sector}</p>
                </div>
                <div className="pt-2 w-full flex justify-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      removePartner(partner.id);
                      toast.success("Partenaire retiré");
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ManagePartners;

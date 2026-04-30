import { useState } from "react";
import { useAdminData } from "@/hooks/useAdminData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, MapPin, Briefcase, Calendar } from "lucide-react";
import { toast } from "sonner";
import { Job } from "@/data/jobs";
import FileUpload from "@/components/admin/FileUpload";

const ManageJobs = () => {
  const { jobs, addJob, removeJob } = useAdminData();
  const [isAdding, setIsAdding] = useState(false);
  const [newJob, setNewJob] = useState<Partial<Job>>({
    title: "",
    location: "Pointe-Noire",
    type: "Plein temps",
    ref: "",
    pdfUrl: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title || !newJob.ref) {
      toast.error("Veuillez remplir les champs obligatoires");
      return;
    }

    const jobToAdd: Job = {
      id: Math.random().toString(36).substr(2, 9),
      title: newJob.title || "",
      location: newJob.location || "Pointe-Noire",
      type: newJob.type || "Plein temps",
      date: new Date().toLocaleDateString(),
      ref: newJob.ref || "",
      pdfUrl: newJob.pdfUrl,
    };

    addJob(jobToAdd);
    setIsAdding(false);
    setNewJob({ title: "", location: "Pointe-Noire", type: "Plein temps", ref: "", pdfUrl: "" });
    toast.success("Offre ajoutée avec succès");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold font-display">Offres d'emploi</h2>
          <p className="text-muted-foreground">Gérez les opportunités de carrière affichées sur le site.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-primary text-primary-foreground">
          {isAdding ? "Annuler" : <><Plus className="mr-2 h-4 w-4" /> Ajouter une offre</>}
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle className="text-lg">Nouvelle Offre</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Titre du poste</label>
                <Input 
                  placeholder="ex: Ingénieur Civil" 
                  value={newJob.title}
                  onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Référence</label>
                <Input 
                  placeholder="ex: PM-2026-001" 
                  value={newJob.ref}
                  onChange={(e) => setNewJob({...newJob, ref: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Lieu</label>
                <Input 
                  placeholder="ex: Pointe-Noire" 
                  value={newJob.location}
                  onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type de contrat</label>
                <Input 
                  placeholder="ex: Plein temps" 
                  value={newJob.type}
                  onChange={(e) => setNewJob({...newJob, type: e.target.value})}
                />
              </div>
              <div className="md:col-span-2 lg:col-span-4 space-y-2">
                <label className="text-sm font-medium">Description du poste</label>
                <Textarea 
                  placeholder="Détails de l'offre d'emploi..." 
                  className="min-h-[120px]"
                  value={newJob.description}
                  onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                />
              </div>
              <div className="md:col-span-2 lg:col-span-4 space-y-2">
                <FileUpload 
                  label="Document PDF de l'offre (Optionnel)"
                  value={newJob.pdfUrl}
                  onUploadComplete={(url) => setNewJob({...newJob, pdfUrl: url})}
                  accept="application/pdf"
                />
              </div>
              <div className="md:col-span-2 lg:col-span-4 flex justify-end">
                <Button type="submit" className="bg-ink text-ink-foreground">Enregistrer l'offre</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Réf</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Lieu</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Aucune offre d'emploi disponible.
                </TableCell>
              </TableRow>
            ) : (
              jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-mono text-xs">{job.ref}</TableCell>
                  <TableCell className="font-medium">{job.title}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {job.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3 text-muted-foreground" />
                      {job.type}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {job.date}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => {
                        removeJob(job.id);
                        toast.success("Offre supprimée");
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default ManageJobs;

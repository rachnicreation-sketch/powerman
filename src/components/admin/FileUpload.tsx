import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, X, FileIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface FileUploadProps {
  onUploadComplete: (url: string) => void;
  value?: string;
  accept?: string;
  label?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  onUploadComplete, 
  value, 
  accept = "image/*,video/*,application/pdf", 
  label = "Télécharger un fichier" 
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Le fichier est trop volumineux (max 10MB)");
      return;
    }

    setIsUploading(true);
    setProgress(10);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Determine the API URL based on current origin
      // In production, it will be at /powerman/api/upload.php
      // In development, if running via Vite at 8080, we might need to point to WAMP (usually port 80)
      const apiUrl = window.location.port === "8080" 
        ? "http://localhost/powerman/api/upload.php" 
        : "/powerman/api/upload.php";

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      setProgress(90);
      const data = await response.json();

      if (data.url) {
        onUploadComplete(data.url);
        toast.success("Téléchargement réussi");
      } else if (data.error) {
        toast.error(data.error);
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Erreur lors de la connexion au serveur d'upload");
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };

  const handleRemove = () => {
    onUploadComplete("");
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      
      {value ? (
        <div className="flex items-center gap-3 p-2 border rounded-md bg-muted/20">
          <div className="h-10 w-10 rounded bg-muted flex items-center justify-center overflow-hidden shrink-0">
            {value.match(/\.(jpg|jpeg|png|gif|svg)$/i) ? (
              <img src={value} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <FileIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground truncate">{value}</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-destructive" 
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="relative">
          <Input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={isUploading}
            className="cursor-pointer"
          />
          {isUploading && (
            <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center rounded-md">
              <Loader2 className="h-5 w-5 animate-spin text-primary mb-1" />
              <Progress value={progress} className="h-1 w-24" />
            </div>
          )}
        </div>
      )}
      
      <p className="text-[10px] text-muted-foreground italic">
        Formats supportés: Images, Vidéos, PDF. Max 10MB.
      </p>
    </div>
  );
};

export default FileUpload;

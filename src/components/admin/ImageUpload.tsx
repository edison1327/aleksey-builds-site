import { useState, useRef, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, Loader2, Image as ImageIcon } from "lucide-react";
import { compressImage } from "@/lib/imageCompress";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  className?: string;
  /** Longest side, in px, an uploaded image is reduced to before it is stored; leave out to store it untouched. */
  optimizeMaxDim?: number;
  /** "contain" shows the whole image (logos); "cover" fills the preview (photos). */
  fit?: "cover" | "contain";
  /** Classes of the preview surface, to show the image on the background it will sit on. */
  previewClassName?: string;
  /** Advice shown in the upload area, such as the recommended shape. */
  hint?: string;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const ImageUpload = ({
  value, onChange, folder = "general", className = "", optimizeMaxDim, fit = "cover", previewClassName = "bg-muted", hint,
}: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadNote, setUploadNote] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string>(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // The saved image arrives after the form opens; show it instead of an empty upload area.
  useEffect(() => {
    setPreview(value);
  }, [value]);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && !isUploading) uploadFile(file);
  };

  const uploadFile = async (file: File) => {

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Error",
        description: "Tipo de archivo no válido. Use JPG, PNG, WEBP o GIF.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Error",
        description: "El archivo es muy grande. Máximo 5MB.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      // Logos arrive far larger than they are shown; a smaller copy keeps the site fast and looks the same.
      let upload: Blob = file;
      let fileExt = file.name.split(".").pop();
      let note = "";
      if (optimizeMaxDim && file.type !== "image/gif") {
        try {
          const result = await compressImage(file, { maxDim: optimizeMaxDim, mimeType: "image/png" });
          if (result.compressedSize < file.size) {
            upload = result.blob;
            fileExt = "png";
            note = `Optimizada: ${result.width}×${result.height} px · ${formatSize(result.compressedSize)} (antes ${formatSize(file.size)})`;
          }
        } catch (optimizeError) {
          console.warn("Image optimization skipped:", optimizeError);
        }
      }
      setUploadNote(note);

      // Create unique filename
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from("site-images")
        .upload(fileName, upload, {
          contentType: upload.type || file.type,
          // File names are unique, so browsers can keep the image for a year.
          cacheControl: "31536000",
          upsert: false,
        });

      if (error) throw error;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from("site-images")
        .getPublicUrl(data.path);

      const publicUrl = urlData.publicUrl;
      
      setPreview(publicUrl);
      onChange(publicUrl);

      toast({
        title: "Imagen subida",
        description: "La imagen se ha subido correctamente.",
      });
    } catch (error: any) {
      console.error("Error uploading image:", error);
      toast({
        title: "Error",
        description: error.message || "No se pudo subir la imagen.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    setPreview("");
    setUploadNote("");
    onChange("");
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setPreview(url);
    onChange(url);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Preview */}
      {preview && (
        <div className={`relative w-full h-40 rounded-lg overflow-hidden border border-border ${previewClassName}`}>
          <img
            src={preview}
            alt="Vista previa"
            className={fit === "contain" ? "w-full h-full object-contain p-6" : "w-full h-full object-cover"}
            onError={() => setPreview("")}
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={handleRemove}
            aria-label="Quitar imagen"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Upload area */}
      {!preview && (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors ${
            isDragging ? "border-primary bg-primary/5" : "border-border"
          }`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Subiendo...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <ImageIcon className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Arrastra una imagen aquí o haz clic para subirla
              </span>
              <span className="text-xs text-muted-foreground">
                JPG, PNG, WEBP o GIF (máx. 5MB)
              </span>
              {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
            </div>
          )}
        </div>
      )}

      {uploadNote && <p className="text-xs text-muted-foreground">{uploadNote}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* URL input as alternative */}
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={handleUrlChange}
          placeholder="O ingresa URL de imagen..."
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          aria-label={preview ? "Cambiar imagen" : "Subir imagen"}
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
};

export default ImageUpload;

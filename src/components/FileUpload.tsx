import { Upload } from "lucide-react";
import { useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onFileUpload: (data: any) => void;
}

export const FileUpload = ({ onFileUpload }: FileUploadProps) => {
  const { toast } = useToast();

  const handleFileUpload = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target?.result as string);
          onFileUpload(json);
          toast({
            title: "File uploaded successfully",
            description: `Loaded ${json.length || 0} records`,
          });
        } catch (error) {
          toast({
            title: "Error parsing JSON",
            description: "Please upload a valid JSON file",
            variant: "destructive",
          });
        }
      };
      reader.readAsText(file);
    },
    [onFileUpload, toast]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type === "application/json") {
        handleFileUpload(file);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a JSON file",
          variant: "destructive",
        });
      }
    },
    [handleFileUpload, toast]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-2 border-dashed border-primary/50 rounded-lg p-12 text-center hover:border-primary transition-all hover:shadow-neon animate-fade-in bg-gradient-cyber"
    >
      <input
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
        id="file-upload"
      />
      <label htmlFor="file-upload" className="cursor-pointer">
        <Upload className="mx-auto h-16 w-16 text-primary mb-4" />
        <p className="text-lg font-semibold text-foreground mb-2">
          Upload JSON File
        </p>
        <p className="text-sm text-muted-foreground">
          Drag and drop or click to select
        </p>
      </label>
    </div>
  );
};

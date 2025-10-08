import { useCallback, useState } from 'react';
import { CloudArrowUpIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  isProcessing?: boolean;
}

export default function UploadArea({ onFileSelect, isProcessing = false }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));

    if (imageFile) {
      onFileSelect(imageFile);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, JPEG)",
        variant: "destructive",
      });
    }
  }, [onFileSelect, toast]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative min-h-64 rounded-lg border-2 border-dashed transition-colors
          flex flex-col items-center justify-center p-8 text-center
          ${isDragging 
            ? 'border-primary bg-primary/5' 
            : 'border-border bg-card hover-elevate'
          }
          ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
        `}
        data-testid="upload-dropzone"
      >
        <CloudArrowUpIcon className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">
          {isProcessing ? 'Processing receipt...' : 'Drop receipt image here'}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          or click the button below to browse
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="px-2 py-1 rounded-md bg-muted">JPG</span>
          <span className="px-2 py-1 rounded-md bg-muted">PNG</span>
          <span className="px-2 py-1 rounded-md bg-muted">JPEG</span>
        </div>
      </div>

      <div className="flex justify-center">
        <label htmlFor="file-upload">
          <Button
            variant="default"
            disabled={isProcessing}
            asChild
            data-testid="button-browse-file"
          >
            <span className="cursor-pointer">
              Browse Files
            </span>
          </Button>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            disabled={isProcessing}
          />
        </label>
      </div>
    </div>
  );
}

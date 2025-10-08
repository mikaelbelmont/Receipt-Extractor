import { useState } from 'react';
import UploadArea from '@/components/UploadArea';
import ReceiptDisplay from '@/components/ReceiptDisplay';
import ThemeToggle from '@/components/ThemeToggle';
import { useToast } from '@/hooks/use-toast';
import type { ReceiptData } from '@shared/schema';

export default function Home() {
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    
    const url = URL.createObjectURL(file);
    setImageUrl(url);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/extract-receipt', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to extract receipt data');
      }

      setReceiptData(data);
      
      toast({
        title: "Success!",
        description: "Receipt data extracted successfully",
      });
    } catch (error) {
      console.error('Error extracting receipt:', error);
      toast({
        title: "Extraction failed",
        description: error instanceof Error ? error.message : "Failed to process receipt",
        variant: "destructive",
      });
      setImageUrl(undefined);
      setReceiptData(null);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-semibold" data-testid="text-app-title">
            Receipt Extractor
          </h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Upload Receipt</h2>
            <UploadArea onFileSelect={handleFileSelect} isProcessing={isProcessing} />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Extracted Data</h2>
            <ReceiptDisplay data={receiptData} imageUrl={imageUrl} />
          </div>
        </div>
      </main>
    </div>
  );
}

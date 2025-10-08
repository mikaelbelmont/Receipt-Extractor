import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { CalendarIcon, BuildingStorefrontIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { Badge } from '@/components/ui/badge';
import type { ReceiptData } from '@shared/schema';

interface ReceiptDisplayProps {
  data: ReceiptData | null;
  imageUrl?: string;
}

export default function ReceiptDisplay({ data, imageUrl }: ReceiptDisplayProps) {
  if (!data) {
    return (
      <Card className="min-h-64 flex items-center justify-center" data-testid="receipt-empty-state">
        <CardContent className="text-center py-12">
          <DocumentTextIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No receipt processed yet</h3>
          <p className="text-sm text-muted-foreground">
            Upload a receipt image to extract information
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {imageUrl && (
        <div className="flex justify-center">
          <img 
            src={imageUrl} 
            alt="Receipt preview" 
            className="max-w-32 rounded-md shadow-md"
            data-testid="img-receipt-preview"
          />
        </div>
      )}

      <Card className="shadow-lg" data-testid="card-receipt-data">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
          <div className="flex items-center gap-2">
            <BuildingStorefrontIcon className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold" data-testid="text-institution-name">
              {data.institutionName}
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="w-4 h-4" />
            <span data-testid="text-receipt-date">{data.date}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
              Products
            </h3>
            <div className="space-y-2">
              {data.products.map((product, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[1fr_auto] gap-4 py-2 border-b last:border-0"
                  data-testid={`row-product-${index}`}
                >
                  <span className="text-base" data-testid={`text-product-name-${index}`}>
                    {product.name}
                  </span>
                  <span className="font-mono text-base" data-testid={`text-product-price-${index}`}>
                    {product.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t-2">
            <div className="grid grid-cols-[1fr_auto] gap-4">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-lg font-semibold font-mono" data-testid="text-total-amount">
                {data.total}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Badge variant="secondary" className="gap-2">
          <span className="text-xs">Extracted with AI</span>
        </Badge>
      </div>
    </div>
  );
}

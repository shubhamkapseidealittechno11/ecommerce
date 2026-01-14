import Link from 'next/link';
import { Product } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  console.log("product",product);
  return (
    <Card className="h-full flex flex-col overflow-hidden hover-lift border-0 shadow-md hover:shadow-xl transition-all duration-300 group bg-card">
      <div className="relative aspect-square w-full bg-secondary/30 overflow-hidden">
         {product?.image ? (
            <Image 
              src={product?.image} 
              alt={product?.name} 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-110" 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
         ) : (
           <div className="flex items-center justify-center h-full text-muted-foreground/50">
             <span className="text-sm">No image</span>
           </div>
         )}
         {/* Quick Action Overlay */}
         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 backdrop-blur-[2px]">
            <Button size="sm" variant="secondary" className="rounded-full font-medium shadow-md" asChild>
               <Link href={`/products/${product?.id}`}>View</Link>
            </Button>
         </div>
      </div>
      <CardHeader className="p-4 space-y-1">
        <div className="flex justify-between items-start gap-2">
           <CardTitle className="text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors">{product?.name}</CardTitle>
           <Badge variant="secondary" className="text-xs font-normal bg-secondary hover:bg-secondary/80">
             {product?.stock > 0 ? 'In Stock' : 'Out'}
           </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">{product?.description}</p>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow">
        <div className="flex items-baseline gap-2">
           <p className="text-xl font-bold text-primary">{formatCurrency(Number(product?.price))}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full rounded-full shadow-lg shadow-primary/10 hover:shadow-primary/30 transition-all active:scale-95">
           <Link href={`/products/${product?.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

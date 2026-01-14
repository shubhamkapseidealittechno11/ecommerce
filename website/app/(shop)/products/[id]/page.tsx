'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api/axios';
import { Product } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cart/cartSlice';
import { toast } from 'sonner';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useAppDispatch();

  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.product);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      // Optionally redirect to login or show login modal
      // router.push('/login'); // You might need to import and use router
      return;
    }

    if (product) {
      dispatch(addToCart(product));
      toast.success('Added to cart');
    }
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Skeleton className="h-[400px] w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }
console.log("product",product);
  return (
        <div className="grid md:grid-cols-2 gap-8 items-start">
      {/* Product Image */}
      <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden border">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image Available
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Category: <span className="font-medium text-foreground">{product?.category?.name || 'Uncategorized'}</span>
          </p>
           <p className="text-sm text-gray-500">
            Seller: <span className="font-medium text-foreground">{product?.seller?.name}</span>
          </p>
        </div>

        <div className="text-2xl font-bold">{formatCurrency(Number(product.price))}</div>

        <div className="prose text-gray-600">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p>{product.description}</p>
        </div>

         <div className="border-t pt-6">
             <div className="flex items-center gap-4">
                 <Button size="lg" className="w-full md:w-auto" onClick={handleAddToCart} disabled={product.stock <= 0}>
                     <ShoppingCart className="mr-2 h-5 w-5" />
                     {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                 </Button>
                 {product.stock < 5 && product.stock > 0 && (
                     <p className="text-red-500 text-sm font-medium">Only {product.stock} left!</p>
                 )}
             </div>
         </div>
      </div>
    </div>
  );
}

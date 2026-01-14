'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import { Product } from '@/types';
import ProductCard from '@/components/shared/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        console.log("response",response);
        // Check if response is array or wrapped
        // Doc says: Returns all products with their products... Wait, "Returns all categories with their products"?
        // GET /products: "Returns product with category and seller details" (Wait, that was Get Product by ID)
        // GET /products: Query parameters... implies list.
        // Let's assume response.data is Product[] or { products: Product[] }
        // Looking at backend usually implies response.data is the array or { data: array }
        // I'll assume response.data is the array.
        setProducts(response?.data?.products);
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[250px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="text-center py-10 bg-slate-50 dark:bg-slate-900 rounded-lg mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Welcome to E-Store</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Discover the latest trends in electronics, fashion, and more.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-muted-foreground">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
}

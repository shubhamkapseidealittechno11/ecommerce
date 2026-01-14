'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api/axios';
import { useAppSelector } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

interface Order {
  id: number;
  status: string;
  totalAmount: string | number;
  createdAt: string;
  shippingAddress: string;
  OrderItems: {
    id: number;
    productId: number;
    quantity: number;
    price: string | number;
    Product: {
        name: string;
        image: string;
    }
  }[];
}

export default function OrdersPage() {
  const { user } = useAppSelector((state) => state.auth);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const response = await api.get(`/orders?customerId=${user.id}`);
        console.log("response",response);
        // API returns orders.
        setOrders(response.data.orders);
      } catch (error) {
        console.error('Error fetching orders:', error);
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return (
        <div className="space-y-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
        </div>
    );
  }

  if (orders.length === 0) {
    return (
        <div className="text-center py-20 bg-muted rounded-lg">
            <h2 className="text-xl font-semibold">No orders found</h2>
            <p className="text-muted-foreground mt-2">Start shopping to see your orders here.</p>
        </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">My Orders</h1>
      {orders?.map((order) => (
        <Card key={order.id}>
          <CardHeader className="bg-muted/50 pb-4">
             <div className="flex justify-between items-center">
                 <div>
                     <CardTitle className="text-base">Order #{order.id}</CardTitle>
                     <CardDescription>{new Date(order.createdAt).toLocaleDateString()}</CardDescription>
                 </div>
                 <div className="flex items-center gap-4">
                     <span className="font-bold">{formatCurrency(Number(order.totalAmount))}</span>
                     <Badge variant={order.status === 'delivered' ? 'secondary' : 'default'} className="capitalize">
                         {order.status}
                     </Badge>
                 </div>
             </div>
          </CardHeader>
          <CardContent className="pt-4">
             <div className="space-y-4">
                 {/* Items logic might need adjustment depending on actual API response structure for included items */}
                 {/* Assuming Order includes OrderItems and nested Product */}
                 {order.OrderItems && order.OrderItems.map((item) => (
                     <div key={item.id} className="flex justify-between items-center text-sm border-b last:border-0 pb-2 last:pb-0">
                         <div className="flex items-center gap-2">
                             <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden relative">
                                  {/* Need image here if available in nested product */}
                             </div>
                             <div>
                                 <p className="font-medium">Product ID: {item.productId}</p>
                                 <p className="text-gray-500">Qty: {item.quantity}</p>
                             </div>
                         </div>
                         <p>{formatCurrency(Number(item.price))}</p>
                     </div>
                 ))}
                 
                 <div className="text-sm text-gray-500 mt-2">
                    <span className="font-medium">Shipping to:</span> {order.shippingAddress}
                 </div>
             </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

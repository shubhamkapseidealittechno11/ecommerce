'use client';

import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { removeFromCart, updateQuantity, clearCart } from '@/lib/features/cart/cartSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function CartPage() {
  const { items, totalAmount } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild>
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">Shopping Cart ({items.length} items)</h1>
        
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col sm:flex-row items-center gap-4 p-4">
             <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                ) : (
                    <div className="flex items-center justify-center h-full text-xs text-gray-500">No Image</div>
                )}
             </div>
             
             <div className="flex-1 flex flex-col sm:flex-row justify-between w-full gap-4">
                 <div className="space-y-1">
                     <h3 className="font-semibold">{item.name}</h3>
                     <p className="text-sm text-gray-500 truncate max-w-[200px]">{item.description}</p>
                     <p className="font-medium text-primary">{formatCurrency(Number(item.price))}</p>
                 </div>
                 
                 <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2">
                        <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                            disabled={item.quantity <= 1}
                        >
                            <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                         <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8"
                             onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                        >
                            <Plus className="h-3 w-3" />
                        </Button>
                     </div>
                     <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => dispatch(removeFromCart(item.id))}
                    >
                        <Trash2 className="h-4 w-4" />
                     </Button>
                 </div>
             </div>
          </Card>
        ))}
         <Button variant="outline" onClick={() => dispatch(clearCart())} className="mt-4">
            Clear Cart
         </Button>
      </div>

      <div className="lg:col-span-1">
        <Card>
            <CardHeader>
                <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                    <span>Subtotal</span>
                    <span>{formatCurrency(totalAmount)}</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(totalAmount)}</span>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" size="lg" asChild>
                    <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}

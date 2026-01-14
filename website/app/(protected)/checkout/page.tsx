'use client';

import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/hooks';
import { clearCart } from '@/lib/features/cart/cartSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import api from '@/lib/api/axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
if (!stripePublicKey) {
  console.error("Stripe Public Key is missing! Check your .env.local file.");
} else {
  console.log("Stripe Public Key loaded:", stripePublicKey.substring(0, 8) + "...");
}
const stripePromise = stripePublicKey ? loadStripe(stripePublicKey) : null;

function CheckoutForm() {
  const { items, totalAmount } = useAppSelector((state) => state.cart);
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  console.log("user---",user);
  const stripe = useStripe();
  const elements = useElements();
  
  const [shippingAddress, setShippingAddress] = useState(user?.address || '');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      return;
    }

    if (!shippingAddress) {
      toast.error('Please enter a shipping address');
      return;
    }
    
    setIsProcessing(true);

    try {
      // 1. Confirm Payment with Stripe
      const { error: paymentError, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          // Make sure to change this to your payment completion page
          return_url: window.location.origin + '/orders',
        },
        redirect: 'if_required',
      });

      if (paymentError) {
        throw new Error(paymentError.message);
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        // 2. If payment succeeded, create orders in backend
        
        // Group items by sellerId
        const itemsBySeller: Record<number, typeof items> = {};
        items.forEach(item => {
          if (!itemsBySeller[item.sellerId]) {
            itemsBySeller[item.sellerId] = [];
          }
          itemsBySeller[item.sellerId].push(item);
        });

        // Create an order for each seller
        const orderPromises = Object.keys(itemsBySeller).map(async (sellerId) => {
          const sellerItems = itemsBySeller[Number(sellerId)];
          
          // Calculate total specifically for this seller's portion
          const sellerTotal = sellerItems.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);

          const orderPayload = {
            customerId: user?.id,
            sellerId: Number(sellerId),
            shippingAddress,
            totalAmount: sellerTotal,
            status: 'paid', // Payment is confirmed by Stripe
            items: sellerItems.map(item => ({
              productId: item.id,
              quantity: item.quantity
            })),
            paymentId: paymentIntent.id 
          };
          
          console.log('Creating order with payload:', orderPayload);
          return api.post('/orders', orderPayload);
        });

        await Promise.all(orderPromises);

        toast.success('Order placed successfully!');
        dispatch(clearCart());
        router.push('/orders'); // Redirect to orders
      }

    } catch (error: any) {
      console.error(error);
      toast.error(error.message || error.response?.data?.message || 'Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
           <CardTitle>Shipping Information</CardTitle>
           <CardDescription>Enter your delivery details.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
              <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user?.name} disabled />
              </div>
              <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" defaultValue={user?.email} disabled />
              </div>
               <div>
                  <Label htmlFor="address">Address</Label>
                  <Input 
                    id="address" 
                    placeholder="123 Main St, City, Country" 
                    value={shippingAddress} 
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                  />
              </div>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
             {items.map(item => (
                 <div key={item.id} className="flex justify-between text-sm">
                     <span>{item.quantity}x {item.name}</span>
                     <span>{formatCurrency(Number(item.price) * item.quantity)}</span>
                 </div>
             ))}
             <div className="border-t pt-4 flex justify-between font-bold">
                 <span>Total</span>
                 <span>{formatCurrency(totalAmount)}</span>
             </div>
             
             {/* Stripe Payment Element */}
             <div className="mt-4 border-t pt-4">
               <Label className="mb-2 block">Payment Details</Label>
               <PaymentElement />
             </div>
        </CardContent>
        <CardFooter>
            <Button onClick={handlePlaceOrder} className="w-full" disabled={isProcessing || !stripe || !elements}>
                {isProcessing ? 'Processing Payment...' : `Pay ${formatCurrency(totalAmount)}`}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, totalAmount } = useAppSelector((state) => state.cart);
  const router = useRouter();
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
      return;
    }

    // specific currency if needed, default is 'inr' in backend
    api.post('/payment/create-payment-intent', { amount: totalAmount, currency: 'inr' })
      .then(res => setClientSecret(res.data.clientSecret))
      .catch(err => {
        console.error('Failed to init payment', err);
        const msg = err.response?.data?.message || 'Failed to initialize payment.';
        setError(msg);
        toast.error(msg);
      });
  }, [items, totalAmount, router]);

  if (items.length === 0) return null;

  if (!stripePromise) {
      return (
          <div className="container mx-auto py-8 text-center text-red-500">
              <h1 className="text-2xl font-bold mb-4">Configuration Error</h1>
              <p>Stripe Public Key is missing in environment variables.</p>
          </div>
      )
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      {error ? (
          <div className="p-4 border border-red-200 bg-red-50 text-red-800 rounded">
              <p className="font-bold">Error loading checkout:</p>
              <p>{error}</p>
          </div>
      ) : clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm />
        </Elements>
      ) : (
        <div className="flex justify-center items-center h-40">
           <p>Loading payment details...</p>
        </div>
      )}
    </div>
  );
}

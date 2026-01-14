'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/hooks'; // Need to create this hook
import { setCredentials } from '@/lib/features/auth/authSlice';
import api from '@/lib/api/axios';
import { toast } from 'sonner';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export default function LoginPage() {
  const router = useRouter();
  // Using generic dispatch for now, will fix hooks later
  const dispatch = useAppDispatch ? useAppDispatch() : (action: any) => action; 
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const response = await api.post('/users/login/customer', values);
      // API returns token and user info? Let's check docs.
      // Docs said: 
      // POST /users/login/customer
      // Body: { email, password }
      // It didn't specify return body clearly but usually { token, user } or similar.
      // I will assume standard format or inspect response.
      // Wait, doc says "Returns: { seller: ... }" for seller profile, but for login it doesn't specify.
      // I'll assume response.data has { token, user }. If not, I'll log it.
      
      const { token, customer } = response.data; // Backend returns 'customer' not 'user'
      
      if (token && customer) {
          // Store customer data as 'user' in Redux
           dispatch(setCredentials({ user: customer, token }));
           toast.success('Login successful');
           router.push('/');
      } else {
        // Maybe structure is different.
        // Let's assume response.data IS the object
        console.log('Login Response:', response.data);
        // Fallback for now:
        if (response.data.token) {
             dispatch(setCredentials({ user: response.data.customer || { name: 'User' }, token: response.data.token }));
             toast.success('Login successful');
             router.push('/');
        } else {
             toast.error('Login failed: Invalid response format');
        }
      }

    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your email and password to access your account.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}

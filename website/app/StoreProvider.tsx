'use client';

import { useRef, useEffect } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from '@/lib/store';
import { initializeAuth } from '@/lib/features/auth/authSlice';
import { initializeCart } from '@/lib/features/cart/cartSlice';

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    if (storeRef.current) {
      storeRef.current.dispatch(initializeAuth());
      storeRef.current.dispatch(initializeCart());
    }
  }, []);


  return <Provider store={storeRef.current}>{children}</Provider>;
}

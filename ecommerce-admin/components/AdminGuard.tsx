'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/store/hooks';

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/Get-Started');
    }
  }, [mounted, isAuthenticated, router]);

  // Prevent flash of content
  if (!mounted) return null; // Or a loading spinner
  
  if (!isAuthenticated) return null;

  return <>{children}</>;
}

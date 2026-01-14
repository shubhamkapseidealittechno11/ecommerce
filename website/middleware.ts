import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // We can't access localStorage in middleware.
  // We typically rely on cookies for middleware auth checks.
  // However, the user said "State management: Redux Toolkit" and "API calls".
  // The API doc mentions JWT tokens.
  // If the token is stored in localStorage (as implemented in authSlice), middleware cannot see it.
  // We should ideally store the token in a cookie as well for middleware to work.
  // For now, I'll implementing a client-side protection or assume cookies are used.
  // Given the constraints, I will skip strict middleware protection for now or
  // just check for a cookie named 'token' if I decide to set it.
  
  // Let's assume we will set a cookie 'token' in the auth flow for middleware.
  
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const protectedRoutes = ['/profile', '/checkout', '/orders'];
  
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/checkout/:path*', '/orders/:path*'],
};

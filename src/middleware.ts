import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Edge Middleware for referral tracking
 * Captures referral codes from URL parameters and stores them in cookies
 * Based on production best practices from Next.js + referral system guide
 */
export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  
  // Check for referral parameters (?ref= or ?r=)
  const ref = url.searchParams.get('ref') || url.searchParams.get('r');
  
  if (ref) {
    const res = NextResponse.next();
    
    // Set referral cookie (expires in 30 days)
    res.cookies.set('referral', ref, { 
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });
    
    return res;
  }
  
  return NextResponse.next();
}

/**
 * Matcher configuration
 * Apply middleware to all routes
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};

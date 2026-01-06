/**
 * Application Middleware
 * Tenant resolution and database binding
 */

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // Extract tenant from subdomain or header
  const host = request.headers.get('host') || '';
  const tenantSlug = request.headers.get('x-tenant-slug');
  
  // TODO: Resolve tenant using TenantResolver
  // const resolver = new TenantResolver(registry);
  // const tenant = await resolver.resolveTenant(request.headers);

  // TODO: Bind tenant database context
  // Store tenant context in request for use in API routes
  
  const response = NextResponse.next();
  
  // Add tenant information to response headers for debugging
  if (tenantSlug) {
    response.headers.set('x-tenant-slug', tenantSlug);
  }

  return response;
}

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

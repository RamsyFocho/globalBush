import createIntlMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(req: NextRequest) {
  const forwardedHost = req.headers.get('x-forwarded-host');

  // ✅ Normalize the header if it ends with :443 or :80
  if (forwardedHost?.match(/:(443|80)$/)) {
    const cleanHost = forwardedHost.replace(/:(443|80)$/, '');
    req.headers.set('x-forwarded-host', cleanHost);
  }

  // Run next-intl middleware after normalization
  const intlResponse = intlMiddleware(req);

  // Optional: you can log this during debugging
  // console.log('Normalized x-forwarded-host =>', req.headers.get('x-forwarded-host'));
     console.log('🛰️ Host before:', forwardedHost, 'after:', req.headers.get('x-forwarded-host'));

  return intlResponse;
}

export const config = {
  // Apply middleware to all non-static routes, including Server Actions
  matcher: ['/((?!_next|api|_vercel|.*\\..*).*)'],
};

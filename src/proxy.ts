import { NextRequest, NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'crypto';

// HTTP Basic Auth for the admin area.
//
// Protected (see matcher below):
//   /admin/*          — admin dashboard page
//   /api/content/*    — reviews/gallery read + create/delete (admin only;
//                       public pages read content.json server-side)
//   /api/upload/*     — image upload (admin only)
//   /api/analytics    — GET only (stats for the dashboard). POST stays
//                       public: the visitor tracker posts to it.
//
// Credentials come from environment variables (set in Netlify):
//   ADMIN_USER      (optional, defaults to "admin")
//   ADMIN_PASSWORD  (required — if unset, everything protected returns
//                    401 for everyone; fail closed, never open)

function digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

function safeEqual(a: string, b: string): boolean {
  // Compare fixed-length digests so timingSafeEqual never throws on
  // length mismatch and length itself is not leaked.
  return timingSafeEqual(digest(a), digest(b));
}

function unauthorized(): NextResponse {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Nar Technique Admin", charset="UTF-8"',
    },
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Visitor tracking posts analytics events; only reads are admin data.
  if (pathname.startsWith('/api/analytics') && request.method === 'POST') {
    return NextResponse.next();
  }

  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) {
    // Fail closed until ADMIN_PASSWORD is configured.
    return unauthorized();
  }
  const expectedUser = process.env.ADMIN_USER || 'admin';

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) {
    return unauthorized();
  }

  let decoded: string;
  try {
    decoded = Buffer.from(encoded, 'base64').toString('utf8');
  } catch {
    return unauthorized();
  }
  const separator = decoded.indexOf(':');
  if (separator === -1) {
    return unauthorized();
  }
  const user = decoded.slice(0, separator);
  const password = decoded.slice(separator + 1);

  // Evaluate both comparisons before branching.
  const userOk = safeEqual(user, expectedUser);
  const passwordOk = safeEqual(password, expectedPassword);
  if (!userOk || !passwordOk) {
    return unauthorized();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/content/:path*',
    '/api/upload/:path*',
    '/api/analytics/:path*',
  ],
};

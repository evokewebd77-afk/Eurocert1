import { NextResponse } from 'next/server'

/**
 * In development, avoid caching `/_next/static/*` (including transient 404s while
 * chunks/CSS are still compiling). Embedded previews (e.g. Cursor) otherwise keep
 * a stale 404 and the app looks permanently broken.
 */
export function middleware() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.next()
  }
  const res = NextResponse.next()
  res.headers.set('Cache-Control', 'no-store, must-revalidate')
  res.headers.set('Pragma', 'no-cache')
  return res
}

export const config = {
  matcher: '/_next/static/:path*',
}

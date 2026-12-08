import { NextResponse, type NextRequest } from 'next/server'

import { findRedirect, loadRedirects } from '@/lib/redirects'

/** Serves the redirects editors add in the admin, as 301s. */
export async function proxy(request: NextRequest) {
  // Ask this process directly, not the public URL, which may not route back from inside the container.
  const rules = await loadRedirects(`http://127.0.0.1:${process.env.PORT || 3000}`)
  const to = findRedirect(request.nextUrl.pathname, rules)
  return to ? NextResponse.redirect(new URL(to, request.url), 301) : NextResponse.next()
}

// Pages only: not the admin, the API (the lookup itself goes through it), Next's assets or files with an extension.
export const config = {
  matcher: '/((?!api/|admin(?:/|$)|_next/|next/|.*\\.[a-z0-9]+$).*)',
}

import type { Redirect } from '@/payload-types'

type Rule = Pick<Redirect, 'from' | 'to'>

/** "/guides/%D8%A7/" and "https://dadname.com/guides/ا" both become "/guides/ا". */
export function normalizePath(raw: string): string {
  let p = raw.trim()
  try {
    p = new URL(p, 'http://x').pathname
    p = decodeURIComponent(p)
  } catch {
    // A malformed escape: compare it as typed.
  }
  return p.length > 1 ? p.replace(/\/+$/, '') : p
}

function target(to: Rule['to']): string | null {
  // Same-site paths or http(s) only: never javascript: or protocol-relative tricks.
  if (to?.type === 'custom') return to.url && (/^\/(?!\/)/.test(to.url) || /^https?:\/\//i.test(to.url)) ? to.url : null
  const ref = to?.reference
  // A draft or deleted page has no readable value; skip the redirect rather than send visitors to a 404.
  if (!ref || typeof ref.value !== 'object' || !ref.value?.slug) return null
  return `/${ref.relationTo}/${ref.value.slug}` // the collection slug is the route: /services/…, /guides/…
}

/** Where the editor said this path should go, or null. */
export function findRedirect(pathname: string, rules: Rule[]): string | null {
  const path = normalizePath(pathname)
  for (const rule of rules) {
    if (normalizePath(rule.from) !== path) continue
    const to = target(rule.to)
    return to && normalizePath(to) !== path ? to : null
  }
  return null
}

let cache: { rules: Rule[]; at: number } | null = null
let pending: Promise<Rule[]> | null = null
const TTL = 60_000

/**
 * The editors' redirects, read from this app's own REST API and kept for a minute.
 * shortcut: per-process cache, so a new redirect can take up to a minute to apply; fine for one container.
 */
export function loadRedirects(origin: string): Promise<Rule[]> {
  if (cache && Date.now() - cache.at < TTL) return Promise.resolve(cache.rules)
  // Requests that arrive while the list is loading share one fetch.
  pending ??= fetchRedirects(origin).finally(() => {
    pending = null
  })
  return pending
}

async function fetchRedirects(origin: string): Promise<Rule[]> {
  try {
    const res = await fetch(`${origin}/api/redirects?depth=1&pagination=false`, { signal: AbortSignal.timeout(2000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const { docs } = (await res.json()) as { docs: Rule[] }
    cache = { rules: docs, at: Date.now() }
  } catch (error) {
    // Never block a page on this: keep the last list (or none) and retry after the TTL.
    console.error('redirects: could not load', error)
    cache = { rules: cache?.rules ?? [], at: Date.now() }
  }
  return cache.rules
}

/** For tests. */
export const clearRedirectCache = () => {
  cache = null
  pending = null
}

import type { MetadataRoute } from 'next'
import type { BasePayload } from 'payload'

import { absolute } from './seo'

const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1)

/** Every indexable public page. Draft guides and "soon" services (waitlist pages) are left out. */
export async function buildSitemap(cms: BasePayload): Promise<MetadataRoute.Sitemap> {
  const pub = { overrideAccess: false, depth: 0, limit: 0, pagination: false } as const
  const [home, checklist, services, guides, packages] = await Promise.all([
    cms.findGlobal({ slug: 'homePage', overrideAccess: false, depth: 0 }),
    cms.findGlobal({ slug: 'checklist', overrideAccess: false, depth: 0 }),
    cms.find({ collection: 'services', where: { status: { equals: 'available' } }, select: { slug: true, updatedAt: true }, ...pub }),
    cms.find({ collection: 'guides', where: { _status: { equals: 'published' } }, select: { slug: true, updatedAt: true }, ...pub }),
    cms.find({ collection: 'packages', select: { updatedAt: true }, ...pub }),
  ])
  const entry = (path: string, lastModified?: string) => ({ url: absolute(path), ...(lastModified && { lastModified }) })
  return [
    entry('/', home.updatedAt ?? undefined),
    entry('/checklist', checklist.updatedAt ?? undefined),
    entry('/order', latest(packages.docs.map((p) => p.updatedAt))),
    entry('/guides', latest(guides.docs.map((g) => g.updatedAt))),
    ...services.docs.map((s) => entry(`/services/${s.slug}`, s.updatedAt)),
    ...guides.docs.map((g) => entry(`/guides/${g.slug}`, g.updatedAt)),
  ]
}

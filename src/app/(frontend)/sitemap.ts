import { getCms } from '@/lib/payload'
import { buildSitemap } from '@/lib/sitemap'

// Read from the CMS on request; the build has no database.
export const dynamic = 'force-dynamic'

export default async function sitemap() {
  return buildSitemap(await getCms())
}

import type { Metadata } from 'next'
import Link from 'next/link'

import { GuideCover } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { GuideCard } from '@/components/site/GuideCard'
import { Section } from '@/components/site/Section'
import { cx } from '@/lib/cx'
import { getCms } from '@/lib/payload'
import { pageMeta } from '@/lib/seo'
import type { Service } from '@/payload-types'

export async function generateMetadata(): Promise<Metadata> {
  const home = await (await getCms()).findGlobal({ slug: 'homePage', overrideAccess: false, depth: 0 })
  // ?service= filters stay canonical to /guides.
  return pageMeta({
    title: 'راهنماهای حقوقی — دادنامه',
    description: home.guides?.intro || 'راهنماهای حقوقی دادنامه به زبان ساده، بازبینی‌شده به دست وکیل.',
    path: '/guides',
  })
}

type Props = { searchParams: Promise<{ service?: string }> }

export default async function GuidesPage({ searchParams }: Props) {
  const { service: filter } = await searchParams
  const cms = await getCms()
  const [home, guides] = await Promise.all([
    cms.findGlobal({ slug: 'homePage', overrideAccess: false, depth: 0 }),
    // shortcut: one page of 100 guides, filtered in memory; add pagination when there are more.
    cms.find({ collection: 'guides', where: { _status: { equals: 'published' } }, sort: '-reviewedAt', limit: 100, overrideAccess: false, depth: 1 }),
  ])

  // Chips only for services that have published guides, in the services' own order.
  const services = new Map<string, Service>()
  for (const g of guides.docs) if (typeof g.service === 'object') services.set(g.service.slug, g.service)
  const chips = [...services.values()].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const active = filter && services.has(filter) ? filter : null
  const shown = active ? guides.docs.filter((g) => typeof g.service === 'object' && g.service.slug === active) : guides.docs

  return (
    <>
      <DarkBand>
        <div className="grid items-center gap-7 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {home.guides?.eyebrow && <span className="text-body font-bold text-accent">{home.guides.eyebrow}</span>}
            <h1 className="m-0 text-h1 md:text-display">{home.guides?.heading || 'راهنماهای حقوقی'}</h1>
            {home.guides?.intro && <p className="m-0 max-w-measure text-body-lg text-ink-muted">{home.guides.intro}</p>}
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl shadow-md">
            <GuideCover style="mortgage" className="block w-full" />
          </div>
        </div>
      </DarkBand>

      <Section>
        {chips.length > 0 && (
          <nav aria-label="فیلتر بر اساس خدمت" className="flex flex-wrap gap-2">
            {[{ slug: null, title: 'همه' }, ...chips].map((c) => {
              const current = c.slug === active
              return (
                <Link
                  key={c.slug ?? 'all'}
                  href={c.slug ? `/guides?service=${encodeURIComponent(c.slug)}` : '/guides'}
                  aria-current={current ? 'page' : undefined}
                  className={cx(
                    'focus-ring rounded-pill border px-4 py-2 text-small font-semibold no-underline',
                    current ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-ink hover:border-ink',
                  )}
                >
                  {c.title}
                </Link>
              )
            })}
          </nav>
        )}
        {shown.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {shown.map((g) => (
              <GuideCard key={g.id} guide={g} />
            ))}
          </div>
        ) : (
          <p className="m-0 text-body-lg text-ink-muted">هنوز راهنمایی منتشر نشده است.</p>
        )}
      </Section>
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { BuildingPins, FamilyHome } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { JsonLd } from '@/components/site/JsonLd'
import { CmsButton, CtaBand, FaqList, Section, SectionHeading } from '@/components/site/Section'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { Notice } from '@/components/ui/Notice'
import { PackageCard } from '@/components/ui/PackageCard'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { Steps } from '@/components/ui/Steps'
import { getCms } from '@/lib/payload'
import { faqPageLd, pageMeta, serviceLd } from '@/lib/seo'
import { serviceIcon } from '@/lib/serviceIcon'
import { faNumber, toFa } from '@/lib/toFa'
import type { Service } from '@/payload-types'

import { SampleReport } from './SampleReport'
import { WaitlistForm } from './WaitlistForm'

type Props = { params: Promise<{ slug: string }> }

const getService = cache(async (slug: string) => {
  const cms = await getCms()
  const { docs } = await cms.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, overrideAccess: false, depth: 1 })
  return docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug)
  if (!service) return { title: 'دادنامه' }
  const meta = pageMeta({ title: `${service.title} — دادنامه`, description: service.shortDescription, path: `/services/${service.slug}` }, service)
  // A "soon" page is a waitlist for something not on sale yet: kept out of the index and the sitemap.
  return service.status === 'available' ? meta : { ...meta, robots: { index: false, follow: true } }
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug)
  if (!service) notFound()
  return service.status === 'available' ? <AvailableService service={service} /> : <SoonService service={service} />
}

function Breadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="مسیر" className="flex flex-wrap gap-2 text-small text-ink-muted">
      <Link href="/" className="focus-ring rounded-sm text-link">
        خانه
      </Link>
      <span aria-hidden="true">/</span>
      <Link href="/#services" className="focus-ring rounded-sm text-link">
        خدمات
      </Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

async function AvailableService({ service: s }: { service: Service }) {
  const cms = await getCms()
  const pub = { overrideAccess: false, depth: 0, sort: 'order' } as const
  const [packages, faqs] = await Promise.all([
    cms.find({ collection: 'packages', where: { service: { equals: s.id } }, limit: 20, ...pub }),
    cms.find({ collection: 'faqs', where: { service: { equals: s.id } }, limit: 30, ...pub }),
  ])
  const checks = s.checks ?? []

  return (
    <>
      <JsonLd data={[serviceLd(s), ...(faqs.docs.length > 0 ? [faqPageLd(faqs.docs)] : [])]} />
      <DarkBand>
        <div className="flex flex-col gap-6">
          <Breadcrumbs title={s.title} />
          <div className="grid items-center gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-5">
              <Badge tone="accent" icon={serviceIcon(s.icon)} className="self-start">
                دادنامه · {s.title}
              </Badge>
              <h1 className="m-0 text-h1 md:text-display">
                {s.heroTitle} {s.heroTitleAccent && <span className="text-accent">{s.heroTitleAccent}</span>}
              </h1>
              <p className="m-0 max-w-measure text-body-lg text-ink-muted">{s.heroIntro}</p>
              <div className="flex flex-wrap gap-3">
                <CmsButton link={s.heroPrimary} size="lg" icon="forward" />
                <CmsButton link={s.heroSecondary} size="lg" variant="secondary" />
              </div>
              {s.heroNote && <p className="m-0 text-small text-ink-muted">{s.heroNote}</p>}
              {checks.length > 0 && (
                <div className="glass flex flex-col gap-3 rounded-lg p-5">
                  {s.checksHeading && <span className="text-small font-bold text-ink-muted">{s.checksHeading}</span>}
                  <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                    {checks.map((c, i) => (
                      <li key={c.id} className="flex items-center gap-3">
                        <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center rounded-pill bg-primary text-caption font-extrabold text-on-primary">
                          {toFa(i + 1)}
                        </span>
                        <span className="text-body font-semibold">{c.title}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
            <BuildingPins className="mx-auto max-w-measure" />
          </div>
        </div>
      </DarkBand>

      {s.audiencesHeading && !!s.audiences?.length && (
        <Section tone="surface">
          <SectionHeading heading={s.audiencesHeading} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.audiences.map((a) => (
              <div key={a.id} className="lift flex flex-col gap-2 rounded-lg border border-line bg-bg p-5">
                <span className="text-h3">{a.title}</span>
                {a.text && <p className="m-0 text-body text-ink-muted">{a.text}</p>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {packages.docs.length > 0 && (
        <Section id="packages">
          <SectionHeading heading={s.packagesHeading} intro={s.packagesIntro} />
          <div className="grid items-stretch gap-5 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            {packages.docs.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                summary={p.summary}
                price={faNumber(p.priceMillionToman)}
                turnaround={p.turnaround}
                features={(p.features ?? []).map((f) => f.text)}
                featured={p.featured ?? false}
                ctaLabel={s.packagesOrderLabel ?? undefined}
                href={`/order?package=${p.id}`}
              />
            ))}
          </div>
          {s.packagesNotice?.text && (
            <Notice tone="legal" title={s.packagesNotice.title ?? undefined}>
              {s.packagesNotice.text}
            </Notice>
          )}
        </Section>
      )}

      {s.sample?.show && (
        <Section tone="sunken" id="sample">
          <div className="grid items-center gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <SectionHeading heading={s.sample.heading} intro={s.sample.intro} />
              <div className="flex flex-wrap gap-2">
                <Badge tone="success">ریسک پایین</Badge>
                <Badge tone="warning">ریسک متوسط</Badge>
                <Badge tone="danger">ریسک بالا</Badge>
                <Badge tone="neutral">غیرقابل اظهارنظر</Badge>
              </div>
              <div>
                <CmsButton link={s.sample.button} variant="secondary" />
              </div>
            </div>
            <SampleReport />
          </div>
        </Section>
      )}

      {s.stepsHeading && !!s.steps?.length && (
        <Section>
          <SectionHeading heading={s.stepsHeading} />
          <Steps steps={s.steps.map((x) => ({ title: x.title, text: x.text ?? undefined }))} />
          {s.stepsNotice?.text && (
            <Notice tone="info" title={s.stepsNotice.title ?? undefined}>
              {s.stepsNotice.text}
            </Notice>
          )}
        </Section>
      )}

      {faqs.docs.length > 0 && (
        <Section tone="surface">
          <div className="mx-auto flex w-full max-w-measure flex-col gap-5">
            <SectionHeading heading={s.faqHeading} />
            <FaqList items={faqs.docs} />
          </div>
        </Section>
      )}

      {s.cta?.heading && (
        <div className="pt-8 md:pt-9">
          <CtaBand heading={s.cta.heading} intro={s.cta.intro} primary={s.cta.primary} secondary={s.cta.secondary} />
        </div>
      )}
    </>
  )
}

async function SoonService({ service: s }: { service: Service }) {
  const cms = await getCms()
  const others = await cms.find({
    collection: 'services',
    where: { id: { not_equals: s.id } },
    sort: 'order',
    limit: 20,
    overrideAccess: false,
    depth: 0,
  })
  const topics = (s.checks ?? []).map((c) => c.title)

  return (
    <>
      <DarkBand glow="start" className="pb-9">
        <div className="flex flex-col gap-7">
          <Breadcrumbs title={s.title} />
          <div className="grid items-start gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                <Badge tone="accent" icon={serviceIcon(s.icon)}>
                  دادنامه · {s.title}
                </Badge>
                <Badge tone="neutral" icon="clock">
                  به‌زودی
                </Badge>
              </div>
              <h1 className="m-0 text-h1 md:text-display">
                {s.heroTitle} {s.heroTitleAccent && <span className="text-accent">{s.heroTitleAccent}</span>}
              </h1>
              <p className="m-0 max-w-measure text-body-lg text-ink-muted">{s.heroIntro}</p>
              {topics.length > 0 && (
                <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                  {topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-body">
                      <Icon name="check" size={20} className="mt-1 text-accent-ink" />
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {s.slug === 'family' && <FamilyHome className="mt-2 max-w-measure" />}
            </div>
            <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 shadow-sm">
              <WaitlistForm serviceId={s.id} topics={topics} copy={s.waitlist ?? {}} />
            </div>
          </div>
        </div>
      </DarkBand>

      {others.docs.length > 0 && (
        <Section tone="surface">
          <SectionHeading heading={s.otherServicesHeading} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.docs.map((o) => (
              <ServiceCard
                key={o.id}
                icon={serviceIcon(o.icon)}
                title={o.title}
                description={o.shortDescription}
                status={o.status}
                href={`/services/${o.slug}`}
                ctaLabel={o.cardLabel ?? undefined}
              />
            ))}
          </div>
          {s.otherServicesNotice?.text && (
            <Notice tone="info" title={s.otherServicesNotice.title ?? undefined}>
              {s.otherServicesNotice.text}
            </Notice>
          )}
        </Section>
      )}
    </>
  )
}

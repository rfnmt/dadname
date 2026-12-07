import type { Metadata } from 'next'

import { GuideCover, RealEstateCardArt, TehranHero, WhyClarity, WhyLawyer, WhyPrice } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { GlassCard } from '@/components/site/GlassCard'
import { CmsButton, CtaBand, FaqList, Section, SectionHeading } from '@/components/site/Section'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { Notice } from '@/components/ui/Notice'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { Steps } from '@/components/ui/Steps'
import { serviceIcon } from '@/lib/serviceIcon'
import { faNumber, toFa } from '@/lib/toFa'
import { formatFaDate } from '@/lib/date'
import { getCms } from '@/lib/payload'
import type { Service } from '@/payload-types'

export const metadata: Metadata = { title: 'دادنامه — خدمات حقوقی آنلاین' }

const WHY_ART = [WhyLawyer, WhyPrice, WhyClarity]

export default async function HomePage() {
  const cms = await getCms()
  const pub = { overrideAccess: false, depth: 1 } as const
  const [home, services, faqs, guides] = await Promise.all([
    cms.findGlobal({ slug: 'homePage', ...pub }),
    cms.find({ collection: 'services', sort: 'order', limit: 20, ...pub }),
    cms.find({ collection: 'faqs', where: { service: { exists: false } }, sort: 'order', limit: 20, ...pub }),
    cms.find({ collection: 'guides', where: { _status: { equals: 'published' } }, sort: '-reviewedAt', limit: 3, ...pub }),
  ])
  const focusService = typeof home.focus?.service === 'object' ? home.focus.service : null
  const focusPackages = focusService
    ? (await cms.find({ collection: 'packages', where: { service: { equals: focusService.id } }, sort: 'order', ...pub })).docs
    : []
  const { hero } = home

  return (
    <>
      {/* Hero */}
      <DarkBand className="md:pt-9">
        <div className="grid items-center gap-7 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            {hero.badge && (
              <Badge tone="accent" icon="scale" className="self-start whitespace-normal">
                {hero.badge}
              </Badge>
            )}
            <h1 className="m-0 text-h1 md:text-display">
              {hero.title} {hero.titleAccent && <span className="text-accent">{hero.titleAccent}</span>} {hero.titleEnd}
            </h1>
            <p className="m-0 max-w-measure text-body-lg text-ink-muted">{hero.intro}</p>
            <div className="flex flex-wrap gap-3">
              <CmsButton link={hero.primary} size="lg" icon="forward" />
              <CmsButton link={hero.secondary} size="lg" variant="secondary" />
            </div>
            {!!hero.trustPoints?.length && (
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {hero.trustPoints.map((t) => (
                  <li key={t.id} className="inline-flex items-center gap-2 rounded-pill border border-line px-3 py-2 text-small text-ink-muted">
                    <Icon name="check" size={16} className="text-accent" />
                    {t.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-measure">
            <TehranHero />
            {/* Status cards that float over the illustration: part of the artwork, not CMS copy. */}
            <GlassCard float="alt" className="absolute top-1/5 start-0 max-sm:hidden">
              <span className="text-caption text-ink-muted">اصالت سند مالکیت</span>
              <Badge tone="success" className="self-start">
                تأیید شد
              </Badge>
            </GlassCard>
            <GlassCard float="slow" className="absolute top-1/2 end-0 max-sm:hidden">
              <span className="text-caption text-ink-muted">رهن ثبت‌شده بر ملک</span>
              <Badge tone="warning" className="self-start">
                ریسک متوسط
              </Badge>
            </GlassCard>
            <GlassCard float="alt" className="absolute bottom-4 start-4 flex-row items-center">
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-accent-soft text-accent-ink">
                <Icon name="clock" size={20} />
              </span>
              <span className="flex flex-col">
                <span className="text-body font-bold">نتیجه ظرف ۷۲ ساعت</span>
                <span className="text-caption text-ink-muted">با امضای وکیل</span>
              </span>
            </GlassCard>
          </div>
        </div>
      </DarkBand>

      {/* Services hub */}
      <Section id="services">
        <SectionHeading
          eyebrow={home.services?.eyebrow}
          heading={home.services?.heading}
          intro={home.services?.intro}
          aside={
            home.services?.waitlistLink?.label && home.services.waitlistLink.href ? (
              <a href={home.services.waitlistLink.href} className="focus-ring rounded-sm text-body font-semibold text-link">
                {home.services.waitlistLink.label}
              </a>
            ) : null
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.docs.map((s) =>
            s.status === 'available' ? <FeaturedService key={s.id} service={s} /> : (
              <ServiceCard key={s.id} status="soon" icon={serviceIcon(s.icon)} title={s.title} description={s.shortDescription} />
            ),
          )}
        </div>
      </Section>

      {/* Why */}
      {!!home.why?.items?.length && (
        <Section tone="surface">
          <SectionHeading eyebrow={home.why.eyebrow} heading={home.why.heading} intro={home.why.intro} />
          <div className="grid gap-5 md:grid-cols-3">
            {home.why.items.map((item, i) => {
              const Art = WHY_ART[i % WHY_ART.length]
              return (
                <div key={item.id} className="lift flex flex-col overflow-hidden rounded-xl border border-line bg-bg">
                  <Art />
                  <div className="flex flex-col gap-2 p-5">
                    <h3 className="m-0 text-h3">{item.title}</h3>
                    {item.text && <p className="m-0 text-body text-ink-muted">{item.text}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </Section>
      )}

      {/* How it works */}
      {!!home.how?.steps?.length && (
        <Section tone="sunken" className="dot-grid">
          <SectionHeading eyebrow={home.how.eyebrow} heading={home.how.heading} intro={home.how.intro} />
          <div className="rounded-xl border border-line bg-surface p-5 shadow-sm md:p-6">
            <Steps steps={home.how.steps.map((s) => ({ title: s.title, text: s.text ?? undefined }))} />
          </div>
        </Section>
      )}

      {/* Focus service with its packages */}
      {home.focus?.heading && (
        <div className="px-4 py-8 md:px-6 md:py-9">
          <DarkBand variant="inset" glow="start" className="grid items-center gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              {home.focus.eyebrow && (
                <Badge tone="accent" icon="home" className="self-start">
                  {home.focus.eyebrow}
                </Badge>
              )}
              <h2 className="m-0 text-h1">
                {home.focus.heading} {home.focus.headingAccent && <span className="text-accent">{home.focus.headingAccent}</span>}
              </h2>
              {home.focus.intro && <p className="m-0 text-body-lg text-ink-muted">{home.focus.intro}</p>}
              <div className="flex flex-wrap gap-3">
                <CmsButton link={home.focus.primary} icon="forward" />
                <CmsButton link={home.focus.secondary} variant="secondary" />
              </div>
            </div>
            {focusService && focusPackages.length > 0 && (
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {focusPackages.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/services/${focusService.slug}#packages`}
                      className={
                        p.featured
                          ? 'lift focus-ring flex items-center justify-between gap-4 rounded-lg bg-primary bg-linear-135 from-accent-ink to-primary px-5 py-4 text-on-primary no-underline shadow-md'
                          : 'glass lift focus-ring flex items-center justify-between gap-4 rounded-lg px-5 py-4 text-ink no-underline'
                      }
                    >
                      <span className="flex flex-col">
                        <span className="text-body-lg font-bold">
                          {p.name}
                          {p.featured && ' · پیشنهاد ما'}
                        </span>
                        <span className={p.featured ? 'text-small' : 'text-small text-ink-muted'}>{toFa(p.turnaround)}</span>
                      </span>
                      <span className="font-extrabold whitespace-nowrap">از {faNumber(p.priceMillionToman)} میلیون</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </DarkBand>
        </div>
      )}

      {/* Latest guides */}
      {guides.docs.length > 0 && (
        <Section tone="surface">
          <SectionHeading
            eyebrow={home.guides?.eyebrow}
            heading={home.guides?.heading}
            intro={home.guides?.intro}
            aside={
              home.guides?.allLink?.label && home.guides.allLink.href ? (
                <a href={home.guides.allLink.href} className="focus-ring rounded-sm text-body font-semibold text-link">
                  {home.guides.allLink.label}
                </a>
              ) : null
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {guides.docs.map((g) => {
              const service = typeof g.service === 'object' ? g.service : null
              const meta = [g.reviewedAt && `بازبینی وکیل: ${formatFaDate(g.reviewedAt)}`, g.readingMinutes && `${toFa(g.readingMinutes)} دقیقه مطالعه`]
              return (
                <a key={g.id} href={`/guides/${g.slug}`} className="lift focus-ring flex flex-col overflow-hidden rounded-xl border border-line bg-bg text-ink no-underline">
                  <GuideCover style={g.coverStyle} />
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    {service && (
                      <Badge tone={service.icon === 'home' ? 'accent' : 'neutral'} icon={serviceIcon(service.icon)} className="self-start">
                        {service.title}
                      </Badge>
                    )}
                    <span className="text-h3">{g.title}</span>
                    <span className="text-body text-ink-muted">{g.excerpt}</span>
                    <span className="mt-auto text-caption text-ink-muted">{meta.filter(Boolean).join(' · ')}</span>
                  </div>
                </a>
              )
            })}
          </div>
        </Section>
      )}

      {/* FAQ */}
      {faqs.docs.length > 0 && (
        <Section id="faq">
          <div className="grid items-start gap-7 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <SectionHeading eyebrow={home.faq?.eyebrow} heading={home.faq?.heading} intro={home.faq?.intro} />
              {home.faq?.noticeText && (
                <Notice tone="legal" title={home.faq.noticeTitle ?? undefined}>
                  {home.faq.noticeText}
                </Notice>
              )}
            </div>
            <FaqList boxed items={faqs.docs} />
          </div>
        </Section>
      )}

      {/* Closing call to action */}
      {home.cta?.heading && <CtaBand heading={home.cta.heading} intro={home.cta.intro} primary={home.cta.primary} secondary={home.cta.secondary} />}
    </>
  )
}

function FeaturedService({ service }: { service: Service }) {
  return (
    <a
      href={`/services/${service.slug}`}
      className="lift focus-ring grid overflow-hidden rounded-xl border border-line bg-surface text-ink no-underline sm:col-span-2 sm:grid-cols-2"
    >
      <div className="flex flex-col gap-3 p-6">
        <Badge tone="success" icon="check" className="self-start">
          فعال
        </Badge>
        <span className="text-h2">{service.title}</span>
        <span className="text-body text-ink-muted">{service.shortDescription}</span>
        {service.cardLabel && (
          <span className="mt-auto inline-flex items-center gap-2 text-body font-bold">
            {service.cardLabel}
            <Icon name="forward" size={18} />
          </span>
        )}
      </div>
      <div className="relative min-h-control-height bg-linear-160 from-accent-soft to-accent max-sm:aspect-video sm:min-h-full">
        <RealEstateCardArt />
      </div>
    </a>
  )
}

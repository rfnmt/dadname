import { LinkJSXConverter, RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { draftMode, headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { GuideCover } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { GuideCard } from '@/components/site/GuideCard'
import { JsonLd } from '@/components/site/JsonLd'
import { CmsButton, Section, SectionHeading } from '@/components/site/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Notice } from '@/components/ui/Notice'
import { formatFaDate } from '@/lib/date'
import { ctaIndex, findGuide, guideToc } from '@/lib/guides'
import { getCms } from '@/lib/payload'
import { articleLd, breadcrumbLd, pageMeta } from '@/lib/seo'
import { serviceIcon } from '@/lib/serviceIcon'
import { toFa } from '@/lib/toFa'

type Props = { params: Promise<{ slug: string }> }

// Next passes non-ASCII (Persian) slugs still percent-encoded; a malformed one just 404s.
const decodeSlug = (raw: string) => {
  try {
    return decodeURIComponent(raw)
  } catch {
    return ''
  }
}

// The draft-mode cookie alone is not enough: the visitor must also be logged in to the admin.
const loadGuide = cache(async (slug: string) => {
  const cms = await getCms()
  const previewUser = (await draftMode()).isEnabled ? (await cms.auth({ headers: await headers() })).user : null
  return { guide: await findGuide(cms, slug, previewUser), preview: Boolean(previewUser) }
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide } = await loadGuide(decodeSlug((await params).slug))
  if (!guide) return { title: 'دادنامه' }
  return pageMeta(
    { title: `${guide.title} — راهنماهای دادنامه`, description: guide.excerpt, path: `/guides/${guide.slug}`, type: 'article' },
    guide,
  )
}

type Body = Parameters<typeof RichText>[0]['data']

export default async function GuidePage({ params }: Props) {
  const { guide: g, preview } = await loadGuide(decodeSlug((await params).slug))
  if (!g) notFound()

  const service = typeof g.service === 'object' ? g.service : null
  const reviewer = typeof g.reviewer === 'object' ? g.reviewer : null
  const cms = await getCms()
  const related = service
    ? await cms.find({
        collection: 'guides',
        where: { and: [{ service: { equals: service.id } }, { id: { not_equals: g.id } }, { _status: { equals: 'published' } }] },
        sort: '-reviewedAt',
        limit: 3,
        overrideAccess: false,
        depth: 1,
      })
    : null

  const children = (g.body?.root?.children ?? []) as Parameters<typeof guideToc>[0]
  const toc = guideToc(children)
  const ids = new Map(toc.map((t) => [t.node, t.id]))
  const split = ctaIndex(children)
  const part = (nodes: typeof children) => ({ ...g.body, root: { ...g.body.root, children: nodes } }) as Body

  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    ...LinkJSXConverter({ internalDocToHref }),
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag
      return <Tag id={ids.get(node as never)}>{nodesToJSX({ nodes: node.children })}</Tag>
    },
    // The default table converter sets inline grey borders; the design-token styles live in globals.css (.prose).
    table: ({ node, nodesToJSX }) => (
      <div className="table-wrap" role="region" aria-label="جدول" tabIndex={0}>
        <table>
          <tbody>{nodesToJSX({ nodes: node.children })}</tbody>
        </table>
      </div>
    ),
    tablecell: ({ node, nodesToJSX }) => {
      const Tag = node.headerState ? 'th' : 'td'
      return (
        <Tag colSpan={node.colSpan && node.colSpan > 1 ? node.colSpan : undefined} rowSpan={node.rowSpan && node.rowSpan > 1 ? node.rowSpan : undefined}>
          {nodesToJSX({ nodes: node.children })}
        </Tag>
      )
    },
  })

  return (
    <>
      <JsonLd
        data={[
          articleLd(g),
          breadcrumbLd([
            { name: 'خانه', path: '/' },
            { name: 'راهنماها', path: '/guides' },
            ...(service ? [{ name: service.title, path: `/services/${service.slug}` }] : []),
            { name: g.title, path: `/guides/${g.slug}` },
          ]),
        ]}
      />
      {preview && (
        <div role="status" className="flex flex-wrap items-center justify-center gap-3 bg-warning-soft px-4 py-2 text-small text-ink">
          <span>
            پیش‌نمایش {g._status === 'published' ? 'آخرین نسخه' : 'پیش‌نویس'}: این صفحه فقط برای اعضای پنل مدیریت نمایش داده می‌شود.
          </span>
          <a href={`/next/exit-preview?slug=${encodeURIComponent(g.slug)}`} className="focus-ring rounded-sm font-semibold text-link">
            خروج از پیش‌نمایش
          </a>
        </div>
      )}

      <DarkBand>
        <div className="grid items-center gap-7 md:grid-cols-3">
          <div className="flex flex-col gap-4 md:col-span-2">
            <nav aria-label="مسیر" className="flex flex-wrap gap-2 text-small text-ink-muted">
              <Link href="/" className="focus-ring rounded-sm text-link">
                خانه
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/guides" className="focus-ring rounded-sm text-link">
                راهنماها
              </Link>
              {service && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/services/${service.slug}`} className="focus-ring rounded-sm text-link">
                    {service.title}
                  </Link>
                </>
              )}
            </nav>
            {service && (
              <Badge tone="accent" icon={serviceIcon(service.icon)} className="self-start">
                راهنمای {service.title}
              </Badge>
            )}
            <h1 className="m-0 text-h1">{g.title}</h1>
            <p className="m-0 max-w-measure text-body-lg text-ink-muted">{g.excerpt}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-small text-ink-muted">
              {reviewer && (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-pill bg-accent-soft font-extrabold text-accent-ink">
                    {reviewer.name.replace(/^[^\p{L}]+/u, '').charAt(0)}
                  </span>
                  <span>
                    <strong className="text-ink">بازبینی حقوقی:</strong> {reviewer.name}، {reviewer.title}
                  </span>
                </span>
              )}
              {g.reviewedAt && <span>آخرین بازبینی: {formatFaDate(g.reviewedAt)}</span>}
              {g.readingMinutes && <span>{toFa(g.readingMinutes)} دقیقه مطالعه</span>}
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-xl shadow-md">
            <GuideCover style={g.coverStyle} image={g.coverImage} className="block w-full" />
          </div>
        </div>
      </DarkBand>

      <Section>
        <div className="grid items-start gap-7 md:grid-cols-4">
          {toc.length > 0 && (
            <nav
              aria-label="فهرست مطالب"
              className="guide-toc flex flex-col gap-1 rounded-lg border border-line bg-surface p-4"
            >
              <span className="px-3 pb-2 text-caption font-bold text-ink-muted">در این راهنما</span>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="focus-ring rounded-md px-3 py-2 text-small text-ink no-underline hover:bg-surface-sunken">
                  {t.text}
                </a>
              ))}
            </nav>
          )}

          <article className={`prose min-w-0 max-w-measure ${toc.length > 0 ? 'md:col-span-3' : 'md:col-span-4'}`}>
            <RichText data={part(children.slice(0, split))} converters={converters} disableContainer />
            <div className="my-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface p-5">
              <div className="flex max-w-md flex-col gap-1">
                <span className="text-body-lg font-bold">هنوز مطمئن نیستید؟</span>
                <span className="text-body text-ink-muted">در ۲ دقیقه ببینید درباره این ملک چه چیزهای دیگری هنوز روشن نیست.</span>
              </div>
              <Button href="/checklist" variant="secondary" icon="forward">
                چک‌لیست رایگان
              </Button>
            </div>
            <RichText data={part(children.slice(split))} converters={converters} disableContainer />
            <Notice tone="legal" title="این راهنما جای مشاوره نمی‌گیرد" className="mt-7">
              این متن برای آگاهی عمومی است و با تغییر قوانین به‌روز می‌شود. برای تصمیم درباره یک مورد مشخص، مدارک همان مورد باید بررسی شود.
            </Notice>
          </article>
        </div>
      </Section>

      {!!related?.docs.length && (
        <Section tone="surface">
          <SectionHeading heading="راهنماهای مرتبط" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.docs.map((r) => (
              <GuideCard key={r.id} guide={r} />
            ))}
          </div>
        </Section>
      )}

      {service?.cta?.heading && (
        <Section tone="sunken">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <h2 className="m-0 text-h2">{service.cta.heading}</h2>
              {service.cta.intro && <p className="m-0 text-body-lg text-ink-muted">{service.cta.intro}</p>}
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <CmsButton link={service.cta.primary} size="lg" icon="forward" />
              <CmsButton link={service.cta.secondary} size="lg" variant="secondary" />
            </div>
          </div>
        </Section>
      )}
    </>
  )
}

/** Internal links in the editor point at a guide or a service. */
function internalDocToHref({ linkNode }: { linkNode: { fields: { doc?: { relationTo?: string; value?: unknown } | null } } }) {
  const { relationTo, value } = linkNode.fields.doc ?? {}
  const slug = typeof value === 'object' && value && 'slug' in value ? String(value.slug) : ''
  if (!slug) return '#'
  return relationTo === 'services' ? `/services/${slug}` : relationTo === 'guides' ? `/guides/${slug}` : '#'
}

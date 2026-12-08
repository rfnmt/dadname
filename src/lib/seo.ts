import type { Metadata } from 'next'

import type { Faq, Guide, Media, Service } from '@/payload-types'

// NEXT_PUBLIC_ is inlined at build time, so the production image needs no variable for dadname.com.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dadname.com').replace(/\/$/, '')
export const SITE_NAME = 'دادنامه'
/** The brand social image, drawn by src/app/opengraph-image.tsx. */
export const DEFAULT_IMAGE = '/opengraph-image'

/** Absolute URL on this site; Persian slugs come out percent-encoded. */
export const absolute = (path: string) => new URL(path, SITE_URL).href

type Seo = { meta?: { title?: string | null; description?: string | null; image?: number | Media | null } | null }

/** Title, description, canonical, Open Graph and Twitter tags. The editor's SEO fields win over the fallbacks. */
export function pageMeta(
  { title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' },
  seo?: Seo | null,
): Metadata {
  const t = seo?.meta?.title || title
  const d = seo?.meta?.description || description
  const image = typeof seo?.meta?.image === 'object' && seo.meta.image?.url ? seo.meta.image.url : DEFAULT_IMAGE
  return {
    title: t,
    description: d,
    alternates: { canonical: path },
    openGraph: { title: t, description: d, url: path, siteName: SITE_NAME, locale: 'fa_IR', type, images: [image] },
    twitter: { card: 'summary_large_image', title: t, description: d, images: [image] },
  }
}

// JSON-LD builders. They only state what the CMS says: no ratings, prices or lawyer credentials.

const ORG_ID = `${SITE_URL}/#organization`

export function organizationLd(settings: { supportEmail?: string | null; telegramHandle?: string | null }) {
  const telegram = settings.telegramHandle?.replace(/^@/, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: 'Dadname',
    url: absolute('/'),
    logo: absolute(DEFAULT_IMAGE),
    ...(settings.supportEmail && { email: settings.supportEmail }),
    ...(telegram && { sameAs: [`https://t.me/${telegram}`] }),
  }
}

export function legalServiceLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: SITE_NAME,
    url: absolute('/'),
    description,
    image: absolute(DEFAULT_IMAGE),
    parentOrganization: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'ایران' },
  }
}

export function serviceLd(s: Pick<Service, 'title' | 'slug' | 'shortDescription'>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    serviceType: s.title,
    description: s.shortDescription,
    url: absolute(`/services/${s.slug}`),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'ایران' },
  }
}

export function articleLd(g: Pick<Guide, 'title' | 'slug' | 'excerpt' | 'createdAt' | 'updatedAt' | 'reviewedAt' | 'reviewer' | 'meta'>) {
  const url = absolute(`/guides/${g.slug}`)
  const image = typeof g.meta?.image === 'object' && g.meta.image?.url ? g.meta.image.url : DEFAULT_IMAGE
  const reviewer = typeof g.reviewer === 'object' && g.reviewer ? g.reviewer.name : null
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.excerpt,
    image: [absolute(image)],
    // A guide goes live only after the lawyer's review, so that date is the closest to publication.
    datePublished: g.reviewedAt ?? g.createdAt,
    dateModified: g.updatedAt,
    author: { '@id': ORG_ID, '@type': 'Organization', name: SITE_NAME, url: absolute('/') },
    publisher: { '@id': ORG_ID, '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: absolute(DEFAULT_IMAGE) } },
    // reviewedBy and lastReviewed belong to the page in schema.org, not the Article.
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
      ...(reviewer && { reviewedBy: { '@type': 'Person', name: reviewer } }),
      ...(g.reviewedAt && { lastReviewed: g.reviewedAt }),
    },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absolute(item.path) })),
  }
}

export function faqPageLd(faqs: Pick<Faq, 'question' | 'answer'>[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
}

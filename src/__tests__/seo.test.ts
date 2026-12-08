// @vitest-environment node
import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { clearRedirectCache, findRedirect, normalizePath } from '@/lib/redirects'
import { absolute, articleLd, breadcrumbLd, faqPageLd, legalServiceLd, organizationLd, pageMeta, serviceLd } from '@/lib/seo'
import { proxy } from '@/proxy'

describe('pageMeta', () => {
  it('uses the editor SEO fields over the fallbacks, with canonical, og and twitter', () => {
    const m = pageMeta({ title: 'T', description: 'D', path: '/services/x' }, { meta: { title: 'SEO T', description: null } })
    expect(m.title).toBe('SEO T')
    expect(m.description).toBe('D')
    expect(m.alternates?.canonical).toBe('/services/x')
    expect(m.openGraph).toMatchObject({ title: 'SEO T', url: '/services/x', locale: 'fa_IR', images: ['/opengraph-image'] })
    expect(m.twitter).toMatchObject({ card: 'summary_large_image', title: 'SEO T' })
  })
})

describe('JSON-LD builders', () => {
  it('organization and legal service', () => {
    const org = organizationLd({ supportEmail: 'a@b.c', telegramHandle: '@dadname' })
    expect(org).toMatchObject({ '@type': 'Organization', email: 'a@b.c', sameAs: ['https://t.me/dadname'] })
    expect(organizationLd({})).not.toHaveProperty('email')
    expect(legalServiceLd('x')).toMatchObject({ '@type': 'LegalService', parentOrganization: { '@id': org['@id'] } })
  })

  it('service carries no price or offer', () => {
    const ld = serviceLd({ title: 'بررسی ملک', slug: 'real-estate', shortDescription: 'd' })
    expect(ld).toMatchObject({ '@type': 'Service', url: absolute('/services/real-estate') })
    expect(JSON.stringify(ld)).not.toMatch(/offers|price|aggregateRating/)
  })

  it('article has dates and the reviewer by name only', () => {
    const ld = articleLd({
      title: 'ت',
      slug: 'راهنما',
      excerpt: 'e',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-02-01T00:00:00.000Z',
      reviewedAt: '2026-01-15T00:00:00.000Z',
      reviewer: { id: 1, name: 'وکیل', title: 'وکیل پایه‌یک', updatedAt: '', createdAt: '' },
    })
    expect(ld).toMatchObject({ '@type': 'Article', datePublished: '2026-01-15T00:00:00.000Z', dateModified: '2026-02-01T00:00:00.000Z' })
    expect(ld.mainEntityOfPage).toEqual({
      '@type': 'WebPage',
      '@id': absolute(`/guides/${encodeURIComponent('راهنما')}`),
      reviewedBy: { '@type': 'Person', name: 'وکیل' },
      lastReviewed: '2026-01-15T00:00:00.000Z',
    })
    expect(JSON.stringify(ld)).not.toMatch(/پایه‌یک/)
  })

  it('breadcrumbs and FAQ', () => {
    expect(breadcrumbLd([{ name: 'خانه', path: '/' }, { name: 'ر', path: '/guides' }]).itemListElement[1]).toEqual({
      '@type': 'ListItem',
      position: 2,
      name: 'ر',
      item: absolute('/guides'),
    })
    expect(faqPageLd([{ question: 'q', answer: 'a' }]).mainEntity[0]).toEqual({
      '@type': 'Question',
      name: 'q',
      acceptedAnswer: { '@type': 'Answer', text: 'a' },
    })
  })
})

describe('redirects', () => {
  const rule = (from: string, url: string) => ({ from, to: { type: 'custom' as const, url } })

  afterEach(() => {
    vi.unstubAllGlobals()
    clearRedirectCache()
  })

  it('matches encoded, trailing-slash and full-URL forms', () => {
    expect(normalizePath(`/${encodeURIComponent('قدیمی')}/`)).toBe('/قدیمی')
    expect(normalizePath('https://dadname.com/old')).toBe('/old')
    expect(findRedirect('/old/', [rule('https://dadname.com/old', '/new')])).toBe('/new')
    expect(findRedirect('/old', [rule('/old', '/old/')])).toBeNull() // no loop
    expect(findRedirect('/other', [rule('/old', '/new')])).toBeNull()
    for (const bad of ['javascript:alert(1)', '//evil.example', 'mailto:x@y.z']) expect(findRedirect('/old', [rule('/old', bad)])).toBeNull()
    expect(findRedirect('/old', [rule('/old', 'https://t.me/dadname')])).toBe('https://t.me/dadname')
  })

  it('answers a matching request with a 301 and lets others through', async () => {
    const fetch = vi.fn(async () => Response.json({ docs: [rule('/old-guide', '/guides/new')] }))
    vi.stubGlobal('fetch', fetch)
    const hit = await proxy(new NextRequest('http://localhost:3000/old-guide'))
    expect(hit.status).toBe(301)
    expect(hit.headers.get('location')).toBe('http://localhost:3000/guides/new')
    const miss = await proxy(new NextRequest('http://localhost:3000/guides'))
    expect(miss.headers.get('location')).toBeNull()
    expect(fetch).toHaveBeenCalledTimes(1) // cached
  })

  it('lets the request through when the redirect list cannot be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 500 })))
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await proxy(new NextRequest('http://localhost:3000/old-guide'))).headers.get('location')).toBeNull()
  })
})

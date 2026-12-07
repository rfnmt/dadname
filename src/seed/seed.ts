import fs from 'node:fs/promises'
import path from 'node:path'

import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import type { CollectionSlug, GlobalSlug, Payload, Where } from 'payload'

import { guideEditor } from '../collections/Guides'
import * as data from './data'

type Upsertable = Exclude<CollectionSlug, 'users' | 'payload-kv' | 'payload-locked-documents' | 'payload-preferences' | 'payload-migrations'>

// Create only when nothing matches the slug: a re-run never duplicates or overwrites editors' work.
async function ensure(payload: Payload, collection: Upsertable, where: Where, doc: Record<string, unknown>, draft = false) {
  const { docs } = await payload.find({ collection, where, limit: 1, depth: 0, draft })
  return docs[0] ?? payload.create({ collection, data: doc as never, depth: 0, draft })
}

async function ensureGlobal(payload: Payload, slug: GlobalSlug, doc: Record<string, unknown>) {
  const current = await payload.findGlobal({ slug, depth: 0 })
  if (!current.updatedAt) await payload.updateGlobal({ slug, data: doc as never })
}

// Top-level `key: value` lines only; nested lists (secondaryKeywords, faqs) are skipped.
export function parseFrontmatter(source: string) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error('missing frontmatter')
  const meta: Record<string, string | number | null> = {}
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([A-Za-z]+):\s*(.+)$/)
    if (!kv) continue
    const raw = kv[2].trim()
    meta[kv[1]] = raw === 'null' ? null : /^\d+$/.test(raw) ? Number(raw) : raw.replace(/^"(.*)"$/, '$1')
  }
  return { meta, body: match[2].trim() }
}

export async function seed(payload: Payload, guidesDir = path.resolve(process.cwd(), 'content/guides')) {
  // Names, questions and prices can be edited in the CMS, so these collections are only seeded while empty.
  const isEmpty = async (collection: Upsertable, where?: Where) => (await payload.count({ collection, where })).totalDocs === 0

  const lawyer = (await isEmpty('lawyers')) ? await payload.create({ collection: 'lawyers', data: data.lawyer, depth: 0 }) : undefined

  const serviceIds: Record<string, number> = {}
  for (const service of data.services) {
    const doc = await ensure(payload, 'services', { slug: { equals: service.slug } }, service)
    serviceIds[service.slug] = doc.id as number
  }
  const realEstate = serviceIds['real-estate']

  if (await isEmpty('packages', { service: { equals: realEstate } })) {
    for (const [order, pkg] of data.realEstatePackages.entries()) {
      await payload.create({
        collection: 'packages',
        depth: 0,
        data: { ...pkg, featured: Boolean(pkg.featured), service: realEstate, order, features: pkg.features.map((text) => ({ text })) },
      })
    }
  }

  const faqs = [
    ...data.generalFaqs.map(([question, answer], order) => ({ question, answer, order, service: null })),
    ...data.realEstateFaqs.map(([question, answer], order) => ({ question, answer, order, service: realEstate })),
  ]
  if (await isEmpty('faqs')) for (const faq of faqs) await payload.create({ collection: 'faqs', data: faq, depth: 0 })

  const editorConfig = await editorConfigFactory.fromEditor({ config: payload.config, editor: guideEditor })
  const files = (await fs.readdir(guidesDir)).filter((f) => /^\d+-.*\.md$/.test(f)).sort()
  for (const file of files) {
    const { meta, body } = parseFrontmatter(await fs.readFile(path.join(guidesDir, file), 'utf8'))
    const service = serviceIds[String(meta.service)]
    if (!service) throw new Error(`${file}: unknown service "${meta.service}"`)
    await ensure(
      payload,
      'guides',
      { slug: { equals: meta.slug } },
      {
        title: meta.title,
        slug: meta.slug,
        service,
        excerpt: meta.excerpt,
        body: convertMarkdownToLexical({ editorConfig, markdown: body }),
        reviewer: lawyer?.id,
        readingMinutes: meta.readingMinutes,
        coverStyle: meta.coverStyle,
        meta: { title: meta.metaTitle, description: meta.metaDescription },
        // Never approve or publish from the seed: a lawyer reviews each guide (content/guides/REVIEW.md).
        reviewStatus: 'draft',
        _status: 'draft',
      },
      true,
    )
  }

  await ensureGlobal(payload, 'homePage', { ...data.homePage, focus: { ...data.homePage.focus, service: realEstate } })
  await ensureGlobal(payload, 'navigation', data.navigation)
  await ensureGlobal(payload, 'footer', data.footer)
  await ensureGlobal(payload, 'siteSettings', data.siteSettings)

  const pkg = async (name: string) =>
    (await payload.find({ collection: 'packages', where: { service: { equals: realEstate }, name: { equals: name } }, limit: 1, depth: 0 })).docs[0]?.id
  const [quickPackage, fullPackage] = await Promise.all([pkg('بررسی سریع'), pkg('گزارش کامل')])
  await ensureGlobal(payload, 'checklist', { ...data.checklist, result: { ...data.checklist.result, quickPackage, fullPackage } })

  return { services: data.services.length, packages: data.realEstatePackages.length, faqs: faqs.length, guides: files.length }
}

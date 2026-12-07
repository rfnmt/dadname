import type { BasePayload, TypedUser, Where } from 'payload'

type LexicalNode = { type: string; tag?: string; text?: string; children?: LexicalNode[] }
export type TocEntry = { id: string; text: string; node: LexicalNode }

const textOf = (node: LexicalNode): string => node.text ?? (node.children ?? []).map(textOf).join('')

/** Readable Persian anchor: words joined by "-", punctuation dropped. */
const anchor = (text: string) =>
  text
    .trim()
    .replace(/[\s‌]+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '') || 'section'

/** The article's H2s in order, each with a unique anchor id. */
export function guideToc(children: LexicalNode[]): TocEntry[] {
  const seen = new Map<string, number>()
  return children
    .filter((n) => n.type === 'heading' && n.tag === 'h2')
    .map((node) => {
      const text = textOf(node).trim()
      const base = anchor(text)
      const n = (seen.get(base) ?? 0) + 1
      seen.set(base, n)
      return { id: n === 1 ? base : `${base}-${n}`, text, node }
    })
}

/** Where the checklist box goes: at the end of the second H2's section (before the third H2), else after the last node. */
export function ctaIndex(children: LexicalNode[]): number {
  let h2s = 0
  const i = children.findIndex((n) => n.type === 'heading' && n.tag === 'h2' && ++h2s === 3)
  return i === -1 ? children.length : i
}

/**
 * One guide by slug. Only a logged-in staff member in draft mode (`previewUser`) gets the latest draft;
 * everyone else gets the published version or nothing, whatever cookies they send.
 */
export async function findGuide(cms: BasePayload, slug: string, previewUser?: TypedUser | null) {
  const where: Where = previewUser
    ? { slug: { equals: slug } }
    : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }
  const { docs } = await cms.find({
    collection: 'guides',
    where,
    draft: Boolean(previewUser),
    user: previewUser ?? undefined,
    overrideAccess: false,
    depth: 1,
    limit: 1,
  })
  return docs[0] ?? null
}

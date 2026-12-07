// @vitest-environment node
import { describe, expect, it } from 'vitest'

import { formatFaDate } from '../lib/date'
import { ctaIndex, guideToc } from '../lib/guides'

const text = (t: string) => ({ type: 'text', text: t })
const h = (tag: string, ...parts: string[]) => ({ type: 'heading', tag, children: parts.map(text) })
const p = (t = 'متن') => ({ type: 'paragraph', children: [text(t)] })

describe('guideToc', () => {
  it('lists H2s only, in order, with readable unique ids', () => {
    const toc = guideToc([h('h2', 'رهن ', 'چیست؟'), p(), h('h3', 'زیرعنوان'), h('h2', '۲. نیم‌فاصله و ویرگول،'), h('h2', 'رهن چیست؟')])
    expect(toc.map(({ id, text }) => ({ id, text }))).toEqual([
      { id: 'رهن-چیست', text: 'رهن چیست؟' },
      { id: '۲-نیم-فاصله-و-ویرگول', text: '۲. نیم‌فاصله و ویرگول،' },
      { id: 'رهن-چیست-2', text: 'رهن چیست؟' },
    ])
  })

  it('reads text inside nested nodes (bold, links)', () => {
    const node = { type: 'heading', tag: 'h2', children: [{ type: 'link', children: [text('پیوند')] }, text(' و متن')] }
    expect(guideToc([node])[0].text).toBe('پیوند و متن')
  })

  it('falls back to a fixed id when a heading has no letters', () => {
    expect(guideToc([h('h2', '؟!')])[0].id).toBe('section')
  })
})

describe('ctaIndex', () => {
  it('puts the box before the third H2, at the end of the second section', () => {
    expect(ctaIndex([h('h2', 'a'), p(), h('h2', 'b'), p(), p(), h('h2', 'c'), p()])).toBe(5)
  })

  it('puts the box at the end with exactly two H2s', () => {
    expect(ctaIndex([h('h2', 'a'), p(), h('h2', 'b'), p()])).toBe(4)
  })

  it('puts the box at the end with fewer than two H2s, or none', () => {
    expect(ctaIndex([p(), h('h2', 'a'), p()])).toBe(3)
    expect(ctaIndex([p(), p()])).toBe(2)
    expect(ctaIndex([])).toBe(0)
  })

  it('ignores H3s when counting', () => {
    expect(ctaIndex([h('h2', 'a'), h('h3', 'x'), h('h3', 'y'), h('h2', 'b'), h('h3', 'z'), h('h2', 'c')])).toBe(5)
  })
})

describe('formatFaDate', () => {
  it('formats a Jalali date with Persian digits', () => {
    expect(formatFaDate('2026-12-05T12:00:00.000Z')).toBe('۱۴ آذر ۱۴۰۵')
    expect(formatFaDate('2026-03-21T12:00:00.000Z')).toBe('۱ فروردین ۱۴۰۵')
  })
})

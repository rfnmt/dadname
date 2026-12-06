import { expect, it } from 'vitest'

import { toFa } from '@/lib/toFa'

it('converts Latin digits to Persian and leaves the rest', () => {
  expect(toFa(1234567890)).toBe('۱۲۳۴۵۶۷۸۹۰')
  expect(toFa('7.5 میلیون')).toBe('۷.۵ میلیون')
  expect(toFa('')).toBe('')
})

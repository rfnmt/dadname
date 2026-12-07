import { expect, it } from 'vitest'

import { isRateLimited } from '@/lib/rateLimit'

it('allows max calls per window per key, then blocks until the window passes', () => {
  const t = 1_000_000
  for (let i = 0; i < 3; i++) expect(isRateLimited('a', 3, 1000, t + i)).toBe(false)
  expect(isRateLimited('a', 3, 1000, t + 10)).toBe(true)
  expect(isRateLimited('b', 3, 1000, t + 10)).toBe(false)
  expect(isRateLimited('a', 3, 1000, t + 1001)).toBe(false)
})

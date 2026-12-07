import { expect, it } from 'vitest'

import { normalizeContact, normalizeMobile } from '@/lib/phone'

it.each([
  ['09121234567', '09121234567'],
  ['۰۹۱۲ ۱۲۳ ۴۵۶۷', '09121234567'],
  ['+98 912-123-4567', '09121234567'],
  ['00989121234567', '09121234567'],
  ['+989121234567', '09121234567'],
  ['٠٩١٢١٢٣٤٥٦٧', '09121234567'],
  ['9121234567', '09121234567'],
])('normalizes %s', (input, out) => expect(normalizeMobile(input)).toBe(out))

it.each(['0212345678', '0912123456', '091212345678', 'abc'])('rejects %s', (input) => expect(normalizeMobile(input)).toBeNull())

it('accepts emails and lowercases them', () => {
  expect(normalizeContact(' Ali@Example.COM ')).toEqual({ kind: 'email', value: 'ali@example.com' })
  expect(normalizeContact('ali@')).toBeNull()
})

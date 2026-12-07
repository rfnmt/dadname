const FA = '۰۱۲۳۴۵۶۷۸۹'
const AR = '٠١٢٣٤٥٦٧٨٩'

/** Persian and Arabic digits to ASCII. */
export const toLatinDigits = (s: string) =>
  s.replace(/[۰-۹٠-٩]/g, (d) => String(FA.indexOf(d) >= 0 ? FA.indexOf(d) : AR.indexOf(d)))

/** An Iranian mobile in any common form (0912…, +98912…, 98912…, with spaces or dashes) as 09xxxxxxxxx, else null. */
export function normalizeMobile(input: string): string | null {
  const digits = toLatinDigits(input).replace(/[\s\-()]/g, '')
  const m = digits.match(/^(?:\+?98|0098|0)?(9\d{9})$/)
  return m ? `0${m[1]}` : null
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** A mobile number or an email, normalised; null if it is neither. */
export function normalizeContact(input: string): { kind: 'mobile' | 'email'; value: string } | null {
  const trimmed = input.trim()
  const mobile = normalizeMobile(trimmed)
  if (mobile) return { kind: 'mobile', value: mobile }
  if (trimmed.length <= 254 && EMAIL.test(trimmed)) return { kind: 'email', value: trimmed.toLowerCase() }
  return null
}

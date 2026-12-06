const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** Converts Latin digits to Persian digits: toFa(48) === '۴۸'. */
export function toFa(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)])
}

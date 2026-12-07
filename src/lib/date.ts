const fmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' })

/** Jalali date with Persian digits, e.g. «۱۴ آذر ۱۴۰۵». */
export const formatFaDate = (iso: string) => fmt.format(new Date(iso))

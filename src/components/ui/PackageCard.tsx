import { toFa } from '@/lib/toFa'
import { cx } from '@/lib/cx'

import { Badge } from './Badge'
import { Button } from './Button'
import { Icon } from './Icon'

export interface PackageCardProps {
  name: string
  summary?: string
  /** Digits are converted to Persian numerals. */
  price: string | number
  unit?: string
  turnaround?: string
  features: string[]
  featured?: boolean
  featuredLabel?: string
  ctaLabel?: string
  href?: string
  className?: string
}

export function PackageCard({
  name,
  summary,
  price,
  unit = 'میلیون تومان',
  turnaround,
  features,
  featured,
  featuredLabel = 'پیشنهاد ما',
  ctaLabel = 'ثبت سفارش',
  href,
  className,
}: PackageCardProps) {
  return (
    <article
      className={cx(
        'relative flex flex-col gap-3 rounded-lg bg-surface px-5 pt-6 pb-5 text-ink',
        featured ? 'border-2 border-ink shadow-md' : 'border border-line',
        className,
      )}
    >
      {featured && (
        <Badge tone="accent" className="absolute -top-3 start-5">
          {featuredLabel}
        </Badge>
      )}
      <h3 className="m-0 text-h3">{name}</h3>
      {summary && <p className="m-0 text-body text-ink-muted">{summary}</p>}
      <p className="m-0 flex items-baseline gap-2">
        <span className="text-h1 whitespace-nowrap">{toFa(price)}</span>
        <span className="text-small font-medium text-ink-muted">{unit}</span>
      </p>
      {turnaround && (
        <p className="m-0 flex items-center gap-2 text-small font-medium text-ink-muted">
          <Icon name="clock" size={16} />
          {toFa(turnaround)}
        </p>
      )}
      <ul className="mt-2 mb-4 flex flex-1 list-none flex-col gap-2 border-t border-line p-0 pt-4">
        {features.map((f, i) => (
          <li key={i} className="flex gap-2 text-body">
            <Icon name="check" size={18} className="mt-1 shrink-0 text-success" />
            {f}
          </li>
        ))}
      </ul>
      <Button variant={featured ? 'primary' : 'secondary'} block href={href}>
        {ctaLabel}
      </Button>
    </article>
  )
}

import { cx } from '@/lib/cx'

import { Badge } from './Badge'
import { Icon, type IconName } from './Icon'

export interface ServiceCardProps {
  title: string
  description: string
  icon?: IconName
  href?: string
  /** soon = shown but not clickable, with a "coming soon" badge. */
  status?: 'available' | 'soon'
  ctaLabel?: string
  soonLabel?: string
  className?: string
}

export function ServiceCard({
  title,
  description,
  icon = 'scale',
  href = '#',
  status = 'available',
  ctaLabel = 'مشاهده خدمات',
  soonLabel = 'به‌زودی',
  className,
}: ServiceCardProps) {
  const soon = status === 'soon'
  const inner = (
    <>
      <span
        className={cx(
          'inline-flex size-7 items-center justify-center rounded-md',
          soon ? 'bg-neutral-soft text-ink-muted' : 'bg-accent-soft text-accent-ink',
        )}
      >
        <Icon name={icon} size={26} />
      </span>
      <span className="text-h3">{title}</span>
      <span className="text-body text-ink-muted">{description}</span>
      <span className="mt-auto pt-2">
        {soon ? (
          <Badge tone="neutral" icon="clock">
            {soonLabel}
          </Badge>
        ) : (
          <span className="inline-flex items-center gap-2 text-body font-semibold">
            {ctaLabel}
            <Icon name="forward" size={18} />
          </span>
        )}
      </span>
    </>
  )
  const base = 'flex flex-col gap-3 rounded-lg border border-line p-5 text-ink no-underline'
  return soon ? (
    <div aria-disabled="true" className={cx(base, 'border-dashed bg-bg', className)}>
      {inner}
    </div>
  ) : (
    <a href={href} className={cx(base, 'lift focus-ring bg-surface', className)}>
      {inner}
    </a>
  )
}

import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

export interface GlassCardProps {
  /** Renders a link that lifts on hover. */
  href?: string
  /** Slow floating motion for cards placed over an illustration. */
  float?: 'slow' | 'alt'
  className?: string
  children: ReactNode
}

/** Frosted-glass status card for dark bands. */
export function GlassCard({ href, float, className, children }: GlassCardProps) {
  const cls = cx(
    'glass flex flex-col gap-2 rounded-lg p-4 text-ink',
    float === 'slow' && 'float',
    float === 'alt' && 'float-alt',
    className,
  )
  return href ? (
    <a href={href} className={cx(cls, 'lift focus-ring no-underline')}>
      {children}
    </a>
  ) : (
    <div className={cls}>{children}</div>
  )
}

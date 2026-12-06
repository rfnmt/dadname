import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { Icon, type IconName } from './Icon'

export interface BadgeProps {
  /** neutral = unknown / not verified / coming soon; success = low risk; warning = medium; danger = high; accent = featured. */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
  /** Override the tone's icon, or false for none. Status tones keep an icon. */
  icon?: IconName | false
  className?: string
  children: ReactNode
}

const TONES = {
  neutral: { cls: 'bg-neutral-soft text-ink-muted', icon: 'help' },
  accent: { cls: 'bg-accent-soft text-accent-ink', icon: null },
  success: { cls: 'bg-success-soft text-success', icon: 'check' },
  warning: { cls: 'bg-warning-soft text-warning', icon: 'info' },
  danger: { cls: 'bg-danger-soft text-danger', icon: 'alert' },
} as const

export function Badge({ tone = 'neutral', icon, className, children }: BadgeProps) {
  // Only the accent tone may drop its icon; status tones always carry one.
  const name = icon === false && tone === 'accent' ? null : (icon || TONES[tone].icon)
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-sm px-3 py-1 text-caption font-semibold whitespace-nowrap',
        TONES[tone].cls,
        className,
      )}
    >
      {name && <Icon name={name} size={14} />}
      {children}
    </span>
  )
}

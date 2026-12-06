import type { ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { Icon } from './Icon'

export interface NoticeProps {
  /** info = neutral context; legal = disclaimer / scope of the service; warning = something the reader must act on. */
  tone?: 'info' | 'legal' | 'warning'
  title?: string
  className?: string
  children: ReactNode
}

const TONES = {
  info: { cls: 'bg-surface-sunken', iconCls: 'text-ink-muted', icon: 'info' },
  legal: { cls: 'bg-accent-soft', iconCls: 'text-accent-ink', icon: 'scale' },
  warning: { cls: 'bg-warning-soft', iconCls: 'text-warning', icon: 'alert' },
} as const

export function Notice({ tone = 'info', title, className, children }: NoticeProps) {
  const t = TONES[tone]
  return (
    <aside
      role={tone === 'warning' ? 'alert' : 'note'}
      className={cx('flex gap-3 rounded-md border border-line px-5 py-4 text-ink', t.cls, className)}
    >
      <Icon name={t.icon} size={22} className={cx('shrink-0', t.iconCls)} />
      <div>
        {title && <p className="m-0 text-body font-bold">{title}</p>}
        <div className="text-small">{children}</div>
      </div>
    </aside>
  )
}

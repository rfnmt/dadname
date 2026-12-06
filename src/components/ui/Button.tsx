import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '@/lib/cx'

import { Icon, type IconName } from './Icon'

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** primary = the one main action of a view; secondary = outlined alternative; ghost = low-emphasis. */
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  /** Renders an <a> when set. */
  href?: string
  /** Trailing icon (after the text, i.e. on the left in RTL). */
  icon?: IconName
  children: ReactNode
}

const VARIANTS = {
  primary: 'border-transparent bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'bg-surface text-ink border-ink hover:bg-surface-sunken',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-surface-sunken',
}

// Heights snap to control-height (48px) for every size; sizes differ in padding and type.
const SIZES = {
  sm: 'px-4 text-label',
  md: 'px-5 text-body font-semibold',
  lg: 'px-6 text-body-lg font-semibold',
}

export function Button({ variant = 'primary', size = 'md', block, href, icon, className, children, ...rest }: ButtonProps) {
  const cls = cx(
    'focus-ring min-h-control-height cursor-pointer items-center justify-center gap-2 rounded-md border-2 no-underline transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45',
    block ? 'flex w-full' : 'inline-flex',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={18} />}
    </>
  )
  return href ? (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}

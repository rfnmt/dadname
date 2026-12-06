import type { HTMLAttributes } from 'react'

import { cx } from '@/lib/cx'

export interface DarkBandProps extends HTMLAttributes<HTMLElement> {
  /** full = edge-to-edge page band (the hero); inset = rounded panel inside the container. */
  variant?: 'full' | 'inset'
  /** Corner the saffron glow sits in. */
  glow?: 'start' | 'end'
}

/** A dark showcase band: switches tokens to dark and draws the dot grid and one saffron glow. */
export function DarkBand({ variant = 'full', glow = 'end', className, children, ...rest }: DarkBandProps) {
  return (
    <section
      data-theme="dark"
      className={cx(
        'relative isolate overflow-hidden bg-bg text-ink',
        variant === 'full' ? 'px-4 pt-8 pb-9 md:px-6' : 'mx-auto max-w-container rounded-xl p-6 shadow-md md:p-8',
        className,
      )}
      {...rest}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className={cx('glow absolute -top-9 -z-10', glow === 'end' ? '-end-9' : '-start-9')}
      />
      {variant === 'full' ? <div className="mx-auto max-w-container">{children}</div> : children}
    </section>
  )
}

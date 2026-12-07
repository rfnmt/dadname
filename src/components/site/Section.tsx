import type { ReactNode } from 'react'

import { Button, type ButtonProps } from '@/components/ui/Button'
import { DarkBand } from './DarkBand'
import { cx } from '@/lib/cx'

type Link = { label?: string | null; href?: string | null } | null | undefined

/** A CMS button: hidden until the editor sets both its label and its address. */
export function CmsButton({ link, ...rest }: { link: Link } & Omit<ButtonProps, 'href' | 'children'>) {
  if (!link?.label || !link.href) return null
  return (
    <Button href={link.href} {...rest}>
      {link.label}
    </Button>
  )
}

/** Page section: full-width background, centred container. */
export function Section({
  tone = 'bg',
  id,
  className,
  children,
}: {
  tone?: 'bg' | 'surface' | 'sunken'
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cx(
        'relative px-4 py-8 md:px-6 md:py-9',
        tone === 'surface' && 'border-y border-line bg-surface',
        tone === 'sunken' && 'bg-surface-sunken',
        className,
      )}
    >
      <div className="relative mx-auto flex max-w-container flex-col gap-6">{children}</div>
    </section>
  )
}

/** Eyebrow, h2 and intro. */
export function SectionHeading({
  eyebrow,
  heading,
  intro,
  aside,
}: {
  eyebrow?: string | null
  heading?: string | null
  intro?: string | null
  aside?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex max-w-measure flex-col gap-2">
        {eyebrow && <span className="text-body font-bold text-accent-ink">{eyebrow}</span>}
        {heading && <h2 className="m-0 text-h2">{heading}</h2>}
        {intro && <p className="m-0 text-body-lg text-ink-muted">{intro}</p>}
      </div>
      {aside}
    </div>
  )
}

/** Questions as native disclosure widgets; the first starts open. */
export function FaqList({ items, boxed }: { items: { id: number | string; question: string; answer: string }[]; boxed?: boolean }) {
  return (
    <div className={cx('flex flex-col', boxed ? 'gap-3' : 'border-t border-line')}>
      {items.map((f, i) => (
        <details
          key={f.id}
          open={i === 0}
          className={cx('group', boxed ? 'rounded-lg border border-line bg-surface px-5 py-4' : 'border-b border-line py-4')}
        >
          <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-body-lg font-bold [&::-webkit-details-marker]:hidden">
            {f.question}
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <p className="m-0 mt-3 text-body text-ink-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

/** Closing call to action in a rounded dark panel. */
export function CtaBand({
  heading,
  intro,
  primary,
  secondary,
}: {
  heading: string
  intro?: string | null
  primary?: Link
  secondary?: Link
}) {
  return (
    <div className="px-4 pb-9 md:px-6">
      <DarkBand variant="inset" className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex max-w-measure flex-col gap-2">
          <h2 className="m-0 text-h2">{heading}</h2>
          {intro && <p className="m-0 text-body-lg text-ink-muted">{intro}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <CmsButton link={primary} size="lg" icon="forward" />
          <CmsButton link={secondary} size="lg" variant="secondary" />
        </div>
      </DarkBand>
    </div>
  )
}

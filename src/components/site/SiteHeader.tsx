'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { cx } from '@/lib/cx'

export interface SiteHeaderProps {
  logoSrc: string
  logoAlt?: string
  homeHref?: string
  links: { label: string; href: string; current?: boolean }[]
  ctaLabel?: string
  ctaHref?: string
  menuLabel?: string
}

const linkCls = (current?: boolean) =>
  cx(
    'focus-ring rounded-sm px-3 py-2 text-body font-medium text-ink no-underline hover:bg-surface-sunken',
    current && 'font-bold underline decoration-accent decoration-2 underline-offset-8',
  )

export function SiteHeader({
  logoSrc,
  logoAlt = 'دادنامه',
  homeHref = '/',
  links,
  ctaLabel,
  ctaHref = '#',
  menuLabel = 'منو',
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const items = links.map((l, i) => (
      <a
        key={`${i}-${l.href}`}
        href={l.href}
        aria-current={l.current ? 'page' : undefined}
        className={linkCls(l.current)}
      >
        {l.label}
      </a>
    ))

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface shadow-sm">
      <div className="mx-auto flex max-w-container items-center gap-4 px-4 py-3 md:gap-6 md:px-6">
        <a href={homeHref} className="focus-ring inline-flex shrink-0 rounded-sm">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, nothing to optimise */}
          <img src={logoSrc} alt={logoAlt} className="block h-6 w-auto md:h-7" />
        </a>
        <nav aria-label="اصلی" className="hidden flex-1 gap-1 md:flex">
          {items}
        </nav>
        <div className="ms-auto flex items-center gap-2 md:ms-0">
          {ctaLabel && (
            <Button href={ctaHref} className="max-md:px-4">
              {ctaLabel}
            </Button>
          )}
          <button
            ref={buttonRef}
            type="button"
            aria-label={menuLabel}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className="focus-ring inline-flex size-control-height cursor-pointer items-center justify-center rounded-md text-ink hover:bg-surface-sunken md:hidden"
          >
            {open ? <X aria-hidden="true" strokeWidth={1.75} /> : <Menu aria-hidden="true" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
      <nav
        id={panelId}
        aria-label="اصلی"
        hidden={!open}
        className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close()
        }}
      >
        {items}
      </nav>
    </header>
  )
}

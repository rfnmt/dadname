type FooterLink = { label: string; href: string; soon?: boolean }

export interface SiteFooterProps {
  /** Use the white logo; the footer is always dark. */
  logoSrc: string
  logoAlt?: string
  about: string
  columns: { title: string; links: FooterLink[] }[]
  contact?: { title: string; email?: string; telegram?: string; hours?: string }
  copyright: string
  legalLinks: FooterLink[]
  soonLabel?: string
}

const linkCls = 'focus-ring rounded-sm text-ink no-underline hover:underline'

export function SiteFooter({
  logoSrc,
  logoAlt = 'دادنامه',
  about,
  columns,
  contact,
  copyright,
  legalLinks,
  soonLabel = '(به‌زودی)',
}: SiteFooterProps) {
  return (
    <footer data-theme="dark" className="relative isolate overflow-hidden bg-surface px-4 pt-8 pb-6 text-ink md:px-6">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-90 from-accent via-accent-ink to-accent" />
      <div className="mx-auto flex max-w-container flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, nothing to optimise */}
            <img src={logoSrc} alt={logoAlt} className="block h-7 w-auto self-start" />
            <p className="m-0 text-small text-ink-muted">{about}</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2 text-body">
              <p className="m-0 mb-1 font-bold">{col.title}</p>
              {col.links.map((l, i) => (
                <a key={i} href={l.href} className={linkCls}>
                  {l.label}
                  {l.soon && <span className="text-caption text-ink-muted"> {soonLabel}</span>}
                </a>
              ))}
            </nav>
          ))}
          {contact && (
            <div className="flex flex-col gap-2 text-body">
              <p className="m-0 mb-1 font-bold">{contact.title}</p>
              {contact.email && (
                <span>
                  ایمیل: <span dir="ltr">{contact.email}</span>
                </span>
              )}
              {contact.telegram && (
                <span>
                  تلگرام: <span dir="ltr">{contact.telegram}</span>
                </span>
              )}
              {contact.hours && <span className="text-small text-ink-muted">{contact.hours}</span>}
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-caption text-ink-muted">
          <span>{copyright}</span>
          <div className="flex flex-wrap gap-5">
            {legalLinks.map((l, i) => (
              <a key={i} href={l.href} className={linkCls}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

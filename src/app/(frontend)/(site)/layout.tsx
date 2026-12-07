import type { ReactNode } from 'react'

import logoFaWhite from '../../../../brand/logo/dadname-logo-fa-white.svg'
import logoFa from '../../../../brand/logo/dadname-logo-fa.svg'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteNav } from '@/components/site/SiteNav'
import { getCms } from '@/lib/payload'

// Every page reads the CMS on request; the build has no database.
export const dynamic = 'force-dynamic'

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const cms = await getCms()
  const [nav, footer, settings] = await Promise.all([
    cms.findGlobal({ slug: 'navigation', overrideAccess: false }),
    cms.findGlobal({ slug: 'footer', overrideAccess: false }),
    cms.findGlobal({ slug: 'siteSettings', overrideAccess: false }),
  ])

  return (
    <>
      <SiteNav
        logoSrc={logoFa.src}
        links={(nav.links ?? []).map((l) => ({ label: l.label, href: l.href }))}
        ctaLabel={nav.cta?.label ?? undefined}
        ctaHref={nav.cta?.href ?? undefined}
      />
      <main>{children}</main>
      <SiteFooter
        logoSrc={logoFaWhite.src}
        about={footer.blurb ?? ''}
        columns={(footer.columns ?? []).map((c) => ({
          title: c.title,
          links: (c.links ?? []).map((l) => ({ label: l.label, href: l.href, soon: l.soon ?? false })),
        }))}
        contact={{
          title: footer.contactTitle ?? '',
          email: settings.supportEmail ?? undefined,
          telegram: settings.telegramHandle ?? undefined,
          hours: settings.workingHours ?? undefined,
        }}
        copyright={footer.copyright ?? ''}
        legalLinks={(footer.legalLinks ?? []).map((l) => ({ label: l.label, href: l.href }))}
      />
    </>
  )
}

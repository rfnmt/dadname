'use client'

import { usePathname } from 'next/navigation'

import { SiteHeader, type SiteHeaderProps } from './SiteHeader'

/** SiteHeader with the current page's link marked. */
export function SiteNav(props: SiteHeaderProps) {
  const path = usePathname()
  const isCurrent = (href: string) => {
    const target = href.split('#')[0]
    if (!target) return false
    return target === '/' ? path === '/' : path === target || path.startsWith(`${target}/`)
  }
  return <SiteHeader {...props} links={props.links.map((l) => ({ ...l, current: isCurrent(l.href) }))} />
}

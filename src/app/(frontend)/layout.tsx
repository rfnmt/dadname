import type { Metadata } from 'next'
import localFont from 'next/font/local'
import React from 'react'

import favicon from '../../../brand/logo/favicon.svg'
import { SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

// Self-hosted: Google Fonts is unreliable from inside Iran.
const vazirmatn = localFont({
  src: './fonts/Vazirmatn-Variable.woff2',
  weight: '100 900',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: 'دادنامه',
  description: 'خدمات حقوقی ملک، به زبان ساده.',
  icons: { icon: favicon.src },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body>{children}</body>
    </html>
  )
}

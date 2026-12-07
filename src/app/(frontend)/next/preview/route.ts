import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'

import { getCms } from '@/lib/payload'

/** Payload's Preview button lands here: logged-in admin users get Next.js draft mode, then the guide. */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug') ?? ''
  const cms = await getCms()
  const { user } = await cms.auth({ headers: req.headers })
  if (!user) return new Response('برای پیش‌نمایش ابتدا وارد پنل مدیریت شوید.', { status: 401 })
  ;(await draftMode()).enable()
  redirect(`/guides/${encodeURIComponent(slug)}`)
}

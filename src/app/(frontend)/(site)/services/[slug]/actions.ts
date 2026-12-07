'use server'

import { clientIp, isRateLimited, RATE_LIMIT_MESSAGE } from '@/lib/rateLimit'
import { normalizeContact } from '@/lib/phone'
import { getCms } from '@/lib/payload'

export type WaitlistState = { status: 'idle' | 'ok' } | { status: 'error'; errors: { contact?: string; form?: string } }

/** Adds the visitor to a coming-soon service's waitlist as a `leads` entry. */
export async function joinWaitlist(_prev: WaitlistState, form: FormData): Promise<WaitlistState> {
  // Honeypot: people never see this field, bots fill it. Pretend it worked and save nothing.
  if (String(form.get('website') ?? '').trim()) return { status: 'ok' }
  if (isRateLimited(`waitlist:${await clientIp()}`)) return { status: 'error', errors: { form: RATE_LIMIT_MESSAGE } }

  const contact = normalizeContact(String(form.get('contact') ?? ''))
  if (!contact) {
    return { status: 'error', errors: { contact: 'یک شماره موبایل (مثل ۰۹۱۲۱۲۳۴۵۶۷) یا ایمیل درست وارد کنید.' } }
  }

  const cms = await getCms()
  const serviceId = Number(form.get('service'))
  const service = Number.isInteger(serviceId)
    ? await cms.findByID({ collection: 'services', id: serviceId, overrideAccess: false, disableErrors: true, depth: 0 })
    : null
  if (!service || service.status !== 'soon') {
    return { status: 'error', errors: { form: 'این خدمت فهرست انتظار ندارد. صفحه را دوباره باز کنید.' } }
  }

  // Only topics the service offers; anything else is dropped.
  const offered = new Set((service.checks ?? []).map((c) => c.title))
  const topics = [...new Set(form.getAll('topics').map(String))].filter((t) => offered.has(t))

  await cms.create({
    collection: 'leads',
    data: { type: 'waitlist', status: 'new', contact: contact.value, service: service.id, details: { topics, contactKind: contact.kind } },
  })
  return { status: 'ok' }
}

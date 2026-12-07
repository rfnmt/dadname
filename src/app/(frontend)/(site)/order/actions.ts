'use server'

import { getCms } from '@/lib/payload'
import { normalizeMobile } from '@/lib/phone'
import { clientIp, isRateLimited, RATE_LIMIT_MESSAGE } from '@/lib/rateLimit'

import { PROPERTY_TYPES, STAGES } from './options'

type Field = 'package' | 'propertyType' | 'stage' | 'city' | 'fullname' | 'mobile' | 'agree' | 'form'
export type OrderState =
  | { status: 'idle' }
  | { status: 'ok'; trackingCode: string; turnaround: string }
  | { status: 'error'; errors: Partial<Record<Field, string>> }

const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? '').trim().slice(0, max)

/** Saves an order as a `leads` entry, with the package name and price as they are now. */
export async function placeOrder(_prev: OrderState, form: FormData): Promise<OrderState> {
  // Honeypot: people never see this field, bots fill it. Pretend it worked and save nothing.
  if (text(form, 'website', 200)) return { status: 'ok', trackingCode: '', turnaround: '' }
  if (isRateLimited(`order:${await clientIp()}`)) return { status: 'error', errors: { form: RATE_LIMIT_MESSAGE } }

  const propertyType = text(form, 'propertyType', 50)
  const stage = text(form, 'stage', 50)
  const city = text(form, 'city', 120)
  const name = text(form, 'fullname', 120)
  const mobile = normalizeMobile(text(form, 'mobile', 40))
  const packageId = Number(form.get('package'))

  const cms = await getCms()
  const pkg = Number.isInteger(packageId) && packageId > 0
    ? await cms.findByID({ collection: 'packages', id: packageId, depth: 0, overrideAccess: false, disableErrors: true })
    : null

  const errors: Partial<Record<Field, string>> = {}
  if (!pkg) errors.package = 'یک بسته را انتخاب کنید.'
  if (!PROPERTY_TYPES.includes(propertyType)) errors.propertyType = 'نوع ملک را انتخاب کنید.'
  if (!STAGES.includes(stage)) errors.stage = 'مرحله را انتخاب کنید.'
  if (!city) errors.city = 'شهر و محله را بنویسید.'
  if (!name) errors.fullname = 'نام و نام خانوادگی را بنویسید.'
  if (!mobile) errors.mobile = 'یک شماره موبایل درست وارد کنید، مثل ۰۹۱۲۱۲۳۴۵۶۷.'
  if (form.get('agree') !== 'on') errors.agree = 'برای ثبت سفارش باید با شرایط خدمت موافقت کنید.'
  if (!pkg || !mobile || Object.keys(errors).length) return { status: 'error', errors }

  const lead = await cms.create({
    collection: 'leads',
    data: {
      type: 'order',
      status: 'new',
      name,
      contact: mobile,
      package: pkg.id,
      service: typeof pkg.service === 'object' ? pkg.service.id : pkg.service,
      details: {
        // Snapshot: what the visitor saw, even if an editor changes the package later.
        packageName: pkg.name,
        priceMillionToman: pkg.priceMillionToman,
        turnaround: pkg.turnaround,
        propertyType,
        stage,
        city,
        deadline: text(form, 'deadline', 120),
        notes: text(form, 'notes', 2000),
      },
    },
  })
  return { status: 'ok', trackingCode: lead.trackingCode ?? '', turnaround: pkg.turnaround }
}

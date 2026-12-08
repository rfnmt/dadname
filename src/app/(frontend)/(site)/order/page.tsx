import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { OrderEnvelope } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { Section } from '@/components/site/Section'
import { Badge } from '@/components/ui/Badge'
import { getCms } from '@/lib/payload'
import { pageMeta } from '@/lib/seo'

import { OrderForm } from './OrderForm'

// ?package= variants stay canonical to /order.
export const metadata: Metadata = pageMeta({
  title: 'ثبت سفارش بررسی ملک — دادنامه',
  description: 'بسته بررسی ملک را انتخاب کنید و اطلاعات تماس بگذارید. پرداخت پس از تماس کارشناس انجام می‌شود.',
  path: '/order',
})

type Props = { searchParams: Promise<{ package?: string }> }

export default async function OrderPage({ searchParams }: Props) {
  const cms = await getCms()
  const wanted = Number((await searchParams).package)
  const picked = Number.isInteger(wanted) && wanted > 0
    ? await cms.findByID({ collection: 'packages', id: wanted, depth: 0, overrideAccess: false, disableErrors: true })
    : null
  // The form asks about a property, so without a valid ?package= it offers the real-estate packages.
  const serviceId = picked
    ? (typeof picked.service === 'object' ? picked.service.id : picked.service)
    : (await cms.find({ collection: 'services', where: { slug: { equals: 'real-estate' } }, limit: 1, depth: 0, overrideAccess: false })).docs[0]?.id
  if (!serviceId) notFound()
  const { docs } = await cms.find({
    collection: 'packages',
    where: { service: { equals: serviceId } },
    sort: 'order',
    depth: 0,
    limit: 20,
    overrideAccess: false,
  })
  if (!docs.length) notFound()
  const packages = docs.map(({ id, name, summary, priceMillionToman, turnaround }) => ({ id, name, summary, priceMillionToman, turnaround }))
  const initial = picked?.id ?? docs.find((p) => p.featured)?.id ?? docs[0].id

  return (
    <>
      <DarkBand>
        <div className="grid items-center gap-6 md:grid-cols-3">
          <div className="flex max-w-measure flex-col gap-3 md:col-span-2">
            <Badge tone="accent" icon="home" className="self-start">
              دادنامه · ملک
            </Badge>
            <h1 className="m-0 text-h1 md:text-display">
              ثبت سفارش <span className="text-accent">بررسی ملک</span>
            </h1>
            <p className="m-0 text-body-lg text-ink-muted">سه قدم کوتاه. پرداخت بعد از تماس کارشناس و تأیید مدارک لازم انجام می‌شود.</p>
          </div>
          <OrderEnvelope className="block h-auto w-full" />
        </div>
      </DarkBand>

      {/* Pulls the form up over the dark band, as in the design. */}
      <Section className="-mt-8 pt-0 md:pt-0">
        <OrderForm key={initial} packages={packages} initial={initial} />
      </Section>
    </>
  )
}

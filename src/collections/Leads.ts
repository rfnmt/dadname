import type { CollectionConfig } from 'payload'

import { admins } from '../access/roles'
import { alertInBackground } from '../lib/leadAlert'

const year = new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn', { year: 'numeric' })

/** «1405-0129»: the Jalali year and the lead id. Shown to visitors in Persian digits. */
export const trackingCode = (id: number, at: Date) =>
  `${year.formatToParts(at).find((p) => p.type === 'year')?.value}-${String(id).padStart(4, '0')}`

// Personal data: admins only. Site code creates leads server-side with the Local API.
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'درخواست', plural: 'درخواست‌ها' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'type', 'service', 'status', 'createdAt'] },
  defaultSort: '-createdAt',
  access: { read: admins, create: admins, update: admins, delete: admins },
  hooks: {
    afterChange: [
      // Inside the create transaction: no awaits and no DB writes here, so nothing in the alert can roll the lead back.
      ({ doc, operation, req }) => {
        if (operation === 'create') alertInBackground(req.payload, doc)
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'type',
      label: 'نوع',
      type: 'select',
      required: true,
      options: [
        { label: 'سفارش', value: 'order' },
        { label: 'فهرست انتظار', value: 'waitlist' },
        { label: 'چک‌لیست', value: 'checklist' },
      ],
    },
    { name: 'name', label: 'نام', type: 'text' },
    { name: 'contact', label: 'موبایل یا ایمیل', type: 'text', required: true },
    { name: 'service', label: 'خدمت', type: 'relationship', relationTo: 'services' },
    { name: 'package', label: 'بسته', type: 'relationship', relationTo: 'packages' },
    { name: 'details', label: 'جزئیات', type: 'json' },
    {
      name: 'status',
      label: 'وضعیت',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'جدید', value: 'new' },
        { label: 'تماس گرفته شد', value: 'contacted' },
        { label: 'بسته شد', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', label: 'یادداشت‌ها', type: 'textarea' },
    {
      // Worked out from the id and date on every read, so creating a lead writes nothing extra.
      name: 'trackingCode',
      label: 'شماره پیگیری',
      type: 'text',
      virtual: true,
      admin: { position: 'sidebar', readOnly: true },
      hooks: {
        afterRead: [({ siblingData }) => (siblingData.id && siblingData.createdAt ? trackingCode(siblingData.id, new Date(siblingData.createdAt)) : undefined)],
      },
    },
    {
      name: 'alertStatus',
      label: 'اعلان به تیم',
      type: 'select',
      options: [
        { label: 'تلگرام', value: 'sent-telegram' },
        { label: 'ایمیل', value: 'sent-email' },
        { label: 'ناموفق', value: 'failed' },
      ],
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}

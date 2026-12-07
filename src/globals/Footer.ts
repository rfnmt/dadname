import type { GlobalConfig } from 'payload'

import { adminsOrEditors, anyone } from '../access/roles'
import { linkFields } from './link'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'پانویس',
  admin: { group: 'صفحه‌ها و تنظیمات' },
  access: { read: anyone, update: adminsOrEditors },
  fields: [
    { name: 'blurb', label: 'معرفی کوتاه', type: 'textarea' },
    {
      name: 'columns',
      label: 'ستون‌های پیوند',
      type: 'array',
      labels: { singular: 'ستون', plural: 'ستون‌ها' },
      fields: [
        { name: 'title', label: 'عنوان', type: 'text', required: true },
        {
          name: 'links',
          label: 'پیوندها',
          type: 'array',
          labels: { singular: 'پیوند', plural: 'پیوندها' },
          fields: [...linkFields, { name: 'soon', label: 'به‌زودی', type: 'checkbox', defaultValue: false }],
        },
      ],
    },
    { name: 'contactTitle', label: 'عنوان ستون تماس', type: 'text' },
    { name: 'copyright', label: 'متن حق نشر', type: 'text' },
    { name: 'legalLinks', label: 'پیوندهای حقوقی', type: 'array', labels: { singular: 'پیوند', plural: 'پیوندها' }, fields: linkFields },
  ],
}

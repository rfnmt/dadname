import type { CollectionConfig } from 'payload'

import { adminsOrEditors, admins, anyone } from '../access/roles'
import { orderField } from './fields'

export const Packages: CollectionConfig = {
  slug: 'packages',
  labels: { singular: 'بسته', plural: 'بسته‌ها' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'service', 'priceMillionToman', 'featured'] },
  defaultSort: 'order',
  access: { read: anyone, create: adminsOrEditors, update: adminsOrEditors, delete: admins },
  fields: [
    { name: 'service', label: 'خدمت', type: 'relationship', relationTo: 'services', required: true, index: true },
    { name: 'name', label: 'نام بسته', type: 'text', required: true },
    { name: 'summary', label: 'خلاصه', type: 'text', required: true },
    {
      name: 'priceMillionToman',
      label: 'قیمت (میلیون تومان)',
      type: 'number',
      required: true,
      min: 0,
      admin: { step: 0.5, description: 'مثلاً ۷٫۵ یعنی ۷ میلیون و ۵۰۰ هزار تومان.' },
    },
    { name: 'turnaround', label: 'زمان تحویل', type: 'text', required: true },
    {
      name: 'features',
      label: 'ویژگی‌ها',
      type: 'array',
      labels: { singular: 'ویژگی', plural: 'ویژگی‌ها' },
      fields: [{ name: 'text', label: 'متن', type: 'text', required: true }],
    },
    {
      name: 'featured',
      label: 'بسته پیشنهادی',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'هر خدمت فقط یک بسته پیشنهادی دارد.' },
      validate: async (value, { data, id, req }) => {
        const service = (data as { service?: number | { id: number } }).service
        const serviceId = typeof service === 'object' ? service?.id : service
        if (!value || !serviceId) return true
        const { totalDocs } = await req.payload.count({
          collection: 'packages',
          req,
          where: {
            service: { equals: serviceId },
            featured: { equals: true },
            ...(id ? { id: { not_equals: id } } : {}),
          },
        })
        return totalDocs === 0 || 'این خدمت از قبل یک بسته پیشنهادی دارد. اول آن را از حالت پیشنهادی خارج کنید.'
      },
    },
    orderField,
  ],
}

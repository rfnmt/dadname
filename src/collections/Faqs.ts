import type { CollectionConfig } from 'payload'

import { adminsOrEditors, anyone } from '../access/roles'
import { orderField } from './fields'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'پرسش رایج', plural: 'پرسش‌های رایج' },
  admin: { useAsTitle: 'question', defaultColumns: ['question', 'service', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: adminsOrEditors, update: adminsOrEditors, delete: adminsOrEditors },
  fields: [
    { name: 'question', label: 'پرسش', type: 'text', required: true },
    { name: 'answer', label: 'پاسخ', type: 'textarea', required: true },
    {
      name: 'service',
      label: 'خدمت',
      type: 'relationship',
      relationTo: 'services',
      admin: { position: 'sidebar', description: 'خالی بگذارید تا پرسش عمومی باشد (صفحه اصلی).' },
    },
    orderField,
  ],
}

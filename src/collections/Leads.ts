import type { CollectionConfig } from 'payload'

import { admins } from '../access/roles'

// Personal data: admins only. Site code creates leads server-side with the Local API.
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'درخواست', plural: 'درخواست‌ها' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'type', 'service', 'status', 'createdAt'] },
  defaultSort: '-createdAt',
  access: { read: admins, create: admins, update: admins, delete: admins },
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
  ],
}

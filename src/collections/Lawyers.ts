import type { CollectionConfig } from 'payload'

import { admins, adminsField, adminsOrEditors, anyone } from '../access/roles'

export const Lawyers: CollectionConfig = {
  slug: 'lawyers',
  labels: { singular: 'وکیل', plural: 'وکلا' },
  admin: { useAsTitle: 'name' },
  access: { read: anyone, create: adminsOrEditors, update: adminsOrEditors, delete: admins },
  fields: [
    { name: 'name', label: 'نام', type: 'text', required: true },
    { name: 'title', label: 'عنوان', type: 'text', required: true, admin: { description: 'مثلاً «وکیل پایه‌یک دادگستری»' } },
    {
      name: 'licenseNumber',
      label: 'شماره پروانه',
      type: 'text',
      access: { read: adminsField, create: adminsField, update: adminsField },
      admin: { description: 'فقط مدیران این فیلد را می‌بینند.' },
    },
    { name: 'photo', label: 'عکس', type: 'upload', relationTo: 'media' },
  ],
}

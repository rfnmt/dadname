import type { CollectionConfig } from 'payload'

import { adminsOrEditors, admins, anyone } from '../access/roles'
import { orderField, slugField, titleTextArray } from './fields'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'خدمت', plural: 'خدمات' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'status', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: adminsOrEditors, update: adminsOrEditors, delete: admins },
  fields: [
    { name: 'title', label: 'عنوان', type: 'text', required: true },
    slugField,
    {
      name: 'status',
      label: 'وضعیت',
      type: 'select',
      required: true,
      defaultValue: 'soon',
      options: [
        { label: 'فعال', value: 'available' },
        { label: 'به‌زودی', value: 'soon' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'icon',
      label: 'آیکون',
      type: 'select',
      required: true,
      defaultValue: 'file-text',
      options: [
        { label: 'خانه', value: 'home' },
        { label: 'سند', value: 'file-text' },
        { label: 'افراد', value: 'users' },
        { label: 'کیف', value: 'briefcase' },
      ],
      admin: { position: 'sidebar' },
    },
    orderField,
    { name: 'shortDescription', label: 'توضیح کوتاه (کارت خدمت)', type: 'textarea', required: true },
    { name: 'heroTitle', label: 'تیتر صفحه', type: 'text', required: true },
    { name: 'heroIntro', label: 'متن معرفی صفحه', type: 'textarea', required: true },
    { name: 'heroNote', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
    titleTextArray('checks', 'موارد بررسی', 'مورد', 'برای خدمت «به‌زودی»، موضوع‌های فهرست انتظار را اینجا بنویسید.'),
    titleTextArray('audiences', 'برای چه کسانی است', 'مخاطب'),
    titleTextArray('steps', 'مراحل کار', 'مرحله'),
  ],
}

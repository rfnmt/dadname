import type { Field } from 'payload'

export const slugField: Field = {
  name: 'slug',
  label: 'نشانی (اسلاگ)',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: { position: 'sidebar', description: 'بخش آخر نشانی صفحه. بعد از انتشار تغییرش ندهید.' },
}

export const orderField: Field = {
  name: 'order',
  label: 'ترتیب نمایش',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'عدد کوچک‌تر بالاتر نمایش داده می‌شود.' },
}

export const titleTextArray = (name: string, label: string, singular: string, description?: string): Field => ({
  name,
  label,
  type: 'array',
  admin: { description },
  labels: { singular, plural: label },
  fields: [
    { name: 'title', label: 'عنوان', type: 'text', required: true },
    { name: 'text', label: 'توضیح', type: 'textarea' },
  ],
})

/** A button or text link the editor controls: both its label and where it goes. Empty label = hidden. */
export const linkGroup = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'label', label: 'متن دکمه', type: 'text' },
    { name: 'href', label: 'نشانی', type: 'text', admin: { description: 'مثلاً /order یا #packages' } },
  ],
})

/** A boxed note (title + text). Empty text = hidden. */
export const noticeGroup = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'title', label: 'عنوان', type: 'text' },
    { name: 'text', label: 'متن', type: 'textarea' },
  ],
})

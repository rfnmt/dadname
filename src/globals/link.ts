import type { Field } from 'payload'

export const linkFields: Field[] = [
  { name: 'label', label: 'متن', type: 'text', required: true },
  { name: 'href', label: 'نشانی', type: 'text', required: true, admin: { description: 'مثلاً /services/real-estate' } },
]

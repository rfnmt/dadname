import type { CollectionConfig } from 'payload'

import { anyone, staff } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'رسانه', plural: 'رسانه‌ها' },
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [{ name: 'alt', label: 'متن جایگزین', type: 'text', required: true }],
  upload: true,
}

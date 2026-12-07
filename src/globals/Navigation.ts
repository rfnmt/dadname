import type { GlobalConfig } from 'payload'

import { adminsOrEditors, anyone } from '../access/roles'
import { linkFields } from './link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'منوی بالا',
  admin: { group: 'صفحه‌ها و تنظیمات' },
  access: { read: anyone, update: adminsOrEditors },
  fields: [
    { name: 'links', label: 'پیوندها', type: 'array', labels: { singular: 'پیوند', plural: 'پیوندها' }, fields: linkFields },
    { name: 'cta', label: 'دکمه اصلی', type: 'group', fields: linkFields },
  ],
}

import type { GlobalConfig } from 'payload'

import { admins, anyone } from '../access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'تنظیمات سایت',
  admin: { group: 'صفحه‌ها و تنظیمات' },
  access: { read: anyone, update: admins },
  fields: [
    { name: 'supportEmail', label: 'ایمیل پشتیبانی', type: 'text' },
    { name: 'telegramHandle', label: 'شناسه تلگرام', type: 'text', admin: { description: 'با @، مثلاً @dadname' } },
    { name: 'workingHours', label: 'ساعت پاسخ‌گویی', type: 'text' },
  ],
}

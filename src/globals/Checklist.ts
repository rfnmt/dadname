import type { GlobalConfig } from 'payload'

import { adminsOrEditors, anyone } from '../access/roles'

const text = (name: string, label: string, description?: string) => ({
  name,
  label,
  type: 'text' as const,
  required: true,
  ...(description ? { admin: { description } } : {}),
})

export const Checklist: GlobalConfig = {
  slug: 'checklist',
  label: 'چک‌لیست پیش از بیعانه',
  admin: { group: 'صفحه‌ها و تنظیمات' },
  access: { read: anyone, update: adminsOrEditors },
  fields: [
    {
      name: 'intro',
      label: 'بالای صفحه',
      type: 'group',
      fields: [
        text('badge', 'برچسب'),
        text('heading', 'عنوان'),
        text('headingAccent', 'بخش رنگی عنوان', 'بعد از عنوان و با رنگ زعفرانی نمایش داده می‌شود.'),
        { name: 'text', label: 'توضیح', type: 'textarea', required: true },
      ],
    },
    {
      name: 'questions',
      label: 'پرسش‌ها',
      type: 'array',
      labels: { singular: 'پرسش', plural: 'پرسش‌ها' },
      minRows: 1,
      fields: [
        text('text', 'پرسش'),
        text('why', 'چرا مهم است'),
        {
          name: 'goodAnswer',
          label: 'جواب مطمئن',
          type: 'select',
          required: true,
          defaultValue: 'yes',
          options: [
            { label: 'بله', value: 'yes' },
            { label: 'خیر', value: 'no' },
          ],
          admin: { description: 'هر جواب دیگر یا «نمی‌دانم» این پرسش را در نتیجه علامت می‌زند.' },
        },
        text('flagText', 'متن در نتیجه', 'وقتی جواب مطمئن نیست، این جمله در فهرست ابهام‌ها می‌آید.'),
      ],
    },
    {
      name: 'result',
      label: 'نتیجه',
      type: 'group',
      fields: [
        text('toneNone', 'برچسب: هنوز پاسخی نیست'),
        text('toneClear', 'برچسب: بدون ابهام'),
        text('toneSome', 'برچسب: ۱ تا ۳ ابهام'),
        text('toneMany', 'برچسب: ۴ ابهام یا بیشتر'),
        text('headlineClear', 'تیتر: بدون ابهام'),
        text('headlineFlags', 'تیتر: با ابهام', '{n} جای تعداد ابهام‌ها می‌نشیند.'),
        { name: 'quickPackage', label: 'بسته پیشنهادی برای کمتر از ۳ ابهام', type: 'relationship', relationTo: 'packages' },
        text('quickWhy', 'توضیح بسته سریع'),
        { name: 'fullPackage', label: 'بسته پیشنهادی برای ۳ ابهام یا بیشتر', type: 'relationship', relationTo: 'packages' },
        text('fullWhy', 'توضیح بسته کامل'),
        text('contactLabel', 'برچسب شماره موبایل'),
        text('contactHint', 'راهنمای شماره موبایل'),
        text('sendLabel', 'دکمه ارسال'),
        text('orderLabel', 'دکمه سفارش', 'نام بسته بعد از آن می‌آید.'),
        text('sentTitle', 'عنوان پس از ارسال'),
        text('sentText', 'متن پس از ارسال'),
        text('disclaimer', 'یادداشت پایانی'),
      ],
    },
  ],
}

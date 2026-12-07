import type { Field, GlobalConfig } from 'payload'

import { adminsOrEditors, anyone } from '../access/roles'
import { linkGroup, titleTextArray } from '../collections/fields'

const section = (name: string, label: string, extra: Field[] = []): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'eyebrow', label: 'برچسب بالای تیتر', type: 'text' },
    { name: 'heading', label: 'تیتر', type: 'text', required: true },
    { name: 'intro', label: 'متن معرفی', type: 'textarea' },
    ...extra,
  ],
})

export const HomePage: GlobalConfig = {
  slug: 'homePage',
  label: 'صفحه اصلی',
  admin: { group: 'صفحه‌ها و تنظیمات' },
  access: { read: anyone, update: adminsOrEditors },
  fields: [
    {
      name: 'hero',
      label: 'بخش اول',
      type: 'group',
      fields: [
        { name: 'badge', label: 'برچسب', type: 'text' },
        { name: 'title', label: 'تیتر', type: 'text', required: true },
        { name: 'titleAccent', label: 'بخش رنگی تیتر', type: 'text' },
        { name: 'titleEnd', label: 'پایان تیتر', type: 'text' },
        { name: 'intro', label: 'متن معرفی', type: 'textarea', required: true },
        linkGroup('primary', 'دکمه اصلی'),
        linkGroup('secondary', 'دکمه دوم'),
        {
          name: 'trustPoints',
          label: 'نکته‌های اعتماد',
          type: 'array',
          labels: { singular: 'نکته', plural: 'نکته‌ها' },
          fields: [{ name: 'text', label: 'متن', type: 'text', required: true }],
        },
      ],
    },
    section('services', 'بخش خدمات', [linkGroup('waitlistLink', 'پیوند فهرست انتظار')]),
    section('why', 'بخش چرا دادنامه', [titleTextArray('items', 'دلیل‌ها', 'دلیل')]),
    section('how', 'بخش چطور کار می‌کند', [titleTextArray('steps', 'مراحل', 'مرحله')]),
    section('focus', 'بخش خدمت ویژه', [
      { name: 'service', label: 'خدمت', type: 'relationship', relationTo: 'services', admin: { description: 'بسته‌های این خدمت کنار متن نمایش داده می‌شود.' } },
      { name: 'headingAccent', label: 'ادامه تیتر (رنگی)', type: 'text' },
      linkGroup('primary', 'دکمه اصلی'),
      linkGroup('secondary', 'دکمه دوم'),
    ]),
    section('guides', 'بخش راهنماها', [linkGroup('allLink', 'پیوند همه راهنماها')]),
    section('faq', 'بخش پرسش‌ها', [
      { name: 'noticeTitle', label: 'عنوان یادداشت حقوقی', type: 'text' },
      { name: 'noticeText', label: 'متن یادداشت حقوقی', type: 'textarea' },
    ]),
    section('cta', 'بخش پایانی', [linkGroup('primary', 'دکمه اصلی'), linkGroup('secondary', 'دکمه دوم')]),
  ],
}

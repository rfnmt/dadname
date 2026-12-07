import type { CollectionConfig } from 'payload'

import { adminsOrEditors, admins, anyone } from '../access/roles'
import { linkGroup, noticeGroup, orderField, slugField, titleTextArray } from './fields'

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
    {
      type: 'tabs',
      tabs: [
        {
          label: 'بخش اول',
          fields: [
            { name: 'shortDescription', label: 'توضیح کوتاه (کارت خدمت)', type: 'textarea', required: true },
            { name: 'cardLabel', label: 'متن پیوند کارت خدمت', type: 'text', admin: { description: 'مثلاً «خدمات ملک»' } },
            { name: 'heroTitle', label: 'تیتر صفحه', type: 'text', required: true },
            { name: 'heroTitleAccent', label: 'ادامه تیتر (رنگی)', type: 'text' },
            { name: 'heroIntro', label: 'متن معرفی صفحه', type: 'textarea', required: true },
            linkGroup('heroPrimary', 'دکمه اصلی'),
            linkGroup('heroSecondary', 'دکمه دوم'),
            { name: 'heroNote', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
            { name: 'checksHeading', label: 'تیتر موارد بررسی', type: 'text' },
            titleTextArray('checks', 'موارد بررسی', 'مورد', 'برای خدمت «به‌زودی»، موضوع‌های فهرست انتظار را اینجا بنویسید.'),
          ],
        },
        {
          label: 'بخش‌های صفحه',
          description: 'برای خدمت فعال. هر بخشی که تیترش خالی باشد نمایش داده نمی‌شود.',
          fields: [
            { name: 'audiencesHeading', label: 'تیتر «برای چه کسانی است»', type: 'text' },
            titleTextArray('audiences', 'مخاطبان', 'مخاطب'),
            { name: 'packagesHeading', label: 'تیتر بسته‌ها', type: 'text' },
            { name: 'packagesIntro', label: 'متن معرفی بسته‌ها', type: 'textarea' },
            { name: 'packagesOrderLabel', label: 'متن دکمه هر بسته', type: 'text' },
            noticeGroup('packagesNotice', 'یادداشت زیر بسته‌ها'),
            {
              name: 'sample',
              label: 'گزارش نمونه',
              type: 'group',
              fields: [
                { name: 'show', label: 'نمایش بخش گزارش نمونه', type: 'checkbox', defaultValue: false },
                { name: 'heading', label: 'تیتر', type: 'text' },
                { name: 'intro', label: 'متن', type: 'textarea' },
                linkGroup('button', 'دکمه'),
              ],
            },
            { name: 'stepsHeading', label: 'تیتر مراحل کار', type: 'text' },
            titleTextArray('steps', 'مراحل کار', 'مرحله'),
            noticeGroup('stepsNotice', 'یادداشت زیر مراحل'),
            { name: 'faqHeading', label: 'تیتر پرسش‌های رایج', type: 'text' },
            {
              name: 'cta',
              label: 'بخش پایانی',
              type: 'group',
              fields: [
                { name: 'heading', label: 'تیتر', type: 'text' },
                { name: 'intro', label: 'متن', type: 'textarea' },
                linkGroup('primary', 'دکمه اصلی'),
                linkGroup('secondary', 'دکمه دوم'),
              ],
            },
          ],
        },
        {
          label: 'فهرست انتظار',
          description: 'برای خدمت «به‌زودی».',
          fields: [
            {
              name: 'waitlist',
              label: 'فرم فهرست انتظار',
              type: 'group',
              fields: [
                { name: 'heading', label: 'تیتر', type: 'text' },
                { name: 'intro', label: 'متن', type: 'text' },
                { name: 'topicsLabel', label: 'پرسش موضوع', type: 'text' },
                { name: 'contactLabel', label: 'برچسب موبایل یا ایمیل', type: 'text' },
                { name: 'submitLabel', label: 'متن دکمه ارسال', type: 'text' },
                { name: 'successTitle', label: 'تیتر پس از ثبت', type: 'text' },
                { name: 'successText', label: 'متن پس از ثبت', type: 'textarea' },
                { name: 'resetLabel', label: 'متن دکمه ثبت دوباره', type: 'text' },
              ],
            },
            { name: 'otherServicesHeading', label: 'تیتر خدمات دیگر', type: 'text' },
            noticeGroup('otherServicesNotice', 'یادداشت زیر خدمات دیگر'),
          ],
        },
      ],
    },
  ],
}

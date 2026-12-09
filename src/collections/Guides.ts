import { EXPERIMENTAL_TableFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { ValidationError, type CollectionConfig } from 'payload'

import { admins, hasRole, publishedOrStaff, staff, adminsOrEditors } from '../access/roles'
import { slugField } from './fields'

// Guides compare documents and options in tables (see content/guides).
export const guideEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()],
})

export const Guides: CollectionConfig = {
  slug: 'guides',
  labels: { singular: 'راهنما', plural: 'راهنماها' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'service', 'reviewStatus', '_status'],
    // Opens the latest draft on the site; the route checks the admin login (src/app/(frontend)/next/preview).
    preview: (doc) => (doc?.slug ? `/next/preview?slug=${encodeURIComponent(String(doc.slug))}` : null),
  },
  defaultSort: '-reviewedAt',
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: adminsOrEditors, update: staff, delete: admins },
  hooks: {
    beforeChange: [
      ({ data, operation, originalDoc, req }) => {
        // A write without _status (e.g. PATCH on a live guide) keeps the stored status, so check the effective one.
        if ((data._status ?? originalDoc?._status) !== 'published') return data
        const reviewStatus = data.reviewStatus ?? originalDoc?.reviewStatus
        if (reviewStatus !== 'approved' && operation === 'create') {
          // e.g. a copy of a live guide: keep it, but as an unpublished draft.
          data._status = 'draft'
        } else if (reviewStatus !== 'approved') {
          throw new ValidationError({
            collection: 'guides',
            errors: [{ path: 'reviewStatus', message: 'راهنما پیش از تأیید وکیل منتشر نمی‌شود. وضعیت بازبینی باید «تأییدشده» باشد.' }],
            req,
          })
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'title', label: 'عنوان', type: 'text', required: true },
    slugField,
    { name: 'service', label: 'خدمت', type: 'relationship', relationTo: 'services', required: true, admin: { position: 'sidebar' } },
    { name: 'excerpt', label: 'خلاصه', type: 'textarea', required: true },
    { name: 'body', label: 'متن', type: 'richText', required: true, editor: guideEditor },
    {
      name: 'reviewStatus',
      label: 'وضعیت بازبینی',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'پیش‌نویس', value: 'draft' },
        { label: 'در انتظار بازبینی', value: 'inReview' },
        { label: 'تأییدشده', value: 'approved' },
      ],
      admin: { position: 'sidebar', description: 'فقط وکیل یا مدیر می‌تواند «تأییدشده» را انتخاب کند.' },
      hooks: {
        // A copy is new content: it needs its own review.
        beforeDuplicate: [() => 'draft'],
        beforeChange: [
          ({ value, previousValue, req }) => {
            // Server code without a user (seed, scripts) is trusted; logged-in non-lawyers are not.
            if (value === 'approved' && previousValue !== 'approved' && req.user && !hasRole(req, 'admin', 'lawyer')) {
              throw new ValidationError({
                collection: 'guides',
                errors: [{ path: 'reviewStatus', message: 'فقط وکیل یا مدیر می‌تواند راهنما را تأیید کند.' }],
                req,
              })
            }
            return value
          },
        ],
      },
    },
    { name: 'reviewer', label: 'وکیل بازبین', type: 'relationship', relationTo: 'lawyers', admin: { position: 'sidebar' } },
    {
      name: 'reviewedAt',
      label: 'تاریخ بازبینی',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    { name: 'readingMinutes', label: 'زمان مطالعه (دقیقه)', type: 'number', min: 1, admin: { position: 'sidebar' } },
    {
      name: 'coverStyle',
      label: 'طرح جلد',
      type: 'select',
      required: true,
      defaultValue: 'generic',
      options: [
        { label: 'رهن', value: 'mortgage' },
        { label: 'وکالت‌نامه', value: 'attorney' },
        { label: 'قرارداد', value: 'contract' },
        { label: 'عمومی', value: 'generic' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'coverImage',
      label: 'تصویر جلد',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar', description: 'نسبت ۲ به ۱ (مثلاً ۱۲۸۰×۶۴۰). اگر خالی بماند، «طرح جلد» نمایش داده می‌شود.' },
    },
  ],
}

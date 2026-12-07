import type { CollectionConfig } from 'payload'

import { admins, adminsField, hasRole } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'کاربر', plural: 'کاربران' },
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'role'] },
  auth: true,
  access: {
    admin: ({ req }) => hasRole(req, 'admin', 'editor', 'lawyer'),
    create: admins,
    delete: admins,
    read: ({ req }) => hasRole(req, 'admin') || (req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => hasRole(req, 'admin') || (req.user ? { id: { equals: req.user.id } } : false),
  },
  hooks: {
    beforeChange: [
      // The first account (created on /admin's first-register screen) must be able to manage users.
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'role',
      label: 'نقش',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'مدیر', value: 'admin' },
        { label: 'نویسنده', value: 'editor' },
        { label: 'وکیل', value: 'lawyer' },
      ],
      access: { create: adminsField, update: adminsField },
      saveToJWT: true,
    },
  ],
}

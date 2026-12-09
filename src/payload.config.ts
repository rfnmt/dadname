import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig, type Field } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Faqs } from './collections/Faqs'
import { Guides } from './collections/Guides'
import { Lawyers } from './collections/Lawyers'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Packages } from './collections/Packages'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { adminsOrEditors, anyone } from './access/roles'
import { Checklist } from './globals/Checklist'
import { Footer } from './globals/Footer'
import { HomePage } from './globals/HomePage'
import { Navigation } from './globals/Navigation'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const seo = seoPlugin({
  collections: ['services', 'guides'],
  globals: ['homePage'],
  uploadsCollection: 'media',
})

// Served as 301s by src/proxy.ts. The plugin ships no Persian, so the labels are set here.
const redirects = redirectsPlugin({
  collections: ['services', 'guides'],
  overrides: {
    labels: { singular: 'تغییر مسیر', plural: 'تغییر مسیرها' },
    admin: { group: 'صفحه‌ها و تنظیمات', useAsTitle: 'from' },
    access: { read: anyone, create: adminsOrEditors, update: adminsOrEditors, delete: adminsOrEditors },
    fields: ({ defaultFields }) =>
      defaultFields.map((field): Field => {
        if (!('name' in field)) return field
        if (field.name === 'from')
          return { ...field, label: 'از نشانی', admin: { description: 'مسیر قدیمی، مثلاً /guides/old-slug' } } as Field
        if (field.name !== 'to' || field.type !== 'group') return field
        const labels: Record<string, string> = { type: 'نوع مقصد', reference: 'صفحه مقصد', url: 'نشانی مقصد' }
        return {
          ...field,
          fields: field.fields.map((f) => {
            if (!('name' in f)) return f
            if (f.name === 'type' && f.type === 'radio')
              return { ...f, label: labels.type, options: [{ label: 'صفحه سایت', value: 'reference' }, { label: 'نشانی دلخواه', value: 'custom' }] }
            return { ...f, label: labels[f.name] ?? f.label }
          }),
        } as typeof field
      }),
  },
})

// Media files go to Hamravesh's S3-compatible object storage under S3_PREFIX/ when S3_BUCKET is set;
// without it (local dev, tests) they stay on disk in /media. Files are still served through /api/media/file/.
const media = s3Storage({
  enabled: Boolean(process.env.S3_BUCKET),
  // Keeps the plugin's `prefix` column in the schema whether or not S3 is configured, so migrations match everywhere.
  alwaysInsertFields: true,
  collections: { media: { prefix: process.env.S3_PREFIX || 'dadname' } },
  bucket: process.env.S3_BUCKET || '',
  config: {
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION || 'us-east-1',
    // Most non-AWS S3 services need bucket-in-path URLs.
    forcePathStyle: true,
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
  },
})

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Services, Packages, Guides, Faqs, Lawyers, Leads, Media, Users],
  globals: [HomePage, Navigation, Footer, SiteSettings, Checklist],
  i18n: {
    fallbackLanguage: 'fa',
    supportedLanguages: { fa },
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Tests turn push off and run the migrations, so a schema change without `migrate:create` fails verify.
    push: process.env.PAYLOAD_DB_PUSH !== 'false',
    // Production runs pending migrations when Payload starts; dev keeps schema push.
    prodMigrations: migrations,
  }),
  sharp,
  // Lead-alert fallback when Telegram fails (src/lib/leadAlert.ts). Without SMTP_HOST, Payload only logs emails.
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || '',
        defaultFromName: 'دادنامه',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
          // Nodemailer waits minutes by default; the lead request waits on this.
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 10_000,
        },
      })
    : undefined,
  plugins: [
    media,
    redirects,
    async (config) => {
      const out = await seo(config)
      // The plugin hard-codes the English group label "SEO"; the admin is Persian only.
      for (const entity of [...(out.collections ?? []), ...(out.globals ?? [])]) {
        for (const field of entity.fields) if ('name' in field && field.name === 'meta') field.label = 'سئو'
      }
      return out
    },
  ],
})

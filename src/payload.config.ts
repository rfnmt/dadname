import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig } from 'payload'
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

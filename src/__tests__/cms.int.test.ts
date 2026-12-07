// @vitest-environment node
// Integration tests: access rules and the seed, against the dadname_test database (scripts/test-db.sh).
import type { Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

process.env.DATABASE_URI = 'postgres://postgres:postgres@127.0.0.1:5432/dadname_test'
process.env.PAYLOAD_SECRET = 'test-secret'
process.env.PAYLOAD_DB_PUSH = 'false'

let payload: Payload
let serviceId: number

// Payload's ValidationError keeps the field messages (shown in the admin) under data.errors.
const fieldError = (promise: Promise<unknown>) =>
  promise.then(
    () => '',
    (error: { data?: { errors?: { message: string }[] } }) => error.data?.errors?.[0]?.message ?? String(error),
  )

const user = async (email: string, role: 'admin' | 'editor' | 'lawyer') => {
  const doc = await payload.create({ collection: 'users', data: { email, password: 'test-pass-123', role } })
  return { ...doc, collection: 'users' as const }
}

const draftGuide = (slug: string) =>
  payload.create({
    collection: 'guides',
    draft: true,
    data: {
      title: 'راهنمای آزمایشی',
      slug,
      service: serviceId,
      excerpt: 'خلاصه',
      body: {
        root: {
          type: 'root',
          version: 1,
          direction: 'rtl',
          format: '',
          indent: 0,
          children: [
            {
              type: 'paragraph',
              version: 1,
              direction: 'rtl',
              format: '',
              indent: 0,
              textFormat: 0,
              textStyle: '',
              children: [{ type: 'text', version: 1, text: 'متن', detail: 0, format: 0, mode: 'normal', style: '' }],
            },
          ],
        },
      },
      _status: 'draft',
    },
  })

beforeAll(async () => {
  const { getPayload } = await import('payload')
  const { default: config } = await import('../payload.config')
  // scripts/test-db.sh built the schema from src/migrations, so a field change without a migration fails here.
  payload = await getPayload({ config })
}, 120_000)

afterAll(async () => {
  await payload?.destroy()
})

describe('users', () => {
  it('makes the first account an admin', async () => {
    const first = await payload.create({ collection: 'users', data: { email: 'owner@test.local', password: 'test-pass-123', role: 'editor' } })
    expect(first.role).toBe('admin')
  })
})

describe('seed', () => {
  it('is idempotent', async () => {
    const { seed } = await import('../seed/seed')
    await seed(payload)
    const counts = async () =>
      Promise.all((['services', 'packages', 'faqs', 'guides', 'lawyers'] as const).map((c) => payload.count({ collection: c }).then((r) => r.totalDocs)))
    const once = await counts()
    await seed(payload)
    expect(await counts()).toEqual(once)
    expect(once).toEqual([4, 4, 7, 5, 1])
    serviceId = (await payload.find({ collection: 'services', where: { slug: { equals: 'real-estate' } } })).docs[0].id
  }, 120_000)
})

describe('leads', () => {
  it('refuses an anonymous GET /api/leads', async () => {
    const { REST_GET } = await import('@payloadcms/next/routes')
    const { default: config } = await import('../payload.config')
    const res = await REST_GET(config)(new Request('http://localhost/api/leads'), {
      params: Promise.resolve({ slug: ['leads'] }),
    })
    expect(res.status).toBe(403)
  })

  it('refuses editors too', async () => {
    const editor = await user('lead-editor@test.local', 'editor')
    await expect(payload.find({ collection: 'leads', overrideAccess: false, user: editor })).rejects.toThrow()
  })
})

describe('guides', () => {
  it('hides drafts from anonymous readers', async () => {
    const guide = await draftGuide('draft-hidden')
    for (const draft of [false, true]) {
      const found = await payload.find({ collection: 'guides', draft, overrideAccess: false, where: { id: { equals: guide.id } } })
      expect(found.docs).toHaveLength(0)
    }
  })

  it('refuses to publish an unapproved guide', async () => {
    const guide = await draftGuide('not-approved')
    expect(await fieldError(payload.update({ collection: 'guides', id: guide.id, data: { _status: 'published' } }))).toMatch(/تأیید وکیل/)
  })

  it('does not let an editor approve', async () => {
    const editor = await user('editor@test.local', 'editor')
    const guide = await draftGuide('editor-approve')
    expect(
      await fieldError(
        payload.update({ collection: 'guides', id: guide.id, overrideAccess: false, user: editor, data: { reviewStatus: 'approved' } }),
      ),
    ).toMatch(/فقط وکیل یا مدیر/)
  })

  it('lets a lawyer approve, after which the guide can be published and read', async () => {
    const lawyer = await user('lawyer@test.local', 'lawyer')
    const guide = await draftGuide('lawyer-approve')
    await payload.update({ collection: 'guides', id: guide.id, overrideAccess: false, user: lawyer, data: { reviewStatus: 'approved' } })
    await payload.update({ collection: 'guides', id: guide.id, data: { _status: 'published' } })
    const found = await payload.find({ collection: 'guides', overrideAccess: false, where: { id: { equals: guide.id } } })
    expect(found.docs).toHaveLength(1)

    // Changing a live guide while marking it unapproved must not reach the public version.
    expect(
      await fieldError(payload.update({ collection: 'guides', id: guide.id, overrideAccess: false, user: lawyer, data: { reviewStatus: 'draft', excerpt: 'تغییر' } })),
    ).toMatch(/تأیید وکیل/)

    // A copy of an approved guide starts unreviewed.
    const copy = await payload.duplicate({ collection: 'guides', id: guide.id, data: { slug: 'lawyer-approve-copy' } })
    expect(copy.reviewStatus).toBe('draft')
    const publicCopy = await payload.find({ collection: 'guides', overrideAccess: false, where: { id: { equals: copy.id } } })
    expect(publicCopy.docs).toHaveLength(0)
  })

  it('serves drafts on the site only to a logged-in preview user (findGuide)', async () => {
    const { findGuide } = await import('../lib/guides')
    const editor = await user('preview@test.local', 'editor')

    await draftGuide('preview-draft')
    expect(await findGuide(payload, 'preview-draft')).toBeNull()
    expect((await findGuide(payload, 'preview-draft', editor))?.slug).toBe('preview-draft')

    // A live guide with a newer unpublished draft: visitors keep the published text.
    const live = await draftGuide('preview-live')
    await payload.update({ collection: 'guides', id: live.id, data: { reviewStatus: 'approved', _status: 'published' } })
    await payload.update({ collection: 'guides', id: live.id, draft: true, data: { excerpt: 'متن تازه' } })
    expect((await findGuide(payload, 'preview-live'))?.excerpt).toBe('خلاصه')
    expect((await findGuide(payload, 'preview-live', editor))?.excerpt).toBe('متن تازه')
  })
})

describe('packages', () => {
  it('rejects a second featured package for the same service', async () => {
    expect(
      await fieldError(
        payload.create({
          collection: 'packages',
          data: { service: serviceId, name: 'بسته دوم', summary: 'آزمایشی', priceMillionToman: 1, turnaround: '۱ روز', featured: true },
        }),
      ),
    ).toMatch(/یک بسته پیشنهادی دارد/)
  })

  it('checks the featured flag on update too, but not against the package itself', async () => {
    const pkgs = await payload.find({ collection: 'packages', where: { service: { equals: serviceId } }, sort: 'order' })
    const featured = pkgs.docs.find((p) => p.featured)!
    const other = pkgs.docs.find((p) => !p.featured)!
    expect(await fieldError(payload.update({ collection: 'packages', id: featured.id, data: { summary: featured.summary } }))).toBe('')
    expect(await fieldError(payload.update({ collection: 'packages', id: other.id, data: { featured: true } }))).toMatch(/یک بسته پیشنهادی دارد/)
  })
})

describe('waitlist action', () => {
  const form = (fields: Record<string, string | string[]>) => {
    const fd = new FormData()
    for (const [k, v] of Object.entries(fields)) for (const x of [v].flat()) fd.append(k, x)
    return fd
  }
  const family = async () => (await payload.find({ collection: 'services', where: { slug: { equals: 'family' } } })).docs[0]
  const leads = async () => (await payload.find({ collection: 'leads', where: { type: { equals: 'waitlist' } }, sort: '-createdAt' })).docs

  it('rejects a contact that is neither a mobile nor an email, in Persian', async () => {
    const { joinWaitlist } = await import('../app/(frontend)/(site)/services/[slug]/actions')
    const res = await joinWaitlist({ status: 'idle' }, form({ service: String((await family()).id), contact: '12345' }))
    expect(res).toEqual({ status: 'error', errors: { contact: expect.stringMatching(/موبایل/) } })
  })

  it('refuses services that are not coming soon', async () => {
    const { joinWaitlist } = await import('../app/(frontend)/(site)/services/[slug]/actions')
    const before = (await leads()).length
    const res = await joinWaitlist({ status: 'idle' }, form({ service: String(serviceId), contact: '09121234567' }))
    expect(res.status).toBe('error')
    expect(await leads()).toHaveLength(before)
  })

  it('saves a lead with a normalised mobile and only offered topics', async () => {
    const { joinWaitlist } = await import('../app/(frontend)/(site)/services/[slug]/actions')
    const service = await family()
    const before = (await leads()).length
    const res = await joinWaitlist(
      { status: 'idle' },
      form({ service: String(service.id), contact: '۰۹۱۲ ۱۲۳ ۴۵۶۷', topics: ['طلاق توافقی', 'طلاق توافقی', 'نامعتبر'] }),
    )
    expect(res).toEqual({ status: 'ok' })
    const all = await leads()
    expect(all).toHaveLength(before + 1)
    expect(all[0]).toMatchObject({ contact: '09121234567', status: 'new', details: { topics: ['طلاق توافقی'], contactKind: 'mobile' } })
    expect(typeof all[0].service === 'object' ? all[0].service?.id : all[0].service).toBe(service.id)
  })

  it('silently drops honeypot submissions', async () => {
    const { joinWaitlist } = await import('../app/(frontend)/(site)/services/[slug]/actions')
    const before = (await leads()).length
    const res = await joinWaitlist({ status: 'idle' }, form({ service: String((await family()).id), contact: 'a@b.co', website: 'spam' }))
    expect(res).toEqual({ status: 'ok' })
    expect(await leads()).toHaveLength(before)
  })
})

describe('checklist', () => {
  const form = (fields: Record<string, string>) => {
    const fd = new FormData()
    for (const [k, v] of Object.entries(fields)) fd.append(k, v)
    return fd
  }
  const leads = async () => (await payload.find({ collection: 'leads', where: { type: { equals: 'checklist' } }, sort: '-createdAt', depth: 0 })).docs
  // Tests write answers as a0…a9 (question position); the form names them by question id.
  const send = async (fields: Record<string, string>) => {
    const { sendChecklist } = await import('../app/(frontend)/(site)/checklist/actions')
    const { questions } = await payload.findGlobal({ slug: 'checklist', depth: 0 })
    const named = Object.entries(fields).map(([k, v]) => {
      const i = k.match(/^a(\d+)$/)?.[1]
      return [i === undefined ? k : `a-${questions?.[Number(i)]?.id}`, v]
    })
    return sendChecklist({ status: 'idle' }, form(Object.fromEntries(named)))
  }

  it('is seeded with the design’s 10 questions and both packages', async () => {
    const c = await payload.findGlobal({ slug: 'checklist', depth: 1 })
    expect(c.questions).toHaveLength(10)
    expect(c.questions?.[2]).toMatchObject({ text: 'فروشنده با وکالت‌نامه معامله می‌کند؟', goodAnswer: 'no' })
    expect([c.result.quickPackage, c.result.fullPackage].map((p) => typeof p === 'object' && p?.name)).toEqual(['بررسی سریع', 'گزارش کامل'])
  })

  it('rejects an invalid mobile in Persian and saves nothing', async () => {
    const before = (await leads()).length
    const res = await send({ mobile: '0212345678', a0: 'yes' })
    expect(res).toEqual({ status: 'error', errors: { mobile: expect.stringMatching(/موبایل/) } })
    expect(await leads()).toHaveLength(before)
  })

  it('needs at least one answer', async () => {
    expect(await send({ mobile: '09121234567', a0: 'maybe' })).toEqual({ status: 'error', errors: { form: expect.any(String) } })
  })

  it('saves a lead with answers, server-computed flags and the suggested package', async () => {
    // Q1 unknown, Q3 (good: no) yes, Q6 (good: no) no, Q10 no: 3 flags, so the full report.
    const res = await send({ mobile: '+98 912 123 4567', a0: 'unknown', a2: 'yes', a5: 'no', a9: 'no', a1: 'bogus', flags: 'ignored' })
    expect(res).toEqual({ status: 'ok' })
    const [lead] = await leads()
    const full = (await payload.find({ collection: 'packages', where: { name: { equals: 'گزارش کامل' } } })).docs[0]
    expect(lead).toMatchObject({
      contact: '09121234567',
      status: 'new',
      package: full.id,
      service: serviceId,
      details: {
        answers: [
          { question: 'اصل سند را دیده‌اید؟', answer: 'unknown' },
          { question: 'فروشنده با وکالت‌نامه معامله می‌کند؟', answer: 'yes' },
          { question: 'ملک ورثه‌ای است؟', answer: 'no' },
          { question: 'قرارداد را پیش از امضا یک وکیل خوانده است؟', answer: 'no' },
        ],
        flags: ['اصل سند دیده نشده', 'وکالت‌نامه باید بررسی شود', 'قرارداد بازبینی نشده'],
        suggest: 'full',
      },
    })
  })

  it('silently drops honeypot submissions', async () => {
    const before = (await leads()).length
    expect(await send({ mobile: '09121234567', a0: 'yes', website: 'spam' })).toEqual({ status: 'ok' })
    expect(await leads()).toHaveLength(before)
  })
})

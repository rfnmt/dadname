'use server'

import { ANSWERS, scoreChecklist, type Answer } from '@/lib/checklist'
import { getCms } from '@/lib/payload'
import { clientIp, isRateLimited, RATE_LIMIT_MESSAGE } from '@/lib/rateLimit'
import { normalizeMobile } from '@/lib/phone'

export type ChecklistState = { status: 'idle' | 'ok' } | { status: 'error'; errors: { mobile?: string; form?: string } }

/** Saves the visitor's checklist answers and mobile as a `leads` entry. Flags are recomputed from the CMS questions. */
export async function sendChecklist(_prev: ChecklistState, form: FormData): Promise<ChecklistState> {
  // Honeypot: people never see this field, bots fill it. Pretend it worked and save nothing.
  if (String(form.get('website') ?? '').trim()) return { status: 'ok' }
  if (isRateLimited(`checklist:${await clientIp()}`)) return { status: 'error', errors: { form: RATE_LIMIT_MESSAGE } }

  const mobile = normalizeMobile(String(form.get('mobile') ?? ''))
  if (!mobile) return { status: 'error', errors: { mobile: 'یک شماره موبایل درست وارد کنید، مثل ۰۹۱۲۱۲۳۴۵۶۷.' } }

  const cms = await getCms()
  const { questions, result } = await cms.findGlobal({ slug: 'checklist', overrideAccess: false, depth: 1 })
  const qs = questions ?? []
  // Keyed by question id, so an editor reordering questions can't shift a visitor's answers. Unknown values count as unanswered.
  const answers = qs.map((q) => {
    const v = form.get(`a-${q.id}`)
    return ANSWERS.includes(v as Answer) ? (v as Answer) : null
  })
  const score = scoreChecklist(qs.map((q) => q.goodAnswer), answers)
  if (score.answered === 0) return { status: 'error', errors: { form: 'دست‌کم به یک پرسش جواب دهید.' } }

  const pkg = score.suggest === 'full' ? result?.fullPackage : result?.quickPackage
  const suggested = typeof pkg === 'object' ? pkg : null
  await cms.create({
    collection: 'leads',
    data: {
      type: 'checklist',
      status: 'new',
      contact: mobile,
      package: suggested?.id,
      service: suggested && typeof suggested.service === 'number' ? suggested.service : undefined,
      details: {
        answers: qs.flatMap((q, i) => (answers[i] ? [{ question: q.text, answer: answers[i] }] : [])),
        flags: score.flagged.map((i) => qs[i].flagText),
        suggest: score.suggest,
      },
    },
  })
  return { status: 'ok' }
}

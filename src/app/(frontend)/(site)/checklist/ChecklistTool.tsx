'use client'

import { useActionState, useState } from 'react'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Notice } from '@/components/ui/Notice'
import { TextField } from '@/components/ui/TextField'
import { cx } from '@/lib/cx'
import { scoreChecklist, type Answer } from '@/lib/checklist'
import { toFa } from '@/lib/toFa'
import type { Checklist } from '@/payload-types'

import { sendChecklist, type ChecklistState } from './actions'

type Question = NonNullable<Checklist['questions']>[number]
type Copy = Omit<Checklist['result'], 'quickPackage' | 'fullPackage'>
type Pkg = { id: number; name: string } | null
type Props = { questions: Question[]; copy: Copy; quick: Pkg; full: Pkg }

const OPTIONS: [Answer, string][] = [
  ['yes', 'بله'],
  ['no', 'خیر'],
  ['unknown', 'نمی‌دانم'],
]

export function ChecklistTool({ questions, copy, quick, full }: Props) {
  const [answers, setAnswers] = useState<(Answer | null)[]>(() => questions.map(() => null))
  // Controlled, so React's form reset after the action doesn't wipe what the visitor typed.
  const [mobile, setMobile] = useState('')
  const [state, action, pending] = useActionState<ChecklistState, FormData>(sendChecklist, { status: 'idle' })

  const score = scoreChecklist(
    questions.map((q) => q.goodAnswer),
    answers,
  )
  const n = score.flagged.length
  const toneLabel = { neutral: copy.toneNone, success: copy.toneClear, warning: copy.toneSome, danger: copy.toneMany }[score.tone]
  const pkg = score.suggest === 'full' ? full : quick
  const errors = state.status === 'error' ? state.errors : {}

  return (
    <form action={action} noValidate className="grid items-start gap-6 md:grid-cols-3">
      <ol className="m-0 list-none overflow-hidden rounded-xl border border-line bg-surface p-0 md:col-span-2">
        {questions.map((q, i) => (
          <li key={q.id ?? i} className="flex flex-col gap-3 border-b border-line px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-pill bg-surface-sunken text-small font-bold">
                {toFa(i + 1)}
              </span>
              <span className="flex flex-col gap-1">
                <span id={`q${i}`} className="text-body font-semibold">
                  {q.text}
                </span>
                <span className="text-small text-ink-muted">{q.why}</span>
              </span>
            </div>
            <div role="radiogroup" aria-labelledby={`q${i}`} className="inline-flex shrink-0 self-start overflow-hidden rounded-md border-2 border-line-strong sm:self-auto">
              {OPTIONS.map(([value, label]) => {
                const on = answers[i] === value
                return (
                  <label
                    key={value}
                    className={cx(
                      'inline-flex min-h-control-height cursor-pointer items-center justify-center border-s border-line px-4 text-body first:border-s-0',
                      'focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-focus',
                      on ? 'bg-primary font-bold text-on-primary' : 'bg-surface font-medium text-ink hover:bg-surface-sunken',
                    )}
                  >
                    <input
                      type="radio"
                      name={`a-${q.id}`}
                      value={value}
                      checked={on}
                      onChange={() => setAnswers((a) => a.map((x, j) => (j === i ? value : x)))}
                      className="sr-only"
                    />
                    {label}
                  </label>
                )
              })}
            </div>
          </li>
        ))}
      </ol>

      <aside className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-5 shadow-md md:sticky md:top-9">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-small text-ink-muted">
            <span>پاسخ داده‌اید</span>
            <span className="font-bold text-ink">
              {toFa(score.answered)} از {toFa(questions.length)}
            </span>
          </div>
          <div aria-hidden="true" className="h-2 overflow-hidden rounded-pill bg-surface-sunken">
            <span
              className="block h-full rounded-pill bg-accent transition-all motion-reduce:transition-none"
              style={{ width: `${questions.length ? (score.answered / questions.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div aria-live="polite" className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <Badge tone={score.tone} className="self-start">
              {toneLabel}
            </Badge>
            <p className="m-0 text-h3 font-extrabold">{n === 0 ? copy.headlineClear : copy.headlineFlags.replace('{n}', toFa(n))}</p>
          </div>
          {n > 0 && (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {score.flagged.map((i) => (
                <li key={i} className="flex items-start gap-2 text-body">
                  <Icon name="alert" size={18} className="mt-1 shrink-0 text-warning" />
                  {questions[i].flagText}
                </li>
              ))}
            </ul>
          )}
          {pkg && (
            <div className="flex flex-col gap-1 rounded-md bg-accent-soft px-4 py-3">
              <span className="text-caption font-semibold text-accent-ink">پیشنهاد ما</span>
              <span className="text-body font-bold">{pkg.name}</span>
              <span className="text-small text-ink-muted">{score.suggest === 'full' ? copy.fullWhy : copy.quickWhy}</span>
            </div>
          )}
        </div>

        {state.status === 'ok' ? (
          <div role="status">
            <Notice tone="info" title={copy.sentTitle}>
              {copy.sentText}
            </Notice>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <TextField
              name="mobile"
              type="tel"
              autoComplete="tel"
              label={copy.contactLabel}
              hint={copy.contactHint}
              inputDir="ltr"
              placeholder="0912 000 0000"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              error={errors.mobile}
            />
            {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
            <div aria-hidden="true" className="hidden">
              <label>
                وب‌سایت
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {errors.form && (
              <p role="alert" className="m-0 text-small text-danger">
                {errors.form}
              </p>
            )}
            <Button type="submit" block disabled={pending}>
              {copy.sendLabel}
            </Button>
            {pkg && (
              <Button variant="secondary" block href={`/order?package=${pkg.id}`}>
                {copy.orderLabel} {pkg.name}
              </Button>
            )}
          </div>
        )}
        <p className="m-0 text-caption text-ink-muted">{copy.disclaimer}</p>
      </aside>
    </form>
  )
}

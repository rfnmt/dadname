'use client'

import { useActionState, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { TextField } from '@/components/ui/TextField'

import { joinWaitlist, type WaitlistState } from './actions'

export interface WaitlistCopy {
  heading?: string | null
  intro?: string | null
  topicsLabel?: string | null
  contactLabel?: string | null
  submitLabel?: string | null
  successTitle?: string | null
  successText?: string | null
  resetLabel?: string | null
}

type Props = { serviceId: number; topics: string[]; copy: WaitlistCopy }

export function WaitlistForm(props: Props) {
  // «ثبت دوباره» remounts the form, so its action state starts fresh instead of showing the last result.
  const [round, setRound] = useState(0)
  return <Form key={round} {...props} onReset={() => setRound((r) => r + 1)} />
}

function Form({ serviceId, topics, copy, onReset }: Props & { onReset: () => void }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: 'idle' })
  const [picked, setPicked] = useState<string[]>([])
  // Controlled, so React's form reset after the action doesn't wipe what the visitor typed.
  const [contact, setContact] = useState('')

  if (state.status === 'ok') {
    return (
      <div role="status" className="flex flex-col items-start gap-3">
        <span className="inline-flex size-7 items-center justify-center rounded-pill bg-success-soft text-success">
          <Icon name="check" size={26} />
        </span>
        <h2 className="m-0 text-h3">{copy.successTitle}</h2>
        {copy.successText && <p className="m-0 text-body text-ink-muted">{copy.successText}</p>}
        {copy.resetLabel && (
          <Button variant="secondary" onClick={onReset}>
            {copy.resetLabel}
          </Button>
        )}
      </div>
    )
  }

  const errors = state.status === 'error' ? state.errors : {}
  return (
    <form
      action={action}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="flex flex-col gap-2">
        {copy.heading && <h2 className="m-0 text-h3">{copy.heading}</h2>}
        {copy.intro && <p className="m-0 text-body text-ink-muted">{copy.intro}</p>}
      </div>
      <input type="hidden" name="service" value={serviceId} />
      {topics.length > 0 && (
        <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
          {copy.topicsLabel && <legend className="mb-3 p-0 text-label">{copy.topicsLabel}</legend>}
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => {
              const on = picked.includes(t)
              return (
                <label
                  key={t}
                  className={
                    on
                      ? 'focus-within:outline-focus inline-flex min-h-control-height cursor-pointer items-center rounded-md border-2 border-primary bg-primary px-4 text-body font-medium text-on-primary focus-within:outline-2 focus-within:outline-offset-2'
                      : 'focus-within:outline-focus inline-flex min-h-control-height cursor-pointer items-center rounded-md border-2 border-line-strong bg-surface px-4 text-body font-medium text-ink focus-within:outline-2 focus-within:outline-offset-2'
                  }
                >
                  <input
                    type="checkbox"
                    name="topics"
                    value={t}
                    checked={on}
                    onChange={() => setPicked(on ? picked.filter((x) => x !== t) : [...picked, t])}
                    className="sr-only"
                  />
                  {t}
                </label>
              )
            })}
          </div>
        </fieldset>
      )}
      <TextField
        name="contact"
        label={copy.contactLabel ?? 'موبایل یا ایمیل'}
        required
        inputDir="ltr"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="0912 000 0000"
        error={errors.contact}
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
      <Button type="submit" block size="lg" disabled={pending}>
        {copy.submitLabel ?? 'ثبت'}
      </Button>
    </form>
  )
}

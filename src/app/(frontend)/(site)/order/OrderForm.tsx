'use client'

import { useActionState, useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Notice } from '@/components/ui/Notice'
import { Steps } from '@/components/ui/Steps'
import { TextField } from '@/components/ui/TextField'
import { cx } from '@/lib/cx'
import { faNumber, toFa } from '@/lib/toFa'
import type { Package } from '@/payload-types'

import { placeOrder, type OrderState } from './actions'
import { PROPERTY_TYPES, STAGES } from './options'

type Pkg = Pick<Package, 'id' | 'name' | 'summary' | 'priceMillionToman' | 'turnaround'>
type Props = { packages: Pkg[]; initial: number }

const price = (p: Pkg) => `${faNumber(p.priceMillionToman)} میلیون تومان`
const CARD = 'flex flex-col gap-5 rounded-xl border border-line bg-surface p-5 shadow-md md:p-6'

export function OrderForm(props: Props) {
  // «بازگشت به فرم» remounts the form, so its action state starts fresh.
  const [round, setRound] = useState(0)
  return <Form key={round} {...props} onAgain={() => setRound((r) => r + 1)} />
}

function Form({ packages, initial, onAgain }: Props & { onAgain: () => void }) {
  const [state, action, pending] = useActionState<OrderState, FormData>(placeOrder, { status: 'idle' })
  // Controlled, so React's form reset after the action doesn't wipe what the visitor chose or typed.
  const [pkgId, setPkgId] = useState(initial)
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0])
  const [stage, setStage] = useState(STAGES[1])
  const [fields, setFields] = useState({ city: '', deadline: '', notes: '', fullname: '', mobile: '' })
  const [agree, setAgree] = useState(false)
  const sel = packages.find((p) => p.id === pkgId) ?? packages[0]
  const errors = state.status === 'error' ? state.errors : {}
  const bind = (name: keyof typeof fields) => ({
    name,
    value: fields[name],
    onChange: (e: { target: { value: string } }) => setFields((f) => ({ ...f, [name]: e.target.value })),
  })

  if (state.status === 'ok') {
    return (
      <div role="status" className={cx(CARD, 'mx-auto mt-5 max-w-measure md:p-8')}>
        <span className="inline-flex size-8 items-center justify-center rounded-pill bg-success-soft text-success">
          <Icon name="check" size={30} />
        </span>
        <h2 className="m-0 text-h2">سفارش شما ثبت شد</h2>
        <p className="m-0 text-body-lg text-ink-muted">
          {state.trackingCode && (
            <>
              شماره پیگیری: <strong className="text-ink">{toFa(state.trackingCode)}</strong>.{' '}
            </>
          )}
          کارشناس دادنامه تا یک ساعت کاری بعد با شماره شما تماس می‌گیرد.
        </p>
        <Steps
          steps={[
            { title: 'تماس کارشناس', text: 'جزئیات را تأیید و فهرست مدارک را ارسال می‌کنیم.' },
            { title: 'پرداخت و بارگذاری', text: 'لینک پرداخت و بارگذاری امن مدارک برایتان می‌آید.' },
            { title: 'دریافت گزارش', text: `${state.turnaround || sel.turnaround} پس از دریافت مدارک کامل.` },
          ]}
        />
        <div className="flex flex-wrap gap-3">
          <Button href={`/guides/${encodeURIComponent('ملک-در-رهن-بانک')}`} variant="secondary">
            در این فاصله: راهنمای استعلام رهن
          </Button>
          <Button variant="ghost" onClick={onAgain}>
            بازگشت به فرم
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="grid items-start gap-6 md:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-5 md:col-span-2">
        <Step n={1} title="بسته را انتخاب کنید" error={errors.package}>
          <div className="grid gap-3 sm:grid-cols-2">
            {packages.map((p) => (
              <label
                key={p.id}
                className={cx(
                  'flex cursor-pointer items-start gap-3 rounded-lg border-2 bg-surface px-4 py-4',
                  'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus',
                  p.id === pkgId ? 'border-primary' : 'border-line',
                )}
              >
                <input
                  type="radio"
                  name="package"
                  value={p.id}
                  checked={p.id === pkgId}
                  onChange={() => setPkgId(p.id)}
                  className="mt-1 size-5 shrink-0 accent-primary"
                />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex justify-between gap-2 text-body font-bold">
                    <span>{p.name}</span>
                    <span className="whitespace-nowrap">{price(p)}</span>
                  </span>
                  <span className="text-small text-ink-muted">{p.summary}</span>
                </span>
              </label>
            ))}
          </div>
        </Step>

        <Step n={2} title="درباره ملک">
          <Chips label="نوع ملک" name="propertyType" options={PROPERTY_TYPES} value={propertyType} onChange={setPropertyType} error={errors.propertyType} />
          <Chips label="در چه مرحله‌ای هستید؟" name="stage" options={STAGES} value={stage} onChange={setStage} error={errors.stage} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="شهر و محله" required placeholder="مثلاً تهران، نیاوران" error={errors.city} {...bind('city')} />
            <TextField label="تا کی باید تصمیم بگیرید؟" placeholder="مثلاً تا پنج‌شنبه" hint="اگر عجله دارید، اولویت می‌دهیم." {...bind('deadline')} />
          </div>
          <TextField
            label="چیزی که نگرانتان کرده (اختیاری)"
            multiline
            maxLength={2000}
            placeholder="مثلاً: فروشنده می‌گوید سند در رهن بانک است ولی به‌زودی آزاد می‌شود."
            {...bind('notes')}
          />
        </Step>

        <Step n={3} title="اطلاعات تماس">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="نام و نام خانوادگی" required autoComplete="name" error={errors.fullname} {...bind('fullname')} />
            <TextField
              label="شماره موبایل"
              required
              type="tel"
              autoComplete="tel"
              inputDir="ltr"
              placeholder="0912 000 0000"
              hint="کارشناس از این شماره تماس می‌گیرد."
              error={errors.mobile}
              {...bind('mobile')}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="flex cursor-pointer items-start gap-3 text-body">
              <input
                type="checkbox"
                name="agree"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                aria-invalid={errors.agree ? true : undefined}
                className="mt-1 size-5 shrink-0 accent-primary"
              />
              <span>
                با <a href="/terms">شرایط خدمت و حدود مسئولیت گزارش</a> موافقم.
              </span>
            </label>
            {errors.agree && <p className="m-0 text-small text-danger">{errors.agree}</p>}
          </div>
          <Notice tone="info">
            مدارک را بعد از تماس، از طریق لینک امن بارگذاری می‌کنید. مدارک رمزنگاری‌شده و روی سرور داخل ایران نگهداری می‌شوند.
          </Notice>
          {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
          <div aria-hidden="true" className="hidden">
            <label>
              وب‌سایت
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </Step>
      </div>

      <aside aria-live="polite" className={cx(CARD, 'gap-4 md:sticky md:top-9')}>
        <span className="text-small font-semibold text-ink-muted">خلاصه سفارش</span>
        <div className="flex items-baseline justify-between gap-3 text-h3 font-extrabold">
          <span>{sel.name}</span>
          <span className="whitespace-nowrap">{price(sel)}</span>
        </div>
        <dl className="m-0 flex flex-col gap-2 border-t border-line pt-4 text-body">
          <Row term="زمان تحویل">{sel.turnaround}</Row>
          <Row term="نوع ملک">{propertyType}</Row>
          <Row term="مرحله">{stage}</Row>
          <Row term="پرداخت">پس از تماس کارشناس</Row>
        </dl>
        {errors.form && (
          <p role="alert" className="m-0 text-small text-danger">
            {errors.form}
          </p>
        )}
        <Button type="submit" block size="lg" disabled={!agree || pending}>
          ثبت سفارش
        </Button>
        <span className="text-caption text-ink-muted">ثبت سفارش تعهد پرداخت نیست. تا یک ساعت کاری بعد تماس می‌گیریم.</span>
      </aside>
    </form>
  )
}

function Step({ n, title, error, children }: { n: number; title: string; error?: string; children: ReactNode }) {
  return (
    <fieldset className={cx(CARD, 'm-0 min-w-0')}>
      <legend className="contents">
        <span className="flex items-center gap-3 text-h3 font-bold">
          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-pill bg-primary text-body font-extrabold text-on-primary">
            {toFa(n)}
          </span>
          {title}
        </span>
      </legend>
      {children}
      {error && <p className="m-0 text-small text-danger">{error}</p>}
    </fieldset>
  )
}

/** Single-choice chips: native radios, so arrow keys work and the value posts with the form. */
function Chips(props: { label: string; name: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
      <legend className="mb-3 p-0 text-label">{props.label}</legend>
      <div className="flex flex-wrap gap-2">
        {props.options.map((o) => (
          <label
            key={o}
            className={cx(
              'inline-flex min-h-control-height cursor-pointer items-center rounded-md border-2 px-4 text-body font-medium',
              'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus',
              props.value === o ? 'border-primary bg-primary text-on-primary' : 'border-line-strong bg-surface text-ink',
            )}
          >
            <input type="radio" name={props.name} value={o} checked={props.value === o} onChange={() => props.onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {props.error && <p className="m-0 text-small text-danger">{props.error}</p>}
    </fieldset>
  )
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-muted">{term}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  )
}

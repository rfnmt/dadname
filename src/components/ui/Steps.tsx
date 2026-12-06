import { toFa } from '@/lib/toFa'
import { cx } from '@/lib/cx'

export interface StepsProps {
  steps: { title: string; text?: string }[]
  className?: string
}

export function Steps({ steps, className }: StepsProps) {
  return (
    <ol
      className={cx(
        'm-0 grid list-none gap-5 p-0 text-ink sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none',
        className,
      )}
    >
      {steps.map((s, i) => (
        <li key={i} className="flex flex-col gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-7 items-center justify-center rounded-pill bg-primary text-body-lg leading-none font-extrabold text-on-primary"
          >
            {toFa(i + 1)}
          </span>
          <div>
            <p className="m-0 text-body-lg font-bold">{s.title}</p>
            {s.text && <p className="m-0 text-body text-ink-muted">{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '@/lib/cx'

import { Icon } from './Icon'

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  /** Replaces the hint and marks the field invalid. */
  error?: string
  multiline?: boolean
  /** "ltr" for phone numbers, emails and national IDs. */
  inputDir?: 'rtl' | 'ltr'
}

export function TextField({ id, label, hint, error, multiline, inputDir, required, className, ...rest }: TextFieldProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const msgId = `${fieldId}-msg`
  const msg = error ?? hint
  const control = {
    id: fieldId,
    dir: inputDir,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': msg ? msgId : undefined,
    className: cx(
      'min-h-control-height rounded-md border-2 bg-surface px-4 py-2 text-body text-ink placeholder:text-ink-muted',
      'focus:border-focus focus:outline-2 focus:outline-offset-1 focus:outline-focus',
      error ? 'border-danger' : 'border-line-strong',
      multiline && 'resize-y',
    ),
  }

  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={fieldId} className="text-label text-ink">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {multiline ? (
        <textarea rows={4} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...control} />
      ) : (
        <input {...rest} {...control} />
      )}
      {msg && (
        <p id={msgId} className={cx('m-0 flex items-center gap-1 text-small', error ? 'text-danger' : 'text-ink-muted')}>
          {error && <Icon name="alert" size={16} />}
          {msg}
        </p>
      )}
    </div>
  )
}

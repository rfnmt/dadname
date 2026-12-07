import type { Payload } from 'payload'

export type AlertStatus = 'sent-telegram' | 'sent-email' | 'failed'

const TYPES: Record<string, string> = { order: 'سفارش', waitlist: 'فهرست انتظار', checklist: 'چک‌لیست' }

/** The alert body. Only type, name, contact and package: nothing else from the lead leaves the server. */
export function alertText(lead: { type: string; name?: string | null; contact: string }, packageName?: string | null) {
  // One line per value, so a visitor can't add fake lines with a newline in their name.
  const line = (v?: string | null) => v?.replace(/\s+/g, ' ').trim() || '—'
  return [
    `درخواست جدید: ${TYPES[lead.type] ?? lead.type}`,
    `نام: ${line(lead.name)}`,
    `تماس: ${line(lead.contact)}`,
    `بسته: ${line(packageName)}`,
  ].join('\n')
}

async function sendTelegram(text: string) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env
  if (!token || !chat) throw new Error('Telegram is not configured')
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text }),
    signal: AbortSignal.timeout(5000),
  })
  if (!res.ok) throw new Error(`Telegram answered ${res.status}`)
}

async function sendEmail(payload: Payload, text: string) {
  // Without SMTP, Payload's fallback adapter only logs the email; that must not count as sent.
  const to = process.env.ALERT_EMAIL_TO
  if (!process.env.SMTP_HOST || !to) throw new Error('Email is not configured')
  await payload.sendEmail({ to, subject: text.split('\n')[0], text })
}

/** Telegram first, then email. Never throws: a failed alert must not fail the lead. */
export async function sendLeadAlert(payload: Payload, text: string): Promise<AlertStatus> {
  try {
    await sendTelegram(text)
    return 'sent-telegram'
  } catch (error) {
    payload.logger.warn({ err: error }, 'Lead alert: Telegram failed, trying email')
  }
  try {
    await sendEmail(payload, text)
    return 'sent-email'
  } catch (error) {
    payload.logger.error({ err: error }, 'Lead alert: email failed too')
    return 'failed'
  }
}

type Lead = { id: number; type: string; name?: string | null; contact: string; package?: number | { id: number } | null }
const pending = new Set<Promise<void>>()

/** Waits for alerts still in flight. For tests. */
export const settleAlerts = () => Promise.all(pending)

/**
 * Sends the alert after the request and records `alertStatus` outside the create transaction.
 * The update retries until the insert is committed and visible. A failure here only logs; the lead is already saved.
 */
export function alertInBackground(payload: Payload, lead: Lead) {
  const job = (async () => {
    try {
      const pkgId = typeof lead.package === 'object' ? lead.package?.id : lead.package
      const pkg = pkgId ? await payload.findByID({ collection: 'packages', id: pkgId, depth: 0, disableErrors: true }) : null
      const alertStatus = await sendLeadAlert(payload, alertText(lead, pkg?.name))
      for (let attempt = 1; ; attempt++) {
        await new Promise((r) => setTimeout(r, attempt === 1 ? 50 : 1000))
        try {
          await payload.update({ collection: 'leads', id: lead.id, data: { alertStatus }, depth: 0 })
          return
        } catch (error) {
          if (attempt >= 5) throw error
        }
      }
    } catch (error) {
      payload.logger.error({ err: error, lead: lead.id }, 'Lead alert: could not record alertStatus')
    }
  })()
  pending.add(job)
  void job.finally(() => pending.delete(job))
}

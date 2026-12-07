---
id: T-007
title: Order form, leads and Telegram or email alerts
status: needs-me
risk: high
needs: review (high)
branch:
base:
---

## Spec

**Goal**: Visitors can place an order at `/order`, and every new lead (order, waitlist, checklist) reaches the team within a minute by Telegram, or by email when Telegram fails, without a lead ever being lost.

**Context**:
- Run after T-006 is done and merged. Reuse `src/lib/phone.ts` and the `leads` collection.
- Design: `Order.dc.html` (see `DESIGN.md`): three steps, an order summary, manual payment ("payment after the specialist's call"), and the confirmation state.
- Alerts: Telegram Bot API (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`). Fallback is email through `@payloadcms/email-nodemailer` over SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ALERT_EMAIL_TO`). No SMS and no Iranian messengers (`AGENTS.md`).
- In scope from `KNOWN_ISSUES.md`: KI-2, the email fallback part. Testing Telegram from Hamravesh stays for T-009.
- `zod` is approved for form validation.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [x] `.ai/bin/aiw verify` passes.
- [x] `/order` matches `Order.dc.html`. `?package=<id>` preselects a package; the summary updates as fields change; the agreement checkbox gates submit.
- [x] Submitting saves a `leads` entry (type order) with a snapshot of the package name and price at order time and a tracking code shown in the confirmation (`۱۴۰۵-xxxx` style, Persian digits). Server validation messages are in Persian; it has a honeypot and a simple per-IP rate limit (in-memory, marked with a `shortcut:` comment).
- [x] When any lead is created, an `afterChange` hook sends the alert after the lead is saved: Telegram first with a 5-second timeout, then email if Telegram fails. The lead records `alertStatus` (sent-telegram | sent-email | failed). A failed alert never fails or rolls back the lead.
- [x] Tests with mocked Telegram and SMTP cover: Telegram succeeds; Telegram fails and email is sent; both fail and the lead is kept with `alertStatus` failed; the alert text includes type, name, contact and package and leaves out anything else.
- [x] `.env.example` documents every new variable. No token or password is committed. KI-2 is updated to say only the Hamravesh reachability test remains.

**Out of scope**: online payment and eNamad; document upload; customer accounts; deployment (T-009).

**Stop and ask if**:
- The alert would need to include more personal data than type, name, contact and package.
- An SMTP provider or account has to be chosen. Ask the owner; don't sign up for anything.

## Questions

None.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>

## Log

- 2026-12-07: Started. Plan: (1) `leads` gets `trackingCode` and `alertStatus` + migration; (2) `afterChange` hook on create sends Telegram (5 s timeout) then email via `@payloadcms/email-nodemailer`, never throws; (3) shared in-memory per-IP rate limit used by all three lead actions (closes KI-13); (4) `/order` page + server action from `Order.dc.html`; (5) tests with mocked fetch and `payload.sendEmail`. Skipping `zod`: the action validates a handful of fields by hand like the existing actions.
- 2026-12-07: Review found the hook wrote to the DB inside the create transaction (a DB error could roll the lead back) and the rate limit trusted the client's leftmost X-Forwarded-For. Changed approach: tracking code is a virtual field; the alert and the `alertStatus` update run in the background after the request; the IP comes from X-Real-IP or the rightmost XFF entry. Verify PASS (107 tests). Stopped at handoff.

## Handoff

- **Result**: Done. `/order` saves orders, and every new lead alerts the team by Telegram, or by email if Telegram fails, without the alert being able to lose the lead.
- **Changes**:
  - `/order` from `Order.dc.html`: three steps, a live summary, the agree checkbox that gates submit, and the confirmation with a `۱۴۰۵-xxxx` tracking code. `?package=<id>` preselects a package and offers that package's service; with no id it offers real-estate.
  - The server action checks the honeypot and rate limit, then validates every field (Persian messages) and saves a `leads` entry of type order with a snapshot of package name, price and turnaround.
  - Any new lead (order, waitlist, checklist, admin) starts a background alert after the request: Telegram (5 s timeout), then SMTP through `@payloadcms/email-nodemailer`. The alert holds type, name, contact and package only. `alertStatus` is then written outside the create transaction, retrying until the insert is visible.
  - `trackingCode` is virtual (Jalali year + id), so nothing extra is written on create. The migration only adds `alert_status`.
  - All three lead forms share an in-memory per-IP limit (5 per 10 min, marked `shortcut:`). This closes KI-13.
- **Evidence**: `aiw verify` PASS (107 tests). Integration tests with mocked `fetch` and `payload.sendEmail`: Telegram ok; Telegram 502 → email; both fail → lead kept, `failed`; the `alertStatus` update throwing → lead kept and the code still shown; exact alert text; newline injection; validation; honeypot; rate limit with a spoofed leftmost XFF. Headless Chrome: desktop matches the design; layout fine at 500 px.
- **Assumptions**: page copy and property-type/stage lists are hard-coded from the design (not CMS-editable). The agree checkbox starts unticked (the design shows it ticked). The terms link goes to `/terms`, like the footer. `zod` not added. The tracking code reveals the lead count.
- **Look at**:
  - `src/lib/rateLimit.ts:26`: assumes Hamravesh's ingress sets X-Real-IP or appends to XFF. Confirm in T-009; behind a CDN this keys on the CDN's IP.
  - `src/lib/leadAlert.ts:63`: the background alert is lost if the process restarts mid-send (the lead itself is safe and shows no `alertStatus`).
- **Risk**: high. Schema change plus migration, a new dependency, a public form with personal data, and secrets in env.
- **Not done / follow-ups**: not verified: a real submit click in the browser, true 390 px width (headless minimum is ~500 px), real Telegram/SMTP delivery. No SMTP provider chosen (owner). `/terms` page does not exist. Dev DB has a leftover `tracking_code` column from schema push; harmless.

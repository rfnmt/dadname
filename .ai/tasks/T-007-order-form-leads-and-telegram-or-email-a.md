---
id: T-007
title: Order form, leads and Telegram or email alerts
status: needs-me
risk: high
needs: approve spec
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

- [ ] `.ai/bin/aiw verify` passes.
- [ ] `/order` matches `Order.dc.html`. `?package=<id>` preselects a package; the summary updates as fields change; the agreement checkbox gates submit.
- [ ] Submitting saves a `leads` entry (type order) with a snapshot of the package name and price at order time and a tracking code shown in the confirmation (`۱۴۰۵-xxxx` style, Persian digits). Server validation messages are in Persian; it has a honeypot and a simple per-IP rate limit (in-memory, marked with a `shortcut:` comment).
- [ ] When any lead is created, an `afterChange` hook sends the alert after the lead is saved: Telegram first with a 5-second timeout, then email if Telegram fails. The lead records `alertStatus` (sent-telegram | sent-email | failed). A failed alert never fails or rolls back the lead.
- [ ] Tests with mocked Telegram and SMTP cover: Telegram succeeds; Telegram fails and email is sent; both fail and the lead is kept with `alertStatus` failed; the alert text includes type, name, contact and package and leaves out anything else.
- [ ] `.env.example` documents every new variable. No token or password is committed. KI-2 is updated to say only the Hamravesh reachability test remains.

**Out of scope**: online payment and eNamad; document upload; customer accounts; deployment (T-009).

**Stop and ask if**:
- The alert would need to include more personal data than type, name, contact and package.
- An SMTP provider or account has to be chosen. Ask the owner; don't sign up for anything.

## Questions

None.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>

## Log

<agent: one line when you start, change approach, or stop>

## Handoff

<agent: fill in when verified and reviewed. 25 lines at most.>

- **Result**:
- **Changes**:
- **Evidence**:
- **Assumptions**:
- **Look at**:
- **Risk**:
- **Not done / follow-ups**:

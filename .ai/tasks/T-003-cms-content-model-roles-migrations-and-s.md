---
id: T-003
title: CMS content model, roles, migrations and seed data
status: needs-me
risk: high
needs: approve spec
branch:
base:
---

## Spec

**Goal**: Non-technical editors can manage all site content in Payload, with roles and a lawyer review step before guides go live, and the schema ships as migrations so a fresh production database can be created.

**Context**:
- Run after T-002 is done and merged (uses its Vitest setup).
- Code: `src/payload.config.ts`, `src/collections/`. Field needs come from what the designs show: read `DESIGN.md` and the artboards. Package prices and names come from `Docs/بیزنس پلن دیدبان ملک.md` (Persian).
- In scope from `KNOWN_ISSUES.md`: KI-7 (migrations).
- `@payloadcms/plugin-seo` is approved, to add meta fields now (T-008 renders the tags).
- Content model (decided; all labels in Persian):
  - `users`: add `role` (admin, editor, lawyer). Only admins manage users.
  - `services`: title, slug (unique), status (available | soon), icon (home, file-text, users, briefcase), shortDescription, heroTitle, heroIntro, checks[] (title, text), audiences[] (title, text), order.
  - `packages`: service, name, summary, priceMillionToman (decimal), turnaround, features[], featured, order. At most one featured package per service.
  - `lawyers`: name, title, licenseNumber (admins only), photo (optional).
  - `guides`: drafts and versions; title, slug, service, excerpt, body (Lexical), reviewer (lawyer), reviewedAt, readingMinutes, coverStyle (mortgage | attorney | contract | generic), reviewStatus (draft | inReview | approved). Only lawyers and admins can set approved; a guide can't be published unless approved.
  - `faqs`: question, answer, service (empty = general), order.
  - `leads`: type (order | waitlist | checklist), name, contact, service, package, details (JSON), status (new | contacted | closed), notes. No public read or write through the API; site code creates leads server-side.
  - Globals: `navigation` (links[], cta), `footer` (blurb, link columns, legal links), `siteSettings` (supportEmail, telegramHandle, workingHours), `homePage` (hero title and intro, section headings and intros as shown on `Main.dc.html`).

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [ ] `.ai/bin/aiw verify` passes. Integration tests run against a separate `dadname_test` database on the Docker Compose Postgres; `AGENTS.md` says Docker must be running for verify.
- [ ] The initial migration is committed under `src/migrations/`, and `src/payload-types.ts` is regenerated. The Docker image runs migrations before the server starts: `docker run` against an empty Postgres serves `/admin` with no manual step. KI-7 is moved to Fixed.
- [ ] `npm run seed` is idempotent (running it twice creates no duplicates). It loads the content shown in the designs: real estate (available) with its 8 checks, 4 audiences and 4 packages; contracts, family and business as soon; 3 guides; general and real-estate FAQs; navigation, footer, site settings, home page copy; one placeholder lawyer. Placeholders stay visibly marked (KI-6).
- [ ] Tests prove: an anonymous `GET /api/leads` is refused; an anonymous read of a draft guide returns nothing; publishing an unapproved guide fails; an editor can't set reviewStatus to approved; a second featured package for the same service fails validation.
- [ ] Every collection, field, option and validation message in the admin is in Persian.

**Out of scope**: frontend pages; alerts and email (T-007); media storage (KI-8, T-009); SEO tag rendering (T-008).

**Stop and ask if**:
- A design shows content that this model can't hold.
- A requirement needs a change to Payload's built-in auth beyond adding `role`.
- A migration would need hand-written SQL.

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

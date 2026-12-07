---
id: T-003
title: CMS content model, roles, migrations and seed data
status: done
risk: high
needs:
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

- [x] `.ai/bin/aiw verify` passes. Integration tests run against a separate `dadname_test` database on the Docker Compose Postgres; `AGENTS.md` says Docker must be running for verify.
- [x] The initial migration is committed under `src/migrations/`, and `src/payload-types.ts` is regenerated. The Docker image runs migrations before the server starts: `docker run` against an empty Postgres serves `/admin` with no manual step. KI-7 is moved to Fixed.
- [x] `npm run seed` is idempotent (running it twice creates no duplicates). It loads the content shown in the designs: real estate (available) with its 8 checks, 4 audiences and 4 packages; contracts, family and business as soon; 3 guides; general and real-estate FAQs; navigation, footer, site settings, home page copy; one placeholder lawyer. Placeholders stay visibly marked (KI-6).
- [x] Tests prove: an anonymous `GET /api/leads` is refused; an anonymous read of a draft guide returns nothing; publishing an unapproved guide fails; an editor can't set reviewStatus to approved; a second featured package for the same service fails validation.
- [x] Every collection, field, option and validation message in the admin is in Persian.

**Out of scope**: frontend pages; alerts and email (T-007); media storage (KI-8, T-009); SEO tag rendering (T-008).

**Stop and ask if**:
- A design shows content that this model can't hold.
- A requirement needs a change to Payload's built-in auth beyond adding `role`.
- A migration would need hand-written SQL.

## Questions

None.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>
- 2026-12-07 13:34: Approved. Logo stays Readex Pro (KI-4 closed). Owner fills real prices/contacts later; keep placeholders marked.

## Log

- 2026-12-07: started. Plan: access helpers + 6 collections + 4 globals with Persian labels; plugin-seo; initial migration with `prodMigrations`; create-only seed that imports `content/guides/*.md`; Vitest integration tests on a fresh `dadname_test`; docker run check on an empty DB.
- 2026-12-07: seed changed from upsert to create-only so a re-run never overwrites editors' work or resets approvals. Guide body gets the Lexical table feature because 3 of 5 drafts contain tables.
- 2026-12-07: verify PASS (33 tests); image migrates an empty DB on start, /admin 200, anonymous /api/leads 403. Next: independent review.
- 2026-12-07: review fixes: publish guard checks the effective status (PATCH on a live guide), copies start unreviewed and unpublished, seed only fills empty collections, tests build the schema from migrations (drift fails verify). Verify PASS, 33 tests. Handed off.
- 2026-12-07: owner asked for Vazirmatn in the admin too: `src/app/(payload)/custom.scss` sets `--font-body` to the site's self-hosted font file.

## Handoff

- **Result**: Done. The content model, roles, lawyer review gate, initial migration and seed are in. Verify passes (33 tests) and the image migrates an empty database by itself.
- **Changes**:
  - `src/collections/`: services, packages, guides (drafts), faqs, lawyers, leads; `src/globals/`: homePage, navigation, footer, siteSettings. All labels are Persian. `src/access/roles.ts` holds the admin/editor/lawyer rules.
  - Guides: only a lawyer or admin can set «تأییدشده». Publishing fails unless the guide is approved, including a PATCH on a live guide. A copy starts as an unreviewed draft.
  - `@payloadcms/plugin-seo` adds meta fields to services, guides and homePage. Its hard-coded "SEO" label is renamed «سئو» in `payload.config.ts`.
  - `src/migrations/`: initial migration. `prodMigrations` runs pending migrations when the server starts, so the Dockerfile is unchanged. KI-7 is fixed.
  - `npm run seed` loads the design content and imports all 5 drafts from `content/guides/` as unapproved drafts. It only fills empty collections, so a re-run never overwrites or re-adds anything.
  - `npm test` recreates `dadname_test` and builds it from the migrations (`scripts/test-db.sh`), so a field change without a migration fails verify (checked).
- **Evidence**: `aiw verify` PASS. `docker run` on an empty DB: migration ran, `/admin` 200, anonymous `/api/leads` 403, first-register user became admin. The seed run twice on dev gave the same counts (4 services, 4 packages, 7 FAQs, 5 guides, 1 lawyer). I fetched the admin create/edit pages and found no English except Payload's «API» tab.
- **Assumptions**: leads and siteSettings are admin-only. Added fields the designs show: services `heroNote` and `steps[]`, homePage `trustPoints`/`why`/`how`. Soon-service topics use `checks[]`. The design has no hero copy for contracts and business, so I wrote it. Prices are the design's figures (within the business plan's ranges). The guide editor has the Lexical table feature, because 3 drafts contain tables.
- **Look at**:
  - `src/collections/Guides.ts`: the publish and approval hooks.
  - `src/access/roles.ts` and `src/collections/Users.ts`: the first user becomes admin, and only admins can change roles.
  - `src/payload.config.ts`: `prodMigrations` and the `PAYLOAD_DB_PUSH` switch.
- **Risk**: high. This covers auth and access, a schema migration, and a new dependency (`plugin-seo` 3.94.2).
- **Not done / follow-ups**:
  - Your dev account `t001-check@example.com` now has role editor and can't manage users. Fix it with `update users set role='admin'` in the dev database, or register again on an empty DB.
  - KI-12 (new): an editor can edit an approved guide without it going back to review.
  - "One featured package" is checked in code only, so two simultaneous saves could both pass.
  - KI-10 is partly done: `focusKeyword` and per-guide FAQs are not stored yet. KI-6 (placeholders) is waiting on you.

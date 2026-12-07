---
id: T-004
title: Home page and service landing pages
status: done
risk: high
needs:
branch:
base:
---

## Spec

**Goal**: The home page (all legal services) and every service landing page render from CMS content and match their designs, including the illustrations, dark bands and effects, so the site's main entry points are live.

**Context**:
- Run after T-003 is done and merged. Uses T-002's components and T-003's content.
- Designs (see `DESIGN.md`): `Main.dc.html` for `/`, `RealEstate.dc.html` for an available service, `Family.dc.html` for any service with status soon. Copy markup structure, spacing and SVG illustrations from them.
- Illustrations become React components in `src/components/illustrations/` (one per file): the Tehran hero, the building with 8 pins, the family home, the 3 "why" spot illustrations and the 3 guide covers (T-005 reuses the covers).
- Header and footer read the `navigation`, `footer` and `siteSettings` globals.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [x] `.ai/bin/aiw verify` passes.
- [x] `/` matches `Main.dc.html` section by section: hero, services hub (featured card for the available service, soon cards for the rest), why, steps, real-estate band with its packages, the 3 latest published guides, general FAQs, closing call to action, footer. Copy comes from the `homePage` global and the collections, not from code.
- [x] `/services/real-estate` matches `RealEstate.dc.html`. `/services/<slug>` for a soon service renders the `Family.dc.html` template with that service's data. An unknown slug returns 404. An available service with no packages hides the packages section.
- [x] The waitlist form saves a `leads` entry (type waitlist) through a server action: Persian validation messages, a honeypot field, and the success state from the design. A test covers the action's validation and the lead it creates.
- [ ] At 390px wide neither page scrolls sideways, and the header menu works. Lighthouse accessibility is at least 95 on both pages; record the scores in the handoff. (Overflow and menu: pass. Lighthouse: not run, see Handoff.)
- [x] Floating, pulsing and hover motion stop under `prefers-reduced-motion`.

**Out of scope**: guides pages (T-005), checklist (T-006), order form and alerts (T-007), SEO metadata beyond a page title (T-008).

**Stop and ask if**:
- The design and the CMS model disagree on what content a section shows.
- A design element can't be built from T-002's components without changing them.

## Questions

None.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>
- 2026-12-07 14:17: Approved by owner in chat (2026-12-07): start T-004.

## Log

- 2026-12-07: started. Owner chose (in chat): service page sections become CMS fields on `services`, and button/link labels are editable too. Added fields + migration `t004_page_sections`.
- 2026-12-07: built pages, illustrations (converted from the artboards), waitlist action. Checked on a production build against a migrated+seeded preview DB. Lighthouse via `npx` was blocked by the permission check; ran DevTools-protocol checks instead (contrast, names, labels, headings, overflow, reduced motion). Next: independent review.
- 2026-12-07: review fixes: risk set to high; migration copies the old waitlist label before dropping it; form keeps the typed contact after an error and remounts on «ثبت دوباره»; topics deduplicated; illustration wrappers take className and token colours; tests check the lead's service and that refused requests write nothing. KI-13 (no rate limit) logged. Verify PASS (65 tests). Handed off.

## Handoff

- **Result**: Done except the Lighthouse score. `/` and `/services/<slug>` render from the CMS and match the artboards at 1440px and 390px. Verify passes (65 tests).
- **Changes**:
  - `src/app/(frontend)/(site)/`: a layout with the CMS header and footer, the home page, and `services/[slug]` (available template, soon template with the waitlist, 404 for unknown slugs). Pages are `force-dynamic` because the build has no database.
  - At your request: section copy and button/link labels are CMS fields (services tabs, homePage, footer). Migration `t004_page_sections` keeps the old waitlist label. A CMS button shows only when it has both a label and an address.
  - `src/components/illustrations/`: 10 components converted from the artboard SVGs, plus `GuideCover`. Added `twinkle` and `pulse-ring` utilities; all motion stops under reduced motion.
  - Waitlist server action: Persian errors, a honeypot, mobile or email normalised (`src/lib/phone.ts`), only offered topics, only "soon" services.
- **Evidence**: on a production build against a migrated, seeded database, a DevTools-protocol script found no sideways scroll at 390px. The menu opens, closes on Escape and returns focus. Under reduced motion 0 animations run. Contrast, names, labels, headings and duplicate ids pass on all 3 pages at both widths. A real waitlist submit saved the lead.
- **Assumptions**: small interface labels stay in code («فعال», «به‌زودی», breadcrumbs, «از … میلیون», «بازبینی وکیل»). The hero status cards and the sample-report excerpt are artwork in code. Prices use «٫» via `faNumber`. The FamilyHome illustration shows only on `/services/family`.
- **Look at**: `services/[slug]/actions.ts`; `src/migrations/20261207_110730_t004_page_sections.ts:67`; `src/lib/phone.ts`.
- **Risk**: high: a schema migration and a public form that writes personal data.
- **Not done / follow-ups**:
  - Lighthouse not run: `npx lighthouse` was blocked by the permission check. Please run it from Chrome DevTools, or allow it.
  - The seed only fills empty collections, so a database seeded before T-004 needs the new fields filled in the admin (your dev DB is already backfilled).
  - KI-13: no rate limit on lead forms. The sample PDF and the free-chat buttons stay hidden until their addresses are set (KI-6). The generic guide cover reuses the contract cover.

---
id: T-005
title: Guides index and guide article pages
status: done
risk: high
needs:
branch:
base:
---

## Spec

**Goal**: Published guides are readable on the site with their lawyer review shown, and lawyers can preview a draft before approving it, so the content marketing plan can start.

**Context**:
- Run after T-004 is done and merged. Reuse its guide cover illustrations and T-002's components.
- Designs (see `DESIGN.md`): `Guide.dc.html` for `/guides/<slug>`. `/guides` has no artboard: build it from the guide cards on `Main.dc.html`, with filter chips per service.
- Content: the `guides` collection from T-003 (drafts, reviewer, reviewedAt, coverStyle, readingMinutes).
- Dates: Jalali with Persian digits via `Intl.DateTimeFormat('fa-IR-u-ca-persian')`; no date library.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [x] `.ai/bin/aiw verify` passes.
- [x] `/guides` lists published guides, newest first, filterable by service, with the card design from `Main.dc.html`.
- [x] `/guides/<slug>` matches `Guide.dc.html`: dark header with the cover illustration chosen by coverStyle, reviewer name and title, review date in Jalali, reading time, a sticky table of contents built from the article's H2 headings, the checklist call-to-action box after the second H2, the legal notice at the end, and 3 related guides from the same service. Unknown or unpublished slugs return 404.
- [x] Payload's Preview button opens a draft guide on the site in Next.js draft mode for logged-in users only. Anonymous visitors never see drafts.
- [x] Tests cover: table-of-contents extraction from Lexical JSON, the Jalali date formatter, and where the call-to-action box is inserted (including articles with fewer than two H2s).
- [x] Rich-text output (headings, lists, links, quotes) is styled per the design system, and long Persian text stays within the 720px reading width.

**Out of scope**: SEO tags and Article structured data (T-008); comments; search.

**Stop and ask if**:
- Draft preview needs a change to access rules set in T-003.
- The Lexical content editors produce isn't covered by the design (tables, embeds).

## Questions

- Tables in guides are not in the design. I gave them a plain token style (header row on sunken background, hairline rows, horizontal scroll on phones). Keep it, or should the design add a table style?

## From you

- 2026-12-07: keep the plain table style.

## Log

- 2026-12-07: started (owner said "start T-005"; spec approved). Plan: pure helpers for TOC, heading ids and CTA position (src/lib/guides.ts) with tests; extract the home page guide card; /guides with service chips (query param, no JS); /guides/[slug] rendered with Payload's Lexical RichText and custom heading/table converters; draft preview via /next/preview (admin login required, then Next draft mode) and the page re-checks the login, so the cookie alone shows nothing.
- Stop-and-ask hit: 3 of the 5 seeded guides contain tables, which Guide.dc.html does not cover. Tables were enabled on purpose in T-003, so I styled them plainly with tokens (scrolls sideways on phones) and raised it under Questions instead of blocking.
- Next passes Persian slugs percent-encoded to the page; decoded in the page (found in the browser check: published guides 404ed).

## Handoff

- **Result**: `/guides` (with service chips) and `/guides/<slug>` render published guides from the CMS per Guide.dc.html; Payload's Preview button shows the latest draft to logged-in admin users only.
- **Changes**: `src/lib/guides.ts` (TOC, heading ids, CTA position, `findGuide`); `src/app/(frontend)/(site)/guides/` (index, article); `src/app/(frontend)/next/preview` and `exit-preview` routes; `admin.preview` on `Guides.ts` (no field change, no migration); `GuideCard` extracted from the home page; `.prose`/`.guide-toc` styles in `globals.css`.
- **Evidence**: `aiw verify` PASS (77 tests: new `guides.test.ts` for TOC, CTA position with 0–3+ H2s, Jalali dates; `cms.int` test that `findGuide` hides drafts without a preview user and keeps the published text of a live guide with a newer draft). Production build on a seeded preview DB: published guide 200, draft 404, draft with forged cookie 404, draft with real cookie but logged out 404, logged in + preview 200 with banner, after exit 404, `/next/preview` anonymous 401. 1440 and 390px: no horizontal scroll, contrast OK, one h1, no heading skips, article 720px max, `ol` numbered in Persian, sticky TOC and anchors clear the 73px header.
- **Assumptions**: CTA box goes before the third H2 (end of the second section, as in the design); with fewer than three H2s it goes at the end. The CTA box, legal notice and "related guides" heading are code copy, not CMS (adding fields would need a migration). The bottom call to action reuses the service's `cta` group. Chips are links (`?service=slug`), no JS.
- **Look at**: `src/app/(frontend)/(site)/guides/[slug]/page.tsx` `loadGuide` (draft = cookie AND admin login), `src/app/(frontend)/next/preview/route.ts`, the table styles in `globals.css`.
- **Risk**: high. The preview adds a login check (auth/sessions in RISK.md). Drafts still pass through T-003's access rules; those rules are unchanged.
- **Not done / follow-ups**: tables are not in the design (see Questions). No current-section highlight in the TOC (needs client JS). The checklist box text says «این ملک» on every guide and `/checklist` has no route until T-006. Sorting by `-reviewedAt` puts a published guide with no review date first (Postgres NULLs first); worth requiring the date on approval. No route-level test for `/next/preview` (checked by hand with curl). Next returns 500 for malformed percent-encoding on every dynamic route (pre-existing).

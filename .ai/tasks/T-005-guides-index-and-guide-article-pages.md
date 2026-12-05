---
id: T-005
title: Guides index and guide article pages
status: needs-me
risk: medium
needs: approve spec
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

- [ ] `.ai/bin/aiw verify` passes.
- [ ] `/guides` lists published guides, newest first, filterable by service, with the card design from `Main.dc.html`.
- [ ] `/guides/<slug>` matches `Guide.dc.html`: dark header with the cover illustration chosen by coverStyle, reviewer name and title, review date in Jalali, reading time, a sticky table of contents built from the article's H2 headings, the checklist call-to-action box after the second H2, the legal notice at the end, and 3 related guides from the same service. Unknown or unpublished slugs return 404.
- [ ] Payload's Preview button opens a draft guide on the site in Next.js draft mode for logged-in users only. Anonymous visitors never see drafts.
- [ ] Tests cover: table-of-contents extraction from Lexical JSON, the Jalali date formatter, and where the call-to-action box is inserted (including articles with fewer than two H2s).
- [ ] Rich-text output (headings, lists, links, quotes) is styled per the design system, and long Persian text stays within the 720px reading width.

**Out of scope**: SEO tags and Article structured data (T-008); comments; search.

**Stop and ask if**:
- Draft preview needs a change to access rules set in T-003.
- The Lexical content editors produce isn't covered by the design (tables, embeds).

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

---
id: T-004
title: Home page and service landing pages
status: needs-me
risk: medium
needs: approve spec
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

- [ ] `.ai/bin/aiw verify` passes.
- [ ] `/` matches `Main.dc.html` section by section: hero, services hub (featured card for the available service, soon cards for the rest), why, steps, real-estate band with its packages, the 3 latest published guides, general FAQs, closing call to action, footer. Copy comes from the `homePage` global and the collections, not from code.
- [ ] `/services/real-estate` matches `RealEstate.dc.html`. `/services/<slug>` for a soon service renders the `Family.dc.html` template with that service's data. An unknown slug returns 404. An available service with no packages hides the packages section.
- [ ] The waitlist form saves a `leads` entry (type waitlist) through a server action: Persian validation messages, a honeypot field, and the success state from the design. A test covers the action's validation and the lead it creates.
- [ ] At 390px wide neither page scrolls sideways, and the header menu works. Lighthouse accessibility is at least 95 on both pages; record the scores in the handoff.
- [ ] Floating, pulsing and hover motion stop under `prefers-reduced-motion`.

**Out of scope**: guides pages (T-005), checklist (T-006), order form and alerts (T-007), SEO metadata beyond a page title (T-008).

**Stop and ask if**:
- The design and the CMS model disagree on what content a section shows.
- A design element can't be built from T-002's components without changing them.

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

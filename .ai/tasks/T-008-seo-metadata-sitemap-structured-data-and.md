---
id: T-008
title: SEO: metadata, sitemap, structured data and redirects
status: needs-me
risk: medium
needs: approve spec
branch:
base:
---

## Spec

**Goal**: Every public page has correct, editor-controlled metadata, structured data and a canonical URL, search engines get a complete sitemap, and editors can add redirects, because search is the main sales channel in the marketing plan.

**Context**:
- Run after T-007 is done and merged. All public routes exist by then: `/`, `/services/<slug>`, `/guides`, `/guides/<slug>`, `/checklist`, `/order`.
- SEO fields come from `@payloadcms/plugin-seo`, added in T-003. `@payloadcms/plugin-redirects` is approved for this task (adds a collection, so add a migration).
- Site URL from a new `NEXT_PUBLIC_SITE_URL` variable (production: `https://dadname.com`).

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [ ] `.ai/bin/aiw verify` passes, with the redirects migration committed.
- [ ] Every public page sets title, description, canonical URL, `og:` and `twitter:` tags and `lang`/`dir`, from its SEO fields with sensible fallbacks. A default social image is generated from the brand (Ink background, Persian logo).
- [ ] `/sitemap.xml` lists the home page, the checklist and order pages, every service and every published guide with `lastmod`. Drafts and soon services with no content are excluded. `/robots.txt` disallows `/admin`, `/api` and `/design-preview` and points to the sitemap.
- [ ] JSON-LD: `Organization` and `LegalService` on `/`, `Service` on service pages, `Article` (with reviewer and dates) and `BreadcrumbList` on guides, `FAQPage` wherever FAQs are shown. Each validates in Google's Rich Results Test; record the results in the handoff.
- [ ] Editors can add redirects in the admin, and they're served as 301s. A test covers one redirect.
- [ ] Tests cover sitemap contents (published only) and the JSON-LD builders. Lighthouse SEO is 100 on `/`, a service page and a guide.

**Out of scope**: analytics; content writing; performance work beyond what the SEO score needs.

**Stop and ask if**:
- A page needs an English or Persian URL slug decision that isn't already made in the CMS.
- Structured data would claim something the business can't stand behind (ratings, prices as offers, lawyer credentials).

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

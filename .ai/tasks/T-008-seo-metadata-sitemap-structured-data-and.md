---
id: T-008
title: SEO: metadata, sitemap, structured data and redirects
status: needs-me
risk: medium
needs: review (high)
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

- [x] `.ai/bin/aiw verify` passes, with the redirects migration committed.
- [x] Every public page sets title, description, canonical URL, `og:` and `twitter:` tags and `lang`/`dir`, from its SEO fields with sensible fallbacks. A default social image is generated from the brand (Ink background, Persian logo).
- [x] `/sitemap.xml` lists the home page, the checklist and order pages, every service and every published guide with `lastmod`. Drafts and soon services with no content are excluded. `/robots.txt` disallows `/admin`, `/api` and `/design-preview` and points to the sitemap.
- [ ] JSON-LD: `Organization` and `LegalService` on `/`, `Service` on service pages, `Article` (with reviewer and dates) and `BreadcrumbList` on guides, `FAQPage` wherever FAQs are shown. Each validates in Google's Rich Results Test; record the results in the handoff.
- [x] Editors can add redirects in the admin, and they're served as 301s. A test covers one redirect.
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

- 2026-12-07: approved by the owner in chat; started. Plan: `src/lib/seo.ts` (pageMeta + JSON-LD builders) used by every page; `sitemap.ts` from a tested `buildSitemap`; `robots.ts`; brand `opengraph-image.tsx`; redirects plugin + migration, served as 301s by `src/proxy.ts` (Next's `redirect()` can only send 307/308).
- 2026-12-07: robots and the OG image moved to `src/app/` root: Next ignores `robots.ts` in a route group and hashes image routes there.
- 2026-12-07: review fixes: same-site/http(s) redirect targets only, one shared redirect fetch, `admin(/|$)` matcher, datePublished from reviewedAt, soon pages noindex without Service LD.
- 2026-12-07: verify passes; checked on the dev server (tags, JSON-LD, sitemap, robots, OG image, a real 301). Lighthouse download was blocked by the sandbox, so not run.

## Handoff

- **Result**: Done except two unrun external checks: Google Rich Results Test and Lighthouse (download blocked in this sandbox).
- **Changes**:
  - Every public page gets title, description, canonical, og:/twitter: tags from its SEO fields with fallbacks (`src/lib/seo.ts`); `/opengraph-image` is the Persian logo on Ink.
  - `/sitemap.xml` (home, checklist, order, guides index, available services, published guides, with lastmod) and `/robots.txt`.
  - JSON-LD: Organization + LegalService + FAQPage on `/`, Service (+ FAQPage) on available services, Article + BreadcrumbList on guides. No prices, ratings or credentials; the reviewer is named only.
  - Redirects collection (admins/editors write, Persian labels, migration added), served as 301 by `src/proxy.ts`, cached 60 s.
- **Evidence**: verify PASS (119 tests). On the dev server: tags and JSON-LD types checked on all 7 page kinds; sitemap excludes drafts and soon services; an editor redirect `/قدیمی-آزمایشی` answered 301 → `/guides`. Not verified: Rich Results Test, Lighthouse SEO 100.
- **Assumptions**: "soon" services are waitlists, so they are noindex, out of the sitemap and carry no Service LD. `/order` was noindex since T-007; the spec lists it in the sitemap, so it is now indexable. `NEXT_PUBLIC_SITE_URL` defaults to https://dadname.com, so the Docker build needs no change.
- **Look at**:
  - `src/lib/seo.ts:52` LegalService has no address; Google may warn. Adding one is a business claim.
  - `src/lib/seo.ts:97` reviewedBy names the reviewer, who is still a placeholder (KI-6).
  - `src/app/(frontend)/(site)/order/page.tsx:13` noindex removed.
  - `src/proxy.ts:9` fetches `/api/redirects` from 127.0.0.1:$PORT; a new redirect takes up to a minute.
- **Risk**: high: new dependency, migration, a proxy in front of every page.
- **Not done / follow-ups**: run Rich Results Test and Lighthouse on staging (T-009); a square raster logo for Organization.logo (it uses the 1200×630 OG image now); KI-10's focusKeyword/per-guide FAQs still not stored.

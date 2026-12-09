# Known issues

Issues found during development that are not fixed yet. Rules:

- Before starting a task, check this list. If an open issue is in the task's scope, fix it as part of the task and move it to Fixed.
- If you find an issue that is outside the current task's scope, do not fix it. Add it under Open with the next ID.
- Keep each entry short: what is wrong, where, and what "fixed" looks like. Link files as `path:line`.

Entry format:

```
### KI-<n>: <short title>
- Area: <design | brand | cms | frontend | infra | content | tooling>
- Found: <YYYY-MM-DD>, <task id or context>
- Details: <what is wrong and where>
- Done when: <the observable fix>
```

## Open

### KI-16: Internal links inside guide bodies are broken (404)
- Area: cms
- Found: 2026-12-08, comparing dev content with the seed
- Details: the seed's markdown-to-Lexical conversion (`src/seed/seed.ts`) stores links like `/guides/<slug>` as `%2Fguides%2F...`, so the browser resolves them relative to the page and gets a 404. Saving a guide in the admin encodes them again (`%252F...`), as in dev's published «مدارک لازم برای خرید خانه».
- Done when: guide links store and render as `/guides/<slug>`, existing guides are repaired, and clicking one opens the guide.

### KI-2: Telegram reachability from Hamravesh is untested
- Area: infra
- Found: 2026-12-03, planning
- Details: lead alerts go to a Telegram bot, but Telegram is filtered in Iran. Email is the agreed fallback.
- Done when: a test call from a Hamravesh container to `api.telegram.org` succeeds, or the email fallback is wired and documented.
- Update 2026-12-07, T-007: the email fallback is wired (`src/lib/leadAlert.ts`) and documented in `.env.example`. Only the reachability test from a Hamravesh container remains (T-009).

### KI-6: Placeholder content in page designs
- Area: content
- Found: 2026-12-05, page designs
- Details: prices are business-plan assumptions; the footer's support email and Telegram handle and the guide's reviewing lawyer are placeholders.
- Done when: real values come from the CMS and no `[...]` placeholder ships.

### KI-8: Media uploads go to the container's disk
- Area: infra
- Found: 2026-12-05, T-001
- Details: the `media` collection writes to `/app/media`, which the non-root `nextjs` user cannot create and which is lost on redeploy (`Dockerfile`).
- Done when: media uses object storage or a mounted, writable volume.
- Update 2026-12-09: `@payloadcms/storage-s3` is wired in `src/payload.config.ts` (on when `S3_BUCKET` is set, files under `S3_PREFIX`, default `dadname/`; env vars in `.env.example`). Not yet tested against the real Hamravesh bucket: upload an image, redeploy, check it still loads, then move this to Fixed.

### KI-9: npm audit reports moderate/high issues in Payload's transitive deps
- Area: tooling
- Found: 2026-12-05, T-001
- Details: `npm audit --omit=dev` lists 8 (esbuild <=0.24.2 via drizzle-kit, happy-dom <=21.0.3), fixable only with breaking `--force`.
- Done when: a Payload release clears them, or each is assessed as not reachable in production.

### KI-10: Guide drafts live as Markdown, not in the CMS
- Area: content
- Found: 2026-12-06, content roadmap
- Details: the first five guides are Markdown files in `content/guides/` with frontmatter matching T-003's `guides` fields, plus `metaTitle`, `metaDescription`, `focusKeyword` and `faqs`, which T-003 does not define yet. Nothing imports them.
- Done when: T-003 (or T-008) adds SEO and FAQ fields to `guides`, and the drafts are imported into Payload, for example by the seed.
- Progress: T-003's seed imports all five drafts with meta title and description. `focusKeyword`, `secondaryKeywords` and per-guide `faqs` are still not stored.

### KI-12: Editing an approved guide does not send it back for review
- Area: cms
- Found: 2026-12-07, T-003
- Details: once a lawyer sets `reviewStatus` to approved, an editor can still change the body and republish; nothing resets the status (`src/collections/Guides.ts`).
- Done when: a content change by a non-lawyer on an approved guide resets `reviewStatus` to inReview (or blocks publishing until re-approved), with a test.

### KI-14: `max-w-xs/sm/md` classes compile to nothing
- Area: frontend
- Found: 2026-12-07, T-006
- Details: `tokens.css` resets `--container-*`, so `max-w-sm` (`src/app/(frontend)/(site)/guides/page.tsx:41`), `max-w-xs` and `max-w-md` (`guides/[slug]/page.tsx:150`, `:175`) generate no CSS. Confirmed in the production build. The style-rules test does not catch unknown utilities.
- Done when: those elements use a real token (or new container tokens exist), checked in the built CSS.

## Fixed

<Move entries here with the date and the task or commit that fixed them.>

### KI-13: Public forms have no rate limit
- Area: frontend
- Found: 2026-12-07, T-004 review
- Details: the waitlist server action (`src/app/(frontend)/(site)/services/[slug]/actions.ts`) only has a honeypot. A script can create unlimited `leads`, and once T-007 adds alerts, unlimited Telegram/email messages.
- Done when: lead-creating actions are rate limited per IP (or similar), with a test, before T-007's alerts go live.
- Update 2026-12-07, T-006: the checklist action (`src/app/(frontend)/(site)/checklist/actions.ts`) is a second lead-creating form with only a honeypot.
- Fixed: 2026-12-07, T-007. The order, waitlist and checklist actions share an in-memory per-IP limit (5 per 10 minutes, `src/lib/rateLimit.ts`, marked `shortcut:`), with tests.

### KI-15: Checklist "sent" copy promises a message nobody sends
- Area: content
- Found: 2026-12-07, T-006
- Details: the design's copy, seeded into the `checklist` global, says «فقط همین نتیجه را می‌فرستیم» and «کپی این نتیجه و فهرست مدارک لازم برایتان ارسال شد». Sending the result to the visitor is out of T-006's scope, so today only a lead is saved.
- Done when: the result is actually sent to the visitor, or editors change the copy in the CMS to say the team will be in touch.
- Fixed: 2026-12-07, T-006 (owner decision). The seeded copy now says the team will call: «با شما تماس بگیریم؟», «نتیجه ثبت شد». Sending the result itself is still not built.

### KI-11: Persian ordered lists may render Latin digits
- Area: frontend
- Found: 2026-12-06, guide SEO review
- Details: the guides use Markdown `1.` lists next to Persian-digit headings («۱.»). Without `list-style-type: persian`, browsers show 1, 2, 3.
- Done when: rich-text `ol` in guide pages (T-005) uses Persian numbering.
- Fixed: 2026-12-07, T-005. `.prose ol` uses `list-style-type: persian` (`src/app/(frontend)/globals.css`); checked in Chrome on a seeded guide.

### KI-7: No Payload migrations; production relies on a pre-built schema
- Area: cms
- Found: 2026-12-05, T-001
- Details: `npm run dev` creates tables with Payload's schema push. The production image never pushes, so `/admin` on an empty Postgres fails until migrations exist (`src/payload.config.ts`).
- Done when: `payload migrate:create` output is committed and migrations run on deploy before the app starts.
- Fixed: 2026-12-07, T-003. `src/migrations/` holds the initial migration; the image runs pending migrations on startup (`prodMigrations` in `src/payload.config.ts`). Checked with `docker run` on an empty database.

### KI-4: Persian logo lettering is Readex Pro, site font is Vazirmatn
- Area: brand
- Found: 2026-12-05, design system setup
- Details: `brand/logo/dadname-logo-fa*.svg` use Readex Pro Bold. The owner chose Vazirmatn for the site.
- Done when: the owner confirms keeping Readex Pro, or the logos are rebuilt in Vazirmatn with `brand/build_logo.py`.
- Fixed: 2026-12-07, owner decision. The logo keeps Readex Pro; the site stays on Vazirmatn.

### KI-3: Design system has no compiled `tokens.css` yet
- Area: design
- Found: 2026-12-05, design system setup
- Details: the Claude Design system only writes `project/tokens.css` after a save on its page. The website canvas uses a hand-written copy at `project/ds/dadname/tokens.css`, which can drift from `tokens.json`.
- Done when: the app's CSS variables are generated from `tokens.json` (one source), and the canvas copy is refreshed from it.
- Fixed: 2026-12-05, T-002 (app side). `src/design/tokens.json` is the one source; `npm run tokens` generates `src/app/(frontend)/tokens.css` and a test fails if it drifts. Refreshing the canvas copy in the design artifact is left to the owner.

### KI-5: Site header has no phone menu
- Area: design
- Found: 2026-12-05, page designs
- Details: `SiteHeader` wraps its links on narrow screens instead of collapsing into a menu button.
- Done when: a phone menu is designed and implemented, with the order button still visible.
- Fixed: 2026-12-05, T-002. Below 900px the links collapse into a menu button (Escape and link click close it, focus returns); the order button stays visible.

### KI-1: TypeScript 6 / ESLint 10 may not be supported by Next.js and Payload
- Area: tooling
- Found: 2026-12-05, onboarding review
- Details: `package.json` pins `typescript@^6` and `eslint@^10`, and `tsconfig.json` / `eslint.config.mjs` are hand-written. `create-payload-app` brings its own configs and versions.
- Done when: the scaffold task uses the versions Next.js + Payload support, and `.ai/bin/aiw verify` passes on the scaffolded app.
- Fixed: 2026-12-05, T-001. Now on TypeScript 5.7.3 and ESLint 9 (the versions Payload 3.94's blank template ships), with Next's flat ESLint configs.


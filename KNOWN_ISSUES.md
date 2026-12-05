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

### KI-1: TypeScript 6 / ESLint 10 may not be supported by Next.js and Payload
- Area: tooling
- Found: 2026-12-05, onboarding review
- Details: `package.json` pins `typescript@^6` and `eslint@^10`, and `tsconfig.json` / `eslint.config.mjs` are hand-written. `create-payload-app` brings its own configs and versions.
- Done when: the scaffold task uses the versions Next.js + Payload support, and `.ai/bin/aiw verify` passes on the scaffolded app.

### KI-2: Telegram reachability from Hamravesh is untested
- Area: infra
- Found: 2026-12-03, planning
- Details: lead alerts go to a Telegram bot, but Telegram is filtered in Iran. Email is the agreed fallback.
- Done when: a test call from a Hamravesh container to `api.telegram.org` succeeds, or the email fallback is wired and documented.

### KI-3: Design system has no compiled `tokens.css` yet
- Area: design
- Found: 2026-12-05, design system setup
- Details: the Claude Design system only writes `project/tokens.css` after a save on its page. The website canvas uses a hand-written copy at `project/ds/dadname/tokens.css`, which can drift from `tokens.json`.
- Done when: the app's CSS variables are generated from `tokens.json` (one source), and the canvas copy is refreshed from it.

### KI-4: Persian logo lettering is Readex Pro, site font is Vazirmatn
- Area: brand
- Found: 2026-12-05, design system setup
- Details: `brand/logo/dadname-logo-fa*.svg` use Readex Pro Bold. The owner chose Vazirmatn for the site.
- Done when: the owner confirms keeping Readex Pro, or the logos are rebuilt in Vazirmatn with `brand/build_logo.py`.

### KI-5: Site header has no phone menu
- Area: design
- Found: 2026-12-05, page designs
- Details: `SiteHeader` wraps its links on narrow screens instead of collapsing into a menu button.
- Done when: a phone menu is designed and implemented, with the order button still visible.

### KI-6: Placeholder content in page designs
- Area: content
- Found: 2026-12-05, page designs
- Details: prices are business-plan assumptions; the footer's support email and Telegram handle and the guide's reviewing lawyer are placeholders.
- Done when: real values come from the CMS and no `[...]` placeholder ships.

## Fixed

<Move entries here with the date and the task or commit that fixed them.>

---
id: T-001
title: Scaffold Next.js and Payload CMS app with Postgres and Docker
status: needs-me
risk: high
needs: review (high)
branch: task/T-001-scaffold-next-js-and-payload-cms-app-wit
base: main
---

## Spec

**Goal**: A single Next.js (App Router) + Payload CMS 3 app runs at the repo root on Postgres, locally via Docker Compose and as one production Docker image, so every later task has a working base to build on.

**Context**:
- Decisions already made (see `AGENTS.md`): Next.js + Payload 3 in one app, Postgres, Docker on Hamravesh, Persian RTL site, non-technical CMS editors, font Vazirmatn only.
- Existing tooling: `package.json`, `tsconfig.json`, `eslint.config.mjs`, `.ai/verify.sh` (lint + typecheck). They were hand-written before the app existed; replace them with what the scaffold needs.
- `KNOWN_ISSUES.md` KI-1 (TypeScript 6 / ESLint 10 vs Next.js and Payload) is in scope: fix it here.
- Start from Payload's official **blank** template (`create-payload-app`, Postgres adapter `@payloadcms/db-postgres`), not the website template: later tasks add collections and pages deliberately.
- Brand files: `brand/logo/favicon.svg`. Design system (read its `project/README.md` only for the font and `dir` rules): https://claude.ai/artifact/JPSCNvTBPPasuSB2XoXcQh

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [x] `.ai/bin/aiw verify` passes, and `.ai/verify.sh` now runs lint, typecheck and `npm run build`, in that order.
- [x] `docker compose up -d` starts Postgres, then `npm run dev` serves `/` and `/admin`. On `/admin` the first user can be created, and the admin UI is in Persian (`fa`), right to left.
- [x] `/` is a placeholder page whose `<html>` has `lang="fa" dir="rtl"`. It renders Vazirmatn from self-hosted woff2 files via `next/font/local` (no request to fonts.googleapis.com in the network tab) and uses `brand/logo/favicon.svg` as the favicon.
- [x] `docker build -t dadname .` succeeds, and `docker run` with only `DATABASE_URI` and `PAYLOAD_SECRET` set serves `/` on port 3000 (Next.js standalone output, non-root user).
- [x] `.env.example` lists every variable the app reads, with comments. `.env` is git-ignored and no secret is committed.
- [x] The Node version is pinned the same way in `.nvmrc`, `package.json` `engines` and the Dockerfile. TypeScript and ESLint are on versions the installed Next.js and Payload support. KI-1 is moved to Fixed in `KNOWN_ISSUES.md`.
- [x] `AGENTS.md` Commands and Map sections list the real install, dev, build, lint and typecheck commands and the new top-level folders, and stay under 80 lines.

**Out of scope**: collections beyond the template's `users` and `media`; real pages, components or design tokens (T-002 and later); Hamravesh deployment config and CI; object storage for media; `brand/` and `Docs/`.

**Stop and ask if**:
- The blank template cannot use Postgres, or Payload needs a database other than Postgres for any feature.
- Persian (`fa`) admin translations are not available in the installed Payload version.
- A dependency version conflict can only be solved with `--force` / `--legacy-peer-deps`.
- The scaffold wants to overwrite `.ai/`, `brand/`, `Docs/`, `CLAUDE.md` or `KNOWN_ISSUES.md`.

## Questions

None. Defaults chosen: npm (a lockfile already exists); Payload's blank template; local Postgres via Docker Compose (Postgres 16); media stays on local disk until a later storage task.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>

## Log

- 2026-12-05 start. Plan:
  1. Generate `create-payload-app@3.94.2 -t blank --db postgres` in scratch, copy into root (skip README, tests, .npmrc legacy-peer-deps, yarn files); drop old hand-written configs and lockfile.
  2. Postgres 16 in docker-compose.yml; env var DATABASE_URI; admin i18n `fa` only.
  3. Frontend layout `lang=fa dir=rtl`, Vazirmatn variable woff2 via next/font/local, favicon imported from brand/logo/favicon.svg.
  4. Standalone output + non-root Dockerfile on Node 24.23.0 (also .nvmrc, engines); .dockerignore.
  5. verify.sh = lint, typecheck, build; update AGENTS.md, .env.example, KI-1.
- 2026-12-05 template eslint config used FlatCompat, which breaks on eslint-config-next 16: switched to its native flat exports. `next dev` appends a block to AGENTS.md: disabled with `agentRules: false`.
- 2026-12-05 reviewer: pass. Applied non-blocking fixes (lint rules back to error, dropped unused prettier, trimmed .gitignore). Verify PASS. Stopped for review.

## Handoff

- **Result**: Done. Next.js 16.4.6 + Payload 3.94.2 (blank template) runs on Postgres 16, locally and as a standalone Docker image.
- **Changes**:
  - App at repo root: `/` is a Persian RTL placeholder, `/admin` is Payload with Persian (`fa`) as the only admin language.
  - Vazirmatn (one variable woff2, OFL) self-hosted via `next/font/local`; favicon imported straight from `brand/logo/favicon.svg`.
  - `docker-compose.yml` runs only Postgres 16 (bound to 127.0.0.1); Dockerfile builds standalone output and runs as uid 1001.
  - Node pinned to 24.23.0 in `.nvmrc`, `engines`, Dockerfile. TS 5.7.3, ESLint 9 (KI-1 fixed). verify = lint, typecheck, build.
  - Env var is `DATABASE_URI` (template used `DATABASE_URL`); `.env*` ignored except `.env.example`.
- **Evidence**: `aiw verify` PASS. Dev on Postgres 16: `/` html `lang="fa" dir="rtl"`, woff2 from `/_next/static/media`, no googleapis, svg favicon; `/admin` html `dir="RTL" lang="fa"`, `first-register` created a user (Persian message). `docker build` OK; `docker run` with only DATABASE_URI + PAYLOAD_SECRET served `/` and `/admin` 200 as uid 1001. `npm install` needed no `--force`/`--legacy-peer-deps`. AGENTS.md 67 lines. Reviewer: pass.
- **Assumptions**: dropped the template's tests (vitest/playwright), README, `.npmrc` (`legacy-peer-deps=true`), `.vscode`, demo `my-route` and prettier. Added `@payloadcms/translations` as a direct dep (for the `fa` import). Bumped sharp 0.35.4 to 0.35.5 and ran non-force `npm audit fix` (security). `@types/node` 24 to match Node 24. `agentRules: false` so `next dev` stops editing AGENTS.md.
- **Look at**:
  - `src/payload.config.ts:23` Persian-only admin; English is not available to editors.
  - `Dockerfile:3` Node 24.23.0; your local Node is 24.22.0, so run `nvm install` (npm only warns).
  - `package.json` dependency set: high-risk path, read the diff.
- **Risk**: high. New dependencies, lockfile, Dockerfile and payload.config.ts.
- **Not done / follow-ups**: production `/admin` on an empty DB fails until migrations exist (KI-7); media writes to container disk (KI-8); 8 transitive npm audit issues (KI-9); `build` uses `--max-old-space-size=8000` (could OOM a small builder); no email adapter yet (KI-2). Not checked: browser network tab or the admin's visual layout (checked served HTML instead).

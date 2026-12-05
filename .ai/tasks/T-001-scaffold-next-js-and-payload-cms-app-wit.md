---
id: T-001
title: Scaffold Next.js and Payload CMS app with Postgres and Docker
status: running
risk: high
needs:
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

- [ ] `.ai/bin/aiw verify` passes, and `.ai/verify.sh` now runs lint, typecheck and `npm run build`, in that order.
- [ ] `docker compose up -d` starts Postgres, then `npm run dev` serves `/` and `/admin`. On `/admin` the first user can be created, and the admin UI is in Persian (`fa`), right to left.
- [ ] `/` is a placeholder page whose `<html>` has `lang="fa" dir="rtl"`. It renders Vazirmatn from self-hosted woff2 files via `next/font/local` (no request to fonts.googleapis.com in the network tab) and uses `brand/logo/favicon.svg` as the favicon.
- [ ] `docker build -t dadname .` succeeds, and `docker run` with only `DATABASE_URI` and `PAYLOAD_SECRET` set serves `/` on port 3000 (Next.js standalone output, non-root user).
- [ ] `.env.example` lists every variable the app reads, with comments. `.env` is git-ignored and no secret is committed.
- [ ] The Node version is pinned the same way in `.nvmrc`, `package.json` `engines` and the Dockerfile. TypeScript and ESLint are on versions the installed Next.js and Payload support. KI-1 is moved to Fixed in `KNOWN_ISSUES.md`.
- [ ] `AGENTS.md` Commands and Map sections list the real install, dev, build, lint and typecheck commands and the new top-level folders, and stay under 80 lines.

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

## Handoff

<agent: fill in when verified and reviewed. 25 lines at most.>

- **Result**:
- **Changes**:
- **Evidence**:
- **Assumptions**:
- **Look at**:
- **Risk**:
- **Not done / follow-ups**:

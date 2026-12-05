---
id: T-009
title: Deploy to Hamravesh with media storage and backups
status: needs-me
risk: high
needs: approve spec
branch:
base:
---

## Spec

**Goal**: dadname.com runs on Hamravesh from the repo's Docker image, with a managed database, persistent media, daily backups and working lead alerts, so the site can go public.

**Context**:
- Run after T-008 is done and merged. The owner must provide the Hamravesh account, DNS access for dadname.com, and the Telegram and SMTP credentials; the agent never creates accounts or pays for anything.
- Existing: `Dockerfile` (standalone, non-root, runs migrations before start since T-003), `.env.example`, `README.md`.
- In scope from `KNOWN_ISSUES.md`: KI-8 (media on container disk) and the remaining part of KI-2 (Telegram reachability from Hamravesh). Check KI-9 (npm audit) again before going live.
- `@payloadcms/storage-s3` is approved, for Hamravesh's S3-compatible object storage.
- The build script sets `--max-old-space-size=8000`; size it to Hamravesh's builder.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [ ] `.ai/bin/aiw verify` passes.
- [ ] Media uploads go to object storage and survive a redeploy (upload an image, redeploy, the image still loads). KI-8 is moved to Fixed.
- [ ] `/api/health` returns 200 when the app can reach the database and 503 when it can't; Hamravesh uses it as the health check.
- [ ] https://dadname.com serves the site with a valid certificate; `www` and the Hamravesh default domain redirect to it.
- [ ] Postgres has daily backups with at least 7 days kept, and one restore into a scratch database has been done and noted in the handoff.
- [ ] A real lead created on production reaches Telegram, or, if Telegram is blocked from Hamravesh, reaches email. KI-2 is moved to Fixed with the result.
- [ ] `README.md` gets a "Deploy" section: environment variables, how to deploy, how migrations run, how to restore a backup, how to roll back.

**Out of scope**: CI pipelines; analytics; online payment; any change to app features.

**Stop and ask if**:
- Any step needs an account, a paid plan, DNS changes or credentials. Ask the owner to do or provide it.
- Hamravesh can't run the image as built (port, user, memory) without changing the Dockerfile in a way that affects local development.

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

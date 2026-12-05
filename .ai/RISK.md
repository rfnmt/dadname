# Risk tiers

Risk decides how much human attention a change gets. The agent classifies
its own change in the handoff and says why. The highest tier touched wins.
When unsure, go one tier up.

## High: the human reads the full diff

- Authentication, authorization, sessions, secrets, cryptography
- Money: billing, payments, pricing, quotas
- Data migrations, schema changes, anything that deletes or rewrites stored data
- Public APIs and contracts other systems depend on
- CI, deployment, infrastructure, dependency upgrades
- Any change the agent could not fully verify

Project-specific high-risk paths (edit this list):

- Payload auth and access control: `**/access/**`, the `users` collection, `payload.config.ts`
- DB migrations: `**/migrations/**`, collection field changes
- Lead/order forms and notification code (personal data, Telegram/email secrets)
- Deploy: `Dockerfile`, Hamravesh config, `.github/workflows/**`, `.env*`
- `package.json` / lockfile dependency changes

## Medium: the human reads the handoff and the "Look at" pointers

- New behavior users will see
- Changes that cross module boundaries
- Changes to shared utilities with many callers
- Performance-sensitive code

## Low: the human reads the handoff only

- Refactors with no behavior change, covered by passing tests
- Added or improved tests
- Docs, comments, internal naming
- Small, local bug fixes with a test that reproduces the bug

## Rule for agents

If a task turns out to touch a high-risk area the spec did not name, stop and
ask before changing it (see `.ai/WORKFLOW.md`).

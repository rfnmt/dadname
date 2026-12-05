# Project guide for AI agents

Keep this file short and factual. It is loaded into every session, so every
line costs context. Aim for under 80 lines. Link to code instead of
describing what the code already says.

## What this is

Dadname (دادنامه, dadname.com): a legal-services website, real estate first,
with room for other sections (family, contracts, business). Persian, RTL, SEO-driven.
Stack: Next.js + Payload CMS (TypeScript, Postgres), Docker on Hamravesh.
The app is not scaffolded yet; only the brand assets and tooling exist.

## Commands

- Install: `npm install`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- All checks: `.ai/bin/aiw verify`
- Tests: none yet
- Rebuild logos: `python -I brand/build_logo.py <fonts_dir> brand/logo` (needs uharfbuzz, fonttools)

## Map

- `brand/logo/`: final logo SVGs. Generated, so don't hand-edit them
- `brand/build_logo.py`: generates the logos. Colours: Ink #101828, Saffron #E0A526, Paper #F8F5EF
- Design system (Claude Design): https://claude.ai/artifact/JPSCNvTBPPasuSB2XoXcQh. Read its `project/README.md` and `project/tokens.json` before building UI. Font: Vazirmatn only
- `Docs/`: business plan, marketing plan, sample legal report (Persian). Uses the old name "دیدبان ملک"
- `.ai/`: task workflow (see below)

## Conventions

- The brand name is Dadname / دادنامه, never "دیدبان ملک".
- UI copy is Persian and RTL first. CMS editors are non-technical writers.
- Lead notifications go to a Telegram bot, with email as the fallback (Telegram is filtered in Iran). No SMS or Iranian messengers.

## Do not touch

- `brand/logo/*.svg`: regenerate them with the script instead
- `Docs/`: source material from the owner

## Lessons

<Add a line here whenever an agent needed the same correction twice.>


<!-- ai-workflow:start -->
## Task workflow

Work in this repo runs through task files in `.ai/tasks/`.

- Before starting any task, read `.ai/WORKFLOW.md` and the task file. The spec is the contract.
- To write a spec from a one-line request, follow `.ai/prompts/spec.md`.
- To work a task, follow `.ai/prompts/run.md`.
- Before handing off: `.ai/bin/aiw verify` must pass and the Handoff section must be filled in.
- Stop and ask instead of guessing when `.ai/WORKFLOW.md` says to. Risk tiers are in `.ai/RISK.md`.
- Do not write summary or design documents unless the spec asks for them.
<!-- ai-workflow:end -->

# Project guide for AI agents

Keep this file short and factual. It is loaded into every session, so every
line costs context. Aim for under 80 lines. Link to code instead of
describing what the code already says.

## What this is

<TODO: two or three sentences: what the project does, who uses it, the stack>

## Commands

<TODO: exact commands, copy-pasteable>

- Install:
- Run locally:
- Test (all):
- Test (one file):
- Lint / typecheck:

## Map

<TODO: the five to ten directories or files that matter and what lives in each>

## Conventions

<TODO: only the ones an agent would get wrong by default>

## Do not touch

<TODO: generated files, vendored code, anything that needs a human>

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

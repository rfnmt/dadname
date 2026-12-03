# Onboard this project

You are setting up this repository for the task workflow in `.ai/WORKFLOW.md`.
The goal is that any agent starting a task here has the context it needs
without the human explaining it again. Do this once per project. Change no
product code.

## If the repository already has code

1. Explore: the README, the manifest files (package.json, pyproject.toml,
   go.mod, Cargo.toml, Makefile and so on), the CI config, the top-level
   directories, and the test setup.
2. Fill in every `TODO` in `AGENTS.md` from what you found. Commands must be
   ones you actually ran and saw work. Keep the file under 80 lines; leave
   out anything an agent could read from the code in a few seconds. If a
   `CLAUDE.md` or other instruction file already covers a section, point to
   it instead of repeating it.
3. Write `.ai/verify.sh` so it runs the project's real checks (lint,
   typecheck, tests, build), fastest first, and exits non-zero on any
   failure. Run `.ai/bin/aiw verify` and confirm it passes on the current
   code. If the existing checks already fail before you change anything,
   say which ones and stop; do not paper over them.
4. Replace the `TODO` line in `.ai/RISK.md` with this project's real
   high-risk paths: auth, payments, migrations, CI, deploy config, public
   API definitions.

## If the repository is new or nearly empty

Ask the human for the stack, the test and lint tools, and what the project
is for, in one message. Then do steps 2 to 4 with their answers, creating
the minimal tooling config needed for `.ai/verify.sh` to run.

## Finish

Report in at most 15 lines: what you filled in, the verify result, and a
list of anything you were unsure about, phrased as questions. Do not commit;
the human reviews this setup once.

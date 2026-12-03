# Work a task

You are given a task id. Take the task from `ready` to a verified handoff
without involving the human, unless `.ai/WORKFLOW.md` says to stop and ask.

## Steps

1. Read `AGENTS.md`, `.ai/WORKFLOW.md`, `.ai/RISK.md`, and the task file
   (`.ai/bin/aiw path <id>` prints its path). Read Questions and From you:
   the human's answers and review notes there override the original spec.
2. Check the status. If it is not `ready` or `running`, stop and say so.
   If you are not already on the task's branch, run
   `.ai/bin/aiw start <id> --here`. Then make sure the status is `running`.
3. Read the Log. If earlier work exists, continue from it; do not restart.
4. Add your plan to the Log in three to six lines, then implement. Commit in
   small steps with clear messages. Stay inside the spec.
5. Check the stop-and-ask rules in `.ai/WORKFLOW.md` whenever you hit a
   decision. If one applies, write the questions, set `needs-me`, commit,
   and stop.
6. Run `.ai/bin/aiw verify` and each acceptance criterion. Fix and repeat
   until all pass.
7. Get an independent review of the diff against the spec, using
   `.ai/prompts/review.md`. Use a fresh-context reviewer if your tool has
   one (in Claude Code: the `task-reviewer` subagent). If it has none,
   re-read the full diff yourself against that checklist as if someone else
   wrote it. Fix what is found, then run verify again.
8. Fill in Handoff as `.ai/WORKFLOW.md` describes. Tick the acceptance
   criteria that pass. Commit the task file with the work.
9. Run `.ai/bin/aiw set <id> needs-me --needs "review (<risk>)"` and stop.

Your final reply is two lines: the task id and status, and the one-sentence
Result. Everything else belongs in the task file.

# Task workflow

How work moves through this repo. Agents: read this at the start of every task.
The human reads one thing per task: the Handoff section of the task file.
Everything here exists to make that enough.

## Lifecycle

Each task is one file in `.ai/tasks/`. Its `status` field says who holds it.

| Status     | Who holds it | Meaning                                              |
|------------|--------------|------------------------------------------------------|
| `draft`    | agent        | Spec is being written                                |
| `needs-me` | human        | Waiting on the human; the `needs` field says for what |
| `ready`    | agent        | Approved or answered; pick it up                     |
| `running`  | agent        | Being worked on                                      |
| `done`     | nobody       | Accepted by the human                                |
| `dropped`  | nobody       | Abandoned                                            |

The human is asked for exactly three things: approve a spec, answer a
question, review a handoff. Only the human sets `done`.

Change status with `.ai/bin/aiw set <id> <status> --needs "<why>"`.

## Rules for agents

1. **The spec is the contract.** Do what it says and nothing else. Ideas for
   other improvements go under "Not done / follow-ups" in the handoff.
2. **No git writes.** Work in the current branch and leave your changes
   uncommitted in the working tree. Never stage, commit, stash, push or
   merge, and never create or switch branches, unless the human tells you to.
3. **Verify before you hand off.** Run `.ai/bin/aiw verify` and every check in
   the acceptance criteria. Hand off only when they pass. Never weaken, skip
   or delete a check to get a pass; if a check is wrong, that is a question.
4. **Get an independent review.** After verify passes, have a fresh-context
   reviewer run `.ai/prompts/review.md` against your diff. Fix what it finds
   or list it in the handoff.
5. **Keep the human's reading short.** No summary documents, no new README
   sections, no design docs unless the spec asks. The handoff has a hard cap
   of 25 lines.
6. **Keep the task file current.** Add a line to Log when you start, when you
   change approach, and when you stop. Someone resuming with no memory of
   this session must be able to continue from the file alone.

## When to proceed and when to stop

Proceed, and record it under Assumptions, when the choice is local and easy
to undo: naming, internal structure, which of two equivalent approaches.

Stop and ask when any of these is true:

- The spec contradicts itself or the code, or an acceptance criterion cannot
  be met as written.
- You need to touch a high-risk path (see `.ai/RISK.md`) the spec does not name.
- You need a new dependency, a schema or data migration, a change to a public
  API or contract, or a change to secrets, CI or infrastructure.
- You would delete or rewrite something substantial that the spec does not mention.
- Verify still fails after three different attempts.
- The work is turning out more than about twice the size the spec implies.

To ask: write every open question under Questions in the task file, each with
the options and your recommendation, then run
`.ai/bin/aiw set <id> needs-me --needs "question: <short summary>"`
and stop. Ask once with everything; do not drip questions.

## Handoff

When the work is verified and reviewed, fill in the Handoff section of the
task file (25 lines at most) and run
`.ai/bin/aiw set <id> needs-me --needs "review (<risk>)"`.

- **Result**: one sentence. Done, partly done, or blocked.
- **Changes**: 3 to 6 bullets describing behavior, not a file list.
- **Evidence**: the verify result, and what each acceptance criterion showed.
- **Assumptions**: choices you made that the spec did not settle.
- **Look at**: the specific places that deserve human judgment, as `file:line`
  with one line on why. Write "nothing" if that is true.
- **Risk**: the tier from `.ai/RISK.md` and the reason.
- **Not done / follow-ups**: anything out of scope or left open.

State plainly what you did not check. An honest "not verified: X" is worth
more than a confident handoff that hides it.

# Write a task spec

The human gives you a short request. Turn it into a spec that a different
agent, with no access to this conversation, can execute without asking the
human anything. The human will spend about one minute approving it, so it
must be short and concrete.

## Steps

1. Create the task file: `.ai/bin/aiw new "<short imperative title>"`. It
   prints the path. (If you cannot run commands, produce the contents of
   `.ai/templates/task.md` filled in, and say so.)
2. Read enough code to ground the spec: find the files involved, how similar
   things are done here, and what tests cover the area. Read `AGENTS.md` and
   `.ai/RISK.md`.
3. Fill in the Spec section:
   - **Goal**: the outcome and the reason, in one or two sentences.
   - **Context**: paths and function names the implementer should start
     from, and any decision already made. Link; do not paste code.
   - **Acceptance criteria**: three to six items, each checkable by running
     a command or making one specific observation. Include a test that
     fails before the change and passes after, wherever that is possible.
     "Works correctly" is not a criterion.
   - **Out of scope**: the nearby things the implementer should leave alone.
   - **Stop and ask if**: the task-specific points where a wrong guess
     would be expensive.
4. Set `risk` in the front matter using `.ai/RISK.md`.
5. If something genuinely blocks writing the spec, put at most three
   questions under Questions, each with options and your recommendation.
   Where a sensible default exists, choose it and state it in the spec
   instead of asking.
6. Hand it over:
   `.ai/bin/aiw set <id> needs-me --needs "approve spec"`
   (or `--needs "question: <summary>"` if you asked questions).

Do not start implementing. Reply with the task id and one sentence.

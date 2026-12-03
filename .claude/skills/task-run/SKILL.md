---
name: task-run
description: Work an approved task from .ai/tasks/ through to a verified, reviewed handoff.
argument-hint: "[task id, e.g. T-003]"
disable-model-invocation: true
---

Read `.ai/prompts/run.md` and follow it exactly.

For the independent review step, delegate to the `task-reviewer` subagent,
wait for its report, and give it the task id and nothing else.

Task id: $ARGUMENTS

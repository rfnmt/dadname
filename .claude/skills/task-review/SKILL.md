---
name: task-review
description: Independent review of a task's diff against its spec. Reports problems only; edits nothing.
argument-hint: "[task id, e.g. T-003]"
disable-model-invocation: true
---

Delegate to the `task-reviewer` subagent with the task id below, wait for
its report, and relay the report unchanged. Do not fix anything.

Task id: $ARGUMENTS

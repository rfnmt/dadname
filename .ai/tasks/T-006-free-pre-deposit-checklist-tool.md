---
id: T-006
title: Free pre-deposit checklist tool
status: needs-me
risk: high
needs: approve spec
branch:
base:
---

## Spec

**Goal**: Visitors answer 10 questions at `/checklist` and instantly see what is still unclear about a property and which package fits, and can leave their mobile number, which turns free visitors into leads.

**Context**:
- Run after T-005 is done and merged.
- Design: `Checklist.dc.html` (see `DESIGN.md`). Its script holds the 10 questions, the scoring rules and the result copy; reproduce them exactly.
- Scoring (from the design): a question is flagged when its answer is "don't know" or differs from its good answer. 0 flags: success tone. 1 to 3: warning. 4 or more: danger. Suggest the full report at 3 or more flags, otherwise the quick check.
- Editors must be able to change the questions: add a `checklist` global (questions[]: text, why, goodAnswer yes | no, flagText; plus result copy). This is a schema change, so add a migration.
- Phone numbers: write `src/lib/phone.ts` to normalise Persian and Arabic digits and accept Iranian mobiles (`09xxxxxxxxx`, `+989xxxxxxxxx`). T-007 reuses it.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [ ] `.ai/bin/aiw verify` passes, with the new migration committed and types regenerated.
- [ ] `/checklist` matches `Checklist.dc.html`: dark banner, question list with yes / no / don't know, a sticky result panel that updates on every answer, progress bar, flagged items, suggested package with a link to `/order?package=<id>`.
- [ ] `npm run seed` fills the `checklist` global with the design's 10 questions.
- [ ] "Send the result" saves a `leads` entry (type checklist) with the answers and flags in `details`, through a server action with validation and a honeypot.
- [ ] Tests cover: the scoring function (0, 1, 3 and 4 flags, unanswered questions, inverted good answers), `phone.ts` (Persian digits, spaces, `+98`, invalid numbers) and the lead action.
- [ ] The tool works by keyboard alone (each answer group is a labelled radio group) and at 390px wide.

**Out of scope**: sending alerts for the lead (T-007 adds alerts for every lead type); emailing or texting the result to the visitor.

**Stop and ask if**:
- The scoring in the design is ambiguous for a case the tests need.
- Storing answers together with a phone number raises a privacy question the spec doesn't settle.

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

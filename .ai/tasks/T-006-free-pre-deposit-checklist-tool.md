---
id: T-006
title: Free pre-deposit checklist tool
status: needs-me
risk: high
needs: review (high)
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

- [x] `.ai/bin/aiw verify` passes, with the new migration committed and types regenerated.
- [x] `/checklist` matches `Checklist.dc.html`: dark banner, question list with yes / no / don't know, a sticky result panel that updates on every answer, progress bar, flagged items, suggested package with a link to `/order?package=<id>`.
- [x] `npm run seed` fills the `checklist` global with the design's 10 questions.
- [x] "Send the result" saves a `leads` entry (type checklist) with the answers and flags in `details`, through a server action with validation and a honeypot.
- [x] Tests cover: the scoring function (0, 1, 3 and 4 flags, unanswered questions, inverted good answers), `phone.ts` (Persian digits, spaces, `+98`, invalid numbers) and the lead action.
- [x] The tool works by keyboard alone (each answer group is a labelled radio group) and at 390px wide.

**Out of scope**: sending alerts for the lead (T-007 adds alerts for every lead type); emailing or texting the result to the visitor.

**Stop and ask if**:
- The scoring in the design is ambiguous for a case the tests need.
- Storing answers together with a phone number raises a privacy question the spec doesn't settle.

## Questions

None.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>

## Log

- 2026-12-07: approved by the human in session; started. Plan:
  1. `checklist` global (intro copy, questions[], result copy, quick/full package relationships) + migration + types.
  2. Pure scoring in `src/lib/checklist.ts`; the page's client component and the server action both use it (the action recomputes flags from the CMS, never trusts the client).
  3. `/checklist` page: one `<form>` with native radio groups per question (keyboard for free), sticky result panel, mobile field, honeypot.
  4. `src/lib/phone.ts` already exists from T-004 (`normalizeMobile`); reuse it, add the bare `+989…` test case.
  5. Seed fills the global with the design's 10 questions and links the «بررسی سریع» / «گزارش کامل» packages.
- 2026-12-07: implemented; verify passes; checked keyboard-only and 390px in headless Chrome. Fresh-context review: no code defects. Fixed its two points (success notice announced via role=status; answers keyed by question id, not position). Copy and privacy calls left for the human (see Handoff). Stopped at handoff.
- 2026-12-07: human asked for the sent copy to say we'll contact them; changed seed copy and the dev DB global, closed KI-15.
- 2026-12-07: owner confirmed the privacy point and asked to commit and push.

## Handoff

- **Result**: Done. `/checklist` works end to end and saves checklist leads. Privacy of storing answers with the mobile confirmed by the owner.
- **Changes**:
  - New `checklist` global (intro, questions with good answer and flag text, result copy, quick/full package links) plus an additive migration (two new tables).
  - `/checklist` page from `Checklist.dc.html`. Each question is a native radio group, so arrow keys work. The sticky result panel updates live: progress, tone badge, flags and the suggested package with `/order?package=<id>`.
  - «ارسال نتیجه» runs a server action. It checks the honeypot and the mobile number (`normalizeMobile`), then recomputes flags and the package from the CMS (nothing from the client is trusted) and saves a `leads` entry of type checklist.
  - Scoring is one pure function, `src/lib/checklist.ts`, used by both the page and the action. The seed fills the global with the design's 10 questions.
- **Evidence**: `aiw verify` PASS (94 tests). Unit tests cover scoring (0/1/3/4 flags, unanswered, inverted answers, unknown) and phone (`+989…`, Arabic digits). Integration tests cover the seeded global, invalid mobile, no answers, a saved lead with server-side flags and package, and the honeypot. Headless Chrome: answered and submitted by keyboard alone; no horizontal scroll at 390px; the lead appeared in the dev DB.
- **Assumptions**: `phone.ts` already existed from T-004, so I reused it and added tests. At least one answer is required to send. The lead also stores the suggested package and its service. Answers are keyed by question id. Per your note, the contact copy promises a call back rather than a sent result (label, hint and success text differ from the design; KI-15 closed).
- **Look at**:
  - `src/globals/Checklist.ts`: the field labels editors will see.
- **Risk**: high. Schema change plus migration, and a public form that stores personal data.
- **Not done / follow-ups**: `/order` does not exist yet (T-007), so the order button 404s for now. No rate limit (KI-13, updated). New KI-14: `max-w-xs/sm/md` compile to nothing on the guide pages. Two test leads (09121112233) are in the dev DB.

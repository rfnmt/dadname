---
id: T-002
title: Design tokens, base UI components and site shell
status: needs-me
risk: medium
needs: approve spec
branch:
base:
---

## Spec

**Goal**: The public site has the design system's tokens, the base components and the site shell (header with a phone menu, footer, dark band), so every page task only composes ready parts and nothing restyles them per page.

**Context**:
- Run after T-001 (done). Read `DESIGN.md` first; it links the design system and the page canvas and explains how to read them.
- Design system files to implement: `project/tokens.json`, `project/components/bundle.css` (reference styles), `project/components/bundle.js` and `project/components/index.d.ts` (reference components and props), `project/components/<Name>/README.md` (usage rules). Canvas: `Footer.dc.html`, and the header and dark bands in `Main.dc.html`.
- App entry: `src/app/(frontend)/layout.tsx` (already loads Vazirmatn and sets `dir="rtl"`).
- In scope from `KNOWN_ISSUES.md`: KI-3 (one source for tokens) and KI-5 (phone menu).
- Decisions: plain CSS (one global tokens stylesheet plus CSS Modules), no Tailwind. Icons from `lucide-react`. Tests with Vitest and Testing Library. These three dev/runtime dependencies are approved for this task. Header and footer take their links as props here; T-004 wires them to the CMS.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [ ] `.ai/bin/aiw verify` passes, and `.ai/verify.sh` now also runs `npm test`.
- [ ] `src/design/tokens.json` is an exact copy of the design system's `project/tokens.json`. `npm run tokens` generates `src/app/(frontend)/tokens.css` (light values on `:root`, dark values under `[data-theme="dark"]`, spacing, radius, size and shadow variables, `--font-sans`). A test fails if the committed CSS differs from a fresh generation; prove it by changing one token value and seeing the test fail. KI-3 is moved to Fixed (app side).
- [ ] `src/components/ui/` has `Button`, `Badge`, `TextField`, `Notice`, `ServiceCard`, `PackageCard` and `Steps` with the names and props in the design system's `index.d.ts`. `src/lib/toFa.ts` converts digits to Persian.
- [ ] `src/components/site/` has `SiteHeader`, `SiteFooter` (matches `Footer.dc.html`), `DarkBand` (sets `data-theme="dark"` and draws the dot-grid texture and saffron glow) and `GlassCard`.
- [ ] Below 900px the header's links collapse into a menu button (`aria-expanded`, `aria-controls`); the panel closes on Escape and on link click, focus returns to the button, and the order button stays visible. KI-5 is moved to Fixed.
- [ ] Tests cover: `toFa`; `Button` renders an `<a>` when given `href`; every status `Badge` renders its text and an icon; the header menu toggles `aria-expanded` and closes on Escape.
- [ ] `/design-preview` (with `robots: noindex`) shows every component and the shell in light and dark, and matches the design system previews when compared side by side. Hover lift and floating motion are disabled under `prefers-reduced-motion`.

**Out of scope**: Payload collections and globals; real page content and page illustrations (T-004 and later); SEO tags.

**Stop and ask if**:
- You can't read the design system or canvas artifacts.
- A component needs a prop, state or style the design system doesn't define.
- A token pair fails WCAG contrast (4.5:1 text, 3:1 large text and controls) in either theme.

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

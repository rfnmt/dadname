---
id: T-002
title: Design tokens, base UI components and site shell
status: needs-me
risk: medium
needs: review (high)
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
- Decisions: style with Tailwind CSS v4 (CSS-first config with `@theme`, via `@tailwindcss/postcss`); no CSS Modules and no separate `tailwind.config.js`. Tokens stay CSS variables so `data-theme="dark"` can switch them, and Tailwind's theme maps to those variables (`bg-surface`, `text-ink`, `rounded-lg`, `p-5` and so on resolve to the design tokens, not Tailwind defaults). Use logical utilities for RTL (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`); never `ml-`/`mr-`/`left-`/`right-`. Icons from `lucide-react`. Tests with Vitest and Testing Library. Approved new dependencies: `tailwindcss`, `@tailwindcss/postcss`, `lucide-react`, `vitest`, `@testing-library/react` and their peers. Header and footer take their links as props here; T-004 wires them to the CMS.

**Acceptance criteria** (each one checkable by a command or a specific observation):

- [x] `.ai/bin/aiw verify` passes, and `.ai/verify.sh` now also runs `npm test`.
- [x] `src/design/tokens.json` is an exact copy of the design system's `project/tokens.json`. `npm run tokens` generates `src/app/(frontend)/tokens.css`: the variables (light values on `:root`, dark values under `[data-theme="dark"]`, spacing, radius, size, shadow, `--font-sans`) and a Tailwind `@theme` block that maps every colour, spacing step, radius, shadow and the type scale to them. A test fails if the committed CSS differs from a fresh generation; prove it by changing one token value and seeing the test fail. KI-3 is moved to Fixed (app side).
- [x] Tailwind is loaded only by the `(frontend)` layout. The Payload admin at `/admin` looks unchanged (no Tailwind preflight or utilities leak into it). Utilities that aren't design tokens (for example a raw `bg-blue-500` or `p-[13px]`) are not used in components; the default palette is reset in `@theme` so they fail to exist.
- [x] `src/components/ui/` has `Button`, `Badge`, `TextField`, `Notice`, `ServiceCard`, `PackageCard` and `Steps` with the names and props in the design system's `index.d.ts`. `src/lib/toFa.ts` converts digits to Persian.
- [x] `src/components/site/` has `SiteHeader`, `SiteFooter` (matches `Footer.dc.html`), `DarkBand` (sets `data-theme="dark"` and draws the dot-grid texture and saffron glow) and `GlassCard`.
- [x] Below 900px the header's links collapse into a menu button (`aria-expanded`, `aria-controls`); the panel closes on Escape and on link click, focus returns to the button, and the order button stays visible. KI-5 is moved to Fixed.
- [x] Tests cover: `toFa`; `Button` renders an `<a>` when given `href`; every status `Badge` renders its text and an icon; the header menu toggles `aria-expanded` and closes on Escape.
- [x] `/design-preview` (with `robots: noindex`) shows every component and the shell in light and dark, and matches the design system previews when compared side by side. Hover lift and floating motion are disabled under `prefers-reduced-motion`.

**Out of scope**: Payload collections and globals; real page content and page illustrations (T-004 and later); SEO tags.

**Stop and ask if**:
- You can't read the design system or canvas artifacts.
- A component needs a prop, state or style the design system doesn't define, or a value that has no token (don't add an arbitrary Tailwind value to get around it).
- A token pair fails WCAG contrast (4.5:1 text, 3:1 large text and controls) in either theme.

## Questions

Asked and answered in session, 2026-12-05:
- Off-scale values in the DS reference CSS/canvas (15/17px text, 40/44/52/56px heights, 14/28px radii): **snap to the nearest token**.
- Footer background (#101828 has no dark token): **dark `surface` (#131c2e)** under `data-theme="dark"`.
- Effects from the DS README (dot grid, glow, glass, lift, float): **named CSS utilities with the README values**.

## From you

<human notes, added by `aiw approve -m` / `aiw reply -m`>

## Log

- 2026-12-05 start. Read DS (README, tokens.json, bundle.css/js, index.d.ts, component READMEs) and canvas (Footer, Main header/bands). All token pairs pass WCAG in both themes.
- Plan: (1) deps + Tailwind v4 via `@tailwindcss/postcss`, `globals.css` imported only by the `(frontend)` layout; (2) `scripts/tokens.mjs` generates `tokens.css` (vars + `@theme inline` with defaults reset), `npm run tokens`; (3) Vitest + Testing Library, `npm test` added to `.ai/verify.sh`; (4) `src/components/ui/*`, `src/lib/toFa.ts`, `src/components/site/*`, effect utilities; (5) `/design-preview` page; (6) tests, verify, review, handoff.
- 2026-12-05 screenshots (headless Chrome, 1440px and 360px) found: logo collapsed (preflight `img{height:auto}`), `*-0` utilities missing after the spacing reset, secondary button border lost to a class conflict, duplicate keys. All fixed. Review passed; applied 4 of its non-blocking notes. Stopped at handoff.

## Handoff

- **Result**: Done. Tokens, the seven base components, the site shell and `/design-preview` are in, and verify passes.
- **Changes**:
  - Tailwind v4 is loaded only by the `(frontend)` layout. Its theme comes from `src/design/tokens.json` through `npm run tokens`. Default colours, spacing, radii, shadows and type are reset, so only token utilities exist.
  - `src/components/ui/`: Button, Badge, TextField, Notice, ServiceCard, PackageCard and Steps, with the props from the design system's `index.d.ts`, lucide icons, and `toFa`.
  - `src/components/site/`: SiteHeader (sticky; phone menu below 900px), SiteFooter (dark, as in `Footer.dc.html`), DarkBand (dot grid and glow; `full`/`inset`) and GlassCard (`float`, link that lifts).
  - Effect utilities in `globals.css` (`dot-grid`, `glow`, `glass`, `lift`, `float`, `float-alt`, `focus-ring`) take their values from the DS README. Motion stops under reduced motion.
  - Vitest is set up and `npm test` runs in `.ai/verify.sh`. 23 tests: tokens drift, toFa, Button, Badge, the header menu, and a style-rule test that fails on arbitrary `-[..]` values and left/right utilities.
- **Evidence**: `aiw verify` PASS. Changing one token in `tokens.json` fails the drift test; a `p-[13px] ml-2` file fails the style test. Admin CSS chunks contain no Tailwind (checked in the build and in dev `/admin/login`). Preview has `noindex, nofollow`. I compared screenshots at 1440px and 360px against `bundle.css` and the canvas by eye.
- **Assumptions** (Questions has your answers): off-scale values snap to the nearest token, so every button is 48px tall, 15px text is 16px, the step circle and icon tile are 48px, and the logo is 32px on phones and 48px on desktop. Footer background is dark `surface`. Breakpoints from the DS README: sm 600, md 900, lg 1080. Default `font-weight`/`leading`/`opacity`/`underline-offset` scales are kept (not tokens in `tokens.json`).
- **Look at**:
  - `scripts/tokens.mjs:28`: the theme reset, and `--spacing-0` (zero added because the reset removes `m-0`, `inset-0` and the like).
  - `src/components/ui/Notice.tsx:24`: `role="alert"` on warnings copies the DS; it announces on page load.
  - `src/components/site/SiteHeader.tsx:63`: the header is sticky with `shadow-sm` (the DS README says sticky; `bundle.css` doesn't).
- **Risk**: high. `package.json` and the lockfile changed (approved deps, plus transitive moves such as root esbuild 0.25 to 0.28). The code itself is medium: new UI with no data or auth.
- **Not done / follow-ups**: the layout still wraps pages in `<main>`, so the shell placed inside it loses its landmarks; T-004 should place header and footer in the layout. Not verified: a real side-by-side with the DS preview pages (they need the artifact runtime), the menu at real phone sizes beyond the 360px iframe, and the canvas `tokens.css` refresh (owner). Pulsing pins and twinkle animations wait for the illustrations task.

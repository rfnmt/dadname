# Design hand-off

The source of truth for how Dadname looks. Read this before building any UI.

## Where the designs live

| What | Link | Read first |
| --- | --- | --- |
| Design system (tokens, components, brand rules) | https://claude.ai/artifact/JPSCNvTBPPasuSB2XoXcQh | `project/README.md`, then `project/tokens.json` |
| Website page designs (canvas) | https://claude.ai/artifact/B1aS5vYhV8x1HS8BwpdLmT | the artboard for your page (table below) |
| Logo exploration (history only) | https://claude.ai/artifact/EnZ8vMmb11ei9fkSTzgXyx | nothing; the final logo is in `brand/logo/` |

Both artifacts are private to the owner's claude.ai account. Agents running in Claude Code on that account read them with the Artifact tool, `action: "read"`, the artifact `url` and a file `path`:

- Design system: `project/README.md`, `project/tokens.json`, `project/components/bundle.css` (reference styles), `project/components/bundle.js` (reference components), `project/components/<Name>/README.md` (usage rules per component).
- Website canvas: `project/<Artboard>.dc.html`. Each file is one full page in HTML with inline styles and inline SVG illustrations. Copy markup, spacing, copy text and SVG paths from it; don't import the file.

If you can't read the artifacts, stop and ask the owner to share them. Don't guess the design.

## Page map

| Artboard | Route | What it is |
| --- | --- | --- |
| `Main.dc.html` | `/` | Home page for all legal services. Real estate is featured, not the whole page |
| `RealEstate.dc.html` | `/services/real-estate` | Real-estate service landing: packages, sample report, checks, FAQ |
| `Family.dc.html` | `/services/<slug>` for any service whose status is "soon" | Coming-soon service template with a waitlist form |
| `Checklist.dc.html` | `/checklist` | Free "before the deposit" checklist tool |
| `Order.dc.html` | `/order` | Order form (manual payment) and its confirmation state |
| `Guide.dc.html` | `/guides/<slug>` | Guide article with lawyer review, table of contents and calls to action |
| `Footer.dc.html` | every page | Shared footer |

The guides index (`/guides`) has no artboard yet: build it from the guide cards on `Main.dc.html`.

## Rules the designs follow

- Persian, `dir="rtl"`, Vazirmatn only, Persian digits in copy, Jalali dates. Logical CSS properties only; in Tailwind, the logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
- Colours, type, spacing and radii come from `tokens.json`. The app styles with Tailwind CSS v4, whose theme is generated from those tokens. Never hard-code a hex or an arbitrary value that has a token. The design system's `bundle.css` and the canvas's inline styles are references to translate into Tailwind utilities, not CSS to copy.
- Every page opens with a dark band: the section gets `data-theme="dark"` and the tokens switch. It carries one custom vector illustration, the dot-grid texture and a soft saffron glow.
- Illustrations are inline SVG in the artboards. In the app they become React components (one file each); keep their `aria-label` or `aria-hidden`.
- Motion (floating pieces, pulsing pins, card lift on hover) stops under `prefers-reduced-motion`.
- No religious or traditional-architecture motifs: no arches, domes or Islamic star patterns. No stock photos.
- Prices, contact details and the guide's lawyer name in the designs are placeholders (`KNOWN_ISSUES.md` KI-6). Real values come from the CMS.

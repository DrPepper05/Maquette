# CLAUDE.md

Instructions for Claude Code sessions working in this repository.

## Home page (user decision, 2026-12-05)

The home page and `privacy.html` are now plain static files at the repository root (`index.html`, `style.css`, `app.js`, `fonts/`). They use **Onest**, with the wordmark in **Outfit Black**, both self-hosted. The font rule below applies to the other pages, not to these two. `build.mjs` copies them into `dist/`; the earlier home page is in the tag `archive/site-2026-12-05`.

## Typography — closed set, no exceptions

The site loads exactly three typefaces (declared in the font `<link>` in `index.html`'s `<head>`, and duplicated in every other entry point — `Mobila/`, `furniture/`, `components/mobila/`, each `showcase/*` page):

- **Bricolage Grotesque** — display typeface: `h1`–`h3`, card/section titles.
- **Plus Jakarta Sans** — body copy, UI text, buttons.
- **DM Mono** — small monospace labels and data only (not prose — see the ban below for its main misuse).

Never add a fourth typeface: no new Google Fonts family, no custom `@font-face`, no system-font override for a one-off section. If a section needs a different feel, get it from weight, size, tracking, or color within these three — not a new font import. This applies to every file that duplicates the font `<link>`, not just `styles/base.css`.

**Exception (user decision, 2026-11-24):** the fictional client mockups in `projects/*/` (Northwind, Lumen, Forge, Verdant, Atlas — the pages screenshotted into `assets/projects/*.jpg` for the carousel) each use their own brand typefaces so they read as different companies. This exemption covers only `projects/*/`; Maquette's own pages stay on the three fonts above.

**Exception (user decision, 2026-11-28; name back to Bobro 2026-11-29):** `bobro/` is the product page for Bobro, a separate product made by Maquette. It uses Bobro's own brand look from the app: **Pixelify Sans** (pixel display) and **Atkinson Hyperlegible** (body). This exemption covers only `bobro/`.

## Banned pattern: monospace dot-separated "eyebrow" labels

Do not use this pattern anywhere, including new sections or components:

> `WEBSITES · AUTOMATIONS · SOFTWARE`
> `100% OWNERSHIP · ZERO FOG · WEEKLY SPRINTS`

Recognize it by these traits together, regardless of class name: **uppercase + DM Mono (monospace) + wide letter-spacing (~0.2em or more) + short phrases joined by " · "**. In this codebase it's the `.eyebrow` and `.mono` classes in `styles/base.css`, used across `components/{contact,faq,services,why,mobila}` and the header tagline.

**Why:** explicitly flagged by the user (2026-11-03) as reading like generic AI-generated filler ("vibe-coded"), not this site's own voice.

**How to apply:** don't introduce new instances of this look in any future work. This is a forward-looking rule, not a cleanup instruction — existing instances stay until the user separately asks for them to be removed or restyled.

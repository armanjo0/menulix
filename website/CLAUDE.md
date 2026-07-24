# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

Marketing/landing site for **Menulix**, a digital-menu & QR-ordering platform for restaurants (built for the Kurdistan/Iraq market). Not a personal portfolio — that description is stale. Single page (`index.html`) covering hero, features, how-it-works, theme previews, and a contact CTA band, plus a footer with real contact links.

## Brand

- Colors: Primary Blue `#0B4EA2`, Dark Blue `#093A78`, Light Blue `#DCEBFA`, Background `#F8FAFD`, White `#FFFFFF`, Text `#1F2937` — defined as CSS custom properties at the top of `style.css`. Reuse these tokens; don't hardcode new hex values.
- Type: Fraunces (display/headings) + Inter (body/UI) for English; Noto Kufi Arabic (display) + Noto Sans Arabic (body) take over automatically under `[dir="rtl"]` (see i18n below). All loaded via the Google Fonts `<link>` in `index.html`.
- Signature visual motif: a QR-finder "bracket" icon (`#icon-qr-bracket` in the SVG sprite) used on eyebrows/section labels, and a floating phone/menu-card mockup in the hero — ties the design back to "digital menu + QR code" rather than being generic decoration.
- Real contact info baked into CTAs/footer: WhatsApp `+964 774 036 2000` (wa.me links), tel: link, Facebook, Instagram. Don't invent additional contact channels (e.g. an email address) that weren't provided.

## Tech stack

Plain HTML/CSS/JavaScript — no framework, no build step, no package manager. Keep it that way unless the user explicitly asks to introduce tooling (a bundler, a framework, npm scripts, etc.). All icons are inline SVG (`<symbol>` sprite at the top of `index.html`, referenced via `<use>`) — no icon library dependency. `css/` and `js/` subfolders were flattened to the repo root (`style.css`, `script.js`) — keep new files there too rather than reintroducing subfolders.

## Internationalization (English / Arabic / Kurdish Sorani)

- All visible copy lives in `translations.js` (`window.MENULIX_I18N.en/ar/ckb`), keyed by dot-style string keys (e.g. `"hero.h1"`). `index.html` elements carry `data-i18n="key"` (text/innerHTML) or `data-i18n-aria-label="key"` (accessible labels) — no copy should be hardcoded directly in the HTML without a matching key in all three languages.
- `script.js` applies the language: swaps `innerHTML`/`aria-label` for every tagged element, flips `<html lang dir>`, updates `<title>`/meta description, rewrites the `text=` param on every `.wa-link` WhatsApp link, and remembers the choice in `localStorage` (`menulix-lang`). Default is English on first visit.
- Arabic and Kurdish Sorani are both RTL — `[dir="rtl"]` CSS overrides in `style.css` handle the font swap and the handful of hardcoded `left`/`right` positioned elements (hero QR chip/order toast, ticket notch, language menu) that don't auto-mirror with flexbox. If you add new absolutely-positioned decorative elements, add their RTL mirror there too.
- The Arabic/Kurdish copy was AI-translated, not reviewed by a native speaker — flag that to the user if asked about launching publicly, and prefer a native review pass before this goes live.

## Conventions for this project

- Static files only: `.html`, `.css`, `.js`, plus an assets/images folder. No compilation or transpilation step.
- Since there's no build step, "running" the site means opening `index.html` directly in a browser, or serving the folder with a simple static server (e.g. `python -m http.server`) if a feature requires `fetch`/modules that don't work over `file://`.
- No test framework is set up. Don't add one speculatively — if the user wants tests later, ask what they want covered first.
- Deployment target has not been decided yet (GitHub Pages, Netlify, Vercel static, etc. are all plain-HTML-friendly options) — ask before assuming one.

## Working here

Update this file as real structure, pages, and conventions get established, rather than letting it go stale while the codebase grows.

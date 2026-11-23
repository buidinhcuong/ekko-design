# Changelog

## 1.1.0 (2026-11-23)

- Italic emphasis now uses **Newsreader 60pt** (the 60pt optical-size cut) instead of default Newsreader.
  The 60pt cut has finer hairlines and higher thick–thin contrast, which is the Ekko brand look.
  - Added `assets/fonts/newsreader-60pt/`: 7 italic `.ttf` files (ExtraLight 200 → ExtraBold 800) + OFL license.
  - `ekko-tokens.css` declares `@font-face 'Newsreader 60pt'`; `--font-secondary` puts it first, and the new
    `--font-secondary-settings: 'opsz' 60` pins Google's variable Newsreader to 60pt as a fallback.
  - Tailwind v4 theme and v3 preset add `'opsz' 60` to `font-secondary` / `font-serif`.
  - Updated `SKILL.md`, `typography.md` (why 60pt, how to use it in CSS, Figma, PPTX, native apps),
    `brand-and-slides.md` and both templates.
- Figma check: tokens, styles, components and icons are unchanged since the 1.0.0 export.
- README: install commands now point to `buidinhcuong/ekko-design-skills`.

## 1.0.0 (2026-10-26)

First release.

- Skill `ekko-design-system`: tokens, rules, components, icons, brand and slides, taken from the Figma file
  "[Ekko UI] - Design System" (302 variables, 88 text styles, 17 effect styles, 64 component sets, 4,567 icons)
  and the Brand Guideline v2.0 pages.
- Code tokens: CSS variables (light/dark), Tailwind v4 theme and Tailwind v3 preset.
- Assets: 13 logo SVGs, 3 K-Wave SVGs, 14 UI icons, a UI starter template and a slide master template (1920×1080).
- Scripts: `export-figma.js` (Figma → tokens.json) and `build_tokens.py` (tokens.json → code + docs).

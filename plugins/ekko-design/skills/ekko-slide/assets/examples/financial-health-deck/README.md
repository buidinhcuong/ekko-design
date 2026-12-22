# Deck 01: Financial Health Package (27 slides)

A complete, real Ekko sales deck built only with the `ekko-slide` skill (`templates/slide-layouts.css`), plus the K-Wave line library,
tokens, fonts and icons from `ekko-design-system` and the phone frame from `ekko-app-mockup`. This is **Deck 01**, the Ekko editorial style (brand-colour slides, K-Wave, inset cards). **Deck 02**
(`../financial-health-deck-02/`) has the same content in the editorial grid style. Use it as the reference for how a full deck should
look and flow. It shows layout choice per slide, light/brand rhythm, section dividers, and photo, phone and logo handling.

![Overview of all 27 slides](previews/overview.jpg)

## Open, edit, rebuild

- **View:** open `index.html` in a browser, ideally served over HTTP so all images load. From the `skills/` folder
  (it must include `ekko-design-system`), run `python3 -m http.server`, then open
  `/ekko-slide/assets/examples/financial-health-deck/index.html`.
  Use ← → or click to page, P to print or save as PDF, and add `?clean` to hide the hint. `#12` opens slide 12.
- **Edit:** change the slide markup in `src/slides-1.html` (slides 1–9), `src/slides-2.html` (10–18) and
  `src/slides-3.html` (19–27). Deck-only CSS goes in `src/deck.css`.
- **Rebuild:** `python3 src/build.py` writes `index.html`. It inlines `ekko-slide/assets/templates/slide-layouts.css`
  directly, so any layout fix in the skill shows up here on the next build.
- **Previews:** `previews/slide-NN.jpg` (1920 × 1080) and `previews/overview.jpg` were rendered from the built deck
  with headless Chrome, after fonts and images had loaded.

`index.html` links `ekko-design-system/assets/tokens/ekko-tokens.css` and `…/k-wave/lines/kwave.js` by relative path.
If you start a new deck from this one, copy the folder into the project together with `tokens/`, `fonts/`,
`k-wave/lines/kwave.js` and `icons/` (from `ekko-design-system/assets/`) and `templates/slide-layouts.css`
(from `ekko-slide/assets/`), then update the paths in `src/build.py`. Deliverables must not link into
the skill folder.

## Slide map

| # | Layout (`.L-…`) | Background | What it shows / technique |
|---|---|---|---|
| 1 | cover-mega | midnight | 3D phone pair (home with the limit + salary advance success, `ekko-app-mockup` `mockups-3d/`) instead of a photo; loop-cascade K-Wave behind the phones |
| 2 | intro-statement | white | Big statement, with a 6-photo strip as the `.a-list` (`.strip`) |
| 3 | index-cells | paper | Logos grouped as media / clients / awards / investors, with quotes underneath |
| 4 | editorial | white | Case study: photo plus a framed publication page |
| 5 | table-ruled | white | Clients by industry: ruled rows with logo tiles (`.logos .tile`) |
| 6 | columns-numbered | midnight | Full-width 102 px title; tone-on-tone `bg-wave` (twin-curl, payday-blue-800) |
| 7 | split-media `.bottom` | white | Text group anchored to the bottom margin; photo in an inset card |
| 8 | split-media `.flip.bottom` | white | Report image in a neutral (`grey-100`) inset card, with a QR code and logo in the foot |
| 9 | section-number | blue | `SECTION 1` pill, 01 numeral, plain title (no arrow), full-width triple-loop background wave |
| 10 | stair-blocks | paper | 4 steps as stepped blocks in one hue that builds (`.blk.t1` → `.t2` → `.t3` → `.blue`) |
| 11 | device-row | white | 5 phones: first login flow (real screens: start, phone number, OTP, password, home) |
| 12 | device-row | jade | 5 phones: salary advance in 15 seconds (real *Ứng lương* screens) |
| 13 | split-media `.flip.bottom` | white | Phone in a neutral card with the **mascot** (budgeting) on its corner; limit formula (`.frac`) |
| 14 | split-media `.bottom` | midnight | HR portal dashboard on the laptop mockup (`assets/desktop/`, from ekko-app-mockup), bleeding off a grey card |
| 15 | index-cells | paper | Integration partner logos, scaled up to fill the slide |
| 16 | table-ruled + `.grid3` | white | Comparison table on 3 columns aligned to the 12-col grid |
| 17 | split-media `.flip.bottom` | paper | Pricing options as stacked white cards, with an outlined "mixed model" bar |
| 18 | section-number | blue | Section 2: meander background wave |
| 19 | split-media `.bottom` | white | Two phones on a neutral card (Ekko Lover: the *Giáo dục tài chính* home and the lesson path); **mascot** (reading a finance book) above the title |
| 20 | bento | white | Workshops: neutral title and KPI tiles, one Payday Blue tile, photos, logo tile |
| 21 | section-number | blue | Section 3: zigzag-loops background wave |
| 22 | split-media `.flip.bottom` | white | 3D phone pair (home with meal ordering + company notice) on a neutral card, numbered list |
| 23 | timeline | white | 3 roll-out stages with photos and checklists |
| 24 | image-band | white | Full-width photo band, with 3 security facts below |
| 25 | quote-photo | blue | Closing quote with photo; meander background wave |
| 26 | kpi-grid (3 cols) | white | 6 KPIs, with two donuts in Payday Blue tints and legends (`.legend`) |
| 27 | closing-framed | midnight | Contact sheet framed over a full-bleed photo; **mascot** (peace wink) above "Book a demo" |

## Colour and mascot

- **Few colours per slide.** Each slide has one background and one accent; cards and media panels are neutral
  (`grey-100` on White, White on Paper). The colour comes from the rhythm of full brand slides (Midnight, Payday
  Blue, Jade), not from mixing brand colours on one slide. Steps and charts use tints of Payday Blue.
- **Three mascot stickers in 27 slides** (`assets/mascot/`, from `ekko-design-system/assets/mascot/`), each where its
  mood fits: 13 budgeting (the worked limit example), 19 reading (financial education), 27 peace wink (the closer).
  None on the cover, client logos, security or photos. See `ekko-design-system/references/mascot.md`.

## Deck-only CSS (`src/deck.css`)

These classes are specific to this deck. Promote one into `slide-layouts.css` when a second deck needs it.

- `.logos`, `.tile`: logo walls. Set tile size with `--tw` / `--th`, and use `.bare` for logos with no tile.
- `.strip`: a 6-photo strip under an intro statement.
- `.pillars-row`: pills on section dividers.
- `.frac`: an inline fraction for formulas.
- `.legend`: a donut chart legend.
- `.tight-kpi`: denser KPI cells.
- `.grid3`: 3 columns that line up with the 12-column grid.

## Notes

- Photos, partner logos and app screens are Ekko's own material, compressed for the repo: the largest side is
  1920 px, and opaque PNGs were converted to JPG. Use them only for Ekko work.
- **App screens are real.** Every phone shows a screen from `ekko-app-mockup/assets/screens/` (see its
  `real-screens.md`), rendered with `real-screen.js` so it carries the Figma *Status Bar/Pro*, saved as
  `assets/screens/<name>.png` at 603 × 1311. Never put an app screenshot into a deck that isn't in that library.
  Exception: slide 19's two *Học tập* (learning) screens, which the library doesn't have yet; replace them once
  they are exported from the Figma page *UI Version 2.0*.
- Slide 13's phone shows 6.000.000đ granted after 12 working days, while the worked example in the text uses
  200.000đ/day. Update one of the two if you reuse that slide.

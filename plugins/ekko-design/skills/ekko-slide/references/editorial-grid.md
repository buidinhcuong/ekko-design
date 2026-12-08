# Editorial grid: the "Deck 02" style

Deck 02 is the second Ekko deck style. It keeps Deck 01's content, photos, app screens and brand, and changes the
layout: a Swiss editorial grid with **ruled cells**. Thick rules split the slide into cells, photos fill their cell
edge to edge (no radius, no shadow), one huge display word anchors the slide, and points are numbered `01.` `02.`.
There is no K-Wave and there are no cards. The layouts came from a 14-frame editorial slide template; they were
re-measured and rebuilt for Ekko (fonts, colours, content). The template itself is not shipped.

- CSS: `assets/templates/editorial-grid.css`, loaded **after** `slide-layouts.css` (it reuses `.slide`, `.em`,
  `.phone`, `.logos`, tokens and fonts from it).
- Example: `assets/examples/financial-health-deck-02/` (27 slides, same content as Deck 01). Its README maps every
  slide to its layout.
- Deck 01 (cards, inset media, K-Wave, 27 `L-…` layouts) is in `slide-layouts.md`. Step 0 of `SKILL.md` asks which one
  the user wants.

## 1. Grid and master

| Part | Value |
|---|---|
| Canvas | 1920 × 1080, background `grey-100` (`.slide.eg`) |
| Margins | 90 px left and right |
| Columns | 6 × 270 px with 24 px gutters; columns start at x = 90, 384, 678, 972, 1266, 1560 |
| Header band | 0–89 px: Ekko symbol (Payday Blue) + deck name left, section + page number right, 20 px. Macro in the example: `{{H|Section · Topic|07}}` |
| Header rule | 3 px, full width, at y 89 |
| Rules | `<i class="hr">` (3 px tall) and `<i class="vr">` (3 px wide), in `--rule` (Midnight; White on blue) |
| Cells | `.cell` boxes placed between rules, 3 px clear of each rule (a rule at y 703 → cell from y 706) |
| Footer (optional) | `.eg-foot`, 20 px, 33 px from the bottom |
| Positioning | everything absolute (`.a` + left/top/width), so Claude Slides and the PPTX keep the exact geometry |

The common rule lines are the ones the layouts share: vertical at x ≈ 653–677 (one third) or 1252 (two thirds),
horizontal at y ≈ 375, 389, 539, 703–706 or 992. Reuse them; don't invent a new line per slide.

## 2. Type (Bricolage Grotesque, one Newsreader italic phrase)

| Class | Size | Weight | Use |
|---|---|---|---|
| `.x200` (`.m` = 500) | 200 | 300 | the one display word: *Vision*, *Trusted.* |
| `.x150` (`.m`) | 150 | 300 | cover title, section name, display word that is two words |
| `.x120` | 120 | 300 | big figures (*7–14 days*, *90’*), long section names |
| `.h96` (`.l`) | 96 | 500 | slide title in a heading band |
| `.h72` (`.l`) | 72 | 500 | title in a column |
| `.h64` | 64 | 400 | statement or quote across a wide cell |
| `.h48` (`.l`) | 48 | 500 | title in a narrow side column |
| `.q40`, `.q36` | 40 / 36 | 500 / 600 | sub-heads, list items |
| `.p32`, `.p24`, `.p20` | 32 / 24 / 20 | 300 / 300 / 400 | body |
| `.deco`, `.deco.caps` | 20 / 18 | 400 | small labels (*Benefits for your company*) |
| `.pt` | `01.` 36/500 + text 20 (bold lead-in 24) | | numbered points, 400–540 wide |
| `.tagbar` | 15 caps | 500 | a small dark tag where the template has a grey bar |

The template's own font is replaced by Bricolage Grotesque. Keep the one Newsreader 60pt italic phrase per slide
(`<span class="em">`), Payday Blue on light slides and Lime on blue ones.

## 3. Colour

- Light slides: `grey-100` background, Midnight text and rules, Payday Blue accent. Cells are photos, White
  (`.panel`), `payday-blue-50` (`.tint`), Midnight (`.deep`) or Payday Blue (`.blue`). Use at most one dark or blue cell
  per slide; three brand colours per slide is the limit, as in Deck 01.
- Section openers: `.slide.eg.on-blue` (Payday Blue background, White text and rules, Lime emphasis).
- No K-Wave on Deck 02 slides: the rules are the graphic device.
- Mascot stickers follow `ekko-design-system/references/mascot.md` (2–4 per deck, in a neutral cell or clear space).

## 4. The 14 layouts

Geometry is for 1920 × 1080; "cell" means a box between rules. Example slides are in `financial-health-deck-02`.

| ID | Structure | Use it for | Example |
|---|---|---|---|
| **E01** | Vertical rule at x 664. Left: text, a logo, and a square photo in the bottom-left corner (0, 696, 384²). Right: a photo cell top (667, 92, 595 × 282) beside a small label, a rule at y 375, a wide statement (`h64`/`h96`), and the display word bottom right (`x200`) | Vision, mission, a strong single statement | 2, 24 |
| **E02** | A big media cell top-left (0, 92, 1252 × 614); vertical rule at x 1252, horizontal at y 706. Right column: title (`h48`) + QR or figure. Bottom: 4 numbered points (2 × 2) and a logo cell (1255, 709, 665 × 371) | A report, an event, a photo with 3–4 facts | 8, 20 |
| **E03** | Vertical rule at x 664. Left: small label + tall photo (90, 290, 485 × 700). Right top: a fact, a tag and a photo; rule at y 539; title `h72` and 4 numbered points (2 × 2) | Benefits, reasons, a list with a photo | 6 |
| **E04** | Three bands split by rules at y 419 and 658. Top: *Section 01* (`h96 l`) and a photo right. Middle: the section name across the slide (`x150`, right-aligned). Bottom: a photo left and a note right. Always `on-blue` | Section openers | 9, 18, 21 |
| **E05** | Vertical rule at x 677. Left: title (`h72`) and intro. Right: a big cell (680, 92, 1240 × 614) for a diagram, steps or phones; rule at y 706 and 3–4 points under it | How it works, a process, a product with steps | 10, 19 |
| **E06** | Vertical rule at x 947; a tall photo strip on the far right (1560, 92, 360 × 988). Left: a content cell top; under the y 706 rule a blue figure cell and a tint cell. Middle column: title (`h72`) bottom | Integrations, a big number with logos | 15 |
| **E07** | Three columns split by rules at x 384 and 960. Left: a photo top and a note. Middle: title (`h72`) and text. Right: two stacked cells (rule at y 586), each with a big name (`x120`) and details | Pricing, two options or plans | 17 |
| **E08** | A full-height media cell left (0, 92, 653 × 988); a narrow heading column (x 653–971) with the title as stacked words; a formula or figure cell right (974, 292, 946 × 411); rule at y 703 and points below | A worked example, a calculation, phones with an explanation | 13 |
| **E09** | Quadrants: a cell top-left (0, 92, 960 × 493) and bottom-right (960, 585, 960 × 495), a quote or statement top-right, the display word bottom-left (`x150`/`x200 m`) | Recognition, logos with quotes, a product overview with a dark cell, KPIs | 3, 14, 26 |
| **E10** | Vertical rule at x 653. Left: label, title (`h48`/`h72`), text, a logo or contacts. Right: one big cell (656, 92, 1264 × 988) for a photo, a publication or a tool grid | A case study, a feature list, the closer with contacts | 4, 22, 27 |
| **E11** | A full-width rule at y 703; a centred media cell on it (360, 237, 1200 × 466) under a one-line title (`h64`); a label and 3 numbered points below | Workflows, three short benefits around one photo | 7 |
| **E12** | A heading band (title `h96` + a side note) above a rule at y 389; a full-width band (0, 392, 1920 × 600) for logo rows, phones or three photo columns; a rule at y 992 and a footer | Clients by industry, an app flow, a roll-out in three steps | 5, 11, 23 |
| **E13** | Vertical rules at x 89, 900 and 1180. A big cell (92, 92, 808 × 988) for a table, phones or a photo, a narrow heading column with stacked words, and a list at the right | One platform, many features; a comparison beside a list | 16 |
| **E14** | A full-width band (0, 92, 1920 × 658) with a photo, phones or the app on blue, and a huge centred title below (`x150 m` or `h96`) | The cover, a big product moment, the closing line | 1, 12, 25 |

### Rhythm for a deck

- Cover E14 → statement E01 → proof E09/E10 → clients E12 → benefits E03/E11/E02 → a section E04 per product →
  how it works E05 → app flow E12/E14 → worked example E08 → portal E09 → integration E06 → pricing E07 → roll-out
  E12 → security E01 → closing E14 → numbers E09 → contact E10.
- Don't use one layout three times in a row. A section opener (E04, blue) every 4–7 slides gives the colour rhythm.
- Keep to the shared rule lines so the deck reads as one grid when flipped through.

## 5. Known limits

- **No rotated text.** The template turns some headings 90°. The Claude Slides and PPTX exporters can't keep rotated
  text editable, so Deck 02 sets those headings as **stacked words in a narrow column** (E08, E13). Don't rotate text.
- **Phones and the HR portal** are the same real screens and frames as in Deck 01 (`ekko-app-mockup`). In a cell,
  put phones on a White or tint cell, never over a photo.
- **Balance check** as in `slide-layouts.md` §5: a cell with an empty band taller than ~25% of its height gets bigger
  content (figures to 120, lists to 30–36, logos larger) before anything is added.
- Exporting works as for Deck 01: `references/claude-slides.md` (in Claude) and `references/canva-export.md` (PPTX).

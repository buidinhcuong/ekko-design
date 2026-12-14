---
name: ekko-slide
description: Design and build Ekko slide decks and presentations at 1920×1080. Covers sales and partner decks, pitch decks, proposals, reports, section dividers, KPI slides and product screens. It holds the Ekko slide master (header row, margins, type for slides, backgrounds), 27 editorial layouts on a 12-column grid (slide-layouts.css plus a live template), deck recipes, the K-Wave as a full-width background, a balance check, PDF export, an editable Claude Slides deck (default in Claude), a PPTX export for Canva, and two 27-slide example decks with the same content in two styles: Deck 01 (Ekko editorial: brand-colour slides, K-Wave, cards) and Deck 02 (editorial grid: ruled cells, edge-to-edge photos, 14 layouts in editorial-grid.css). Before any deck or slide work it shows both previews and asks the user to choose Deck 01 or Deck 02. Use it whenever someone asks for Ekko slides, a deck, a presentation, a pitch, a proposal or a keynote. That includes HTML decks, PPTX, Google Slides, Keynote, Figma Slides and Canva, and Vietnamese requests such as "slide", "làm slide", "bài thuyết trình", "pitch deck", "deck giới thiệu", "proposal" or "trình chiếu". Always use it together with ekko-design-system, which holds the tokens, fonts, logos, icons, brand rules and K-Wave lines.
---

# Ekko Slide

This skill turns Ekko content into editorial 1920×1080 decks. The look is Swiss and magazine-like: a strict
12-column grid, one large element per slide, hairlines instead of boxes, Bricolage Grotesque with one Newsreader
60pt italic emphasis, and the K-Wave.

There are two deck styles, each with a full example deck (*Financial Health Package*, same content):

- **Deck 01 · Ekko editorial:** brand-colour slides (Midnight, Payday Blue, Jade), inset cards, K-Wave, the 27
  `L-…` layouts in `slide-layouts.css`.
- **Deck 02 · Editorial grid:** a light grid of ruled cells, photos edge to edge, one huge display word per slide,
  numbered points, section openers on Payday Blue, the 14 `E01–E14` layouts in `editorial-grid.css`.

It builds on **`ekko-design-system`**. Read that skill's `SKILL.md` and `references/brand-and-slides.md` first for
tokens, logo rules, the K-Wave and the voice. Never copy token values into slides; use the token names
(`--payday-blue-500`, `--ekko-midnight`, `--lime-500`, `--jade-200`).

## Step 0: Show both deck styles and let the user choose (always first)

Whenever someone asks for a deck, slides, a presentation, a pitch or a proposal, **start by showing the two styles and
asking which one they want**, before the brief questions and before you design anything.

1. Show the preview `assets/examples/deck-choices.jpg` (both styles, 4 slides each). Where you can show pictures,
   show it (and, if they want more, each deck's `previews/overview.jpg`); otherwise give the paths. In Claude, also give
   the two editable Claude Slides examples (they are private to their owner; for others, the previews are enough):
   - Deck 01: https://claude.ai/artifact/LCL6j5KQhSsL2RU65KL1Bj
   - Deck 02: https://claude.ai/artifact/GSsgV9swMN9ZzcdabdztAB
2. Ask one question, in the user's language, with the two options (use a multiple-choice question tool such as
   `AskUserQuestion` when the agent has one). For example: *"Bạn muốn làm theo mẫu nào: Deck 01 (Ekko editorial:
   nền màu thương hiệu, K-Wave, thẻ) hay Deck 02 (lưới editorial: ô kẻ đường, ảnh tràn ô)?"*
3. Then build in that style:

   | Choice | CSS | Layouts | Example to follow |
   |---|---|---|---|
   | **Deck 01** | `slide-layouts.css` | 27 `L-…` layouts, `references/slide-layouts.md` | `assets/examples/financial-health-deck/` |
   | **Deck 02** | `slide-layouts.css` + `editorial-grid.css` | 14 `E01–E14` layouts, `references/editorial-grid.md` | `assets/examples/financial-health-deck-02/` |

Skip the question only when the user has already named the style ("Deck 02", "kiểu lưới", "giống deck mẫu 01"), or
is editing an existing deck (keep its style). Never mix the two styles in one deck.

## Step 1: Pin down the brief

Before you design, make sure you know these (ask if they aren't obvious):

1. **Audience and goal:** employers/HR (B2B sales), partners, investors, workers, or internal. This sets the flow,
   the tone and the proof you need.
2. **Format:** in Claude, an editable **Claude Slides** deck (default, see below); elsewhere an HTML deck (default),
   PPTX, Google Slides, Keynote or Figma Slides. Also: will it be presented live, sent as a PDF, or both?

> **Default in Claude: a deck people edit in the Claude slide editor.** When this skill runs in Claude (Claude Code,
> the Claude desktop app, claude.ai, including `/ekko-design:ekko-slide`) and the artifact tools are available,
> always deliver the deck as a Claude Slides artifact that can be edited directly in the editor, without being asked:
> build the HTML deck, then convert and publish it with `references/claude-slides.md`. Every element must be
> selectable and editable, and a title, heading or any other text that uses two fonts (Bricolage + the Newsreader
> italic) or two sizes stays **one text box**. Give the user the deck's link, then make the Canva offer (Step 6).
3. **Content:** the real copy, numbers, logos, photos and app screens. Mark any placeholder clearly; placeholders
   never ship. Check that numbers match between the text and the screenshots.
4. **Length and sections:** how many slides, and which 2–4 sections need dividers.

## Step 2: Load the right reference

| You need… | Read |
|---|---|
| Header row, margins, type sizes for slides, backgrounds, the 8 basic archetypes, pitch-deck flow, PPTX/Figma notes | `references/slide-master.md` |
| Choosing a layout per slide, the grid, devices (arrows, pills, hairlines), content limits, do/don't, checklist | `references/slide-layouts.md` |
| How a full deck looks and flows (layout + background + technique for every slide) | Deck 01: `assets/examples/financial-health-deck/README.md` and `previews/overview.jpg` |
| **Deck 02 style:** the editorial grid (6 columns, header band, 3 px rules, type, cells, the 14 layouts E01–E14) | `references/editorial-grid.md`, `assets/examples/financial-health-deck-02/README.md` and `previews/overview.jpg` |
| K-Wave shapes, colour per background, stroke width, full-width background waves | `ekko-design-system/references/k-wave.md` |
| Logo, voice, photography, colour roles | `ekko-design-system/references/brand-and-slides.md`, `color-usage.md`, `typography.md` |
| Mascot stickers (which one, where, how many) | `ekko-design-system/references/mascot.md` |
| Real photos to use (events, workers, Ekko team) | `ekko-design-system/references/photos.md` |
| Phones and app screens on slides | the `ekko-app-mockup` skill |
| Delivering in Claude: the editable Claude Slides deck (convert, upload, publish, editor rules, one box for two fonts) | `references/claude-slides.md` |
| Handing the deck over as an editable file (Canva, PowerPoint, Google Slides, Keynote) | `references/canva-export.md` |

## Step 3: Plan the deck before building it

Write a one-line outline per slide, giving each slide a layout (`L-…`) and a background (`bg-…`). Then check the
rhythm. (These rhythm rules are for Deck 01. For Deck 02 give each slide an `E01–E14` layout and follow the rhythm
in `references/editorial-grid.md` §4; the colour, mascot, real-screen and HR-portal rules below apply to both.)

- Mostly light slides (White or Paper), with a brand slide (Midnight, Payday Blue or Jade) every 3–5 slides.
- Never use the same layout three times in a row.
- Put a section divider (`L-section-number`) every 4–7 slides.
- Use one cover and one closer (`L-closing-framed`). Pick the cover from `L-cover-mega`, `L-cover-split`,
  `L-cover-frame`, `L-cover-panel` or `L-cover-band`, and show the app or a mockup on it, not a stock photo. When the
  user hasn't chosen a cover style, it's worth offering 2–3 of these as options. (Deck 02 covers use E14.)
- **Cover picture: the 3D phone pair.** By default the cover shows two real screens in the photoreal 3D phones from
  `ekko-app-mockup` (`references/phones-3d.md`): the ready `assets/mockups-3d/phones-fan-home-ung-luong-thanh-cong.png`
  (home with the limit + salary advance success), or another pair made with `scripts/compose_3d.py`. Both example
  decks do this. The same pair can be the hero picture of 1–2 more slides (a product moment, built-in tools), never
  on a slide that already has other phones, and not for step-by-step flows (those keep the flat Ekko frames).

For a typical B2B deck, follow the example deck's flow: cover → vision → proof → clients → benefits → section per
product (how it works, app, portal, integration, pricing) → roll-out → security → closing quote → numbers → contact.

## Step 4: Build

1. **HTML (default).** For Deck 02, load `assets/templates/editorial-grid.css` after `slide-layouts.css`, mark each
   slide `<section class="slide eg">` (`eg on-blue` for section openers) and copy the slide markup from
   `assets/examples/financial-health-deck-02/src/`. In item 2 below, the rules for split slides, inset media, section
   dividers and the K-Wave are Deck 01's; the colour, mascot, real-screen, HR-portal and column rules apply to both.
   For Deck 01, start from `assets/templates/slide-layouts.css`, and copy each slide's `<section>` from
   `assets/templates/slide-layouts.html`. For a multi-file deck, copy the structure of the example deck: `src/slides-*.html`,
   `src/deck.css` for deck-only classes, and `src/build.py`, which inlines CSS and icons into one `index.html`. Copy
   `tokens/`, `fonts/`, `icons/` and `k-wave/lines/kwave.js` from `ekko-design-system/assets/` into the project.
   Deliverables must not link into the skill folders.
2. **Layout rules that keep decks consistent.** These came from real review rounds on the example deck:
   - **Text halves of split slides:** use `.bottom`, so the kicker, title and list sit together on the bottom margin.
   - **Media in split slides:** an inset card, 56 px from the top, outer edge and bottom, with 40 px corners on all 4.
     Use `.bleed` only when the photo must run off the edges.
   - **Section dividers:** a light `SECTION n` pill, a huge numeral, the section name (plain text, no circled arrow
     or icon beside it) and a short note bottom-right. Add a background K-Wave that runs from the left edge to the
     right edge, never cut by a straight line inside the slide, tone-on-tone and low-contrast: `<svg class="bg-wave" data-kw="triple-loop" data-color="payday-blue-400" data-stroke="110">`.
     On Midnight, use `payday-blue-800`.
   - **Short titles over wide content:** scale the title up so it fills the measure (around 96–104 px).
     Don't leave a small title floating above a full-width row.
   - **Italic emphasis that works in Claude Slides and Canva:** in Claude Slides the Newsreader phrase stays inside
     its heading's text box (one box, two fonts). Canva allows only one font per text box, so the PPTX export
     splits each Newsreader italic phrase into its own box. Keep the emphasis to 1–4 words, at the end of a line or
     on its own line (`Make every day <span class="em">count.</span>`). Avoid putting it mid-sentence inside a long
     paragraph.
   - **Colour restraint: few colours per slide.** Count the brand colours on each slide (Payday Blue, Midnight,
     Jade, Lime; the background counts): two is the norm, three is the limit and the third is only a small mark.
     - One background, one accent. White/Paper → Payday Blue accent; Midnight or Payday Blue → Lime accent, used
       small (a figure, a pill, an underline), never as a big block; Jade → Payday Blue accent.
     - Cards, inset media panels and phone backdrops on light slides are neutral (`grey-100` on White, White on
       Paper) or one light tint of the accent (`payday-blue-50`). Don't put a Jade card and a Lime card on a
       White slide with blue text.
     - Never line up blocks in different brand colours (a Midnight/Jade/Lime/Blue staircase, a bento with a Jade,
       a Blue and a Lime tile). Use tints of one hue (`.blk.t1`–`.t3` and `.blk.blue`) or neutral tiles with one
       coloured tile.
     - Charts: tints of one hue, the brand colour on the biggest or most important series (`color-usage.md`).
     - The deck gets its colour from the rhythm of full brand backgrounds (Step 3), not from many colours on one
       slide.
   - **Mascot: rarely and in the right place** (`ekko-design-system/references/mascot.md`). 2–4 stickers in a deck,
     at most one per slide, never on two slides in a row. Good spots: financial education, a worked example
     (limits, budgets), an empathy or problem slide, a milestone, the closer. Never on the cover, next to client
     logos, on security/legal/pricing-terms slides, over photos, phones or charts, or on a Payday Blue background.
     200–320 px tall, in clear space or on the corner of a neutral panel, used as it is. Stickers 53–54 are
     internal only.
   - **App screens are real ones only.** Every phone on a slide shows a screen from
     `ekko-app-mockup/assets/screens/` (index: `ekko-app-mockup/references/real-screens.md`) or a screenshot the user
     gave you, never an old screenshot lying in a project folder. Render it with `real-screen.js` so it carries the
     Figma *Status Bar/Pro*, and match the captions to what the screen really shows. If no real screen fits, say so.
     The 3D phone pair (`ekko-app-mockup/references/phones-3d.md`) follows the same rule: its PNGs are made from real
     screens by `compose_3d.py`; place one as a single picture.
   - **HR portal on a laptop.** Slides about the employer side (HR portal, dashboard, reports, company and plan
     setup, reconciliation, integrations) show a real HR portal screen in the MacBook frame from `ekko-app-mockup`
     (`references/desktop-hr-portal.md`, ready pictures in `assets/desktop/mockups/`), never a phone and never a
     drawn dashboard. One laptop per slide; the portal is light, so put it on a light or neutral inset card.
   - **Columns of content:** everything lines up on the 12-column grid. Use 3 equal columns that each span
     4 grid columns (`.grid3` in the example deck), and never let content drift between columns.
3. **Other tools.** For PPTX, Google Slides, Keynote or Figma, rebuild the master from `slide-master.md` (set 16:9 at
   1920×1080, embed Bricolage and Newsreader 60pt), then use the layouts as wireframes.

## Step 5: Check, then export

- Render every slide. Use `previews/` in the example deck for comparison.
- Run the **balance check** from `slide-layouts.md` §5. If a slide has an empty band taller than about 25% of its
  height, scale things up before adding content: list text to 30–36, quotes to 48, KPIs to 88–104, logo tiles to
  80–170 px, donuts to 250–300. Then check that nothing has overflowed the foot.
- Check the phones: every screen is in `ekko-app-mockup`'s `real-screens.md`, with the Pro status bar on top.
- Check the colour: no slide with more than three brand colours (background included), no row of differently
  coloured blocks, charts in one hue; mascots 2–4 per deck, one per slide at most, in fitting spots.
- Check the text: at most one italic emphasis per slide, nothing smaller than 16 px, at least 4.5:1 contrast, page
  numbers continuous, and the header row on every slide except the cover and closer.
- **PDF:** use Chrome print-to-PDF (`P` in the deck, or headless `--print-to-pdf` against a local HTTP server).
  It waits for images to load; headless `--screenshot` does not. Use `drop-shadow` on phone frames, not
  `box-shadow`, which prints as grey boxes.
- **In Claude:** convert and publish the editable Claude Slides deck (`references/claude-slides.md`), open it and
  check a few slides, and give the user its link.
- **Then go to Step 6** and offer the editable PPTX for Canva in the same message you deliver the deck in.

## Step 6: Offer an editable file for Canva (always)

When the slides are finished and approved, **always offer** to export an editable PPTX that the user can upload to
Canva, or open in PowerPoint, Google Slides or Keynote. Do this even if they didn't ask. Most of the team edits and
presents from Canva, and a PDF or HTML can't be edited there. Ask in one line, in the user's language. For example:
*"Bạn có muốn xuất file PPTX để tải lên Canva và sửa chữ, thay ảnh trực tiếp không?"*

This applies in every agent (Claude, Codex, Gemini, Cursor, Copilot, ChatGPT…), and whether you were loaded through
the `ekko-design` router or directly. Don't end a deck task without this offer.

On a yes, follow `references/canva-export.md`. Copy the exporter into the working folder first, because the installed
skill folder may be read-only (Codex and other sandboxed agents can't write there):

```bash
cp -R <this skill's folder>/scripts/export-pptx ./.ekko-export-pptx   # e.g. ~/.agents/skills/ekko-slide/…
cd .ekko-export-pptx && npm install                                    # once; needs network (approve it if asked)
node export-pptx.mjs ../path/to/deck/index.html -o ../Deck-Canva.pptx
```

- **Needs** Node 18+ and Chrome, Chromium or Edge (`--chrome <path>` if it isn't found).
- **If you can't run commands** (ChatGPT, Gemini app, Claude Projects and other chat apps), still offer. Then give the
  user the deck's HTML and say the PPTX is made by opening it in an agent that can run commands (Claude Code, Codex,
  Gemini CLI, Cursor, Copilot) with "xuất PPTX cho Canva", or by running the 3 commands above on their computer.
- **Don't build the PPTX another way** (python-pptx, an image per slide, an online converter). It won't keep the
  Canva rules below, and text wouldn't be editable.

- **What stays editable:** every text box (fonts, sizes, colours, italic runs, line breaks), and panels, cards, pills
  and rules as real shapes.
- **What becomes a separate picture:** photos, phones, logos, K-Wave lines, icons and charts. Each one can be moved
  or replaced.
- **Fonts:** Canva must have Bricolage Grotesque and Newsreader. If they are missing, upload them to the Brand Kit first.
- **One font per text box (Canva rule):** Canva can't mix two font families in one text box. The export splits any
  line that mixes Bricolage and the Newsreader italic into one box per font, placed exactly where it was. Each box
  is its font's line box, and the boxes of one line **share the line's baseline** (never stretched to one height,
  never top-, middle- or bottom-aligned to each other).
  - Font sizes are scaled to Canva's metrics: the default Bricolage cut is about 11% wider, and Canva drops negative
    letter-spacing.
  - Single-line boxes are 15% wider than their text, so Canva never clips the last letter. Tell the user that the italic word is its own box in Canva. Never turn this split off for a Canva hand-off.

Give the user the file together with the 3-step Canva import from the reference. Opaque pictures are stored as
JPEG, so a 27-slide deck is about 30 MB, well under Canva's upload limit.

## File map

```
SKILL.md                         ← you are here
references/
  slide-master.md                header row, margins, type for slides, backgrounds, 8 archetypes, pitch flow, tool notes
  slide-layouts.md               27 editorial layouts: grid, devices, when to use, content limits, checklist
  claude-slides.md               default in Claude: editable Claude Slides deck (convert, upload, link, publish, editor rules)
  canva-export.md                editable PPTX for Canva / PowerPoint / Google Slides: run, import, fonts, limits
  editorial-grid.md              Deck 02 style: grid, header band, rules, type, cells, 14 layouts E01–E14, limits
assets/
  templates/slide-template.html  1920×1080 master with 8 basic archetypes
  templates/slide-layouts.css    layout system (master + 12-col grid + devices + 27 layouts + backgrounds)
  templates/slide-layouts.html   every layout filled with Ekko copy (← →, G = overview grid, P = print)
  templates/editorial-grid.css   Deck 02 style (load after slide-layouts.css): .slide.eg, rules, cells, type, points
  examples/deck-choices.jpg      Step 0 preview: Deck 01 and Deck 02 side by side (4 slides each)
  examples/financial-health-deck/      DECK 01 (Ekko editorial)
    README.md                    slide map: layout, background and technique for all 27 slides
    index.html                   built deck (← →, P to print, ?clean hides the hint, #12 jumps to slide 12)
    src/                         slides-1/2/3.html, deck.css, symbols.svg, build.py
    assets/                      photos, partner logos, app screens, phone frame (compressed)
    previews/                    overview.jpg + slide-01…27.jpg
  examples/financial-health-deck-02/   DECK 02 (editorial grid): same content, pictures linked from Deck 01
    README.md                    slide map: layout E01–E14 per slide, Claude Slides link
    index.html, src/, previews/  built deck, sources (slides-1/2/3.html, build.py), overview + slide JPGs
scripts/
  export-pptx/export-claude-slides.mjs  HTML deck → Claude Slides files (one box per text block, x-shapes, pictures)
  export-pptx/export-pptx.mjs    HTML deck → editable PPTX (text boxes, shapes, pictures); `npm install` once
  export-pptx/extract.mjs        page-side reader shared by both exporters
```

Templates and the example link to `../../../ekko-design-system/assets/` (tokens, fonts, logos, K-Wave), so view them
from a checkout that contains both skills, served over HTTP (`python3 -m http.server` in `skills/`).

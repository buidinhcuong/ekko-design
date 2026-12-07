# Editable export for Canva (PPTX)

Once a deck is finished, always offer this export. It is the hand-off format for anyone who edits or presents in
Canva, PowerPoint, Google Slides or Keynote. (In Claude, the deck itself is first delivered as an editable Claude
Slides deck: `claude-slides.md`. There a heading with two fonts stays one text box; the split below is for Canva only.)

## 1. Run the export

Copy the exporter into the working folder, so it works even when the installed skill folder is read-only
(Codex and other sandboxed agents):

```bash
cp -R <ekko-slide folder>/scripts/export-pptx ./.ekko-export-pptx   # e.g. ~/.agents/skills/ekko-slide, ~/.gemini/skills/ekko-slide
cd .ekko-export-pptx
npm install                                                          # first time only (pptxgenjs, puppeteer-core); needs network
node export-pptx.mjs ../path/to/deck/index.html -o ../Deck-Canva.pptx
```

In a checkout of the repo or Claude Code you can also run it in place:
`cd ekko-slide/scripts/export-pptx && npm install && node export-pptx.mjs …`.

**No terminal?** Chat apps (ChatGPT, Gemini app, Projects) can't run this. Still offer the export, then tell the user
to open the deck's HTML in an agent that can run commands (Claude Code, Codex, Gemini CLI, Cursor, Copilot) and ask
for "xuất PPTX cho Canva", or to run the three commands above themselves. Don't make the PPTX another way.

**Options**

| Option | What it does |
|---|---|
| `--slides 1,3-5` | Export only some slides |
| `--scale 2` | Picture sharpness (1 = 1920 px wide, 2 = retina, the default) |
| `--weight-names` | Write `Bricolage Grotesque Light/Medium/SemiBold` as separate font names, for PowerPoint/Keynote with the static fonts installed. Leave it off for Canva |
| `--mixed-fonts` | Keep the Newsreader italic in the same text box as the Bricolage around it. PowerPoint/Keynote only; never for Canva |
| `--chrome <path>` | Path to Chrome, if it isn't found automatically (or set `CHROME_PATH`) |

**Input:** the built `index.html`, as a file path or an `http://localhost…` URL. Every `<section class="slide">`
becomes one 16:9 slide (13.333 × 7.5 in).

**Requirements:** Node 18 or later, and Chrome, Chromium or Edge installed.

## 2. Canva rule: one font per text box (important)

**Canva can't keep two font families in one text box.** If a line mixes Bricolage Grotesque with the Newsreader
italic emphasis (for example "Make every day *count.*"), Canva shows the whole box in one font or falls back.

What the export does about it:

- When a block mixes families, it is **split into one text box per font per line**. Each box is placed exactly
  where the browser drew it, so "Make every day" and "*count.*" become two boxes that sit side by side.
- **Pieces on one line share one baseline.** Each box is exactly its font's line box (ascent + descent at the
  size written to the PPTX: Bricolage .93 + .27 em, Newsreader .74 + .26 em), with the text centred inside
  (`anchor="ctr"`). The box top is the line's baseline minus that font's ascent, so the letters of both fonts sit on
  the same line, as in the browser.
  - Never stretch the boxes to the same height, and never align them by the top or bottom edge.
  - Never centre them on each other either: the two fonts' centres sit at different heights above the baseline
    (0.33 em for Bricolage, 0.24 em for Newsreader), so the italic word floats about 0.09 em high.
- **Widths must match what Canva draws.** Canva and PowerPoint use the static default cut of Bricolage (optical size
  12), about 11% wider than the display cut the browser uses at headline sizes. Canva also drops negative
  letter-spacing. The export measures each block with `opsz 12` and no negative tracking, then scales the font size
  down so lines keep the browser's width. It uses one factor per font family per block, so every piece of a line
  stays the same size. Positive tracking on caps labels is kept.
- **Single-line boxes are 15% wider than their text.** Canva clips or wraps text at the box edge; that is how
  "product to" lost its last letter. A box may overlap the next piece's box, but the text inside it doesn't.
- Lines that use only one font stay together (consecutive lines merge into one box), so paragraphs stay easy to edit.
- Different weights or colours of the **same** family (a bold lead-in, a blue word) stay in one box. Canva handles that.
- `--mixed-fonts` turns the split off, for PowerPoint or Keynote only.

**What to tell the user:** when editing in Canva, an italic emphasis word is its own text box. If they lengthen the
text before it, they need to nudge the italic box along. Moving a box sideways (Shift + arrow keys) keeps it on the
baseline. Don't use Canva's **Align middle**, **Align top** or **Align bottom** on the two boxes: each
one moves the italic word off the baseline. If the alignment is lost, move the italic box with the arrow keys until
its letters sit on the same line as the text before it.

**When writing slides that will go to Canva:**

- Keep the italic emphasis to 1–4 words.
- Put it at the end of the line or on its own line, rather than in the middle of a long sentence. Then the split
  pieces line up cleanly and are easy to edit.

## 3. What the export does

| On the slide | In the PPTX | Editable in Canva |
|---|---|---|
| Text: titles, body, labels, numbers | Native text boxes, with font, size, colour, italic Newsreader runs, letter spacing and alignment kept | Yes: type, restyle, move |
| Display text (≥ 28 px) | The browser's line breaks are frozen and the box doesn't wrap, so headlines keep their shape | Yes |
| Panels, cards, pills, tiles, hairlines | Native rectangles / rounded rectangles / lines, with fill, border and radius | Yes: recolour, resize |
| Photos, app screens, phones, logos, K-Wave, icons, donuts | Separate pictures: transparent PNG, or JPEG when opaque | Move, crop, replace (**Replace** in Canva) |
| Slide background | Slide background colour | Yes |

**Optical size:** at display sizes, browsers draw Bricolage with its narrow optical-size cut. Canva and PowerPoint
use the default cut, which is wider. To keep line widths the same, the export measures both cuts and scales big
headlines down slightly, usually by 0–8%.

## 4. Import into Canva (tell the user)

1. In Canva, choose **Create a design → Import file** (or drag the `.pptx` onto the home page). Canva converts each
   slide into an editable page.
2. Check the fonts. Canva should show **Bricolage Grotesque** and **Newsreader**. If a font shows as missing or
   replaced, add the fonts to the **Brand Kit** (Canva Pro/Teams) and import again:
   - Bricolage Grotesque from Google Fonts.
   - Newsreader 60pt from `ekko-design-system/assets/fonts/newsreader-60pt/`.
3. To edit text, double-click it. To swap a photo or screen, drag a new image onto the picture, or use **Replace**.
   K-Wave lines are pictures; to change one, re-export the SVG with `ekko-design-system/scripts/kwave.py` and replace it.

PowerPoint and Keynote open the file directly. In Google Slides, use **File → Import slides**.

## 5. Limits worth mentioning

- Gradients, masks and CSS effects become part of a picture.
- Rotated or tilted elements are exported at their on-screen position as pictures.
- Pseudo-element decorations (dots on `.dotline`, dashed zigzag rules) are exported as pictures.
- Line spacing is exact (points). If the user swaps in a different font in Canva, long paragraphs can need a nudge.
- Quick Look on macOS doesn't use custom fonts and ignores "do not wrap", so its previews look wrong. Check the file
  in Canva, PowerPoint or Keynote instead.

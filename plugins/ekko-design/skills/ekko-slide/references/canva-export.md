# Editable export for Canva (PPTX)

Once a deck is finished, always offer this export. It is the hand-off format for anyone who edits or presents in
Canva, PowerPoint, Google Slides or Keynote.

## 1. Run the export

```bash
cd ekko-slide/scripts/export-pptx
npm install                                                      # first time only (pptxgenjs, puppeteer-core)
node export-pptx.mjs ../../assets/examples/financial-health-deck/index.html -o Financial-Health-Canva.pptx
```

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
- **Boxes on the same line are centred, not bottom-aligned.** Every piece of one line gets the same top and the same
  height (the line's full height), with the text centred vertically (`anchor="ctr"`, single line spacing).
  Bricolage and Newsreader have different ascent and descent. If each box took its own font's height, Canva would
  align them by the bottom edge and the italic word would sit lower than the rest of the line.
- **The gap between pieces is kept, and boxes never overlap.** Each box ends before the next piece starts, so
  "Security &" and "*data protection*" keep the space between them.
- **Negative letter-spacing is not written to the PPTX.** Canva drops it, which made Bricolage pieces wider and
  pushed them into the italic word. Instead, the tightening (and the optical-size difference) is folded into the font
  size, with one factor per font family per text block, so every piece of a line stays the same size. Positive
  tracking on small caps labels is kept.
- Lines that use only one font stay together (consecutive lines merge into one box), so paragraphs stay easy to edit.
- Different weights or colours of the **same** family (a bold lead-in, a blue word) stay in one box. Canva handles that.
- `--mixed-fonts` turns the split off, for PowerPoint or Keynote only.

**What to tell the user:** when editing in Canva, an italic emphasis word is its own text box. If they lengthen the
text before it, they need to nudge the italic box along. The boxes on one line are the same height, so moving one
sideways keeps them on the same line.
Selecting both boxes and choosing **Align middle** in Canva restores the alignment after edits.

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

# K-Wave line library

The K-Wave is Ekko's FLOW line (brand rules in `brand-and-slides.md` → "The K-Wave"). This file covers the
**line library**: 15 hand-drawn centre-line shapes from the Brand Guideline file. Each one can take any DS colour
that suits its background and any thickness from hairline to ribbon.

- Source: Figma **[Ekko] - Graphic Design** (`GMDanudVRjOXQTjiQtOcWn`), Page 1. The originals are Payday Blue,
  40 px stroke, round caps. Copy the vector from there when you work inside Figma.
- Data: `assets/k-wave/lines/k-wave-lines.json` holds the paths, palette, background pairings and weights.
  Edit it there, then run `python3 scripts/kwave.py build`.
- Picker: open `assets/k-wave/lines/preview.html`. Choose a shape, background, colour and thickness, then
  download the SVG or copy the HTML / CLI line.

## 1. The shapes

| id | name | family | native size | good for |
|---|---|---|---|---|
| 01 | `triple-loop` | band | 843 × 384 | wide headers, section dividers, banner bottoms |
| 02 | `loop-cascade` | hero | 1220 × 871 | full-bleed covers, large backgrounds (falls corner to corner) |
| 03 | `twin-curl` | band | 865 × 232 | underlines, footers, thin banners (long flat tail) |
| 04 | `coil` | mark | 373 × 347 | corner accent, sticker, avatar or icon backdrop |
| 05 | `curl-knot` | mark | 297 × 261 | corner accent, card top |
| 06 | `s-turn` | mark | 526 × 418 | side accents, vertical layouts |
| 07 | `twist` | mark | 325 × 306 | points to a headline or CTA (rises, ends flat) |
| 08 | `single-loop` | mark | 485 × 277 | card corners, quote marks |
| 09 | `swash` | band | 553 × 326 | under a title, between two blocks |
| 10 | `zigzag-loops` | band | 722 × 303 | growth, progress, timelines |
| 11 | `tangle` | mark | 449 × 368 | playful corners, stickers |
| 12 | `m-loop` | mark | 349 × 206 | bold corner mark, ribbon look |
| 13 | `swoop` | band | 936 × 366 | wide hero bands, photo overlays |
| 14 | `meander` | band | 701 × 190 | horizontal flows, steps, story sequences |
| 15 | `squiggle` | band | 771 × 297 | footers, chips, playful bands |

**Families:** a *band* runs across the artboard and leaves through both side edges. A *hero* fills a large area
and bleeds off two edges. A *mark* sits in one corner and bleeds off one or two edges. The older
`k-wave-line-payday-blue.svg` and the two Jade ribbons in `assets/k-wave/` are still valid. They are bands.

## 2. Colour: follow the background

Use a DS primitive (not a semantic token: the wave is brand artwork, and it must not flip in dark mode).
**Default** is what to use when nothing else is decided. **Also** lists other good pairings. **Never** lists
pairings that break brand contrast rules or disappear.

| Background | Default line | Also | Never |
|---|---|---|---|
| White `base-white` | `payday-blue-500` | `ekko-midnight`, `payday-blue-200` (subtle), `jade-300` (soft) | any Lime |
| Grey `grey-100` | `payday-blue-500` | `ekko-midnight`, `jade-300` | Lime, White |
| Blue tint `payday-blue-50` | `payday-blue-500` | `payday-blue-200` (tone), `ekko-midnight` | Lime, White |
| Payday Blue `payday-blue-500` | `lime-500` | `base-white`, `payday-blue-400` (tone ribbon), `ekko-midnight` | Jade, `lime-300` |
| Midnight `ekko-midnight` | `lime-500` | `payday-blue-500` (ribbon), `jade-300`, `base-white` | `payday-blue-700` (vanishes) |
| Jade `jade-200` | `jade-300` (tone ribbon) | `payday-blue-500`, `ekko-midnight`, `base-white` | any Lime |
| Jade tint `jade-100` | `jade-300` | `payday-blue-500`, `ekko-midnight` | Lime, White |
| Lime `lime-500` | `ekko-midnight` | `payday-blue-500`, `lime-300` (tone) | White, Jade |
| Black `base-black` | `lime-500` | `payday-blue-400`, `base-white` | Midnight, `payday-blue-700` |
| Photo | `base-white` | `lime-500`, `payday-blue-500` | Jade, `payday-blue-200` |

Rules:
- **One colour per wave**, solid, 100% opacity. No gradients, no two-tone strokes, no shadows or glows.
- **Tone-on-tone** pairs (`jade-300` on Jade, `payday-blue-400` on Payday Blue, `lime-300` on Lime,
  `payday-blue-200` on blue tint) are for *ribbon* or *bold* weights behind content. They are quiet on purpose.
- The line takes the **accent role**. If the headline emphasis is already Lime on Midnight, a Lime wave is right.
  Don't add a third colour just for the wave.
- Status colours (success, warning, error) and greys are never wave colours.

## 3. Thickness

Give thickness in **pixels at the final size**, not as a scale of the native path. Weight presets scale with the
artboard's short side S:

| Weight | Ratio of S | 1920×1080 slide | 1080 social | 402×874 app | Use |
|---|---|---|---|---|---|
| `hairline` | 0.75% | 8 | 8 | 3 | app screens, cards, dense layouts, next to small text |
| `line` (default) | 2.2% | 24 | 24 | 9 | slides, social posts, web sections |
| `bold` | 3.7% | 40 | 40 | 15 | covers, hero banners: the Figma look |
| `ribbon` | 8% | 86 | 86 | 32 | tone-on-tone background ribbons only |

- Stay within one weight per artboard, and keep a series (carousel, deck section) on one weight.
- Thicker lines need more room: on marks under 200 px wide, stay at `hairline` or `line`, or the loops fill in.
- The `line` value for social (24) sits inside the social-post range of 24–36. `bold` matches its 40–64 ribbon range.
- Always use round caps and round joins.

## 4. Placing it

- **One wave per artboard.** It enters and leaves off the edges and never runs behind text. The exception is a
  tone-on-tone ribbon behind Midnight or White text that still passes 4.5:1.
- Scale uniformly. Never stretch, skew, mirror into a new shape, cut the line in two or join two shapes.
- **Background wave** (section dividers, covers): one band shape that enters at the left edge and leaves at the right
  edge (`triple-loop`, `twin-curl`, `zigzag-loops`, `meander`), scaled to ~2060 px wide on a 1920 slide, stroke 90–120,
  in a tone one step from the background: `payday-blue-400` or `600` on Payday Blue, `payday-blue-800` on Midnight,
  `jade-300` on Jade, `lime-300` on Lime. It sits behind the text (`<svg class="bg-wave" …>`, z-index 0) because the
  contrast is low. See `ekko-slide/references/slide-layouts.md` L06.
  You may rotate a whole shape in steps of 90° and crop it with the artboard edge.
- Keep clear space from the logo (⅓ of the logo height) and out of the margins where text lives.
- Bands go along the bottom or the top edge. Heroes go in the half opposite the headline. Marks go in the corner
  opposite the headline, or point at the CTA (`twist`, `single-loop`).

## 5. How to use it in code

**HTML, the easy way (`kwave.js`):** copy `assets/k-wave/lines/kwave.js` next to the page (and the tokens CSS, for
`var(--…)`; it falls back to hex without it).

```html
<script src="k-wave/lines/kwave.js"></script>
<!-- colour from data-on, thickness from data-weight × the canvas short side -->
<svg data-kw="swoop" data-on="midnight" data-weight="line" data-canvas="1920x1080"
     style="position:absolute; left:-80px; bottom:-60px; width:1500px"></svg>
<!-- explicit colour and px -->
<svg data-kw="07" data-color="jade-300" data-stroke="16" style="position:absolute; right:-40px; top:120px; width:420px"></svg>
```

`data-canvas` can also sit on an ancestor, such as `<section class="slide" data-canvas="1920x1080">`. The script
converts px to viewBox units and recomputes on resize. It measures the layout box, so CSS `transform: scale()` on a
slide deck doesn't change the result. `EkkoKWave.svg("13", {on:"white", weight:"bold", width:1200})` returns a
standalone SVG string.

**HTML, no script (sprite):** inline `assets/k-wave/lines/k-wave-lines-sprite.svg` once, then:

```html
<svg class="kw" viewBox="0 0 935.8 366" style="width:1200px; overflow:visible; color:var(--lime-500);
     fill:none; stroke:currentColor; stroke-linecap:round; stroke-linejoin:round; stroke-width:18.7">
  <use href="#kw-13"/></svg>
```

Stroke-width here is in **viewBox units**: `px × native width ÷ rendered width` (24 px at 1200 wide →
24 × 935.8 / 1200 = 18.7). Copy each shape's viewBox from its `<symbol>`. CSS does not reach inside `<use>`, so set
the stroke properties on the outer `<svg>` (they inherit).

**Files, Figma, PNG renders (`kwave.py`):**

```bash
python3 scripts/kwave.py list
python3 scripts/kwave.py svg swoop --on payday-blue --weight bold --canvas 1920x1080 --width 1500 -o wave.svg
python3 scripts/kwave.py svg 04 --color jade-300 --stroke 12 --width 300 -o corner.svg
```

The SVG is padded so the round caps aren't clipped. Its size is the `--width` you gave plus half the stroke on each
side. `k-wave-NN-name.svg` are the untouched Figma originals (Payday Blue, 40 at native size).

**In Figma:** copy the vector from the Graphic Design file. Then bind the stroke colour to the DS colour variable
and set the stroke weight in px at the frame's final size. Keep `Round` caps and joins. Resizing with the
Scale tool (K) also scales the stroke, so set the weight again afterwards.

## 6. Checklist

- [ ] One wave, off the edges, not behind text (tone-on-tone excepted)
- [ ] Colour is the background's default or an "also" pairing, never one on the "never" list
- [ ] Thickness picked as a weight preset or px at final size. Round caps and joins
- [ ] Shape not stretched, skewed, split or joined
- [ ] Same shape family and weight across a series

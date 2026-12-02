# Slide master and deck recipes

From the **Brand Guideline v2.0** pages in the "[Ekko UI] - Design System" Figma file. Brand rules (logo, K-Wave,
voice, photography) are in `ekko-design-system/references/brand-and-slides.md`. The editorial layouts built on this
master are in `slide-layouts.md`.

## Slide master (1920 × 1080)

Measured from the guideline pages. Scale proportionally for other sizes (1280×720 → ×0.667).

```
┌──────────────────────────────────────────────────────────────── 1920 ─┐
│ 56                                                                     │
│ [symbol 54]  Deck name   Date      Section    Subsection         07   │ ← header row y=56, h=54
│             x=174        x=430     x=686      x=942          right=1864│   20/26 Light
│                                                                        │
│                         CONTENT AREA                                   │
│                  x 56 → 1864 (1808 wide), y 170 → 1024                 │
│                                                                        │
│ Section title (60/68 Medium)            Body / description (24/32)    │ ← y≈956, bottom-aligned
└────────────────────────────────────────────────────────────── 1080 ───┘
```

- **Margins:** 56 on all sides. **Header row:** symbol logo (54px) at x=56. Meta labels at x=174, 430, 686,
  942 (256px apart, 192 wide) in **Bricolage Light 20/26**: deck name (can be Bold on the cover), date,
  section, subsection. Page number right-aligned at the right margin.
- **Header color:** Midnight `#00034F` on light backgrounds, White on dark/photo.
- **Footer-style titles:** the slide title often sits **bottom-left** (y≈956, Medium 60/68) with the description
  paragraph bottom-right (x≈823 or 976, 24/32 Regular/Light). It's an editorial, magazine-like rhythm.
- **Columns:** 3 columns of 581 with 32 gaps (x = 56 / 669 / 1282), or 2 columns of 889 with a 30 gap (x = 56 / 975).
- **Cards/media panels:** radius **48**, full column width, height ≈ 693 (y 171 → 864).

### Type for slides

| Element | Spec |
|---|---|
| Cover title | Bricolage **Regular 128px**, line-height 1.2, 2 lines max, bottom-left |
| Statement | Regular/Medium **128px**, centered or left, one phrase in **Newsreader Italic** Payday Blue |
| Slide title | **Medium 60/68** (or 64) |
| Column heading | **Medium 48/56** |
| Big number / KPI | Medium/SemiBold 96–128 |
| Body | **Regular or Light 24/32** (min 20px when projecting) |
| Meta / labels | Light 20/26. Uppercase Medium 20/30 for colophon blocks (VERSION 2.0 · LAST UPDATED) |

### Backgrounds (pick one per slide)

| Background | Text | Accent | Mood |
|---|---|---|---|
| White `#FFFFFF` | `#1B1C1D` / Midnight | Payday Blue italic | Default content slides |
| Black `#1B1C1D` | White | Lime | Covers, openers, dramatic |
| Midnight `#00034F` | White | Lime / Jade | Statements, values, closing |
| Payday Blue `#3E58F1` | White | Lime | Section dividers, big claims |
| Jade `#AEDFDA` | Midnight | Payday Blue (large) | Soft K-Wave panels, quotes |
| Full-bleed photo | White | Payday Blue K-Wave line | Applications, human stories |

Keep a deck mostly White with 1 in 4 or 5 slides on a dark/brand background for rhythm.

### Slide archetypes

These are the 8 basic archetypes from the Brand Guideline. For real decks, use the **editorial layout system**
(`slide-layouts.md`, 27 layouts on a 12-column grid with `assets/templates/slide-layouts.css`). It covers all of them
and adds contents, statement-with-metrics, editorial, image band, bento, steps, timeline, table, people and
framed-closing layouts.

1. **Cover**: Black or Midnight. Header row in white. Title 128 bottom-left ("Brand / Guideline *for* Ekko"
   style, with a Newsreader italic connector word). Colophon block bottom-right (4 lines, uppercase 20).
2. **Section divider**: big number "01" + section name, Payday Blue or Midnight background, K-Wave line.
3. **Statement**: white background, one 128px sentence centered with an italic Payday Blue phrase, and a
   supporting paragraph bottom-right with a bottom-left label (e.g. "Our Mission").
4. **Three pillars**: Midnight background, 3 columns (48/56 Medium heading + 24/32 body), slide title bottom-left.
5. **Media + text**: 2 cards (r48). Left has the logo/visual on white with a `border-secondary` outline. Right has a photo with
   a K-Wave line + a white 44px statement + logo bottom-right.
6. **Data/KPI**: white background, 3–4 KPI blocks (number 96–128 Medium Payday Blue, label 24 Light), source note 20 Light grey.
   Charts use the brand chart palette from `ekko-design-system/references/color-usage.md`.
7. **Product screens**: device mockups of the app on Jade or `bg-secondary`, 1–2 lines of copy.
8. **Closing**: Midnight or Payday Blue, "Thank you!" (Newsreader italic allowed), ekko.vn, contact info.

### Pitch-deck flow (Ekko default)

Cover → Problem (paycheck-to-paycheck cycle, predatory lending) → Solution (EWA via Ekko) → How it works
(3 steps) → Product (app screens) → Market (SEA workforce) → Traction/KPIs → Business model (B2B2C) →
Why Ekko (Inclusion · Security · Flexibility) → Team → Ask/Roadmap → Thank you.

## Tool notes

- **HTML decks:** start from `assets/templates/slide-template.html`. It's 1920×1080, scales to the viewport and
  uses arrow-key navigation.
- **PowerPoint / Google Slides / Keynote:** set the slide size to 16:9 (1920×1080 px = 13.333×7.5 in). Install
  Bricolage Grotesque from Google Fonts and **Newsreader 60pt** from `ekko-design-system/assets/fonts/newsreader-60pt/` (not the
  default Newsreader; embed fonts in PPTX when sharing). Recreate the
  header row on the master layout. Insert logos as SVG. Use exact hex values from `ekko-design-system/references/tokens.md`.
- **Figma Slides / Figma Design:** use the variables + text styles from the library. The guideline pages use
  a shared `Head` component (from a linked library) for the header row. Duplicate a guideline slide to
  reuse it, or rebuild it to the measurements above.

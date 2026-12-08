# Slide layouts (editorial system)

27 layouts for 1920×1080 decks, on top of the slide master in `slide-master.md`. They come from a curated
moodboard: the "Slide layout" Pinterest board, 101 pins of Swiss / editorial decks and portfolio sites, reviewed
2026-12. Only the **structure** was kept (grid, hierarchy, devices). Their fonts, colours and photos were not;
everything here is rebuilt with Ekko tokens, Bricolage + Newsreader italic and the K-Wave.

- CSS: `assets/templates/slide-layouts.css` (master + grid + devices + layouts). It needs `ekko-design-system/assets/tokens/ekko-tokens.css` (tokens + fonts).
- Live examples: `assets/templates/slide-layouts.html`. Press ← → to page through, G for an overview grid, P to print.
  Every layout is filled with Ekko copy.
- Full worked example: `assets/examples/financial-health-deck/`, the 27-slide Financial Health Package deck.
  Its README has a slide map (layout, background and technique per slide), and `previews/overview.jpg` shows all
  slides at once. Read it before planning a deck: it shows the light/brand rhythm, section dividers and how photos,
  phones and logo walls sit in the layouts.
- When you build a deck: pick a layout per slide from the table in §3. Copy its `<section>` from the template and
  replace the content. Don't hand-position with `position:absolute` unless the layout has no slot for the element.

## 1. What the moodboard taught us (apply to every slide)

1. **One scale jump per slide.** Each slide pairs one very large element (a mega word, a 300 px figure, a 96 px
   statement) with small 16–20 px labels. Medium-everything is what makes a slide look like a template.
2. **Hairlines, not boxes.** Group content with 1 px rules (`.rule`, `.ruled`, `.dotline`, `.rule-l`). Use filled
   cards only in `bento`, `steps-cards` and `framed` slides.
3. **Strict 12-column grid, generous empty space.** Leave whole columns empty. A statement over 8–9 columns with
   nothing beside it is a layout, not a gap.
4. **Numbering as decoration:** `01.`, `(01)`, `01/`, `N°007`, page numbers in the header. Use the same style
   throughout a deck.
5. **Small devices:** ↗ arrows (`.arw`, or circled with `.circ`), outline or light pills (`.pill`, `.pill.light`), corner crop marks (`.crop`), dots on a rule
   (`.dotline`), and a text tail that fades (`.fade .off`). Use at most two of them per slide.
6. **Photos bleed, sit on the grid, or sit in an inset card.** Split slides put the media in a card inset by the slide margin (56 px top, outer side and bottom) with 40 px corners; `.bleed` runs it off the edges instead. A photo either runs off one or two edges (cover-split, split-media,
   editorial, image-band) or fills exact grid cells (gallery-row, bento). It never floats.
7. **Rhythm across the deck:** alternate light (White / Paper) and brand (Midnight / Payday Blue) slides, and never
   use the same layout three times in a row. Section dividers break up long runs.

## 2. Grid and anatomy

```
x: 56 ───────────────────────────── 1864   (12 columns, gutter 32, column ≈ 121)
y: 56  header row (symbol + 4 labels + page number)
   150 body top  ─┐
                  │ .body: grid-template-areas per layout
   1024 body end ─┘ (976 when a .foot meta row is present; foot sits on a hairline at y 1024)
```

```html
<section class="slide L-split-media bg-white">
  <header class="head"><svg><use href="#ekko-symbol"/></svg><span>Deck</span><span>Date</span><span>Section</span><span>Topic</span><span class="num">07</span></header>
  <div class="body">
    <h2 class="a-title d-72">…</h2>
    <ol class="a-list ruled">…</ol>
    <div class="a-media ph"><img src="…"></div>
  </div>
  <footer class="foot">…optional…</footer>
</section>
```

Areas: `.a-title .a-lead .a-media .a-media2 .a-aside .a-list .a-stats .a-num .a-cta .a-meta .a-note .a-cells`. Each
layout places only the areas it uses. Leave the others out.

Backgrounds: `bg-white`, `bg-paper` (grey-100, white cards), `bg-midnight`, `bg-blue`, `bg-jade`, `bg-lime`,
`bg-black`. Each one sets `--ink --muted --dim --line --panel --accent`, so devices recolour themselves. Add
`framed` + a `.sheet` wrapper for the "page on a dark frame" look (L07).

Phones: `<div class="phone" style="--pw:286px"><div class="scr"><img src="screen.png"></div><img class="frame" src="phone-midnight-pill.svg"></div>`,
with the frames from `ekko-app-mockup` and only its real screens (`real-screens.md`), rendered with the Pro status bar. The shadow is a `drop-shadow` on the frame, because a `box-shadow` prints as a grey box in
Chrome PDFs.

Export: print to PDF from Chrome (`--print-to-pdf`, page size 1920×1080 is set in the CSS). Headless `--screenshot` does not wait
for images, so on a deck with many photos render the PDF and rasterise its pages instead of screenshotting.

Type: `mega` (set `--mega`, 200–320 px), `d-160 d-128 d-96 d-72 d-60 d-48`, `t-36 … t-16`, `.em` (Newsreader italic in
`--accent`), `.kicker`, `.fade` + `.off`.

## 3. The layouts

| # | Class | Use it for | Content limits | From pins like |
|---|---|---|---|---|
| L01 | `L-cover-mega` | Deck cover, event, campaign | 2–3 word title (mega 220–300), 4 meta pairs, 1 photo, 1 italic line | NEST, Monster Club, Mouthwash, Selected Work |
| L02 | `L-cover-split` | Cover, chapter opener, "about us" | Title ≤ 3 words, 1 photo (right half, bleeds), ↘ arrow, ≤ 25-word line | Our Studio, Discover, The Rebirth of Insurance |
| L03 | `L-intro-statement` | Intro, positioning, "how we work" | Small title (3 cols), statement ≤ 25 words (d-72/96), 4 short facts on rules | How We Work, Porto & Co. |
| L04 | `L-contents-index` | Agenda / table of contents | 4–6 entries, 1–3 words each, page numbers. Dim skipped ones with `.off` | 03 Introduction / 07 Scope… |
| L05 | `L-contents-split` | Detailed contents | Title left, 2×2 groups with ≤ 5 sub-items | Table of Contents, Contents grid |
| L06 | `L-section-number` | Section divider | Light pill "SECTION 1", numeral (520 px, ink colour), title ≤ 4 words on 2 lines, no circled arrow or other icon beside it, tiny kicker + ≤ 25-word line right-aligned. Background: one tone-on-tone K-Wave edge to edge (`svg.bg-wave`, e.g. `payday-blue-400` on Payday Blue, stroke 90–120) that enters and leaves through the slide edges, never cut by a straight line inside the slide | Section Name 01, (1) Extended Play |
| L07 | `L-statement-fade` | The one big claim, the solution | Statement ≤ 22 words with the tail in `.off`, 3 metrics on a dotted rule, page tag | "Unlike traditional tools…", Make data-driven decisions |
| L08 | `L-hero-number` | One stat that matters | Title ≤ 4 words, a figure of ≤ 5 characters, ≤ 20-word caption, photo right | Sky Bridge 58.4 m, 64% bar |
| L09 | `L-kpi-grid` | Numbers overview | 3–6 KPIs (`--cols` 3), label ≤ 4 words | 16:9 grid credibility, $35K/$500K |
| L10 | `L-columns-numbered` | Benefits, offerings, pillars | 3–4 columns (`--cols`), each: arrow + 01., title ≤ 3 words, ≤ 15 words, optional image strip | Product/Service Offerings |
| L11 | `L-editorial` | Case study, publication, quote with source | Kicker, headline ≤ 14 words, 1 big image bleeding bottom-left, 2 short paragraphs, mark/logo | Modernism, Midcentury, Brutalist |
| L12 | `L-image-band` | Trust, place, context | Title + side note, full-width photo band, 3 columns ≤ 30 words each | Form Follows Function, Brutalist Architecture, Tennis |
| L13 | `L-split-media` (+`.flip`, `.bottom`, `.bleed`) | Feature + list, app/dashboard showcase | Title ≤ 8 words, 3–4 ruled items, CTA pill, media half (photo, phones, dashboard) | Select the model, Discover, Our Studio |
| L14 | `L-gallery-row` | Photos from events, products, portfolio | Title + lead, 4–5 images (`--cols`, `--h`) with captions | Works, Clients, Notes on design, FILES/assets |
| L15 | `L-device-row` | App flows | 3–5 phones (`--cols`), captions ≤ 3 words on a dotted rule | product card rows |
| L16 | `L-index-cells` | Overview hub, recognition, categories | Mega word, 3–4 cells with ↗ headers, 2 panels | Identifont |
| L17 | `L-bento` | Case studies, mixed proof | 5–7 tiles on a 4×2 grid (`.w2`, `.h2`), one title tile, one number tile. Tiles neutral (`.card` = Paper/White panel, `.card.line`) with **one** coloured tile (`.card.blue` on light, `.card.lime` on dark) | Brand guidelines grids, Next steps, Marketing plan |
| L18 | `L-steps-cards` (+`.zigzag`) | Processes, how it works | 3–5 numbered cards, ≤ 18 words each | Project Scope, Next steps |
| L19 | `L-timeline` | Roll-out, roadmap | 3–4 phases on a dotted rule + duration, one photo or list per phase | Stages of urbanization, SMART |
| L20 | `L-table-ruled` | Comparison, pricing, scope | ≤ 5 rows × 4 columns, hairlines only, numbers right-aligned (`td.num`) | Investment table, Contents table |
| L21 | `L-quote-photo` | Closing thought, testimonial | Photo half, statement ≤ 14 words (d-96 light), source line | The beer-soaked ennui…, Welcome |
| L22 | `L-people-row` | Team, contacts | 3–5 portraits, role pill, name, ≤ 10 words | Company Team |
| L23 | `L-closing-framed` | Closing, contact, CTA | Full-bleed photo, white card with logo, mega 2 words, contact, one CTA pill | Connect with us B53 |
| L24 | `L-stair-blocks` | 3–4 ranked numbers, steps of a process, a story that builds | One block per column (`--i` 0–3 sets the step down), figure ≤ 3 characters with a `(%)`/`(step)` superscript, label pair ≤ 8 words, title + note in the free space under the stairs. Colours: one hue, Payday Blue 100/200/300/500 (`.blk.t1`, `.t2`, `.t3`, `.blue`) on Paper or White: steps that build go `.t1` → `.blue`, a ranking goes `.blue` → `.t1` (strongest first); on Midnight `.blk.blue` steps only. Never Midnight/Jade/Lime/Blue side by side | Market share ranked 50 / 24 / 26 |
| L25 | `L-cover-frame` | Cover for a proposal or product launch, when the brand colour should lead | Wordmark ≤ 18 characters on one line (`--word`, default 292 px, fill the width), lead ≤ 4 words with an italic word, 3 facts ≤ 5 words each, a dark stage with phones or a mockup, 1 tag pill, 1 tagline. `--frame` / `--stage` change the colours | STUDIO—N |
| L26 | `L-cover-panel` | Cover with an editorial, magazine feel | Dark panel on the left (820 px) with the mockup and K-Wave, meta row, intro ≤ 25 words + contacts, a tagline with ↘, title 2 lines anchored bottom-right (`--t`, default 140 px) | NEST |
| L27 | `L-cover-band` | Light cover that shows the product | Title 2 lines left-aligned (`--t`, default 176 px), a bracketed note + tagline on the right, a rounded band (`--band`, Jade) with 3–5 phones cut by the bottom edge | Amazing — Residences |

**Choosing quickly:**
- Opening → L01, L02, L25, L26 or L27, then L03 or L04. Use the app/mockup on covers, not stock photos.
- Each section → L06, then 3–6 content slides.
- Lists → L10 (parallel ideas) · L18 or L24 (sequence) · L19 (time) · L20 (comparison).
- Proof → L07, L08, L09, L24 (numbers) · L11, L16, L17 (stories, logos) · L14 (photos).
- Product → L13 (one screen or dashboard) · L15 (a flow).
- End → L21 then L23.

## 4. Ekko adaptations (do / don't)

| The moodboard does | Ekko does |
|---|---|
| Condensed display fonts, monospace captions | Bricolage only. Mega = weight 600, tracking −0.045em. Captions are Bricolage 16. One Newsreader italic phrase per slide |
| Red / pink / olive / black palettes | Ekko backgrounds only (White, Paper, Midnight, Payday Blue, Jade, Lime). Accent = Payday Blue on light, Lime on dark |
| Black-and-white fashion photography | Warm, natural photos of real workers, HR teams and workshops. Duotone is allowed only in Payday Blue |
| Decorative 3D shapes, grain, gradients | The K-Wave line library (`k-wave.md`): one wave per slide, in the empty part of the grid, never behind text. Exception: a **background wave** (`.bg-wave`) that runs edge to edge in a tone 1 step lighter/darker than the background (Payday Blue → `payday-blue-400`/`600`, Midnight → `payday-blue-800`, Jade → `jade-300`), 90–120 px thick, low contrast so text on top still reads |
| Tiny 10–12 px text | Minimum 16 px on a 1920 slide (≈ 9 pt at 100%). Body 20–24 |
| "Lorem ipsum", placeholder logos | Real Ekko copy. Money as `1.000.000đ`, never "loan" for an advance (see `ekko-ux-writing`) |

## 5. Checklist

- [ ] Every slide uses one `L-*` layout and one `bg-*`. Nothing is hand-positioned except K-Wave and stickers
- [ ] One scale jump per slide. Labels 16–20, body 20–24, one display size
- [ ] Hairlines group content. Cards only in bento / steps / framed
- [ ] **Colour restraint:** at most 3 brand colours on the slide, background included (2 is the norm). Cards and
      media panels neutral or one tint of the accent. No row of blocks in different brand colours. Charts in one hue
- [ ] Mascot: at most one per slide and 2–4 per deck, in a fitting spot (`ekko-design-system/references/mascot.md`)
- [ ] Photos bleed or fill grid cells. No floating images with drop shadows (phones excepted)
- [ ] One italic emphasis, one K-Wave, at most two devices (arrow, pill, crop marks, dots, fade)
- [ ] Rhythm: light and brand backgrounds alternate, no layout three times in a row, a section divider every 4–7 slides
- [ ] Header row on every slide except full-bleed covers and closers. Page numbers continuous
- [ ] Text-only half of a split slide: use `.bottom` so kicker, title and list sit together on the bottom margin
- [ ] **Balance check:** render the slide and look for an empty band taller than ~25% of the slide. Fill it by scaling up
      first: list text to 30–36, quotes and panel text to 48, KPI figures to 88–104, logo tiles to 80–170 px tall, donuts
      to 250–300. Add content only if the slide is still empty after that. Re-check that nothing wraps into an extra
      row or overflows the foot

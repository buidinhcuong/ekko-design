# Layouts, brand elements and post archetypes

Values here are for a **1080px-wide canvas**. Token names and hex values live in `ekko-design-system`
(`references/tokens.md`, `color-usage.md`). This file says which ones to use on social and why.

## 1. Why social needs its own sizes

A 1080 canvas is shown about 360–430pt wide on a phone, so everything shrinks by about 2.7×.
The DS type scale was made for screens at 1:1, so on social we use bigger sizes:

| Role | Size / line-height (px) | Weight | Seen on a phone as |
|---|---|---|---|
| Statement (≤ 5 words) | 128 / 144 | Regular | ~48pt |
| **Headline (default)** | **96 / 112** | Medium | ~36pt |
| Long headline, 1200×627, stories with lots of info | 72 / 84 (min.) | Medium | ~27pt |
| Sub-head / card title | 60 / 72 | Medium | ~22pt |
| KPI number | 128 / 136 | Medium | ~48pt |
| Lead line | 36 / 48 | Light | ~13pt |
| Body, list items | 30–32 / 38–44 | Light or Regular | ~11–12pt |
| Labels, pills, CTA | 28–32 / 36–40 | Regular / Medium | ~11pt |
| Footnote / source only | 20 / 28 | Light | ~7pt (legal only) |

- **One headline per artboard, at least 72px**, with **one Newsreader 60pt Italic emphasis** of 1–4 words at the
  same size. Emphasis colour: Lime on Payday Blue, Midnight or Black; Payday Blue on White or Jade.
- Nothing a person must read goes below 30px. 20px is only for sources and legal lines.
- Weights: Light 300 / Regular 400 / Medium 500 / SemiBold 600 only (no Bold). Letter-spacing 0.

### Vietnamese text
- Keep line-height at **≥ 1.15× for display sizes** (96/112, 72/84). Stacked diacritics (ệ, ở, ữ, ầ) rise above
  the cap height. Tighter leading makes them touch the line above. Newsreader italic marks sit even higher.
- **No ALL-CAPS Vietnamese headlines.** Uppercase stacked marks (Ố, Ệ, Ử) collide with the line above, get
  clipped in fixed boxes and read as shouting.
- Vietnamese runs 15–20% longer than English. Write the Vietnamese first and fit the layout to it.
- Don't split a two-syllable word across lines ("lĩnh / lương"). Break with `<br>` or join with `&nbsp;`.
- Inside cards and pills leave ≥ 16px above the first line, so marks on the first line don't hit the edge.
- After rendering, zoom into every line with ệ ở ữ ầ ẫ and check nothing is clipped.

## 2. Canvas, margins and grid

- **Margin 64** on all sides of 1080-wide canvases (1080×1080, 1080×1350, 1080×1920) and on 1200×627 / 1280×720.
  On very thin banners (1584×396, 1128×191) use 48.
- Content width on 1080 = 952. Two columns = 460 + 32 + 460.
- Stories, Reels and TikTok have **UI safe zones on top of the margin** (see `formats.md`). Text, logos and CTAs stay
  inside. Only decoration (the K-Wave, photo) may run into them.
- Instagram's 3:4 grid crop takes ~34px off each side of a 4:5 post. The 64 margin already covers it.

## 3. Backgrounds and colour pairs

Pick **one dominant brand colour plus one accent** per artboard.

| Background | Text | Emphasis / accent | Logo colour | K-Wave |
|---|---|---|---|---|
| **Payday Blue** | White | Lime | White* or Lime | Lime line/ribbon, or `payday-blue-400` tone ribbon |
| **Midnight** | White | Lime (or Jade) | Lime, Jade or White* | Payday Blue ribbon, or Lime line |
| **White** | Black `base-black` / Midnight | Payday Blue | Payday Blue or Midnight | Payday Blue line, or a Jade panel with ribbon |
| **Jade** (`jade-200`) | Midnight | Payday Blue (≥ 60px only) | Payday Blue or Midnight | `jade-300` ribbon (tone on tone) |
| Black `base-black` | White | Lime | Lime or White* | Lime line |
| Photo | White on a calm or darkened area | Lime or Payday Blue | White* (Payday Blue on light photos) | Payday Blue ribbon or line |

*White = the official SVG recoloured to white, the only allowed recolour. In HTML use `filter: brightness(0) invert(1)`.

Contrast rules on social (stricter than UI, because images get compressed and viewed outdoors):
- Never Lime or Jade text on White, never White text on Jade, never Lime on Jade.
- Payday Blue text on Jade or Midnight: only at 60px and up (it is 3.4–3.7:1).
- Status colours (success green, warning yellow, error red) are never decoration, including for holidays.
- Photo + text: put text on a calm area, or lay a Midnight-to-transparent gradient under it, and check ≥ 4.5:1.
- **Pin the theme:** `<html data-theme="light">`. The DS CSS switches some primitives (alpha whites, Jade) in OS dark
  mode. A social image is a fixed bitmap, so it must not change with the designer's laptop settings.

Feed rhythm: alternate backgrounds across a week (Payday Blue → White → Jade → Midnight → photo) so the profile
grid doesn't turn into one colour block. Keep a series (one carousel, one campaign) on one background.

## 4. Logo

| Format | Placement | Size on canvas |
|---|---|---|
| Square / portrait / carousel | **Symbol top-left** (series marker) and/or **wordmark bottom-right** (sign-off) | symbol 56–72, wordmark 200 (min 160) |
| Story / Reels cover / TikTok | **Wordmark top-left** inside the safe zone. The account avatar already shows the symbol | wordmark 200 |
| 1200×627 / 1280×720 | Wordmark top-left, or partner lockup | wordmark height 48 (≈ 110 wide) or more |
| Thin banners | Wordmark right, vertically centred | height ≥ 40 |

- The DS minimum (primary logo 80px wide on screen) applies to the **phone view**. 80pt on a phone ≈ 200px on a
  1080 canvas, so 160 is the floor for the wordmark and 56 for the symbol.
- Clear space: at least ⅓ of the logo height on every side, including from the K-Wave and the canvas edge
  (the 64 margin gives that).
- Exception: in a statement layout whose bottom half is one big object (`statement-object-1080x1350.html`, R3), the
  wordmark may sit top-right, aligned with the headline's first line.
- One wordmark per artboard. Don't place the symbol and wordmark side by side yourself: that's the secondary logo,
  so use `ekko-secondary-*.svg`.
- Use the SVG files from `ekko-design-system/assets/logos/`. Never retype "ekko", add shadows or rotate.

## 5. The K-Wave on social

**One wave per artboard.** It enters and exits off the canvas edges, feels unbroken, and never runs behind text
(except tone-on-tone ribbons behind Midnight text, which stay ≥ 4.5:1).

| Style | Where | Stroke on a 1080 canvas | Asset |
|---|---|---|---|
| Line | Over White, photos, Payday Blue, Midnight | 24–36 | `k-wave-line-payday-blue.svg` (recolour the stroke) |
| Ribbon | Payday Blue + Lime, Midnight + Payday Blue (the story look) | 48–64 | same path, thicker stroke |
| Tone-on-tone panel | Jade + `jade-300`, Payday Blue + `payday-blue-400` | 75–170 | `k-wave-loop-jade.svg`, `k-wave-s-jade.svg` |
| Line library (15 shapes: bands, heroes, corner marks) | Any background, colour from its pairing table | hairline 8 · line 24 · bold 40 · ribbon 86 | `k-wave/lines/` + `kwave.js`, see `ekko-design-system/references/k-wave.md` |

Gotchas:
- The two Jade ribbon SVGs draw **past their own viewBox**. As an `<img>` they get cut by a straight edge. Inline
  the path in an `<svg style="overflow:visible">` (see `linkedin-1200x627.html`), or place the image so its viewBox
  edge falls outside the frame.
- A `<symbol>` clips to its own viewBox, and the K-Wave line bulges above it. Give the symbol
  `style="overflow:visible"` (and the outer `<svg>` too), or the top of the first curve gets cut flat.
- CSS rules don't reach inside `<use>`, but inherited properties do. Leave `stroke`/`fill` off the `<path>` and set
  `fill:none; stroke:currentColor; stroke-width:…` on the outer `<svg>`. Stroke width is in viewBox units.
- Scale uniformly (keep the aspect ratio). Never skew, flip into a new shape or break the line.

### Continuous wave across a series (carousels, story sequences)
From the guideline's story sequence: three Payday Blue stories with **one Lime ribbon running through all of them**,
"Make / everyone / count" in Lime, the last frame ending on the Lime wordmark. Swiping feels like following the line.

How `carousel-1080x1350.html` builds it:
1. Every slide holds the same `<svg class="wave flow">`, width = slides × 1080 + bleed (3 slides → 3440),
   the same `top`, and `left: calc(-100px - var(--i) * 1080px)` where `--i` is the slide index. The edges line up.
2. Keep the stroke at ~60px (the guideline's story ribbon) and the background the same on every slide.
3. Plan the text into the pockets the wave leaves: text at the top, wave through the lower half, a white card
   (r48) where a slide needs more text. The wave can pass behind a card. That reads as layering, not as a break.
4. The cover must work alone (it's what the feed shows). The last slide ends on the wordmark near where the wave exits.
5. The wave's height grows with its width (≈ 0.26 × width). For 5+ slides, run it over the first 3 only and size it
   so it ends past the right edge of slide 3. Later slides keep the header without a wave.

### Line text (text on the wave)
A short brand phrase set along a wave path. Payday Blue Bricolage on White (or Lime on Payday Blue/Midnight).
For marketing/social only, never for information people must act on.

```html
<svg viewBox="0 0 1080 1080" style="position:absolute;inset:0">
  <path id="wave-path" fill="none" d="M -40 720 C 180 380, 470 380, 600 610 S 880 880, 1140 470"/>
  <text style="font-family:var(--font-primary);font-size:44px;font-weight:500;fill:var(--payday-blue-500)">
    <textPath href="#wave-path" startOffset="110">Lương đã làm, nhận ngay khi cần · Không phải chờ ngày lĩnh lương</textPath>
  </text>
</svg>
```
- Use an open, smooth path. Self-crossing loops make letters collide, and bends tighter than ~2× the font size
  pile letters up on the inside of the bend.
- 40–56px on a 1080 canvas, Regular or Medium. Render and read it: the whole phrase must be visible unless it
  repeats on purpose.
- Give the `<svg>` an `aria-label` with the phrase (alt text for web use).

## 6. Hashtag / label pills

From the guideline ("Hashtag Elements"): measured on a 1920 page: **height 72, radius 24, padding 0 40, icon 32
(Hugeicons stroke) + 10 gap + Bricolage Regular 24/32**, no "#" sign. Fills: **Lime + Midnight text**,
**Payday Blue + White**, **Midnight + White**. On a 1080 social canvas scale up: height 80, text 28/36, icon 36.

```html
<span class="pill"><svg viewBox="0 0 24 24"><use href="…/icons/_sprite.svg#i-user-group"/></svg>ForWorkers</span>
.pill { height:80px; padding:0 40px; border-radius:var(--radius-24); display:inline-flex; align-items:center; gap:12px;
        font:400 28px/36px var(--font-primary); background:var(--lime-500); color:var(--ekko-midnight); }
```
Two more variants (from the reference board, `reference-layouts.md` R6), same height and radius:
- **Outline pill:** transparent fill, 3px border in the text colour (Midnight on White/Jade, White on Payday Blue/Midnight).
  Use it for the *less important* label when two pills sit side by side.
- **Icon-only circle:** 80×80, `radius-full`, icon 40, same three fills. Only next to labelled pills, never alone (an
  icon without a word doesn't say anything on a feed).

Icons in the guideline: OnDemandPay `money-receive-circle`, EarnedWageAccess `money-04`, SalaryAdvance
`pay-by-check`, WorkSmartEarnSmart `tick-01`, EmpowerEmployees `power-service`, BetterWorkLife `leaf-01`,
PayFlexibly `payment-02`, CashFlowFreedom `motion-02`, SaveBetter `save-money-dollar`, FinancialApp `app-store`,
FinancialEducation `students`, PlanYourMoney `plant-02`, MoneyTips `tips`, FinancialWellbeing `smile`,
MoneyMatters `target-dollar`. Use them as topic labels (max 2–3 per artboard), not as decoration clouds.
Only 15 common icons ship as SVG in `ekko-design-system/assets/icons/`; get others from Hugeicons or the Figma library.

## 7. Other brand elements

- **Glass icons** (guideline "Glass icon"): frosted 3D icons in Payday Blue/Jade/Lime. They exist only in Figma
  (Design System file, Brand Identity page). Export as PNG @2x when needed. One per layout as a hero object, never as a
  functional icon and never next to the K-Wave ribbon (two hero elements fight).
- **Photography:** real Vietnamese workers (factory, construction, logistics, retail, office), mid-work or using the
  app, natural light, shown with dignity. Ekko-owned or licensed photos only, with consent for recognisable people.
  No AI-generated people presented as real customers. Combine with a Payday Blue ribbon or Jade panel.
- **QR code** (posters, Zalo, events): bottom-right, at least 200px on a 1080 canvas with a white quiet zone of 24px.
  Test-scan the exported PNG from a phone screen.

## 8. CTA patterns

- One CTA per artboard: a pill-shaped button (radius 24, height 80–96, 32–36px Medium) plus an optional arrow icon.
  White pill + Payday Blue text on Payday Blue; Lime + Midnight text on Midnight/Black; Payday Blue + White on White/Jade.
- Verb first, 2–4 words: "Tải app Ekko", "Đăng ký tham dự", "Tìm hiểu thêm", "Liên hệ Ekko", "Ứng tuyển ngay".
- Where the action really happens: stories → "Chạm vào link" next to the CTA (link sticker sits in the bottom zone);
  Instagram feed → "Link ở bio"; LinkedIn/Facebook → the link goes in the caption or the link card.
- Don't draw fake platform UI (fake play buttons, fake "Like" buttons). Platforms penalise it and it misleads.

## 9. Archetype recipes

Each recipe = format · background · structure · copy pattern · watch-outs. Thirteen more layouts taken from the design
team's references are in **`reference-layouts.md`**, each with a template: R1–R5 (app launch + download band, bento
grid, statement + object, editorial hero, holiday mosaic) and R8–R15 (photo heroes, the K-Wave as icon, window and
ribbon, inline shapes, split story).

**1. Announcement / feature** (`square-1080x1080.html`)
1:1 or 4:5 · Payday Blue · symbol + Lime label pill ("Tính năng mới") top; headline 96 with emphasis; one lead line;
Lime wave through the lower half; CTA pill bottom-left + white wordmark bottom-right.
Copy: benefit first, feature second ("Làm hôm nay, nhận lương *hôm nay*").
Watch: no feature lists; one benefit per post.

**2. Tip / financial-wellbeing carousel** (`carousel-1080x1350.html`)
4:5, 3–7 slides · one background for the series · the same header on every slide (symbol + series name + page dots,
the active dot is a 40px bar) · continuous wave · cover (promise) → one tip per slide (number 01 in Lime Light 96,
title 60 with emphasis, content in a white r48 card) → CTA slide with the wordmark.
Copy: practical, non-judgemental, one action per tip. Education first; mention Ekko only on the last slide.
Watch: tips must be generic and true; no investment advice, no promised returns.

**3. Worker quote / testimonial**
1:1 or 4:5 · Jade with a `jade-300` ribbon (or a photo of the person) · quote 60/72 Medium Midnight, 25 words max,
one emphasis phrase in Payday Blue; name, job and province in 30 Light; symbol top-left, wordmark bottom-right.
Watch: **real quotes only**, with written consent, the person's approved name/photo. Never invent or "polish" a
quote into something they didn't say. No salary amounts that identify someone.

**4. KPI / stat** (`linkedin-1200x627.html`)
1.91:1 or 1:1 · White with a Jade panel · one number (128+ Payday Blue) + a label that says what and over which period +
a source footnote. Max one number per artboard (two if they compare).
Watch: real, citable data only. Write the source in the footnote and the caption. Placeholder numbers never ship.

**5. Partner co-brand**
Partner lockup from the guideline (Logos → Partner Lockup): **Ekko wordmark + thin vertical divider (≈1px at
logo-scale, `grey-400`, ≈1.2× the logo height) + partner logo**, optically the same height, gap ≈ half the logo height.
Allowed variants: divider, a small "×" between the logos, or space only. Ekko first on Ekko's channels; follow the
partner's guide on theirs. Put the lockup on White or Jade so the partner's own colours stay readable.
Watch: written approval of the partner's logo use and the final artwork. Never recolour the partner's logo into Ekko colours.

**6. Event / webinar** (`story-1080x1920.html`)
9:16 (+ a 1:1 or 1200×627 version for the feed) · Midnight · wordmark + label pill; headline 96 with Lime emphasis;
lead line; a details table (Ngày / Giờ / Hình thức) with Jade labels; Lime CTA + "Chạm vào link".
Watch: date format `Thứ Năm, 14.01.2027`, time `15:00 – 16:00` (24h, en dash). State online/offline and the place.

**7. Hiring**
4:5 (LinkedIn, Facebook) · White or Midnight · "Ekko đang tuyển" pill; headline = role + mission
("Cùng Ekko *make everyday count*"); 3 lines max of what the job is; location / hybrid; CTA "Ứng tuyển ngay".
Watch: no "rockstar/ninja"; no gender requirements (the Labour Code bans gender discrimination in hiring) and no
age limits (off-brand for an inclusion company). Have HR check the final text.

**8. Holiday / Tết greeting**: festive within the brand
- Keep the base: Payday Blue or Midnight background, Lime as the festive spark (fresh buds, *lộc non*, new growth
  fits the prosperity story), Jade for calm.
- Bring Tết in through **content, not colour**: real photography of hoa mai/hoa đào, bánh chưng, family reunions; a
  lì xì envelope shape drawn in Payday Blue/Lime; the K-Wave as a ribbon or firework trail; Newsreader italic on
  "Tết" or "an khang".
- Red and gold only where they appear naturally in a photo. **Never** a red or gold background, gold gradients,
  red-gold borders, zodiac clip-art or the error red used as decoration. A red-and-gold flood makes Ekko look like every
  bank's Tết card and drops the brand recognition the K-Wave and Payday Blue give us.
- Copy: warm wishes plus a calm-money thought ("Năm mới, *dòng tiền* êm"). Don't push spending ("rút lương sắm Tết
  thả ga"): it goes against financial wellbeing.
- Same approach for 1/5 (Labour Day, very close to our audience), 8/3, 20/10, Trung Thu, 2/9.
- Lunar New Year 2027 falls on 6 February 2027. Plan greetings for the week before; check the date for later years.

**9. Tutorial step** (how to use the app)
4:5 carousel or 9:16 · White or Jade · step number (Lime on dark / Payday Blue on light, 96 Light) + one instruction
line (60 Medium) + a phone mockup of the **real** app screen; tap targets highlighted with a Payday Blue ring.
Watch: one action per slide; screenshots must match the current app version; blur personal data.

**10. Brand moment / line text** (`square-line-text-1080x1080.html`)
1:1 · White · short headline with emphasis; one brand phrase on a wave path; positioning line + wordmark at the bottom.
Use it sparingly (≈ 1 in 10 posts) to keep the feed recognisably Ekko.

# Brand and slides

From the **Brand Guideline v2.0** pages inside the same Figma file (Band Identity page, updated Mar 2026).
Use this for slides, pitch decks, one-pagers, social posts, posters and any marketing piece.

> **The colors here supersede the older Brand Guidelines v1** (which listed `#3C51CD`, `#CDF836`,
> `#0F0F36`, `#CAE4E2`). The canonical values are the ones in the DS variables and logo SVGs:
> Payday Blue `#3E58F1`, Lime `#B3F42C`, Midnight `#00034F`, Jade `#AEDFDA`.

## Brand foundation

- **What Ekko is:** financial wellness and inclusive fintech that paves the way for the *future of prosperity*.
  The product is Earned/Early Wage Access (EWA): workers access pay they've already earned instead of
  waiting for payday.
- **Who for:** first the hardworking Vietnamese workforce (frontline, factory, construction, delivery,
  office), then the enterprises that employ them. B2B2C.
- **Purpose:** technology for good that democratizes financial services.
- **Positioning (EN / VI):** "Ekko – Financial wellness and inclusive fintech that paves the way for the future of
  prosperity." / "Ekko – Công nghệ an sinh tài chính toàn diện - dẫn lối tới tương lai thịnh vượng." Use the Vietnamese line
  as written in the guideline; don't re-translate it.
- **Mission:** Ekko exists to *make everyday count*. Break the cycle of living paycheck-to-paycheck.
  "Make every day, pay."
- **Vision:** Boosting financial wellness and nurturing prosperous workforces across South-East Asian enterprises.
- **What makes us different:** Humanity through Inclusion · Security and Data Protection · Product Flexibility.
- **Story arc (useful for pitch decks):** Challenge (monthly pay cycles are outdated, and workers fall to
  high-interest lenders) → Solution (tech-enabled EWA, pay that flows like life does) → Result (a happier
  workforce, lower turnover, everybody wins).

## Voice and tone

The voice is an optimistic, determined fighter who isn't afraid of a challenge for the greater good. It cuts through
the convolution of old-school finance and speaks for the worker.

| Be | …but not |
|---|---|
| Optimistic | naive |
| Visionary | arrogant |
| Ambitious | stubborn |
| Charismatic | inauthentic |

- Plain, warm, active and forward-moving. No finance jargon, hedging or corporate stiffness.
- Flow/water metaphors fit naturally: ride the waves, go with the flow, ebbs and flows, stay afloat.
- Worker-facing copy is warm and personal. Employer-facing (B2B) copy focuses on outcomes: retention,
  turnover, wellbeing, productivity.
- Vietnamese copy uses the same spirit: simple, positive, with no stiff bureaucratic tone ("Có Ekko là Ok!").

**Taglines and lines:** *Make everyone count.* · *Make everyday count.* · Break the cycle of living
paycheck-to-paycheck. · Our business is to *make pay-day history.* · Work today. Get paid today. ·
Your Salary. When You Need It. · Early Access to Your *Pay.* · Simple. Secure. Instant. · Don't wait for payday.

**Hashtags:** #OnDemandPay #MoneyMatters #FinancialWellbeing #EarnedWageAccess #CashFlowFreedom
#PlanYourMoney #ForWorkers #EmpowerEmployees #PayFlexibly #WorkSmartEarnSmart #SalaryAdvance
#FinancialApp #SaveBetter #FinancialEducation #MoneyTips #BetterWorkLife

## Logo

Files in `assets/logos/` (SVG, transparent):

| File | What | When |
|---|---|---|
| `ekko-primary-<color>.svg` | Wordmark "ekko" with the K-Wave tail on the o | **First choice** for all communications |
| `ekko-secondary-<color>.svg` | Cephalopod symbol + wordmark | When more brand presence is needed |
| `ekko-symbol-<color>.svg` | Symbol alone (8-arm "cephalopod" asterisk) | Slide headers, avatars, favicons, app icon, small spaces |
| `ekko-wordmark-k-wave-payday-blue.svg` | Wordmark with extended K-Wave tail | Hero/brand moments |

Colors: `payday-blue`, `midnight` (Figma calls it "Beyond Blue"), `lime` ("Fluorescent"), `jade` ("Amicable Jade").

| Background | Logo color |
|---|---|
| White / light grey | Payday Blue (default) or Midnight |
| Jade | Payday Blue or Midnight |
| Payday Blue | White* or Lime |
| Midnight / Black `#1B1C1D` | Lime, Jade or White* |
| Photography | White* on calm areas, or Payday Blue on light photos |

*White isn't in the SVG set. Recolor the SVG `fill` to `#FFFFFF`. That's the only allowed recolor
(it's used on photos in the guideline).

**Clear space:** keep at least the height of the "k" ascender (≈ ⅓ of the logo height) empty on all sides.
**Minimum size:** primary logo 80px wide on screen. Below that use the symbol (≥ 24px).

**Don't:** set the logo in secondary colors · use multiple colors in one logo · angle or rotate it · rotate
the symbol · change the symbol/wordmark positions · pair the symbol with another typeface · add outlines,
shadows or effects · stretch it · re-type "ekko" in a font.

Partner lockup: Ekko logo + thin vertical divider + partner logo, both optically the same height.
Tagline lockup: logo with "Ekko exists to make everyday count." beside or below it.

## The K-Wave

The K-Wave is Ekko's visual expression of its FLOW state. It's a continuous, looping line that grows from
the logo's tail and is "used to dynamically populate content by connecting, stretching, and expanding."

Assets in `assets/k-wave/`:
- `k-wave-line-payday-blue.svg`: a thin looping line, used across photos and over card tops.
- `k-wave-loop-jade.svg` and `k-wave-s-jade.svg`: **thick ribbon** shapes (Jade-300 tone on a Jade background)
  for background panels.
- `lines/`: the **line library**, 15 hand-drawn shapes (bands, heroes, corner marks) from the Graphic Design file,
  with a colour-per-background table, thickness presets, `kwave.js` (HTML), `scripts/kwave.py` (SVG export) and a
  picker (`lines/preview.html`). **Read `k-wave.md` before placing any of them.**

How to use it:
- Use **one** wave per layout. It should feel effortless and unbroken, entering and exiting off the edges.
- Thick-ribbon backgrounds: a slightly darker tone of the panel color (Jade on Jade, `payday-blue-400` on
  Payday Blue, Payday Blue on Midnight). Text sits on top in Midnight or White with ≥ 4.5:1 contrast.
- Thin line: Payday Blue over photos/white, or Lime over Midnight/Payday Blue.
- **Line text:** a short brand phrase set along the wave path, for marketing/social only. In the guideline it is
  Bricolage Regular/Medium in Payday Blue on white (or Lime on Payday Blue), one phrase per path, e.g. "Access your
  earned wages anytime. No more waiting for payday." In HTML/SVG use `<textPath>` on the wave's centre line.
- **Across a series:** in story sets and carousels one thick wave can run continuously from frame to frame (Lime
  ribbon on Payday Blue in the guideline's Instagram stories), ending in the wordmark on the last frame.
- Recolor the stroke to a DS colour that suits the background (table in `k-wave.md`). Set thickness in px at the
  final size (hairline / line / bold / ribbon). Scale and crop freely, but never distort, skew or break the curve.

## Other brand elements

- **Hashtag pills** (guideline "Hashtag Elements"): height 72, radius 24, padding 40/20, a Hugeicons icon + the
  hashtag without `#` in Bricolage Regular 24. Fills: Lime with Midnight text, Payday Blue with white text, or
  Midnight with white text. Mix the three fills in a cluster; use them in social posts and event materials.
- **Glass icons** (guideline "Glass icon", Figma only): frosted 3D icons in Payday Blue / Jade / Lime gradients.
  They are decorative (floating around a phone mockup, on social posts and covers), never UI icons; in product UI
  use the Hugeicons set from `icons.md`. Export them from Figma; don't redraw them.
- **Mascot** (the blue bear-octopus): 54 sticker moods in `assets/mascot/`, rules in `mascot.md`. Use it rarely and
  where it fits (education, tips, empathy, celebrations, closers): one per slide or image at most, 2–4 in a deck,
  never next to client logos, over photos or on Payday Blue. Stickers 53–54 are internal only.

## Photography

Real Vietnamese workers (construction, factory, logistics, retail, office) shown with dignity: mid-work,
proud, or using the phone app, in natural light. Combine photos with a Payday Blue K-Wave or Jade panels.
Avoid generic Western-office stock and staged handshakes.

Use Ekko's own photos first: `photos.md` lists every one (training at EEVN, workshops, onboarding, booths) with
what it shows and flags for client names and printed claims.

## Slides and decks → `ekko-slide` skill

The slide master (1920×1080 header row, margins, type for slides, backgrounds), the 27 editorial layouts, the HTML
templates and a complete 27-slide example deck now live in the **`ekko-slide`** skill
(`../../ekko-slide/SKILL.md`). Use this file for the brand rules those slides follow: logo, K-Wave, voice, photography.

## Other formats

- **Social square 1080×1080 / story 1080×1920:** margin 64, symbol top-left, one headline (≥ 72px) with an italic
  emphasis, K-Wave, logo or CTA at the bottom. Payday Blue, Jade or photo backgrounds.
- **Poster / OOH (portrait):** wordmark top-left (Payday Blue or White), big headline in Payday Blue on
  Jade or white over a photo, QR code bottom-right, 2-line subcopy bottom-left (see "Applications" pages).
- **One-pager / report (A4):** white, 48 margin, Bricolage headings (Medium), 11–12pt Light/Regular body,
  Payday Blue for headings/rules, Jade panels for callouts, logo top-left, page numbers in the footer.
- **Email:** 600px column, white card on `bg-secondary`, primary logo 120px, Brand button (lg style).

# Reference layouts: what we take from other brands' posts

The design team keeps a board of social posts and brand work it likes. It's the **"Referance" section** in the Figma
file *[Ekko] - Graphic Design*
([node 410:16374](https://www.figma.com/design/GMDanudVRjOXQTjiQtOcWn/?node-id=410-16374), 16 images). Most of
the images are other companies' work: EVO / TPBank credit-card posts, a Venlight billboard, Trustix posters, a
2/9 National Day poster, a phone-case ad and an icon-pill sheet.

**We take the structure, never the look.** Each layout below lists what works in the reference, then gives the Ekko
version: a template in `assets/templates/` built only from Ekko tokens, fonts, logos, K-Wave and real app screens.
The reference images themselves are **not in this repo**. They belong to other brands and the repo is public, so
look at them in Figma.

| # | Layout | Reference (Figma node) | Ekko template | Canvas |
|---|---|---|---|---|
| R1 | App launch + download band | EVO "Chính thức ra mắt" (`410:16357`) | `app-launch-1080x1350.html` | 1080×1350 |
| R2 | Bento feature grid | EVO "Trả góp không phí" (`410:16362`) | `bento-1080x1080.html` | 1080×1080 |
| R3 | Statement + hero object | EVO "Green flag" (`410:16358`), "Biết bạn muốn gì" (`410:16359`) | `statement-object-1080x1350.html` | 1080×1350 |
| R4 | Editorial product hero | Phone-case ad "A (half) revolution" (`410:16371`) | `editorial-hero-1200x627.html` | 1200×627 |
| R5 | Holiday mosaic | "Quốc khánh 80 năm" poster (`410:16372`) | `holiday-mosaic-1080x1080.html` | 1080×1080 |
| R6 | Icon pill set | Venlight pills (`410:16368`) | `layouts-and-archetypes.md` §6 (variants) | — |
| R7 | Poster series, one big shape | Trustix posters (`410:16369`) | build from R3/R4 (recipe below) | 1080×1350 |
| — | Colour board | Trustix palette (`410:16370`) | not a post: Ekko's palette lives in `ekko-design-system` | — |

**Set 2 · People, the K-Wave, icons and type (R8–R15).** From four brand-identity case studies the design team
shared (Effy, Cégep de Sherbrooke, MyEdSpace, The Create Team). All four use one brand line the way Ekko uses the
K-Wave (it turns into an icon, frames a photo, fills a statement) and let candid photos of real people carry the rest.
Those images are also other brands' work and are not in the repo.

| # | Layout | Reference | Ekko template | Canvas |
|---|---|---|---|---|
| R8 | Photo hero | Effy family photo, Create Team portraits | `photo-hero-1080x1350.html` | 1080×1350 |
| R9 | Wave becomes an icon | Effy and Cégep light bulbs | `wave-icon-1080x1080.html` | 1080×1080 |
| R10 | Ribbon window (photo inside the wave) | Cégep "Passe au niveau supérieur" | `ribbon-window-1080x1920.html` | 1080×1920 |
| R11 | Statement on a tone-on-tone ribbon | Effy "On ne vous promet pas la lune", MyEdSpace "Smile" | `statement-ribbon-1080x1350.html` | 1080×1350 |
| R12 | Brand sign-off tile | Effy logo tiles | `sign-off-1080x1080.html` (2 colourways) | 1080×1080 |
| R13 | Photo poster + QR | MyEdSpace "A community" | `photo-poster-qr-1080x1350.html` | 1080×1350 |
| R14 | Headline with inline brand shapes | Create Team "We are here to help" | `inline-shapes-1080x1350.html` | 1080×1350 |
| R15 | Split story | Cégep "Imaginons la suite" | `split-story-1080x1920.html` | 1080×1920 |

Previews of R1–R5 and R8–R15 are in `assets/previews/` with the same file names (`.jpg`). Photos in the templates are
Ekko's own (from the `ekko-slide` example deck: workshops, onboarding, event booth). Replace them only with owned or
licensed photos of real people, with consent.

## What we never take from the references

- **Their colours.** The board is mostly green and yellow. Ekko posts use the pairs in `layouts-and-archetypes.md` §3:
  Payday Blue + Lime, Midnight + Lime, White + Payday Blue, Jade + Midnight.
- **ALL-CAPS Vietnamese** ("TRẢ GÓP KHÔNG PHÍ", "NHÂN CÁCH CỦA CÁC TÍN ĐỒ"). Stacked diacritics clip and collide.
  Ekko headlines are sentence case (SKILL.md rule 4).
- **Red/gold floods for holidays.** The 2/9 poster fills everything with red and gold. Ekko is festive through shapes,
  photos and copy, in brand colours (rule 11). The real national flag, small, is fine.
- **Loan and credit words.** EVO sells a credit card: "trả góp", "hạn mức tín dụng", "duyệt thẻ". Ekko is earned wage
  access, never a loan (rule 10). Don't carry the copy over, even rephrased.
- **Speed and price claims** ("Duyệt tức thì", "Hoàn 10%", "Không phí"), unless Product/Legal confirmed the exact claim.
- **Stock 3D people, sticker illustrations, emoji bubbles, other brands' products.** We use real Ekko photos, real app
  screens in Ekko phone frames, the K-Wave and glass icons.
- **Drawn store badges.** Use Apple's and Google's official badge files, or write "App Store và Google Play" as text.
- **Display tricks that break Vietnamese:** ALL-CAPS stacks ("WE ARE HERE TO HELP PEOPLE"), stencil or cut-up fonts
  ("Smile, it's your future"), and words set vertically. We keep Bricolage Grotesque in sentence case and
  never stack or turn Vietnamese words.
- **Several lines or ribbons per artboard.** Some references layer 2–3 scribbles. Ekko keeps one K-Wave per artboard
  (one line across a whole carousel), always a shape from the K-Wave library, never a new scribble.
- **Pink, orange, yellow, purple backgrounds** from Set 2. Same colour pairs as above.

## R1 · App launch + download band

**In the reference:** a label pill ("Chính thức ra mắt"), a 3-line headline on the left, two phones on the right (one
facing, one turned), and a full-width band at the bottom: "Tải app tại đây", 2 QR codes and 2 store badges. The band
sits **in front of** the phones and cuts them off, which reads as depth and keeps the bottom tidy.

**Ekko version** (`app-launch-1080x1350.html`):
- White → `payday-blue-50` gradient. Symbol (64) + Payday Blue label pill top-left. Headline 96/112 Black with a Payday
  Blue italic phrase, one 36/48 Light line below it (max 2 lines, width 400 so it stays clear of the phones).
- The 3D phone pair (`ekko-app-mockup/assets/mockups-3d/`, fan layout: home + thanh toán), 940 wide at
  left 250, top 400, so the right phone bleeds off the right edge. Both phones run under the band.
- Band: full width, 280 high, Payday Blue. "Tải app *Ekko*" 60/72 + one 30px line, and **one** QR (200, white card
  r24, 24 quiet zone) on the right. One QR is enough: it can link to a page that picks the right store.
- The QR is a placeholder in the template. Put the real one in and test-scan the PNG from a phone screen.

## R2 · Bento feature grid

**In the reference:** a 2/3 + 1/3 grid of rounded tiles. A big hero cell (person + card + headline + CTA), three tiles on
the right with a 2-line title and one object each, and a wide bottom tile with one huge number. Every tile tells one fact,
so the whole post reads in 3 seconds.

**Ekko version** (`bento-1080x1080.html`):
- Inside the 64 margin: columns 618 + 24 + 310, rows 301 / 302 / 301, gap 24, tile radius 40, padding 40.
- Hero tile (Payday Blue, spans 2 rows): symbol, headline 72/84 with a Lime italic phrase, the 3D phone pair (lean layout:
  yêu cầu + xác nhận, 440 wide) cropped by the tile's bottom and right edges, white CTA pill bottom-left.
- Three feature tiles: `payday-blue-50`, Midnight, Lime. Each has an 88px icon badge and a 40/48 title of 2 lines.
- Wide tile: **one** number (220 Light, Payday Blue) + a 56/66 label with an italic phrase. The number must be true and
  sourced; "4 tiện ích" counts the four app features shown.
- No K-Wave: the tiles carry the rhythm, and a wave across tiles would run behind text.
- Max 5 tiles. Payday Blue stays dominant, Lime appears once. Don't add Jade as a fifth colour.

## R3 · Statement + hero object

**In the reference:** a 3-line headline top-left whose last line switches to a script/serif in the accent colour, the
logo top-right, and one big object (a card, a phone, a watch) standing in the lower half, on a block or among soft
colour blurs. One idea, one object.

**Ekko version** (`statement-object-1080x1350.html`):
- White canvas, two blurred tint blobs (`payday-blue-50`, `jade-100`, blur 60).
- Headline 96/112 with the **last line** as the Newsreader italic phrase (Payday Blue). Wordmark (200) top-right,
  aligned to the headline's first line. This is the one layout where the wordmark goes top-right; the rest of the
  frame is the object.
- The object: the 3D phone pair (lean layout: tiền điện + thanh toán thành công, 900 wide). It could also be a
  product shot or a glass icon. It stands on a **Jade pedestal**: a full-width `jade-200` block, 150 high, with a 44px `jade-100` top face.
- One topic pill (Lime + Midnight, icon + label) overlapping the object's left edge; one K-Wave mark behind the
  object, like the flag in the reference.

## R4 · Editorial product hero

**In the reference:** a quiet off-white canvas, a small round icon, a large serif headline in the brand colour, a short
paragraph, and one product so large that the frame crops it on two sides.

**Ekko version** (`editorial-hero-1200x627.html`):
- `grey-100` canvas. Wordmark (height 48) top-left. Headline 72/84 Midnight with a Payday Blue italic second line; a
  30/40 Light paragraph (2 lines, width 470); a Payday Blue text link with an arrow at the bottom.
- The 3D phone pair (fan layout: phiếu lương list + detail), 700 wide, cropped by the right and bottom edges. The crop is the point: the screen feels close, like a hand holding it.
- For 1280×720 (YouTube, Zalo cover) keep the same proportions; on YouTube keep the bottom-right 240×100 clear.

## R5 · Holiday mosaic

**In the reference:** a poster built from square tiles, each a flat colour with one pattern (bricks, sun rays, clouds,
flowers), one double-size tile for the big number, and a caption band. It's festive without photos.

**Ekko version** (`holiday-mosaic-1080x1080.html`, shown for Quốc khánh 2/9):
- A 4 × 3 grid of 270 tiles over a Midnight band (270 high) with the greeting 72/84 (Lime italic) and the Lime wordmark.
- The date in a 2 × 2 Payday Blue tile, 330 Medium, Lime.
- Each other tile = one brand colour + one pattern in a neighbouring tint: rings (`jade-200`/`jade-300`), sunburst
  (Midnight/Lime), dots (`payday-blue-50`/`payday-blue-200`), stripes (`payday-blue-400`/`payday-blue-500`), waves,
  a rising sun. One tile holds the K-Wave.
- The national flag in its real colours, small, inside one white tile, is the only red. No red or gold anywhere else.
- Reuse the grid for Tết, 30/4–1/5, 20/10 and Trung Thu: change the date tile, the greeting and 2–3 patterns
  (lì xì shape, lantern circle, blossom dots), keep the brand colours.

## R6 · Icon pill set

**In the reference:** a sheet of pills in three fills plus an outline style, each an icon + label, and some icon-only
circles. Ekko's hashtag pills (`layouts-and-archetypes.md` §6) already follow this; the reference adds two variants,
written up there: the **outline pill** and the **icon-only circle**.

## R7 · Poster series, one big shape

**In the reference:** three posters on one grid. The same footer (logo · one line · contact) sits at the same height on
each; each poster has **one** oversized shape: a line drawing that loops out of the headline, a giant arc cropped by
the edge, a ring around the logo.

**Ekko version** (no separate template; build it from R3 or R4):
- One footer row for the whole series: wordmark, one 30px line, the contact or URL, in three columns at the bottom margin.
- One shape per poster, always the K-Wave: (1) a K-Wave line that starts at the end of the headline, (2) a ribbon-weight
  K-Wave cropped by two edges so only an arc shows, (3) a closed loop of the wave around the wordmark. Pick the line from
  `ekko-design-system/assets/k-wave/lines/` (`kwave.js`), one colour from its pairing table.
- Same background per series, or alternate two (Midnight, Payday Blue) across the set.

---

# Set 2 · People, the K-Wave, icons and type

Shared rules for R8–R15:
- **At most one K-Wave per artboard**, taken from `ekko-design-system/assets/k-wave/lines/` (the templates inline the
  path so they render without JS; the comment in each `<svg>` names the line). Colour from that file's pairing table.
- **No K-Wave drawn over photos of people** (R8, R13, R15 have none). A photo may sit *inside* the wave (R10's mask).
- The wave may cross a **tone-on-tone background**, never readable text (R11's ribbon is the one allowed exception,
  because it's the background's own tint).
- Weights on a 1080 canvas: line 22–24, bold 48–64, ribbon 110–170, window 200–240 (R10).
- People are real, photographed by or for Ekko, with consent. No stock models, no AI-generated people.

## R8 · Photo hero

**In the reference:** a warm, candid photo of real people fills the post; the brand shows up only in the type and logo.

**Ekko version** (`photo-hero-1080x1350.html`): full-bleed photo with nothing drawn over the people. Bottom 560 px: a
Midnight gradient for a white headline 88/100 with a Lime italic line, white wordmark bottom-right. Pick a photo where
faces sit in the top two thirds so the gradient never covers them.

## R9 · Wave becomes an icon

**In the reference:** a line enters the tile and ends as a light bulb drawn with the same stroke.

**Ekko version** (`wave-icon-1080x1080.html`): White canvas, `k-wave-14-meander` in Payday Blue entering from the left
edge and ending at the corner of a 380 px line icon from the DS sprite (`wallet-01`). The sprite draws at 1.5/24, so at
380 px its stroke is ≈ 24: the wave uses 24 too, so line and icon read as one stroke. Three short Lime rays add a spark.
Headline 96/112 bottom-left, wordmark bottom-right, symbol top-left. Choose the icon that is the message: wallet = bills,
money-send = salary advance, chart = payslip.

## R10 · Ribbon window

**In the reference:** a thick scribble is filled with a photo of a person, so you see them through the brand shape.

**Ekko version** (`ribbon-window-1080x1920.html`, story): Payday Blue canvas, white wordmark and a 2-line headline
(104/120, Lime italic) from y 250. Below, `k-wave-04-coil` at 900 px wide and a 240 px stroke is an SVG `<mask>` over a
photo, so the photo appears only inside the wave. Keep the stroke ≥ 200 so faces read through it; nothing to read
under the window. The window may run into the bottom UI zone (it's decoration).

## R11 · Statement on a tone-on-tone ribbon

**In the reference:** a long, honest one-liner set huge, with the brand line in a slightly lighter tint behind it.

**Ekko version** (`statement-ribbon-1080x1350.html`): Payday Blue canvas, 5 short lines at 128/144 in White with one Lime
italic phrase, over `k-wave-06-s-turn` at 170 in `payday-blue-400`. Symbol bottom-left, URL bottom-right. On Jade use a
`jade-300` ribbon and Midnight text. The copy is a promise Ekko can keep: calm, no "giàu nhanh", no numbers.

## R12 · Brand sign-off tile

**In the reference:** a plain colour tile with the logo centred and a tagline, sometimes crossed by the brand line.

**Ekko version** (`sign-off-1080x1080.html`, 2 tiles): wordmark 560 px centred at y 380, tagline 60/72 centred at the
bottom ("Có Ekko là *Ok!*", "Make every day, *pay.*"), `k-wave-14-meander` across the top third, clear of the wordmark.
Jade tile = Midnight wordmark + `jade-300` ribbon (120); Midnight tile = Lime wordmark + Payday Blue line (48). Use it as
the last carousel slide, the end frame of a video, or a calm post between busy ones in the grid.

## R13 · Photo poster + QR

**In the reference:** a photo poster with a headline over the photo and a QR code with the handle.

**Ekko version** (`photo-poster-qr-1080x1350.html`): full-bleed group photo, Midnight gradients at the top (for the white
wordmark + URL) and the bottom 45% (for the copy). Headline 80/92 with a Lime italic line at y 700, "Tải app Ekko / Quét
mã để bắt đầu" bottom-left and one QR (232, white card) bottom-right. No K-Wave over the people. The QR is a
placeholder: put the real one in and test-scan.

## R14 · Headline with inline brand shapes

**In the reference:** a big headline with colourful shapes set between the words, like punctuation.

**Ekko version** (`inline-shapes-1080x1350.html`): grey-100 canvas, a 5-line headline at 112/132 Black with up to 5 inline
shapes 0.62em tall (Lime pill, Payday Blue half circle, Jade dot, Midnight rounded square, a mini K-Wave in Payday
Blue) and one Payday Blue italic word. One 36/48 Light line under it, wordmark bottom-left. A shape never splits a
two-syllable word and never starts a line on its own word. Sentence case only.

## R15 · Split story

**In the reference:** the top of the story is flat brand colour with the logo and headline, the bottom is a photo.

**Ekko version** (`split-story-1080x1920.html`): Midnight top (to y 860) with the Lime wordmark and a centred 2-line
headline (104/120, Lime italic) from y 250, and a photo below a straight seam. No K-Wave. The photo may run into the
bottom UI zone; text may not.

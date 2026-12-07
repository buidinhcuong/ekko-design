# Compositions: frames, layouts, backgrounds

How to place Ekko app screens in phone frames for slides, social, landing pages and case studies.
Token values come from `ekko-design-system` (read its `brand-and-slides.md` for logo / K-Wave rules).

## The frame

`assets/frames/` holds the **4 Ekko phone frames**: a modern phone with a Dynamic Island, thin black bezel and
side keys, as transparent images (`phone-<finish>.png` for Figma, Keynote, Slides and Canva; `phone-<finish>.webp`
for HTML). The screen area is transparent, so the app screen goes **under** the frame. Use only these frames: don't
swap in other device images, and don't recolour, redraw or crop them.

| Finish | Rim | Use on |
|---|---|---|
| `black` | Black titanium | Any background (default) |
| `burgundy` | Deep burgundy | White, grey, Jade. Warm accent; avoid on Payday Blue |
| `blue` | Light blue titanium | Midnight, Payday Blue, Black (adds a light edge on dark) |
| `silver` | Silver | Midnight, Black, Payday Blue, Jade |

Use one finish per layout (all phones in a duo/trio match), and keep it the same across a series.

### Geometry (memorise these numbers)

One frame unit = one app point. The image is 980 × 2000 px; drawn at **448 × 914** units, its screen hole holds the
**402 × 874 pt** app screen (the logical size of the Figma app frames, iPhone 17).

| Box | x | y | w | h | radius |
|---|---|---|---|---|---|
| Frame canvas | 0 | 0 | **448** | **914** | – |
| Body (for the shadow) | 9 | 6 | 430 | 901 | 82 |
| Transparent hole (measured) | 22.9 | 20.1 | 402.3 | 874.1 | ~64, squircle |
| **Screen box (put the screenshot here)** | **22** | **19** | **404** | **876** | **52** |
| Dynamic Island | 181–266 | 33–65 | | | |

The screen box bleeds 1 unit under the bezel on every side, and its radius is 52 (not 64) because the hole's
corners are a squircle: a 64 circle leaves slivers of background at the corners. The same numbers are in `frames.js`
(`window.EKKO_PHONE`) and `mockup.css`. After replacing a frame image, run `scripts/build_frames.py`: it checks
that all 4 frames share the hole and rebuilds `frames.js`.

**Scale:** a phone at scale `s` is `448s × 914s` px and its screen shows the app at about `s` px per pt.
Typical values: slide 0.9 (≈ 820 px tall), social 1080 wide 1.2–1.35, App Store 1290 wide 2.2.

### Stacking order

1. DS `shadow-xl` under the body (scaled with the phone, so it keeps the same look at any size).
2. The screen content, clipped to the rounded screen (`clip` box), filled `grey-900` first.
3. The status bar: *Status Bar/Pro* from the Ekko UI Figma file (`assets/frames/status-bar-pro.svg`, 402 × 59 pt,
   drawn at x 22, y 19, 404 × 59.3), on a strip of the screen's own top colour. It covers the screen's older status
   bar and stays at the top even when a tall screen is scrolled. Always there on every phone.
4. The frame image on top. Its Dynamic Island sits over the status bar's island, like on a real phone.

In HTML use `assets/templates/mockup.css` (`.device > .phone > .body > .screen + img.frame`). In canvas,
the composer's `drawPhone()` does the same three steps.

## Layout recipes

All positions below are for the native frame (448 × 914) and are multiplied by the phone scale.

| Recipe | Setup | When |
|---|---|---|
| **Single, centred** | One phone, centred in the free area, 10–15% margin | Feature callouts, social, case-study figures |
| **Duo, staggered** | Back phone at (0, 0), front phone at (+275, +64), same scale. Front = the hero screen | Before/after, two steps of a flow |
| **Trio** | Centre phone front at (270, 0) scale 1; side phones scale 0.86 at y +103, behind | Overviews ("3 bước để ứng lương") |
| **Tilted** | `perspective(2400px) rotateY(-10…-14deg) rotateX(4…6deg) rotateZ(0…2deg)` on `.body` | One hero phone on social / landing hero. Keep every angle ≤ 15°: steeper tilts make Vietnamese text unreadable |
| **Phone + floating crop** | A crop of a real screen (`.float-crop`: the success header, the limit card), `shadow-lg`, r20–24, 1.2–1.3× app scale, overlapping the phone edge by ~40 pt | To call out the moment that matters ("Ứng lương thành công") |
| **Phone bleeding off the bottom** | Phone top at ~45% of the height, bottom runs off the edge | Store screenshots, stories, tall social |
| **Phone + headline (slide)** | Archetype 7: Jade or `bg-secondary`, header row, phones in the right half, title 60/68 Medium + 24/32 Light body bottom-left | Product slides in decks |

Rules that keep these readable:
- **One hero.** In a duo/trio the front/centre phone carries the message; the others support it.
- **Show real flows in order.** Left → right / back → front follows the user's path through the app.
- **A floating callout is a crop of a real screen** (`.float-crop`), at app scale × 1.2–1.3. Use one per layout.
  Never draw a card, toast or badge: only real UI from `assets/screens/` (see `screen-content.md`).
- **Glass icons** (Brand Guideline Figma, "◆ Band Itendity" page, node `3728:4583`) may float around a phone
  as decoration in marketing pieces. They live only in Figma: export them from there, don't redraw them.
- Never rotate, skew or recolor the frame beyond the finishes above. Never put a phone on its side unless the
  screen is a landscape app.

## Backgrounds

Pick one per layout. The headline color, the italic accent, the logo and the K-Wave tone follow the
background (the composer and `mockup.css` do this for you with `.bg-*` classes).

| Background | Headline | Italic accent | Logo | K-Wave (one per layout) |
|---|---|---|---|---|
| White `#FFFFFF` | Base/Black `#1B1C1D` | Payday Blue | Payday Blue | Thin line, Payday Blue |
| `bg-secondary` `#F5F5F5` | Base/Black | Payday Blue | Payday Blue | Thin line, Payday Blue |
| **Jade** `#AEDFDA` (slides default) | Midnight | Payday Blue (≥ 24 px only) | Payday Blue or Midnight | Thick ribbon, Jade-300 `#77C1BB` |
| **Midnight** `#00034F` | White | Lime | Lime, Jade or White | Thick ribbon, Payday Blue |
| **Payday Blue** `#3E58F1` | White | Lime | Lime or White | Thick ribbon, Payday Blue 400 `#6076EE` |
| Black `#1B1C1D` | White | Lime | Lime | Thin line, Lime |

- White text on Jade and Lime text on white are never allowed (contrast 1.5:1 and 1.3:1).
- Put the K-Wave **behind** the phones and keep it away from the headline when the wave is a brand color
  (Payday Blue on Midnight is loud). It should enter and leave off the canvas edges, unbroken.
- Shadows only from the DS: `shadow-xl` under phones, `shadow-lg` under floating cards. No coloured glows,
  no heavy drop shadows: the soft, flat look is the brand.

## Sizes

| Output | Canvas | Margin | Headline | Phone |
|---|---|---|---|---|
| Slide | 1920 × 1080 | 56 | 60/68 Medium (title) · 24/32 body | scale ≈ 0.9, right half |
| Social square | 1080 × 1080 | 64 | ≥ 72 Medium | scale ≈ 0.95, fits |
| Social portrait | 1080 × 1350 | 64 | 80/88 Medium | scale 1.2–1.35, may bleed |
| Story / Reel cover | 1080 × 1920 | 80 | 96 Medium | scale ≈ 1.8, bleeds bottom |
| Landing hero | 1440 × 900 (CSS layout, not a PNG) | 32 grid | display-xl/2xl | scale 0.8–1 |
| Store | see `store-screenshots.md` | | | |

Logo: primary logo top-left (or the symbol in the slide header row), ≥ 80 px wide, with clear space.

## Templates

| File | What |
|---|---|
| `mockup-composer.html` | Browser tool: drop real screens → frame, layout, size, background, headline, logo, K-Wave → PNG (canvas, 1×/2×) |
| `slide-product-screens.html` | 1920 × 1080 archetype 7, duo of real screens + a floating crop on Jade |
| `social-post.html` | 1080 × 1350, tilted phone on Payday Blue + K-Wave + a floating crop |
| `app-store-screenshot.html` | 1290 × 2796 series (`#1`…`#3`) |
| `mockup.css` | Shared phone / floating-crop / background classes |
| `../screens/real-screen.js` | Fills `.screen` / `.float-crop` with real screens; `data-money` changes the fee |

Previews of each are in `assets/previews/`.

---
name: ekko-app-mockup
description: Present Ekko app screens inside phone frames for marketing, slides, social, landing pages, case studies and App Store / Google Play screenshots. Covers placing and cropping real screenshots (never stretched, status bar kept, real names, phone numbers, bank accounts and amounts replaced with Vietnamese dummy data), building a screen in HTML from Ekko tokens when there is no screenshot, composition recipes (single, duo, trio, tilted, floating cards, K-Wave backgrounds, headline + logo by brand rules), store sizes and caption series, and PNG export (browser composer or headless-Chrome script). Ships a generic phone frame (SVG), a drag-and-drop composer and slide/social/store templates. Use it whenever someone asks for a "mockup", "khung điện thoại", "ảnh màn hình app", "screenshot app", "ảnh App Store", "ảnh Google Play", "đặt màn hình vào điện thoại", device frames or product shots for Ekko. Always use together with ekko-design-system for tokens, logo and K-Wave.
---

# Ekko App Mockup

Ekko's app screens are the product's best ad: they show a worker getting paid today. This skill puts those
screens into a clean, generic phone frame and composes them for decks, social, the web and the stores.
**Read `ekko-design-system` first** (at least its `SKILL.md` and `references/brand-and-slides.md`): every color,
font, radius, shadow, logo and K-Wave here comes from it. This skill adds the frame, the layouts and the
store rules. It never adds new colors.

## Step 1: Work out what you're making

| You are making… | Read | Start from (`assets/templates/`) |
|---|---|---|
| A quick PNG of 1–3 screenshots in a phone (Slack, Figma, a doc) | `references/compositions.md` | `mockup-composer.html` (drop, pick, export) |
| A product slide for a deck | `compositions.md`, DS `brand-and-slides.md` (archetype 7) | `slide-product-screens.html` |
| A social post / story / landing hero | `compositions.md` | `social-post.html` |
| App Store / Google Play screenshots, feature graphic | `references/store-screenshots.md` | `app-store-screenshot.html`, composer for 1024×500 |
| A screen to put in the frame, with no screenshot | `references/screen-content.md` | `screen-starter.html` |
| Anything with a screenshot from a real account | `screen-content.md` › Privacy | |

## Step 2: Follow the non-negotiables

1. **Use the generic Ekko frame only** (`assets/frames/`). It's drawn from scratch with no maker logo,
   so it is safe for public, paid and store use, and it doesn't date the artwork. Don't paste Apple or
   Samsung marketing device images or mockup-site frames: their licences rarely allow it and they
   go out of date every product cycle.
2. **Never stretch a screen.** Scale uniformly to cover the 402 × 874 screen and crop. Tall captures keep
   the top (status bar + header) unless the story is lower down. Distortion is what makes mockups look fake.
3. **Real data never leaves the building.** Before you export, replace names, phone numbers, bank
   accounts, employee IDs, company names and real amounts with realistic Vietnamese dummy data
   (`Minh Anh`, `VCB •••• 6868`, `4.400.000đ`). Edit the data, don't blur it. See `screen-content.md`.
4. **Keep the status bar** (clean 9:41, full battery). A screen without one reads as a wireframe.
5. **Background decides the colors** (headline, italic accent, logo, K-Wave), per the brand rules:
   Jade → Midnight text, Payday Blue accent · Midnight / Payday Blue → White text, Lime accent, Lime logo ·
   White / `bg-secondary` → Base/Black text, Payday Blue accent and logo. No White on Jade, no Lime on white.
6. **One K-Wave per layout**, behind the phones, entering and leaving off the edges. **One hero phone**
   per layout; the others support it. **One floating card** at most.
7. **Shadows come from the DS:** `shadow-xl` under phones, `shadow-lg` under floating cards. No glows, no
   heavy drop shadows. Tilt is subtle: every angle ≤ 15°, or Vietnamese diacritics become unreadable.
8. **Fonts must load before export:** Bricolage Grotesque (Google Fonts) and Newsreader 60pt italic for the
   one emphasised phrase. Check the PNG: a system-font fallback means the render ran offline or too early.
9. **Store specs change.** The sizes in `store-screenshots.md` are as of Dec 2026. Recheck them in App Store
   Connect / Play Console before each upload.

## Step 3: Pick the route

**A. Composer (no code).** Open `assets/templates/mockup-composer.html` in Chrome (double-click works;
it's offline-capable except Google Fonts). Drop or paste up to 3 screenshots (screenshot 1 = front phone),
then choose layout (Một/Hai/Ba máy), size (phone only, slide, 1080², 1080×1350, story/Play 1080×1920,
App Store 1290×2796, Play feature 1024×500), background, frame finish, camera, headline (`*chữ*` = italic),
logo, K-Wave, toast, and 1×/2×. **Tải PNG** downloads, **Copy PNG** puts it on the clipboard. Tall screenshots
get a Đầu/Giữa/Cuối crop control.

**B. HTML template + render script (precise, repeatable).** Copy a template, swap screens and copy, then:

```bash
python3 scripts/render.py assets/templates/slide-product-screens.html --scale 2      # 3840×2160 PNG
python3 scripts/render.py assets/templates/app-store-screenshot.html --fragment 2   # slide #2 of the series
python3 scripts/render.py page.html --size 1080x1920 -o post.jpg                     # any size, PNG/JPG/WebP
```

`render.py` needs only Python 3 and Chrome (found automatically on macOS, Linux, Windows, or set `CHROME=`).
It reads the size from `<meta name="ekko:size" content="WxH">`. `--transparent` keeps a transparent background.

**The phone in HTML** (`mockup.css`):

```html
<div class="device" style="--s:.9; left:960px; top:150px">          <!-- 444×910 × --s -->
  <div class="phone"><div class="body" style="--ry:-12deg; --rx:6deg">   <!-- tilt optional -->
    <div class="screen"><img src="home@3x.png" alt=""></div>           <!-- or an <iframe> of screen-starter.html#home -->
    <img class="frame" src="../frames/phone-midnight.svg" alt="">
  </div></div>
</div>
```

**C. Figma / Slides / Keynote.** Place `assets/frames/phone-<finish>.svg` on top of the screenshot. Put the
screenshot at x 21, y 18 (frame units), 402 × 874, corner radius 56, then scale the group. Use the DS
`shadow-xl` effect on the group.

**Frame geometry** (SVG units = app pt): canvas **444 × 910** · screen hole **x 21, y 18, 402 × 874, r 56** ·
clip for screenshots x 19, y 16, 406 × 878, r 58 · body r 74. Finishes: `midnight`, `black`, `silver`,
`payday-blue`; cameras: punch-hole (default) or `-pill`. Regenerate with `python3 scripts/build_frames.py`.

**Shipping a template:** templates link the sibling skill's files
(`../../../ekko-design-system/assets/tokens/ekko-tokens.css`, logos, K-Wave). When you hand files to someone,
copy `ekko-tokens.css` **and** `fonts/` (side by side, as `tokens/` + `fonts/`), the logo SVGs, `../frames/`,
`mockup.css` and `screen-starter.html` next to the page and fix the paths. Each template says so in a comment.

## Step 4: Check before you deliver

- [ ] Frame is the generic Ekko frame; one finish for the whole layout/series
- [ ] Screens are cover-fitted, not stretched; status bar present; corners clipped cleanly by the frame
- [ ] No real personal data: names, phones, bank accounts, IDs, company names, real amounts all dummy
- [ ] Background, headline, accent, logo and K-Wave colors follow the table (`compositions.md`)
- [ ] One hero phone, one K-Wave, at most one floating card; tilt ≤ 15°
- [ ] Headline in Bricolage with one Newsreader 60pt italic phrase; Vietnamese diacritics not clipped
- [ ] Official logo SVG, official color, clear space kept, ≥ 80 px wide
- [ ] Exact output size (and 2× for slides/social when asked); store PNGs opaque (no alpha)
- [ ] Store sets: 5–8 consistent slides, first 3 tell the story, captions checked with product; specs rechecked
- [ ] Looked at the final PNG at 100%

## File map

```
SKILL.md                          ← you are here
references/
  compositions.md                 frame geometry, finishes, layout recipes, background/logo/K-Wave table, sizes
  store-screenshots.md            App Store + Google Play sizes (Dec 2026), series & caption rules, v1 → v2 note
  screen-content.md               screenshot placement/cropping, privacy & dummy data, HTML-built screens
assets/
  frames/phone-<finish>[-pill].svg  generic phone frames (midnight, black, silver, payday-blue)
  frames/frames.js                same frames + geometry for the composer (inline, so canvas export works offline)
  templates/mockup-composer.html  drag-and-drop composer → PNG (canvas)
  templates/slide-product-screens.html  1920×1080 product slide (archetype 7)
  templates/social-post.html      1080×1350 social post, tilted phone
  templates/app-store-screenshot.html   1290×2796 store series (#1–#3), renders other store sizes with --size
  templates/screen-starter.html   402×874 sample screens (#home, #withdraw, #success) from DS tokens
  templates/mockup.css            shared phone / floating card / background classes
  previews/*.jpg                  what the templates and frames look like
scripts/
  render.py                       HTML → PNG/JPG at exact size and 2× via headless Chrome (stdlib only)
  build_frames.py                 regenerates the frame SVGs and frames.js
```

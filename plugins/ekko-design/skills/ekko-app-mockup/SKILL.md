---
name: ekko-app-mockup
description: Present Ekko product screens in device frames for slides, social, landing pages and App Store / Google Play screenshots. Ships 191 real app screens (Ekko UI Version 2.0) with an index, plus the HR portal for client companies (3 real web screens in a MacBook frame). Mockups may only show these real screens (never invented or edited UI; only the salary-advance fee and net amount may change). Covers placing screens (never stretched, the iOS status bar on every phone), composition recipes (single, duo, trio, tilted, a floating crop, K-Wave backgrounds, headline + logo by brand rules), store sizes and caption series, and PNG export. Ships 4 Ekko phone frames, a photoreal 3D phone pair for covers and hero pictures (two layouts, a script that warps real screens into them, ready PNGs), a laptop frame, a composer and slide/social/store templates. Use it for any "mockup", "khung điện thoại", "ảnh màn hình app", "ảnh App Store", "HR portal", "laptop", "dashboard" or product shot for Ekko. Use with ekko-design-system for tokens, logo and K-Wave.
---

# Ekko App Mockup

Ekko's app screens are the product's best ad: they show a worker getting paid today. This skill puts those
screens into the Ekko phone frames and composes them for decks, social, the web and the stores.
The screens themselves are **the real app**: 191 screens from the Figma file *🌊 Ekko - User Interface*, page *UI Version 2.0*
(402×874 pt, exported 2026-12-22). The bill-payment flow (THANH TOÁN) still comes from the earlier export (390×844 pt). They are in
`assets/screens/`, listed in `references/real-screens.md`.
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
| Choosing which app screens to show | `references/real-screens.md` (index), `screen-content.md` | `assets/screens/<file>.webp` |
| A different salary-advance fee on a screen | `screen-content.md` › Changing the fee | `ung-luong/…` + `data-money` in `real-screen.js` |
| A screenshot the user gives you | `screen-content.md` | `.screen > img` |
| The **HR portal** (the web app client companies' HR uses): dashboard, reports, company setup, on a laptop | `references/desktop-hr-portal.md` | `assets/desktop/mockups/…png` (ready) or `.laptop` in `mockup.css` |
| A **deck cover** or a big hero picture: two phones in photoreal 3D | `references/phones-3d.md` | `assets/mockups-3d/…png` (ready) or `scripts/compose_3d.py` |

## Step 2: Follow the non-negotiables

0. **Real UI only.** Every app screen in a mockup comes from `assets/screens/` (the real screens from
   *UI Version 2.0* Figma page) or from a screenshot the user gave you. Never draw, build, rebuild or "improve" app UI
   in HTML, canvas, Figma or an image model, and never add UI that the real screens don't have: no extra cards,
   toasts, badges, buttons, banners or text inside the screen. A floating callout is a **crop of a real screen**
   (`.float-crop`), not a new card. If no real screen shows what the brief asks for, say so and offer the closest
   real screen; don't invent one.
   **The one allowed edit:** the salary-advance fee (phí giao dịch) and the net amount that follows from it
   (tổng thực nhận) are flexible, via `data-money` (see `screen-content.md` › Changing the fee). Nothing else: the
   UI stays exactly as exported. The **ỨNG LƯƠNG** screens (`ung-luong/…`) show a 20.000đ fee and no promotion
   badge, so any fee reads correctly; for a waived fee set `{"fee":"0đ","net":"1.000.000đ"}`.
   Don't show a screen flagged `số-lệch` with its original amounts: they don't add up in the design file.
   **Never use a screen that shows "Khoản phải trả"** (removed from the skill; see "Không dùng" in `real-screens.md`).
1. **Use the Ekko phone frames only** (`assets/frames/phone-<finish>.png|.webp`): the 4 frames Ekko chose, in
   `black`, `burgundy`, `blue` and `silver`, with a Dynamic Island. Don't swap in other device images or
   mockup-site frames, and don't recolour, redraw or crop the frames.
   **The one other device picture:** the photoreal **3D phone pair** (`assets/frames/3d/`, `phones-3d.md`), for
   deck covers and big hero pictures (a slide's product moment, a landing or social hero). One pair per layout,
   as the hero, with real screens put in by `scripts/compose_3d.py`. Not for store screenshots or multi-step flows.
1b. **Phones for the employee app, the laptop for the HR portal.** Anything about what HR or the client
   company does (dashboard, reports, employee lists, company and advance-plan setup, integrations, roll-out for HR)
   shows the real HR portal screens in the MacBook frame (`assets/desktop/`, `desktop-hr-portal.md`). Never put
   the HR portal in a phone, never put app screens in the laptop, and never draw a dashboard.
2. **Never stretch a screen.** Scale uniformly to cover the 402 × 874 screen and crop. Tall captures keep
   the top (status bar + header) unless the story is lower down. Distortion is what makes mockups look fake.
3. **Pick clean screens.** The real screens already use dummy data (Nguyễn Văn Anh, 0987654321). Skip screens
   flagged `lorem` (placeholder text) and, for public work, `company:…` (a real client's name) unless the user
   says otherwise. Screenshots from real accounts must not be used publicly: ask for a design export instead.
4. **Every phone has the status bar on top**, the one from the Ekko UI Figma file: *Status Bar/Pro* (node
   `1545:3271`, 402 × 59 pt: 9:41, Dynamic Island, signal, Wi-Fi, battery), stored as
   `assets/frames/status-bar-pro.svg` (black glyphs) and `status-bar-pro-dark.svg` (white glyphs, for dark screens).
   It stays pinned at the top even when a tall screen shows its middle or bottom. `real-screen.js` and the composer
   add it for you: the screen's own, older status bar (62 pt on the 402-pt frames, 47 on the 390-pt ones) is hidden under it, on the app's
   own top colour. Never ship a phone without it, and never draw or swap in another status bar. A screen without
   one reads as a wireframe.
5. **Background decides the colors** (headline, italic accent, logo, K-Wave), per the brand rules:
   Jade → Midnight text, Payday Blue accent · Midnight / Payday Blue → White text, Lime accent, Lime logo ·
   White / `bg-secondary` → Base/Black text, Payday Blue accent and logo. No White on Jade, no Lime on white.
6. **One K-Wave per layout**, behind the phones, entering and leaving off the edges. **One hero phone**
   per layout; the others support it. **One floating crop** of a real screen at most.
7. **Shadows come from the DS:** `shadow-xl` under phones, `shadow-lg` under a floating crop. No glows, no
   heavy drop shadows. Tilt is subtle: every angle ≤ 15°, or Vietnamese diacritics become unreadable.
8. **Fonts must load before export:** Bricolage Grotesque (Google Fonts) and Newsreader 60pt italic for the
   one emphasised phrase. Check the PNG: a system-font fallback means the render ran offline or too early.
9. **Store specs change.** The sizes in `store-screenshots.md` are as of Dec 2026. Recheck them in App Store
   Connect / Play Console before each upload.

## Step 3: Pick the route

**A. Composer (no code).** Open `assets/templates/mockup-composer.html` in Chrome (double-click works;
it's offline-capable except Google Fonts). Drop or paste up to 3 screenshots (screenshot 1 = front phone),
then choose layout (Một/Hai/Ba máy), size (phone only, slide, 1080², 1080×1350, story/Play 1080×1920,
App Store 1290×2796, Play feature 1024×500), background, frame finish (Đen, Đỏ mận, Xanh, Bạc), headline (`*chữ*` = italic),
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
<div class="device" style="--s:.9; left:960px; top:150px">          <!-- 448×914 × --s -->
  <div class="phone"><div class="body" style="--ry:-12deg; --rx:6deg">   <!-- tilt optional -->
    <div class="screen" data-real="home/home-49--21692-90086"></div>     <!-- a real screen, see references/real-screens.md -->
    <img class="frame" src="../frames/phone-black.webp" alt="">     <!-- black | burgundy | blue | silver -->
  </div></div>
</div>
```

Load `../screens/screens.js` and `../screens/real-screen.js` on the page; they fill every `.screen[data-real]` and
`.float-crop[data-real]` (and apply `data-money`), and put the status bar on every screen. A screenshot from the
user goes in as `<div class="screen" data-shot="shot.png"></div>`, which gets the same status bar.
(`data-statusbar="dark|light"` forces the glyph colour.)

**C. The 3D phone pair (covers, hero pictures).** Use a ready PNG from `assets/mockups-3d/`, or make one:

```bash
python3 scripts/compose_3d.py fan --left home/home-49--21692-90086 --right ung-luong/ung-luong--20960-52697 -o cover.png
```

`fan` puts the right phone in front, `lean` the left one; choose screens whose hidden part doesn't matter
(`references/phones-3d.md`). Place the PNG as one picture. Needs `numpy` and `opencv-python`.

**D. Figma / Slides / Keynote / Canva.** Place `assets/frames/phone-<finish>.png` (980 × 2000 px) on top of a real
screen (`assets/screens/…webp`). With the frame at 448 × 914, the screen box is x 22, y 19, 404 × 876, corner
radius 52. Bottom to top:
1. the screen, 404 units wide, moved down so its own status bar sits under the new one (402-pt screens: y 16;
   390-pt screens: y 29.6), clipped to the screen box;
2. a rectangle x 22, y 19, 404 × 59.3 in the screen's top colour;
3. the status bar `assets/frames/status-bar-pro.svg` (or `-dark.svg` on a dark screen) at x 22, y 19, 404 × 59.3.
   In Figma you can use the *Status Bar/Pro* instance from the Ekko UI library instead;
4. the frame. Then scale the group, and use the DS `shadow-xl` effect on it.

**Frame geometry** (frame units = app pt): canvas **448 × 914** (image 980 × 2000 px) · screen box **x 22, y 19,
404 × 876, r 52** (the transparent hole is x 22.9, y 20.1, 402.3 × 874.1 with squircle corners; the box bleeds
1 unit under the bezel and r 52 covers the corners) · body x 9, y 6, 430 × 901, r 82 (for the shadow).
Finishes: `black`, `burgundy`, `blue`, `silver`. After replacing a frame image, run `python3 scripts/build_frames.py`.

**Shipping a template:** templates link the sibling skill's files
(`../../../ekko-design-system/assets/tokens/ekko-tokens.css`, logos, K-Wave). When you hand files to someone,
copy `ekko-tokens.css` **and** `fonts/` (side by side, as `tokens/` + `fonts/`), the logo SVGs, `../frames/`,
`mockup.css` and the `../screens/` folder (the WebP files you use, `screens.js`, `real-screen.js`) next to the page
and fix the paths. Each template says so in a comment.

## Step 4: Check before you deliver

- [ ] Frame is an Ekko frame from `assets/frames/` (or the 3D pair, as the one hero of a cover or hero picture); one finish for the whole layout/series
- [ ] Screens are cover-fitted, not stretched; corners clipped cleanly by the frame
- [ ] HR portal content is shown on the laptop with a real portal screen; app content on phones
- [ ] Every phone shows the Status Bar/Pro (9:41, Dynamic Island) on top, with no second bar peeking out under it
- [ ] Every screen is a real one from `assets/screens/` (or the user's screenshot); no drawn or added UI
- [ ] Only the fee and the amounts that follow from it changed (`data-money`); the numbers add up
- [ ] No `lorem` screens; no `company:…` screens in public work without the user's OK
- [ ] Background, headline, accent, logo and K-Wave colors follow the table (`compositions.md`)
- [ ] One hero phone, one K-Wave, at most one floating crop; tilt ≤ 15°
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
  real-screens.md                 GENERATED index of the 191 real screens (flow, what it shows, flags, money)
  screen-content.md               real-UI rule, choosing/cropping screens, changing the fee
  desktop-hr-portal.md            HR portal screens on a laptop: when to use, the 3 screens, geometry, flags
  phones-3d.md                    3D phone pair for covers and heroes: the 2 layouts, what gets hidden, ready PNGs, script
assets/
  screens/<flow>/<name>--<id>.webp  191 real app screens, 3x lossless WebP (Figma page UI Version 2.0)
  screens/catalog.json            source list: Figma node id, flow, title, flags, money fields
  screens/screens.js              GENERATED data for real-screen.js
  screens/real-screen.js          fills .screen / .float-crop with real screens; data-money changes the fee
  screens/composer-defaults.js    GENERATED 2 real screens (data URIs) shown in the composer
  frames/phone-<finish>.png|.webp  Ekko phone frames, 980×2000 px, transparent screen (black, burgundy, blue, silver)
  frames/frames.js                same frames (WebP data URIs) + geometry + status bar for the composer, so canvas export works offline
  frames/laptop-macbook-silver.png  MacBook frame (Ekko UI "Dashboard_New Identity" Figma), 1568×951, transparent screen
  desktop/hr-portal/*.png         3 real HR portal screens (dashboard, báo cáo theo nhân viên, thông tin công ty) + browser-bar.png
  desktop/mockups/laptop-hr-portal-*.png  the same 3 screens ready-made in the laptop (1568×951, transparent)
  frames/status-bar-pro[-dark].svg  iOS status bar from the Ekko UI Figma (Status Bar/Pro, 402×59): on top of every phone
  frames/3d/phones-fan.webp, phones-lean.webp  photoreal 3D phone pairs (transparent, blank screens) + phones-3d.json (screen corners)
  mockups-3d/phones-*.png         6 ready 3D pairs with real screens (list in references/phones-3d.md)
  templates/mockup-composer.html  drag-and-drop composer → PNG (canvas)
  templates/slide-product-screens.html  1920×1080 product slide (archetype 7)
  templates/social-post.html      1080×1350 social post, tilted phone
  templates/app-store-screenshot.html   1290×2796 store series (#1–#3), renders other store sizes with --size
  templates/mockup.css            shared phone / laptop / floating crop / background classes
  previews/*.jpg                  what the templates and frames look like
scripts/
  render.py                       HTML → PNG/JPG at exact size and 2× via headless Chrome (stdlib only)
  build_frames.py                 checks the frame images and rebuilds frames.js
  compose_3d.py                   puts 2 real screens (or screenshots) into a 3D phone pair → transparent PNG; --measure after replacing a picture
  import_screens.py               imports a new Figma export of the app screens (WebP, measure money fields, index)
```

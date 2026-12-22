# Changelog

## 1.19.0 (2026-12-22)

- **New app flow: Ekko Later** (`ekko-app-mockup`, `ekko-later/…`, 21 screens from the Figma section *Ekko later*, page
  *UI Version 2.0*): choose when to get the money (Ekko hoả tốc in 1 minute or Ekko tiêu chuẩn in 3 days), confirm, follow
  the pending advance on Home and in the history, cancel it to get the money fast. The skill now has 191 real screens.
- `references/screen-content.md` says which screens tell the Ekko Later story. The fee can be changed on 9 of them.
- New flag `nút-lệch` for a screen whose button doesn't fit its state (one: the Ekko Later success detail).

## 1.18.3 (2026-12-22)

- **Seven app screens removed** from `ekko-app-mockup` (flow *Mascot Support*: six phone-number steps with the terms box and
  the "Ekko chưa tìm thấy bạn" form). The skill now has 170 real screens.
- Three Figma sections are listed under "Không dùng" in `references/real-screens.md`: *Mascot Support* and the two sections
  with one company's own register form. `import_screens.py` skips every frame in them, so a new export won't bring them back.
  For the register flow use `register/…`.

## 1.18.2 (2026-12-22)

- Deck 01, slide 19: the closing line is 24 px, so it fits on two lines instead of touching the bottom edge. Preview and
  overview rebuilt.

## 1.18.1 (2026-12-22)

- **Example decks: the last old app screens are replaced** (Deck 01 and Deck 02, previews and overviews included).
  Slide 19 shows the current Ekko Lover app: the *Giáo dục tài chính* home and the lesson path, captured from the app
  with sample data and the Status Bar/Pro. Slide 11, phone 02, shows *Register - 136* (phone number only), which fits
  the phone without being cut; its caption is now "Enter phone number".

## 1.18.0 (2026-12-22)

- **App screens replaced with UI Version 2.0.** `ekko-app-mockup` now ships 177 screens from the Figma page *UI Version 2.0*
  (402×874 pt, was 390×844). Files are named after the new Figma node ids, so old `data-real` names no longer work: look
  the screen up in `references/real-screens.md`. THANH TOÁN (23 screens) keeps the earlier export.
- **Salary advance:** the default flow (`ung-luong/…`) shows a 20.000đ fee and net 980.000đ, with no promotion badge. It
  replaces both the old `ung-luong-co-phi/…` and the 100% promotion screens. New flow `ung-luong-tra-phi-truoc/…` (fee paid
  first by QR) replaces the four low-res screenshots. New flag `số-lệch` for a screen whose amounts don't add up (one: the confirm step of that flow).
- Removed, no version in UI 2.0: four screens (two register steps, one employee profile, one news article). "Khoản phải trả" screens stay out.
- `real-screen.js`, the composer and `import_screens.py` know the 62 pt status bar of 402-pt screens; the import keeps
  screens that have no new export.
- Rebuilt with the new screens: five 3D pairs, the slide, social and store templates, the composer's defaults, the
  `ekko-social-post` previews, and slides 1, 11, 12, 13 and 22 of Deck 01 and Deck 02 with their previews.

## 1.17.0 (2026-12-14)

- **Social posts use the 3D phone pair.** The four `ekko-social-post` templates with phones now show one 3D pair as the
  hero instead of flat phones: app launch (R1, home + thanh toán, under the download band), bento (R2, yêu cầu +
  xác nhận, cropped by the hero tile), statement + object (R3, tiền điện + thanh toán thành công, on the Jade
  pedestal) and editorial hero (R4, phiếu lương list + detail, cropped by the edges). They no longer load
  `mockup.css` or the screen scripts. Previews, `reference-layouts.md` and the skill's rules and file map updated.
- `ekko-app-mockup`: three new ready pairs in `assets/mockups-3d/` (home + thanh toán, tiền điện + thành công,
  phiếu lương) and a "Social posts" rule in `references/phones-3d.md`.

## 1.16.0 (2026-12-14)

- **3D phone pair for covers and hero pictures.** `ekko-app-mockup` adds two photoreal pictures of a pair of phones
  (`assets/frames/3d/phones-fan.webp`, `phones-lean.webp`, transparent) chosen by the design team, and
  `scripts/compose_3d.py`, which puts two real screens (or a user's screenshot) into them: each screen is rendered
  flat through `real-screen.js` (Status Bar/Pro, `data-money`), its drawn island painted out, then warped into the
  phone's screen with a perspective transform, kept under the phone in front and the phone's own island, and lit with
  the photo's screen shading. Screen corners are measured from the bezel into `phones-3d.json` (`--measure`).
  Three ready PNGs in `assets/mockups-3d/`: home + ứng lương thành công (cover), đặt đồ ăn + thông báo,
  yêu cầu + xác nhận. New `references/phones-3d.md`: which phone is the hero, what gets hidden, how to use it.
  Rule 1 now allows this pair (one per layout, as the hero; not for store screenshots or step-by-step flows).
- **Example decks:** the cover of Deck 01 and Deck 02 and slide 22 (built-in HR tools) use the 3D pair. The old
  `cover-mockup.png` and slide 22's two flat screens are removed. Previews, overviews and `deck-choices.jpg` updated.
- `ekko-slide`: the cover shows the 3D pair by default; the pair may be the hero of 1–2 more slides. Router updated.

## 1.15.0 (2026-12-08)

- **Two deck styles, chosen first.** The Financial Health example deck is now **Deck 01** (Ekko editorial:
  brand-colour slides, K-Wave, inset cards). New **Deck 02** (`ekko-slide/assets/examples/financial-health-deck-02/`)
  has the same 27 slides, copy, photos, logos, app screens, HR portal laptop and mascots in an **editorial grid**:
  a 6-column grid with 90 px margins, a header band, 3 px rules splitting the slide into cells, photos edge to edge,
  one huge display word per slide, numbered points and section openers on Payday Blue. Its pictures are linked from
  Deck 01, not copied. Published as an editable Claude Slides deck too.
- New `ekko-slide/assets/templates/editorial-grid.css` (`.slide.eg`, rules, cells, type, `.pt`, `.tagbar`) and
  `references/editorial-grid.md` (grid, master, type, colour, the 14 layouts E01–E14 with geometry and when to use
  them, rhythm, limits). The layouts were measured from a 14-frame editorial slide template and rebuilt in Ekko's
  fonts and colours; the template itself is not included. Headings the template rotates 90° are set as stacked words,
  because rotated text doesn't stay editable in Claude Slides or Canva.
- **`ekko-slide` Step 0:** for every deck or slide request, show `assets/examples/deck-choices.jpg` (both styles,
  4 slides each) and ask Deck 01 or Deck 02 before anything else, unless the user already named a style or is
  editing an existing deck. The `ekko-design` router says the same. Steps 2–4 and the file map cover both styles.

## 1.14.0 (2026-12-08)

- **HR portal on a laptop.** `ekko-app-mockup` now holds the HR portal (the web system for Ekko's client companies):
  3 real desktop screens exported from Figma (Dashboard, Báo cáo theo nhân viên, Thông tin công ty) in
  `assets/desktop/hr-portal/` with the macOS/Safari bar, a silver MacBook frame (`assets/frames/laptop-macbook-silver.png`,
  transparent screen) and 3 ready composites in `assets/desktop/mockups/`. `mockup.css` adds `.laptop` (frame + bar +
  page). New `references/desktop-hr-portal.md`: when to use it, geometry, HTML, rules (phones for the worker app,
  the laptop for the HR portal; never rebuild the portal UI; tilt ≤ 8°; neutral card). The screens show the sample
  client name ECOTEK (flag `company:ECOTEK`). Router and `ekko-slide` point to it.
- **Example deck slide 14** shows the HR portal dashboard on the laptop, bleeding off a grey card, instead of the old
  dashboard screenshot (removed).
- **Section dividers (slides 9, 18, 21):** the title no longer has a circled arrow beside it (also in the L06
  template and spec), and the background K-Wave is no longer cut in Claude Slides.
- **Claude Slides / PPTX export:** an SVG that draws past its own box (a K-Wave curling above its `top`) is captured
  to what it actually draws, clipped only by the slide edge, so the picture no longer has a straight cut.
- Previews, overview, README and the published Claude Slides example updated.

## 1.13.1 (2026-12-08)

- **Example deck uses only real app screens.** Slides 11, 12, 13 and 22 of the Financial Health deck showed old
  screenshots that are not in `ekko-app-mockup`'s library (one with a client logo). They now show real screens from
  `ekko-app-mockup/assets/screens/` (start, phone & company, OTP, password, home; the five *Ứng lương* steps; limit
  details; a notice and the home with meal ordering), rendered with `real-screen.js`, so they carry the Figma
  *Status Bar/Pro*. Slide 11's captions follow the real flow. Previews, overview, README and the published Claude
  Slides example updated.
- `ekko-slide`: new rule and check: phones on slides show only screens from `ekko-app-mockup`'s `real-screens.md`
  (or the user's screenshot), with the Pro status bar.
- Still open: slide 19's two *Học tập* (learning) screens aren't in the library yet.

## 1.13.0 (2026-12-07)

- **Colour restraint.** New rule across the skills: count the brand colours on a slide, post or screen (Payday Blue,
  Midnight, Jade, Lime; the background counts). Two is the norm, three the limit, and the third only a small mark.
  Cards and media panels are neutral (`grey-100` on White) or one tint of the accent; no row of blocks in different
  brand colours; charts in tints of one hue. In `ekko-slide` SKILL.md (Step 4 rules, Step 5 check),
  `slide-layouts.md` (L17 bento, L24 stair-blocks, checklist), `color-usage.md` (restraint, one-hue brand charts) and
  the `ekko-design` router.
- `slide-layouts.css`: one-hue stair blocks `.blk.t1`, `.t2`, `.t3` (Payday Blue 100/200/300) next to `.blk.blue`,
  a neutral `.card.grey` and `.mascot`. The live template's stair and bento slides use them.
- **Mascot library.** 54 blue bear-octopus stickers from the Ekko UI Figma file (page Draft, `STK 1–54`) as 512 px
  transparent PNGs in `ekko-design-system/assets/mascot/` with a contact sheet, and `references/mascot.md`: the mood
  and use of each sticker, how often (2–4 per deck, one per slide or image), where it fits (education, worked
  examples, empathy, milestones, closers) and where it never goes (cover, client logos, security/legal/pricing terms,
  over photos, phones or charts, on Payday Blue), size, clear space, no recolouring. Stickers 53–54 are internal only.
- **Example deck reworked** (Financial Health Package): stairs in one hue, neutral phone and report cards (8, 13, 19,
  22), bento with one blue tile, outlined "mixed model" bar, donuts in Payday Blue tints, and three mascots
  (13 budgeting, 19 reading, 27 closer). Previews and overview re-rendered; README slide map updated. The published
  Claude Slides example was updated slide by slide, keeping edits made in the editor.

## 1.12.0 (2026-12-07)

- **Status bar on every phone mockup.** The top of every phone now shows the iOS status bar from the Ekko UI Figma
  file, *Status Bar/Pro* (node 1545:3271, 402 × 59 pt: 9:41, Dynamic Island, signal, Wi-Fi, battery), new in
  `ekko-app-mockup/assets/frames/status-bar-pro.svg` and `status-bar-pro-dark.svg` (white glyphs for dark screens).
- `real-screen.js` and the composer put it on every screen: the screen's own, older status bar (47 pt on the 390-pt
  frames) is hidden under it on the app's own top colour, the rest is cover-fitted below it (never stretched), and it
  stays pinned at the top when a tall screen shows its middle or bottom. New `data-shot="…png"` gives a user's
  screenshot the same bar; `data-statusbar="dark|light|off"` overrides.
- `screens.js` / `catalog.json` carry `bar` (own status bar height) and `dark` per screen; `import_screens.py` and
  `build_frames.py` (status bar in `frames.js`) compute them. SKILL.md rule 4, route C (Figma/Slides/Keynote/Canva
  stacking), checklist, `compositions.md`, `screen-content.md` and the template previews updated.

## 1.11.0 (2026-12-07)

- **Claude Slides is the default deck in Claude.** When `ekko-slide` runs in Claude (Claude Code, the desktop app,
  claude.ai, `/ekko-design:ekko-slide`), the deck is delivered as a Claude Slides artifact that people edit directly
  in the Claude slide editor: every text box, shape and picture can be selected, edited, moved or replaced.
- New `scripts/export-pptx/export-claude-slides.mjs`: HTML deck → Claude Slides files (`deck.json`, `deck.css`,
  one `slides/sNN.html` per slide), pictures and the Newsreader 60pt font to upload, then `--link` puts the uploaded
  blob urls in. Everything is pinned straight on the `<section>` (no full-slide wrapper that blocks clicks), panels
  and rules are `<x-shape>`, line breaks are frozen, boxes stay on the slide.
- **One text box for two fonts.** A title, heading or any text block that mixes Bricolage with the Newsreader italic
  (or two sizes) is one text box; the other runs are `<span data-words style="font-family…">`, which the editor
  keeps and lets people edit. The Canva PPTX still splits fonts into separate boxes (Canva's one-font rule).
- New `references/claude-slides.md` (pipeline, upload/link/publish, editor rules, editing a published deck).
  `ekko-slide` SKILL.md, the `ekko-design` router, `canva-export.md`, the exporter README and README.md updated.
- `scripts/export-pptx/extract.mjs`: the page-side reader is shared by both exporters (PPTX output unchanged).

## 1.10.0 (2026-12-07)

- **Photo library.** `ekko-design-system/assets/photos/training-eevn-2026-12/`: 21 photos from Ekko's training session
  for EEVN staff (Ekko team, speakers, audience, sign-up tables, gifts, banners), 2400 px JPEG with metadata removed,
  named by what they show, plus `_contact-sheet.jpg`.
- New `references/photos.md`: every Ekko-owned photo (this set and the Financial Health deck photos), what each
  shows, what it's good for, and flags: `company:EEVN` (client name or EEVN-only data on screen), `claim` (printed
  "hoàn toàn miễn phí / 0đ / 15 giây", never next to the fee flow) and `people`. Crop and text-on-photo rules.
- `ekko-slide`, `ekko-social-post` and `brand-and-slides.md` point to the library.

## 1.9.4 (2026-12-04)

- **Home with a fee waiting, device view.** New `ung-luong-co-phi/home-cho-thanh-toan-phi--844` (390×844 pt): the
  top 844 pt of the full-page screenshot with its own tab bar and + button pinned to the bottom, as the phone shows
  it. Built only from that screenshot's pixels (the chart's axis label that showed through the tab bar's edge in the
  full-page capture is cleaned). New flag `ghép-tab`. Use this one in phone frames; the full page stays for scrolls
  and long crops. 179 screens.

## 1.9.3 (2026-12-04)

- **Home with a fee waiting** added to `ekko-app-mockup` (flow ỨNG LƯƠNG Có phí, now 178 screens):
  `ung-luong-co-phi/home-cho-thanh-toan-phi`, the home screen whose *Giao dịch chưa hoàn thành* list shows one advance
  waiting for its fee (*Chờ thanh toán phí giao dịch* + *Thanh toán*) and one with the fee paid. From a full-page
  screenshot (390×1500 pt, flag `low-res`, upscaled from 520 px): in a phone frame you see the top of the page, and the
  tab bar sits at the end of the image, not pinned to the bottom.

## 1.9.2 (2026-12-04)

- **2 new real screens in `ekko-app-mockup`** (flow ỨNG LƯƠNG Có phí, now 177 screens): *Chờ thanh toán phí giao
  dịch* (QR + 3 steps to pay the fee in a banking app, 390×1003 pt) and *Đã thanh toán phí giao dịch* (390×856 pt,
  amount / fee / net editable with `data-money`). They come from screenshots the team sent, not a 3x Figma export, so
  they carry the new flag `low-res` (upscaled to 1170 px; re-export from Figma for close-ups). The QR one is flagged
  `qr-mẫu`: its code is the design's sample, never a working payment code.

## 1.9.1 (2026-12-04)

- **Canva export: mixed-font lines share one baseline.** When a heading mixes Bricolage and the Newsreader italic,
  the two text boxes are now placed on the line's baseline (box top = baseline − the font's ascent, height = ascent +
  descent) instead of on a shared centre. Bricolage and Newsreader have their centres at different heights above the
  baseline, so the italic word used to float about 0.09 em high (≈ 15 px on a 160 px headline). Checked on the
  Financial Health deck: every same-line pair is within 0.8 px. Canva's Align middle no longer applies to these pairs.

## 1.9.0 (2026-12-04)

- **Reference layouts for social posts.** `ekko-social-post` gets 5 new templates rebuilt from the design team's
  reference board (Figma *[Ekko] - Graphic Design*, section "Referance"): app launch + download band (1080×1350),
  bento feature grid (1080×1080), statement + hero object (1080×1350), editorial product hero
  (1200×627) and holiday mosaic (1080×1080). Previews in `assets/previews/`.
- New `references/reference-layouts.md`: what each reference does well, the Ekko build (grid, sizes, colours), and what
  never to take (their colours, ALL-CAPS Vietnamese, red/gold holiday floods, credit/loan copy, drawn store badges).
  The reference images are other brands' work and stay in Figma, not in this public repo.
- Templates with phones use `ekko-app-mockup` (Ekko frames, real screens only). Hashtag pills gain an outline and an
  icon-only variant; the wordmark may sit top-right in the statement layout.
- **8 more layouts (R8–R15): people, the K-Wave, icons and type.** From four brand case studies the team shared (not
  stored in the repo): photo hero, wave → icon, ribbon window (photo inside a K-Wave mask, story), statement on a
  tone-on-tone ribbon, brand sign-off tile (Jade / Midnight), photo poster + QR, headline with inline brand shapes,
  and a split story. No K-Wave is drawn over photos of people. Photos are Ekko's own; waves are inlined from the
  K-Wave library, so the templates render without JS. `reference-layouts.md` gets a Set 2 section and new never-take rules.

## 1.8.0 (2026-12-03)

- **New phone frames.** `ekko-app-mockup` uses the 4 frames Ekko supplied: `black`, `burgundy`, `blue` and `silver`
  (Dynamic Island, transparent screen; `assets/frames/phone-<finish>.png` and `.webp`, 980 × 2000 px). They replace
  the drawn SVG frames (midnight, black, silver, payday-blue; punch-hole / pill camera).
- New geometry: frame 448 × 914 units, screen box x 22, y 19, 404 × 876, radius 52 (covers the squircle corners of
  the hole). `mockup.css`, `real-screen.js` (fits the screen to its box), the composer (4 finishes, no camera option)
  and the slide, social and App Store templates use it. `build_frames.py` now checks the images and rebuilds `frames.js`.
- Previews re-rendered. `ekko-slide` keeps its own frames for now.

## 1.7.2 (2026-12-03)

- **Canva offer in every agent.** `ekko-slide` Step 5 now leads into Step 6, and Step 6 says the PPTX offer applies in
  Claude, Codex, Gemini, Cursor, Copilot and ChatGPT, whether the skill was loaded through the router or directly.
- The exporter is copied into the working folder before `npm install`, so it works when the installed skill folder
  is read-only (Codex sandbox). Tested from a Codex-style install (`~/.agents/skills`, read-only).
- Chat apps that can't run commands still offer the export and tell the user where to run it; they don't build a
  PPTX another way. The knowledge pack's `INSTRUCTIONS.md` gets the same rule (rule 7).
- `install.sh` no longer copies a local `node_modules`.

## 1.7.1 (2026-12-02)

- **Screens updated from the new Figma export.** `ekko-app-mockup` now has 175 real screens. The ỨNG LƯƠNG flow is split
  like the design file: **Có khuyến mãi** (`ung-luong/`, with the 100% fee promotion) and **Có phí**
  (`ung-luong-co-phi/`, 6 new screens with no promotion badge).
- The fee (phí giao dịch) and net amount (tổng thực nhận) stay the only flexible values. Use the Có phí screens
  when a mockup shows a fee; the UI itself is never edited.
- Fee and net positions re-measured from the Figma file (the request screens' fee row moved up).
- Removed 3 screens that were deleted from the design (`1:103565`, `1:103587`, `2:297846`). "Khoản phải trả"
  screens stay excluded.
- `import_screens.py` handles frames duplicated in Figma (same export suffix) with an `export` field, and lists
  exports missing from the catalog.

## 1.7.0 (2026-12-02)

- **Mockups use the real app only.** `ekko-app-mockup` now ships 172 real screens exported at 3× from the design file
  *Ekko Screens.fig* (`assets/screens/`, lossless WebP) with an index (`references/real-screens.md`: flow, what each
  screen shows, flags for placeholder text and client names).
- New rule: never draw, add or edit app UI. The only allowed change is the salary-advance fee and the net amount
  (`data-money` in `real-screen.js`, which redraws the number in the screen's own font, size and colour).
  Screens that show "Khoản phải trả" are excluded.
- Removed the token-built sample screens (`screen-starter.html`) and the drawn toast / chip cards. Floating callouts
  are now crops of a real screen (`.float-crop`). The composer starts with real screens and no longer draws a card.
- Templates (slide, social, App Store) use real screens. `scripts/import_screens.py` imports a new Figma export.

## 1.6.0 (2026-12-02)

- **Works beyond Claude.** One-line installers for Codex, Gemini CLI, Cursor and GitHub Copilot
  (`scripts/install.sh`, `scripts/install.ps1` for Windows). Run again to update, `--uninstall` to remove.
- **ChatGPT Skills:** `ekko-design-all-in-one.zip` packs all 7 skills into one skill (sub-skills' `SKILL.md` renamed
  `GUIDE.md`, since ChatGPT allows one per upload).
- **Gemini Gems, ChatGPT Projects/GPTs, Claude Projects:** `ekko-design-knowledge.zip` with 6 Markdown knowledge files,
  the CSS tokens and ready-to-paste instructions.
- **GitHub Releases:** pushing a `v*` tag builds every zip and attaches it to a release (`.github/workflows/release.yml`),
  so the README links `releases/latest/download/…` always point at the newest files.
- Router skill (`ekko-design`) explains how each agent loads sub-skills and accepts `$ekko-design` in Codex.
- README: install and usage guides per platform. `AGENTS.md` tells any agent how to install itself; `GEMINI.md` imports it.

## 1.5.3 (2026-12-02)

- **Canva export: centre-aligned pieces at natural height.** Boxes of one mixed-font line keep their own height and
  are placed so their vertical centres line up (1.5.2 stretched them to one height).
- **No more clipped Bricolage text in Canva.**
  - Widths are now measured with the static default cut Canva uses (Bricolage `opsz 12`, ~11% wider than the browser's
    display cut) and without negative tracking, and the font size is scaled to match.
  - Single-line boxes get 15% spare width, because Canva clips or wraps at the box edge.

## 1.5.2 (2026-12-02)

- **Canva export: split text boxes line up.**
  - Pieces of one line (Bricolage + Newsreader italic) now share the same top and height, with the text centred
    vertically. Before, each box took its own font's height and Canva aligned them by the bottom edge, so the italic
    word dropped.
  - Boxes never overlap, so the space before the italic word is kept.
  - Negative letter-spacing, which Canva drops, is folded into the font size, with one factor per font family per
    block, so a line stays even.

## 1.5.1 (2026-12-02)

- **Canva: one font per text box.** Canva can't keep Bricolage and the Newsreader italic in the same text box. The PPTX
  export now splits mixed-font lines into one text box per font per line, each placed exactly where the browser drew
  it. Consecutive single-font lines still merge into one box, and same-family weights/colours stay together.
  Each piece gets its own optical-size compensation. `--mixed-fonts` keeps the old behaviour for PowerPoint/Keynote.
- The rule is written into `ekko-slide` (Step 4 writing rule, Step 6 hand-off), `references/canva-export.md`,
  the `/ekko-design` router and the README.

## 1.5.0 (2026-12-02)

- **Editable PPTX export for Canva** (`ekko-slide/scripts/export-pptx/`, `references/canva-export.md`). It turns a
  finished HTML deck into a 16:9 PPTX:
  - text becomes native text boxes, keeping fonts, sizes, colours, italic Newsreader runs and frozen headline breaks;
  - panels, pills and rules become native shapes;
  - photos, phones, logos, K-Wave and charts become separate pictures (JPEG when opaque, PNG when transparent).
  It also compensates for Bricolage's optical sizes so headlines keep their width in Canva and PowerPoint.
  `ekko-slide` Step 6 and the `/ekko-design` router now **always offer** this export once a deck is done.
- **3 new cover layouts** taken from the Slide layout board: `L25 cover-frame` (STUDIO—N), `L26 cover-panel` (NEST)
  and `L27 cover-band` (Amazing — Residences). They are in `slide-layouts.css`, the live template and
  `slide-layouts.md` (27 layouts now). Covers show the app or a mockup instead of stock photos.

## 1.4.0 (2026-12-02)

- **New router skill `ekko-design`.** Type `/ekko-design <request>` and it picks and loads the right sub-skills
  (slide, social post, app mockup, motion, UX writing, design system), several at once when the task needs it.
  With no request, it shows a short menu. The direct `/ekko-design:ekko-…` commands still work.
- README: the install section now starts with the one-line way ("Cài đặt cho tôi skill
  https://github.com/buidinhcuong/ekko-design"), with exact commands for the AI doing the install. It also adds
  claude.ai **Customize → Plugins → Add marketplace**, and a usage section built around `/ekko-design`.

## 1.3.0 (2026-12-02)

- **New skill `ekko-slide`**: everything for 1920×1080 decks now lives in one place. It has a SKILL.md with the deck
  workflow (brief → outline and rhythm → build → balance check → PDF export) and the layout rules learned on the
  example deck: `.bottom` text halves, inset media cards, tone-on-tone section waves, wide titles, 3-column alignment.
  - Moved from `ekko-design-system`: `references/slide-layouts.md`, `assets/templates/slide-template.html`,
    `slide-layouts.css`, `slide-layouts.html`, and `assets/examples/financial-health-deck/`.
  - The slide master, slide type, backgrounds, archetypes, pitch flow and tool notes moved out of `brand-and-slides.md`
    into `ekko-slide/references/slide-master.md`. `brand-and-slides.md` keeps the brand rules and points to `ekko-slide`.
  - Templates and the example deck link tokens, fonts, logos and K-Wave from `../../../ekko-design-system/assets/`.

## 1.2.1 (2026-12-02)

- **Example deck** in `ekko-design-system`: `assets/examples/financial-health-deck/`, the complete 27-slide
  Financial Health Package sales deck built with the slide layout system. It has its sources (`src/`), a build script
  that inlines the skill's own `slide-layouts.css`, compressed photos / logos / app screens, per-slide previews and an
  overview sheet, plus a README with a slide map (layout, background and technique per slide).

## 1.2.0 (2026-12-01)

Four new skills, all built on `ekko-design-system` (they reference its tokens, fonts and logos instead of copying them).
Sources: the Brand Guideline pages and the "[Ekko UI] - User Interface" Figma file (app screens, App Store page).

- **`ekko-social-post`**: platform sizes and safe zones (Facebook, Instagram, LinkedIn, TikTok, Zalo OA, YouTube),
  layout rules, 10 post recipes, copywriting and hashtags. Templates: square, 3-slide carousel with one K-Wave running
  across all slides, story, LinkedIn, line text. `scripts/render.py` renders HTML to PNG/PDF at exact size with headless Chrome.
- **`ekko-app-mockup`**: Ekko's own generic phone frames (Midnight, Black, Silver, Payday Blue; punch-hole or pill camera),
  sample app screens at the app's real 402×874 size built from tokens, a drag-and-drop mockup composer that exports PNG,
  and templates for a product slide, a social post and App Store screenshots (a brand-v2 redo of the current v1 store set).
- **`ekko-motion`**: a proposed motion scale (durations, easings as CSS + GSAP; Figma has no motion tokens), UI
  micro-interactions, video scenes (intro, "Bước 1/4" tutorial, KPI, outro), Reels/TikTok safe zones, audio and voice-script
  rules, tool routes (CSS/WAAPI, GSAP, Lottie, Rive, Remotion, ffmpeg) and a GSAP 1920×1080 brand-sequence demo.
- **`ekko-ux-writing`**: Vietnamese/English glossary taken from the real app, the "not a loan" rule, copy patterns per
  component, notifications/SMS/OTP, formatting (`1.000.000đ`, `31/01/2026`, hotline `028 9999 9582`), an audit of
  inconsistencies in the current app copy, a copy-deck template and `scripts/lint_copy.py`.
- `ekko-design-system` updates from the Brand Guideline: Vietnamese positioning line, hashtag pills, line text, glass
  icons, one K-Wave running across a story/carousel series; the app is designed at 402×874; money format is
  `12.000.000đ` only, and the button example now says "Ứng lương".
- **Slide layout system** in `ekko-design-system` (`references/slide-layouts.md`, `assets/templates/slide-layouts.css`,
  `slide-layouts.html`): 23 editorial layouts on a 12-column grid (cover-mega, intro-statement, contents, section-number,
  statement-fade, hero-number, kpi-grid, columns-numbered, editorial, image-band, split-media, gallery-row, device-row,
  index-cells, bento, steps-cards, timeline, table-ruled, quote-photo, people-row, closing-framed…), plus shared devices
  (hairlines, arrows, pills, dotted rules, crop marks, fading statements, framed sheets). Distilled from a 101-pin
  moodboard of editorial decks and rebuilt with Ekko tokens; includes content limits per layout and do/don't rules.
- **K-Wave line library** in `ekko-design-system` (`assets/k-wave/lines/`, `references/k-wave.md`): 15 hand-drawn
  shapes from the "[Ekko] - Graphic Design" Figma file as centre-line paths. Colour follows the background (default,
  allowed and never pairings from DS primitives), thickness is set in px at the final size (hairline / line / bold /
  ribbon presets). Ships with `kwave.js` (`<svg data-kw data-on data-weight>`), a sprite, the 15 original SVGs,
  `scripts/kwave.py` (list / export SVG / rebuild) and a picker page (`preview.html`).

## 1.1.0 (2026-11-23)

- Italic emphasis now uses **Newsreader 60pt** (the 60pt optical-size cut) instead of default Newsreader.
  The 60pt cut has finer hairlines and higher thick–thin contrast, which is the Ekko brand look.
  - Added `assets/fonts/newsreader-60pt/`: 7 italic `.ttf` files (ExtraLight 200 → ExtraBold 800) + OFL license.
  - `ekko-tokens.css` declares `@font-face 'Newsreader 60pt'`; `--font-secondary` puts it first, and the new
    `--font-secondary-settings: 'opsz' 60` pins Google's variable Newsreader to 60pt as a fallback.
  - Tailwind v4 theme and v3 preset add `'opsz' 60` to `font-secondary` / `font-serif`.
  - Updated `SKILL.md`, `typography.md` (why 60pt, how to use it in CSS, Figma, PPTX, native apps),
    `brand-and-slides.md` and both templates.
- Figma check: tokens, styles, components and icons are unchanged since the 1.0.0 export.
- README: install commands now point to `buidinhcuong/ekko-design`.

## 1.0.0 (2026-10-26)

First release.

- Skill `ekko-design-system`: tokens, rules, components, icons, brand and slides, taken from the Figma file
  "[Ekko UI] - Design System" (302 variables, 88 text styles, 17 effect styles, 64 component sets, 4,567 icons)
  and the Brand Guideline v2.0 pages.
- Code tokens: CSS variables (light/dark), Tailwind v4 theme and Tailwind v3 preset.
- Assets: 13 logo SVGs, 3 K-Wave SVGs, 14 UI icons, a UI starter template and a slide master template (1920×1080).
- Scripts: `export-figma.js` (Figma → tokens.json) and `build_tokens.py` (tokens.json → code + docs).

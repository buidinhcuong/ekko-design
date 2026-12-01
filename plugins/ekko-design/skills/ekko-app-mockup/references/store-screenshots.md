# App Store and Google Play screenshots

> **Specs as of December 2026.** Apple and Google change these lists often (new iPhone sizes appear almost
> every year). Before uploading, recheck: App Store Connect Help › "Screenshot specifications" and
> Play Console Help › "Add preview assets to showcase your app". If a size below is gone or a new one is
> required, follow the store, then update this file.

## Sizes

### App Store (iPhone, portrait)

| Display | Size (px) | Status (Dec 2026) |
|---|---|---|
| **6.9"** | **1320 × 2868** or **1290 × 2796** | Required for iPhone apps. Apple scales it down to the smaller iPhones |
| 6.5" | 1284 × 2778 or 1242 × 2688 | Only needed if you don't upload 6.9" |
| 6.3" / 6.1" / 5.5" | 1206 × 2622 · 1179 × 2556 · 1242 × 2208 | Optional, scaled from the larger set if missing |

- 1 to 10 screenshots per language. PNG or JPEG, RGB, **no transparency** (`render.py` without
  `--transparent` writes an RGB PNG with no alpha channel, which is what Apple wants).
- Landscape versions are the same sizes rotated. Ekko uses portrait only.
- The first 3 screenshots show in search results, so they must tell the story on their own.

### Google Play

| Asset | Size | Notes |
|---|---|---|
| **Phone screenshots** | **1080 × 1920** (9:16) recommended | 2–8 per listing. JPEG or 24-bit PNG (no alpha). Each side 320–3840 px, and the long side may be at most 2× the short side, so the App Store 1290 × 2796 (2.17:1) is **too tall for Play**: render a 9:16 version. At least 4 screenshots ≥ 1080 px make the app eligible for promotion slots |
| **Feature graphic** | **1024 × 500** | JPEG or 24-bit PNG, no alpha. Shown at the top of the listing and in promos. Keep text big, away from the edges, and don't repeat the screenshots |
| App icon | 512 × 512 | 32-bit PNG. Not part of this skill |

## The Ekko series

Make **one series of 5–8** (Apple shows up to 10, Play up to 8; 5–6 is the sweet spot) and keep it
consistent: same background, logo spot, caption sizes, phone size and position, frame finish. Only the
caption and the screen change. A consistent set reads as one product; a mixed set looks like an ad
collage.

**Story order:** the first 2–3 slides carry the pitch (what it is → how fast/easy → why trust it),
the rest are features. Users rarely swipe past slide 3.

The current (v1) set's captions are, in order: "Nhận lương linh hoạt" (+ "Vì bạn xứng đáng hưởng thụ
thành quả lao động của mình!"), "Thao tác nhận lương trong 5 phút", "Theo dõi lịch sử ứng lương",
"Cập nhật tin tức mỗi ngày". Suggested v2 storyline, same arc, shorter lines so they fit 2 lines at 144 px:

| # | Caption (headline · *italic accent*) | Subline | Screen |
|---|---|---|---|
| 1 | Nhận lương *linh hoạt* | Vì bạn xứng đáng hưởng thụ thành quả lao động của mình! | Home with available balance |
| 2 | Ứng lương *trong 5 phút* | Chọn số tiền, xác nhận, xong. Tiền về tài khoản của bạn. | Withdrawal amount screen |
| 3 | Minh bạch *từng khoản ứng* | Phí, khuyến mãi và số tiền thực nhận hiện rõ trước khi bạn xác nhận. | Success / transaction detail |
| 4 | Theo dõi lịch sử *ứng lương* | Mọi khoản ứng ở một nơi. | History list |
| 5 | Cập nhật tin tức *mỗi ngày* | Tin lương, chính sách và mẹo tài chính. | News feed |
| 6+ | One feature each: Thanh toán hoá đơn, Chấm công, Học tập… | | The matching screen |

The template `assets/templates/app-store-screenshot.html` ships slides `#1`–`#3` with the sample
screens (home, withdraw, success); add sections and screen ids for #4 onwards (use real screens). Check every claim
(e.g. "trong 5 phút", fees, "miễn phí") with the product team before publishing.

### Caption rules

- **Vietnamese, in the Ekko voice:** warm, simple, forward-moving, speaks to the worker ("bạn").
  No finance jargon, no exclamation-mark spam (one per set at most).
- **Headline ≤ 2 lines, about 2–6 words.** One phrase in Newsreader 60pt italic (Lime on Midnight /
  Payday Blue, Payday Blue on white/Jade). Bricolage Regular 144 px on 1290 wide; subline Light 54 px, ≤ 2 lines.
- Captions describe a benefit, not the UI ("Nhận lương linh hoạt", not "Màn hình trang chủ").
- Text never covers the phone screen; the screen shows real (dummy) UI, never a mock-up of a mock-up.
- Logo: primary logo top-left (Lime on Midnight/Payday Blue, Payday Blue on light). Same place on every slide.

### Layout (1290 × 2796, from the current Figma set, re-measured for v2)

Logo at (114, 190), 300 wide · headline at x 114, y 420 · subline at y 820 · phone 988 wide
(scale 2.225) at (151, 1230), bleeding off the bottom · one K-Wave behind the phone.

## Workflow

1. Get the screens: export the real frames from Figma ("[Ekko UI] - User Interface", 402 × 874) at 3×
   (1206 × 2622), or build them in HTML (`screen-starter.html`). Apply `screen-content.md`: dummy data,
   clean status bar (9:41, full battery, full signal).
2. Put each screen in `app-store-screenshot.html` (replace the iframe `src` mapping or use `<img>`).
3. Render every size from the one design (it scales uniformly, never stretches):

```bash
cd assets/templates
for n in 1 2 3; do
  python3 ../../scripts/render.py app-store-screenshot.html --fragment $n -o out/ios69-$n.png                  # 1290×2796
  python3 ../../scripts/render.py app-store-screenshot.html --fragment $n --size 1320x2868 -o out/ios69b-$n.png
  python3 ../../scripts/render.py app-store-screenshot.html --fragment $n --size 1242x2688 -o out/ios65-$n.png
  python3 ../../scripts/render.py app-store-screenshot.html --fragment $n --size 1080x1920 -o out/play-$n.png   # phone moves up for 9:16
done
```

4. Feature graphic 1024 × 500: use the composer ("Play feature 1024×500" size, one phone, Payday Blue or
   Midnight, short headline), or build a landscape HTML page and render it with `--size 1024x500`.
5. Look at every PNG at 100% before uploading: fonts loaded (Bricolage, not a system font), no clipped
   descenders on Vietnamese diacritics, nothing personal on screen.

## The existing store set is brand v1

The Figma file "[Ekko UI] - User Interface" › page **"Appstore"** holds the live set: `ios1_*`
1242 × 2688, `ios2_*` 1290 × 2796, `ios 5_5` 1242 × 2208 and `android*` 1242 × 2208, 4 screenshots each.
It still uses **Brand Guideline v1**: Lime `#CDF836`, a Jade-like `#CCE7E3`, Space Grotesk + Nunito Sans,
and photographed iPhone 13 Pro / Galaxy S20 frames. Migrate it to v2 when the next listing update ships:
v2 colors and tokens, Bricolage Grotesque + Newsreader 60pt italic, the official logo SVG, the generic
frame from this skill, and a 9:16 Android set (1242 × 2208 is 16:9-ish and fine for Play, but 1080 × 1920 is
the simpler target). Keep the caption storyline and order above as the starting point.

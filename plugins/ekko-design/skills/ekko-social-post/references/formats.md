# Platform formats, safe zones and export

**Status: written December 2026.** Platforms change sizes, crops and UI overlays without notice. The
numbers below are the ones we design to. Where a value is uncertain it says so. Before an important
launch, upload a draft to a private/test account (or the platform's preview tool) and look at it on a phone.

All sizes are in pixels at 1× (the canvas you design on). The render script exports exactly these.

## Quick table

| Platform · placement | Canvas | Ratio | Keep text/logo inside | Template |
|---|---|---|---|---|
| Facebook feed, square | 1080×1080 | 1:1 | 64 margin | `square-1080x1080.html` |
| Facebook / Instagram feed, portrait (**default choice**) | 1080×1350 | 4:5 | 64 margin; on Instagram also see "grid crop" | `carousel-1080x1350.html` (one slide) |
| Instagram portrait 3:4 | 1080×1440 | 3:4 | 64 margin | adapt the 1350 template |
| FB / IG Stories | 1080×1920 | 9:16 | y 250 → 1580 (top 250, bottom 340 are UI) | `story-1080x1920.html`, `ribbon-window-1080x1920.html`, `split-story-1080x1920.html` |
| FB / IG Reels cover | 1080×1920 | 9:16 | central 1080×1440 band, and y 250 → 1250 for the title | story template |
| TikTok video cover / photo post | 1080×1920 | 9:16 | x 64 → 940, y 160 → 1440 (approx.) | story template |
| LinkedIn link image / FB link share | 1200×627 (FB: 1200×630) | 1.91:1 | 64 margin | `linkedin-1200x627.html`, `editorial-hero-1200x627.html` |
| LinkedIn single image | 1080×1080 or 1080×1350 | 1:1 / 4:5 | 64 margin | square / carousel |
| LinkedIn document (PDF carousel) | 1080×1350 pages | 4:5 | 64 margin | carousel → `--pdf` |
| LinkedIn profile banner | 1584×396 | 4:1 | right ⅔ only (photo covers bottom-left) | build from LinkedIn template |
| LinkedIn company page cover | 1128×191 | ≈5.9:1 | centre; logo overlaps bottom-left | — |
| Zalo OA article cover | 1280×720 (assumed 16:9, verify) | 16:9 | key message in the centred 720×720 square | adapt LinkedIn template |
| Zalo post image | 1080×1080 / 1080×1350 | 1:1 / 4:5 | 64 margin | square / carousel |
| YouTube thumbnail | 1280×720 | 16:9 | avoid bottom-right 240×100 (duration badge) | adapt LinkedIn template |
| Facebook page cover | upload 1640×624 | ≈2.63:1 | central ≈1100×624 (mobile crops sides) | — |

## Platform notes

### Facebook
- **Feed:** 4:5 (1080×1350) takes the most screen space in the mobile feed, so prefer it. 1:1 is safe everywhere.
  The old "20% text" rule for ads is gone, but text-heavy images still get less reach. One headline plus
  one short line is the target.
- **Link share:** 1200×630. Facebook adds the page title and domain under the image, so don't repeat the URL in the art.
- **Stories:** 1080×1920. Meta asks for about 14% (≈250px) at the top and bottom free of text and logos
  (progress bar and avatar at the top, reply bar and link sticker at the bottom). We keep the bottom 340 free,
  because the reply bar plus a link sticker sit higher than 250.
- **Reels:** Meta's ad guidance keeps about 14% at the top, **35% (≈670px) at the bottom** and 6% on each side
  free, because of the caption, audio line and buttons. Reels covers are shown in the profile grid as a
  centred crop (3:4 on Instagram since 2025, still 1:1 in some Facebook views), so put the cover title in the
  middle of the frame.
- **Page cover:** shown about 820×312 on desktop and 640×360 on phones. The 16:9 phone view crops the sides
  of a 1640×624 upload to roughly the central 1100px. The profile picture overlaps the bottom-left on desktop.
  These display sizes have shifted over the years, so check on both before publishing.
- **Event cover:** 1920×1005 (1.91:1) is the commonly used size (verify in the event editor).

### Instagram
- **Feed:** 1080×1350 (4:5) is the standard. Since early 2025 Instagram also accepts 3:4 (1080×1440), and the
  **profile grid shows every post as a 3:4 thumbnail**. A 4:5 post loses about 34px on the left and right in the
  grid. The 64 margin already covers that; never put text closer than 64 to the side edges.
- **Carousel:** up to 20 slides. Every slide is cropped to the first slide's ratio, so keep all slides the same size.
- **Stories / Reels:** as Facebook above.

### LinkedIn
- **Link image:** 1200×627. LinkedIn shows the post title under it, so the image carries the claim, not the URL.
- **Single image:** 1080×1080 is safe. 4:5 portrait shows larger in the mobile feed.
- **Document post (PDF carousel):** the usual B2B carousel. Upload a PDF whose pages are 1080×1350 (or 1080×1080).
  Use `render.py … --pdf`. LinkedIn shows the file name as the title, so name the PDF in plain words
  ("Ekko - 3 cach giu chan nhan su.pdf"). Keep it to 5–10 pages.
- **Profile banner:** 1584×396. The round profile photo covers the bottom-left (desktop) and centre-left (mobile).
  Put the message in the right two thirds.
- **Company page cover:** 1128×191. Very thin; use the K-Wave and at most one short line.
- **Event cover:** 1776×444 (4:1) is the commonly used size (verify).

### TikTok
- **Canvas:** 1080×1920. The right column of buttons (like, comment, share, profile) takes about 120–140px;
  the caption, audio and CTA bar take the bottom 400–480px; the top bar takes about 130–160px.
  Keep text and logo inside roughly **x 64 → 940, y 160 → 1440**. TikTok publishes these zones per ad format and
  they move; treat the numbers as approximate and check in TikTok's own preview.
- **Photo mode (carousel):** multiple photos in one post. 1080×1920 fills the screen; 4:5 images are letterboxed.
  The exact photo limit and crop rules change often, so verify before planning a long series.

### Zalo (Official Account)
Zalo publishes fewer specs than Meta and changes its OA admin without a public changelog. We are less sure here.
- **OA article (bài viết) cover:** we design at **1280×720 (16:9)** and keep the key message inside the centred
  720×720 square, because the same image is shown cropped in broadcast messages and chat previews. Check the
  crop preview in the OA admin (oa.zalo.me) before sending a broadcast.
- **OA cover photo:** the ratio has changed between app versions. Use the uploader's crop frame as the
  source of truth and keep content central.
- **Post images (Nhật ký / feed):** 1080×1080 or 1080×1350, like Facebook. Zalo compresses images hard:
  export PNG for text-based art and keep text at least 30px.

### YouTube
- **Thumbnail:** 1280×720, JPG/PNG, under 2 MB (check the current limit in YouTube Studio).
  The duration badge covers the bottom-right corner; keep it clear. Thumbnails are seen tiny, so use 3–5 words
  at 96px or larger and a real face where you have one.
- **Shorts:** 1080×1920 with UI similar to Reels; use the Reels safe zone.
- **Channel banner:** 2560×1440, with everything important inside the central 1546×423.

## Copy length before "See more"

Captions are cut on mobile. Put the hook in the first line.

| Platform | Visible before the cut (approx.) |
|---|---|
| Facebook | ~125 characters / 2–3 lines |
| Instagram | ~125 characters |
| LinkedIn | ~140 characters mobile, ~210 desktop |
| TikTok | the first line next to the username |
| Zalo OA article | title ≤ ~80 characters; the short description shows 1–2 lines |

## Export

Use `scripts/render.py` (headless Chrome, no installs beyond Chrome + Python 3.8+):

```bash
cd plugins/ekko-design/skills/ekko-social-post
python3 scripts/render.py assets/templates/square-1080x1080.html out/post.png
python3 scripts/render.py assets/templates/carousel-1080x1350.html out/tips.png        # tips-01.png … one per slide
python3 scripts/render.py assets/templates/carousel-1080x1350.html out/tips.pdf --pdf  # LinkedIn document
python3 scripts/render.py assets/templates/story-1080x1920.html out/check.png --guides  # see safe zones
python3 scripts/render.py my-post.html out/post@2x.png --scale 2                       # 2160px for extra crisp text
```

- The size comes from `<meta name="artboard" content="WxH">`; pass `width height` to override.
- Every `data-artboard` element is one slide. The script serves the files over a throwaway
  `http://127.0.0.1` server (Chrome blocks fonts, sprites and masks over `file://`) and waits for fonts.
- It finds Chrome on macOS (`/Applications/Google Chrome.app/…`, also Chromium/Edge/Brave), Linux
  (`google-chrome`, `chromium`…) and Windows (Program Files / LocalAppData). Override with `--chrome` or `CHROME_PATH`.
- Bricolage Grotesque loads from Google Fonts, so the first render needs internet. Newsreader 60pt loads from
  the bundled `.ttf` files. If a render shows a system font, rerun with `--wait 12000`.
- **Formats:** PNG for flat graphics and text (sharper after platform compression). JPG at quality 85–90 for
  photo-heavy art (smaller). Always sRGB. Keep PNGs under about 1 MB where possible: platforms recompress
  large files more aggressively.
- **Never publish with `--guides`.** The guides are for review.
- **File names:** `YYYYMMDD_platform_campaign_slide.png` (e.g. `20270114_ig_webinar-hr_01.png`), lowercase, no diacritics.

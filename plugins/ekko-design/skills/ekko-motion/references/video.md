# Brand video and motion graphics

For how-to videos (video hướng dẫn / HDSD), product intros, social reels, logo stings, event screens and
animated ads. Static layout rules (backgrounds, type sizes, logo colors, K-Wave usage) are in
**ekko-design-system** `references/brand-and-slides.md`; this file adds time, formats and choreography.

**Reference work the team already shipped** (in the shared Drive, `My Drive/Claude/Video/` and
`My Drive/Claude/Video HDSD/`; look at them, don't copy them into repos):
- `Video HDSD/Ekko-HDSD-1080x1920-voice.mp4` (2:35, vertical, Remotion source in `Video HDSD/source/`): phone
  mock-up how-to, 3 chapters, chapter progress bar, Lime spotlights, voice-over.
- `Video/EEVN-Huong-dan-ung-luong-Ekko-1080x1920-voice.mp4` (1:02): client-branded "Bước 1/4 … 4/4" how-to.
- `Video/Ekko-Intro-1080p.mp4` and `ekko-intro.mp4` (1:39, 16:9): brand intro. Midnight opener with Lime logo
  and K-Wave → challenge → "Ứng lương *linh hoạt*." on Payday Blue → Bước 01–04 with the phone on a Jade panel →
  KPI tiles on Midnight → impact rings on Jade → outro on Payday Blue: Lime logo, "Có Ekko là *Ok!*",
  "Make every day, pay.", email + hotline.

All of them: H.264, 30 fps, AAC 48 kHz stereo.

## 1. Formats, margins and safe areas

| Format | Size | Use | Margin | Notes |
|---|---|---|---|---|
| Vertical 9:16 | 1080×1920 | TikTok, Reels, Shorts, Zalo/Facebook stories, HDSD videos sent to workers | 64 | Default for worker-facing content: they watch on phones |
| Landscape 16:9 | 1920×1080 | YouTube, website hero, events, LinkedIn, B2B presentations | 56 (slide master) | Reuse the slide header row/type scale from `ekko-slide/references/slide-master.md` |
| Square 1:1 | 1080×1080 | Feed posts, Zalo OA, LinkedIn | 64 | |
| Portrait 4:5 | 1080×1350 | Facebook/Instagram feed (takes the most feed space) | 64 | Keep key content inside the centre 1080×1080 so square crops and grid previews don't cut it |

**Platform UI safe zones (9:16 on TikTok/Reels/Shorts).** The app overlays a top bar, a right-hand
action rail (like, comment, share) and a bottom caption/CTA area. Keep **text, logo and key UI** inside:

```
┌──────────── 1080 ────────────┐
│ top 220 px: no text/logo      │  account name, search, progress
│                               │
│  SAFE AREA                    │
│  x 64 → 940                   │  right 140 px: action rail
│  y 220 → 1500                 │
│                               │
│ bottom 420 px: no text/CTA    │  caption, music, CTA button
└──────────────────────────────┘ 1920
```

- These numbers are a conservative union of TikTok and Reels in 2026. Platforms change their UI; check the
  current official safe-zone template before a paid campaign (Meta's ad guidance asks to keep about 14% top,
  35% bottom and 6% sides free for Reels ads).
- Backgrounds, the K-Wave and photos *should* bleed to the edges. Only legible things need the safe zone.
- Videos shared directly (Zalo groups, HR channels, website embeds) have no overlay. The 64 px margin is
  enough there, which is what the HDSD video does (progress bar at y = 64, step caption at y = 162).
- 16:9 for TV/event screens: keep text inside the 90% title-safe area (≥ 96 px from the edges).

**Frame rate: 30 fps** for everything (team standard). Use 60 fps only for screen recordings with fast
scrolling. Don't mix rates in one edit. Durations in frames: `seconds × 30`.

## 2. Logo animation rules

The DS rule "use the logo exactly as supplied" applies to every frame, not just the final one.

**Allowed** (animate the *container*, never the drawing):
- Opacity fade.
- Position: rise 20–40 px, or slide with the K-Wave.
- **Uniform** scale between 0.9 and 1.0 (team outro: 0.9 → 1 with the rise curve). Never from 0, never past 1.05.
- Mask/clip reveal: a rectangular `clip-path: inset()` wipe left → right (the reading direction), or a mask
  that follows the K-Wave as it passes over the logo.
- The K-Wave line *growing out of* the wordmark's tail (the wordmark-with-tail asset), or the wave ending
  into the wordmark (as in the brand guideline's 3-story sequence).
- Color: only the official logo colors for the background (Payday Blue, Midnight, Lime, Jade, plus White on
  photos/Payday Blue). A crossfade between two official SVGs (e.g. Midnight → Lime as the background goes
  dark) is fine.

**Never**: rotate or spin the symbol (the guideline bans rotating it, and a spinning "cephalopod" is the most
tempting cliché), morph or redraw letterforms, animate individual letters of "ekko", stretch/squash,
non-uniform scale, skew, 3D flips, outline/glow/shadow effects, gradient fills, glitch/RGB-split, recolor to
non-logo colors, type "ekko" in a font. Respect clear space (≥ ⅓ logo height) on the final frame, and the
minimum size (primary logo 80 px wide, symbol 24 px) at 1080 scale.

**Logo sting recipe (3–4 s):** background holds 0.3 s → K-Wave draws on (2 s, flow) → logo fades in with
a 0.9 → 1 scale and 20 px rise (0.6 s flow-out) as the wave passes, *or* a left → right inset wipe (0.8 s
flow) → tagline rises 0.3 s later → hold ≥ 1.5 s → fade out 0.6 s.

## 3. K-Wave motion

The K-Wave is one continuous line, so it animates as a line: **it draws, travels or drifts; it never breaks,
bounces or wiggles**. One wave per frame, entering and leaving off the edges.

| Recipe | How | Timing |
|---|---|---|
| **Draw-on** | Inline the path from `ekko-design-system/assets/k-wave/k-wave-line-payday-blue.svg` (an `<img>` can't be animated). Set `pathLength="1"`, `stroke-dasharray: 1`, animate `stroke-dashoffset: 1 → 0` | 2 s, `flow` (team intro: 0.2 → 2.2 s; outro: 0.4 → 2.4 s) |
| **Erase / exit** | dashoffset `0 → -1` (the tail follows the head out) | 1.2 s, `flow-in` |
| **Drift** (background) | slow horizontal `translateX` along a sine, e.g. `Math.sin(sec × 0.25) × 30 px` (team background) | continuous, linear time; pausable |
| **Travel across scenes** | one long wave spanning several frames/stories; each scene is a window onto the next stretch, and the wave ends into the wordmark on the last frame (Brand Guideline, "Our K Wave", 3 Instagram stories on Payday Blue with a thick Lime ribbon) | pan or draw so the line is continuous at every cut |
| **Ribbon panels** (thick Jade/Payday Blue ribbons) | draw-on like the line (they are strokes too, `stroke-width` 171), or slow parallax drift | 2–3 s draw; drift ≥ 8 s cycle |
| **Line text** | brand phrase flowing along the wave with SVG `<textPath>` + animated `startOffset` (see §4) | 4–8 s, linear, marketing/social only |

Colors (from the DS): Lime line on Midnight or Payday Blue; Payday Blue line on white/photos; ribbons a
slightly darker tone of the panel color. Stroke width can be scaled for the canvas (team: 14 px for the
drawn line, 34 px at 55% opacity for the background wave on 1080×1920). Use `stroke-linecap: round`.
Scale and crop freely; never distort, skew or cut the curve.

## 4. Kinetic typography

Type comes from the DS: **Bricolage Grotesque** (Medium for headlines, Regular/Light for body) plus **one**
short phrase in **Newsreader 60pt Italic** (Lime/Jade/White on dark, Payday Blue on light). Letter-spacing 0
(the DS rule; some team videos used −1.5 to −2 px on 100 px+ headlines; prefer 0 going forward).

- **Split by word, never by letter.** Vietnamese words are short syllables with stacked diacritics; per-letter
  animation makes them unreadable and can separate combining marks from their base letter.
- **Rise, don't fly.** Each word: opacity 0 → 1 and `y: +40 → 0` (at 1920 wide), 0.6 s `flow-out`, stagger
  80–120 ms. Lines come in top to bottom.
- **The italic phrase gets its own, softer entrance:** it enters in reading order but slower (0.8–0.9 s,
  `flow-soft`), as one unit. When it ends the headline (the most common Ekko pattern: "Ứng lương *linh hoạt.*",
  "Có Ekko là *Ok!*"), let it overlap the previous word by only ~0.25 s so the emphasis lands last.
- **Don't clip lines with `overflow: hidden` masks** unless the mask has ≥ 0.25 em padding top and bottom:
  Vietnamese capitals with diacritics (Ứ, Ở, Ệ) rise above the line box and get cut.
- Hold every on-screen line for its reading time (see §6) before it leaves. Exits: fade 0.4–0.6 s, all
  words together.
- Wait for fonts before starting (`document.fonts.ready` in HTML; `@remotion/google-fonts` or `loadFont` in
  Remotion), otherwise the headline swaps font mid-animation.
- Number reveals (KPIs) count up with `flow-soft` over 1–1.5 s; amounts formatted `12.000.000đ`.

**Line text along the K-Wave** (Brand Guideline "Line text"): Bricolage Regular/Medium in Payday Blue on
white (or Lime on Midnight) following the wave.

```html
<svg viewBox="-16 -16 1080 282">
  <path id="kw" d="M 0.952 75.859 C -12.307 36.140 …" fill="none"/>  <!-- path from k-wave-line-payday-blue.svg -->
  <text style="font-family: var(--font-primary); font-size: 34px; fill: var(--payday-blue-500)">
    <textPath href="#kw" startOffset="100%" id="lt">Make everyday count - Make everyone count</textPath>
  </text>
</svg>
<script>gsap.to('#lt', { attr: { startOffset: '-60%' }, duration: 8, ease: 'none', repeat: -1 });</script>
```

## 5. Scene archetypes

All timings at 30 fps; "rise" = 0.6 s `flow-out` fade + 28–40 px rise. Each scene fades out over its last
0.6 s while the next one's background is already there (no hard cuts to black).

| Scene | Layout | Choreography | Length |
|---|---|---|---|
| **Intro / opener** | Midnight (or Black). Primary logo Lime top-left, eyebrow (uppercase SemiBold, Lime), headline Medium 96–128 px with one Newsreader italic phrase in Lime, chips for what's coming | Wave draws 0.2–2.2 s; logo rises 0.1 s; eyebrow 0.4 s; headline 0.6 s; chips from 1.2 s, stagger 0.25 s | 6–10 s |
| **Chapter / section card** | Lime pill "Bước 03 · Phần quan trọng nhất" (Midnight text) + headline 96 px with italic phrase + one-line description in Jade | pill rises 0.6 s, headline 0.8 s, description 1.3 s, list items from 3.2 s at 0.45 s stagger (paced to the VO) | 6–9 s |
| **Step-by-step tutorial** | Top: step label "BƯỚC 1/4" or "Bước 01 · Tải ứng dụng" (uppercase SemiBold 26, Lime) + title Medium 58/66 white + description 32/42 Jade. Below: phone mock-up with real app screenshots on Midnight with a drifting wave (team), or on a Jade panel (intro video). Optional chapter progress bar at the top (3 segments, Lime fill) | Title/step rise 0.6 s only when they change; screen pushes 0.55 s `flow`; tap = 44 px circle (white 55%, Payday Blue border) that presses then rings out 0.6 s; spotlight = Midnight 50% scrim around a rounded rect + Lime 3.5 px border with a 2.5% pulse, fades 0.3 s; zoom 1 → 1.22–1.3 over 1 s `flow` around the focus | as long as its VO line + 0.9 s |
| **KPI / data** | Midnight or white; 3–4 tiles or numbers (Medium 96–128, Lime on dark / Payday Blue on white), label 24 Light, source note | tiles rise with 0.15–0.25 s stagger; numbers count up 1–1.5 s `flow-soft`; rings/bars grow 1.2 s `flow` | 5–8 s |
| **Statement / quote** | One sentence, 96–128 px, italic phrase, on White/Jade/Payday Blue | word-by-word rise, italic last; hold ≥ reading time | 4–6 s |
| **Outro** | Payday Blue or Midnight. Primary logo Lime, "Có Ekko là *Ok!*" (italic "Ok!" in Lime), sub-line ("Nhận lương linh hoạt theo nhu cầu" / "Make every day, pay."), CTA card (QR + "Tải app Ekko", App Store · Google Play), contact: info@ekko.vn · Hotline 028 99999 582 | wave draws 0.4–2.4 s; logo 0.9 → 1 + fade 0.6 s; headline 1.0 s; sub-line 1.3 s; CTA card 2.0 s; contact 2.6 s; **hold ≥ 3 s** on the complete frame | 8–9 s |

Client co-branded videos (e.g. "Ekko × EEVN"): partner lockup from the DS (both logos optically the same
height, thin divider), never animate the partner's logo beyond fade/position either.

**Glass icons** (Brand Guideline glass icon set, marketing only): float ±6–10 px on a slow sine (4–6 s per
cycle, different phase per icon), optional 2–3° tilt. Never spin them. Static under reduced motion.

## 6. On-screen text duration and subtitles (Vietnamese)

**Voice pace:** warm, positive, about **4–5 syllables (tiếng) per second** (team brief). A scene lasts at
least `lead (0.4 s) + voice line + 0.9 s` (that is how `shots.ts` sizes each shot).

**Reading time for on-screen text** (proposed rule): `hold ≥ 1.0 s + syllables ÷ 3.5`, minimum 2 s.
A 12-syllable title such as "Chọn dự án còn hạn mức phù hợp" needs ≥ 4.4 s (count every displayed word,
including the description). Text that is also spoken can be held for the voice line instead. Never put more
than ~25 syllables on screen at once besides subtitles.

**Subtitles / captions** (burn them in for social; most people watch muted):
- Bricolage Grotesque Medium, white on a Midnight 70–80% box (`--black-alpha-*` or Midnight with alpha),
  radius 12–16, 40–48 px at 1080 wide; or Midnight text on white/Jade boxes for light videos.
- Max 2 lines, ≤ 42 characters per line, ≤ 17 characters per second, each subtitle 1–7 s, break lines at
  phrase boundaries (never between a number and its unit: "12.000.000đ", "6 chữ số").
- Position: inside the 9:16 safe area, above the bottom 420 px; on 16:9, 80–100 px from the bottom.
- Spell numbers as people will read them in the voice script ("tám triệu đồng") but show digits on screen
  ("8.000.000đ").
- Also deliver an `.srt` for YouTube/Facebook uploads (accessibility and search).

## 7. Checklist before export

- [ ] Correct canvas and safe areas for the platform; 30 fps
- [ ] Only DS colors; Bricolage + Newsreader **60pt** italic (in Remotion set `fontVariationSettings: "'opsz' 60"`
      or load the 60pt TTFs); letter-spacing 0
- [ ] Logo: official SVG and color, animated only by opacity/position/uniform scale/mask, clear space on the end frame
- [ ] One K-Wave per frame, continuous, never distorted
- [ ] Every text holds for its reading time; subtitles on; no flashing > 3 per second
- [ ] Outro holds ≥ 3 s with contact/CTA
- [ ] Music licensed, voice ducking, −14 LUFS / −1 dBTP (see `audio-and-voice.md`)
- [ ] Rendered H.264 `yuv420p` with `+faststart` (see `tools.md`); watched once on a real phone

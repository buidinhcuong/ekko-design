---
name: ekko-motion
description: Motion and video for Ekko, built on ekko-design-system. Covers UI animation (button press, toggles, bottom sheets, toasts, screen transitions, VND money count-up, the salary-advance success state, prefers-reduced-motion, performance), brand motion graphics (logo reveal rules, K-Wave draw-on, kinetic typography with the Newsreader 60pt italic phrase, intro/tutorial "Bước 1/4"/KPI/outro "Có Ekko là Ok!" scenes), video formats and safe areas (1080×1920, 1920×1080, 1080×1080, 1080×1350, TikTok/Reels), reading time and subtitles for Vietnamese, audio (licensed music, ducking, -14 LUFS) and voice-over scripts. Gives a proposed motion scale (durations, cubic-bezier + GSAP easings) and routes for CSS/WAAPI, GSAP, Lottie, Rive, Remotion and ffmpeg. Use it for any Ekko request about video, video hướng dẫn, hoạt ảnh, chuyển động, animation, motion, intro logo, logo reveal, reel, TikTok, Lottie or Remotion. Always use together with ekko-design-system for colors, type and logos.
---

# Ekko Motion

Ekko's brand idea is **FLOW**: pay that flows like life does, drawn as the K-Wave, one continuous line
that grows out of the logo. Motion is where that idea literally moves. This skill turns it into rules,
numbers and working code for product UI and for brand video.

**Read ekko-design-system first.** This skill never repeats colors, type sizes, spacing, radius, logo files
or component specs. Take them from `ekko-design-system` (its `SKILL.md`, `references/brand-and-slides.md`,
`color-usage.md`, `typography.md`, `layout-and-effects.md`, `assets/`). Name brand colors by token
(Payday Blue / `payday-blue-500`, Lime / `lime-500`, Midnight / `ekko-midnight`, Jade / `jade-200`).
If it isn't a DS token, it isn't Ekko.

## Step 1: Work out what you're making, then load the right reference

| You are making… | Read (in `references/`) |
|---|---|
| Anything that moves (always) | `principles-and-tokens.md`: principles + the proposed motion scale |
| App/web micro-interactions, screen transitions, count-up, success state, loading | `ui-motion.md` |
| Brand video, how-to video (HDSD), reel, logo sting, motion graphics, event loop | `video.md`, then `audio-and-voice.md` |
| Voice-over script, music, mixing, loudness | `audio-and-voice.md` |
| Choosing or using a tool (CSS, WAAPI, GSAP, Lottie, Rive, Remotion), rendering, ffmpeg | `tools.md` |

Read only what the task needs. The rules below cover most small requests on their own.

## Step 2: Follow the non-negotiables

1. **Flow, never bounce.** Motion is smooth, continuous and water-like: ease-out to enter, ease-in-out to
   move between states, ease-in to leave. No elastic, bounce, wobble, shake or spin. Overshoot is at most
   ~2–4%, and only for positive feedback (success, a notification arriving). *Why:* the brand is an
   "optimistic, determined" voice for workers' money; cartoon physics reads as unserious, abrupt motion
   breaks the FLOW metaphor.
2. **Use the proposed motion scale** (`assets/motion-tokens.css`, `principles-and-tokens.md`). It is
   **proposed by this skill, not from Figma**: the DS file has no motion tokens. Say so if someone asks
   where the numbers come from. *Why:* consistent timing makes separate pieces feel like one brand, and the
   values already match the team's shipped Remotion video.
3. **Animate the logo's container, never its drawing.** Opacity, position, uniform scale 0.9 → 1, mask
   wipes and the K-Wave growing from or into the wordmark are allowed. Never rotate/spin the symbol, morph
   letters, animate individual letters of "ekko", stretch, skew, add glows or recolor beyond the official
   logo colors. *Why:* the DS logo rules apply to every frame, not just the last one.
4. **One K-Wave, unbroken.** It draws on (`stroke-dashoffset`), travels or drifts slowly; it never breaks,
   wiggles or bounces, and it enters and leaves off the edges. *Why:* it is the FLOW state made visible.
5. **Type moves by word.** Bricolage Grotesque for everything, one short Newsreader **60pt** italic phrase
   with its own softer entrance. Never animate Vietnamese letter by letter, and don't clip lines with tight
   masks. *Why:* stacked diacritics (Ứ, Ệ, Ở) get cut or separated, and per-letter motion is unreadable.
6. **Reduced motion is part of the design.** Every piece has a `prefers-reduced-motion` path: keep the
   information, drop the travel (crossfades ≤ 200 ms, final values, finished wave, no loops). Nothing
   flashes more than 3 times per second; loops over 5 s can be paused. *Why:* inclusion is an Ekko value
   and WCAG 2.3.1/2.3.3/2.2.2 require it.
7. **Only `transform` and `opacity`** (plus `stroke-dashoffset` on small SVGs), tested on a low-end Android.
   *Why:* many Ekko users have budget phones; a janky money app feels unsafe.
8. **Money is calm.** VND amounts are formatted `12.000.000đ`, count up once (800–1200 ms, `flow-soft`) only
   when they are new information, and land on the exact value. Fees and deductions are never "celebrated".
9. **Hold text long enough to read.** At least `1 s + syllables ÷ 3.5` (minimum 2 s); voice-over runs at
   4–5 syllables per second; outros hold ≥ 3 s with the CTA and contact.
10. **Music is licensed or it isn't used.** Royalty-free/commercial libraries or platform commercial
    libraries only, never copyrighted songs or "trending sounds". Duck music 15–20 dB under the voice and
    master to −14 LUFS / −1 dBTP for social.

## Cheat sheet: the proposed motion scale

| Duration | Value | Use |
|---|---|---|
| `xs` | 100 ms | press feedback, color flip |
| `sm` | 200 ms | hover, toggle, checkbox, tooltip |
| `md` | 300 ms | dropdown, toast, modal, card enter |
| `lg` | 450 ms | bottom sheet, screen push |
| `xl` | 600 ms | hero entrance, video "rise" (18 frames at 30 fps) |
| count | 1000 ms | money count-up |
| wave | 2000 ms | K-Wave draw-on in video |

| Easing | CSS | GSAP | Use |
|---|---|---|---|
| `flow` | `cubic-bezier(0.65, 0, 0.35, 1)` | `power2.inOut` | moving between states, K-Wave draw |
| `flow-out` | `cubic-bezier(0.33, 1, 0.68, 1)` | `power2.out` | **default** entrance |
| `flow-in` | `cubic-bezier(0.32, 0, 0.67, 0)` | `power2.in` | exits (≈ ⅔ of the entrance time) |
| `flow-soft` | `cubic-bezier(0.25, 1, 0.5, 1)` | `power3.out` | long glides, big type, count-up |
| `settle` | `cubic-bezier(0.34, 1.25, 0.64, 1)` | `back.out(1)` | success / notification only |

Stagger: 60 ms per UI list item (cap ~300 ms), 90 ms per word in kinetic type, 250–450 ms for video
chips/cards paced to the voice. Distances: 8–16 px in UI, 28–40 px rises in 1080-wide video. Scale-in from
0.96 (UI), never from 0. Frame rate: **30 fps** for video.

**Video formats:** 1080×1920 (default for worker-facing content), 1920×1080, 1080×1080, 1080×1350.
On TikTok/Reels keep text and logo inside x 64–940, y 220–1500. Details and scene archetypes (intro,
chapter card, step-by-step "Bước 1/4", KPI, statement, outro "Có Ekko là *Ok!*") are in `video.md`.

## Step 3: Pick the implementation route

- **Web UI:** link `ekko-tokens.css` (from ekko-design-system) then `assets/motion-tokens.css`; write
  `transition: transform var(--motion-duration-md) var(--motion-ease-flow-out)`. WAAPI for sheets, toasts and
  count-ups. Recipes: `ui-motion.md`.
- **Native app (Flutter, Compose, SwiftUI):** same numbers; the curve mapping table is in
  `principles-and-tokens.md`. Use the platform's reduce-motion setting.
- **Web brand animation / HTML demo:** GSAP **3.13.0** from cdnjs (pinned). Start from
  `assets/templates/brand-sequence.html`: 1920×1080, K-Wave draw-on, kinetic headline, logo mask reveal,
  replay, reduced-motion fallback, `?t=` seek for frame export.
- **Designer-made vector animation:** Lottie (Bodymovin/dotLottie, vectors only, exact brand hex).
  **Stateful in-app animation:** Rive state machines. See `tools.md`.
- **Rendered video:** Remotion (the team's setup: Remotion 4.0.290, React 18.3.1, 1080×1920 at 30 fps,
  scenes as data in `shots.ts`, voice-synced) or After Effects. Starter snippets, render flags and ffmpeg
  finishing (H.264 `yuv420p`, `+faststart`, ducking, two-pass loudness, subtitles) are in `tools.md`.

When you ship, copy the files you use into the project (`ekko-tokens.css` + `fonts/` side by side, the logo
and K-Wave SVGs, `motion-tokens.css`) and fix the paths. Don't link to this skill's folder from deliverables.

## Step 4: Check before you deliver

- [ ] Colors, type, logos and spacing come from ekko-design-system (no invented hex values)
- [ ] Timings and curves come from the proposed scale; no bounce/elastic/spin; exits faster than entrances
- [ ] Logo animated only by opacity, position, uniform scale or mask; official file and color; clear space on the end frame
- [ ] One continuous K-Wave; Newsreader only on the 60pt italic emphasis phrase; words, not letters, animate
- [ ] `prefers-reduced-motion` path works (test with the OS setting or `?reduced=1` in the template)
- [ ] Only transform/opacity animate; smooth on a low-end Android
- [ ] Video: right canvas and safe area, 30 fps, readable hold times, subtitles, outro holds ≥ 3 s
- [ ] Audio: licensed music (licence file kept), voice ducking, −14 LUFS / −1 dBTP, voice script in the team's table format
- [ ] Copy follows the Ekko voice (optimistic, warm, plain Vietnamese; "Có Ekko là Ok!")

## File map

```
SKILL.md                          ← you are here
references/
  principles-and-tokens.md        FLOW principles, the proposed motion scale, native curve mapping, reduced motion
  ui-motion.md                    micro-interactions, sheets, toasts, screen transitions, VND count-up,
                                  salary-advance success sequence, loading, performance checklist
  video.md                        formats & safe areas, logo animation rules, K-Wave motion, kinetic type,
                                  line text, scene archetypes with timings, reading time, subtitles
  audio-and-voice.md              licensed music, mix & loudness targets, voice-over tone, script table format
  tools.md                        CSS/WAAPI, GSAP (pinned), Lottie, Rive, Remotion starter, ffmpeg export
assets/
  motion-tokens.css               proposed motion tokens as CSS variables (+ reduced-motion overrides)
  templates/brand-sequence.html   1920×1080 GSAP brand sequence: K-Wave draw-on, kinetic headline,
                                  logo reveal, replay, reduced motion, ?t= seek
```

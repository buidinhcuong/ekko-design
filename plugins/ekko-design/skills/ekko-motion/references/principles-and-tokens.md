# Motion principles and the proposed motion scale

> **Status:** the Figma file "[Ekko UI] - Design System" has **no motion tokens** (checked: `tokens.json`
> has no duration/easing variables). Everything numeric in this file is **proposed by the ekko-motion
> skill, not from Figma**. It is aligned with what the team actually shipped in the Remotion how-to video
> (`Video HDSD`, 2026) so new work matches existing work. If Figma later adds motion variables, they win.

## 1. Where Ekko motion comes from: FLOW and the K-Wave

The Brand Guideline describes the K-Wave as the visual expression of Ekko's **FLOW** state: one continuous
line that grows out of the logo's tail and "connects, stretches and expands" to carry content. The product
promise is the same idea: pay that flows like life does instead of arriving once a month. Motion is where
that metaphor becomes literal, so it should feel like water, not like a machine or a cartoon.

| Principle | What it means in practice | Why |
|---|---|---|
| **Flow, don't jump** | Elements travel along a smooth curve and arrive softly (ease-out). Things that move between two states use ease-in-out. No hard cuts inside a scene, no linear starts/stops. | A continuous, unbroken K-Wave is the brand's core image; abrupt motion contradicts it. |
| **One current at a time** | One leading movement per moment (a wave draws, *then* a headline rises). Supporting elements follow with a stagger, they don't compete. | Same rule as "one wave per layout". The eye follows one current. |
| **Optimistic, never cartoonish** | Upward and forward motion (rise from below, enter from the right/leading edge). Overshoot is at most ~2–4% and only on positive feedback (success, notification). No bouncy springs, wobble, shake, spin or squash-and-stretch. | The voice is "optimistic, not naive; charismatic, not inauthentic". Bounce reads as toy-like for a financial product that handles people's wages. |
| **Calm and trustworthy** | Short in UI (100–450 ms), unhurried in video (0.6 s rises, 2 s wave draws). Money values never flicker or roll randomly; they count up once, cleanly. | Users are hardworking people checking their pay. Motion must reassure, not entertain at their expense. |
| **Purposeful** | Every animation explains something: where a sheet came from, that a value changed, that an action succeeded. Decoration (the K-Wave drift, glass icons bobbing) is for brand moments only, never inside forms or tables. | Mirrors the DS rule that Newsreader italic is for marketing moments, not functional UI. |
| **Accessible by default** | Every animation has a `prefers-reduced-motion` path. Nothing flashes more than 3 times per second. Auto-playing loops longer than 5 s can be paused. | WCAG 2.3.1, 2.3.3, 2.2.2, and Ekko's "Humanity through Inclusion" value. |
| **Cheap to render** | Animate `transform` and `opacity` (plus SVG `stroke-dashoffset` for the K-Wave). Test on a low-end Android phone. | Many Ekko users are on budget Android devices; jank looks like a broken money app. |

### Direction vocabulary

- **Enter:** rise from below (`y: +16 → 0` in UI, `+28…40px` at 1080 wide in video) and fade in. Screens in a
  flow push in from the right (forward = progress).
- **Exit:** fade out, optionally drift slightly up or left. Exits are faster than entrances (≈ 2/3 of the time).
- **Change in place:** crossfade, or count-up for numbers.
- **Emphasis:** a gentle pulse of 2–3% scale or a Lime ring (as the team did for spotlights), never a shake.

## 2. Proposed motion scale

CSS file: `assets/motion-tokens.css` (copy it next to `ekko-tokens.css`). The same values in every tool:

### Durations

| Token | Value | 30 fps frames | Use |
|---|---|---|---|
| `--motion-duration-xs` | 100 ms | 3 | Press feedback, color/state flip |
| `--motion-duration-sm` | 200 ms | 6 | Hover, toggle, checkbox, tooltip, small fades |
| `--motion-duration-md` | 300 ms | 9 | Dropdown, toast, modal, card enter, spotlight fade (team: 0.3 s) |
| `--motion-duration-lg` | 450 ms | 13–14 | Bottom sheet, screen push (team video: 0.55 s at 1080 wide) |
| `--motion-duration-xl` | 600 ms | 18 | Hero entrance; **video "rise" default** (team `rise()` = 0.6 s) |
| `--motion-duration-count` | 1000 ms | 30 | Money count-up (800–1200 ms by size of the number) |
| `--motion-video-scene-out` | 600 ms | 18 | Scene fade-out before the next scene (team: 0.6 s) |
| `--motion-video-wave-draw` | 2000 ms | 60 | K-Wave line draw-on (team: 0.2 → 2.2 s). Any shape in `ekko-design-system/assets/k-wave/lines/` works: set `pathLength="1"` on the path, `stroke-dasharray:1`, animate `stroke-dashoffset` 1 → 0 |

Rules of thumb: bigger distance or bigger element = longer duration. Exits ≈ 2/3 of the entrance. Nothing
in product UI exceeds 450 ms except count-ups and success celebrations; nothing interactive blocks input
for longer than 300 ms.

### Easing curves

The "flow" family is cubic. In GSAP, `power2` is the cubic curve (power1 = quad, power3 = quart).

| Token | CSS `cubic-bezier` | GSAP | Remotion | Use |
|---|---|---|---|---|
| `flow` | `(0.65, 0, 0.35, 1)` | `power2.inOut` | `Easing.bezier(0.65, 0, 0.35, 1)` (team `io`) | Moving between two resting states: screen push, zoom, K-Wave draw, sheet snap |
| `flow-out` | `(0.33, 1, 0.68, 1)` | `power2.out` | `Easing.bezier(0.33, 1, 0.68, 1)` (team `out`) | **Default for entrances**: text rise, cards, toasts, dropdowns |
| `flow-in` | `(0.32, 0, 0.67, 0)` | `power2.in` | `Easing.bezier(0.32, 0, 0.67, 0)` | Exits: dismissing a sheet, toast leaving |
| `flow-soft` | `(0.25, 1, 0.5, 1)` | `power3.out` | `Easing.bezier(0.25, 1, 0.5, 1)` | Long glides, big kinetic type, money count-up |
| `settle` | `(0.34, 1.25, 0.64, 1)` (~2% overshoot) | `back.out(1)` (~4%) | `spring({damping: 18, mass: 0.9})` (no visible overshoot, team) | Positive feedback only: success badge, notification drop-in |
| `linear` | `linear` | `none` | default | Loops only: spinner, skeleton shimmer, slow K-Wave drift. Also typing/wipe reveals |

Never use: `elastic.*`, `bounce.*`, `back.out` above 1.2 (≥ 5% overshoot), springs with damping ratio
below ~0.8. They are the "bouncy cartoon" look this brand avoids.

Native mapping (same numbers):

| Platform | `flow-out` example |
|---|---|
| Flutter | `Cubic(0.33, 1, 0.68, 1)`, `Duration(milliseconds: 300)` |
| Jetpack Compose | `tween(300, easing = CubicBezierEasing(0.33f, 1f, 0.68f, 1f))` |
| Android View | `PathInterpolator(0.33f, 1f, 0.68f, 1f)` |
| SwiftUI | `.timingCurve(0.33, 1, 0.68, 1, duration: 0.3)` |
| UIKit / Core Animation | `CAMediaTimingFunction(controlPoints: 0.33, 1, 0.68, 1)` |
| After Effects | Ease out: outgoing influence 33%, incoming 68% velocity 0 (or Flow plugin with the bezier) |
| Figma prototype | Custom bezier `0.33, 1, 0.68, 1` |

### Stagger, distance, scale

| Token | Value | Use |
|---|---|---|
| `--motion-stagger` | 60 ms | UI list items. Cap the whole cascade at ~300 ms (animate the first 5, show the rest together) |
| `--motion-stagger-word` | 90 ms | Kinetic type, per word (80–120 ms) |
| Video chips/tags | 250 ms | Team intro chips (`1.2 + k * 0.25 s`) |
| Video cards/rows | 450 ms | Team project cards (`3.2 + k * 0.45 s`), paced to the voice-over |
| `--motion-distance-sm` / `-md` | 8 / 16 px | UI enter offset |
| Video rise distance | 28–40 px at 1080 wide | Team captions 28 px, headlines 36–40 px |
| `--motion-scale-from` | 0.96 | UI scale-in start. Never scale from 0 |
| `--motion-press-scale` | 0.97 | Button press |
| Logo scale-in | 0.9 → 1, uniform only | Team outro |

## 3. Reduced motion (applies to everything)

`prefers-reduced-motion: reduce` means: keep the information, drop the travel.

- Movement (translate, scale, parallax, zoom, push) → instant, or a crossfade ≤ 200 ms.
- K-Wave draw-on → show the finished wave (optionally fade in 200 ms).
- Kinetic type → whole headline fades in at once.
- Count-up → show the final value.
- Loops (drift, shimmer, bobbing glass icons) → stop. Spinners may keep rotating (they signal "working").
- Auto-playing video/hero animation → show the poster/final frame with a Play control.
- `motion-tokens.css` already zeroes distances and staggers under the media query; JS must check
  `matchMedia('(prefers-reduced-motion: reduce)')` (or `gsap.matchMedia()`), and listen for changes.

Video files can't read the media query. For rendered video: no flashing, no strobe, no fast full-screen
color flips (≤ 3 flashes per second), and captions on.

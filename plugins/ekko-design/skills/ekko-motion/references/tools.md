# Tool routes, code and export

Pick the lightest tool that does the job:

| Need | Tool | Why |
|---|---|---|
| Hover, press, toggles, simple enters in web UI | **CSS transitions** + `motion-tokens.css` | Zero JS, respects the reduced-motion tokens automatically |
| Imperative UI motion (sheets, toasts, count-up) without a library | **WAAPI** (`element.animate`) | Native, promise-based, uses the same curves |
| Sequenced brand animation in a web page (hero, landing, HTML demo) | **GSAP** | Timelines, stagger, `matchMedia`, seekable (can be rendered frame by frame) |
| Designer-made vector animation for app/web (success, empty states, onboarding) | **Lottie** (Bodymovin JSON / dotLottie) | After Effects workflow, small vector files, plays on iOS/Android/Flutter/web |
| Interactive, stateful animation inside the app (animated toggles, a reacting illustration) | **Rive** | State machines with inputs; one file drives several states |
| Rendered video (how-to, intro, social reel, logo sting) | **Remotion** (the team's setup) or After Effects | Frame-exact, data-driven (scenes from `shots.ts`), voice-synced, renders MP4 |

## 1. CSS / WAAPI

Link order: `ekko-tokens.css` (from ekko-design-system) then `assets/motion-tokens.css`. Write
`transition: transform var(--motion-duration-md) var(--motion-ease-flow-out)`. Recipes are in `ui-motion.md`.
WAAPI can't read CSS variables as `easing` directly; read them once with `getComputedStyle`.

## 2. GSAP (pinned)

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
```

Always pin the exact version (`3.13.0`), never `latest`. Since 3.13 all GSAP plugins are free; the
K-Wave draw-on doesn't need DrawSVGPlugin (use `pathLength="1"` + `strokeDashoffset`), and kinetic type
doesn't need SplitText (wrap words in spans yourself; split by word for Vietnamese).

```js
// Register the Ekko curves once (same numbers as the CSS tokens)
const EASE = {
  flow: 'power2.inOut',     // cubic-bezier(0.65, 0, 0.35, 1)
  flowOut: 'power2.out',    // cubic-bezier(0.33, 1, 0.68, 1)
  flowIn: 'power2.in',      // cubic-bezier(0.32, 0, 0.67, 0)
  flowSoft: 'power3.out',   // cubic-bezier(0.25, 1, 0.5, 1)
  settle: 'back.out(1)',    // ≈ 4% overshoot, positive feedback only
};

const mm = gsap.matchMedia();
mm.add({ motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
  const { reduce } = ctx.conditions;
  const tl = gsap.timeline({ defaults: { ease: EASE.flowOut, duration: 0.6 } });
  if (reduce) { tl.from('.scene > *', { opacity: 0, duration: 0.2 }); return; }
  tl.fromTo('#kwave path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: EASE.flow }, 0.2)
    .from('.headline .w', { opacity: 0, y: 40, stagger: 0.09 }, 0.6)
    .from('.headline .em', { opacity: 0, y: 40, duration: 0.9, ease: EASE.flowSoft }, '>-0.3');
});
```

A full working example (1920×1080 brand sequence with replay, reduced motion, `?t=` seek) is
`assets/templates/brand-sequence.html`.

## 3. Lottie

- Author in After Effects, export with **Bodymovin** (JSON) or as **dotLottie** (`.lottie`, zipped, smaller).
- Keep everything **vector**: shape layers only, no embedded PNG/JPG, no AE effects that Bodymovin can't
  export (glows, blurs, particle plugins). Convert text to shapes (the player won't have Bricolage/Newsreader),
  which also protects Vietnamese diacritics.
- Colors: exact DS hex values (Payday Blue `#3E58F1`, Lime `#B3F42C`, Midnight `#00034F`, Jade `#AEDFDA`,
  status colors for status). Name the layers/fills (`brand`, `highlight`) so developers can recolor for dark
  mode with the player's color-override API instead of shipping two files.
- Logo inside a Lottie: import the official SVG as shapes and animate only opacity/position/uniform scale/
  mask (rules in `video.md` §2).
- Curves: use the Ekko eases (`principles-and-tokens.md`), 30 or 60 fps, ≤ 2 s for UI moments, loops seamless.
- Size budget: < 100 KB JSON for in-app, test on a low-end Android. Use the canvas renderer for big/complex files.
- Web player (pinned):

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
<script>
  const anim = lottie.loadAnimation({ container: el, renderer: 'svg', loop: false, autoplay: false, path: 'success.json' });
  anim.addEventListener('DOMLoaded', () => {
    matchMedia('(prefers-reduced-motion: reduce)').matches
      ? anim.goToAndStop(anim.totalFrames - 1, true)   // show the final state
      : anim.play();
  });
</script>
```

Native: `lottie-ios`, `lottie-android`/`lottie-compose`, Flutter `lottie` package. Check
`UIAccessibility.isReduceMotionEnabled` / `Settings.Global.ANIMATOR_DURATION_SCALE == 0` /
`MediaQuery.disableAnimations` and jump to the last frame.

## 4. Rive

Use Rive when an animation has **states** that respond to the app: a toggle with a custom thumb, a savings
illustration that reacts to the amount, an onboarding character that idles and celebrates.

- One artboard per component, one **state machine** named `main`. Inputs in camelCase that match the
  app state (`isOn` boolean, `progress` number 0–100, `success` trigger).
- States: `idle` (still, or a loop ≥ 4 s that can be stopped), transitions using the Ekko eases and durations.
  No bouncy elastic interpolation.
- Colors from the DS; for dark mode either expose a `isDark` boolean or ship two artboards.
- Runtimes: `@rive-app/canvas` (web), `rive-react-native`, `rive_flutter`, `RiveRuntime` (iOS),
  `rive-android`. Pin the exact version in `package.json`/`pubspec.yaml`.
- Reduced motion: set the state machine to its end state and don't start idle loops.

## 5. Remotion (the team's video setup)

The HDSD video (`My Drive/Claude/Video HDSD/source/`) uses: `remotion`, `@remotion/cli` and
`@remotion/google-fonts` **4.0.290**, `react`/`react-dom` **18.3.1**, TypeScript 5.6; 1080×1920 at 30 fps;
`public/` holds `brand/*.svg` (copied from ekko-design-system), `screens/*.png`, `frame.png` (phone frame),
`voice.wav`. The structure that worked:

```
src/index.ts    registerRoot + <Composition id fps width height durationInFrames>
src/theme.ts    fonts + brand colors (named after DS tokens) + canvas geometry
src/shots.ts    the timeline as data: one object per scene (dur, step, title, desc, screens,
                taps, spotlights, zoom keyframes, vo text) + VOICE spans in voice.wav
src/Video.tsx   background (Midnight + drifting K-Wave), phone, progress bar, captions,
                Intro / Chapter / Outro scenes, VoiceTrack
src/Screen.tsx  screen layers (push / fade / wipe / drop), tap circles, spotlights
```

Starter snippets (same curves and timings as the shipped video):

```tsx
// theme.ts
import {loadFont as loadBricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

export const FONT = loadBricolage('normal', {weights: ['300', '400', '500', '600'], subsets: ['latin', 'latin-ext', 'vietnamese']}).fontFamily;
// npm i @remotion/fonts@4.0.290 (same version as remotion). Newsreader must be the 60pt cut: copy ekko-design-system/assets/fonts/newsreader-60pt/*.ttf to public/fonts/
loadFont({family: 'Newsreader 60pt', url: staticFile('fonts/Newsreader_60pt-Italic.ttf'), style: 'italic', weight: '400'});
export const SERIF = "'Newsreader 60pt', Georgia, serif";
// (If you use @remotion/google-fonts/Newsreader instead, add fontVariationSettings: "'opsz' 60" to every italic span.)

export const C = { // DS token names → values (ekko-design-system tokens.json)
  paydayBlue500: '#3E58F1', midnight: '#00034F', lime500: '#B3F42C', jade200: '#AEDFDA', black: '#1B1C1D', white: '#FFFFFF',
};
export const FPS = 30;
```

```tsx
// motion.ts — the proposed Ekko motion scale for Remotion
import {Easing, interpolate} from 'remotion';
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = {
  flow: Easing.bezier(0.65, 0, 0.35, 1),
  flowOut: Easing.bezier(0.33, 1, 0.68, 1),
  flowIn: Easing.bezier(0.32, 0, 0.67, 0),
  flowSoft: Easing.bezier(0.25, 1, 0.5, 1),
};
/** 0 → 1 progress of an entrance that starts at `at` seconds (team default 0.6 s). */
export const rise = (t: number, at: number, d = 0.6) => interpolate(t, [at, at + d], [0, 1], {...clamp, easing: ease.flowOut});
/** Style for a rising element: fade + `dist` px rise. */
export const riseStyle = (p: number, dist = 32) => ({opacity: p, transform: `translateY(${(1 - p) * dist}px)`});
/** Scene fade-out over the last `d` seconds. */
export const sceneOut = (t: number, dur: number, d = 0.6) => interpolate(t, [dur - d, dur], [1, 0], clamp);
```

```tsx
// KWave.tsx — draw-on line; path copied from ekko-design-system/assets/k-wave/k-wave-line-payday-blue.svg
export const K_WAVE = 'M 0.952 75.859 C -12.307 36.140 115.545 -56.841 219.968 48.704 C 319.935 149.747 245.135 295.979 180.111 238.348 C 97.571 165.189 235.295 -14.573 374.604 20.612 C 492.472 50.375 404.896 245.952 555.661 234.144 C 711.222 221.953 753.960 28.398 664.148 25.205 C 571.036 21.900 586.218 214.242 732.648 221.485 C 890.453 229.280 836.966 8.730 1049.337 41.855';
export const KWave: React.FC<{p: number; width: number; left: number; top: number; color: string; stroke?: number}> =
  ({p, width, left, top, color, stroke = 14}) => (
  <svg width={width} height={(width * 282) / 1080} viewBox="-16 -16 1080 282" style={{position: 'absolute', left, top, overflow: 'visible'}}>
    <path d={K_WAVE} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);
// usage: <KWave p={interpolate(t, [0.2, 2.2], [0, 1], {...clamp, easing: ease.flow})} width={1350} left={-130} top={170} color={C.lime500} />
```

```tsx
// Outro (as shipped, simplified): logo 0.9 → 1, "Có Ekko là Ok!", CTA, hotline; holds to the end
const Outro: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: C.paydayBlue500 /* or C.midnight */}}>
    <KWave p={interpolate(t, [0.4, 2.4], [0, 1], {...clamp, easing: ease.flow})} width={1350} left={-130} top={1460} color={C.lime500} />
    <div style={{position: 'absolute', top: 300, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Img src={staticFile('brand/ekko-primary-lime.svg')} style={{width: 360, opacity: rise(t, 0.6), transform: `scale(${0.9 + 0.1 * rise(t, 0.6)})`}} />
      <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 104, lineHeight: '112px', color: C.white, marginTop: 70, ...riseStyle(rise(t, 1.0), 30)}}>
        Có Ekko là <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, color: C.lime500}}>Ok!</span>
      </div>
      <div style={{fontFamily: FONT, fontSize: 38, color: C.jade200, marginTop: 20, opacity: rise(t, 1.3)}}>Nhận lương linh hoạt theo nhu cầu</div>
      {/* CTA card at rise(t, 2.0), hotline at rise(t, 2.6) */}
    </div>
  </AbsoluteFill>
);
```

**Music ducking in Remotion** (voice spans come from `shots.ts`):

```tsx
const DUCK = 0.12, FULL = 0.5;                       // ≈ −18 dB under voice; tune by ear, then master to −14 LUFS
const voiceAt = (sec: number) => VOICE_SPANS.some(([a, b]) => sec > a - 0.3 && sec < b + 0.5);
<Audio src={staticFile('music.mp3')} volume={(f) => {
  const sec = f / FPS;                               // smooth with a short ramp instead of a hard switch
  const near = VOICE_SPANS.map(([a, b]) => interpolate(sec, [a - 0.3, a, b, b + 0.5], [0, 1, 1, 0], clamp));
  return FULL - (FULL - DUCK) * Math.max(0, ...near);
}} />
```

**Render:**

```bash
npx remotion studio                                   # preview
npx remotion render src/index.ts EkkoHDSD out/ekko-hdsd-1080x1920.mp4 \
  --codec=h264 --crf=18 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k
ffprobe -v error -show_entries stream=codec_name,pix_fmt,r_frame_rate,width,height out/ekko-hdsd-1080x1920.mp4
```

Check that `pix_fmt` is `yuv420p` (one earlier team render came out as `yuvj420p`, full-range, which some
players show with crushed or washed-out colors). Then master the audio (§6).

Gotchas found in the shipped project: Newsreader was loaded from Google without `'opsz' 60` (use the 60pt cut),
and headlines used −1.5/−2 px letter-spacing (the DS says 0).

## 6. Export and finishing (ffmpeg)

Tested with ffmpeg 6.0.

**Social/web MP4 (H.264):**

```bash
ffmpeg -i master.mov -c:v libx264 -profile:v high -preset slow -crf 18 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart out.mp4
```

`+faststart` lets the video start before it fully downloads (web, Zalo). Keep files under the platform limits
(TikTok/Reels accept far larger, but Zalo/WhatsApp-style sharing recompresses big files: aim ≤ 50 MB for a 2 min HDSD).

**Mix voice + licensed music with ducking (sidechain):**

```bash
ffmpeg -i picture.mp4 -i voice.wav -i music.wav -filter_complex \
 "[2:a]volume=0.6[m];[1:a]asplit=2[v][sc];\
  [m][sc]sidechaincompress=threshold=0.02:ratio=10:attack=50:release=500[duck];\
  [v][duck]amix=inputs=2:duration=first:normalize=0[mix]" \
 -map 0:v -map "[mix]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest mixed.mp4
```

**Loudness to −14 LUFS / −1 dBTP (two-pass `loudnorm`):**

```bash
# pass 1: measure
ffmpeg -i mixed.mp4 -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | tail -12
# pass 2: apply with the measured values
ffmpeg -i mixed.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=<input_i>:measured_TP=<input_tp>:\
measured_LRA=<input_lra>:measured_thresh=<input_thresh>:offset=<target_offset>:linear=true,aresample=48000" \
  -c:a aac -b:a 192k -movflags +faststart final.mp4
# verify
ffmpeg -i final.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input Integrated|True Peak"
```

**Other deliverables:**

```bash
# no-music / no-voice version (team naming: -khong-nhac, -khong-tieng)
ffmpeg -i picture.mp4 -i voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out-khong-nhac.mp4
# burn subtitles (Bricolage must be installed for libass)
ffmpeg -i final.mp4 -vf "subtitles=vi.srt:force_style='FontName=Bricolage Grotesque,FontSize=18,PrimaryColour=&H00FFFFFF,BorderStyle=3,BackColour=&H4D4F0300,MarginV=70'" -c:a copy out-sub.mp4
# poster frame for players and reduced-motion fallbacks
ffmpeg -ss 00:00:08 -i final.mp4 -frames:v 1 poster.png
# silent web loop (hero) — small, autoplay-safe
ffmpeg -i loop.mp4 -an -c:v libx264 -crf 23 -pix_fmt yuv420p -movflags +faststart hero-loop.mp4
```

(`BackColour` in ASS is `&HAABBGGRR`: `4D` alpha ≈ 70% opaque, `4F0300` = Midnight `#00034F`. Sizes and
`MarginV` are in libass's default 288-line space: `MarginV=70` ≈ 470 px up on a 1920-high video, above the
9:16 bottom safe zone.)

**Rendering the HTML/GSAP template to video:** open it with `?t=<seconds>&clean=1` to get any exact frame,
so you can step through frames with headless Chrome and assemble them with
`ffmpeg -framerate 30 -i frame-%04d.png -c:v libx264 -pix_fmt yuv420p out.mp4`. For anything longer than a
sting, rebuild it in Remotion instead (frame-exact, audio, faster).

File naming (team convention): `<Client>-<Ten-video>-<W>x<H>[-voice|-khong-nhac|-khong-tieng][-v2].mp4`,
e.g. `EEVN-Huong-dan-ung-luong-Ekko-1080x1920-voice.mp4`.

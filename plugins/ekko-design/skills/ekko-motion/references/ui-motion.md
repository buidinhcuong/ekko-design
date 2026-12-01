# Product UI motion

Micro-interactions for the Ekko app and web (worker app, HR portal, landing pages). Colors, radius, shadows
and component specs come from **ekko-design-system** (`references/components.md`); this file only adds the
time dimension. Durations and curves are the proposed scale in `principles-and-tokens.md`
(`assets/motion-tokens.css`).

## Recipes at a glance

| Interaction | Property | Duration | Easing | Notes |
|---|---|---|---|---|
| Button hover | background `bg-brand-500 → bg-brand-600` | sm 200 ms | flow-out | Color only. No lift or grow on hover |
| Button press | `scale(0.97)` + `bg-brand-600` | xs 100 ms down, sm 200 ms up | flow-out | Release animates back; keep the label still |
| Button loading | label crossfades to spinner, width fixed | sm 200 ms | flow | Show spinner only after 400 ms of waiting (avoid a flash) |
| Focus ring | `focus-ring-brand` appears | none (instant) | — | Never animate focus; keyboard users need it immediately |
| Toggle | thumb `translateX`, track color `bg-tertiary → bg-brand-500` | sm 200 ms | flow | Thumb and track move together |
| Checkbox | fill + tick stroke draws (`stroke-dashoffset`) | sm 200 ms | flow-out | Tick starts 50 ms after the fill |
| Tooltip | opacity + `y: 4 → 0` | sm 200 ms in, 150 ms out | flow-out / flow-in | 300–500 ms hover delay before showing |
| Dropdown / popover | opacity + `y: -4 → 0` + `scale(0.98 → 1)`, origin at the trigger | md 300 ms in, sm 200 ms out | flow-out / flow-in | |
| Modal (web) | scrim fade (`black-alpha-50`) + panel opacity + `scale(0.96 → 1)` | md 300 ms | flow-out | Exit 200 ms flow-in |
| Bottom sheet (mobile) | `translateY(100% → 0)` + scrim fade | lg 450 ms in, md 300 ms out | flow-out / flow-in | Follows the finger while dragging; on release, snap with flow 300 ms or dismiss if velocity is high |
| Toast | `y: -16 → 0` from the top (mobile) or `+16 → 0` bottom-right (web) + opacity | md 300 ms | flow-out | Auto-dismiss 4 s (info/success), 6 s with an action; errors stay until closed. Pause the timer on hover/focus |
| Tabs / segmented control | active indicator slides (`translateX` + width via `scaleX`) | md 300 ms | flow | Content crossfades 200 ms, no horizontal slide |
| Accordion | content opacity + `grid-template-rows: 0fr → 1fr` | md 300 ms | flow | Chevron rotates 180° in the same 300 ms |
| List enter | opacity + `y: 8 → 0`, stagger 60 ms | md 300 ms | flow-out | Animate the first 5 rows, then show the rest together |
| Skeleton | shimmer gradient `translateX` loop | 1.5 s | linear | Static grey under reduced motion |
| Pull to refresh | follows finger, spinner when released | — | — | Use the platform's native control when possible |
| Screen push (mobile flow) | new screen `x: 100% → 0`, old screen `x: 0 → -30%` + slight dim | lg 450 ms | flow | Forward = from the right. Back reverses it. The team video used this exact pattern (0.55 s, old screen −120 px of 390) |
| Page change (web) | crossfade + `y: 8 → 0` on the new content | md 300 ms | flow-out | View Transitions API where supported |
| Money count-up | number from old → new value | count 800–1200 ms | flow-soft | See below |
| Salary advance success | sequence | ≈ 1.4 s total | mixed | See below |

## Buttons and toggles (CSS)

```css
/* needs ekko-tokens.css + motion-tokens.css */
.btn-primary {
  background: var(--bg-brand-500);
  transition:
    background-color var(--motion-duration-sm) var(--motion-ease-flow-out),
    transform var(--motion-duration-sm) var(--motion-ease-flow-out);
}
.btn-primary:hover { background: var(--bg-brand-600); }
.btn-primary:active {
  transform: scale(var(--motion-press-scale));
  transition-duration: var(--motion-duration-xs);
}
.btn-primary:focus-visible { outline: none; box-shadow: var(--focus-ring-brand); } /* no transition */

.toggle { background: var(--bg-tertiary); border-radius: var(--radius-32);
  transition: background-color var(--motion-duration-sm) var(--motion-ease-flow); }
.toggle[aria-checked="true"] { background: var(--bg-brand-500); }
.toggle .thumb { transition: transform var(--motion-duration-sm) var(--motion-ease-flow); }
.toggle[aria-checked="true"] .thumb { transform: translateX(20px); } /* track width − thumb − 2×padding */
```

## Bottom sheet and toast (WAAPI)

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const ms = (name) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
const ease = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function openSheet(sheet, scrim) {
  scrim.animate([{ opacity: 0 }, { opacity: 1 }],
    { duration: ms('--motion-duration-md'), easing: 'linear', fill: 'both' });
  sheet.animate(
    reduce.matches
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
    { duration: ms('--motion-duration-lg'), easing: ease('--motion-ease-flow-out'), fill: 'both' });
}

function showToast(toast) {             // toast lives in an aria-live="polite" region
  toast.animate([{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }],
    { duration: ms('--motion-duration-md'), easing: ease('--motion-ease-flow-out'), fill: 'both' });
}
```

Under reduced motion the CSS tokens already set distances to 0, but transforms written as literal strings
(like `translateY(100%)` above) need the explicit check.

## Screen transitions

- **Mobile app (native/Flutter):** use the platform navigator's push with the `flow` curve and 350–450 ms.
  Forward pushes from the right, modal flows (enter amount → confirm → PIN) may use the bottom sheet.
  Keep the bottom tab bar still while content changes.
- **Web:** the View Transitions API gives a crossfade for free. Customize it with the tokens:

```css
::view-transition-old(root) { animation: var(--motion-duration-sm) var(--motion-ease-flow-in) both fade-out; }
::view-transition-new(root) { animation: var(--motion-duration-md) var(--motion-ease-flow-out) both rise-in; }
@keyframes fade-out { to { opacity: 0; } }
@keyframes rise-in { from { opacity: 0; transform: translateY(var(--motion-distance-sm)); } }
@media (prefers-reduced-motion: reduce) { ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none; } }
```

## Money count-up (VND)

Use it when a money value is **new information**: the advance limit after switching project, the amount
received on the success screen, a KPI on a dashboard. Don't count up on every re-render, and never animate a
value *down* in a celebratory way (fees, deductions): show those instantly.

Rules:
- Format exactly like the app: dots as thousands separators and `đ` suffix (`12.000.000đ`).
  `Intl.NumberFormat('vi-VN')` gives the dots; append `đ` yourself.
- Count in whole thousands (round to 1.000) so the digits look calm, and land on the exact final value.
- Duration 800 ms for small numbers, up to 1200 ms for 8 digits, `flow-soft` (`power3.out`).
- Prevent width jitter: `font-variant-numeric: tabular-nums` (harmless if the font lacks it), right/center
  align, and reserve the width of the final value.
- Accessibility: screen readers get the final value only (`aria-label` on the wrapper, digits `aria-hidden`).
- Reduced motion: render the final value immediately.

```js
const vnd = new Intl.NumberFormat('vi-VN');
function countUp(el, to, { from = 0, duration = 1000 } = {}) {
  el.setAttribute('aria-label', vnd.format(to) + 'đ');
  const out = el.querySelector('[aria-hidden]') || el;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = vnd.format(to) + 'đ'; return; }
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);            // = power3.out = flow-soft
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    const v = p < 1 ? Math.round((from + (to - from) * easeOutQuart(p)) / 1000) * 1000 : to;
    out.textContent = vnd.format(v) + 'đ';
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
// <span class="amount" aria-live="polite"><span aria-hidden="true"></span></span>
// countUp(document.querySelector('.amount'), 12000000, { duration: 1200 });
```

GSAP version: `gsap.to(obj, { v: to, duration: 1, ease: 'power3.out', snap: { v: 1000 }, onUpdate: render })`.

## Salary advance success ("Ứng lương thành công!")

This is Ekko's single most important positive moment, so it gets a little celebration, but it stays
short, calm and readable. Total ≈ 1.4 s; the screen is interactive (buttons enabled) from the start.

| t (ms) | Element | Motion |
|---|---|---|
| 0 | Success badge (circle in `bg-success-500`/status token per the DS) | opacity 0 → 1, `scale(0.9 → 1)`, 300 ms **settle** |
| 150 | Check mark (white stroke) | `stroke-dashoffset` draw, 300 ms flow-out |
| 250 | Title "Ứng lương thành công!" | rise 16 px + fade, 300 ms flow-out |
| 350 | Amount received | count-up 0 → amount, 1000 ms flow-soft |
| 450 | Detail rows (account, fee, deduction date) | fade + rise 8 px, stagger 60 ms |
| optional | Brand flourish: one Lime/Payday Blue K-Wave line draws behind the badge | 1200 ms flow, once, never looping |

Also: trigger the platform's *success* haptic at t = 0 on mobile. No confetti, fireworks, coins raining or
sound effects: money is serious, and the user may be in a factory or on a bus. Reduced motion: everything
appears with a single 200 ms fade, the amount shows its final value.

Status color rule from the DS still applies: success green is for the status badge and message only, not
for decorating the whole screen.

## Loading and waiting

- Under 400 ms: show nothing (avoid flashing a spinner).
- 400 ms – 2 s: spinner (rotate 800 ms linear) or a button-level loading state.
- Over 2 s or content-shaped: skeleton with shimmer (1.5 s linear), matching the final layout.
- Money transfers: show a progress state with plain words ("Đang chuyển tiền…"), never an indeterminate
  bar that looks stuck. Don't fake progress percentages.

## Brand moments inside the product

Allowed, sparingly, on onboarding, empty states, hero banners and the success screen (the same places the DS
allows Newsreader italic): a K-Wave line draw-on, a slow wave drift (≥ 8 s per cycle, linear, pausable),
a glass icon floating ±6 px over 4–6 s (sine in-out). Not in forms, tables, settings or anything the user
must read carefully. Lottie or Rive is the usual vehicle (see `tools.md`).

## Performance checklist

- [ ] Only `transform` and `opacity` animate (plus `stroke-dashoffset` on small SVGs). No `width`, `height`,
      `top/left`, `margin`, `box-shadow` or `filter: blur()` on large areas.
- [ ] `will-change` only on elements that are about to animate, removed afterwards.
- [ ] No layout reads inside animation frames (`getBoundingClientRect` once, before).
- [ ] Shadows: crossfade a pseudo-element that carries the bigger `shadow-*` token instead of animating `box-shadow`.
- [ ] 60 fps on a low-end Android (Chrome DevTools: CPU 4× slowdown at minimum).
- [ ] Lottie files < 100 KB for in-app, canvas renderer for large/complex ones.
- [ ] Every animation has a reduced-motion path; loops longer than 5 s can be paused.

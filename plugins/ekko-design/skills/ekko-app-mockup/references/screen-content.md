# Screen content: screenshots, HTML-built screens, dummy data

## Screen size

The Ekko app is designed at **402 × 874 pt** (iPhone 17 logical size; Figma file "[Ekko UI] - User
Interface", pages "✦ User Interface", "Home - New concept", "Thanh toán"). The frame's screen hole is
exactly that size, so a 402 × 874 frame exported at 1×/2×/3× (402 × 874, 804 × 1748, 1206 × 2622) fits
with no crop. Other phone screenshots are fine too: they are cover-fitted (see below).

Export from Figma at **3×** for store screenshots and large slides (the phone is drawn up to ~2.2× on a
1290-wide store image, so 2× sources look soft). 2× is enough for slides and social.

## When you get screenshots

**Placement and scaling**
- **Never stretch.** Scale uniformly to *cover* the 402 × 874 screen, centred horizontally. A distorted
  screen is the fastest way to make a mockup look fake.
- **Tall screenshots** (scroll captures, ratio taller than 874/402): keep the **top** by default (the status
  bar and header anchor the screen). Use *center* / *bottom* only when the point of the slide is lower
  down (e.g. a "Xác nhận" button), and then crop in Figma so the status bar is still on top.
- **Wider screenshots** (older 16:9 phones, tablets, Android with nav bar): cover-fit crops the sides; if
  that cuts content, re-export at 402 wide instead.
- Keep the **status bar** in the image. A screen without it reads as a wireframe. Use a clean one:
  9:41, full signal, Wi-Fi, full battery, no notification icons (the Figma `Status bar - iPhone` component).
- Don't add the device's own rounded corners or notch to the screenshot: the frame does that.
- Remove debug banners, toasts that aren't part of the story, keyboard (unless it's an input step), and
  half-loaded skeletons.

**Privacy: replace real data before anything leaves your machine.** Screenshots from real accounts or
staging often contain real employees. Check every screen for, and replace:

| Real data | Replace with |
|---|---|
| Full names | Common Vietnamese dummy names: Minh Anh, Nguyễn Văn An, Trần Thị Hoa, Lê Minh Tuấn, Phạm Thu Trang |
| Phone numbers | `0912 345 678` style, or masked `09•• ••• 678` |
| Bank account / card numbers | Masked, last 4 only: `VCB •••• 6868`, `TCB •••• 2468` |
| Account holder (UPPERCASE in bank rows) | `NGUYEN MINH ANH` (no diacritics, like real bank names) |
| Employee IDs / codes | Obviously fake but realistic: `MNV_000_1234`, `EK2612A4F7` |
| Company / project names | Neutral dummies: Dự án Sao Mai, Công ty ABC, Nhà máy Bình Minh. Never a real client without written OK |
| Amounts, salary, limits | Realistic, round VND: 4.400.000đ, 1.000.000đ, 10.000.000đ. Not someone's real salary |
| Dates | Recent and plausible (e.g. kỳ lương T12, 05/12/2026). Avoid dates that reveal internal schedules |
| Avatars / photos | Initials on Jade (`MA`), or licensed stock / brand photography. Never a colleague's photo |
| Addresses, emails, CCCD numbers, signatures | Remove. Use an obviously fake value only if the layout needs it |

Edit the data in Figma (or in the HTML) and re-export. **Don't blur or black-bar it**: pixelation looks broken
and can sometimes be reversed. Note the change in the hand-off if a real screen was altered.

Money format: Vietnamese thousands dots + `đ` with no space (`1.000.000đ`), `+`/`−` for in/out, success
green only for money coming in. Times as `09:41`, dates as `05/12/2026`.

## When there is no screenshot: build the screen in HTML

Use `assets/templates/screen-starter.html` as the base. It is a 402 × 874 page built only from
`ekko-design-system` tokens with three sample screens (`#home`, `#withdraw`, `#success`) that follow the
current app (Home v5 concept: project picker, Midnight balance card with "Ứng lương", functions grid,
transaction list, tab bar with the centre + button).

- Follow `ekko-design-system` › `components.md` for buttons, inputs, cards and tabs, and `color-usage.md` for
  semantic tokens. Mobile type scale applies (the page is 402 wide, so the DS mobile sizes kick in).
- Keep the app's real structure: status bar 54, 20 side padding, cards r24 on `bg-secondary`, primary
  button lg (48 h, r18) in Payday Blue, one primary action per screen.
- Icons: the DS icon set (`ekko-design-system/assets/icons/`, Stroke style, `currentColor`).
- Text: the same dummy-data rules as above. Write copy the app would really show; don't put marketing
  slogans inside the screen.
- To use it: load it in an `<iframe>` (402 × 874) inside `.screen` (what the templates do), or render it to a
  PNG and treat it as a screenshot:

```bash
python3 scripts/render.py assets/templates/screen-starter.html --fragment home --scale 3 -o home@3x.png   # 1206×2622
```

When you have Figma access (figma-console MCP), you can export a real frame to study its layout, but build
the shipped screen with tokens or use an approved export. Don't commit real exported screens with real data.

## Light / dark

Screens default to light (`data-theme="light"` on `<html>`). For a dark-mode showcase set
`data-theme="dark"` in the screen page only; the composition around it stays on its own background.
`screen-starter.html` uses semantic tokens for surfaces and text, but it was only checked in light mode, and a few
brand fills (the Midnight balance card, the home indicator) are fixed on purpose: review it before shipping dark. Don't
mix a light and a dark screen in one duo/trio unless the slide is about dark mode.

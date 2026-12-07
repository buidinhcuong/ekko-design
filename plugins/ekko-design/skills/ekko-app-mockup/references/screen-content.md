# Screen content: real screens only

## The rule

Mockups show **the real Ekko app**, nothing else. The screens come from the design file **Ekko Screens.fig**
(exported at 3×) and live in `assets/screens/<flow>/<name>--<node-id>.webp`. The index is `real-screens.md`; the
data behind it is `assets/screens/catalog.json`.

- **Never invent UI.** Don't draw, build or rebuild a screen in HTML, canvas, SVG, Figma or with an image model,
  and don't add anything to a real screen: no cards, toasts, badges, banners, buttons, icons, labels or text that
  the screen doesn't already have. A layout that "needs" a screen the app doesn't have is a brief problem: tell the
  user and offer the closest real screen.
- **Never edit UI.** Don't recolour, restyle, re-word, move or hide anything inside a screen. The **only** allowed
  change is the salary-advance fee and the net amount that follows from it (below).
- **Never use a screen that shows "Khoản phải trả".** The two that did (`1:103575` Xác nhận yêu cầu ứng lương,
  `1:104884` chi tiết chuyển tiền thành công) were removed from the skill; they're listed under "Không dùng" in
  `real-screens.md`. Don't take them from the Figma file either. Use `ung-luong-co-phi/ung-luong--2-302302` (with a
  fee) or `ung-luong/ung-luong--1-103581` (fee waived) to show the confirm step.
- **Callouts are crops.** To pull a moment out of the phone (the limit card, the success header), crop that region
  of a real screen with `.float-crop` and scale it 1.2–1.3×. Don't redraw it.
- **A screenshot the user gives you** may be used as it is (`.screen > img`), with the same rules: no edits other
  than the fee. Screenshots from real accounts (real names, bank accounts, salaries) are not for public work:
  ask for the design export instead of blurring.

## Choosing screens

Open `real-screens.md`, find the flow (HOME, ỨNG LƯƠNG, LỊCH SỬ, THANH TOÁN, PHIẾU LƯƠNG…) and pick by the
"Shows" column. Good defaults:

| Story | Screens (file) |
|---|---|
| Home with the limit | `home/home-49--1-102625` (limit 3.000.000đ, functions), `home/home-43--1-102571` (limit detail open) |
| Ask for an advance (with a fee) | `ung-luong-co-phi/ung-luong--2-302287` (1.000.000đ chosen, fee row, no promotion, Tiếp tục) |
| Confirm (with a fee) | `ung-luong-co-phi/ung-luong--2-302302` (account, amount, fee, net, no promotion) |
| Success (with a fee) | `ung-luong-co-phi/ung-luong--2-302313` (Ứng lương thành công) |
| The same flow with the 100% fee promotion | `ung-luong/ung-luong--1-103556` → `ung-luong/ung-luong--1-103581` → `ung-luong/ung-luong--1-103593` |
| History | `lich-su/history--1-104868` (list), `lich-su/history--1-104879` (detail) |
| Payslip | `phieu-luong/history--1-217019` (list), `phieu-luong/history--1-217037` (detail) |
| Timesheet | `bang-cham-cong/bang-cham-cong--1-105202` |
| Bill payment | `thanh-toan/thanh-toan--2-297793` (hub), `thanh-toan/thanh-toan--2-298449` (success) |
| First run | `on-boarding/on-boarding-1--1-39397`, `register/register-43--1-43975`, `new-otp-ui/auto-detect-otp--1-102088` |

Flags in the index:
- `lorem`: the design still has placeholder text. Don't use it in anything people will see.
- `company:…`: the screen shows a real client's name (Ecopark, Perfetti Van Melle, Vinaconex). Only with the
  user's OK, and never in public marketing.
- `dialog-over`: a dialog dims the screen.
- `money`: the fee and net amount can be changed.

Show flows in the order a user goes through them (left → right, back → front).

## Placing screens

- `<div class="screen" data-real="<file>"></div>` inside the phone (`mockup.css`), with `../screens/screens.js` and
  `../screens/real-screen.js` loaded. The screen is **cover-fitted, never stretched**: the design frames are 390 × 844 pt
  (a few are 402 × 874), the phone screen box is 404 × 876, so a 390-pt screen is scaled up about 3.8% and loses under 1 pt on each side.
- Tall frames (scrolling screens such as `home/home-01--1-102391`, 390 × 1499) keep the **top** by default;
  `data-align="center|bottom"` shows another part. The status bar (Status Bar/Pro, `assets/frames/status-bar-pro.svg`)
  stays pinned at the top in every case: `real-screen.js` puts it over the screen's own bar (47 pt on 390-pt frames,
  59 on 402-pt ones; `bar` in `screens.js`), with white glyphs on dark screens (`dark`).
- In Figma, Slides or Keynote, place the WebP under the frame PNG (frame at 448 × 914) at x 22, y 19, 404 × 876 (cover), radius 52,
  then add the status bar on top (SKILL.md, route C).
- The composer (`mockup-composer.html`) starts with two real screens; drop the WebPs from `assets/screens/` into it.

## Changing the fee (the only allowed edit)

The salary-advance fee (phí giao dịch) and the net amount (tổng thực nhận) are **flexible**: set them to whatever the
brief needs. Everything else on the screen is not: the UI, the labels, the layout, the colours and the other numbers
stay exactly as exported.

Screens flagged `money` in the index can show a different fee. Pass the new values as JSON:

```html
<div class="screen" data-real="ung-luong-co-phi/ung-luong--2-302302"
     data-money='{"fee":"15.000đ","net":"985.000đ"}'></div>
```

**Use the ỨNG LƯƠNG Có phí screens (`ung-luong-co-phi/…`) when the mockup shows a fee.** They have no promotion
badge, so any fee reads correctly. The Có khuyến mãi screens (`ung-luong/…`) carry the `100%PHIGIAODICH` badge and a
struck-through fee: use them only for a fully waived fee.

| Key | On screen | Notes |
|---|---|---|
| `amount` | Số tiền | The advance itself. Change only if the user asks |
| `fee_original` | the struck-through fee next to *Phí giao dịch* | The fee before a promotion |
| `fee` | the fee the user pays (black, right of the row) | `0đ` on screens with the 100% promotion badge |
| `net` | **Tổng thực nhận** | Recalculate: `net = amount − fee` |

- Every value must add up on the screen and across the screens of one mockup (same amount, same fee). Format money
  as `1.000.000đ` (`EkkoRealScreens.vnd(985000)` → `985.000đ`).
- `real-screen.js` covers the old number with the screen's own background and writes the new one in the screen's
  font (Bricolage Grotesque, opsz 14), size, colour and alignment, measured from the Figma file. The fee row stays
  right-aligned with its 12 pt gap. Keys a screen doesn't have are ignored with a console warning.
- The promotion badge (`100%PHIGIAODICH`) is UI and stays. If the new fee isn't fully waived, the screen still says
  it is: use the matching Có phí screen instead (`ung-luong-co-phi/…`).
- Bill-payment screens (THANH TOÁN) show a bill fee and "Tổng tiền phải trả", not the advance fee: don't change them.
- Look at the rendered PNG at 100%: the new digits must sit on the same baseline as the label.

## Updating the screens

When the design file changes: open it in Figma, set a 3× PNG export with suffix `__<flow>__<node-id>` on every
screen (or select the frames and export), export to a folder, add any new screen to `assets/screens/catalog.json`
(not the ones under `excluded`), take the money fields' position, size and colour from the Figma text nodes, then run
the script. A frame duplicated in Figma keeps the original's export suffix (Figma then names the files `…-1.png`, or
two files share one suffix): give each copy's catalog entry an `"export": "<file name without .png>"`, as the Có phí
screens have. The script lists exports that aren't in the catalog.

```bash
python3 scripts/import_screens.py ~/Downloads/ekko-screens   # convert to WebP, measure money fields, rebuild the index
python3 scripts/import_screens.py --measure                  # only re-measure after editing catalog.json
```

The script warns when a money field has no visible text (a hidden row) and skips it.

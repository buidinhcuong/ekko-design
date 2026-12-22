# Screen content: real screens only

## The rule

Mockups show **the real Ekko app**, nothing else. The screens come from the Figma file
*🌊 Ekko - User Interface*, page *UI Version 2.0* (exported at 3×; THANH TOÁN from an earlier export) and live in `assets/screens/<flow>/<name>--<node-id>.webp`. The index is `real-screens.md`; the
data behind it is `assets/screens/catalog.json`.

- **Never invent UI.** Don't draw, build or rebuild a screen in HTML, canvas, SVG, Figma or with an image model,
  and don't add anything to a real screen: no cards, toasts, badges, banners, buttons, icons, labels or text that
  the screen doesn't already have. A layout that "needs" a screen the app doesn't have is a brief problem: tell the
  user and offer the closest real screen.
- **Never edit UI.** Don't recolour, restyle, re-word, move or hide anything inside a screen. The **only** allowed
  change is the salary-advance fee and the net amount that follows from it (below).
- **Never use a screen that shows "Khoản phải trả".** They are left out of the skill and listed under
  "Không dùng" in `real-screens.md`. Don't take them from the Figma file either (it has a whole section of them). Use
  `ung-luong/ung-luong--15664-56721` to show the confirm step.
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
| Home with the limit | `home/home-49--21692-90086` (limit 3.000.000đ, functions), `home/home-43--17671-45667` (limit detail open) |
| Ask for an advance | `ung-luong/ung-luong--16448-65450` (1.000.000đ chosen, fee 20.000đ, no promotion, Tiếp tục) |
| Confirm | `ung-luong/ung-luong--15664-56721` (account, amount, fee 20.000đ, net 980.000đ) |
| Success | `ung-luong/ung-luong--20960-52697` (Ứng lương thành công) |
| Request with the fee fully waived by a promotion | `show-promotions-card/ung-luong--23915-73079` (10.000đ struck through, 0đ, net 1.000.000đ) |
| Paying the fee first, by QR | `ung-luong-tra-phi-truoc/thanh-toan-phi--17532-52237` → `ung-luong-tra-phi-truoc/da-thanh-toan-phi--17532-52876` → `ung-luong-tra-phi-truoc/ung-luong--17532-53777` |
| **Ekko Later** (get the money after 3 days, lower fee) | `ekko-later/ung-luong--24402-181745` (fast: 20.000đ fee) → `ekko-later/chon-thoi-gian-nhan--24402-184835` (Ekko tiêu chuẩn chosen) → `ekko-later/ung-luong--24402-178429` (fee 5.000đ, net 995.000đ) → `ekko-later/ung-luong--24402-178452` (confirm) → `ekko-later/ung-luong--24402-178496` (Tạm ứng đang về!) |
| Ekko Later: follow or cancel the pending advance | `ekko-later/home--24402-184658` (can still cancel), `ekko-later/home--24402-184692` (past the deadline), `ekko-later/thanh-toan--24402-178562` (Chờ nhận tab), `ekko-later/xac-nhan-huy--24402-181767` (cancel sheet) |
| History | `lich-su/history--11760-44940` (list), `lich-su/history--11760-46872` (detail) |
| Payslip | `phieu-luong/history--11816-46651` (list), `phieu-luong/history--11816-47998` (detail) |
| Timesheet | `bang-cham-cong/bang-cham-cong--20673-52762` |
| Bill payment | `thanh-toan/thanh-toan--2-297793` (hub), `thanh-toan/thanh-toan--2-298449` (success) |
| First run | `on-boarding/on-boarding-1--11754-36107`, `register/register-136--24131-420237`, `new-otp-ui/auto-detect-otp--23626-68210` |

Flags in the index:
- `lorem`: the design still has placeholder text. Don't use it in anything people will see.
- `company:…`: the screen shows a real client's name (Ecopark, Friwo, Manpower). Only with the
  user's OK, and never in public marketing.
- `dialog-over`: a dialog dims the screen.
- `số-lệch`: the amounts don't add up in the design file. Don't show them as they are; pick another screen, or correct
  the fee and net with `data-money` where the screen has the `money` flag. Now only
  `ung-luong-tra-phi-truoc/ung-luong--17532-51029`: show it with `data-money='{"fee_original":"20.000đ","fee":"10.000đ"}'`.
- `nút-lệch`: a button in the design file doesn't fit the state the screen shows. Don't use it in anything people will see.
  Now only `ekko-later/history--24402-178688` (success, but still offers to cancel). For success use
  `lich-su/history--11760-46872`.
- `money`: the fee and net amount can be changed. In EKKO LATER, home and history cards repeat the net
  amount and have no `money` flag: if you change the fee, don't mix them with the changed screens.

Show flows in the order a user goes through them (left → right, back → front).

## Placing screens

- `<div class="screen" data-real="<file>"></div>` inside the phone (`mockup.css`), with `../screens/screens.js` and
  `../screens/real-screen.js` loaded. The screen is **cover-fitted, never stretched**: the design frames are 402 × 874 pt
  (THANH TOÁN: 390 × 844), the phone screen box is 404 × 876, so a 402-pt screen fits almost 1:1 and a
  390-pt one is scaled up about 3.8%.
- Tall frames (scrolling screens such as `home/home-01--11758-36528`, 402 pt wide) keep the **top** by default;
  `data-align="center|bottom"` shows another part. The status bar (Status Bar/Pro, `assets/frames/status-bar-pro.svg`)
  stays pinned at the top in every case: `real-screen.js` puts it over the screen's own bar (62 pt on 402-pt frames,
  47 on 390-pt ones; `bar` in `screens.js`), with white glyphs on dark screens (`dark`).
- In Figma, Slides or Keynote, place the WebP under the frame PNG (frame at 448 × 914) at x 22, y 19, 404 × 876 (cover), radius 52,
  then add the status bar on top (SKILL.md, route D).
- The composer (`mockup-composer.html`) starts with two real screens; drop the WebPs from `assets/screens/` into it.

## Changing the fee (the only allowed edit)

The salary-advance fee (phí giao dịch) and the net amount (tổng thực nhận) are **flexible**: set them to whatever the
brief needs. Everything else on the screen is not: the UI, the labels, the layout, the colours and the other numbers
stay exactly as exported.

Screens flagged `money` in the index can show a different fee. Pass the new values as JSON:

```html
<div class="screen" data-real="ung-luong/ung-luong--15664-56721"
     data-money='{"fee":"15.000đ","net":"985.000đ"}'></div>
```

**Use the ỨNG LƯƠNG screens (`ung-luong/…`).** They show a 20.000đ fee and no promotion badge, so any fee reads
correctly, including `0đ` (then net = amount). The promotion screens (`show-promotions-card/…`) carry a promotion badge and
a struck-through fee: use them only for a fully waived fee.

| Key | On screen | Notes |
|---|---|---|
| `amount` | Số tiền | The advance itself. Change only if the user asks |
| `fee_original` | the struck-through fee next to *Phí giao dịch* | The fee before a promotion |
| `fee` | the fee the user pays (black, right of the row) | `0đ` when the fee is waived |
| `net` | **Tổng thực nhận** | Recalculate: `net = amount − fee` |

- Every value must add up on the screen and across the screens of one mockup (same amount, same fee). Format money
  as `1.000.000đ` (`EkkoRealScreens.vnd(985000)` → `985.000đ`).
- `real-screen.js` covers the old number with the screen's own background and writes the new one in the screen's
  font (Bricolage Grotesque, opsz 14), size, colour and alignment, measured from the Figma file. The fee row stays
  right-aligned with its 12 pt gap. Keys a screen doesn't have are ignored with a console warning.
- A promotion badge is UI and stays. If the new fee isn't fully waived, use the matching `ung-luong/…` screen instead.
- Bill-payment screens (THANH TOÁN) show a bill fee and "Tổng tiền phải trả", not the advance fee: don't change them.
- Look at the rendered PNG at 100%: the new digits must sit on the same baseline as the label.

## Updating the screens

When the design file changes: open it in Figma, export every screen as a 3× PNG named
after its node id (`15664-56721.png`) or with the suffix `__<flow>__<node-id>`, to one folder, add any new screen to `assets/screens/catalog.json`
(not the ones under `excluded`), take the money fields' position, size and colour from the Figma text nodes, then run
the script. A frame duplicated in Figma keeps the original's export suffix (Figma then names the files `…-1.png`, or
two files share one suffix): give each copy's catalog entry an `"export": "<file name without .png>"`. The script lists exports that aren't in the catalog, and keeps the current picture of a
screen that has no new export.

```bash
python3 scripts/import_screens.py ~/Downloads/ekko-screens   # convert to WebP, measure money fields, rebuild the index
python3 scripts/import_screens.py --measure                  # only re-measure after editing catalog.json
```

The script warns when a money field has no visible text (a hidden row) and skips it.

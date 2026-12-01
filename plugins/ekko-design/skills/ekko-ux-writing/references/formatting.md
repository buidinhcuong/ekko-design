# Formatting rules

Numbers are the content of a wage app. A worker comparing "1.000.000đ" on the amount screen with
"1,000,000 VND" in the bank SMS should never wonder whether they are the same number. Pick one format per
locale and never vary it inside the product.

## Money (Vietnamese UI)

**Format: `1.000.000đ`**: dot as the thousands separator, lowercase `đ`, no space, no decimals.

Why this one:
- It is what the current app uses on every money screen: amount chips "200.000đ / 500.000đ / 1.000.000đ",
  "Phí giao dịch 25.000đ", "Tổng thực nhận 975.000đ", home "3.000.000đ", notifications "Số tiền ứng là
  1.000.000đ" (Figma "[Ekko UI] - User Interface", pages Ứng lương, Home, Lịch sử, Thông báo; the video screens
  `ul2-amount-filled`, `ul3-confirm`, `ul6-success`; `Video.tsx` project cards).
- The financial-education app formats every amount the same way: `vnd()` in
  `ekko-gdtc/app/public/shared/client.js` outputs `toLocaleString('vi-VN') + 'đ'`.
- `đ` is how Vietnamese people write prices by hand and on receipts, so it reads as everyday money rather than
  as banking text. With no space, the number and unit can't wrap onto two lines.
- `₫` (U+20AB) needs a font fallback in some places and is hard to type. `VND`/`VNĐ` is longer and looks like
  bank output.

| Do | Don't (all seen in current app or marketing) |
|---|---|
| `8.000.000đ` | `8.000.000 VND`, `8.000.000VNĐ`, `12.000.000VNĐ`, `10.000VND`, `3.250.000 ₫`, `3.000.000` + separate "VND" |
| `385.123đ` | `385,123` / `385,123đ` (comma is the decimal mark in Vietnamese) |
| Fee row: `Miễn phí` | `0 VND`, `0đ` in a fee row |
| `tối đa 30.000đ` | `tối đa 30k` in a transactional sentence |

Rules:
- **Sign:** `+1.000.000đ` (money in), `−356.000đ` (money out) with the real minus sign U+2212, no space. Pair the
  sign with an icon or label ("Nhận", "Thanh toán"); color alone is not enough.
- **Compact form, charts and dense chips only:** `6,4 tr`, `10 tr`, `400k` (as on the new home: "6,4 / 10 triệu",
  "+400k"). One decimal max, comma decimal. Never in a confirmation, receipt, notification or SMS. Pick one
  per chart: the current home axis mixes "6tr" and "0đ"; write `6 tr … 0`.
- **Amount in words** (only where a legal/payment receipt expects it): "Ba trăm tám mươi lăm nghìn một trăm hai
  mươi ba đồng", sentence case, no space before the closing parenthesis.
- **Input fields:** format as the user types (`1.000.000`), put `đ` as a fixed suffix (Input addon), use
  `inputmode="numeric"`. Accept pasted values with spaces, commas or dots and normalise them.
- **Tabular figures** in lists and tables (`font-variant-numeric: tabular-nums`) so columns line up.
- **Screen readers:** expose "1.000.000 đồng" as the accessible name. Some Vietnamese TTS voices read "đ" as the
  letter "đê".

**English UI:** `1,000,000 VND`: comma thousands, space, ISO code after the number (matches how Vietnamese
banks write English SMS, e.g. "+975,000 VND"). Currency never converts with language. **Proposed:** the
financial-education app currently prints `1,000,000đ` in English. Confirm which way to go.

## Numbers and percent

| | Vietnamese | English |
|---|---|---|
| Thousands | `12.000` | `12,000` |
| Decimal | `2,5` | `2.5` |
| Percent | `25%` (no space), `2,5%` | `25%`, `2.5%` |
| Ranges | `200.000đ – 10.000.000đ` (en dash, spaced) | `200,000 – 10,000,000 VND` |
| Counts | `16/26 ngày công`, `Đã làm 16/26 ngày công` | `16 of 26 workdays` |

Write numbers as digits in UI ("6 chữ số", "5 phút"); spell them out only in voice-over scripts.

## Dates and times

| What | Vietnamese | English |
|---|---|---|
| Full date | `31/01/2026` (dd/mm/yyyy, zero-padded) | `31 Jan 2026` (avoid `01/31` vs `31/01` confusion) |
| Short date | `20/11` | `20 Nov` |
| Month | `Tháng 01/2026`, "lương tháng 11/2026" | `January 2026` |
| Pay period | `Kỳ lương 01/11 – 30/11` | `Pay period 1–30 Nov` |
| Time | `08:02`, `23:59` (24-hour, zero-padded) | `8:02 AM` (12-hour) |
| Date + time in receipts/lists | `31/01/2026 \| 12:34` (current app pattern) | `31 Jan 2026, 12:34 PM` |
| Date + time in a sentence | "lúc 12:34 ngày 31/01/2026" | "at 12:34 PM on 31 Jan 2026" |
| Relative | `Hôm nay`, `Hôm qua`, `2 giờ trước`, `1 phút trước` | `Today`, `Yesterday`, `2 hours ago` |
| Weekday | `Thứ 5, 20/11`; short `T2 … T7, CN` | `Thu, 20 Nov`; `Mon … Sun` |
| Duration | `5 giờ 12 phút` (short: `5g 12p` only in tight UI) | `5 h 12 min` |

- Order is always date then time in Vietnamese lists. The policy screen's reversed "12:45 | 20/02/2026" is
  an inconsistency.
- **Month vs weekday:** `T7` means Saturday in the week strip. Don't use `T 7` for July on chart axes; use
  `Th7` or `07/26` (**Proposed**).
- Show times in Vietnam time (UTC+7). When a deadline matters, give the time: "trước 23:59 ngày 31/01/2026".

## Phone numbers, IDs and codes

- **Mobile:** `0912 345 678` (4-3-3, spaces). Input fields accept any spacing and strip it.
- **Hotline:** `028 9999 9582` (area code + 4 + 4, spaces). The app currently writes it three ways
  (`028.9999.9582`, `02899999582`, `028 99999 582`). Dots look like a money amount, so use spaces. Make it a
  `tel:02899999582` link.
- **Masking:** show the last 4 digits only: `VCB ••6666`, `0912 ••• 678`. Never show a full account number or
  citizen ID in notifications, SMS or lock-screen previews.
- **Codes** (request IDs, vouchers) in uppercase monospace-like style with a copy button: `ECT0000001`.
  Voucher names are labels for people, not codes: write "Giảm 25% phí giao dịch" rather than "25%PHIGIAODICH".
- **Bank account holder names** stay as the bank returns them (uppercase, no diacritics): `NGUYEN VAN A`. That
  is the one place uppercase without diacritics is correct, since it must match the bank record.

## Capitalization

- **Vietnamese UI uses sentence case** everywhere: titles, buttons, tabs, menu items. Capitalize only the first
  word and proper nouns: "Xác nhận yêu cầu ứng lương", "Về trang chủ", "Lịch sử giao dịch".
- Proper nouns: Ekko, Face ID, Zalo, App Store, Google Play, Vietcombank, "Chính sách và Điều khoản"
  (document name). Departments and roles are not proper nouns: "bộ phận nhân sự", not "Phòng Nhân Sự".
- **Brand name in text: "Ekko"**, always. Never "EKKO" (current FAQ and terms do this) and never "ekko" in
  running text. The lowercase "ekko" exists only as the logo wordmark, which is an image. Don't retype it as
  text (see `ekko-design-system` → logo rules).
- No ALL CAPS sentences. Uppercase is allowed only for short category eyebrows ("CHÍNH SÁCH"), with
  `text-transform` so screen readers get normal case.
- **English UI:** sentence case too ("Get paid early", "Transaction history"). No Title Case Buttons.

## Punctuation

- **Titles and buttons:** no full stop. No "!" on neutral titles ("Xác thực số điện thoại", not "Xác thực số
  điện thoại!"). A question title ends with "?" ("Quên mật khẩu?").
- **Exclamation marks:** at most one per screen, and only for real good news ("Ứng lương thành công!"). Never on
  errors, warnings or instructions.
- **Body, helper text, toasts:** full sentences end with a full stop. Fragments (labels, chips) don't.
- **Separators:** `·` (middle dot, spaced) between meta items: "Hôm nay · 20/11". Use ` | ` only in the receipt
  date-time pattern and the bank account line "VCB | ••6666 | NGUYEN VAN A".
- **Dashes:** en dash `–` with spaces for ranges and breaks; never a hyphen for ranges.
- **Quotes:** curly “ ” in Vietnamese and English copy ("Tìm “Ekko” trên App Store"). Use them to name a
  button the user must tap: Chọn “Tiếp tục”.
- **Space before punctuation:** none ("bạn?" not "bạn ?"). One space after commas and colons. Write
  "tỉnh/thành phố" with no spaces around the slash.
- Ellipsis `…` only for truncation or a loading verb ("Đang xử lý…").

## Diacritics and spelling

- **Never strip Vietnamese diacritics** in the app, push notifications, emails, PDFs or the HR portal. Without
  marks, words become ambiguous ("ung luong", "tien", "phi") and look like a scam message.
- Exceptions dictated by external systems: bank transfer memos (`Ekko ung luong cho ban`), bank account holder
  names, and SMS where the provider forces non-Unicode (see `notifications.md`). Write those so they still
  read unambiguously.
- **One tone-mark style:** the new style, as most of the current app already uses: "hóa đơn", "xóa", "hủy",
  "khóa", "tích lũy", "tùy". Not "hoá", "xoá", "huỷ", "khoá", "luỹ" (the new home and the financial-education app
  mix both). **Confirm** with the team, then apply everywhere.
- Use NFC-normalized Unicode (precomposed characters). Decomposed text breaks search and sometimes rendering.
- Known misspellings in current copy: "chính sác" → chính xác, "Tiết kiện" → Tiết kiệm, "Hạn ức" → Hạn mức,
  "ảnh hướng" → ảnh hưởng, "đầu từ" → đầu tư, "cập nhập" → cập nhật.

## English locale conventions

- Same voice: plain, warm, active, "you".
- Sentence case, US spelling, contractions are fine ("You'll get"), Oxford comma optional (be consistent).
- Don't translate word for word. Write the English line from the meaning and keep it about as long as the
  Vietnamese one, so layouts work in both.
- Units: `5 min`, `24/7`, dates `31 Jan 2026`, money `1,000,000 VND`.
- Keep Vietnamese proper names (company, bank, province) as they are, with diacritics.

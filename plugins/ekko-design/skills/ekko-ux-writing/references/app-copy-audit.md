# Known issues in current app copy

An audit of the shipped/design copy in Figma "[Ekko UI] - User Interface" (pages "✦ User Interface",
"New login & Sign up", "Home - New concept", "Thanh toán", "Appstore"; snapshot 12/2026) plus the how-to videos
and the 16:9 app banner. Use it as a fix list, and so you don't copy these patterns into new screens.
Re-run the audit when the Figma file changes (see "How to re-audit" below).

## Terminology

| Issue | Where | Fix |
|---|---|---|
| "Tạm ứng lương" vs "Ứng lương" for the same thing | Home recent transactions, notification titles | "Ứng lương" everywhere in worker UI |
| "Rút lương", "Lương có thể rút" | Marketing banner (ekko-banner-app), DS `components.md` button example | Product: "Ứng lương", "Hạn mức khả dụng". Marketing: confirm |
| "mật khẩu OTP" | OTP screen helper (Register, Auto detect OTP) | "mã OTP" |
| "Gửi lại OTP!" vs "Gửi lại mã OTP" | Register vs Auto detect OTP | "Gửi lại mã OTP" |
| "Phí dịch vụ" (FAQ) vs "Phí giao dịch" (UI) | FAQ answer on interest | "Phí giao dịch" |
| "Hạn mức còn lại" / "Hạn mức khả dụng" / "Có thể ứng ngay" | Thanh toán card / Home / Home - New concept | Pick one for the hero: "Hạn mức khả dụng" (current) or "Có thể ứng ngay" (new). Keep "còn lại" for lists |
| "Quý khách" | Thanh toán (bill payment) | "bạn" |
| "nợ cước" | Thanh toán error | "không có hóa đơn cần thanh toán" |
| "Kỳ lương T11", chart "T 7…T 12" | Home - New concept, Home chart | "Kỳ lương tháng 11"; month axis "Th7" (T7 = Saturday) |
| "HSD: 31/01/2026" | Voucher list | "Hạn dùng đến 31/01/2026" |
| Voucher titles "25%PHIGIAODICH" | Voucher list | Show the human name: "Giảm 25% phí giao dịch" (code in small caps below, if needed) |
| Payslip "Truy thu tạm ứng" | Phiếu lương | Employer payroll label; if Ekko renders it: "Khấu trừ tiền ứng lương" (confirm) |

## Formatting

| Issue | Where | Fix |
|---|---|---|
| Money "0 VND", "8.000.000 VND", "12.000.000VNĐ", "10.000VND", "3.000.000" + "VND" | Fee row, project switcher, Thanh toán card | `8.000.000đ`; fee 0 → "Miễn phí" |
| "385,123" / "385,123đ" (comma thousands) | Thanh toán amount | `385.123đ` |
| "6tr", "4tr", "0đ" mixed on one axis; "6,4 tr" elsewhere | Home chart, New concept | One compact style: `6 tr`, `6,4 tr` |
| "tối đa 30k" in voucher text | Voucher list | `tối đa 30.000đ` |
| Hotline as `028.9999.9582`, `02899999582`, `028 99999 582` | Login, FAQ, video outros | `028 9999 9582` |
| Mobile number written both unspaced and as `0xxx xxx xxx` | Logout dialog vs First Login | `0912 345 678` style; mask in dialogs |
| Policy date "12:45 \| 20/02/2026" (time first) | Chính sách và điều khoản | `20/02/2026 \| 12:45` |
| Mixed tone-mark style: "hoá đơn", "tích luỹ" vs "Hóa đơn", "Xóa", "khóa" | New concept vs rest | New style: hóa, xóa, khóa, lũy (confirm) |
| Pay period example "01/02 - 28/01" | Phiếu lương list | Typo → `01/02 – 28/02` (en dash) |

## Brand name and capitalization

| Issue | Where | Fix |
|---|---|---|
| "EKKO" in running text | Terms consent line, FAQ answers | "Ekko" |
| "Chính sách và Điều khoản" / "Chính sách và điều khoản" / "Chính sách & Điều khoản" | Register, title bar, new login | "Chính sách và Điều khoản" |
| "Phòng Nhân Sự", "bộ phận Nhân sự" | FAQ | "bộ phận nhân sự" |
| "Số Căn cước Công dân" | First Login | "Số căn cước công dân (CCCD)" |

## Punctuation and tone

| Issue | Where | Fix |
|---|---|---|
| "!" on neutral titles: "Xin chào!", "Xác thực số điện thoại!", "Thiết lập mật khẩu!", "Quên mật khẩu!" | Register, Forgot password | No "!"; "Quên mật khẩu?" |
| "!" on bad news: "Ứng lương thất bại!", "Chuyển tiền thất bại!", "Giao dịch chờ xử lý!", "… không được phê duyệt!" | Lịch sử, Thông báo | See `patterns.md` status table |
| FAQ questions missing "?" ("Tôi có cần trả lãi suất … không") | FAQ | Add "?" |
| "Bạn muốn ứng lương để?" | Purpose picker | "Bạn ứng lương để làm gì?" (optional) |
| "Bạn có chắc chắn muốn đăng xuất khỏi tài khoản [số điện thoại đầy đủ]?" | Logout dialog | "Đăng xuất khỏi Ekko?" + consequence |
| Long notification bodies repeating "Bạn đã thực hiện yêu cầu … số ECT… thành công!" | Thông báo | `notifications.md` templates |
| "(Ba trăm … đồng )": space before ")" | Thanh toán | Remove the space |

## Spelling

"chưa chính sác" → chính xác · "Tiết kiện & Đầu tư" → Tiết kiệm & đầu tư · "Hạn ức đã cấp" → Hạn mức đã cấp ·
"ảnh hướng" → ảnh hưởng · "đầu từ" → đầu tư · "cập nhập" → cập nhật.

## Good patterns to keep

- "Tối thiểu 200.000đ" helper under the amount.
- Fee, promo and "Tổng thực nhận" shown before "Tiếp tục", and again on the confirmation.
- "Tiền ứng sẽ tự động trừ vào kỳ lương tiếp theo" (make it specific, see `patterns.md`).
- "Không chia sẻ mã này với bất kỳ ai" on the OTP screen.
- The new home's empty states and "Cách tính hạn mức" sheet, which explain with the user's own numbers.
- FAQ: "Ekko không phải là dịch vụ cho vay tài chính…" (fix the spelling of "ảnh hưởng" and "EKKO").

## How to re-audit

With the figma-console MCP connected and the file open (read only):

```js
await figma.loadAllPagesAsync();
const p = figma.root.children.find(x => x.name === '✦ User Interface');
const m = new Map();
for (const t of p.findAllWithCriteria({ types: ['TEXT'] })) {
  const s = t.characters.trim(); if (!s || s.length > 300) continue;
  let f = t; while (f.parent && f.parent.type !== 'PAGE') f = f.parent;
  if (!m.has(s)) m.set(s, f.name);
}
return [...m].map(([s, f]) => f + ' :: ' + s).join('\n');
```

Save the output as a text file and run `python3 scripts/lint_copy.py <file>` on it.

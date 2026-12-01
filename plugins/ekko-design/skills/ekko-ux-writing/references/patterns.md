# Copy patterns by component

Each pattern gives a template, Vietnamese/English examples and a length budget. Component names, sizes and
type styles come from `ekko-design-system/references/components.md`.

## Length budgets

Character counts include spaces and are for Vietnamese (English is usually 10–20% shorter). They come from the
component sizes on a 390pt-wide phone with 20pt side margins and Bricolage Grotesque at the DS type sizes.
They are budgets, not targets: shorter is better. If copy doesn't fit, rewrite it; don't shrink the font
or truncate meaning.

| Component (DS spec) | Max | Notes |
|---|---|---|
| Button xl/lg, full width (56/48h, `text-lg`/`text-md`) | 24 | Primary CTA pinned at the bottom of mobile screens. Aim for 1–3 words |
| Button md (40h, `text-sm`) | 20 | Web/dashboard default |
| Button sm (32h, `text-sm`) | 14 | Table rows, toolbars |
| Two buttons side by side (dialog, mobile) | 12 each | e.g. "Hủy" / "Đăng xuất" |
| Icon-only button | 0 visible | Needs an accessible label (≤ 30) |
| Text link | 30 | "Xem chi tiết hạn mức", "Quên mật khẩu?" |
| Screen title (top bar, one line with back button) | 28 | "Xác nhận yêu cầu ứng lương" = 26 |
| Bottom tab label | 10 | "Trang chủ", "Lịch sử", "Học tập", "Cá nhân" |
| Shortcut/feature label under icon | 2 × 10 | Wraps to 2 lines max: "Giới thiệu / bạn bè" |
| Underlined / squared tab | 16 | — |
| Badge sm/md | 16 | Status: "Thành công", "Đang xử lý" |
| Input label | 30 | — |
| Placeholder | 30 | Example of the format, never the only instruction |
| Helper / error text (`text-sm`) | 100 | One or two short sentences |
| Toast title / description | 40 / 90 | Transient: one idea |
| Alert title / description | 50 / 140 | Persistent: can carry an action |
| Dialog title (`display-xs`) / body | 40 / 160 | Title fits 2 lines max |
| Empty-state title / description | 40 / 100 | Plus one CTA |
| Table header (`text-xs/Medium`) | 20 | — |
| KPI label | 30 | — |
| Push title / body | 40 / 110 | See `notifications.md` |
| SMS | 70 Unicode / 160 non-accented | One segment. See `notifications.md` |

## Buttons and CTAs

**Template:** `[Verb] [object]`, sentence case, no punctuation. The label says what happens when you tap it.

| Do | Don't | Why |
|---|---|---|
| Ứng lương | Bắt đầu, OK | Name the action |
| Xác nhận | Đồng ý và tiếp tục giao dịch ứng lương | Short; the screen title already gives context |
| Gửi lại mã OTP | Gửi lại OTP! | Full term, no "!" |
| Gọi tổng đài | Liên hệ | Say how |
| Về trang chủ | Trang chủ | Verb-first, so it reads as an action, not a tab |
| Thử lại | Retry | Vietnamese word exists |

- **One primary (Brand) button per screen.** Its verb should match the screen title: screen "Xác nhận yêu cầu
  ứng lương" → button "Xác nhận".
- **Destructive actions name the consequence:** "Xóa tài khoản", "Đăng xuất". Pair them with a neutral
  "Hủy". Never "Có" / "Không" on their own.
- **Disabled buttons need a reason nearby** ("Nhập số tiền từ 200.000đ" under the field), not silence.
- Countdown in a link: `Gửi lại mã sau 59 giây` → then `Gửi lại mã OTP`. Don't use "(59s) Gửi lại mã OTP".
- English: "Get paid early", "Confirm", "Resend code", "Back to home", "Try again".

## Form labels, placeholders, helper text

**Label:** a noun phrase naming the data ("Số điện thoại", "Số tiền", "Mã nhân viên"). Required fields get the
DS red `*`. Mark optional fields in the label instead: "Tên công ty (không bắt buộc)".

**Placeholder:** an example or short hint, never the label itself (it disappears when the user types):
`VD: 0912 345 678`, `Nhập mã nhân viên`. The current "Nhập tên công ty (Không bắt buộc)" placeholder hides the
"optional" note as soon as you type, so move it to the label.

**Helper text:** the rule the user needs *before* they make a mistake: "Tối thiểu 200.000đ",
"Dùng số điện thoại bạn đã đăng ký với công ty", "Mật khẩu gồm 6 chữ số".

**Choices:** radios/options are parallel noun phrases: "Qua tin nhắn SMS" / "Qua Zalo".

## Validation and error messages

**Template:** `[What happened]. [How to fix it / what happens next].` Write it in plain words, put no blame on
the user, and include a code only as a support reference at the end.

| Situation | Before (current app) | After |
|---|---|---|
| Wrong passcode | Mật khẩu không chính xác, bạn còn 4 lần nhập. Nhập sai quá số lần giới hạn, tài khoản sẽ bị khóa trong 24h. | Mật khẩu chưa đúng. Bạn còn 4 lần thử, sau đó tài khoản tạm khóa 24 giờ. |
| Passcodes don't match | Mật khẩu xác nhận chưa đúng, vui lòng thử lại! | Hai mật khẩu chưa khớp. Nhập lại mật khẩu ở ô thứ hai. |
| Wrong OTP | OTP không đúng, vui lòng thử lại! | Mã OTP chưa đúng. Kiểm tra tin nhắn mới nhất rồi nhập lại. |
| Phone not found | Ekko chưa tìm thấy bạn. Vui lòng nhập thông tin để chúng tôi hỗ trợ bạn. | Ekko chưa tìm thấy số điện thoại này trong danh sách của công ty bạn. Nhập thêm thông tin để Ekko kiểm tra giúp bạn. |
| Bill already paid | Mã khách hàng không còn nợ cước. Quý khách vui lòng kiểm tra lại | Mã khách hàng này hiện không có hóa đơn cần thanh toán. |
| Amount too low | (blank) | Số tiền tối thiểu là 200.000đ. |
| Amount over limit | — | Bạn có thể ứng tối đa 3.000.000đ lúc này. |
| No network | — | Chưa kết nối được. Kiểm tra mạng rồi thử lại. |
| Server error | Lỗi hệ thống (500) | Ekko đang gặp sự cố, bạn thử lại sau ít phút nhé. Mã hỗ trợ: ECT0000001 |
| Advance failed | Ứng lương thất bại! | Chưa ứng lương được. Tiền chưa bị trừ. Bạn thử lại hoặc gọi tổng đài 028 9999 9582. |

Rules:
- **Inline, next to the field,** as soon as the field loses focus. Don't wait for submit and don't clear what
  the user typed.
- **Say what's true about money.** After a failed advance, say whether money moved ("Tiền chưa bị trừ").
  Anxiety about money is the first thing to resolve.
- No "không hợp lệ" without saying what valid looks like. No raw codes, stack traces or English system text.
- Error text uses `text-error` + an icon (DS input Error state). Never color alone.

## Money confirmation (amount → confirm → passcode)

This is the most important screen in the product. The user must see **every number before they commit**.

**Amount screen** (title "Yêu cầu ứng lương"):
```
Số tiền                         [1.000.000đ]
                                Tối thiểu 200.000đ · Có thể ứng 3.000.000đ
Phí giao dịch                   25.000đ        (or "Miễn phí")
Khuyến mãi                      Chọn khuyến mãi ›   (when applied: −25.000đ)
Tài khoản nhận tiền             VCB | ••6666 | NGUYEN VAN A
Tổng thực nhận                  975.000đ
[Tiếp tục]
```

**Confirmation screen** (title "Xác nhận yêu cầu ứng lương"): bank account → Số tiền → Phí giao dịch →
Khuyến mãi (if any) → **Tổng thực nhận** (largest) → deduction note → button "Xác nhận".

Deduction note template, with the real amount and period:
> Lương kỳ 01/12 – 31/12 sẽ tự động trừ 1.000.000đ (số tiền bạn ứng).

The current "Tiền ứng sẽ tự động trừ vào kỳ lương tiếp theo" is correct but vague. Users ask "trừ bao nhiêu?";
the deduction is the requested amount, not the net amount. **Confirm** with product that the fee is taken
from the payout (1.000.000đ − 25.000đ = 975.000đ received) and not added to the deduction.

Rules:
- Same labels, same order, same numbers on amount, confirm, success, history detail and notification.
- Fee row never disappears. If it's 0, it says "Miễn phí".
- No pre-ticked upsells (tips, "Ủng hộ Ekko") on the amount or confirm screen. Offer them only after success,
  clearly optional.
- Passcode step title: "Nhập mật khẩu để xác nhận". Offer "Dùng Face ID" as the alternative.

## Success states

**Template:** `[Done-statement]!` + `[what happens next]` + one next action.

- Title: "Ứng lương thành công!" (one "!" allowed here).
- Body: "975.000đ đang được chuyển về tài khoản VCB ••6666. Thường mất dưới 5 phút." Only promise times that
  the service level guarantees.
- Next: "Về trang chủ" (primary) · "Xem chi tiết" (link). "Đánh giá ứng dụng" is secondary and optional.
- Receipt rows: Mã yêu cầu (with copy), Thời gian, Số tiền, Phí giao dịch, Tổng thực nhận, deduction note.

## Pending, failed and status labels

| Status | Badge (≤ 16) | Title | Body template |
|---|---|---|---|
| Processing | Đang xử lý | Yêu cầu đang được xử lý | Tiền sẽ về tài khoản của bạn trong ít phút. Ekko sẽ báo bạn khi xong. |
| Waiting for employer | Chờ duyệt | Đang chờ công ty duyệt | Công ty cần duyệt yêu cầu này. Bạn sẽ nhận thông báo khi có kết quả. |
| Success | Thành công | Ứng lương thành công! | (see above) |
| Failed | Không thành công | Chưa ứng lương được | [Reason]. Tiền chưa bị trừ. [Action]. |
| Declined | Không được duyệt | Yêu cầu chưa được duyệt | Công ty chưa duyệt yêu cầu này. Hỏi bộ phận nhân sự nếu bạn cần biết lý do. |
| Amount changed | Đã điều chỉnh | Số tiền ứng đã được điều chỉnh | Công ty đã đổi số tiền thành 500.000đ. Lương kỳ tới sẽ trừ đúng số này. |

Badges use DS colors (Green / Yellow / Red / Grey) **plus** the word. Never color alone.

## Loading

- Under 1 second: no text, spinner only.
- 1–5 seconds: verb + ellipsis: "Đang xử lý…", "Đang gửi mã…", "Đang tải…".
- Over 5 seconds or money in flight: say what's happening and that it's safe: "Đang chuyển tiền… Bạn có thể
  rời màn hình này, Ekko sẽ báo khi xong."
- Skeletons for lists; never "Loading…" in English in the Vietnamese UI.

## Empty states

**Template:** title (what's empty, in a positive or neutral way) + one sentence (why / what will appear) + one CTA
when the user can act. A Newsreader italic word is allowed in the title (DS rule) for marketing moments only.

| Screen | Title | Description | CTA |
|---|---|---|---|
| History | Chưa có giao dịch nào | Khi bạn ứng lương hoặc thanh toán, lịch sử sẽ hiện ở đây. | Ứng lương |
| Timekeeping | Chưa có dữ liệu chấm công | Dữ liệu được đồng bộ từ hệ thống chấm công của công ty sau ca làm đầu tiên. | — |
| Limit = 0 (new pay period) | Hạn mức sẽ có sau ngày công đầu tiên | Mỗi ngày công được ghi nhận sẽ cộng thêm 400.000đ vào hạn mức. | Xem cách tính hạn mức |
| No limit granted | Bạn chưa được cấp hạn mức | Công ty bạn sẽ cấp hạn mức theo quy chế ứng lương. Hỏi bộ phận nhân sự nếu cần. | Gọi tổng đài |
| News | Chưa có tin mới | Tin về chính sách, lương thưởng và quyền lợi người lao động sẽ cập nhật tại đây. | — |
| HR: no requests | Chưa có yêu cầu nào cần duyệt | Yêu cầu ứng lương mới sẽ hiện ở đây. | — |

The first three are the new home's own copy (`UI-new`), which already follows the pattern.

## Confirmation dialogs (non-money)

**Template:** title = the question with the action verb; body = the consequence; buttons = neutral cancel +
action verb.

| Title | Body | Buttons |
|---|---|---|
| Đăng xuất khỏi Ekko? | Bạn sẽ cần mật khẩu để đăng nhập lại trên máy này. | Hủy · Đăng xuất |
| Xóa tài khoản Ekko? | [What is lost]. Thao tác này không hoàn tác được. [What still applies, e.g. an advance already taken is still deducted. Confirm the real rule with product.] | Hủy · Xóa tài khoản (Alert button) |

Avoid "Bạn có chắc chắn muốn…?". It is long and makes the user doubt themselves. Don't show the full phone
number or account in the dialog ("…khỏi tài khoản 09xx…" → mask it or leave it out).

## Onboarding

Three or four slides, each with one benefit: title ≤ 30, body ≤ 110, sentence case. Benefits come before
features, and each slide speaks to "bạn".

| Title | Body |
|---|---|
| Ứng lương linh hoạt | Nhận trước phần lương bạn đã làm, bất cứ lúc nào. Không cần chờ đến cuối tháng. |
| Biết rõ từng đồng | Phí giao dịch hiện rõ trước khi bạn xác nhận. Không lãi suất, không phí ẩn. |
| Tiền về trong ít phút | Tiền chuyển thẳng vào tài khoản ngân hàng của bạn, 24/7. |
| An toàn, bảo mật | Ekko không bao giờ hỏi mật khẩu hay mã OTP của bạn. |

The current onboarding has three headings per slide ("Chủ động tài chính", "Tiết kiệm thông minh",
"Chi tiêu hợp lý"…). One clear title per slide is easier to scan.

First-run explanations (limit, deduction) are one sentence plus a "Xem cách tính" link. Don't put the whole
policy in a modal on first launch.

## Tooltips and explainers

Answer "what is this number?" in one or two sentences, using the user's own numbers:
> Mỗi ngày công đủ ca được cộng 400.000đ vào hạn mức. Tháng 11 bạn có 16 ngày công, tương đương 6.400.000đ.
> Bạn đã ứng 2.000.000đ, nên còn 4.400.000đ có thể ứng ngay.

(This is the new home's "Cách tính hạn mức" sheet, a model to copy.) Avoid formulas such as "Có thể ứng = Đã cấp
− Đã ứng" as the only explanation. Keep them as a secondary line.

## B2B: employer portal / HR dashboard

Audience: HR, payroll and finance staff. Same voice, more precise, outcome-focused (brand rule: B2B speaks to
retention, wellbeing, productivity). No pronoun in UI labels; "anh/chị" in emails and formal letters.

**Page titles and navigation:** nouns, sentence case: "Tổng quan", "Nhân viên", "Yêu cầu ứng lương",
"Đối soát", "Báo cáo", "Quy chế ứng lương", "Cài đặt".

**KPI cards:** label + number + comparison. Label ≤ 30:
- "Tổng tiền đã ứng · Tháng 11/2026" → `425.000.000đ` → "+12% so với tháng 10"
- "Nhân viên đã dùng Ekko" → `312/540` → "58% nhân viên"
- "Yêu cầu chờ duyệt" → `8` → link "Duyệt ngay"

**Tables:** header nouns ≤ 20 ("Nhân viên", "Mã nhân viên", "Số tiền", "Phí", "Thời gian", "Trạng thái");
status column uses the badge set in `glossary.md` §4.

**Approvals:**
- Bulk action bar: "Đã chọn 8 yêu cầu · Duyệt · Từ chối".
- Decline dialog: title "Từ chối 2 yêu cầu?", body "Nhân viên sẽ nhận thông báo yêu cầu chưa được duyệt.",
  optional field "Lý do (nhân viên sẽ thấy)", buttons "Hủy" · "Từ chối".
- Success toast: "Đã duyệt 8 yêu cầu. Tiền sẽ được chuyển cho nhân viên trong ít phút."

**Employee status:** "Đang hoạt động", "Chưa kích hoạt" (hasn't registered), "Tạm khóa", "Đã nghỉ việc".
Explain blocking states in a tooltip: "Chưa kích hoạt: nhân viên chưa đăng ký app Ekko. Gửi lời mời qua SMS."

**Reports:** title states the period: "Báo cáo ứng lương · 01/11/2026 – 30/11/2026". Exports: "Xuất Excel".
Footnotes explain calculation in one line.

**Policy settings:** each setting has a helper sentence with the consequence for workers:
"Tỷ lệ hạn mức: 50% · Nhân viên có thể ứng tối đa 50% lương đã làm trong kỳ."

Words to avoid in B2B too: vay, dư nợ, thu hồi nợ, lãi. Use "khấu trừ lương", "số tiền đã ứng", "đối soát".

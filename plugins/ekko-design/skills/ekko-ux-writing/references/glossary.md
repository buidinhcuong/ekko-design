# Glossary (Vietnamese ↔ English)

One concept = one word, everywhere: app, notifications, SMS, FAQ, HR portal, help videos. When two words exist
for the same thing, users assume there are two things ("Ứng lương" on the button, "Tạm ứng lương" in the
history list: is that a different product?).

**Source tags** say where a term was seen, so the team knows what is already shipped and what is a proposal:

| Tag | Source |
|---|---|
| `UI` | Figma "[Ekko UI] - User Interface", page "✦ User Interface" (current app) |
| `UI-new` | Same file, page "Home - New concept" (newest copy: limits by workday) |
| `Store` | Same file, page "Appstore" (store screenshots) |
| `Video` | App how-to video (Video HDSD: `shots.ts`, recreated screens, recording script) |
| `EEVN` | EEVN how-to voice scripts (register + salary advance) |
| `GDTC` | Ekko financial-education app (`ekko-gdtc`), `public/app/i18n.js` Vietnamese/English table |
| `Brand` | Brand Guideline v2 (`ekko-design-system/references/brand-and-slides.md`) |
| **Proposed** | Not found in any source. A recommendation the Ekko team should confirm |

## 1. The non-negotiable: Ekko is not a loan

Ekko gives workers access to **wages they have already earned**. It is not credit. The app's own FAQ says so
(`UI`, Câu hỏi thường gặp): Ekko "không phải là dịch vụ cho vay tài chính" and "cam kết không phát sinh lãi
suất hay bất kỳ loại phí nào khác ngoài phí … được hiển thị trên ứng dụng".

Why it matters: calling the product a loan is factually wrong, it creates regulatory exposure (consumer-credit
rules apply to loans, not to earned-wage access), and it pushes workers back into the "vay mượn ngược xuôi"
mindset the brand exists to break.

**Never use these words for Ekko's product, the advance, the limit, the fee or the deduction:**

| Don't (VI) | Don't (EN) | Say instead |
|---|---|---|
| vay, khoản vay, cho vay, vay mượn, mượn | loan, borrow, lend | ứng lương, số tiền ứng · salary advance, get paid early |
| nợ, trả nợ, dư nợ, khoản nợ, nợ quá hạn | debt, owe, outstanding balance, overdue | số tiền đã ứng, trừ vào lương · amount advanced, deducted from your pay |
| lãi, lãi suất, tiền lãi, APR | interest, interest rate, APR | phí giao dịch (a flat, visible fee) · transaction fee |
| tín dụng, hạn mức tín dụng, điểm tín dụng (as a product feature) | credit, credit line, credit limit | hạn mức ứng lương, hạn mức khả dụng · advance limit, available limit |
| giải ngân | disburse, disbursement | chuyển tiền, tiền về tài khoản · send money, money arrives |
| hoàn trả, trả góp, kỳ hạn trả, đáo hạn | repay, repayment, instalment, due date | tự động trừ vào kỳ lương tiếp theo · automatically deducted on your next payday |
| hồ sơ vay, duyệt vay, thẩm định | loan application, underwriting | yêu cầu ứng lương, phê duyệt · advance request, approval |
| phí phạt, phí trễ hạn | late fee, penalty | (doesn't exist; never imply it) |

Allowed exceptions (a linter should flag them for a human, not auto-reject):
- **Negations** in FAQ, onboarding or marketing: "Ekko không phải khoản vay", "Không lãi suất. Không phí ẩn."
- **Other products** that really are interest-bearing, such as savings in the financial-education app (`GDTC`:
  "Theo dõi tiền tiết kiệm và tiền lãi"). Keep that copy on its own screens, never next to the advance flow.
- **The user's own life**, describing things they pay for: "thuê nhà, trả nợ, đi chợ…" (`UI`, Thông báo).
- **Third-party bills**: a utility's status ("nợ cước") is the provider's word. Prefer a plain rewrite:
  "Mã khách hàng này hiện không có hóa đơn cần thanh toán."
- **Payroll documents** the employer issues ("Truy thu tạm ứng", "hoàn ứng" on the payslip). Ekko shows them as
  received; Ekko-authored labels use the preferred terms.

**Fees are shown before the user commits, every time.** Amount, fee (or "Miễn phí"), net amount and the
deduction from the next pay period must be visible on the amount screen and again on the confirmation screen,
before the password/Face ID step. See `patterns.md` → "Money confirmation".

## 2. Core EWA terms (worker app)

| Tiếng Việt | English | Meaning | Use / don't | Source |
|---|---|---|---|---|
| **ứng lương** | **salary advance** (noun) · CTA "Get paid early" | Taking part of the pay you've already earned before payday | The only product verb in worker UI. CTA: "Ứng lương". Don't mix in "tạm ứng lương" (history/notification titles in the current app) or "rút lương" (marketing banner). EN noun from `GDTC`; EN CTA is **Proposed** | `UI` `Video` `EEVN` `GDTC` |
| tạm ứng lương | salary advance | Payroll/accounting word for the same thing | Only in B2B payroll context and in payslip lines from the employer. Replace in worker-facing titles ("Tạm ứng lương thành công" → "Ứng lương thành công") | `UI` |
| rút lương | — | Marketing synonym ("withdraw your pay") | Not in product UI. Marketing may use it after the team confirms (**Proposed**: keep "ứng lương" everywhere for one vocabulary) | Banner, DS example |
| ứng lương linh hoạt | flexible pay / earned wage access | The service name in long copy | FAQ, onboarding, B2B | `UI` (FAQ, On Boarding) |
| nhận lương linh hoạt (theo nhu cầu) | get paid flexibly, when you need it | Brand benefit line | Banners, store, video outro | `Store` `Video` `UI-new` |
| **hạn mức khả dụng** | available limit | What the worker can advance right now | Home hero label: "Hạn mức khả dụng trong 21 ngày" (`UI`). Explain it once in plain words: "phần lương bạn đã làm và có thể ứng trước" (`EEVN`) | `UI` `Video` `EEVN` |
| có thể ứng ngay | available now | Same as above, newest wording on the new home | Short label above the big number: "Có thể ứng ngay · Kỳ lương T11" → write "Kỳ lương tháng 11" | `UI-new` |
| hạn mức ứng lương | advance limit | The cap set by the employer | FAQ, notifications ("được cấp thêm 3.000.000đ vào hạn mức ứng lương") | `UI` |
| tổng hạn mức | total limit (this pay period) | Max that can ever be unlocked this period | Breakdown row; "Tối đa 10.000.000đ mỗi kỳ lương" | `UI` `UI-new` |
| đã cấp | unlocked (so far) | Limit accrued from workdays so far | Breakdown row. EN **Proposed** | `UI` `UI-new` |
| đã ứng | advanced (so far) | Amount already taken this period | Breakdown row; "Có thể ứng = Đã cấp − Đã ứng" (`UI-new`) | `UI` `UI-new` |
| hạn mức còn lại | remaining limit | Used in project switcher and bill payment | Prefer "Hạn mức khả dụng" on the worker home; "còn lại" is fine in lists | `UI` `UI-new` |
| kỳ hạn mức tiếp theo | next limit period | When new limit is granted | "Kỳ hạn mức tiếp theo • 21/01 • 3.000.000đ" | `UI` |
| **kỳ lương** | pay period | The salary cycle | "Kỳ lương 01/11 – 30/11". Don't write "kỳ lương T11" (T = weekday elsewhere) | `UI-new` `Video` |
| **kỳ lương tiếp theo** | next payday / next pay period | When the advance is deducted | "Tiền ứng sẽ tự động trừ vào kỳ lương tiếp theo" | `Video` `EEVN` `UI` |
| **phí giao dịch** | transaction fee | The flat fee per advance | Same word on every screen. FAQ says "phí dịch vụ": align it to "phí giao dịch". Never "lãi" | `UI` `Video` |
| miễn phí ứng lương | free advance / no fee | Fee is 0 (e.g. employer-paid or promo) | Show "Miễn phí" instead of "0 VND" or "0đ" in the fee row | `UI` |
| khuyến mãi | promotion | Fee discount voucher | Row "Khuyến mãi" + "Chọn khuyến mãi" | `UI` `Video` |
| **số tiền thực nhận / tổng thực nhận** | you receive / amount received | Amount − fee (+ promo) that lands in the bank | Label on amount, confirmation and success: "Tổng thực nhận". Voice/help copy: "số tiền thực nhận" | `UI` `Video` |
| số tiền (ứng) | amount (requested) | Gross amount requested | Row label "Số tiền" | `UI` |
| tối thiểu | minimum | Minimum per advance | Helper: "Tối thiểu 200.000đ" | `UI` `EEVN` |
| **tài khoản ngân hàng nhận tiền / tài khoản nhận tiền** | receiving bank account | Where the money is sent | "Tài khoản nhận tiền" as label; full phrase in help copy | `UI` `Video` `EEVN` |
| yêu cầu ứng lương | advance request | One advance transaction | Screen title "Yêu cầu ứng lương"; confirm "Xác nhận yêu cầu ứng lương" | `UI` `Video` |
| mã yêu cầu | request ID | Reference code | Receipt row with copy button | `UI` |
| mục đích (ứng lương) | purpose | Optional reason picker | "Bạn muốn ứng lương để làm gì?" | `UI` |
| dự án | project / worksite | Workers on several projects have one limit per project | "Dự án 001 (mặc định)" | `Video` `UI-new` |
| mã nhân viên | employee ID | Employer's staff ID | "Mã nhân viên" (not "MNV" in labels) | `UI` `Video` |
| **ngày công** | workday (worked day) | A day that counts toward pay and limit | "Mỗi ngày công được ghi nhận sẽ cộng 400.000đ vào hạn mức" | `UI-new` `Banner` |
| chấm công / bảng công | timekeeping / timesheet | Attendance data from the employer | "Dữ liệu được đồng bộ từ hệ thống chấm công của công ty" | `UI-new` |
| vào ca / ra ca / ca làm | clock in / clock out / shift | Shift times | "Ca hành chính 08:00 – 17:00" | `UI-new` |
| **phiếu lương** | payslip | Monthly payslip | `GDTC` EN "Payslip" | `UI` `GDTC` |
| thực lĩnh / thực nhận | net pay | Take-home on the payslip | Payslip uses "Thực lĩnh" (payroll term); elsewhere "Thực nhận" | `UI` `GDTC` |
| lương gộp | gross pay | — | — | `GDTC` |
| truy thu tạm ứng | advance deduction | Payslip line for advances taken | Employer payroll label. Ekko-authored copy: "Khấu trừ tiền ứng lương" (**Proposed**) | `UI` |
| giao dịch / lịch sử giao dịch | transaction / transaction history | — | Tab "Lịch sử" | `UI` `UI-new` |
| thanh toán hóa đơn | bill payment | Pay utilities from the advance limit | One spelling: "hóa đơn" (see formatting.md) | `UI` `UI-new` |
| chuyển tiền cho bạn bè | send money to friends | P2P transfer | — | `UI` |

## 3. Account and security terms

| Tiếng Việt | English | Use / don't | Source |
|---|---|---|---|
| số điện thoại | phone number | Write it out in UI. "SĐT" only where space is impossible | `UI` |
| **mã OTP** | one-time code (OTP) | Always "mã OTP". Don't write "mật khẩu OTP" (current app does): users must keep "mã" (one-time) and "mật khẩu" (their secret) apart | `UI` `Video` `EEVN` |
| xác thực số điện thoại | verify phone number | Screen title, no "!" | `UI` |
| **mật khẩu** (6 số) | 6-digit passcode | The 6-digit login/transaction secret. Help copy: "mật khẩu gồm 6 chữ số" | `UI` `Video` |
| mật khẩu ứng lương | advance passcode | Only in help copy if it differs from the login passcode. **Confirm** whether it is the same secret; if so, just "mật khẩu" | `Video` |
| Face ID / vân tay / sinh trắc học | Face ID / fingerprint / biometrics | Settings item: "Bảo mật sinh trắc học" | `UI` `Video` |
| đăng ký / đăng nhập / đăng xuất | sign up / log in / log out | — | `UI` |
| quên mật khẩu | forgot passcode | Link text "Quên mật khẩu?" (question mark, not "!") | `UI` |
| thiết lập mật khẩu (mới) | set (a new) passcode | — | `UI` |
| tài khoản bị khóa | account locked | Say how long and how to unlock | `UI` |
| CCCD (căn cước công dân) | citizen ID | Label "Số CCCD" is widely understood; spell out once on first use | `UI` |
| Chính sách và Điều khoản | Terms and Policies | One name for the legal document (the app also says "Chính sách & Điều khoản", "Chính sách và điều khoản") | `UI` |
| bộ phận nhân sự | HR department | Lowercase in sentences (app also writes "Phòng Nhân Sự", "phòng nhân sự") | `UI` `Video` |
| tổng đài (hỗ trợ) | support hotline | "Cần hỗ trợ? Gọi tổng đài 028 9999 9582." | `EEVN` `UI-new` |

## 4. Employer portal / HR dashboard (B2B)

The HR portal has little shipped copy in the sources, so most of these are **Proposed**. Pick once, then
keep them identical in the dashboard, exports, emails and the worker-facing notifications they trigger.

| Tiếng Việt | English | Meaning / note | Source |
|---|---|---|---|
| nhân viên | employee | How HR refers to people in the portal (matches "mã nhân viên") | `UI` |
| người lao động | worker(s) | Brand, impact and marketing copy ("Giúp người lao động…") | `UI-new` `GDTC` |
| quy chế ứng lương | advance policy | The employer's rules (limit %, cycle, eligibility) | `UI` (Thông báo) |
| phê duyệt / không phê duyệt | approve / decline | Request approvals. Worker sees "đã được phê duyệt" / "chưa được phê duyệt" | `UI` |
| chờ duyệt · đã duyệt · từ chối · đang xử lý · đã chuyển tiền · không thành công | pending approval · approved · declined · processing · paid out · failed | Request status set | **Proposed** (from `UI` notification titles) |
| đang hoạt động · chưa kích hoạt · tạm khóa · đã nghỉ việc | active · not activated · suspended · left the company | Employee status set | **Proposed** |
| cấp hạn mức | grant limit | HR/Ekko adds limit | `UI` |
| tỷ lệ hạn mức (% lương) | limit rate (% of pay) | Policy setting | **Proposed** |
| đối soát | reconciliation | Matching advances to payroll deductions each cycle | **Proposed** |
| tổng tiền đã ứng | total advanced | Report KPI | **Proposed** |
| số nhân viên đã ứng | employees who used Ekko | Report KPI | **Proposed** |
| tỷ lệ sử dụng | usage rate | Report KPI | **Proposed** |
| khấu trừ lương | payroll deduction | What HR deducts at payroll | **Proposed** |
| xuất báo cáo / xuất file | export report / export file | Button | **Proposed** |

## 5. Brand and marketing lines (reuse, don't rewrite)

| Line | Use | Source |
|---|---|---|
| Có Ekko là Ok! | Sign-off on videos, success moments, marketing. Max once per screen | `Brand` `Video` |
| Nhận lương linh hoạt theo nhu cầu | Benefit line | `Video` `UI-new` |
| Làm hôm nay, nhận lương hôm nay. | Banner headline (EN "Work today. Get paid today.") | Banner, `Brand` |
| Vì bạn xứng đáng hưởng thụ thành quả lao động của mình! | Store / onboarding | `Store` |
| Ekko – Công nghệ an sinh tài chính toàn diện – dẫn lối tới tương lai thịnh vượng. | Official positioning (corporate, B2B) | Brand Guideline (Figma) |
| Không phí ẩn · Nhận tiền tức thì · An toàn, bảo mật | Benefit chips | Banner |
| Chuyển tiền đến tài khoản của bạn trong vòng 5 phút · 24/7/365 | Speed promise (FAQ). Use only if still true | `UI` |

## 6. Words to avoid in any context

| Avoid | Why | Use |
|---|---|---|
| Quý khách | Stiff, banking-counter tone; the rest of the app says "bạn" | bạn |
| thất bại (in headings) | Harsh, sounds like the user failed | "Chưa ứng lương được" / "không thành công" |
| giao dịch không hợp lệ, lỗi hệ thống, error 500 | Says nothing actionable | What happened + what to do (`patterns.md`) |
| vui lòng (more than once per screen) | Fine once; repeated it turns bureaucratic | Plain imperative: "Nhập số điện thoại" |
| check, update, confirm, submit, OK (in VI UI) | Anglicisms where a Vietnamese word exists | kiểm tra, cập nhật, xác nhận, gửi, Đồng ý / Đã hiểu |
| cập nhập | Misspelling | cập nhật |
| EKKO | Brand is written "Ekko" | Ekko |

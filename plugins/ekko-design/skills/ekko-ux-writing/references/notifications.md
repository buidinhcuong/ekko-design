# Push notifications, in-app inbox, SMS and security messages

Notifications reach people outside the app, on a lock screen, often in public, sometimes on a shared phone.
They are also the channel scammers imitate. So: short, specific, private, and always consistent with what the
app shows.

## Push notifications

**Budget:** title ≤ 40 characters, body ≤ 110. Put the key fact in the first 60 characters of the body, since
that's what survives truncation on Android and in collapsed iOS stacks (iOS lock screen shows about one title
line and up to four body lines; Android collapsed shows about one line).

**Template:** title = the event; body = the key number or next step. The tap opens the exact screen.

| Event | Title | Body |
|---|---|---|
| Advance succeeded | Ứng lương thành công | 975.000đ đang về tài khoản ngân hàng của bạn. Chạm để xem chi tiết. |
| Advance failed | Chưa ứng lương được | Tiền chưa bị trừ. Chạm để xem lý do và thử lại. |
| Approved by employer | Yêu cầu ứng lương đã được duyệt | Tiền sẽ về tài khoản của bạn trong ít phút. |
| Declined | Yêu cầu ứng lương chưa được duyệt | Hỏi bộ phận nhân sự nếu bạn cần biết lý do. |
| Amount changed | Số tiền ứng đã được điều chỉnh | Công ty đã đổi số tiền thành 500.000đ. Chạm để xem chi tiết. |
| Limit granted | Tuần mới, hạn mức mới! | Hạn mức ứng lương của bạn vừa được cộng thêm. Mở Ekko để xem. |
| New pay period | Kỳ lương mới đã bắt đầu | Hạn mức sẽ tăng theo từng ngày công bạn làm. |
| Gift from Ekko | Bạn có quà từ Ekko | Ekko vừa gửi bạn 20.000đ. Chạm để xem. |

**Before → after (current inbox copy):**

| Before | After | Why |
|---|---|---|
| **Tạm ứng lương thành công** · Bạn đã thực hiện yêu cầu ứng lương số ECT6786GHJKGHJK thành công! Số tiền ứng là 1.000.000đ | **Ứng lương thành công** · 1.000.000đ đã được duyệt. Tiền đang về tài khoản của bạn. | One product word; the number first; the request ID moves to the detail screen |
| **Yêu cầu tạm ứng lương không được phê duyệt** · Bạn đã thực hiện yêu cầu ứng lương số … và không được phê duyệt! | **Yêu cầu ứng lương chưa được duyệt** · Hỏi bộ phận nhân sự nếu bạn cần biết lý do. | No "!" on bad news; give a next step |
| **Hạn mức được cấp** · Chúc mừng bạn đã được cấp thêm 3.000.000đ vào hạn mức ứng lương. Trải nghiệm Ekko ngay nhé! | **Hạn mức của bạn vừa tăng** · Bạn có thêm 3.000.000đ để ứng khi cần. | "Trải nghiệm Ekko ngay" pushes usage; the brand serves, it doesn't pressure |

**Privacy on the lock screen (Proposed, for security to confirm):**
- Never in push or SMS: passcode, full OTP outside the OTP SMS itself, full bank account number, citizen ID,
  full payslip lines, date of birth.
- Mask accounts to the last 4 digits (`VCB ••6666`).
- Balances and limits ("Hạn mức khả dụng 8.000.000đ") stay in the app by default; the push says that something
  changed, not how much is available. The amount of the user's own transaction is acceptable (banks do it),
  but offer a setting "Ẩn số tiền trong thông báo" and respect the OS "hide previews" setting.
- Don't put the employer name and salary together in one notification.

**Tone and frequency:**
- Transactional pushes are immediate and factual. Marketing pushes are at most a few a week, never between
  21:00 and 08:00, and never disguised as transactional ("Bạn có 1 khoản tiền chờ nhận!" for a promo is not OK).
- Never use urgency or fear to drive an advance ("Hạn mức sắp hết, ứng ngay!"). The product shouldn't nudge
  people toward spending their next paycheck.
- Allowed emoji: none in transactional messages; at most one in marketing.

## In-app notification inbox

- Title = same as the push title. Body may be longer (≤ 200) and include the request ID: "Mã yêu cầu:
  ECT0000001."
- Group by date: "Hôm nay", "Hôm qua", `15/01/2026`.
- Announcements from the employer start with who is speaking: "Công ty ABC: Thay đổi quy chế ứng lương từ
  01/2026". Keep employer policy copy factual, then link to details.

## SMS

**Segment limits:** with Vietnamese diacritics an SMS is Unicode (UCS-2): **70 characters** per single
message, 67 per part when split. Without diacritics (GSM-7): **160** per single message, 153 per part. Each
part costs money and multi-part messages arrive out of order on some phones, so **aim for one segment**.

Vietnamese brandname SMS templates are registered with carriers, and many providers send OTP without
diacritics. **Confirm** with the SMS provider which mode Ekko's sender uses. Then:
- **Unicode (preferred for clarity):** ≤ 70 characters, full diacritics.
- **Non-accented (if the provider requires it):** ≤ 160 characters. Choose words that stay unambiguous without
  marks, and keep the brand name and anti-scam line.

**OTP SMS template:**
```
Unicode (≤ 70):   Mã OTP Ekko: 123456. Không chia sẻ mã này cho bất kỳ ai.
Non-accented:     Ma OTP Ekko cua ban la 123456, hieu luc 5 phut. Ekko KHONG BAO GIO hoi ma nay. Khong chia se cho bat ky ai, ke ca nhan vien Ekko.
```
(Unicode version: 56 characters. Non-accented: 129. Confirm the real validity period.)

**Transaction SMS (if used):**
```
Ekko: Ung luong 1.000.000d thanh cong, tien ve TK x6666. Ho tro: 028 9999 9582
```
(Non-accented, 78 characters. Use `x6666`, not `••6666`: the bullet is not a GSM-7 character and would switch
the whole SMS to Unicode.)
Never include a link in transactional SMS unless it is the single official domain (`ekko.vn`). Links in SMS
are the main scam vector, and a consistent "Ekko never sends links to log in" rule protects users.

## OTP and security messages

**Golden rule:** Ekko never asks for a passcode or OTP outside the screen where the user typed it. Say that
in the OTP screen, the OTP SMS, onboarding and the FAQ, in the same words each time.

| Where | Copy |
|---|---|
| OTP screen helper | Ekko đã gửi mã OTP gồm 6 chữ số qua SMS đến số 0912 ••• 678. Không chia sẻ mã này cho bất kỳ ai, kể cả nhân viên Ekko. |
| OTP channel choice | Nhận mã OTP qua: Tin nhắn SMS · Zalo |
| Resend | Gửi lại mã sau 59 giây → Gửi lại mã OTP |
| Wrong OTP | Mã OTP chưa đúng. Kiểm tra tin nhắn mới nhất rồi nhập lại. |
| Expired OTP | Mã OTP đã hết hạn. Chọn “Gửi lại mã OTP” để nhận mã mới. |
| Too many attempts | Bạn đã nhập sai quá nhiều lần. Thử lại sau 24 giờ hoặc gọi tổng đài 028 9999 9582. |
| Passcode hint | Mật khẩu gồm 6 chữ số. Tránh ngày sinh hoặc số dễ đoán như 123456. |
| New device login (Proposed) | Tài khoản Ekko của bạn vừa đăng nhập trên thiết bị mới lúc 08:02 ngày 20/11/2026. Không phải bạn? Gọi ngay 028 9999 9582. |
| Bank account changed (Proposed) | Tài khoản nhận tiền của bạn vừa được đổi sang VCB ••6666. Không phải bạn yêu cầu? Gọi ngay 028 9999 9582. |
| Anti-scam banner (Proposed) | Ekko không bao giờ gọi điện hay nhắn tin để hỏi mật khẩu, mã OTP, hay yêu cầu bạn chuyển tiền. |

Rules:
- Say **"mã OTP"**, never "mật khẩu OTP" (current app). The user must keep "mật khẩu" (secret, never shared)
  and "mã OTP" (one-time, never shared either) apart.
- Tell people what Ekko **does not** do. Scam scripts rely on users not knowing.
- Security alerts give a phone number to call, not a link to tap.
- Lockouts state the duration and the way out ("Thử lại sau 24 giờ hoặc gọi tổng đài").

## Email (B2B and worker receipts)

- Subject ≤ 60 characters, specific: "Báo cáo ứng lương tháng 11/2026 · Công ty ABC".
- Greeting: workers "Chào bạn," · B2B "Kính gửi anh/chị Trần Thị B," for formal notices, or "Chào anh/chị," for
  routine updates.
- One purpose per email, the key number in the first paragraph, one button, signature "Đội ngũ Ekko" +
  hotline.

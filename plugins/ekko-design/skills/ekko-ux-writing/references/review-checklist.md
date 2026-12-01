# Review checklist and lint rules

Use the checklist for a human-style review of a screen or flow. Use the lint rules to sweep a whole copy deck
(CSV, Markdown, a Figma text dump, i18n files). `scripts/lint_copy.py` implements the rules marked **[auto]**.
The rest need judgment.

## Checklist (per screen or flow)

**Truth and compliance**
- [ ] No loan vocabulary for the product (vay, nợ, lãi, tín dụng, giải ngân, trả góp…; EN loan, borrow, debt,
      interest, credit, repay). Exceptions are explicit negations, savings screens, or third-party bills.
- [ ] Before the user confirms an advance they see: amount, fee (or "Miễn phí"), promo (if any), net amount
      ("Tổng thực nhận"), receiving account, and what will be deducted from which pay period.
- [ ] The numbers and labels are identical across amount → confirm → success → history → notification.
- [ ] Every promise (speed, "24/7", "miễn phí") matches the current service and policy.

**Clarity**
- [ ] Each screen has one primary action, and its verb matches the title.
- [ ] Sentences are ≤ 20 words with one idea each. No term needs a glossary to understand.
- [ ] Errors say what happened + how to fix it, with no blame and no bare codes. They say whether money moved.
- [ ] Empty states explain what will appear and offer the next step.

**Voice**
- [ ] "bạn" for workers, no "Quý khách". "Ekko" as the speaker, not "chúng tôi" mixed with "Ekko".
- [ ] Warm and plain, no bureaucratic chains ("vui lòng … để … nhằm …").
- [ ] At most one "!" per screen, only for good news. None on errors or titles.
- [ ] No pressure to spend ("ứng ngay kẻo hết"), no fake urgency, no emoji in transactional copy.

**Format**
- [ ] Money `1.000.000đ` (EN `1,000,000 VND`), dates `dd/mm/yyyy`, 24-hour times, hotline `028 9999 9582`.
- [ ] Sentence case; "Ekko" spelled correctly; full diacritics; one tone-mark style (hóa, xóa, khóa).
- [ ] Fits the length budget for its component (`patterns.md`) in both Vietnamese and English.

**Accessibility and inclusion**
- [ ] Icon-only buttons and masked values have spoken labels (e.g. "Hiện số tiền", "tài khoản đuôi 6666").
- [ ] Status is never color-only: the word or an icon is always there.
- [ ] Amounts have an accessible name in words ("1.000.000 đồng").
- [ ] Copy survives 200% text size without truncating meaning.
- [ ] No anglicisms where a common Vietnamese word exists. Abbreviations (SĐT, TK, HSD) are spelled out.

**Security**
- [ ] OTP and passcode screens say Ekko never asks for them.
- [ ] Notifications and SMS contain no passcode, full account number, citizen ID or available balance.
- [ ] SMS has no links except the official domain, and fits one segment.

## Lint rules

Severity: **error** = must fix before shipping · **warn** = fix unless there's a reason · **review** = a human
decides.

| ID | Severity | Rule | Pattern (case-insensitive) | Fix |
|---|---|---|---|---|
| EK01 | error | Loan vocabulary (VI) **[auto]** | `\b(vay|khoản vay|cho vay|vay mượn|dư nợ|khoản nợ|trả nợ|nợ)\b`, `lãi suất`, `\blãi\b`, `tín dụng`, `giải ngân`, `trả góp`, `đáo hạn` | glossary §1. Downgrade to review if the sentence negates it ("không phải … vay", "không lãi") |
| EK02 | error | Loan vocabulary (EN) **[auto]** | `\b(loan|borrow\w*|lend\w*|debt|interest|APR|credit|repay\w*|disburs\w*|overdue)\b` | glossary §1 |
| EK03 | error | Money not in `1.000.000đ` format (VI) **[auto]** | `\d[\d.,]*\s*(VND|VNĐ|₫)`, `\d+\s+đ\b`, `\d{1,3}(,\d{3})+\s*đ?` in VI strings, `\d+(k|tr)\b` outside charts | formatting.md → Money |
| EK04 | error | Brand name in caps **[auto]** | `\bEKKO\b` | "Ekko" |
| EK05 | error | "mật khẩu OTP" **[auto]** | `mật khẩu OTP` | "mã OTP" |
| EK06 | warn | Non-canonical product term **[auto]** | `tạm ứng lương`, `rút lương`, `phí dịch vụ` | "ứng lương", "phí giao dịch" |
| EK07 | warn | Formal address **[auto]** | `quý khách` | "bạn" |
| EK08 | warn | Exclamation on negative or neutral copy **[auto]** | `(thất bại|không|chưa|lỗi|sai|xử lý|xác thực|thiết lập|quên mật khẩu)[^.!?]*!` | Remove "!" |
| EK09 | warn | More than one "!" in a string **[auto]** | `!.*!` | Keep one, only for success |
| EK10 | warn | Hotline not `028 9999 9582` **[auto]** | `028[.\s]?\d{4,5}[.\s]?\d{3,4}` not equal to `028 9999 9582`, or `02899999582` outside `tel:` | formatting.md → Phone |
| EK11 | warn | Old tone-mark style **[auto]** | `\b(hoá|xoá|khoá|huỷ|luỹ|tuỳ|thuỷ|hoà)\b` | hóa, xóa, khóa, hủy, lũy, tùy, thủy, hòa (confirm style) |
| EK12 | error | Known misspellings **[auto]** | `chính sác`, `tiết kiện`, `hạn ức`, `ảnh hướng`, `cập nhập` (whole words), `hay/và đầu từ` ("bắt đầu từ" is correct) | formatting.md → Spelling |
| EK13 | warn | Anglicisms in VI UI **[auto]** | `\b(check|update|submit|confirm|cancel|loading|OK)\b` in VI strings | kiểm tra, cập nhật, gửi, xác nhận, hủy, đang tải, đồng ý |
| EK14 | warn | Abbreviations in worker UI **[auto]** | `\b(SĐT|TK|HSD|MNV|NLĐ)\b` | Spell out |
| EK15 | review | Repeated "vui lòng" **[auto]** | `vui lòng` 2+ times in one string, or `vui lòng .* để tiếp tục` | Plain imperative |
| EK16 | warn | Over length budget **[auto]** | `len(vi) > max_length` (copy deck column) | Rewrite shorter |
| EK17 | error | Stripped diacritics in VI UI **[auto]** | VI string with ≥ 4 Vietnamese words and no diacritics (excludes bank memos/account names flagged `ascii_ok` in notes) | Restore diacritics |
| EK18 | warn | Title Case in VI | 3+ consecutive capitalized words that aren't a known proper noun | Sentence case |
| EK19 | review | Security-sensitive content in notifications **[auto]** | component ∈ {push, sms} and (`\d{9,}` or `mật khẩu` or `CCCD`) | Mask or remove |
| EK20 | review | Fee transparency | A money confirmation without fee + net + deduction rows | patterns.md → Money confirmation |
| EK21 | review | Error message lacks a fix | Error string with one sentence and no verb of action | "[What happened]. [What to do]." |
| EK22 | review | Pressure or fake urgency | `ngay kẻo`, `sắp hết`, `nhanh tay`, `chỉ còn` in transactional or limit copy | Inform, don't push |
| EK23 | warn | Date or time format **[auto]** | `\d{1,2}-\d{1,2}-\d{4}`, `\d{4}-\d{2}-\d{2}`, `\d{1,2}(am|pm)` in VI | `dd/mm/yyyy`, 24-hour time |
| EK24 | warn | Straight-quoted UI references | `"[^"]+"` in VI body copy | “Tiếp tục” |

### How an AI should run the lint without the script

1. Read the deck row by row (key, component, vi, en, max length, notes).
2. Apply every rule above to `vi` (and the EN rules to `en`). For each hit, output: key · rule ID · severity ·
   the offending text · a proposed rewrite.
3. Then do the **review** rules and the checklist on whole flows (for example all rows with `screen =
   ung-luong-*`), since consistency issues only show across rows.
4. Summarize: counts per severity, and the top 3 systemic issues (e.g. "money format varies in 6 rows").

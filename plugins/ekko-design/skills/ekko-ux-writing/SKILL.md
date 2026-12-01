---
name: ekko-ux-writing
description: Write and review Ekko's interface and product copy in Vietnamese (primary) and English, for the worker app (B2C, earned wage access) and the employer/HR portal (B2B). Covers voice applied to UI, the Vietnamese–English glossary (ứng lương, hạn mức khả dụng, phí giao dịch, tổng thực nhận, kỳ lương), the "not a loan" wording rule, fee transparency, buttons, forms, error messages, empty/success/loading states, money confirmations, push notifications, SMS, OTP/anti-scam messages, onboarding, HR dashboard copy, and formatting of money (1.000.000đ), dates, phone numbers. Includes a review checklist, a copy-deck template and a lint script. Use it whenever you write, translate, edit or audit words for Ekko, including Vietnamese requests like "viết nội dung", "câu chữ", "thông báo lỗi", "nội dung nút", "microcopy", "UX writing", "push notification", "tin nhắn SMS", "copy app", "dịch sang tiếng Anh". When building UI screens, use it together with ekko-design-system (tokens and component specs).
---

# Ekko UX Writing

Ekko is earned wage access: workers take part of the pay **they have already earned** before payday, and it
is deducted automatically from their next pay. The copy has three jobs: make money facts unmistakable, keep
a worker calm and in control, and sound like Ekko (an optimistic fighter for the worker, never a bank
counter).

This skill handles words. For colors, type, spacing and component specs, read `ekko-design-system` first
(`references/components.md` there defines the components the copy goes into).

## Step 1: Load what the task needs

| You are… | Read (in `references/`) |
|---|---|
| Naming anything, translating, or unsure which word to use | `glossary.md` (always for money/product terms) |
| Writing a screen: buttons, forms, errors, empty/success/loading states, dialogs, onboarding, HR dashboard | `patterns.md` |
| Writing push, in-app inbox, SMS, OTP or security copy, or emails | `notifications.md` |
| Writing any number: money, dates, times, phone numbers, percent; or checking capitalization/punctuation | `formatting.md` |
| Rewriting existing copy or calibrating tone | `examples.md` |
| Auditing or fixing the current app copy | `app-copy-audit.md` |
| Reviewing a screen or a whole copy deck | `review-checklist.md` + `scripts/lint_copy.py` |
| Handing copy to developers | `assets/copy-deck-template.csv` |

## Step 2: The non-negotiables

1. **Ekko is not a loan. Never write it like one.** Don't use vay, khoản vay, nợ, trả nợ, lãi, lãi suất,
   tín dụng, giải ngân or trả góp (EN loan, borrow, debt, interest, credit, repay) for the advance, the limit,
   the fee or the deduction. Say ứng lương, số tiền đã ứng, phí giao dịch, tự động trừ vào kỳ lương tiếp theo.
   *Why:* it's factually wrong (the money is already earned), it creates regulatory risk, and the app's own FAQ
   promises "không phải là dịch vụ cho vay" and "không phát sinh lãi suất". Negations ("Không lãi suất") are
   fine. See `glossary.md` §1.
2. **Show every number before the user commits.** On the amount screen and again on the confirmation: amount,
   fee (or "Miễn phí"), promo, **Tổng thực nhận**, receiving account, and the deduction ("Lương kỳ 01/12 –
   31/12 sẽ tự động trừ 1.000.000đ"). The same labels and numbers carry through to success, history and
   notifications. *Why:* fee transparency is Ekko's promise ("Không phí ẩn") and the antidote to predatory
   lending.
3. **One concept, one word.** The product verb is **"ứng lương"**. Don't mix in "tạm ứng lương" or "rút lương".
   The fee is **"phí giao dịch"**, not "phí dịch vụ". The one-time code is **"mã OTP"**, never "mật khẩu OTP".
   *Why:* when a word changes, users assume the thing changed.
4. **One money format:** `1.000.000đ` (dots, lowercase đ, no space). English: `1,000,000 VND`. Dates
   `31/01/2026`, times `08:02`, hotline `028 9999 9582`. *Why:* it's what the app shows on every money screen
   today, and mixed formats make people doubt the number. See `formatting.md`.
5. **Write to the worker as "bạn".** Plain, warm, active, short. No "Quý khách", no bureaucratic chains of
   "vui lòng … để tiếp tục". In the HR portal, UI labels have no pronoun; formal emails use "anh/chị".
6. **Never strip diacritics.** The only exceptions are fields an external system forces to ASCII (bank memos,
   account holder names, non-Unicode SMS). *Why:* text without marks is ambiguous and looks like a scam.
7. **Protect people.** Never ask for or display a passcode or OTP outside its own field. Say that Ekko never
   asks for them. Keep balances, full account numbers and IDs off lock screens and out of SMS.

## Voice applied to UI

The brand voice (from `ekko-design-system/references/brand-and-slides.md`) is optimistic, visionary,
ambitious and charismatic, each with a "…but not" guardrail. In product copy that means:

| Be | …but not | UI rule | Example |
|---|---|---|---|
| Optimistic | naive | Lead with what the user *can* do; promise only what the system guarantees | "Bạn có thể ứng tối đa 3.000.000đ lúc này." (not "Không đủ hạn mức!") · "Thường về trong 5 phút" (not "ngay lập tức") |
| Visionary | arrogant | Explain with the user's own numbers, never with jargon or formulas | "Mỗi ngày công được cộng 400.000đ vào hạn mức." |
| Ambitious | stubborn | Errors say how to move forward; no dead ends, no blame | "Mã OTP chưa đúng. Kiểm tra tin nhắn mới nhất rồi nhập lại." |
| Charismatic | inauthentic | Warmth from plain respect, not hype: one "!" only for real good news, no emoji in transactions | "Ứng lương thành công!" · "Có Ekko là Ok!" for sign-offs only |

**Address.** Use "bạn" for workers: it is what the app, videos and help scripts already use, it's warm without
being familiar, and it works for every age and gender. "Anh/chị" is more respectful for older or more senior
readers, but in UI it is clumsy ("anh/chị" in every sentence) and can't be personalized reliably, so keep it
for B2B emails, contracts and formal notices. "Quý khách" is banking-counter language; don't use it. When Ekko
speaks about itself, say "Ekko" ("Ekko đã gửi mã OTP…") rather than mixing "chúng tôi" with "Ekko".

**Plain Vietnamese.** Prefer common words over Sino-Vietnamese or English: "kiểm tra" (not "check"),
"cập nhật" (not "update"), "tiền về tài khoản" (not "giải ngân"). Keep sentences ≤ 20 words with one idea each.

**Before → after:**
- "Bạn chưa đăng nhập, vui lòng nhập số điện thoại để tiếp tục." → "Nhập số điện thoại bạn đã đăng ký với
  công ty."
- "Ứng lương thất bại!" → "Chưa ứng lương được. Tiền chưa bị trừ. Bạn thử lại sau ít phút nhé."
- "Quý khách vui lòng kiểm tra và xác nhận thông tin giao dịch" → "Kiểm tra thông tin trước khi xác nhận."

More in `examples.md`.

**B2B (HR, payroll, finance).** Same voice, more precise and outcome-focused: retention, wellbeing,
productivity, time saved on payroll. Give numbers with their period and comparison ("Tổng tiền đã ứng ·
Tháng 11/2026 · +12% so với tháng 10"). Status words come from a fixed set (`glossary.md` §4).

## Accessibility and inclusion

Ekko's users are frontline workers (factory, construction, logistics, retail), often reading on small Android
phones, in a hurry, sometimes in a second language. The HR portal is used by office staff.

- **Reading level:** aim for what a lower-secondary reader understands at a glance (lớp 6–8). Use short
  sentences and common words, and define a term once in plain words ("Hạn mức khả dụng là phần lương bạn
  đã làm và có thể ứng trước").
- **Front-load:** the key fact or number comes first in every sentence, toast and notification.
- **No anglicisms or unexplained abbreviations** (SĐT, TK, HSD, MNV) in worker UI. OTP, QR, CCCD and Face ID are
  familiar enough to keep.
- **Screen readers:** every icon-only button has a label ("Hiện số tiền", "Sao chép mã yêu cầu", "Quay lại").
  Amounts get an accessible name in words ("1.000.000 đồng"). Masked values say what they are ("tài khoản đuôi
  6666"). OTP boxes are one field, not six.
- **Never rely on color:** statuses always carry a word ("Thành công", "Đang xử lý", "Không thành công") and
  an icon. Error text is paired with an icon.
- **Room to grow:** Vietnamese runs 10–20% longer than English and stacked diacritics need full line height
  (see `ekko-design-system/references/typography.md`). Copy must survive 200% text size.
- **Inclusive examples:** dummy names across genders and regions ("Nguyễn Văn A", "Trần Thị B"), no
  assumptions about family, religion or spending. Don't judge spending ("chi tiêu hoang phí").

## Step 3: Work method

1. **Find the moment.** Who is reading (worker or HR), where (screen, lock screen, SMS), and what do they feel
   (waiting for money, worried, curious)? Money moments get the most precise copy.
2. **Pick the pattern** in `patterns.md` and the terms from `glossary.md`. Don't invent a synonym.
3. **Write the Vietnamese first,** then the English from the meaning, not word for word.
4. **Check the budget** for the component (`patterns.md` → Length budgets) in both languages.
5. **Run the review:** `review-checklist.md`, then for decks or dumps:
   ```bash
   python3 scripts/lint_copy.py path/to/copy-deck.csv      # or a .txt with one string per line
   ```
   It exits 1 on errors (loan words, wrong money format, "EKKO", "mật khẩu OTP", misspellings, stripped
   diacritics). Warnings and "review" items need judgment.
6. **Hand off** in the copy-deck format (`assets/copy-deck-template.csv`: key, screen, component, vi, en,
   max_length, notes). Use `{placeholders}` for variables and give the format of each in notes.

When you are unsure about a fact (fee size, minimum, deduction rule, speed promise, SMS provider mode), don't
guess in user-facing copy. Write `[confirm: …]` and list it for the team.

## Step 4: Check before you deliver

- [ ] No loan vocabulary for the product (VI and EN). Negations only where they help.
- [ ] Money flows show amount, fee, net and deduction before confirmation, with identical labels downstream.
- [ ] Glossary terms only: ứng lương, hạn mức khả dụng, phí giao dịch, tổng thực nhận, kỳ lương, mã OTP.
- [ ] `1.000.000đ` / `1,000,000 VND`, `dd/mm/yyyy`, 24-hour time, `028 9999 9582`, "Ekko".
- [ ] "bạn", sentence case, full diacritics, one tone-mark style, at most one "!" (good news only).
- [ ] Errors: what happened + how to fix + whether money moved. No bare codes.
- [ ] Fits the length budget in both languages; icon buttons and masked values have spoken labels.
- [ ] Notifications/SMS: no secrets or balances, one SMS segment, no links except ekko.vn.
- [ ] `lint_copy.py` passes with 0 errors on the deck.

## File map

```
SKILL.md                         ← you are here
references/
  glossary.md                    VI↔EN terms, not-a-loan rule, B2B terms, brand lines, source tags
  patterns.md                    length budgets + templates per component, money confirmation, HR portal
  notifications.md               push, inbox, SMS limits, OTP/anti-scam copy, email
  formatting.md                  money, numbers, dates, phones, capitalization, punctuation, diacritics, EN
  examples.md                    before→after rewrites by voice trait and rule
  app-copy-audit.md              known issues in current app copy + how to re-audit from Figma
  review-checklist.md            human checklist + lint rules EK01–EK24
assets/
  copy-deck-template.csv         copy-deck columns with worked rows (lints clean)
scripts/
  lint_copy.py                   runs the automatable lint rules over a CSV deck or text dump
```

Sources: Figma "[Ekko UI] - User Interface" (current app and the new home concept), the app how-to videos
and voice scripts, the Ekko financial-education app's Vietnamese/English string table, and Brand Guideline v2.
Terms marked **Proposed** in `glossary.md` were not found in those sources and need team sign-off.

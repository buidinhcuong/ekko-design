# Ekko Design Skills

Bộ **skill cho Claude (và các AI khác)** giúp AI hiểu và áp dụng đúng **Ekko Design System** khi thiết kế:
app, website, dashboard, slide, pitch deck, poster, social post… Mọi màu, font, spacing, radius, component
đều lấy từ file Figma **[Ekko UI] - Design System**.

> Nguồn: [Figma – [Ekko UI] - Design System](https://www.figma.com/design/mEy0ESGWDUPfX6AKSo15xu) · Brand Guideline v2.0

## Có gì bên trong

| Skill | Dùng khi |
|---|---|
| [`ekko-design-system`](plugins/ekko-design/skills/ekko-design-system/SKILL.md) | Bất kỳ thiết kế nào cho Ekko: UI app/web (HTML, React, Tailwind, Flutter, Figma) và truyền thông brand (poster, social, email…). **Nền tảng**, các skill khác lấy token từ đây |
| [`ekko-slide`](plugins/ekko-design/skills/ekko-slide/SKILL.md) | Slide & bài thuyết trình 1920×1080: pitch deck, deck bán hàng, proposal, báo cáo. Slide master, 24 layout editorial, template HTML, xuất PDF, **deck mẫu 27 slide** |
| [`ekko-social-post`](plugins/ekko-design/skills/ekko-social-post/SKILL.md) | Bài đăng social: Facebook, Instagram, LinkedIn, TikTok, Zalo, YouTube thumbnail, story, carousel, banner, ảnh bìa |
| [`ekko-app-mockup`](plugins/ekko-design/skills/ekko-app-mockup/SKILL.md) | Đặt màn hình app Ekko vào khung điện thoại cho slide, social, landing page, ảnh App Store / Google Play |
| [`ekko-motion`](plugins/ekko-design/skills/ekko-motion/SKILL.md) | Chuyển động & video: hoạt ảnh UI, logo reveal, K-Wave động, video hướng dẫn, reel/TikTok (CSS, GSAP, Lottie, Rive, Remotion) |
| [`ekko-ux-writing`](plugins/ekko-design/skills/ekko-ux-writing/SKILL.md) | Câu chữ trong app (Việt/Anh): nút, lỗi, thông báo, push/SMS, OTP, onboarding, thuật ngữ ứng lương, định dạng tiền & ngày |

Skill `ekko-design-system` gồm:
- **Token** (302 biến Figma): màu primitive + semantic (light/dark), typography (Bricolage Grotesque + Newsreader 60pt cho chữ nghiêng),
  spacing, radius, shadow, focus ring, gradient, grid. Có sẵn dạng **CSS variables**, **Tailwind v4/v3**, **JSON**.
- **Quy tắc dùng màu, chữ, layout**, cả bảng tương phản WCAG đã đo.
- **Spec 60+ component** (Button, Input, Badge, Alert, Toast, Table, Tabs, Sidebar…) đo từ Figma.
- **4.567 icon** (Hugeicons) có index tìm kiếm, kèm 14 icon SVG thông dụng.
- **Logo SVG** (primary / secondary / symbol × 4 màu), **K-Wave**, giọng văn, tagline.
- **Thư viện K-Wave line**: 15 đường vẽ tay từ file Graphic Design, đổi màu theo nền (bảng màu DS) và đổi độ dày
  (hairline / line / bold / ribbon, tính bằng px). Mở `assets/k-wave/lines/preview.html` để chọn và tải SVG.
- **UI starter** (dashboard có light/dark).
- **Script cập nhật**: export từ Figma → `tokens.json` → sinh lại CSS/Tailwind/tài liệu.

Các skill chuyên sâu (luôn dùng cùng `ekko-design-system`):
- **`ekko-slide`**: slide master 1920×1080 (header, lề, cỡ chữ, nền), **24 layout editorial** trên lưới 12 cột
  (`assets/templates/slide-layouts.html` xem trực tiếp, ← →, phím G xem dạng lưới), K-Wave làm nền slide chuyển chương,
  quy tắc cân bằng chữ/khoảng trống, xuất PDF, và **deck mẫu hoàn chỉnh 27 slide** Financial Health Package
  (`assets/examples/financial-health-deck/`: mã nguồn, ảnh xem trước từng slide, bảng giải thích layout từng slide).
- **`ekko-social-post`**: kích thước & vùng an toàn từng nền tảng, công thức 10 dạng post, K-Wave chạy liền qua carousel,
  hashtag pill, line text, copy & hashtag theo giọng Ekko. 5 template HTML + `scripts/render.py` xuất PNG/PDF đúng kích thước.
- **`ekko-app-mockup`**: khung điện thoại riêng của Ekko (4 màu, không dùng hình thiết bị có bản quyền), màn hình mẫu 402×874
  dựng từ token, công cụ **mockup composer** (kéo thả ảnh chụp màn hình → xuất PNG), template slide/social/App Store (brand v2).
- **`ekko-motion`**: thang chuyển động đề xuất (thời lượng, easing CSS + GSAP), hoạt ảnh UI, cảnh video (intro, "Bước 1/4", outro
  "Có Ekko là Ok!"), vùng an toàn Reels/TikTok, âm thanh (-14 LUFS, nhạc có bản quyền), mẫu kịch bản voice, demo GSAP 1920×1080.
- **`ekko-ux-writing`**: bảng thuật ngữ lấy từ app thật (ứng lương, hạn mức, kỳ lương…), quy tắc "không phải khoản vay",
  mẫu câu theo component, định dạng `1.000.000đ` / `31/01/2026`, danh sách lỗi câu chữ hiện có trong app, và `lint_copy.py` kiểm tra copy tự động.

## Cài đặt

### 1. Claude Code (khuyên dùng: tự cập nhật được)

Trong Claude Code (terminal hoặc app desktop, tab Code):

```text
/plugin marketplace add buidinhcuong/ekko-design
/plugin install ekko-design@ekko-design-skills
```

Hoặc từ terminal:

```bash
claude plugin marketplace add buidinhcuong/ekko-design
```

```bash
claude plugin install ekko-design@ekko-design-skills
```

**Lấy bản mới** khi repo được cập nhật: `/plugin` → tab *Marketplaces* → *Update marketplace*, hoặc:

```bash
claude plugin marketplace update ekko-design-skills
```

```bash
claude plugin update ekko-design@ekko-design-skills
```

Có thể bật *auto-update* cho marketplace này trong `/plugin` → *Marketplaces*.

> **Repo private?** Claude Code dùng quyền git sẵn có trên máy. Hãy đảm bảo `git clone` repo này chạy
> được (đăng nhập bằng `gh auth login`, hoặc dùng SSH key đã thêm vào GitHub).

### 2. Claude.ai / app Claude (Chat, Cowork)

1. Tải các file `.zip` từ mục **Releases** của repo (hoặc tự tạo bằng `./scripts/package-skills.sh`).
2. Vào **Settings → Capabilities → Skills** (hoặc *Customize → Skills*) → **Upload skill** → chọn file zip.
   Luôn upload `ekko-design-system.zip`; các skill còn lại (`ekko-social-post`, `ekko-app-mockup`, `ekko-motion`,
   `ekko-ux-writing`) upload thêm tuỳ nhu cầu. Chúng cần `ekko-design-system` để lấy token, logo và font.
3. Bật skill. Từ đó Claude tự dùng khi bạn nhờ thiết kế cho Ekko.

Khi có bản mới thì upload lại file zip mới.

### 3. AI khác (ChatGPT, Gemini, Cursor, Codex, Copilot…)

Skill chỉ là Markdown + file tài nguyên, nên AI nào cũng đọc được:
- **ChatGPT / Gemini / Claude Projects:** tải `SKILL.md` và các file trong `references/` lên phần *Knowledge / Files*
  của Project/GPT/Gem. Thêm chỉ dẫn: *"Luôn tuân thủ SKILL.md khi thiết kế cho Ekko."*
- **Cursor / Windsurf / Copilot:** copy thư mục `ekko-design-system/` vào project (vd. `.ai/ekko-design-system/`)
  rồi thêm vào `AGENTS.md`/`.cursorrules`: *"Khi làm UI, đọc .ai/ekko-design-system/SKILL.md và dùng
  assets/tokens/ekko-tokens.css."*
- **Codex CLI:** copy thư mục skill vào `~/.codex/skills/`.

## Cách dùng (ví dụ prompt)

- "Thiết kế màn hình **ứng lương** cho app Ekko (mobile, light + dark), xuất HTML."
- "Làm **pitch deck 10 slide** giới thiệu Ekko cho nhà đầu tư."
- "Tạo **landing page** cho tính năng ứng lương bằng React + Tailwind."
- "Review màn hình này xem có đúng Ekko Design System không." *(đính kèm ảnh)*
- "Dựng **dashboard HR** trong Figma bằng component của thư viện Ekko."
- "Làm **carousel 3 slide** Facebook về mẹo quản lý chi tiêu cho công nhân." *(ekko-social-post)*
- "Đặt 3 ảnh chụp màn hình này vào **khung điện thoại** làm ảnh App Store." *(ekko-app-mockup)*
- "Dựng **video hướng dẫn ứng lương** dọc 1080×1920 bằng Remotion, kèm kịch bản voice." *(ekko-motion)*
- "Viết lại **thông báo lỗi** và nội dung nút cho màn hình xác nhận ứng lương." *(ekko-ux-writing)*

Trong Claude Code có thể gọi trực tiếp bằng `/ekko-design:ekko-design-system`, `/ekko-design:ekko-slide`, `/ekko-design:ekko-social-post`,
`/ekko-design:ekko-app-mockup`, `/ekko-design:ekko-motion`, `/ekko-design:ekko-ux-writing`.

## Cấu trúc repo

```
ekko-design-skills/
├── .claude-plugin/marketplace.json      # khai báo marketplace (Claude Code)
├── plugins/ekko-design/
│   ├── .claude-plugin/plugin.json
│   └── skills/
│       ├── ekko-design-system/          # nền tảng
│       │   ├── SKILL.md                 # điểm vào: quy tắc + cheat sheet
│       │   ├── references/              # màu, chữ, layout, component, icon, brand, K-Wave, token
│       │   ├── assets/                  # tokens (CSS/Tailwind/JSON), fonts, logos, k-wave, icons, ui-starter
│       │   └── scripts/                 # export-figma.js, build_tokens.py
│       ├── ekko-slide/                  # slide master, 24 layout, template, deck mẫu 27 slide
│       ├── ekko-social-post/            # template post + render.py
│       ├── ekko-app-mockup/             # khung điện thoại, composer, template + render.py
│       ├── ekko-motion/                 # motion tokens, demo GSAP, tài liệu video/âm thanh
│       └── ekko-ux-writing/             # thuật ngữ, mẫu câu, lint_copy.py
├── scripts/package-skills.sh            # đóng gói .zip cho claude.ai
├── docs/CONTRIBUTING.md                 # cập nhật token, thêm skill mới, phát hành
├── AGENTS.md                            # hướng dẫn cho AI khi bảo trì repo
└── CHANGELOG.md
```

## Cập nhật & thêm skill mới

Xem **[docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)**. Tóm tắt:
- **Figma đổi token:** chạy `export-figma.js` trong Figma → cập nhật `tokens.json` →
  `python3 plugins/ekko-design/skills/ekko-design-system/scripts/build_tokens.py` → tăng version → push.
- **Thêm skill:** tạo `plugins/ekko-design/skills/ekko-<tên>/SKILL.md`, tham chiếu `ekko-design-system` để lấy token.

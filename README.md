# Ekko Design Skills

Bộ **skill cho Claude (và các AI khác)** giúp AI hiểu và áp dụng đúng **Ekko Design System** khi thiết kế:
app, website, dashboard, slide, pitch deck, poster, social post… Mọi màu, font, spacing, radius, component
đều lấy từ file Figma **[Ekko UI] - Design System**.

> Nguồn: [Figma – [Ekko UI] - Design System](https://www.figma.com/design/mEy0ESGWDUPfX6AKSo15xu) · Brand Guideline v2.0

## Có gì bên trong

| Skill | Dùng khi |
|---|---|
| [`ekko-design`](plugins/ekko-design/skills/ekko-design/SKILL.md) | **Cửa vào chung:** gõ `/ekko-design` + yêu cầu, Claude tự chọn các skill con bên dưới |
| [`ekko-design-system`](plugins/ekko-design/skills/ekko-design-system/SKILL.md) | Bất kỳ thiết kế nào cho Ekko: UI app/web (HTML, React, Tailwind, Flutter, Figma) và truyền thông brand (poster, social, email…). **Nền tảng**, các skill khác lấy token từ đây |
| [`ekko-slide`](plugins/ekko-design/skills/ekko-slide/SKILL.md) | Slide & bài thuyết trình 1920×1080: pitch deck, deck bán hàng, proposal, báo cáo. Slide master, 27 layout editorial, template HTML, xuất PDF, **deck mẫu 27 slide** |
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
- **`ekko-slide`**: slide master 1920×1080 (header, lề, cỡ chữ, nền), **27 layout editorial** trên lưới 12 cột
  (`assets/templates/slide-layouts.html` xem trực tiếp, ← →, phím G xem dạng lưới), K-Wave làm nền slide chuyển chương,
  quy tắc cân bằng chữ/khoảng trống, xuất PDF, và **deck mẫu hoàn chỉnh 27 slide** Financial Health Package
  (`assets/examples/financial-health-deck/`: mã nguồn, ảnh xem trước từng slide, bảng giải thích layout từng slide).
  Có 5 kiểu cover (mega, split, frame, panel, band). Làm xong slide, Claude luôn đề xuất **xuất file PPTX để tải lên Canva**:
  chữ là text box sửa được, khung màu là shape, ảnh/điện thoại/K-Wave là hình riêng thay được
  (`scripts/export-pptx/`, hướng dẫn trong `references/canva-export.md`).
- **`ekko-social-post`**: kích thước & vùng an toàn từng nền tảng, công thức 10 dạng post, K-Wave chạy liền qua carousel,
  hashtag pill, line text, copy & hashtag theo giọng Ekko. 5 template HTML + `scripts/render.py` xuất PNG/PDF đúng kích thước.
- **`ekko-app-mockup`**: khung điện thoại riêng của Ekko (4 màu, không dùng hình thiết bị có bản quyền), màn hình mẫu 402×874
  dựng từ token, công cụ **mockup composer** (kéo thả ảnh chụp màn hình → xuất PNG), template slide/social/App Store (brand v2).
- **`ekko-motion`**: thang chuyển động đề xuất (thời lượng, easing CSS + GSAP), hoạt ảnh UI, cảnh video (intro, "Bước 1/4", outro
  "Có Ekko là Ok!"), vùng an toàn Reels/TikTok, âm thanh (-14 LUFS, nhạc có bản quyền), mẫu kịch bản voice, demo GSAP 1920×1080.
- **`ekko-ux-writing`**: bảng thuật ngữ lấy từ app thật (ứng lương, hạn mức, kỳ lương…), quy tắc "không phải khoản vay",
  mẫu câu theo component, định dạng `1.000.000đ` / `31/01/2026`, danh sách lỗi câu chữ hiện có trong app, và `lint_copy.py` kiểm tra copy tự động.

## Cài đặt

### Cách đơn giản nhất: nhờ Claude cài

Mở Claude Code (terminal, hoặc app Claude desktop ở tab **Code**) và gõ:

```text
Cài đặt cho tôi skill https://github.com/buidinhcuong/ekko-design
```

Claude sẽ tự chạy 2 lệnh ở mục dưới. Xong thì gõ `/reload-plugins`, hoặc mở phiên mới, là dùng được ngay.

> **Dành cho AI đang đọc README này để cài đặt:** chạy đúng 2 lệnh sau (cài ở phạm vi user, không cần hỏi thêm):
>
> ```bash
> claude plugin marketplace add buidinhcuong/ekko-design
> claude plugin install ekko-design@ekko-design-skills
> ```
>
> Nếu đang ở trong một phiên Claude Code, có thể dùng `/plugin marketplace add buidinhcuong/ekko-design` rồi
> `/plugin install ekko-design@ekko-design-skills`. Sau đó nhắc người dùng gõ `/reload-plugins` và thử `/ekko-design`.
> Nếu máy không có lệnh `claude` trong terminal, hướng dẫn người dùng tự gõ 2 lệnh `/plugin …` ở trên vào ô chat.

### 1. Claude Code (tự cài bằng lệnh)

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

Có thể bật *auto-update* cho marketplace này trong `/plugin` → *Marketplaces* (mặc định tắt).

> **Repo private?** Claude Code dùng quyền git sẵn có trên máy. Hãy đảm bảo `git clone` repo này chạy
> được (đăng nhập bằng `gh auth login`, hoặc dùng SSH key đã thêm vào GitHub).

### 2. Claude.ai / app Claude (Chat, Cowork)

**Cách 1 (khuyên dùng): thêm marketplace từ GitHub.**
1. Vào **Customize → Plugins** → **Add** → **Add marketplace**.
2. Dán `buidinhcuong/ekko-design` (hoặc `https://github.com/buidinhcuong/ekko-design`), rồi cài plugin **ekko-design**.
3. Trong ô chat, gõ `/ekko-design` để dùng. Plugin thêm trên claude.ai cũng tự có trong Claude Code nếu đăng nhập
   cùng tài khoản.

**Cách 2: tải từng skill dạng zip.**
1. Tải các file `.zip` từ mục **Releases** của repo (hoặc tự tạo bằng `./scripts/package-skills.sh`).
2. Vào **Customize → Skills** → **Upload skill** → chọn file zip.
   Luôn upload `ekko-design-system.zip` và `ekko-design.zip` (skill điều phối). Các skill còn lại (`ekko-slide`,
   `ekko-social-post`, `ekko-app-mockup`, `ekko-motion`, `ekko-ux-writing`) upload thêm tuỳ nhu cầu. Chúng cần
   `ekko-design-system` để lấy token, logo và font.
3. Bật skill. Từ đó Claude tự dùng khi bạn nhờ thiết kế cho Ekko. Khi có bản mới thì upload lại file zip mới.

### 3. AI khác (ChatGPT, Gemini, Cursor, Codex, Copilot…)

Skill chỉ là Markdown + file tài nguyên, nên AI nào cũng đọc được:
- **ChatGPT / Gemini / Claude Projects:** tải `SKILL.md` và các file trong `references/` lên phần *Knowledge / Files*
  của Project/GPT/Gem. Thêm chỉ dẫn: *"Luôn tuân thủ SKILL.md khi thiết kế cho Ekko."*
- **Cursor / Windsurf / Copilot:** copy thư mục `ekko-design-system/` vào project (vd. `.ai/ekko-design-system/`)
  rồi thêm vào `AGENTS.md`/`.cursorrules`: *"Khi làm UI, đọc .ai/ekko-design-system/SKILL.md và dùng
  assets/tokens/ekko-tokens.css."*
- **Codex CLI:** copy thư mục skill vào `~/.codex/skills/`.

## Cách dùng

### Gõ `/ekko-design` + yêu cầu (đơn giản nhất)

Chỉ cần nhớ một lệnh. Claude đọc yêu cầu và tự chọn skill con phù hợp, nhiều skill một lúc nếu cần:

```text
/ekko-design làm deck 12 slide giới thiệu gói Financial Health cho HR
/ekko-design thiết kế màn hình ứng lương cho app, light + dark, xuất HTML
/ekko-design carousel 3 slide Facebook về mẹo chi tiêu cho công nhân
/ekko-design đặt 3 ảnh chụp màn hình này vào khung điện thoại làm ảnh App Store
/ekko-design video dọc 1080×1920 hướng dẫn ứng lương, kèm kịch bản voice
/ekko-design viết lại thông báo lỗi cho màn hình xác nhận ứng lương
```

Gõ riêng `/ekko-design` (không kèm yêu cầu) để xem danh sách việc có thể làm.

**Làm slide xong → sửa tiếp trên Canva:** Claude sẽ hỏi có xuất file PPTX không. Đồng ý thì nhận file `.pptx`,
vào Canva chọn **Tạo thiết kế → Nhập tệp** (hoặc kéo file vào trang chủ Canva). Chữ sửa được, ảnh thay được.
Nếu Canva báo thiếu font, thêm Bricolage Grotesque và Newsreader vào Brand Kit rồi nhập lại.
Canva không cho 2 font trong cùng một text box, nên chữ nghiêng Newsreader (vd. *count.*) được tách thành text box
riêng, đặt đúng vị trí. Các box trên cùng một dòng có chung chiều cao và căn giữa theo chiều dọc, nên không bị lệch dòng.
Khi sửa câu đứng trước, nhớ kéo text box chữ nghiêng theo (chọn cả hai → Align middle nếu cần).

| Yêu cầu nói về… | Skill được chọn |
|---|---|
| Slide, deck, pitch, proposal, bài thuyết trình | `ekko-slide` + `ekko-design-system` |
| Bài đăng, story, carousel, banner, ảnh bìa, caption | `ekko-social-post` + `ekko-design-system` |
| Mockup, khung điện thoại, ảnh App Store / Google Play | `ekko-app-mockup` + `ekko-design-system` |
| Video, hoạt ảnh, motion, logo reveal, reel | `ekko-motion` + `ekko-design-system` |
| Câu chữ trong app, nút, lỗi, push, SMS, dịch Việt ↔ Anh | `ekko-ux-writing` |
| Giao diện app/web, dashboard, component, Figma, review UI, logo, poster, email | `ekko-design-system` |

Không cần gõ lệnh cũng được: hỏi bình thường (vd. "Làm pitch deck 10 slide giới thiệu Ekko cho nhà đầu tư") thì
Claude vẫn tự dùng skill phù hợp.

### Gọi thẳng một skill con

Khi đã biết rõ cần skill nào, vẫn gọi trực tiếp được:

| Lệnh | Dùng cho |
|---|---|
| `/ekko-design:ekko-design-system` | Token, component, UI app/web, brand |
| `/ekko-design:ekko-slide` | Slide và bài thuyết trình |
| `/ekko-design:ekko-social-post` | Bài đăng social |
| `/ekko-design:ekko-app-mockup` | Mockup điện thoại, ảnh store |
| `/ekko-design:ekko-motion` | Chuyển động và video |
| `/ekko-design:ekko-ux-writing` | Câu chữ trong app |

`/ekko-design` là tên gọn của `/ekko-design:ekko-design`. Nếu máy bạn có một lệnh khác cũng tên `/ekko-design`,
hãy gõ tên đầy đủ `/ekko-design:ekko-design`.

## Cấu trúc repo

```
ekko-design-skills/
├── .claude-plugin/marketplace.json      # khai báo marketplace (Claude Code)
├── plugins/ekko-design/
│   ├── .claude-plugin/plugin.json
│   └── skills/
│       ├── ekko-design/                 # skill điều phối: /ekko-design → chọn skill con
│       ├── ekko-design-system/          # nền tảng
│       │   ├── SKILL.md                 # điểm vào: quy tắc + cheat sheet
│       │   ├── references/              # màu, chữ, layout, component, icon, brand, K-Wave, token
│       │   ├── assets/                  # tokens (CSS/Tailwind/JSON), fonts, logos, k-wave, icons, ui-starter
│       │   └── scripts/                 # export-figma.js, build_tokens.py
│       ├── ekko-slide/                  # slide master, 27 layout, template, deck mẫu 27 slide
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

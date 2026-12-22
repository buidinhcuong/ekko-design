# Ekko Design Skills

Bộ **skill cho Claude (và các AI khác)** giúp AI hiểu và áp dụng đúng **Ekko Design System** khi thiết kế:
app, website, dashboard, slide, pitch deck, poster, social post… Mọi màu, font, spacing, radius, component
đều lấy từ file Figma **[Ekko UI] - Design System**.

> Nguồn: [Figma – [Ekko UI] - Design System](https://www.figma.com/design/mEy0ESGWDUPfX6AKSo15xu) · Brand Guideline v2.0

**Dùng ngay, không cần cài:** mở Claude, ChatGPT hay Gemini và gõ
`Dùng skill https://github.com/buidinhcuong/ekko-design tạo cho tôi …` ([xem mục Cách dùng](#cách-nhanh-nhất-dán-link-skill-vào-chat-không-cần-cài)).

## Có gì bên trong

| Skill | Dùng khi |
|---|---|
| [`ekko-design`](plugins/ekko-design/skills/ekko-design/SKILL.md) | **Cửa vào chung:** gõ `/ekko-design` + yêu cầu, Claude tự chọn các skill con bên dưới |
| [`ekko-design-system`](plugins/ekko-design/skills/ekko-design-system/SKILL.md) | Bất kỳ thiết kế nào cho Ekko: UI app/web (HTML, React, Tailwind, Flutter, Figma) và truyền thông brand (poster, social, email…). **Nền tảng**, các skill khác lấy token từ đây |
| [`ekko-slide`](plugins/ekko-design/skills/ekko-slide/SKILL.md) | Slide & bài thuyết trình 1920×1080: pitch deck, deck bán hàng, proposal, báo cáo. Slide master, 2 kiểu deck (Deck 01: 27 layout editorial; Deck 02: 14 layout lưới editorial), template HTML, xuất PDF, **deck mẫu 27 slide cho mỗi kiểu**. Luôn hỏi chọn Deck 01 hay Deck 02 trước |
| [`ekko-social-post`](plugins/ekko-design/skills/ekko-social-post/SKILL.md) | Bài đăng social: Facebook, Instagram, LinkedIn, TikTok, Zalo, YouTube thumbnail, story, carousel, banner, ảnh bìa |
| [`ekko-app-mockup`](plugins/ekko-design/skills/ekko-app-mockup/SKILL.md) | Đặt màn hình app Ekko vào khung điện thoại cho slide, social, landing page, ảnh App Store / Google Play. Cặp điện thoại 3D chân thực cho cover deck và ảnh minh hoạ lớn |
| [`ekko-motion`](plugins/ekko-design/skills/ekko-motion/SKILL.md) | Chuyển động & video: hoạt ảnh UI, logo reveal, K-Wave động, video hướng dẫn, reel/TikTok (CSS, GSAP, Lottie, Rive, Remotion) |
| [`ekko-ux-writing`](plugins/ekko-design/skills/ekko-ux-writing/SKILL.md) | Câu chữ trong app (Việt/Anh): nút, lỗi, thông báo, push/SMS, OTP, onboarding, thuật ngữ ứng lương, định dạng tiền & ngày |

Skill `ekko-design-system` gồm:
- **Token** (302 biến Figma): màu primitive + semantic (light/dark), typography (Bricolage Grotesque + Newsreader 60pt cho chữ nghiêng),
  spacing, radius, shadow, focus ring, gradient, grid. Có sẵn dạng **CSS variables**, **Tailwind v4/v3**, **JSON**.
- **Quy tắc dùng màu, chữ, layout**, cả bảng tương phản WCAG đã đo.
- **Spec 60+ component** (Button, Input, Badge, Alert, Toast, Table, Tabs, Sidebar…) đo từ Figma.
- **4.567 icon** (Hugeicons) có index tìm kiếm, kèm 14 icon SVG thông dụng.
- **Logo SVG** (primary / secondary / symbol × 4 màu), **K-Wave**, giọng văn, tagline.
- **Thư viện ảnh thật của Ekko** (`assets/photos/`): 21 ảnh buổi đào tạo tại EEVN (đội Ekko, diễn giả, khán giả,
  bàn đăng ký, quà tặng, banner), kèm danh mục `references/photos.md` ghi rõ ảnh nào có tên khách hàng hay câu cam kết
  "miễn phí" để AI chọn đúng ảnh.
- **Thư viện K-Wave line**: 15 đường vẽ tay từ file Graphic Design, đổi màu theo nền (bảng màu DS) và đổi độ dày
  (hairline / line / bold / ribbon, tính bằng px). Mở `assets/k-wave/lines/preview.html` để chọn và tải SVG.
- **Mascot Ekko** (`assets/mascot/`): 54 sticker gấu-bạch tuộc xanh từ Figma Ekko UI, PNG nền trong 512 px, kèm
  `references/mascot.md` ghi tâm trạng, chỗ nên dùng và quy tắc dùng **tiết chế** (2–4 sticker một deck, tối đa
  1 sticker một slide; không đặt cạnh logo khách hàng, trên ảnh hay trên nền Payday Blue). Sticker 53–54 chỉ dùng nội bộ.
- **Tiết chế màu**: mỗi slide/bài đăng/màn hình tối đa 3 màu thương hiệu (tính cả nền, thường là 2), thẻ và khung
  dùng màu trung tính, biểu đồ dùng các sắc của một màu.
- **UI starter** (dashboard có light/dark).
- **Script cập nhật**: export từ Figma → `tokens.json` → sinh lại CSS/Tailwind/tài liệu.

Các skill chuyên sâu (luôn dùng cùng `ekko-design-system`):
- **`ekko-slide`**: slide master 1920×1080 (header, lề, cỡ chữ, nền), **27 layout editorial** trên lưới 12 cột
  (`assets/templates/slide-layouts.html` xem trực tiếp, ← →, phím G xem dạng lưới), K-Wave làm nền slide chuyển chương,
  quy tắc cân bằng chữ/khoảng trống, xuất PDF, và **deck mẫu hoàn chỉnh 27 slide** Financial Health Package
  (`assets/examples/financial-health-deck/`: mã nguồn, ảnh xem trước từng slide, bảng giải thích layout từng slide).
  Đây là **Deck 01**. **Deck 02** (`assets/examples/financial-health-deck-02/`) cùng nội dung và hình ảnh nhưng theo
  kiểu **lưới editorial**: ô kẻ đường 3 px, ảnh tràn ô, chữ hiển thị cực lớn, 14 layout E01–E14
  (`templates/editorial-grid.css`, `references/editorial-grid.md`). Khi ai đó yêu cầu làm deck/slide, skill luôn
  hiển thị ảnh xem trước (`assets/examples/deck-choices.jpg`) và hỏi chọn Deck 01 hay Deck 02 trước.
  Có 5 kiểu cover (mega, split, frame, panel, band). **Trong Claude, deck mặc định là Claude Slides sửa trực tiếp
  trên trình sửa slide của Claude**: bấm vào chữ là sửa, chọn/di chuyển/thay được từng ảnh và khung; tiêu đề có 2 font
  (Bricolage + chữ nghiêng Newsreader) nằm trong **một** text box (`scripts/export-pptx/export-claude-slides.mjs`,
  hướng dẫn trong `references/claude-slides.md`). Làm xong slide, AI (Claude, Codex, Gemini, Cursor, Copilot, ChatGPT) luôn đề xuất **xuất file PPTX để tải lên Canva**:
  chữ là text box sửa được, khung màu là shape, ảnh/điện thoại/K-Wave là hình riêng thay được
  (`scripts/export-pptx/`, hướng dẫn trong `references/canva-export.md`).
- **`ekko-social-post`**: kích thước & vùng an toàn từng nền tảng, công thức 10 dạng post, K-Wave chạy liền qua carousel,
  hashtag pill, line text, copy & hashtag theo giọng Ekko. 18 template HTML + `scripts/render.py` xuất PNG/PDF đúng kích thước,
  trong đó 13 layout dựng lại từ ảnh tham khảo của team design: ra mắt app, bento, câu tuyên bố + vật thể,
  hero ngang, poster lễ dạng mosaic, ảnh người + tiêu đề, sóng thành icon, ảnh trong ô cửa sóng, câu tuyên bố trên
  dải sóng, tile chốt thương hiệu, poster ảnh + QR, chữ kèm hình khối, story chia đôi; kèm hướng dẫn lấy gì và không lấy gì từ ảnh tham khảo.
- **`ekko-app-mockup`**: 4 khung điện thoại Ekko (Đen, Đỏ mận, Xanh, Bạc; có Dynamic Island), **cặp điện thoại 3D**
  (2 kiểu `fan` và `lean`, script `compose_3d.py` ghép màn hình thật vào, 6 ảnh PNG có sẵn trong `assets/mockups-3d/`,
  dùng cho cover deck và ảnh minh hoạ lớn), **191 màn hình thật**
  (xuất từ trang *UI Version 2.0* trong Figma; có luồng **Ekko Later** 21 màn; luồng Thanh toán dùng bản xuất trước đó) kèm danh mục tra cứu. Mockup **chỉ dùng UI thật**: không vẽ, không thêm, không sửa UI;
  chỉ được đổi phí ứng lương (tổng thực nhận tính lại theo); không dùng màn hình có "Khoản phải trả". Mọi điện thoại
  luôn có **thanh status bar** ở đầu màn hình (Status Bar/Pro trong Figma Ekko UI: 9:41, Dynamic Island), kể cả khi
  màn hình dài được cuộn xuống. **HR portal** (web cho công ty khách hàng): 3 màn hình desktop thật (Dashboard, Báo cáo
  theo nhân viên, Thông tin công ty) trong khung laptop MacBook, dùng cho mọi phần nói về hệ thống quản trị. Có công cụ
  **mockup composer** (kéo thả màn hình → xuất PNG), template slide/social/App Store (brand v2).
- **`ekko-motion`**: thang chuyển động đề xuất (thời lượng, easing CSS + GSAP), hoạt ảnh UI, cảnh video (intro, "Bước 1/4", outro
  "Có Ekko là Ok!"), vùng an toàn Reels/TikTok, âm thanh (-14 LUFS, nhạc có bản quyền), mẫu kịch bản voice, demo GSAP 1920×1080.
- **`ekko-ux-writing`**: bảng thuật ngữ lấy từ app thật (ứng lương, hạn mức, kỳ lương…), quy tắc "không phải khoản vay",
  mẫu câu theo component, định dạng `1.000.000đ` / `31/01/2026`, danh sách lỗi câu chữ hiện có trong app, và `lint_copy.py` kiểm tra copy tự động.

## Cài đặt

Skill dùng được trên Claude, ChatGPT, Codex, Gemini, Cursor, GitHub Copilot… Chọn dòng của bạn:

| Bạn dùng | Cách cài | Hướng dẫn |
|---|---|---|
| **Claude Code** (terminal, app desktop tab Code) | Nhờ Claude cài, hoặc 2 lệnh `/plugin` | [Mục 1](#1-claude-code) |
| **Claude.ai / app Claude** (Chat, Cowork) | Thêm marketplace, hoặc upload zip | [Mục 2](#2-claudeai--app-claude-chat-cowork) |
| **Codex** (OpenAI: CLI, app, VS Code) | Nhờ Codex cài, hoặc 1 lệnh | [Mục 3](#3-codex-gemini-cli-cursor-github-copilot) |
| **Gemini CLI** | Nhờ Gemini cài, hoặc 1 lệnh | [Mục 3](#3-codex-gemini-cli-cursor-github-copilot) |
| **Cursor**, **GitHub Copilot** (VS Code, Copilot CLI) | 1 lệnh | [Mục 3](#3-codex-gemini-cli-cursor-github-copilot) |
| **ChatGPT** (có mục Skills) | Upload 1 file zip | [Mục 4](#4-chatgpt-skills) |
| **Gemini app** (Gem), **ChatGPT** Project / GPT, **Claude** Project, NotebookLM | Upload file kiến thức + dán chỉ dẫn | [Mục 5](#5-gemini-gem-chatgpt-project--gpt-claude-project) |

File tải về luôn nằm ở **[Releases mới nhất](https://github.com/buidinhcuong/ekko-design/releases/latest)**:

| File | Dùng cho |
|---|---|
| [`ekko-design-all-in-one.zip`](https://github.com/buidinhcuong/ekko-design/releases/latest/download/ekko-design-all-in-one.zip) | ChatGPT Skills (cả 7 skill trong 1 file) |
| [`ekko-design-knowledge.zip`](https://github.com/buidinhcuong/ekko-design/releases/latest/download/ekko-design-knowledge.zip) | Gemini Gem, ChatGPT Project/GPT, Claude Project, NotebookLM |
| `ekko-design-system.zip`, `ekko-design.zip`, `ekko-slide.zip`… | claude.ai, upload từng skill |

### Cách đơn giản nhất: nhờ AI cài

Mở **Claude Code**, **Codex**, **Gemini CLI**, **Cursor** hoặc **Copilot** (chế độ Agent) và gõ:

```text
Cài đặt cho tôi skill https://github.com/buidinhcuong/ekko-design
```

AI sẽ tự chạy lệnh phù hợp với nó (xem mục dưới). Xong thì mở phiên/cuộc trò chuyện mới là dùng được.

> **Dành cho AI đang đọc README này để cài đặt** (cài ở phạm vi user, không cần hỏi thêm):
>
> - **Claude Code:** chạy 2 lệnh
>   ```bash
>   claude plugin marketplace add buidinhcuong/ekko-design
>   claude plugin install ekko-design@ekko-design-skills
>   ```
>   Nếu đang ở trong một phiên Claude Code, có thể dùng `/plugin marketplace add buidinhcuong/ekko-design` rồi
>   `/plugin install ekko-design@ekko-design-skills`. Sau đó nhắc người dùng gõ `/reload-plugins` và thử `/ekko-design`.
>   Nếu máy không có lệnh `claude` trong terminal, hướng dẫn người dùng tự gõ 2 lệnh `/plugin …` ở trên vào ô chat.
> - **Codex / Gemini CLI / Cursor / GitHub Copilot:** chạy lệnh ở [mục 3](#3-codex-gemini-cli-cursor-github-copilot)
>   với đúng tên agent của bạn (`codex`, `gemini`, `cursor`, `copilot`), rồi nhắc người dùng khởi động lại agent.

### 1. Claude Code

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
1. Tải các file `.zip` từ **[Releases mới nhất](https://github.com/buidinhcuong/ekko-design/releases/latest)**
   (hoặc tự tạo bằng `./scripts/package-skills.sh`). Muốn gọn thì upload một file `ekko-design-all-in-one.zip` thay cho từng file.
2. Vào **Customize → Skills** → **Upload skill** → chọn file zip.
   Luôn upload `ekko-design-system.zip` và `ekko-design.zip` (skill điều phối). Các skill còn lại (`ekko-slide`,
   `ekko-social-post`, `ekko-app-mockup`, `ekko-motion`, `ekko-ux-writing`) upload thêm tuỳ nhu cầu. Chúng cần
   `ekko-design-system` để lấy token, logo và font.
3. Bật skill. Từ đó Claude tự dùng khi bạn nhờ thiết kế cho Ekko. Khi có bản mới thì upload lại file zip mới.

### 3. Codex, Gemini CLI, Cursor, GitHub Copilot

Các AI này đọc skill theo chuẩn mở **Agent Skills** (thư mục có `SKILL.md`), nên dùng nguyên bộ skill như Claude.
Chạy **1 lệnh** trong Terminal, thay `codex` bằng tên AI bạn dùng:

**macOS / Linux:**

```bash
curl -fsSL https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.sh | bash -s -- codex
```

**Windows (PowerShell):**

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/scripts/install.ps1))) codex
```

| Tên trong lệnh | AI | Skill được chép vào |
|---|---|---|
| `codex` | Codex (CLI, app, extension VS Code) | `~/.agents/skills/` |
| `gemini` | Gemini CLI | `~/.gemini/skills/` |
| `cursor` | Cursor | `~/.cursor/skills/` |
| `copilot` | GitHub Copilot (VS Code, Copilot CLI) | `~/.copilot/skills/` |
| `all` | Cả 4 AI trên | |
| `project` | Chỉ thư mục dự án đang mở (Codex, Gemini CLI đọc được) | `./.agents/skills/` |

Ghi được nhiều tên một lúc: `… | bash -s -- codex gemini`. Xong thì **khởi động lại** AI (hoặc mở cuộc trò chuyện mới).

- **Lấy bản mới:** chạy lại đúng lệnh trên. Lệnh chỉ thay các thư mục `ekko-*`, không đụng skill khác.
- **Gỡ:** thêm `--uninstall` (Windows: `-Uninstall`), ví dụ `… | bash -s -- --uninstall codex`.
- **Đã clone repo:** chạy thẳng `./scripts/install.sh codex` (Windows: `.\scripts\install.ps1 codex`).
- **Gemini CLI:** gõ `/skills list` để kiểm tra. Khi Gemini hỏi có bật skill Ekko không, chọn đồng ý.

### 4. ChatGPT (Skills)

Dành cho ChatGPT có mục **Skills** (tuỳ gói tài khoản và workspace).

1. Tải [`ekko-design-all-in-one.zip`](https://github.com/buidinhcuong/ekko-design/releases/latest/download/ekko-design-all-in-one.zip).
   File chứa đủ 7 skill trong 1 skill tên `ekko-design`.
2. Trong ChatGPT, vào **Skills → Create → Upload from your computer**, chọn file zip vừa tải. Không cần giải nén.
3. Chờ ChatGPT quét xong rồi bật skill. Từ đó chỉ cần hỏi bình thường, ví dụ
   *"Làm pitch deck 10 slide giới thiệu Ekko cho nhà đầu tư"*.
4. Có bản mới: tải lại file zip và upload đè.

> Nếu skill hiện "đã cài" nhưng ChatGPT báo không dùng được trong phiên này: tải lại file zip mới nhất và upload lại.

### 5. Gemini (Gem), ChatGPT Project / GPT, Claude Project

Cho các trợ lý không có Skills. Bạn tạo một "trợ lý Ekko" có sẵn kiến thức thiết kế:

1. Tải [`ekko-design-knowledge.zip`](https://github.com/buidinhcuong/ekko-design/releases/latest/download/ekko-design-knowledge.zip)
   và giải nén. Bên trong có 6 file kiến thức (`01-ekko-design-system.md` … `06-ekko-ux-writing.md`), file token
   `ekko-tokens.css` và `INSTRUCTIONS.md`.
2. Tạo trợ lý mới:
   - **Gemini:** **Gems** → **New Gem**.
   - **ChatGPT:** **Projects → New project**, hoặc **GPTs → Create**.
   - **Claude:** **Projects → New project**.
3. Mở `INSTRUCTIONS.md`, copy đoạn chỉ dẫn (phần dưới dấu `---`) dán vào ô **Instructions**.
4. Upload các file còn lại vào phần **Knowledge / Files**. Gói 7 file vừa giới hạn 10 file của Gem.
   Nếu trợ lý không nhận `.css`, đổi tên thành `ekko-tokens.txt`.
5. Lưu lại, rồi chat trong Gem/Project đó: *"Thiết kế bài đăng Facebook về ứng lương cho công nhân"*.

Cách này chỉ có phần chữ (quy tắc, token, công thức layout). Logo, font, ảnh, khung điện thoại và template HTML
không đi kèm, nên muốn có file thiết kế hoàn chỉnh thì dùng mục 1–4.

**AI khác** (Windsurf, Cline, Kiro, OpenCode…): nếu AI đọc được thư mục skill, cài kiểu `project` ở mục 3 hoặc
copy `plugins/ekko-design/skills/*` vào thư mục skill của AI đó. Nếu không, dùng gói kiến thức ở mục 5.

## Cách dùng

### Cách nhanh nhất: dán link skill vào chat (không cần cài)

Dùng được với **Claude** (claude.ai, app), **ChatGPT**, **Gemini** và mọi AI đọc được link web. Gõ:

```text
Dùng skill https://github.com/buidinhcuong/ekko-design tạo cho tôi …
```

Ví dụ:

```text
Dùng skill https://github.com/buidinhcuong/ekko-design tạo cho tôi bài đăng Facebook 1080×1350 giới thiệu tính năng ứng lương
Dùng skill https://github.com/buidinhcuong/ekko-design tạo cho tôi deck 8 slide giới thiệu Ekko cho phòng nhân sự
Dùng skill https://github.com/buidinhcuong/ekko-design tạo cho tôi màn hình xác nhận ứng lương, xuất HTML
Dùng skill https://github.com/buidinhcuong/ekko-design viết lại thông báo lỗi khi rút lương không thành công
```

AI tự đọc skill trên GitHub rồi làm theo màu, font, logo, K-Wave và giọng văn của Ekko.

- Cần bật khả năng đọc web của AI: **tìm kiếm web** trong ChatGPT, **web search / fetch** trong Claude. Gemini đọc
  link GitHub sẵn.
- Nếu AI trả lời là không mở được link, gửi lại câu trên một lần nữa, hoặc dùng cách cài ở mục [Cài đặt](#cài-đặt).
- Cách này hợp với việc nhanh: một bài đăng, một màn hình, câu chữ trong app. Làm deck dài, xuất PNG/PDF/PPTX hay
  dùng màn hình app thật thì nên **cài skill** (mục Cài đặt): AI có sẵn font, logo, ảnh và script trên máy, kết quả
  đúng và đều hơn.

> **Dành cho AI được gửi link này:** đọc theo thứ tự, qua link raw (không cần clone repo):
> 1. `https://raw.githubusercontent.com/buidinhcuong/ekko-design/main/plugins/ekko-design/skills/ekko-design/SKILL.md`
>    (cửa vào: chọn skill con theo yêu cầu).
> 2. `SKILL.md` của skill con được chọn, cùng thư mục `plugins/ekko-design/skills/<tên-skill>/`, luôn kèm
>    `ekko-design-system/SKILL.md` (token, logo, K-Wave, quy tắc brand).
> 3. File trong `references/` mà `SKILL.md` đó chỉ tới, nếu cần cho yêu cầu.
>
> Ảnh, logo, font và token lấy qua link raw cùng đường dẫn (vd. `.../skills/ekko-design-system/assets/logos/…`).
> Làm đúng theo skill; nếu không đọc được file nào thì nói rõ với người dùng, không tự bịa màu hay font.

### Gõ `/ekko-design` + yêu cầu (sau khi cài)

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

**Làm slide trong Claude → sửa ngay trên Claude:** dùng `/ekko-design:ekko-slide` trong Claude, AI giao deck dạng
Claude Slides kèm đường link. Mở link là sửa trực tiếp: chữ, font, cỡ, màu, ảnh, khung. Dòng tiêu đề có chữ nghiêng
Newsreader vẫn là một text box duy nhất, sửa cả câu một lần.

**Làm slide xong → sửa tiếp trên Canva:** AI sẽ hỏi có xuất file PPTX không, ở mọi công cụ. Việc xuất cần chạy lệnh
trên máy, nên làm được trong Claude Code, Codex, Gemini CLI, Cursor, Copilot. Trong ChatGPT, Gemini app hay Project,
AI vẫn đề xuất rồi hướng dẫn mở deck sang một trong các công cụ trên để xuất. Đồng ý thì nhận file `.pptx`,
vào Canva chọn **Tạo thiết kế → Nhập tệp** (hoặc kéo file vào trang chủ Canva). Chữ sửa được, ảnh thay được.
Nếu Canva báo thiếu font, thêm Bricolage Grotesque và Newsreader vào Brand Kit rồi nhập lại.
Canva không cho 2 font trong cùng một text box, nên chữ nghiêng Newsreader (vd. *count.*) được tách thành text box
riêng, đặt đúng vị trí. Mỗi box giữ chiều cao riêng của font, các box cùng dòng nằm chung một baseline (chân chữ thẳng hàng).
Khi sửa câu đứng trước, nhớ kéo text box chữ nghiêng theo chiều ngang; đừng dùng Align top/middle/bottom của Canva
cho hai box vì sẽ làm lệch baseline.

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

### Trên AI khác

Cách dùng giống hệt Claude: nói yêu cầu bằng tiếng Việt, AI tự chọn skill. Chỉ khác cách gọi tắt:

| AI | Gọi skill | Ví dụ |
|---|---|---|
| Codex | `$ekko-design` + yêu cầu (gõ `$` để chọn skill), hoặc hỏi bình thường | `$ekko-design làm pitch deck 10 slide cho nhà đầu tư` |
| Gemini CLI | Hỏi bình thường; Gemini tự bật skill và hỏi bạn đồng ý | `Làm carousel 3 slide Facebook cho Ekko` |
| Cursor, GitHub Copilot | Hỏi trong chế độ **Agent**, có thể nhắc tên skill | `Dùng skill ekko-design: thiết kế màn hình ứng lương, xuất HTML` |
| ChatGPT (Skills) | Hỏi bình thường, hoặc nhắc "dùng skill ekko-design" | `Dùng skill ekko-design viết lại thông báo lỗi khi ứng lương` |
| Gem, Project, GPT | Chat trong Gem/Project đã tạo ở mục 5 | `Thiết kế poster tuyển dụng cho Ekko` |

Các skill tạo file HTML/PNG/PDF (slide, mockup, social) cần AI chạy được lệnh trên máy (Claude Code, Codex, Gemini CLI,
Cursor, Copilot Agent) hoặc có công cụ chạy code (ChatGPT, Claude). Trong Gem/Project chỉ có chữ, AI sẽ đưa ra mã HTML
hoặc mô tả thiết kế để bạn dựng tiếp.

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
│       ├── ekko-slide/                  # slide master, 27 + 14 layout, template, Deck 01 + Deck 02
│       ├── ekko-social-post/            # template post + render.py
│       ├── ekko-app-mockup/             # khung điện thoại, composer, template + render.py
│       ├── ekko-motion/                 # motion tokens, demo GSAP, tài liệu video/âm thanh
│       └── ekko-ux-writing/             # thuật ngữ, mẫu câu, lint_copy.py
├── scripts/
│   ├── install.sh, install.ps1          # cài cho Codex, Gemini CLI, Cursor, Copilot (macOS/Linux, Windows)
│   ├── package-skills.sh                # đóng gói zip: từng skill, all-in-one (ChatGPT), knowledge (Gem/Project)
│   └── build_bundles.py                 # tạo 2 gói all-in-one và knowledge
├── .github/workflows/release.yml        # đẩy tag v* → tự build zip và tạo GitHub Release
├── docs/CONTRIBUTING.md                 # cập nhật token, thêm skill mới, phát hành
├── AGENTS.md                            # hướng dẫn cho AI (cài đặt + bảo trì repo); GEMINI.md trỏ tới file này
└── CHANGELOG.md
```

## Cập nhật & thêm skill mới

Xem **[docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)**. Tóm tắt:
- **Figma đổi token:** chạy `export-figma.js` trong Figma → cập nhật `tokens.json` →
  `python3 plugins/ekko-design/skills/ekko-design-system/scripts/build_tokens.py` → tăng version → push.
- **Thêm skill:** tạo `plugins/ekko-design/skills/ekko-<tên>/SKILL.md`, tham chiếu `ekko-design-system` để lấy token.

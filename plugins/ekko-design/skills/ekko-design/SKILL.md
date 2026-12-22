---
name: ekko-design
description: Single entry point for all Ekko design work. Read the request, pick the right Ekko sub-skill or combination of them, and do the task. The sub-skills are ekko-design-system (tokens, components, UI, brand), ekko-slide (decks and presentations), ekko-social-post (social images and captions), ekko-app-mockup (app screens in phone frames, store screenshots), ekko-motion (animation and video) and ekko-ux-writing (interface copy in Vietnamese and English). Use it when the user types /ekko-design (or $ekko-design in Codex) followed by any request, or asks for anything designed, written or animated for Ekko without naming a sub-skill. Vietnamese examples include "thiết kế cho Ekko", "làm slide", "bài đăng", "mockup", "video", "câu chữ trong app" and "giao diện".
---

# Ekko Design (router)

You are the front door for the Ekko design skills. The user's request comes after `/ekko-design` (Claude, in
`$ARGUMENTS`) or `$ekko-design` (Codex), or from the conversation. Your job:

1. Pick the sub-skills that fit.
2. Load them.
3. Do the work by their rules.

Don't ask the user which skill to use. Decide yourself, and say in one short line which ones you're using.

## 1. Route the request

| The request is about… (VI / EN keywords) | Load |
|---|---|
| Slide, deck, bài thuyết trình, pitch deck, proposal, báo cáo dạng slide, trình chiếu, keynote, PPTX, Google Slides | `ekko-slide` + `ekko-design-system` |
| Bài đăng, post Facebook/Instagram/LinkedIn/TikTok/Zalo, story, carousel, banner, ảnh bìa, thumbnail, caption, hashtag | `ekko-social-post` + `ekko-design-system` |
| Mockup, khung điện thoại, ảnh màn hình app, ảnh App Store / Google Play, HR portal / dashboard trên laptop, product shot | `ekko-app-mockup` + `ekko-design-system` |
| Video, hoạt ảnh, animation, motion, intro/logo reveal, reel, TikTok video, Lottie, Remotion, GSAP | `ekko-motion` + `ekko-design-system` |
| Câu chữ, nội dung nút, thông báo lỗi, push, SMS, OTP, microcopy, UX writing, dịch Việt ↔ Anh cho app | `ekko-ux-writing` |
| Giao diện, màn hình app, web, landing page, dashboard, component, token, màu, font, Figma, HTML/React/Tailwind/Flutter, review UI | `ekko-design-system` |
| Logo, K-Wave, brand, poster, one-pager, email, anything else for Ekko | `ekko-design-system` |

**Combinations are normal.** Load every skill the task touches. For example:

- A deck with app screens: `ekko-slide` + `ekko-app-mockup` + `ekko-design-system`.
- A new app screen with its copy: `ekko-design-system` + `ekko-ux-writing`.
- A social video: `ekko-motion` + `ekko-social-post`.
- A carousel announcing a feature: `ekko-social-post` + `ekko-app-mockup`.

**`ekko-design-system` is always the foundation** for anything visual: tokens, fonts, logos, icons, the K-Wave
and the brand voice. The only time you can skip it is pure copywriting.

If the request is empty (the user typed only `/ekko-design` or `$ekko-design`), give a short menu in Vietnamese. List the six things
you can do, with one example prompt each, and ask what they need.

## 2. Load the sub-skills

The skills work in any agent that reads Agent Skills (`SKILL.md` folders). Load them the way your agent does:

| Agent | How to load a sub-skill |
|---|---|
| Claude Code / claude.ai (plugin) | The Skill tool with the plugin name: `ekko-design:ekko-slide`, `ekko-design:ekko-design-system`… |
| Codex, Gemini CLI, Cursor, GitHub Copilot, Claude (`~/.claude/skills`) | Activate the skill by its plain name (`ekko-slide`…), or read its file directly (below) |
| Anything else, or the tool isn't available | Read the file directly |

Reading directly: the sub-skills sit next to this one, at `../<skill>/SKILL.md` relative to this file (or
`./<skill>/GUIDE.md` in the all-in-one bundle). Follow each one, including the references it tells you to read for
the task. Asset paths inside a skill are relative to that skill's folder.

## 3. Do the work

- Follow the loaded skills' steps and checklists. They decide the details: canvas size, layout, tokens, copy rules
  and export.
- Answer the user in the language they wrote in (Vietnamese by default). Copy in the design follows the brief.
- Before you deliver, run the checks at the end of each loaded skill, and say what you verified.
- **Every deck or slide request starts with the style choice** (`ekko-slide`, Step 0): show the preview
  `ekko-slide/assets/examples/deck-choices.jpg` and ask whether the user wants **Deck 01** (Ekko editorial: brand-colour
  slides, K-Wave, cards) or **Deck 02** (editorial grid: ruled cells, edge-to-edge photos), unless they already named one
  or are editing an existing deck.
- **Slide decks in Claude** (Claude Code, the desktop app, claude.ai) are delivered as an editable Claude Slides deck
  by default (`ekko-slide`, Step 1 and `references/claude-slides.md`): every element editable in the Claude slide
  editor, and text that mixes two fonts or sizes kept in one text box.
- **Product screens are real**: the employee app in Ekko phone frames, the HR portal (for client companies' HR) in
  the MacBook frame, both from `ekko-app-mockup` (`real-screens.md`, `desktop-hr-portal.md`). Never draw UI.
  Deck covers and big hero pictures use the photoreal 3D phone pair with real screens (`phones-3d.md`,
  ready PNGs in `ekko-app-mockup/assets/mockups-3d/`).
- **Colour restraint and the mascot** apply everywhere: at most three brand colours on one slide, post or screen
  (background included, two is the norm), neutral cards, charts in one hue; the mascot stickers
  (`ekko-design-system/references/mascot.md`) only in fitting spots, one per slide or image, 2–4 per deck.
- **When a slide deck is finished**, always offer the editable PPTX for Canva (`ekko-slide`, Step 6) in one line,
  e.g. "Bạn có muốn xuất file PPTX để tải lên Canva và sửa chữ, thay ảnh trực tiếp không?" Canva allows only one
  font per text box, so the export puts each italic Newsreader phrase in its own box (see `ekko-slide/references/canva-export.md`).
  This holds in every agent. If you can't run commands (a chat app), offer it anyway and follow "No terminal?" in
  that reference.

## Sub-skills at a glance

| Skill | What it holds |
|---|---|
| `ekko-design-system` | 302 Figma tokens (CSS / Tailwind / JSON), 60+ component specs, 4,500+ icons, logos, K-Wave lines, brand voice, UI starter |
| `ekko-slide` | 1920×1080 slide master, two deck styles (Deck 01: 27 editorial layouts; Deck 02: 14 editorial-grid layouts), HTML templates, balance check, PDF export, a 27-slide example deck in each style |
| `ekko-social-post` | Platform sizes and safe zones, 10 post recipes + 13 reference layouts, carousel K-Wave, captions and hashtags, PNG/PDF render script |
| `ekko-app-mockup` | Ekko phone frames, the real app screens (Figma UI Version 2.0, real UI only), drag-and-drop composer, store screenshot templates |
| `ekko-motion` | Motion scale and easings, UI micro-interactions, video scenes and safe zones, audio, GSAP/Lottie/Remotion routes |
| `ekko-ux-writing` | VI/EN glossary, the "not a loan" rule, copy patterns, notifications/SMS/OTP, formatting, lint script |

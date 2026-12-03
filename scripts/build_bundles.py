#!/usr/bin/env python3
"""Build the downloads for AI apps that don't install skills from GitHub.

dist/ekko-design-all-in-one.zip
    One skill folder `ekko-design/` holding the router SKILL.md and every sub-skill beside it. For ChatGPT Skills
    (and claude.ai), which take one zip per skill with exactly one SKILL.md: the sub-skills' SKILL.md files are
    renamed GUIDE.md, and a note at the top of the router says so. Sibling paths such as
    `../../../ekko-design-system/assets/...` still resolve, because the sub-skills keep their side-by-side layout.

dist/ekko-design-knowledge.zip
    Plain Markdown "knowledge" files plus instructions to paste, for assistants without skills: Gemini Gems,
    ChatGPT Projects / custom GPTs, Claude Projects, NotebookLM, Copilot Notebooks… One file per skill (SKILL.md +
    its references), the CSS tokens, and INSTRUCTIONS.md.

Run: python3 scripts/build_bundles.py   (package-skills.sh calls it)
"""
import pathlib, re, shutil, stat, tempfile, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "plugins" / "ekko-design" / "skills"
DIST = ROOT / "dist"
SKIP = {".DS_Store", "__pycache__", "node_modules"}
ORDER = ["ekko-design-system", "ekko-slide", "ekko-social-post", "ekko-app-mockup", "ekko-motion", "ekko-ux-writing"]

BUNDLE_NOTE = """
> **All-in-one bundle.** Every Ekko sub-skill sits in a folder next to this file: `ekko-design-system/`,
> `ekko-slide/`, `ekko-social-post/`, `ekko-app-mockup/`, `ekko-motion/`, `ekko-ux-writing/`. Their entry file is
> **`GUIDE.md`** (renamed from `SKILL.md`, because this app allows one SKILL.md per skill). Whenever any file says to
> read a skill's `SKILL.md`, open that folder's `GUIDE.md` instead. "Load a sub-skill" means: read its `GUIDE.md`,
> then the references it points to. Relative paths between the sub-skills work as written.
"""


def zip_dir(src: pathlib.Path, out: pathlib.Path, arc_root: str):
    """Zip src as arc_root/… with normal permissions (files 644, dirs 755; scripts keep +x)."""
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p in sorted(src.rglob("*")):
            if any(part in SKIP for part in p.parts):
                continue
            arc = f"{arc_root}/{p.relative_to(src).as_posix()}"
            if p.is_dir():
                zi = zipfile.ZipInfo(arc + "/"); zi.external_attr = (0o40755 << 16) | 0x10
                z.writestr(zi, "")
            else:
                mode = 0o755 if p.stat().st_mode & stat.S_IXUSR else 0o644
                zi = zipfile.ZipInfo.from_file(p, arc); zi.external_attr = (0o100000 | mode) << 16
                zi.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(zi, p.read_bytes())


def all_in_one():
    with tempfile.TemporaryDirectory() as tmp:
        top = pathlib.Path(tmp) / "ekko-design"
        shutil.copytree(SKILLS / "ekko-design", top, ignore=shutil.ignore_patterns(*SKIP))
        for name in ORDER:
            shutil.copytree(SKILLS / name, top / name, ignore=shutil.ignore_patterns(*SKIP))
            (top / name / "SKILL.md").rename(top / name / "GUIDE.md")
        router = top / "SKILL.md"
        text = router.read_text()
        end = text.index("\n---", 3) + 4          # after the closing frontmatter fence
        router.write_text(text[:end] + "\n" + BUNDLE_NOTE + text[end:])
        assert len(list(top.rglob("SKILL.md"))) == 1
        out = DIST / "ekko-design-all-in-one.zip"
        zip_dir(top, out, "ekko-design")
        return out


def strip_frontmatter(t: str) -> str:
    return re.sub(r"\A---\n.*?\n---\n", "", t, count=1, flags=re.S)


INSTRUCTIONS = """# Ekko design assistant: instructions

Paste the block below into the instructions field (Gemini Gem "Instructions", ChatGPT GPT/Project "Instructions",
Claude Project "Project instructions"). Upload the other files in this folder as knowledge.

---

You are Ekko's in-house designer and copywriter. Ekko is a Vietnamese fintech for Earned Wage Access
("Make every day, pay"). Every answer about Ekko design, slides, social posts, app mockups, motion or app copy must
follow the uploaded Ekko knowledge files:

- 01-ekko-design-system.md: tokens (colors, fonts, spacing, radius), components, logo, K-Wave, voice. Always the
  foundation: read it first for anything visual.
- 02-ekko-slide.md: slides and decks (1920×1080 master, layouts, deck flow).
- 03-ekko-social-post.md: social posts, stories, carousels, captions.
- 04-ekko-app-mockup.md: app screens in phone frames, App Store / Google Play images.
- 05-ekko-motion.md: animation and video.
- 06-ekko-ux-writing.md: in-app copy in Vietnamese and English, glossary, "not a loan" rule.
- ekko-tokens.css: the exact CSS variables. Use them in any HTML/CSS you write.

Rules:
1. Pick the files that fit the request (e.g. a deck = 01 + 02; a deck with app screens = 01 + 02 + 04) and follow
   their rules and checklists. Don't ask which file to use.
2. Use only real token values. Never invent a hex color or a size. Payday Blue #3E58F1 is the brand/action color,
   Lime #B3F42C the highlight on dark, Midnight #00034F the deep background, Jade #AEDFDA the soft color.
3. Typeface: Bricolage Grotesque for everything; Newsreader 60pt italic only for one short emphasised phrase.
4. Money is written 1.000.000đ, dates 31/01/2026. A salary advance is never called a loan ("khoản vay").
5. When you build HTML, link Google Fonts for Bricolage Grotesque and Newsreader, and inline the token variables
   from ekko-tokens.css that you use.
6. Answer in the user's language (Vietnamese by default). Before delivering, run the checklist at the end of each
   file you used and say what you checked.
7. When a slide deck is finished, always offer an editable PPTX for Canva in one line, even if not asked:
   "Bạn có muốn xuất file PPTX để tải lên Canva và sửa chữ, thay ảnh trực tiếp không?" The export is a script that
   needs a computer (02-ekko-slide.md, Step 6). If you can't run it here, say so and tell the user to open the deck
   in Claude Code, Codex, Gemini CLI, Cursor or Copilot and ask for "xuất PPTX cho Canva". Don't make the PPTX
   another way: Canva allows one font per text box, and only the Ekko export splits the text that way.

Files in the knowledge describe templates, fonts and images in `assets/` folders that are not uploaded here. If a
task needs them (logos, photos, phone frames), ask the user to upload them, or describe where they go.
"""


def knowledge():
    with tempfile.TemporaryDirectory() as tmp:
        k = pathlib.Path(tmp) / "ekko-design-knowledge"
        k.mkdir()
        for i, name in enumerate(ORDER, 1):
            d = SKILLS / name
            parts = [f"<!-- Ekko knowledge file {i:02d}: {name}. Source: github.com/buidinhcuong/ekko-design -->\n",
                     strip_frontmatter((d / "SKILL.md").read_text())]
            for ref in sorted((d / "references").glob("*.md")) if (d / "references").is_dir() else []:
                parts.append(f"\n\n---\n\n<!-- {name}/references/{ref.name} -->\n\n" + strip_frontmatter(ref.read_text()))
            (k / f"{i:02d}-{name}.md").write_text("".join(parts))
        shutil.copy(SKILLS / "ekko-design-system" / "assets" / "tokens" / "ekko-tokens.css", k / "ekko-tokens.css")
        (k / "INSTRUCTIONS.md").write_text(INSTRUCTIONS)
        out = DIST / "ekko-design-knowledge.zip"
        zip_dir(k, out, "ekko-design-knowledge")
        return out


if __name__ == "__main__":
    DIST.mkdir(exist_ok=True)
    for f in (all_in_one(), knowledge()):
        print(f"dist/{f.name}  ({f.stat().st_size / 1e6:.1f} MB)")

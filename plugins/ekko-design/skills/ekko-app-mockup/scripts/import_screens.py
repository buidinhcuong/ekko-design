#!/usr/bin/env python3
"""Import the real Ekko app screens exported from Figma ("🌊 Ekko - User Interface", page UI Version 2.0) into this skill.

    python3 scripts/import_screens.py ~/Downloads/ekko-screens

Input: the PNGs Figma exported (3x). The file name is the node id (`15664-56721.png`) or ends in `__<flow>__<node-id>.png`;
Figma may put names with "/" into sub-folders, which is fine. A screen without a new export keeps its current WebP.
Source of truth for which screens exist: assets/screens/catalog.json (file, Figma node id, flow, title, flags, money fields).

Writes:
  assets/screens/<flow>/<name>--<id>.webp   lossless WebP (pixel-identical to the export, ~2.7x smaller than PNG)
  assets/screens/catalog.json               + pixel size, and for each money field its measured ink box and background
  assets/screens/screens.js                 the same data as `window.EKKO_SCREENS`, for real-screen.js (works on file://)
  references/real-screens.md                the human-readable index

Needs Pillow with WebP (`python3 -m pip install pillow`).
"""
import json, pathlib, sys
from collections import Counter
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCREENS = ROOT / "assets" / "screens"
CATALOG = SCREENS / "catalog.json"
SCALE = 3  # Figma export scale


def find_exports(src: pathlib.Path):
    """{node-id suffix: [paths]} and {file stem: path}. A frame duplicated in Figma keeps the original's export
    suffix, so one suffix can point at two files; catalog entries for the copies name their file in `export`."""
    by_id, by_stem = {}, {}
    for p in sorted(src.rglob("*.png")):
        node = p.stem.rsplit("__", 1)[-1].replace("@3x", "")
        by_id.setdefault(node, []).append(p)
        by_stem[p.stem] = p
    return by_id, by_stem


def pick_export(s, by_id, by_stem, claimed):
    if s.get("export"):
        return by_stem.get(s["export"])
    cands = [p for p in by_id.get(s["id"].replace(":", "-"), []) if p.stem not in claimed]
    if len(cands) > 1:
        sys.exit(f"{s['file']}: {len(cands)} exports share the suffix of {s['id']} ({', '.join(p.name for p in cands)}). "
                 "Set \"export\" on the catalog entry of each copy.")
    return cands[0] if cands else None


def measure(img: Image.Image, f: dict):
    """Background colour and ink box (pt) of one money value, from the exported pixels."""
    px = img.convert("RGB").load()
    x0, y0, h = f["x"], f["y"], f["h"]
    # search window: from the node's left (or 20pt before) to the frame edge, on the node's row
    sx0 = max(0, int((x0 - 4) * SCALE)); sx1 = int(((x0 + f["w"] + 4) if f.get("w") else 370) * SCALE)
    sy0 = int(y0 * SCALE); sy1 = int((y0 + h) * SCALE)
    sx1 = min(sx1, img.width - 1)
    border = [px[x, sy0] for x in range(sx0, sx1)] + [px[x, sy1 - 1] for x in range(sx0, sx1)]
    bg = Counter(border).most_common(1)[0][0]
    ink = [(x, y) for y in range(sy0, sy1) for x in range(sx0, sx1) if sum(abs(a - b) for a, b in zip(px[x, y], bg)) > 90]
    if not ink:
        return None
    xs = [p[0] for p in ink]; ys = [p[1] for p in ink]
    if (max(ys) - min(ys) + 1) / SCALE > f["size"] * 0.9:   # taller than one line of this text: something else is here
        return None
    return {"bg": "#%02X%02X%02X" % bg,
            "ink": [round(min(xs) / SCALE, 1), round(min(ys) / SCALE, 1), round((max(xs) - min(xs) + 1) / SCALE, 1), round((max(ys) - min(ys) + 1) / SCALE, 1)]}


def status_bar(img: Image.Image, pt_w: int) -> dict:
    """The screen's own status bar, which mockups cover with the Figma Status Bar/Pro (402 x 59, assets/frames/).
    bar: its height in pt (47 on the 390-pt iPhone 14 frames, 62 on the 402-pt frames of UI Version 2.0).
    dark: the app colour just under it is dark, so the bar needs white glyphs (status-bar-pro-dark.svg)."""
    bar = 62 if pt_w >= 400 else 47
    k = img.width / pt_w
    row = img.convert("L").crop((0, int((bar + 1) * k), img.width, int((bar + 1) * k) + 1))
    lum = sum(row.getdata()) / img.width
    return {"bar": bar, **({"dark": True} if lum < 80 else {})}


def main():
    """`import_screens.py <export dir>` converts + measures; `import_screens.py --measure` re-measures the WebPs only."""
    measure_only = sys.argv[1:2] == ["--measure"]
    cat = json.loads(CATALOG.read_text())
    by_id, by_stem = ({}, {}) if measure_only else find_exports(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "~/Downloads/ekko-screens").expanduser())
    claimed = {s["export"] for s in cat["screens"] if s.get("export")}
    missing, kept, used = [], [], set()
    for s in cat["screens"]:
        out = SCREENS / f"{s['file']}.webp"
        if measure_only:
            if not out.exists(): missing.append(s["file"]); continue
            img = Image.open(out)
        else:
            p = pick_export(s, by_id, by_stem, claimed)
            if not p:
                (kept if out.exists() else missing).append(s["file"]); continue
            used.add(p)
            img = Image.open(p)
            out.parent.mkdir(parents=True, exist_ok=True)
            img.save(out, "WEBP", lossless=True, quality=100, method=6)
        s["px"] = [img.width, img.height]
        s["pt"] = [round(img.width / SCALE), round(img.height / SCALE)]
        s.pop("dark", None); s.update(status_bar(img, s["pt"][0]))
        for f in s.get("money", []):
            for k in ("bg", "ink", "hidden"): f.pop(k, None)
            m = measure(img, f)
            if m: f.update(m)
            else: f["hidden"] = True; print(f"  note: {s['file']} {f['key']} has no visible text, skipped")
    if kept:
        print(f"No new export for {len(kept)} screens, kept as they are:", *kept, sep="\n  ")
    if missing:
        print("Missing exports for:", *missing, sep="\n  ")
    excluded = {i.replace(":", "-") for e in cat.get("excluded", []) for i in [e["id"], *e.get("frames", [])]}
    extra = [p.name for ps in by_id.values() for p in ps if p not in used and p.stem.rsplit("__", 1)[-1] not in excluded]
    if extra:
        print("Exports not in catalog.json (add them, or list them under excluded):", *extra, sep="\n  ")
    CATALOG.write_text(json.dumps(cat, ensure_ascii=False, indent=1))
    slim = {s["file"]: {k: s[k] for k in ("pt", "bar", "dark", "money") if k in s} for s in cat["screens"]}
    (SCREENS / "screens.js").write_text("// Generated by scripts/import_screens.py from catalog.json. Do not edit.\nwindow.EKKO_SCREENS = "
                                        + json.dumps(slim, ensure_ascii=False, separators=(",", ":")) + ";\n")
    write_index(cat)
    total = sum(p.stat().st_size for p in SCREENS.rglob("*.webp"))
    print(f"{len(cat['screens']) - len(missing)} screens, {total / 1e6:.1f} MB")


def write_index(cat):
    lines = ["# Real Ekko app screens (index)", "",
             "Generated by `scripts/import_screens.py` from `assets/screens/catalog.json`. These are the **only** app screens a",
             "mockup may show. Files: `assets/screens/<file>.webp` (3x: 1206 px wide for a 402-pt frame, 1170 px for a 390-pt one). Read",
             "`screen-content.md` for the rules and `real-screen.js` for placing them.", "",
             "Flags: **lorem** = placeholder text in the design, don't use in public work · **company:…** = shows a real client's name,",
             "only with the user's OK · **money** = fee and net amount can be changed (see `screen-content.md` › Changing the fee) ·",
             "**dialog-over** = a dialog or sheet dims the screen · **số-lệch** = the amounts don't add up in the design file: don't show",
             "them, or correct the fee with `data-money` where the screen has it · **qr-mẫu** = the QR is the design's sample code:",
             "never present it as a working payment code · **ghép-tab** = a 402×874 device view built from the full-page export of",
             "the same screen: its top 874 pt plus its own tab bar pinned to the bottom (no new UI) · **nút-lệch** = a button in the",
             "design file doesn't fit the screen's state: don't use it in anything people will see.", ""]
    flow = None
    for s in cat["screens"]:
        if s["flow"] != flow:
            flow = s["flow"]
            lines += ["", f"## {flow}", "", "| File | Shows | Figma frame | Size (pt) | Flags |", "|---|---|---|---|---|"]
        flags = list(s.get("flags", [])) + (["money"] if s.get("money") else [])
        size = "×".join(map(str, s.get("pt", []))) or "?"
        lines.append(f"| `{s['file']}` | {s['title']} | {s['figma_name']} (`{s['id']}`) | {size} | {', '.join(flags)} |")
    if cat.get("excluded"):
        lines += ["", "## Không dùng (excluded)", "", "Removed from this skill on purpose. Never use them, even from the Figma file.", "",
                  "| Figma frame | Shows | Why |", "|---|---|---|"]
        lines += [f"| `{e['id']}` | {e['title']} | {e['reason']} |" for e in cat["excluded"]]
    (ROOT / "references" / "real-screens.md").write_text("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()

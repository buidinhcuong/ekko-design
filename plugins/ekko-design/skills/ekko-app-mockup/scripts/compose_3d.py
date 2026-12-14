#!/usr/bin/env python3
"""Put two real Ekko screens into the 3D phone pair (assets/frames/3d/) and save one transparent PNG.

  python3 scripts/compose_3d.py fan  --left home/home-49--1-102625 --right ung-luong-co-phi/ung-luong--2-302313 -o cover.png
  python3 scripts/compose_3d.py lean --left ung-luong-co-phi/ung-luong--2-302287 --right ung-luong-co-phi/ung-luong--2-302302 \\
          --money-right '{"fee":"10.000đ","net":"990.000đ"}' -o pair.png
  python3 scripts/compose_3d.py fan --left-shot my-shot.png --right home/home-49--1-102625 -o out.png   # a user's screenshot
  python3 scripts/compose_3d.py --measure        # re-measure the screen corners after replacing a frame picture

Frames (see references/phones-3d.md):
  fan   two phones fanned out; the LEFT one is behind, the RIGHT one in front (the hero).
  lean  two phones leaning right side by side; the LEFT one is in front (the hero), the RIGHT one behind.

How it works: each screen is rendered flat at 402 x 874 pt, 3x, with headless Chrome (render.py), through the same
real-screen.js as every other mockup, so it carries the Figma Status Bar/Pro and any data-money change. The status
bar's drawn Dynamic Island is painted out, because the 3D phone has its own. The flat screen is then warped into the
phone's screen with a perspective transform, masked to the visible screen (so the phone in front and the island stay
on top), and lit with the photo's own screen shading. Nothing is drawn: only real screens go in.

Needs Python 3 with numpy and opencv-python (pip install numpy opencv-python), and Chrome for render.py.
"""
import argparse, json, pathlib, subprocess, sys, tempfile

import cv2
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
SKILL = HERE.parent
FRAMES = SKILL / "assets" / "frames" / "3d"
META = FRAMES / "phones-3d.json"
PT = (402, 874)          # screen size in pt (Status Bar/Pro is 402 wide)
SCALE = 3
ISLAND = (138, 11, 125, 37)   # x, y, w, h of the island drawn in status-bar-pro.svg (pt)

# seeds: a point inside each screen, left phone first
FRAME_SEEDS = {"fan": [(430, 900), (1180, 1100)], "lean": [(580, 1150), (1300, 900)]}


def load(name):
    im = cv2.imread(str(FRAMES / f"phones-{name}.webp"), cv2.IMREAD_UNCHANGED)
    if im is None:
        sys.exit(f"missing frame {FRAMES}/phones-{name}.webp")
    return im


def screen_mask(im, seed):
    """The visible screen of one phone: the light area around seed, inside the phone (alpha), island excluded."""
    g = cv2.cvtColor(im[:, :, :3], cv2.COLOR_BGR2GRAY)
    g[im[:, :, 3] < 250] = 0
    m = np.zeros((g.shape[0] + 2, g.shape[1] + 2), np.uint8)
    cv2.floodFill(g, m, tuple(seed), 0, 18, 18, cv2.FLOODFILL_FIXED_RANGE | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
    m = m[1:-1, 1:-1]
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))   # close specks from noise
    return m


def line_intersect(l1, l2):
    (vx1, vy1, x1, y1), (vx2, vy2, x2, y2) = l1, l2
    a = np.array([[vx1, -vx2], [vy1, -vy2]], float)
    t = np.linalg.solve(a, np.array([x2 - x1, y2 - y1], float))
    return [float(x1 + vx1 * t[0]), float(y1 + vy1 * t[0])]


def measure_one(im, seed):
    """Fit the 4 straight screen edges where the screen meets the black bezel; corners = edge intersections."""
    m = screen_mask(im, seed)
    g = cv2.cvtColor(im[:, :, :3], cv2.COLOR_BGR2GRAY)
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    outer = max((c for c, h in zip(cs, hier[0]) if h[3] < 0), key=cv2.contourArea)
    holes = [c for c, h in zip(cs, hier[0]) if h[3] >= 0]
    island = max(holes, key=cv2.contourArea)
    imom = cv2.moments(island)
    ic = np.array([imom["m10"] / imom["m00"], imom["m01"] / imom["m00"]])
    pts = outer[:, 0, :]
    # keep edge points that have the black bezel just outside them (not the phone in front)
    dark = (g < 60).astype(np.uint8)
    near_dark = cv2.dilate(dark, np.ones((7, 7), np.uint8)) > 0
    bez = pts[near_dark[pts[:, 1], pts[:, 0]]]
    rect = cv2.minAreaRect(bez.astype(np.float32))
    box = cv2.boxPoints(rect)                      # 4 corners of the rough rectangle
    bez = bez.astype(np.float64)
    lines = [None] * 4
    for i in range(4):
        a, b = box[i].astype(np.float64), box[(i + 1) % 4].astype(np.float64)
        d = b - a
        L = float(np.hypot(*d))
        u = d / L
        rel = bez - a
        along = rel[:, 0] * u[0] + rel[:, 1] * u[1]
        dist = np.abs(rel[:, 0] * -u[1] + rel[:, 1] * u[0])
        sel = bez[(dist < 40) & (along > 0.18 * L) & (along < 0.82 * L)]
        if len(sel) >= 30:
            lines[i] = cv2.fitLine(sel.astype(np.float32), cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
    for i in range(4):
        if lines[i] is not None:
            continue
        # an edge hidden behind the other phone: take the opposite edge's direction and make the line touch
        # the visible rounded corner (the outermost bezel point on that side)
        o = lines[(i + 2) % 4]
        if o is None:
            sys.exit("two opposite screen edges are hidden; can't measure this screen")
        vx, vy, x0, y0 = o
        n = np.array([-vy, vx])
        mid = (box[i] + box[(i + 1) % 4]) / 2
        sgn = np.sign((mid[0] - x0) * n[0] + (mid[1] - y0) * n[1])
        proj = ((bez[:, 0] - x0) * n[0] + (bez[:, 1] - y0) * n[1]) * sgn
        off = proj.max()
        lines[i] = np.array([vx, vy, x0 + n[0] * sgn * off, y0 + n[1] * sgn * off])
    corners = [line_intersect(lines[i - 1], lines[i]) for i in range(4)]
    c = np.mean(corners, axis=0)
    corners.sort(key=lambda p: np.arctan2(p[1] - c[1], p[0] - c[0]))   # clockwise in image coordinates
    # rotate so that the side nearest the island comes first: TL, TR, BR, BL
    k = min(range(4), key=lambda i: np.linalg.norm((np.array(corners[i]) + np.array(corners[(i + 1) % 4])) / 2 - ic))
    corners = corners[k:] + corners[:k]
    return {"seed": list(seed), "quad": [[round(x, 1), round(y, 1)] for x, y in corners],
            "island": [round(float(ic[0]), 1), round(float(ic[1]), 1)]}


def measure():
    meta = {}
    for name, seeds in FRAME_SEEDS.items():
        im = load(name)
        meta[name] = {"size": [im.shape[1], im.shape[0]], "screens": [measure_one(im, s) for s in seeds]}
    META.write_text(json.dumps(meta, indent=2) + "\n")
    print(f"wrote {META}")
    return meta


def flat_screen(real=None, shot=None, money=None, tmp=None):
    """Render one real screen (or a user's screenshot) flat at 402x874 pt, 3x, with the Pro status bar."""
    a = SKILL / "assets"
    attr = f'data-real="{real}"' if real else f'data-shot="{pathlib.Path(shot).resolve().as_uri()}"'
    if money:
        attr += " data-money='" + json.dumps(json.loads(money), ensure_ascii=False) + "'"
    html = f"""<!doctype html><meta charset="utf-8"><meta name="ekko:size" content="{PT[0]}x{PT[1]}">
<link rel="stylesheet" href="{(a / 'templates' / 'mockup.css').as_uri()}">
<style>html,body{{margin:0;background:#fff;width:{PT[0]}px;height:{PT[1]}px}} .device{{position:absolute;left:0;top:0}}
.device .screen{{left:0!important;top:0!important;width:{PT[0]}px!important;height:{PT[1]}px!important;border-radius:0!important}}</style>
<div class="device"><div class="screen" {attr}></div></div>
<script src="{(a / 'screens' / 'screens.js').as_uri()}"></script><script src="{(a / 'screens' / 'real-screen.js').as_uri()}"></script>"""
    page = pathlib.Path(tmp) / f"flat-{abs(hash(attr))}.html"
    page.write_text(html)
    out = page.with_suffix(".png")
    subprocess.run([sys.executable, str(HERE / "render.py"), str(page), "-o", str(out), "--scale", str(SCALE)],
                   check=True, stdout=subprocess.DEVNULL)
    img = cv2.imread(str(out), cv2.IMREAD_COLOR)
    # paint out the island the status bar draws: per row, blend the colours just left and right of it
    x, y, w, h = [v * SCALE for v in ISLAND]
    for r in range(y - 2, y + h + 2):
        lc = img[r, x - 6].astype(float)
        rc = img[r, x + w + 6].astype(float)
        t = np.linspace(0, 1, w + 8)[:, None]
        img[r, x - 4:x + w + 4] = (lc * (1 - t) + rc * t).astype(np.uint8)
    return img


def compose(name, left, right, out, width=None):
    meta = json.loads(META.read_text()) if META.exists() else measure()
    im = load(name).astype(np.float32)
    res = im.copy()
    H, W = im.shape[:2]
    g = cv2.cvtColor(im[:, :, :3].astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32)
    for scr, flat in zip(meta[name]["screens"], (left, right)):
        m = screen_mask(im.astype(np.uint8), scr["seed"])
        q = np.float32(scr["quad"])
        tw = int(max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])) * 1.15)   # pre-shrink: sharp text
        flat = cv2.resize(flat, (tw, round(flat.shape[0] * tw / flat.shape[1])), interpolation=cv2.INTER_AREA)
        fh, fw = flat.shape[:2]
        src = np.float32([[0, 0], [fw, 0], [fw, fh], [0, fh]])
        M = cv2.getPerspectiveTransform(src, q)
        warped = cv2.warpPerspective(flat, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        # the photo's own screen lighting (a soft gradient on the grey screens), as a gentle multiply
        mf = (m > 0).astype(np.float32)
        lit = cv2.GaussianBlur(g * mf, (0, 0), 25) / np.maximum(cv2.GaussianBlur(mf, (0, 0), 25), 1e-3)
        shade = np.clip(lit / np.percentile(g[m > 0], 99), 0.9, 1.0)[:, :, None]
        a = cv2.GaussianBlur((m > 0).astype(np.float32), (0, 0), 0.8)
        a *= cv2.dilate(m, np.ones((3, 3), np.uint8)) > 0
        a = a[:, :, None]
        res[:, :, :3] = res[:, :, :3] * (1 - a) + warped * shade * a
    res = np.clip(res, 0, 255).astype(np.uint8)
    if width:
        res = cv2.resize(res, (width, round(H * width / W)), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(out), res, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    print(f"wrote {out} ({res.shape[1]}x{res.shape[0]})")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("frame", nargs="?", choices=["fan", "lean"])
    for side in ("left", "right"):
        p.add_argument(f"--{side}", help="real screen id, e.g. home/home-49--1-102625 (references/real-screens.md)")
        p.add_argument(f"--{side}-shot", help="a screenshot the user gave, instead of a real screen id")
        p.add_argument(f"--money-{side}", help='data-money JSON for that screen, e.g. \'{"fee":"10.000đ","net":"990.000đ"}\'')
    p.add_argument("-o", "--out", default="phones-3d.png")
    p.add_argument("--width", type=int, help="resize the result to this width in px (default: the frame's 1716/1781)")
    p.add_argument("--measure", action="store_true", help="re-measure the screen corners into phones-3d.json")
    a = p.parse_args()
    if a.measure:
        measure()
        return
    if not a.frame or not (a.left or a.left_shot) or not (a.right or a.right_shot):
        p.error("give a frame (fan|lean) and a screen for --left and --right")
    with tempfile.TemporaryDirectory() as tmp:
        L = flat_screen(a.left, a.left_shot, a.money_left, tmp)
        R = flat_screen(a.right, a.right_shot, a.money_right, tmp)
        compose(a.frame, L, R, a.out, a.width)


if __name__ == "__main__":
    main()

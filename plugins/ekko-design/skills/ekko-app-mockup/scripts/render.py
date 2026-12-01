#!/usr/bin/env python3
"""Render an HTML composition to PNG with headless Chrome. No npm, no pip: stdlib only.

  python3 render.py page.html                       # size from <meta name="ekko:size" content="1920x1080">
  python3 render.py page.html -o out.png --scale 2  # 2x (3840x2160 for a slide)
  python3 render.py page.html --size 1290x2796 --fragment 2 -o store-2.png
  python3 render.py page.html --transparent         # keep transparent areas (page background must be transparent)
  python3 render.py page.html -o shot.jpg           # .jpg/.jpeg/.webp output: Chrome picks the format from the extension

The page is rendered at exactly WIDTHxHEIGHT CSS px; --scale sets the device pixel ratio, so the
PNG is (WIDTH*scale)x(HEIGHT*scale). Fonts: the script gives the page a virtual-time budget so
Google Fonts and local @font-face files finish loading. If text falls back to a system font,
raise --wait or check you are online (Bricolage Grotesque comes from Google Fonts).

Chrome is found in this order: $CHROME, then the usual install paths on macOS, Linux and Windows,
then chrome/chromium/msedge on PATH.
"""
import argparse
import os
import pathlib
import platform
import re
import shutil
import struct
import subprocess
import sys
import tempfile


def find_chrome():
    env = os.environ.get("CHROME")
    if env and pathlib.Path(env).exists():
        return env
    system = platform.system()
    candidates = []
    if system == "Darwin":
        for app in ("Google Chrome", "Google Chrome Canary", "Chromium", "Microsoft Edge", "Brave Browser"):
            candidates += [f"/Applications/{app}.app/Contents/MacOS/{app}",
                           os.path.expanduser(f"~/Applications/{app}.app/Contents/MacOS/{app}")]
    elif system == "Windows":
        for base in filter(None, (os.environ.get("PROGRAMFILES"), os.environ.get("PROGRAMFILES(X86)"),
                                  os.environ.get("LOCALAPPDATA"))):
            candidates += [os.path.join(base, r"Google\Chrome\Application\chrome.exe"),
                           os.path.join(base, r"Chromium\Application\chrome.exe"),
                           os.path.join(base, r"Microsoft\Edge\Application\msedge.exe")]
    else:
        candidates += ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium",
                       "/usr/bin/chromium-browser", "/snap/bin/chromium", "/opt/google/chrome/chrome"]
    for c in candidates:
        if pathlib.Path(c).exists():
            return c
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "msedge"):
        p = shutil.which(name)
        if p:
            return p
    sys.exit("Chrome not found. Install Google Chrome or set CHROME=/path/to/chrome.")


def size_from_meta(html_path):
    text = pathlib.Path(html_path).read_text(encoding="utf-8", errors="ignore")
    m = re.search(r'<meta\s+name="ekko:size"\s+content="(\d+)x(\d+)"', text)
    return (int(m.group(1)), int(m.group(2))) if m else None


def image_size(path):
    """(width, height) of a PNG or JPEG, or None."""
    data = pathlib.Path(path).read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    if data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(data):
            if data[i] != 0xFF:
                i += 1
                continue
            marker, seg = data[i + 1], struct.unpack(">H", data[i + 2:i + 4])[0]
            if marker in (0xC0, 0xC1, 0xC2):
                h, w = struct.unpack(">HH", data[i + 5:i + 9])
                return (w, h)
            i += 2 + seg
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html", help="HTML file (or http(s):// URL with --size)")
    ap.add_argument("-o", "--out", help="output .png (default), .jpg or .webp (default: <html name>[-fragment][@2x].png next to the HTML)")
    ap.add_argument("--size", help="WIDTHxHEIGHT in CSS px (default: the page's ekko:size meta)")
    ap.add_argument("--scale", type=float, default=1, help="device pixel ratio, e.g. 2 for @2x (default 1)")
    ap.add_argument("--fragment", help="URL #fragment, e.g. 2 to render variant #2 of a series template")
    ap.add_argument("--wait", type=int, default=6000, help="virtual-time budget in ms for fonts/images (default 6000)")
    ap.add_argument("--transparent", action="store_true", help="transparent default background")
    a = ap.parse_args()

    is_url = re.match(r"https?://", a.html)
    if is_url:
        url = a.html
        size = None
    else:
        path = pathlib.Path(a.html).resolve()
        if not path.exists():
            sys.exit(f"not found: {path}")
        url = path.as_uri()
        size = size_from_meta(path)
    if a.size:
        size = tuple(int(v) for v in a.size.lower().split("x"))
    if not size:
        sys.exit("no size: pass --size WIDTHxHEIGHT or add <meta name=\"ekko:size\" content=\"WxH\"> to the page")
    if a.fragment:
        url += "#" + a.fragment

    if a.out:
        out = pathlib.Path(a.out).resolve()
    else:
        stem = pathlib.Path(a.html).stem + (f"-{a.fragment}" if a.fragment else "")
        stem += "" if a.scale == 1 else f"@{a.scale:g}x"
        out = (pathlib.Path(a.html).resolve().parent if not is_url else pathlib.Path.cwd()) / f"{stem}.png"
    out.parent.mkdir(parents=True, exist_ok=True)

    w, h = size
    chrome = find_chrome()
    with tempfile.TemporaryDirectory() as profile:
        cmd = [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
               "--no-default-browser-check", "--allow-file-access-from-files", "--force-color-profile=srgb",
               f"--user-data-dir={profile}", f"--window-size={w},{h}", f"--force-device-scale-factor={a.scale:g}",
               f"--virtual-time-budget={a.wait}", f"--screenshot={out}", url]
        if a.transparent:
            cmd.insert(-1, "--default-background-color=00000000")
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    if not out.exists():
        sys.stderr.write(r.stderr[-2000:])
        sys.exit("render failed")
    got = image_size(out)
    want = (round(w * a.scale), round(h * a.scale))
    if not got:
        print(out)
        return
    note = "" if tuple(got) == want else f"  (WARNING: expected {want[0]}x{want[1]})"
    print(f"{out}  {got[0]}x{got[1]}{note}")


if __name__ == "__main__":
    main()

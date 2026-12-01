#!/usr/bin/env python3
"""Render an Ekko social template (HTML) to PNG at its exact pixel size with headless Chrome.

No pip/npm dependencies: Python 3.8+ standard library plus an installed Chrome, Chromium, Edge or Brave.

Usage
  python3 render.py <file.html> [out.png] [width height] [options]

  python3 render.py ../assets/templates/square-1080x1080.html post.png
  python3 render.py ../assets/templates/carousel-1080x1350.html tips.png      # -> tips-01.png, tips-02.png, ...
  python3 render.py ../assets/templates/carousel-1080x1350.html tips.png --slide 2
  python3 render.py ../assets/templates/carousel-1080x1350.html tips.pdf --pdf  # LinkedIn document post
  python3 render.py story.html story.png --guides                              # show margins + safe zones

Size comes from <meta name="artboard" content="1080x1350"> in the HTML unless you pass width height.
Every element with a data-artboard attribute is one slide. A file with several is exported as one PNG
per slide (out-01.png, out-02.png ...) unless you pass --slide N.

Options
  --slide N        render only slide N (1-based)
  --scale S        device scale factor (default 1). 2 gives a 2160px-wide PNG for extra-crisp text.
  --guides         draw margins and platform safe zones (for review, never for publishing)
  --pdf            print every slide into one PDF (one page per slide) instead of PNGs
  --wait MS        time budget for fonts/images to load (default 6000)
  --root DIR       directory to serve over http (default: common parent of the HTML and the files it links)
  --chrome PATH    browser binary (or set the CHROME_PATH environment variable)

The page is served from a throwaway http server on 127.0.0.1, because Chrome blocks some
file:// loads (fonts, SVG <use> sprites, masks). The server stops when the script exits.
"""
import argparse
import functools
import http.server
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import threading
import urllib.parse


def find_chrome(explicit=None):
    candidates = []
    if explicit:
        candidates.append(explicit)
    if os.environ.get("CHROME_PATH"):
        candidates.append(os.environ["CHROME_PATH"])
    if sys.platform == "darwin":
        for app in ("Google Chrome", "Google Chrome Canary", "Chromium", "Microsoft Edge", "Brave Browser"):
            for base in ("/Applications", os.path.expanduser("~/Applications")):
                candidates.append(os.path.join(base, app + ".app", "Contents", "MacOS", app))
    elif os.name == "nt":
        roots = [os.environ.get(k) for k in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA")]
        for root in filter(None, roots):
            candidates += [
                os.path.join(root, "Google", "Chrome", "Application", "chrome.exe"),
                os.path.join(root, "Chromium", "Application", "chrome.exe"),
                os.path.join(root, "Microsoft", "Edge", "Application", "msedge.exe"),
                os.path.join(root, "BraveSoftware", "Brave-Browser", "Application", "brave.exe"),
            ]
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
                 "microsoft-edge", "microsoft-edge-stable", "brave-browser", "chrome"):
        path = shutil.which(name)
        if path:
            candidates.append(path)
    for c in candidates:
        if c and os.path.isfile(c) and os.access(c, os.X_OK):
            return c
    sys.exit("Chrome not found. Install Google Chrome or pass --chrome /path/to/chrome (or set CHROME_PATH).")


def read_meta(html):
    size = re.search(r'<meta\s+name=["\']artboard["\']\s+content=["\'](\d+)\s*[x×]\s*(\d+)["\']', html, re.I)
    count = len(re.findall(r"\sdata-artboard(?=[\s>=])", html))
    return (int(size.group(1)), int(size.group(2))) if size else None, max(count, 1)


def default_root(html_path, html):
    """Common parent of the HTML file and every relative file it links, so ../../ paths resolve."""
    base = os.path.dirname(html_path)
    paths = [base]
    for ref in re.findall(r'(?:href|src)=["\']([^"\'#?]+)', html):
        if re.match(r"^[a-z]+:|^//|^/", ref, re.I):
            continue
        paths.append(os.path.dirname(os.path.normpath(os.path.join(base, ref))))
    return os.path.commonpath(paths)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve(root):
    handler = functools.partial(QuietHandler, directory=root)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    return struct.unpack(">II", head[16:24])


def run_chrome(chrome, args, profile):
    cmd = [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
           "--no-first-run", "--no-default-browser-check", "--disable-extensions",
           "--run-all-compositor-stages-before-draw", "--user-data-dir=" + profile] + args
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=120)
    if res.returncode != 0:
        sys.stderr.write(res.stderr.decode("utf-8", "replace")[-2000:])
        sys.exit("Chrome exited with code %d" % res.returncode)


def main():
    ap = argparse.ArgumentParser(description="Render Ekko social HTML templates to exact-size PNG/PDF.")
    ap.add_argument("html")
    ap.add_argument("out", nargs="?")
    ap.add_argument("width", nargs="?", type=int)
    ap.add_argument("height", nargs="?", type=int)
    ap.add_argument("--slide", type=int)
    ap.add_argument("--scale", type=float, default=1.0)
    ap.add_argument("--guides", action="store_true")
    ap.add_argument("--pdf", action="store_true")
    ap.add_argument("--wait", type=int, default=6000)
    ap.add_argument("--root")
    ap.add_argument("--chrome")
    a = ap.parse_args()

    html_path = os.path.abspath(a.html)
    if not os.path.isfile(html_path):
        sys.exit("Not found: " + a.html)
    with open(html_path, encoding="utf-8") as f:
        html = f.read()
    meta_size, count = read_meta(html)
    if a.width and a.height:
        w, h = a.width, a.height
    elif meta_size:
        w, h = meta_size
    else:
        sys.exit("No size: pass width height, or add <meta name=\"artboard\" content=\"1080x1080\">.")

    stem = os.path.splitext(os.path.basename(html_path))[0]
    out = os.path.abspath(a.out or (stem + (".pdf" if a.pdf else ".png")))
    root = os.path.abspath(a.root) if a.root else default_root(html_path, html)
    rel = os.path.relpath(html_path, root)
    if rel.startswith(".."):
        sys.exit("--root must contain the HTML file")

    chrome = find_chrome(a.chrome)
    server = serve(root)
    base_url = "http://127.0.0.1:%d/%s" % (server.server_address[1], urllib.parse.quote(rel.replace(os.sep, "/")))
    common = ["--force-device-scale-factor=%g" % a.scale, "--virtual-time-budget=%d" % a.wait]
    written = []
    with tempfile.TemporaryDirectory(prefix="ekko-render-") as profile:
        try:
            if a.pdf:
                q = {"print": "1"}
                if a.guides:
                    q["guides"] = "1"
                run_chrome(chrome, common + ["--window-size=%d,%d" % (w, h), "--no-pdf-header-footer",
                           "--print-to-pdf-no-header", "--print-to-pdf=" + out,
                           base_url + "?" + urllib.parse.urlencode(q)], profile)
                written.append(out)
            else:
                slides = [a.slide] if a.slide else list(range(1, count + 1))
                root_out, ext = os.path.splitext(out)
                for n in slides:
                    if n < 1 or n > count:
                        sys.exit("--slide must be between 1 and %d" % count)
                    target = out if len(slides) == 1 else "%s-%02d%s" % (root_out, n, ext or ".png")
                    q = {"render": "1", "slide": str(n)}
                    if a.guides:
                        q["guides"] = "1"
                    run_chrome(chrome, common + ["--window-size=%d,%d" % (w, h), "--screenshot=" + target,
                               base_url + "?" + urllib.parse.urlencode(q)], profile)
                    size = png_size(target)
                    want = (round(w * a.scale), round(h * a.scale))
                    if size != want:
                        print("WARNING: %s is %s, expected %s" % (target, size, want), file=sys.stderr)
                    written.append(target)
        finally:
            server.shutdown()
    for p in written:
        print(p)


if __name__ == "__main__":
    main()

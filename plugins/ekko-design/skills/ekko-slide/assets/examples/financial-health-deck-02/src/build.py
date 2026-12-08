"""Build index.html for Deck 02: the Financial Health Package in the editorial grid style (27 slides).

Same content and pictures as Deck 01 (../financial-health-deck, linked, not copied); the layouts are the
14 editorial-grid layouts E01–E14 (templates/editorial-grid.css, references/editorial-grid.md).
In the slide sources, "@/" means Deck 01's assets folder and {{H|label|nn}} is the header band.


It inlines ekko-slide's own templates/slide-layouts.css plus this deck's deck.css, the Ekko symbol
sprite, and Hugeicons (from ekko-design-system/assets/icons) used as <i data-ic="name"></i>. Tokens,
fonts and kwave.js are linked from ekko-design-system/assets, so this example always uses the current
layout system and tokens.

Run: python3 src/build.py   (from anywhere)
"""
import pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent      # .../assets/examples/financial-health-deck-02
deck01 = root.parent / "financial-health-deck"
slide_assets = root.parent.parent                          # .../ekko-slide/assets
ds_assets = root.parents[3] / "ekko-design-system" / "assets"  # tokens, fonts, icons, K-Wave
src = root / "src"
icons = ds_assets / "icons"

symbols = (deck01 / "src" / "symbols.svg").read_text()
css = "\n".join([(slide_assets / "templates" / "slide-layouts.css").read_text(), (slide_assets / "templates" / "editorial-grid.css").read_text(),
                 (deck01 / "src" / "deck.css").read_text()])
slides = "\n".join((src / f"slides-{i}.html").read_text() for i in (1, 2, 3))

def icon(m):
    svg = (icons / f"{m.group(1)}.svg").read_text().strip()
    return re.sub(r'\swidth="24" height="24"', '', svg, count=1)

slides = re.sub(r'<i data-ic="([\w-]+)"></i>', icon, slides)

def head(m):
    return (f'<header class="eg-head"><span><svg><use href="#ekko-symbol"/></svg>Financial Health Package</span>'
            f'<span>{m.group(1)} <b style="margin-left:24px">{m.group(2)}</b></span></header>'
            '<i class="hr" style="left:0;top:89px;width:1920px"></i>')

slides = re.sub(r'\{\{H\|([^|]*)\|(\d+)\}\}', head, slides)
slides = slides.replace('"@/', '"../financial-health-deck/assets/')

html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Financial Health Package · Deck 02</title>
<!-- Example deck built with ekko-slide: templates/slide-layouts.css (tokens from ekko-design-system) + K-Wave lines + ekko-app-mockup phone frame. Deck 02 adds templates/editorial-grid.css. -->
<script src="../../../../ekko-design-system/assets/k-wave/lines/kwave.js"></script>
<link rel="stylesheet" href="../../../../ekko-design-system/assets/tokens/ekko-tokens.css">
<style>
{css}
</style>
</head>
<body data-theme="light">
{symbols}
<main class="deck" data-canvas="1920x1080">
{slides}
</main>
<div class="hud">← → to navigate · P to print / save PDF</div>
<script>
  // Phones: <div class="phone" data-src="screen-name" data-finish="midnight-pill">
  document.querySelectorAll('.phone').forEach(p => {{
    const f = p.dataset.finish || 'midnight-pill';
    p.innerHTML = `<div class="scr"><img src="../financial-health-deck/assets/screens/${{p.dataset.src}}.png" alt=""></div><img class="frame" src="../financial-health-deck/assets/frames/phone-${{f}}.svg" alt="">`;
  }});
  const slides = [...document.querySelectorAll('.slide')];
  let i = Math.max(0, Math.min(slides.length - 1, parseInt(location.hash.slice(1) || '1', 10) - 1));
  function fit() {{ const s = Math.min(innerWidth / 1920, innerHeight / 1080); slides.forEach(el => el.style.transform = `scale(${{s}})`); }}
  function show(n) {{ i = (n + slides.length) % slides.length; slides.forEach((el, k) => el.classList.toggle('active', k === i)); history.replaceState(null, '', '#' + (i + 1)); }}
  addEventListener('resize', fit);
  addEventListener('hashchange', () => show(parseInt(location.hash.slice(1) || '1', 10) - 1));
  addEventListener('keydown', e => {{
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) show(i + 1);
    if (['ArrowLeft', 'PageUp'].includes(e.key)) show(i - 1);
    if (e.key.toLowerCase() === 'p') print();
  }});
  addEventListener('click', e => show(i + (e.clientX > innerWidth / 2 ? 1 : -1)));
  if (location.search.includes("clean")) document.body.classList.add("clean");
  fit(); show(i);
</script>
</body>
</html>
"""
(root / "index.html").write_text(html)
n = html.count('<section class="slide')
print("wrote", root / "index.html", f"{len(html)//1024} KB, {n} slides")

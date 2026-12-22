/* Ekko real screens: put the real app screens (exported from the Figma file "Ekko - User Interface", page UI Version 2.0) into a phone frame or a crop.
   Load after screens.js:  <script src="../screens/screens.js"></script><script src="../screens/real-screen.js"></script>

   1. A whole screen inside the phone frame (mockup.css):
        <div class="screen" data-real="ung-luong/ung-luong--15664-56721"></div>
      Optional: data-align="top|center|bottom" for tall screens (default top).
      Every phone screen gets the iOS status bar from the Ekko UI Figma file (Status Bar/Pro: 9:41, Dynamic Island,
      ../frames/status-bar-pro.svg) pinned at the top, also when a tall screen shows its middle or bottom. The
      screen's own, older status bar is hidden under it (screens.js "bar"), on the app's own colour; dark screens
      get white glyphs (screens.js "dark", or data-statusbar="dark|light"). data-statusbar="off" only for a crop
      that isn't a phone.

   1b. A screenshot the user gave you, with the same status bar:
        <div class="screen" data-shot="my-screenshot.png"></div>

   2. Change the salary-advance amounts (the ONLY allowed edit, see references/screen-content.md):
        <div class="screen" data-real="ung-luong/ung-luong--15664-56721"
             data-money='{"fee":"15.000đ","net":"985.000đ"}'></div>
      Keys a screen supports are listed in screens.js / references/real-screens.md (flag "money"):
      amount, fee_original (struck-through fee before a promotion), fee, net (Tổng thực nhận).
      Unlisted keys keep the exported pixels. The new value is drawn in the screen's own font, size and colour.

   3. A floating callout cut from a real screen (instead of drawing a new card):
        <div class="float-crop" data-real="home/home-43--17671-45667" data-crop="20,140,362,230" style="--s:1.25; left:900px; top:500px"></div>
      data-crop = x,y,w,h in screen points. Optional data-radius (pt, default 24).

   Everything is pixels from the export; nothing here draws UI. */
(function () {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  const DATA = window.EKKO_SCREENS || {};
  const FONT = '"Bricolage Grotesque", system-ui, sans-serif';
  const HOLE = { w: 404, h: 876 };   // fallback when the node has no size yet

  function info(name) {
    const d = DATA[name];
    if (!d) throw new Error(`[ekko real-screen] unknown screen "${name}". See references/real-screens.md`);
    return d;
  }
  const url = name => `${BASE}${name}.webp`;
  const el = (tag, css, parent) => { const e = document.createElement(tag); Object.assign(e.style, css); parent && parent.appendChild(e); return e; };

  function textBox(f, text, parent) {
    return el('span', {
      position: 'absolute', top: f.y + 'px', height: f.h + 'px', whiteSpace: 'nowrap',
      font: `400 ${f.size}px/${f.line_height}px ${FONT}`, fontVariationSettings: "'opsz' 14", color: f.color,
      letterSpacing: '0', fontKerning: 'normal'
    }, parent);
  }

  function patch(f, layer) {
    const [x, y, w, h] = f.ink, p = 1.5;
    el('div', { position: 'absolute', left: (x - p) + 'px', top: (y - p) + 'px', width: (w + 2 * p) + 'px', height: (h + 2 * p) + 'px', background: f.bg }, layer);
  }

  function applyMoney(layer, d, money) {
    const fields = Object.fromEntries((d.money || []).filter(f => !f.hidden).map(f => [f.key, f]));
    for (const k of Object.keys(money)) if (!fields[k]) console.warn(`[ekko real-screen] "${k}" can't be changed on this screen`);
    const fee = fields.fee, orig = fields.fee_original;
    // The fee row is right-aligned: [fee_original][12pt][fee]. If either changes, redraw both so the row stays aligned.
    const redraw = new Set(Object.keys(money).filter(k => fields[k]));
    if (fee && orig && (redraw.has('fee') || redraw.has('fee_original'))) { redraw.add('fee'); redraw.add('fee_original'); }
    redraw.forEach(k => patch(fields[k], layer));
    const value = k => money[k] !== undefined ? String(money[k]) : fields[k].text;
    let feeShift = () => 0;
    for (const k of ['amount', 'fee', 'net']) {
      if (!redraw.has(k)) continue;
      const f = fields[k], s = textBox(f, null, layer);
      s.textContent = value(k);
      const right = f.x + f.w >= 330;                       // value column on the right edge of a card
      if (right) { s.style.right = (d.pt[0] - (f.x + f.w)) + 'px'; s.style.textAlign = 'right'; }
      else s.style.left = f.x + 'px';
      if (k === 'fee') {                                   // how much wider the new fee is than the exported one
        const ref = textBox(f, null, layer); ref.textContent = f.text; ref.style.visibility = 'hidden'; ref.style.left = '0';
        feeShift = () => s.offsetWidth - ref.offsetWidth;
      }
    }
    if (redraw.has('fee_original')) {
      const f = orig, s = textBox(f, null, layer);
      s.textContent = value('fee_original');
      s.style.textDecoration = 'line-through'; s.style.textDecorationThickness = '1px'; s.style.textAlign = 'right';
      // keep the exported gap: move the struck fee left by exactly how much wider the new fee is
      const place = () => { s.style.right = (d.pt[0] - (f.x + f.w - feeShift())) + 'px'; };
      place(); document.fonts && document.fonts.ready.then(place);
    }
  }

  const SB = { w: 402, h: 59 };       // Status Bar/Pro in the Figma file (node 1545:3271)

  // Height in pt of a screenshot's own status bar, from its width: 44 on 375-pt iPhones, 47 on 390-pt ones,
  // 62 on 402-pt (the Ekko UI Version 2.0 frames) and 440-pt ones, 59 on the other newer iPhones (393–430 pt)
  const ownBar = pt => pt <= 376 ? 44 : pt <= 391 ? 47 : Math.abs(pt - 402) < 2 || pt >= 439 ? 62 : 59;

  function place(node, src, w, h, bar, mode, money) {
    const box = { w: node.offsetWidth || HOLE.w, h: node.offsetHeight || HOLE.h };  // the .screen box (404×876 in mockup.css)
    if (mode === 'off') bar = 0;
    const band = mode === 'off' ? 0 : SB.h * box.w / SB.w;                  // the Pro status bar, in box px
    // cover-fit what is under the screen's own status bar into what is under the band (never stretched)
    const s = Math.max(box.w / w, (box.h - band) / (h - bar));
    const free = (box.h - band) - (h - bar) * s, top0 = band - bar * s;     // top0: own bar hidden under the band
    const align = node.dataset.align || 'top';
    const top = align === 'top' ? top0 : align === 'bottom' ? top0 + free : top0 + free / 2;
    const left = (box.w - w * s) / 2;
    node.textContent = '';
    const layer = el('div', { position: 'absolute', left: left + 'px', top: top + 'px', width: w + 'px', height: h + 'px',
      transform: `scale(${s})`, transformOrigin: '0 0' }, node);
    const img = el('img', { position: 'absolute', inset: '0', width: w + 'px', height: h + 'px', display: 'block' }, layer);
    img.src = src; img.alt = node.getAttribute('aria-label') || '';
    money && money(layer);
    if (!band) return layer;
    // behind the status bar: the app's own colour right under its own status bar (the screen's top, also when the
    // screen is scrolled: like an opaque header), one pixel row stretched to the band's height
    const row = bar + 0.2;
    const cv = el('canvas', { position: 'absolute', left: '0', top: '0', width: box.w + 'px', height: band + 'px', display: 'block' }, node);
    cv.width = Math.round(box.w * 3); cv.height = 1;
    const sb = el('img', { position: 'absolute', left: '0', top: '0', width: box.w + 'px', height: band + 'px', display: 'block' }, node);
    sb.alt = '';
    const glyphs = m => { sb.src = `${BASE}../frames/status-bar-pro${m === 'dark' ? '-dark' : ''}.svg`; };
    const paint = () => {
      const k = img.naturalWidth / w, g = cv.getContext('2d');
      g.drawImage(img, 0, Math.floor(row * k), img.naturalWidth, 1, left * 3, 0, w * s * 3, 1);
      if (mode === 'auto') {               // a user's screenshot: white glyphs if its top is dark (needs http://, else light)
        let lum = 255; try { const d = g.getImageData(0, 0, cv.width, 1).data; lum = 0;
          for (let i = 0; i < d.length; i += 4) lum += (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / cv.width; } catch {}
        glyphs(lum < 80 ? 'dark' : 'light');
      }
    };
    if (mode !== 'auto') glyphs(mode);
    img.complete && img.naturalWidth ? paint() : img.addEventListener('load', paint);
    return layer;
  }

  function screen(node) {
    const name = node.dataset.real, d = info(name), [w, h] = d.pt;
    const mode = node.dataset.statusbar || (d.dark ? 'dark' : 'light');
    const money = node.dataset.money && (layer => applyMoney(layer, d, JSON.parse(node.dataset.money)));
    place(node, url(name), w, h, d.bar ?? ownBar(w), mode, money);
  }

  // A screenshot the user gave (data-shot="path/to/shot.png"): same placement and status bar as a real screen
  function shot(node) {
    const probe = new Image();
    probe.onload = () => {
      const px = Math.max(1, Math.round(probe.naturalWidth / 400)), w = probe.naturalWidth / px, h = probe.naturalHeight / px;
      place(node, node.dataset.shot, w, h, ownBar(w), node.dataset.statusbar || 'auto');
    };
    probe.src = node.dataset.shot;
  }

  function crop(node) {
    const name = node.dataset.real, d = info(name), [w, h] = d.pt;
    const [cx, cy, cw, ch] = node.dataset.crop.split(',').map(Number);
    node.textContent = '';
    Object.assign(node.style, { width: cw + 'px', height: ch + 'px', overflow: 'hidden', borderRadius: (node.dataset.radius || 24) + 'px' });
    const layer = el('div', { position: 'absolute', left: -cx + 'px', top: -cy + 'px', width: w + 'px', height: h + 'px' }, node);
    const img = el('img', { position: 'absolute', inset: '0', width: w + 'px', height: h + 'px', display: 'block' }, layer);
    img.src = url(name); img.alt = '';
    if (node.dataset.money) applyMoney(layer, d, JSON.parse(node.dataset.money));
  }

  function run(root = document) {
    root.querySelectorAll('.screen[data-real]').forEach(screen);
    root.querySelectorAll('.screen[data-shot]').forEach(shot);
    root.querySelectorAll('.float-crop[data-real]').forEach(crop);
  }
  window.EkkoRealScreens = { run, url, info,
    /** 1000000 → "1.000.000đ" */
    vnd: n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ' };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run()); else run();
})();

/* Ekko real screens: put the real app screens (exported from "Ekko Screens.fig") into a phone frame or a crop.
   Load after screens.js:  <script src="../screens/screens.js"></script><script src="../screens/real-screen.js"></script>

   1. A whole screen inside the phone frame (mockup.css):
        <div class="screen" data-real="ung-luong/ung-luong--1-103581"></div>
      Optional: data-align="top|center|bottom" for tall screens (default top).

   2. Change the salary-advance amounts (the ONLY allowed edit, see references/screen-content.md):
        <div class="screen" data-real="ung-luong/ung-luong--1-103581"
             data-money='{"fee_original":"15.000đ","fee":"15.000đ","net":"985.000đ"}'></div>
      Keys a screen supports are listed in screens.js / references/real-screens.md (flag "money"):
      amount, fee_original (struck-through fee before a promotion), fee, net (Tổng thực nhận).
      Unlisted keys keep the exported pixels. The new value is drawn in the screen's own font, size and colour.

   3. A floating callout cut from a real screen (instead of drawing a new card):
        <div class="float-crop" data-real="home/home-43--1-102571" data-crop="20,96,350,220" style="--s:1.25; left:900px; top:500px"></div>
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

  function screen(node) {
    const name = node.dataset.real, d = info(name), [w, h] = d.pt;
    const box = { w: node.offsetWidth || HOLE.w, h: node.offsetHeight || HOLE.h };  // the .screen box (404×876 in mockup.css)
    const s = Math.max(box.w / w, box.h / h);
    const align = node.dataset.align || 'top';
    const top = align === 'top' ? 0 : align === 'bottom' ? box.h - h * s : (box.h - h * s) / 2;
    node.textContent = '';
    const layer = el('div', { position: 'absolute', left: ((box.w - w * s) / 2) + 'px', top: top + 'px', width: w + 'px', height: h + 'px',
      transform: `scale(${s})`, transformOrigin: '0 0' }, node);
    const img = el('img', { position: 'absolute', inset: '0', width: w + 'px', height: h + 'px', display: 'block' }, layer);
    img.src = url(name); img.alt = node.getAttribute('aria-label') || '';
    if (node.dataset.money) applyMoney(layer, d, JSON.parse(node.dataset.money));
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
    root.querySelectorAll('.float-crop[data-real]').forEach(crop);
  }
  window.EkkoRealScreens = { run, url, info,
    /** 1000000 → "1.000.000đ" */
    vnd: n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ' };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run()); else run();
})();

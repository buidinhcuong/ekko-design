#!/usr/bin/env node
/**
 * Export an Ekko HTML deck (1920×1080 <section class="slide">) to an editable PPTX for Canva, PowerPoint,
 * Google Slides or Keynote.
 *
 * - Text      → native text boxes. Fonts, sizes, colours, italic runs, line breaks and alignment are kept.
 * - Panels    → native shapes (fill, border, rounded corners).
 * - Graphics  → separate pictures (photos, phones, logos, K-Wave, icons, charts), so each one can be moved or replaced.
 *
 * Fonts: by default every Bricolage weight is written as "Bricolage Grotesque" (bold from 600 up), the name Canva
 * matches. Add --weight-names to write "Bricolage Grotesque Light/Medium/SemiBold" for PowerPoint or Keynote with the
 * static fonts installed.
 *
 * Canva: a text box can hold only one font family. Lines that mix Bricolage with the Newsreader italic are split into
 * one text box per font, placed where the browser drew them, with every box on the line's baseline. --mixed-fonts keeps them together (PowerPoint/Keynote).
 *
 * Usage:
 *   cd ekko-slide/scripts/export-pptx && npm install        (once)
 *   node export-pptx.mjs <deck.html | http(s)://…> [-o out.pptx] [--slides 1,3-5] [--scale 2] [--chrome /path/to/chrome]
 *
 * Open the HTML through file:// (default) or a local server URL. Chrome or Chromium must be installed;
 * set CHROME_PATH or pass --chrome if it isn't found automatically.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import PptxGenJS from 'pptxgenjs';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { extract } from './extract.mjs';

// ---------- CLI ----------
const argv = process.argv.slice(2);
const opt = { out: null, slides: null, scale: 2, chrome: process.env.CHROME_PATH || null, weights: false, mixedFonts: false };
let input = null;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '-o' || a === '--out') opt.out = argv[++i];
  else if (a === '--slides') opt.slides = argv[++i];
  else if (a === '--scale') opt.scale = parseFloat(argv[++i]);
  else if (a === '--chrome') opt.chrome = argv[++i];
  else if (a === '--weight-names') opt.weights = true;
  else if (a === '--mixed-fonts') opt.mixedFonts = true;
  else if (a === '-h' || a === '--help') { console.log(fs.readFileSync(new URL(import.meta.url)).toString().split('*/')[0]); process.exit(0); }
  else input = a;
}
if (!input) { console.error('Usage: node export-pptx.mjs <deck.html|url> [-o out.pptx] [--slides 1,3-5] [--scale 2]'); process.exit(1); }
const isUrl = /^https?:\/\//.test(input);
const url = isUrl ? input : pathToFileURL(path.resolve(input)).href;
const out = opt.out || (isUrl ? 'deck.pptx' : path.resolve(input).replace(/\.html?$/i, '') + '.pptx');

function findChrome() {
  const c = [
    opt.chrome,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  ].filter(Boolean);
  const hit = c.find(p => { try { return fs.existsSync(p); } catch { return false; } });
  if (!hit) { console.error('Chrome not found. Pass --chrome <path> or set CHROME_PATH.'); process.exit(1); }
  return hit;
}

function parseSlides(spec, n) {
  if (!spec) return [...Array(n).keys()];
  const set = new Set();
  for (const part of spec.split(',')) {
    const [a, b] = part.split('-').map(s => parseInt(s, 10));
    for (let k = a; k <= (b || a); k++) if (k >= 1 && k <= n) set.add(k - 1);
  }
  return [...set].sort((x, y) => x - y);
}

// ---------- main ----------
const browser = await puppeteer.launch({
  executablePath: findChrome(), headless: true,
  args: ['--allow-file-access-from-files', '--disable-web-security', '--font-render-hinting=none'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: opt.scale });
await page.goto(url + (url.includes('?') ? '&' : '?') + 'clean', { waitUntil: 'networkidle0', timeout: 120000 });
await page.addStyleTag({ content: `
  html, body { overflow: visible !important; background: transparent !important; }
  .deck { position: static !important; display: block !important; }
  .hud, .lbl { display: none !important; }
  section.slide { display: none !important; transform: none !important; position: absolute !important; left: 0 !important; top: 0 !important; margin: 0 !important; }
  section.slide.__exp { display: block !important; }
`});
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
});

const total = await page.$$eval('section.slide', s => s.length);
const pick = parseSlides(opt.slides, total);
const pptx = new PptxGenJS();
pptx.defineLayout({ name: 'EKKO_16x9', width: 13.333, height: 7.5 });
pptx.layout = 'EKKO_16x9';
pptx.title = await page.title();

const IN = px => px / 144;          // 1920 px = 13.333 in
const PT = px => px * 0.5;          // 1 px = 0.5 pt at this size
const FONT_MAP = { 'Newsreader 60pt': 'Newsreader' };
const WEIGHT_NAME = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 500: 'Medium', 600: 'SemiBold', 800: 'ExtraBold' };
const faceFor = r => { const f = FONT_MAP[r.font] || r.font; return opt.weights && /Bricolage/.test(f) && WEIGHT_NAME[r.weight] ? `${f} ${WEIGHT_NAME[r.weight]}` : f; };
// Opaque pictures (most photos) are stored as JPEG to keep the file small enough for Canva; anything with
// transparency (rounded corners, phones, K-Wave, logos) stays PNG.
function encode(buf) {
  try {
    const png = PNG.sync.read(buf); const d = png.data; let opaque = true;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 255) { opaque = false; break; }
    if (opaque) return 'data:image/jpeg;base64,' + Buffer.from(jpeg.encode({ data: d, width: png.width, height: png.height }, 86).data).toString('base64');
  } catch { /* fall through */ }
  return 'data:image/png;base64,' + buf.toString('base64');
}
const tr = a => Math.round((1 - Math.max(0, Math.min(1, a))) * 100);
let nText = 0, nShape = 0, nImg = 0;

for (const si of pick) {
  await page.evaluate(i => {
    document.querySelectorAll('section.slide').forEach((s, k) => s.classList.toggle('__exp', k === i));
    document.querySelectorAll('[data-exp-id]').forEach(e => e.removeAttribute('data-exp-id'));
  }, si);
  await new Promise(r => setTimeout(r, 150));
  const model = await page.evaluate(extract, si, { mixedFonts: opt.mixedFonts });
  const s = pptx.addSlide();
  s.background = { color: model.bg };

  for (const it of model.items) {
    const x = IN(it.r.x), y = IN(it.r.y), w = IN(it.r.w), h = IN(it.r.h);
    if (it.type === 'shape') {
      const o = { x, y, w, h };
      o.fill = it.fill ? { color: it.fill.color, transparency: tr(it.fill.alpha) } : { type: 'none' };
      o.line = it.line ? { color: it.line.color, width: PT(it.line.w), transparency: tr(it.line.alpha), dashType: it.line.dash === 'dashed' ? 'dash' : it.line.dash === 'dotted' ? 'sysDot' : 'solid' } : { type: 'none' };
      if (it.radius > 0.5) { o.rectRadius = IN(it.radius); s.addShape(pptx.ShapeType.roundRect, o); } else s.addShape(pptx.ShapeType.rect, o);
      nShape++;
    } else if (it.type === 'line') {
      s.addShape(pptx.ShapeType.line, { x, y, w: Math.max(w, 0.0001), h: Math.max(h, 0.0001),
        line: { color: it.line.color, width: PT(it.line.w), transparency: tr(it.line.alpha), dashType: it.line.dash === 'dashed' ? 'dash' : it.line.dash === 'dotted' ? 'sysDot' : 'solid' } });
      nShape++;
    } else if (it.type === 'text') {
      const runs = [];
      it.runs.forEach((r, k) => {
        if (r.br) { if (runs.length) runs[runs.length - 1].options.breakLine = true; else runs.push({ text: '', options: { breakLine: true } }); return; }
        runs.push({ text: r.text, options: {
          fontFace: faceFor(r), fontSize: Math.round(PT(r.size * (it.fit || 1)) * 10) / 10, bold: opt.weights ? r.weight >= 700 : r.weight >= 600, italic: r.italic,
          color: r.color, transparency: tr(r.alpha), charSpacing: r.ls > 0 ? PT(r.ls * (it.fit || 1)) : undefined, superscript: r.sup || undefined,
          underline: r.underline ? { style: 'sng' } : undefined,
        } });
      });
      const align = { start: 'left', left: 'left', right: 'right', end: 'right', center: 'center', justify: 'justify' }[it.align] || 'left';
      // a little extra room so a different font engine never forces an extra line
      const extra = it.single ? Math.max(it.r.w * 0.15, 32) : it.r.w * 0.08;   // Canva wraps to the box width, so leave room
      let bx = it.r.x; if (align === 'right') bx -= extra; else if (align === 'center') bx -= extra / 2;
      const spacing = it.mid ? { lineSpacingMultiple: 1 } : { lineSpacing: PT(it.lh) };
      s.addText(runs, { x: IN(bx), y, w: IN(it.r.w + extra), h: Math.max(h, IN(it.lh)), margin: 0, valign: it.mid ? 'middle' : 'top', align,
        ...spacing, wrap: !it.single, fit: 'none', paraSpaceBefore: 0, paraSpaceAfter: 0 });
      nText++;
    } else if (it.type === 'img') {
      const cx = Math.max(0, it.r.x), cy = Math.max(0, it.r.y);
      const cw = Math.min(model.w, it.r.x + it.r.w) - cx, ch = Math.min(model.h, it.r.y + it.r.h) - cy;
      if (cw < 1 || ch < 1) continue;
      const css = it.mode === 'self'
        ? `body * { visibility: hidden !important; } [data-exp-id="${it.id}"] { visibility: visible !important; color: transparent !important; }`
        : `body * { visibility: hidden !important; } [data-exp-id="${it.id}"], [data-exp-id="${it.id}"] * { visibility: visible !important; }`;
      const tag = await page.addStyleTag({ content: css });
      const buf = await page.screenshot({ clip: { x: cx, y: cy, width: cw, height: ch }, omitBackground: true, type: 'png' });
      await tag.evaluate(n => n.remove());
      s.addImage({ data: encode(Buffer.from(buf)), x: IN(cx), y: IN(cy), w: IN(cw), h: IN(ch) });
      nImg++;
    }
  }
  process.stdout.write(`slide ${si + 1}/${total} ✓\n`);
}

await browser.close();
await pptx.writeFile({ fileName: out });
console.log(`\nWrote ${out}\n${pick.length} slides · ${nText} text boxes · ${nShape} shapes · ${nImg} pictures`);

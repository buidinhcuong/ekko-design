#!/usr/bin/env node
/**
 * Turn an Ekko HTML deck (1920×1080 <section class="slide">) into a Claude Slides deck that people can edit in the
 * Claude slide editor: every block of text is one text box (two fonts or sizes included), panels and rules are
 * shapes, and photos, phones, logos, icons and K-Wave lines are pictures. Guide: ../../references/claude-slides.md
 *
 * Two steps, because the pictures and the Newsreader font must be uploaded to the deck in between:
 *
 *   1. node export-claude-slides.mjs deck/index.html -o out/ [--slides 1,3-5] [--title "…"]
 *        writes out/project/deck.json, out/project/deck.css, out/project/slides/sNN.html (with @@asset:…@@ marks),
 *        out/assets/* (pictures + the font) and out/assets.json (file, sha256 of each)
 *   2. upload every file in out/assets/ to the deck (upload_asset, 10 a call; or the Artifact tool with asset:true)
 *      and save what the uploads answered in a text file, then:
 *      node export-claude-slides.mjs --link out/ uploads.txt
 *        puts each upload's /_blob/<id> url in place of its mark. uploads.txt may be the raw JSON answers, or lines
 *        of "<sha256 or its first 8+ characters> /_blob/<id>". It stops if any mark is left.
 *   Then publish out/project/ (publish_files, mode "patch": deck.json, deck.css, then the slides).
 *
 * Rules the Claude editor needs (learned on the Financial Health example deck):
 * - Every element is pinned straight on the <section>. Never wrap them in a full-slide <div>: the editor can't
 *   select a <div>, so a covering wrapper blocks clicks on everything under it.
 * - Panels, cards, pills and rules are <x-shape kind="rect|rounded">, so they can be selected, moved and recoloured.
 * - One text box per block. A title, heading or paragraph that mixes Bricolage with the Newsreader italic (or two
 *   sizes) stays ONE box: the minority runs are <span data-words style="font-family…; font-size…">, the editor's
 *   own markup for type a person set on some words, which it keeps and lets people edit. (Canva is the opposite:
 *   one font per box, see export-pptx.mjs.)
 * - Newsreader 60pt is uploaded as the deck's own font file (Italic 400). The file is already italic, so its boxes
 *   are written with the normal style; otherwise the browser would slant it a second time.
 *
 * Needs Node 18+ and Chrome, Chromium or Edge (--chrome <path> or CHROME_PATH).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';
import { extract } from './extract.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = { out: null, slides: null, title: null, chrome: process.env.CHROME_PATH || null, font: null, link: null };
let input = null, uploads = null;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '-o' || a === '--out') opt.out = argv[++i];
  else if (a === '--slides') opt.slides = argv[++i];
  else if (a === '--title') opt.title = argv[++i];
  else if (a === '--chrome') opt.chrome = argv[++i];
  else if (a === '--font') opt.font = argv[++i];
  else if (a === '--link') { opt.link = argv[++i]; uploads = argv[++i]; }
  else if (a === '-h' || a === '--help') { console.log(fs.readFileSync(new URL(import.meta.url)).toString().split('*/')[0]); process.exit(0); }
  else input = a;
}

// ---------- step 2: put the uploaded urls in place of the marks ----------
if (opt.link) {
  const dir = path.resolve(opt.link);
  const assets = JSON.parse(fs.readFileSync(path.join(dir, 'assets.json'), 'utf8'));
  const text = fs.readFileSync(uploads, 'utf8');
  const bySha = new Map();
  // raw JSON answers: any object holding both sha256 and url
  for (const m of text.matchAll(/\{[^{}]*\}/g)) {
    try { const o = JSON.parse(m[0]); if (o.sha256 && o.url) bySha.set(o.sha256.toLowerCase(), o.url); } catch { /* not JSON */ }
  }
  // or lines of "<sha256 or prefix> <url>"
  for (const m of text.matchAll(/^\s*([0-9a-f]{8,64})\s+(\S*\/_blob\/[0-9a-zA-Z]+)\s*$/gim)) bySha.set(m[1].toLowerCase(), m[2]);
  const urlFor = sha => { for (const [k, u] of bySha) if (sha.startsWith(k)) return u.replace(/^.*(\/_blob\/)/, '$1'); return null; };
  const map = {}; const missing = [];
  for (const a of assets) { const u = urlFor(a.sha256); if (u) map[a.file] = u; else missing.push(a.file); }
  if (missing.length) { console.error(`No upload found for ${missing.length} file(s):\n  ${missing.join('\n  ')}`); process.exit(1); }
  const files = [path.join(dir, 'project/deck.json'), ...fs.readdirSync(path.join(dir, 'project/slides')).map(f => path.join(dir, 'project/slides', f))];
  for (const f of files) {
    const s = fs.readFileSync(f, 'utf8').replace(/@@asset:([^@]+)@@/g, (_, n) => map[n] || `@@asset:${n}@@`);
    if (/@@asset:/.test(s)) { console.error(`Unlinked mark left in ${f}`); process.exit(1); }
    fs.writeFileSync(f, s);
  }
  console.log(`Linked ${assets.length} uploads into ${files.length} files. Publish ${path.join(dir, 'project')}/ next.`);
  process.exit(0);
}

// ---------- step 1: build the deck files ----------
if (!input || !opt.out) { console.error('Usage: node export-claude-slides.mjs <deck.html> -o <out dir> [--slides 1,3-5] [--title "…"]\n       node export-claude-slides.mjs --link <out dir> <uploads.txt>'); process.exit(1); }
function findChrome() {
  const c = [opt.chrome, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium',
    '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].filter(Boolean);
  const hit = c.find(p => { try { return fs.existsSync(p); } catch { return false; } });
  if (!hit) { console.error('Chrome not found. Pass --chrome <path> or set CHROME_PATH.'); process.exit(1); }
  return hit;
}
function parseSlides(spec, n) {
  if (!spec) return [...Array(n).keys()];
  const set = new Set();
  for (const part of spec.split(',')) { const [a, b] = part.split('-').map(s => parseInt(s, 10)); for (let k = a; k <= (b || a); k++) if (k >= 1 && k <= n) set.add(k - 1); }
  return [...set].sort((x, y) => x - y);
}
// Newsreader 60pt Italic: from --font, else from ekko-design-system next to this skill (works from the skill folder;
// pass --font when the script was copied elsewhere)
const FONT_CANDIDATES = [opt.font,
  path.resolve(HERE, '../../../ekko-design-system/assets/fonts/newsreader-60pt/Newsreader_60pt-Italic.ttf')].filter(Boolean);
const fontPath = FONT_CANDIDATES.find(p => fs.existsSync(p));

const OUT = path.resolve(opt.out);
fs.rmSync(path.join(OUT, 'project'), { recursive: true, force: true });
fs.rmSync(path.join(OUT, 'assets'), { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'project/slides'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });

const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true,
  args: ['--allow-file-access-from-files', '--disable-web-security', '--font-render-hinting=none'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
const url = /^https?:\/\//.test(input) ? input : pathToFileURL(path.resolve(input)).href;
await page.goto(url + (url.includes('?') ? '&' : '?') + 'clean', { waitUntil: 'networkidle0', timeout: 120000 });
await page.addStyleTag({ content: `
  html, body { overflow: visible !important; background: transparent !important; }
  .deck { position: static !important; display: block !important; }
  .hud, .lbl { display: none !important; }
  section.slide { display: none !important; transform: none !important; position: absolute !important; left: 0 !important; top: 0 !important; margin: 0 !important; }
  section.slide.__exp { display: block !important; }`});
await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))); });
const title = opt.title || (await page.title()) || 'Ekko deck';
const total = await page.$$eval('section.slide', s => s.length);
if (!total) { console.error('No <section class="slide"> found.'); process.exit(1); }

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const col = (hex, a) => a >= 0.999 ? '#' + hex : `rgba(${parseInt(hex.slice(0, 2), 16)},${parseInt(hex.slice(2, 4), 16)},${parseInt(hex.slice(4, 6), 16)},${+a.toFixed(3)})`;
const R = v => Math.round(v * 10) / 10;
const isNews = f => /Newsreader/i.test(f);
const FAM = f => isNews(f) ? 'Newsreader 60pt' : f;
const assets = new Map();          // sha256 → file name
const warn = new Set();
const order = [];
let nText = 0, nShape = 0, nImg = 0, nMixed = 0;

for (const si of parseSlides(opt.slides, total)) {
  await page.evaluate(i => { document.querySelectorAll('section.slide').forEach((s, k) => s.classList.toggle('__exp', k === i));
    document.querySelectorAll('[data-exp-id]').forEach(e => e.removeAttribute('data-exp-id')); }, si);
  await new Promise(r => setTimeout(r, 150));
  const model = await page.evaluate(extract, si, { noFit: true, freezeBreaks: true, mixedFonts: true });
  const id = 's' + String(si + 1).padStart(2, '0');
  const out = [];
  for (const it of model.items) {
    const { x, y, w, h } = it.r;
    if (it.type === 'shape') {
      const st = [`position:absolute`, `left:${R(x)}px`, `top:${R(y)}px`, `width:${R(w)}px`, `height:${R(h)}px`];
      if (it.fill) st.push(`background:${col(it.fill.color, it.fill.alpha)}`);
      if (it.line) st.push(`border:${it.line.w}px ${it.line.dash === 'dashed' ? 'dashed' : it.line.dash === 'dotted' ? 'dotted' : 'solid'} ${col(it.line.color, it.line.alpha)}`, 'box-sizing:border-box');
      if (it.radius > 0.5) st.push(`border-radius:${R(it.radius)}px`);
      out.push(`<x-shape kind="${it.radius > 0.5 ? 'rounded' : 'rect'}" style="${st.join(';')}"></x-shape>`); nShape++;
    } else if (it.type === 'line') {
      const t = it.line.w, vert = w < h;
      const st = vert ? [`left:${R(x - t / 2)}px`, `top:${R(y)}px`, `width:${t}px`, `height:${R(h)}px`] : [`left:${R(x)}px`, `top:${R(y - t / 2)}px`, `width:${R(w)}px`, `height:${t}px`];
      out.push(`<x-shape kind="rect" style="position:absolute;${st.join(';')};background:${col(it.line.color, it.line.alpha)}"></x-shape>`); nShape++;
    } else if (it.type === 'text') {
      const runs = it.runs, txt = runs.filter(r => !r.br);
      if (!txt.length) continue;
      // the box takes the look (family, size, spacing) that covers the most characters; other runs get a data-words span
      const lookOf = r => `${FAM(r.font)}|${R(r.size)}|${R(r.ls || 0)}|${isNews(r.font) ? 'n' : r.italic ? 'i' : 'n'}`;
      const chars = new Map(); for (const r of txt) chars.set(lookOf(r), (chars.get(lookOf(r)) || 0) + r.text.length);
      const mainLook = [...chars].sort((a, b) => b[1] - a[1])[0][0];
      const first = txt.find(r => lookOf(r) === mainLook);
      for (const r of txt) if (isNews(r.font) && r.weight !== 400) warn.add(`Newsreader weight ${r.weight} is drawn from the Italic 400 file`);
      const base = Math.min(...txt.filter(r => lookOf(r) === mainLook).map(r => r.weight));
      let html = '', nLook = 0;
      for (const r of runs) {
        if (r.br) { html += '<br>'; continue; }
        if (!r.text) continue;
        let t = esc(r.text);
        const own = lookOf(r) !== mainLook;
        if (!own) {                    // a run with its own look carries its weight and style in the span
          if (r.weight > base && r.weight >= 600) t = `<b>${t}</b>`;
          if (r.italic && !first.italic) t = `<i>${t}</i>`;
        }
        if (r.underline && !first.underline) t = `<u>${t}</u>`;
        if (own) {
          const ls = [`font-family:'${FAM(r.font)}'`, `font-size:${R(r.size)}px`, `font-weight:${isNews(r.font) ? 400 : r.weight}`,
            `font-style:${!isNews(r.font) && r.italic ? 'italic' : 'normal'}`, `letter-spacing:${R(r.ls || 0)}px`];
          if (Math.abs(r.size - first.size) > 0.5) ls.push(`line-height:${R(it.lh * r.size / first.size)}px`);   // a bigger run keeps its own line
          t = `<span data-words style="${ls.join(';')}">${t}</span>`; nLook++;
        }
        if (r.color !== first.color || Math.abs(r.alpha - first.alpha) > 0.01) t = `<span style="color:${col(r.color, r.alpha)}">${t}</span>`;
        html += t;
      }
      if (nLook) nMixed++;
      const lh = it.lh;
      const top = it.mid ? y : y - (lh - (it.c0 || lh)) / 2;     // the line box, not the glyph box
      const extra = Math.max(w * 0.06, 12);                      // a little room so a font fallback never clips
      const align = { start: 'left', left: 'left', right: 'right', end: 'right', center: 'center' }[it.align] || 'left';
      let bx = x; if (align === 'right') bx -= extra; else if (align === 'center') bx -= extra / 2;
      let bw = w + extra;                                         // keep the box on the slide, so its handles stay reachable
      if (bx < 0) { bw += bx; bx = 0; }
      if (bx + bw > model.w) bw = Math.max(w, model.w - bx);
      const st = [`position:absolute`, `left:${R(bx)}px`, `top:${R(top)}px`, `width:${R(bw)}px`, `font-family:'${FAM(first.font)}'`,
        `font-size:${R(first.size)}px`, `font-weight:${base}`, `line-height:${R(lh)}px`, `color:${col(first.color, first.alpha)}`, 'white-space:nowrap'];
      if (first.italic && !isNews(first.font)) st.push('font-style:italic');
      if (first.ls) st.push(`letter-spacing:${R(first.ls)}px`);
      if (align !== 'left') st.push(`text-align:${align}`);
      out.push(`<p style="${st.join(';')}">${html}</p>`); nText++;
    } else if (it.type === 'img') {
      const cx = Math.max(0, x), cy = Math.max(0, y);
      const cw = Math.min(model.w, x + w) - cx, ch = Math.min(model.h, y + h) - cy;
      if (cw < 1 || ch < 1) continue;
      const css = it.mode === 'self'
        ? `body * { visibility: hidden !important; } [data-exp-id="${it.id}"] { visibility: visible !important; color: transparent !important; }`
        : `body * { visibility: hidden !important; } [data-exp-id="${it.id}"], [data-exp-id="${it.id}"] * { visibility: visible !important; }`;
      const tag = await page.addStyleTag({ content: css });
      const clip = { x: cx, y: cy, width: cw, height: ch };
      let data = Buffer.from(await page.screenshot({ clip, omitBackground: true, type: 'png' })), ext = 'png';
      const png = PNG.sync.read(data); let opaque = true;
      for (let i = 3; i < png.data.length; i += 4) if (png.data[i] < 255) { opaque = false; break; }
      if (opaque) { data = Buffer.from(jpeg.encode({ data: png.data, width: png.width, height: png.height }, 86).data); ext = 'jpg'; }
      else if (data.length > 250000) { data = Buffer.from(await page.screenshot({ clip, omitBackground: true, type: 'webp', quality: 86 })); ext = 'webp'; }
      await tag.evaluate(n => n.remove());
      const sha = crypto.createHash('sha256').update(data).digest('hex');
      if (!assets.has(sha)) { const name = `${id}-${sha.slice(0, 12)}.${ext}`; fs.writeFileSync(path.join(OUT, 'assets', name), data); assets.set(sha, name); }
      out.push(`<img src="@@asset:${assets.get(sha)}@@" alt="" style="position:absolute;left:${R(cx)}px;top:${R(cy)}px;width:${R(cw)}px;height:${R(ch)}px;object-fit:cover">`); nImg++;
    }
  }
  if (out.length > 200) warn.add(`${id} has ${out.length} elements; Claude Slides holds a slide read-only past 200`);
  fs.writeFileSync(path.join(OUT, 'project/slides', `${id}.html`), `<section id="${id}" style="background:#${model.bg}">\n${out.join('\n')}\n</section>\n`);
  order.push(id);
  process.stdout.write(`${id} ✓ ${out.length} elements\n`);
}
await browser.close();

const faces = { 'bricolage-grotesque': { family: 'Bricolage Grotesque', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..700&display=swap' } };
if (fontPath) {
  const buf = fs.readFileSync(fontPath); const sha = crypto.createHash('sha256').update(buf).digest('hex');
  fs.writeFileSync(path.join(OUT, 'assets', 'Newsreader_60pt-Italic.ttf'), buf); assets.set(sha, 'Newsreader_60pt-Italic.ttf');
  faces['newsreader-60pt'] = { family: 'Newsreader 60pt', src: '@@asset:Newsreader_60pt-Italic.ttf@@' };
} else warn.add('Newsreader 60pt Italic not found: pass --font <path to Newsreader_60pt-Italic.ttf>, or the italic falls back to a serif');

const deck = { v: 5, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, lists: 'css',
  format: { v: 1, shared: ['project/deck.css'] }, title, order, cover: order[0],
  sections: { s1: { description: `${title}.`, start: order[0] } }, faces, designSystems: [] };
fs.writeFileSync(path.join(OUT, 'project/deck.json'), JSON.stringify(deck, null, 1));
fs.writeFileSync(path.join(OUT, 'project/deck.css'), `body { font-family: 'Bricolage Grotesque', Arial, sans-serif; }\nsection { padding: 0; }\nsection p { margin: 0; }\n`);
fs.writeFileSync(path.join(OUT, 'assets.json'), JSON.stringify([...assets].map(([sha256, file]) => ({ file, path: path.join(OUT, 'assets', file), sha256 })), null, 1));
for (const w of warn) console.warn('! ' + w);
console.log(`\n${order.length} slides · ${nText} text boxes (${nMixed} mixing fonts or sizes in one box) · ${nShape} shapes · ${nImg} pictures · ${assets.size} files to upload in ${path.join(OUT, 'assets')}`);
console.log(`Next: upload them, save the answers to a file, then: node ${path.basename(fileURLToPath(import.meta.url))} --link ${opt.out} <uploads file>`);

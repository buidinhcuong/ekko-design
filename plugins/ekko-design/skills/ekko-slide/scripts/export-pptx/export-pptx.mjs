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

// ---------- page-side extraction (runs in the browser) ----------
function extract(slideIndex, opts = {}) {
  const slide = document.querySelectorAll('section.slide')[slideIndex];
  const S = slide.getBoundingClientRect();
  const items = [];
  let gid = 0;
  const INLINE = new Set(['inline']);
  const GRAPHIC_TAGS = new Set(['IMG', 'SVG', 'CANVAS', 'VIDEO', 'PICTURE', 'IFRAME']);

  const rgba = s => {
    const m = s && s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const hex = c => [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const rel = r => ({ x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height });
  const opacityOf = el => { let o = 1; for (let n = el; n && n !== slide.parentElement; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity); return o; };
  const zPath = el => {
    const chain = [];
    for (let n = el; n && n !== slide; n = n.parentElement) chain.unshift(n);
    return chain.map(n => { const cs = getComputedStyle(n); return cs.position !== 'static' && cs.zIndex !== 'auto' ? parseInt(cs.zIndex, 10) : null; }).filter(v => v !== null);
  };
  const visible = (el, cs) => cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0;
  const hasDecorPseudo = el => ['::before', '::after'].some(p => {
    const ps = getComputedStyle(el, p); const c = ps.content;
    return c && c !== 'none' && c !== 'normal' && (c === '""' || c === "''") && ps.display !== 'none';
  });
  const pseudoText = (el, p) => {
    const c = getComputedStyle(el, p).content;
    const m = c && c.match(/^"(.*)"$/);
    return m && m[1] ? m[1] : '';
  };
  const isGraphic = (el, cs) => GRAPHIC_TAGS.has(el.tagName.toUpperCase()) || el.classList.contains('phone')
    || (cs.maskImage && cs.maskImage !== 'none') || (cs.webkitMaskImage && cs.webkitMaskImage !== 'none');

  function mark(el, mode) { const id = 'g' + (gid++); el.setAttribute('data-exp-id', id); return { id, mode }; }

  // Vertical metrics of the font an element is drawn in (px at its size): the ascent and descent that make up its
  // line box. Canva and PowerPoint use the same font metrics, so a box of ascent + descent puts the baseline at top + ascent.
  const mctx = document.createElement('canvas').getContext('2d');
  function vmet(el) {
    const cs = getComputedStyle(el);
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} "${fam}"`;
    if (!document.fonts.check(font)) return null;
    mctx.font = font; const m = mctx.measureText('Hg');
    return m.fontBoundingBoxAscent > 0 ? { a: m.fontBoundingBoxAscent, d: m.fontBoundingBoxDescent } : null;
  }

  function pushShape(el, cs) {
    const r = rel(el.getBoundingClientRect());
    if (r.w < 1 || r.h < 1) return;
    const bg = rgba(cs.backgroundColor);
    const op = opacityOf(el);
    const sides = ['Top', 'Right', 'Bottom', 'Left'].map(s => ({
      s, w: parseFloat(cs['border' + s + 'Width']) || 0, c: rgba(cs['border' + s + 'Color']), st: cs['border' + s + 'Style'],
    })).filter(b => b.w > 0 && b.st !== 'none' && b.c && b.c.a > 0);
    const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(k => parseFloat(cs['border' + k + 'Radius']) || 0);
    const uniformR = radii.every(v => v === radii[0]);
    const allSides = sides.length === 4 && sides.every(b => b.w === sides[0].w && hex(b.c) === hex(sides[0].c));
    const fill = bg && bg.a > 0 ? { color: hex(bg), alpha: bg.a * op } : null;
    if (!fill && !sides.length) return;
    if (!uniformR && (fill || allSides)) {               // mixed corners: picture of the box itself
      items.push({ type: 'img', ...mark(el, 'self'), z: zPath(el), r });
      return;
    }
    if (fill || allSides) items.push({ type: 'shape', z: zPath(el), r, fill, radius: Math.min(radii[0], r.w / 2, r.h / 2),
      line: allSides ? { color: hex(sides[0].c), alpha: sides[0].c.a * op, w: sides[0].w, dash: sides[0].st } : null });
    if (!allSides) for (const b of sides) {
      const L = { color: hex(b.c), alpha: b.c.a * op, w: b.w, dash: b.st };
      const t = b.s === 'Top' ? { x: r.x, y: r.y + b.w / 2, w: r.w, h: 0 } : b.s === 'Bottom' ? { x: r.x, y: r.y + r.h - b.w / 2, w: r.w, h: 0 }
        : b.s === 'Left' ? { x: r.x + b.w / 2, y: r.y, w: 0, h: r.h } : { x: r.x + r.w - b.w / 2, y: r.y, w: 0, h: r.h };
      items.push({ type: 'line', z: zPath(el), r: t, line: L });
    }
  }

  function runStyle(el, text) {
    const cs = getComputedStyle(el);
    const c = rgba(cs.color) || { r: 0, g: 0, b: 0, a: 1 };
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) || 0;
    let t = text;
    if (cs.textTransform === 'uppercase') t = t.toUpperCase();
    else if (cs.textTransform === 'lowercase') t = t.toLowerCase();
    return {
      text: t, font: fam, size: parseFloat(cs.fontSize), weight: parseInt(cs.fontWeight, 10) || 400,
      italic: cs.fontStyle === 'italic', color: hex(c), alpha: c.a * opacityOf(el), ls,
      sup: cs.verticalAlign === 'super', underline: cs.textDecorationLine.includes('underline'),
    };
  }

  // Switch a block to how Canva/PowerPoint draw it: default optical-size cut, and no negative letter-spacing
  // (negative tracking is not written to the PPTX; it is folded into the font size instead).
  function neutral(container, on) {
    const els = [container, ...container.querySelectorAll('*')];
    for (const e of els) {
      if (on) {
        const cs = getComputedStyle(e); const ls = parseFloat(cs.letterSpacing) || 0;
        // Canva / PowerPoint use the static default cut of Bricolage (optical size 12), which is ~11% wider than
        // the display cut the browser picks at large sizes.
        if (/Bricolage/i.test(cs.fontFamily)) e.style.setProperty('font-variation-settings', "'opsz' 12", 'important');
        e.style.setProperty('font-optical-sizing', 'none', 'important');
        if (ls < 0) e.style.setProperty('letter-spacing', '0px', 'important');
      } else { e.style.removeProperty('font-optical-sizing'); e.style.removeProperty('letter-spacing'); e.style.removeProperty('font-variation-settings'); }
    }
  }

  // Collect a run of inline content (text nodes + inline elements) into one text box.
  function flush(group, container) {
    const runs = []; const nodes = [];
    const pre = /pre/.test(getComputedStyle(container).whiteSpace);
    const before = pseudoText(container, '::before');
    if (before && group.first) runs.push(runStyle(container, before));
    const ccs0 = getComputedStyle(container);
    const hardBreaks = parseFloat(ccs0.fontSize) >= 28;   // display text: freeze the browser's line breaks
    let lastTop = null;
    const walkInline = (node, parentEl) => {
      if (node.nodeType === 3) {
        nodes.push(node);
        if (!hardBreaks) {
          const t = pre ? node.textContent : node.textContent.replace(/\s+/g, ' ');
          if (t) runs.push(runStyle(parentEl, t));
          return;
        }
        // split into words and insert a break wherever the browser started a new line
        const src = node.textContent; const re = /\S+|\s+/g; let m; let buf = '';
        const plh = parseFloat(getComputedStyle(parentEl).fontSize) * 0.5;
        while ((m = re.exec(src))) {
          if (/^\s+$/.test(m[0])) { buf += pre ? m[0] : ' '; continue; }
          const rg = document.createRange(); rg.setStart(node, m.index); rg.setEnd(node, m.index + m[0].length);
          const q = rg.getClientRects()[0];
          if (q && lastTop !== null && q.top > lastTop + plh) {
            buf = buf.replace(/ +$/, '');
            if (buf) runs.push(runStyle(parentEl, buf));
            runs.push({ br: true }); buf = '';
          }
          if (q) lastTop = q.top;
          buf += m[0];
        }
        if (buf) runs.push(runStyle(parentEl, buf));
      } else if (node.nodeType === 1) {
        if (node.tagName === 'BR') lastTop = null;
        const cs = getComputedStyle(node);
        if (!visible(node, cs)) return;
        if (node.tagName === 'BR') { runs.push({ br: true }); return; }
        const b = pseudoText(node, '::before'); if (b) runs.push(runStyle(node, b));
        node.childNodes.forEach(ch => walkInline(ch, node));
        const a = pseudoText(node, '::after'); if (a) runs.push(runStyle(node, a));
      }
    };
    group.nodes.forEach(n => walkInline(n, container));
    const after = pseudoText(container, '::after');
    if (after && group.last) runs.push(runStyle(container, after));
    // trim whitespace at the start, end and around breaks
    const clean = [];
    for (const r of runs) {
      if (r.br) { if (clean.length && !clean[clean.length - 1].br) clean[clean.length - 1].text = clean[clean.length - 1].text.replace(/ +$/, ''); clean.push(r); continue; }
      const prev = clean[clean.length - 1];
      if (!prev || prev.br || / $/.test(prev.text)) r.text = r.text.replace(/^ +/, '');
      if (r.text) clean.push(r);
    }
    while (clean.length && clean[clean.length - 1].br) clean.pop();
    if (clean.length) clean[clean.length - 1].text = clean[clean.length - 1].text.replace(/ +$/, '');
    if (!clean.some(r => !r.br && r.text.trim())) return;
    // geometry from the rendered text
    const rects = [];
    for (const n of nodes) { const rg = document.createRange(); rg.selectNodeContents(n); for (const q of rg.getClientRects()) if (q.width && q.height) rects.push(q); }
    if (!rects.length) return;
    const L = Math.min(...rects.map(q => q.left)), T = Math.min(...rects.map(q => q.top));
    const R = Math.max(...rects.map(q => q.right)), B = Math.max(...rects.map(q => q.bottom));
    const tops = [...new Set(rects.map(q => Math.round(q.top / 4)))];
    // Browsers pick Bricolage's optical size from the font size (narrow at display sizes); PowerPoint and Canva use
    // the default cut, which is wider. Measure the default cut and shrink the type so line widths stay the same.
    let fit = 1;
    if (hardBreaks) {
      const lineW = () => { const by = new Map(); for (const n of nodes) { const rg = document.createRange(); rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) { const k = Math.round(q.top / 8); const o = by.get(k) || { l: 1e9, r: -1e9 }; o.l = Math.min(o.l, q.left); o.r = Math.max(o.r, q.right); by.set(k, o); } }
        return Math.max(...[...by.values()].map(o => o.r - o.l)); };
      const w0 = lineW();
      neutral(container, true);
      container.style.setProperty('white-space', 'nowrap', 'important');
      const w1 = lineW();
      container.style.removeProperty('white-space');
      neutral(container, false);
      if (w1 > w0 * 1.01) fit = Math.max(0.7, w0 / w1);
    }
    const ccs = getComputedStyle(container);
    const fs0 = parseFloat(ccs.fontSize);
    const lh = ccs.lineHeight === 'normal' ? fs0 * 1.2 : parseFloat(ccs.lineHeight);
    const lines = clean.filter(r => r.br).length + 1;

    // Canva can't keep two font families in one text box (the italic Newsreader word takes over the whole line or
    // falls back). When a block mixes families, split it into one text box per font per line, each placed exactly
    // where the browser drew it.
    const famOf = el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const families = new Set(nodes.filter(n => n.textContent.trim()).map(n => famOf(n.parentElement)));
    if (families.size > 1 && !opts.mixedFonts) {
      const toks = [];
      for (const n of nodes) {
        const re = /\S+/g; let m; const src = n.textContent;
        while ((m = re.exec(src))) {
          const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
          const q = rg.getClientRects()[0]; if (!q || !q.width) continue;
          toks.push({ n, rg, q, text: m[0], el: n.parentElement, fam: famOf(n.parentElement),
            spaceBefore: m.index > 0 ? /\s/.test(src[m.index - 1]) : null });
        }
      }
      if (toks.length) {
        // optical-size compensation per token (narrow display cut in the browser vs default cut in Canva)
        toks.forEach(t => { t.w0 = t.q.width; });
        neutral(container, true);
        toks.forEach(t => { const q1 = t.rg.getClientRects()[0]; t.w1 = q1 ? q1.width : t.w0; });
        neutral(container, false);
        // cluster tokens into visual lines by their vertical centre
        const lineC = [];
        toks.forEach((t, k) => {
          const c = (t.q.top + t.q.bottom) / 2;
          let li = lineC.findIndex(v => Math.abs(v - c) < lh * 0.45);
          if (li < 0) { lineC.push(c); li = lineC.length - 1; }
          t.line = li;
          if (t.spaceBefore === null) { const p = toks[k - 1]; t.spaceBefore = p ? (p.n !== t.n && /\s$/.test(p.n.textContent)) || (p.n === t.n) : false; }
        });
        const lineBox = new Map();
        toks.forEach(t => { const b = lineBox.get(t.line) || { t: 1e9, b: -1e9 }; b.t = Math.min(b.t, t.q.top); b.b = Math.max(b.b, t.q.bottom); lineBox.set(t.line, b); });
        // consecutive tokens on the same line with the same family form one piece
        const pieces = [];
        toks.forEach(t => {
          const p = pieces[pieces.length - 1];
          if (p && p.line === t.line && p.fam === t.fam) p.toks.push(t); else pieces.push({ line: t.line, fam: t.fam, toks: [t] });
        });
        // lines that hold a single piece of the same family, starting at the same x, merge back into one box
        const perLine = new Map(); pieces.forEach(p => perLine.set(p.line, (perLine.get(p.line) || 0) + 1));
        const merged = [];
        for (const p of pieces) {
          const prev = merged[merged.length - 1];
          const left = Math.min(...p.toks.map(t => t.q.left));
          if (prev && perLine.get(p.line) === 1 && prev.single && prev.fam === p.fam && Math.abs(prev.left - left) < 3 && p.line === prev.lastLine + 1) {
            p.toks[0].breakBefore = true; prev.toks.push(...p.toks); prev.lastLine = p.line; continue;
          }
          merged.push({ ...p, left, lastLine: p.line, single: perLine.get(p.line) === 1 });
        }
        pieces.length = 0; pieces.push(...merged);
        const famFit = new Map();                 // one size factor per font family per block, so a line stays even
        for (const f of new Set(toks.map(t => t.fam))) {
          const ft = toks.filter(t => t.fam === f); const w0 = ft.reduce((s, t) => s + t.w0, 0), w1 = ft.reduce((s, t) => s + t.w1, 0);
          famFit.set(f, w1 > w0 * 1.01 ? Math.max(0.7, w0 / w1) : 1);
        }
        pieces.forEach((p, k) => {               // free space to the right, so boxes on one line never overlap
          const right = Math.max(...p.toks.map(t => t.q.right));
          const nx = pieces.slice(k + 1).find(o => o.line === p.lastLine);
          p.room = nx ? Math.max(0, Math.min(...nx.toks.map(t => t.q.left)) - right) : 40;
        });
        for (const p of pieces) {
          const runsP = [];
          p.toks.forEach((t, k) => {
            if (t.breakBefore) { runsP.push({ br: true }); }
            const txt = (k > 0 && t.spaceBefore && !t.breakBefore ? ' ' : '') + t.text;
            const last = runsP[runsP.length - 1];
            if (last && !last.br && last._el === t.el) last.text += txt; else { const r = runStyle(t.el, txt); r._el = t.el; runsP.push(r); }
          });
          runsP.forEach(r => delete r._el);
          const l = Math.min(...p.toks.map(t => t.q.left)), tp = Math.min(...p.toks.map(t => t.q.top));
          const rr = Math.max(...p.toks.map(t => t.q.right)), bt = Math.max(...p.toks.map(t => t.q.bottom));
          const pfit = famFit.get(p.fam);
          if (p.lastLine > p.line) {           // merged single-font lines: top-aligned block with the block's line height
            items.push({ type: 'text', z: zPath(container), r: { x: l - S.left, y: tp - S.top, w: rr - l, h: bt - tp },
              runs: runsP, align: 'left', lh, fit: pfit, single: true, piece: true });
          } else {                              // pieces sharing a line: one box per font, all on the line's baseline
            // Each box is exactly its font's line box (ascent + descent, at the size written to the PPTX), placed so
            // the baseline sits where the browser drew it. Centring every box on the line's centre is NOT enough:
            // Bricolage (ascent .93 / descent .27) and Newsreader (.74 / .26) have their centres at different heights
            // above the baseline, so the italic word floated ~0.09em high in Canva.
            const vm = vmet(p.toks[0].el);
            if (vm) {
              const base = p.toks.reduce((s, t) => s + t.q.top, 0) / p.toks.length + vm.a;   // browser baseline
              const a = vm.a * pfit, d = vm.d * pfit;
              items.push({ type: 'text', z: zPath(container), r: { x: l - S.left, y: base - a - S.top, w: rr - l, h: a + d },
                runs: runsP, align: 'left', lh: a + d, fit: pfit, single: true, piece: true, mid: true, room: p.room, base: base - S.top });
            } else {                            // metrics unavailable: centre on the piece's own line box
              const ph = bt - tp, cy = (tp + bt) / 2;
              items.push({ type: 'text', z: zPath(container), r: { x: l - S.left, y: cy - ph / 2 - S.top, w: rr - l, h: ph },
                runs: runsP, align: 'left', lh: ph, fit: pfit, single: true, piece: true, mid: true, room: p.room });
            }
          }
        }
        return;
      }
    }

    items.push({
      type: 'text', z: zPath(container), r: { x: L - S.left, y: T - S.top, w: R - L, h: B - T },
      runs: clean, align: ccs.textAlign, lh, fit, single: hardBreaks || tops.length <= lines, whiteSpace: ccs.whiteSpace,
    });
  }

  function walk(el) {
    const cs = getComputedStyle(el);
    if (!visible(el, cs)) return;
    if (el.classList.contains('hud') || el.classList.contains('lbl')) return;
    if (isGraphic(el, cs)) {
      const r = rel(el.getBoundingClientRect());
      if (r.w > 0 && r.h > 0 && r.x < S.width && r.y < S.height && r.x + r.w > 0 && r.y + r.h > 0) items.push({ type: 'img', ...mark(el, 'all'), z: zPath(el), r });
      return;
    }
    if (el !== slide) {
      const bgImg = cs.backgroundImage && cs.backgroundImage !== 'none';
      if (bgImg || hasDecorPseudo(el)) items.push({ type: 'img', ...mark(el, 'self'), z: zPath(el), r: rel(el.getBoundingClientRect()) });
      else pushShape(el, cs);
    }
    // children: group inline content, recurse into blocks
    let group = { nodes: [], first: true, last: false };
    const kids = [...el.childNodes];
    kids.forEach((ch, k) => {
      const inline = ch.nodeType === 3 || (ch.nodeType === 1 && INLINE.has(getComputedStyle(ch).display) && !isGraphic(ch, getComputedStyle(ch)));
      if (inline) group.nodes.push(ch);
      else if (ch.nodeType === 1) {
        if (group.nodes.length) flush(group, el);
        group = { nodes: [], first: false, last: false };
        walk(ch);
      }
      if (k === kids.length - 1 && group.nodes.length) { group.last = true; flush(group, el); }
    });
  }

  const bg = rgba(getComputedStyle(slide).backgroundColor);
  walk(slide);
  // stable paint order: z-index path, then DOM order
  items.forEach((it, k) => it.k = k);
  items.sort((a, b) => {
    for (let i = 0; i < Math.max(a.z.length, b.z.length); i++) { const d = (a.z[i] || 0) - (b.z[i] || 0); if (d) return d; }
    return a.k - b.k;
  });
  return { w: S.width, h: S.height, bg: bg && bg.a > 0 ? hex(bg) : 'FFFFFF', items };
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

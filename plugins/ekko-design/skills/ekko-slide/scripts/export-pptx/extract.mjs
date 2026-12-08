/**
 * Page-side extraction shared by export-pptx.mjs and export-claude-slides.mjs. extract() runs inside the browser
 * (page.evaluate), so it must stay self-contained: no imports, no outside variables.
 *
 * opts.mixedFonts    keep Bricolage and Newsreader in one text box (PowerPoint/Keynote; never for Canva)
 * opts.noFit         don't scale type to Canva's metrics (Claude Slides renders with the same fonts as the browser)
 * opts.freezeBreaks  freeze the browser's line breaks in every block, not only display text, and also after hyphens
 * opts.splitSize     start a new text box where the size or style changes inside a block
 */
export function extract(slideIndex, opts = {}) {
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

  // An SVG that draws past its own box (overflow: visible, e.g. a K-Wave whose stroke curls above its top) is
  // captured to the bounds of what it actually draws, so the picture is not cut along the box edge.
  function inkRect(el, cs) {
    const b = el.getBoundingClientRect();
    if (el.tagName.toUpperCase() !== 'SVG' || cs.overflow === 'hidden' || cs.overflow === 'clip') return b;
    const ctm = el.getScreenCTM(), k = ctm ? Math.hypot(ctm.a, ctm.b) : 1;
    let L = b.left, T = b.top, Rr = b.right, B = b.bottom;
    for (const s of el.querySelectorAll('path, line, polyline, polygon, circle, ellipse, rect, use, text, image')) {
      const q = s.getBoundingClientRect(); if (!q.width && !q.height) continue;
      const pad = (parseFloat(getComputedStyle(s).strokeWidth) || 0) * k * 0.75;   // half the stroke, plus room for caps and joins
      L = Math.min(L, q.left - pad); T = Math.min(T, q.top - pad); Rr = Math.max(Rr, q.right + pad); B = Math.max(B, q.bottom + pad);
    }
    return { left: L, top: T, width: Rr - L, height: B - T };
  }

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
    const hardBreaks = opts.freezeBreaks || parseFloat(ccs0.fontSize) >= 28;   // display text: freeze the browser's line breaks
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
        const src = node.textContent; // with freezeBreaks a line may also break after a hyphen
        const re = opts.freezeBreaks ? /[^\s\-–]+[\-–]?|[\-–]|\s+/g : /\S+|\s+/g; let m; let buf = '';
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
    if (hardBreaks && !opts.noFit) {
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
    // with splitSize, a change of size or style inside a block also starts a new box (Claude Slides keeps only colour,
    // bold, italic and underline inside a line)
    const famOf = el => { const c = getComputedStyle(el); const f = c.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      return opts.splitSize ? `${f}|${c.fontSize}|${c.fontStyle}` : f; };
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
          famFit.set(f, !opts.noFit && w1 > w0 * 1.01 ? Math.max(0.7, w0 / w1) : 1);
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
            items.push({ type: 'text', c0: Math.max(...p.toks.filter(t => Math.abs(t.q.top - tp) < 2).map(t => t.q.height)), z: zPath(container), r: { x: l - S.left, y: tp - S.top, w: rr - l, h: bt - tp },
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
      type: 'text', c0: rects.filter(q => Math.abs(q.top - T) < 2).reduce((m, q) => Math.max(m, q.height), 0),   // first line's content height
      z: zPath(container), r: { x: L - S.left, y: T - S.top, w: R - L, h: B - T },
      runs: clean, align: ccs.textAlign, lh, fit, single: hardBreaks || tops.length <= lines, whiteSpace: ccs.whiteSpace,
    });
  }

  function walk(el) {
    const cs = getComputedStyle(el);
    if (!visible(el, cs)) return;
    if (el.classList.contains('hud') || el.classList.contains('lbl')) return;
    if (isGraphic(el, cs)) {
      const r = rel(inkRect(el, cs));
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


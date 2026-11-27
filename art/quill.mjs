// quill.mjs: the smallest SVG writer this page needs. Every shape is a string;
// a group is strings joined. Text widths are estimated from a per-character table
// so that wrapping and fitting can be done without a browser.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const attrText = (a) =>
  Object.entries(a)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => ` ${k}="${esc(typeof v === 'number' ? Math.round(v * 100) / 100 : v)}"`)
    .join('');

export const node = (tag, a = {}, inner = null) =>
  inner === null ? `<${tag}${attrText(a)}/>` : `<${tag}${attrText(a)}>${inner}</${tag}>`;

export const group = (a, ...kids) => node('g', a, kids.flat(Infinity).join(''));
export const box = (x, y, w, h, a = {}) => node('rect', { x, y, width: w, height: h, ...a });
export const dot = (cx, cy, r, a = {}) => node('circle', { cx, cy, r, ...a });
export const oval = (cx, cy, rx, ry, a = {}) => node('ellipse', { cx, cy, rx, ry, ...a });
export const seg = (x1, y1, x2, y2, a = {}) => node('line', { x1, y1, x2, y2, ...a });
export const trail = (d, a = {}) => node('path', { d, ...a });
export const shape = (pts, a = {}) =>
  node('polygon', { points: pts.map((p) => p.map((n) => Math.round(n * 10) / 10).join(',')).join(' '), ...a });

// ---- text measuring -------------------------------------------------------
const THIN = new Set("iljI.,:;'|!".split(''));
const SLIM = new Set('ftr-()[]/ "'.split(''));
const WIDE = new Set('mwMW@%'.split(''));

export function widthOf(str, size, bold = false) {
  let em = 0;
  for (const ch of String(str)) {
    if (THIN.has(ch)) em += 0.27;
    else if (SLIM.has(ch)) em += 0.34;
    else if (WIDE.has(ch)) em += 0.86;
    else if (ch >= 'A' && ch <= 'Z') em += 0.67;
    else if (ch >= '0' && ch <= '9') em += 0.556;
    else if (ch === '·' || ch === '—' || ch === '–') em += 0.6;
    else em += 0.53;
  }
  return em * size * (bold ? 1.05 : 1);
}

export function breakLines(str, size, maxWidth, bold = false, maxLines = 99) {
  const words = String(str).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const trial = cur ? cur + ' ' + w : w;
    if (cur && widthOf(trial, size, bold) > maxWidth) {
      lines.push(cur);
      cur = w;
    } else cur = trial;
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last.length > 3 && widthOf(last + '…', size, bold) > maxWidth) last = last.slice(0, -1);
    kept[maxLines - 1] = last.replace(/[ ,;:]+$/, '') + '…';
    return kept;
  }
  return lines;
}

const FACE = "Arial, 'Helvetica Neue', Helvetica, sans-serif";

// One line of text. `max` clamps the drawn width so an estimate that runs short
// can never spill out of its box.
export function word(x, y, str, o = {}) {
  const size = o.size ?? 12;
  const bold = (o.weight ?? 400) >= 600;
  const a = {
    x,
    y,
    'font-family': o.face ?? FACE,
    'font-size': size,
    'font-weight': o.weight ?? 400,
    fill: o.fill ?? '#111',
    'text-anchor': o.anchor,
    'letter-spacing': o.track,
    'font-style': o.italic ? 'italic' : undefined,
    opacity: o.opacity,
  };
  if (o.exact) {
    a.textLength = o.exact;
    a.lengthAdjust = 'spacingAndGlyphs';
  } else if (o.max && widthOf(str, size, bold) + (o.track ?? 0) * String(str).length > o.max * 0.94) {
    a.textLength = o.max;
    a.lengthAdjust = 'spacingAndGlyphs';
  }
  return node('text', a, esc(str));
}

// A paragraph: wrapped, clamped, returns the markup and the height it used.
export function para(x, y, str, o = {}) {
  const size = o.size ?? 12;
  const lead = o.lead ?? Math.round(size * 1.18);
  const bold = (o.weight ?? 400) >= 600;
  const lines = breakLines(str, size, o.width, bold, o.lines ?? 99);
  const out = lines.map((ln, i) => word(x, y + i * lead, ln, { ...o, max: o.width }));
  return { svg: out.join(''), height: lines.length * lead, count: lines.length };
}

// A rounded label with text centred in it; returns markup and width.
export function chip(x, y, str, o = {}) {
  const size = o.size ?? 9;
  const pad = o.pad ?? 4;
  const w = Math.ceil(widthOf(str, size, true) + pad * 2 + (o.track ?? 0.3) * str.length);
  const h = o.h ?? size + 5;
  return {
    w,
    svg:
      box(x, y, w, h, { rx: o.rx ?? 2.5, fill: o.bg ?? '#333', stroke: o.stroke, 'stroke-width': o.stroke ? 1 : undefined }) +
      word(x + w / 2, y + h - (h - size) / 2 - size * 0.14, str, {
        size,
        weight: 700,
        fill: o.fg ?? '#fff',
        anchor: 'middle',
        track: o.track ?? 0.3,
      }),
  };
}

export const page = (w, h, defs, body) =>
  `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#f3efe4;overflow:hidden}svg{display:block}</style></head><body>` +
  node('svg', { xmlns: 'http://www.w3.org/2000/svg', width: w, height: h, viewBox: `0 0 ${w} ${h}` }, node('defs', {}, defs) + body) +
  `</body></html>`;

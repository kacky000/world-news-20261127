// frontpage.mjs: lays the day's dispatches out as one 1024 x 1024 SVG page and
// writes it to art/front-page.html (a generated file, kept out of git).
//   node art/frontpage.mjs
import { writeFileSync } from 'node:fs';
import { group, box, dot, seg, shape, word, para, chip, page, widthOf, node } from './quill.mjs';
import { emblem } from './emblems.mjs';
import { chart } from './landmass.mjs';
import { DAY, leads, cards, briefs, leftOut, sourcesLine } from './dispatches.mjs';

const W = 1024;
const INK = '#141c2e';
const PAPER = '#f3efe4';
const SHEET = '#fffdf6';
const GOLD = '#f2c230';
const MUTED = '#5a6172';

const REGION = {
  ASIA: { tint: '#c23a2b', name: 'ASIA' },
  OCEANIA: { tint: '#0d8a8a', name: 'OCEANIA' },
  EUROPE: { tint: '#2458ad', name: 'EUROPE' },
  NAMERICA: { tint: '#6c3fa3', name: 'N. AMERICA' },
  LATAM: { tint: '#2c8a3f', name: 'LATIN AMERICA' },
  AFRICA: { tint: '#cf7400', name: 'AFRICA' },
  MIDEAST: { tint: '#8c5a2a', name: 'MIDDLE EAST' },
};

const SURE = {
  CONFIRMED: { bg: '#1c7a33', short: 'CONF', means: 'happened; several outlets agree' },
  OFFICIAL: { bg: '#1f5fae', short: 'OFFL', means: "a named body's own data or statement" },
  REPORTED: { bg: '#b0720f', short: 'REPT', means: 'one outlet so far' },
  CLAIM: { bg: '#c0392b', short: 'CLAIM', means: 'one side says so; not verified' },
  FORECAST: { bg: '#59616f', short: 'FCST', means: 'scheduled for this day; not yet happened at filing' },
};

// ---- number every story in page order ---------------------------------------
const all = [...leads, ...cards, ...briefs];
all.forEach((s, i) => {
  s.n = i + 1;
  if (!REGION[s.reg]) throw new Error(`story ${s.n} has unknown region ${s.reg}`);
  if (!SURE[s.sure]) throw new Error(`story ${s.n} has unknown certainty ${s.sure}`);
});
const fields = new Set(all.map((s) => s.field));
const perRegion = Object.fromEntries(Object.keys(REGION).map((k) => [k, all.filter((s) => s.reg === k).length]));
const perSure = Object.fromEntries(Object.keys(SURE).map((k) => [k, all.filter((s) => s.sure === k).length]));
const tint = (s) => REGION[s.reg].tint;

const badge = (x, y, n, r, fill) =>
  dot(x, y, r, { fill, stroke: '#fff', 'stroke-width': 1 }) +
  word(x, y + r * 0.38, String(n), { size: r * 1.1, weight: 700, fill: '#fff', anchor: 'middle' });

// ---- masthead ---------------------------------------------------------------
function masthead() {
  const tag = `${all.length} STORIES · 7 REGIONS · ${fields.size} FIELDS · EVERY ONE FROM THIS ${DAY.weekday}`;
  return group(
    {},
    box(0, 0, W, 126, { fill: INK }),
    word(14, 17, DAY.weekday, { size: 15, weight: 700, fill: GOLD, track: 3 }),
    word(W / 2, 17, "ONE DAY OF THE WORLD'S NEWS, DATED AND SOURCED", { size: 11.5, weight: 700, fill: '#cfd6e6', anchor: 'middle', track: 1.6 }),
    word(W - 14, 17, `${DAY.edition} · FILED ${DAY.filed} UTC`, { size: 11.5, weight: 700, fill: GOLD, anchor: 'end', track: 0.8 }),
    word(12, 118, DAY.title, { size: 122, weight: 400, fill: '#ffffff', face: "Impact, 'Arial Black', 'Arial Narrow', sans-serif", exact: W - 24 }),
    box(0, 126, W, 24, { fill: GOLD }),
    word(W / 2, 143.5, tag, { size: 15.5, weight: 700, fill: INK, anchor: 'middle', track: 1.1, max: W - 30 })
  );
}

// ---- the day in UTC ---------------------------------------------------------
function clock(top) {
  const x0 = 136;
  const x1 = W - 16;
  const axis = top + 31;
  const at = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return x0 + ((h + m / 60) / 24) * (x1 - x0);
  };
  const out = [box(0, top, W, 62, { fill: '#e9e3d2' })];
  out.push(box(8, top + 6, 116, 50, { fill: INK, rx: 3 }));
  out.push(word(66, top + 24, 'THE DAY', { size: 13, weight: 700, fill: GOLD, anchor: 'middle', track: 1.5 }));
  out.push(word(66, top + 39, 'IN UTC', { size: 13, weight: 700, fill: '#fff', anchor: 'middle', track: 1.5 }));
  out.push(word(66, top + 50, '00:00 to 24:00', { size: 7.5, fill: '#cfd6e6', anchor: 'middle' }));
  const filedX = at(DAY.filed);
  out.push(box(x0, axis - 3, filedX - x0, 6, { fill: '#1c7a33' }));
  out.push(box(filedX, axis - 3, x1 - filedX, 6, { fill: '#aab0bd' }));
  for (let h = 0; h <= 24; h += 3) {
    const x = x0 + (h / 24) * (x1 - x0);
    out.push(box(x - 8, axis - 5.5, 16, 11, { fill: INK, rx: 2 }));
    out.push(word(x, axis + 3, String(h).padStart(2, '0'), { size: 8.5, weight: 700, fill: '#fff', anchor: 'middle' }));
  }
  const rows = [
    { y: top + 19, used: [], up: true },
    { y: top + 49, used: [], up: false },
    { y: top + 9, used: [], up: true },
    { y: top + 59, used: [], up: false },
  ];
  let placed = 0;
  for (const s of all.filter((t) => t.utc && t.tick)) {
    const text = `${s.utc} ${s.tick}`;
    const w = widthOf(text, 8.6, true) + 14;
    const cx = at(s.utc);
    const left = Math.min(x1 - w, Math.max(x0 - 6, cx - w / 2));
    const row = rows.find((r) => r.used.every(([a, b]) => left > b + 5 || left + w < a - 5));
    if (!row) continue;
    row.used.push([left, left + w]);
    placed++;
    out.push(seg(cx, axis, cx, row.up ? row.y + 2 : row.y - 8, { stroke: tint(s), 'stroke-width': 1 }));
    out.push(dot(cx, axis, 2.6, { fill: tint(s), stroke: '#fff', 'stroke-width': 0.8 }));
    out.push(dot(left + 4, row.y - 3, 3, { fill: tint(s) }));
    out.push(word(left + 10, row.y, text, { size: 8.6, weight: 700, fill: INK }));
  }
  out.push(shape([[filedX - 4, axis - 10], [filedX + 4, axis - 10], [filedX, axis - 3]], { fill: '#c0392b' }));
  return { svg: group({}, out), placed };
}

// ---- leads ------------------------------------------------------------------
function leadPanel(s, x, y, w, h) {
  const c = tint(s);
  const picH = 82;
  const out = [box(x, y, w, h, { fill: SHEET, stroke: INK, 'stroke-width': 1.2, rx: 4 })];
  out.push(node('clipPath', { id: `lp${s.n}` }, box(x + 1, y + 1, w - 2, picH, { rx: 3 })));
  const scene = [box(x, y, w, picH + 1, { fill: c, opacity: 0.16 })];
  scene.push(dot(x + w - 60, y + picH + 10, 74, { fill: c, opacity: 0.2 }));
  scene.push(dot(x + w - 60, y + picH + 10, 48, { fill: c, opacity: 0.25 }));
  for (let i = 0; i < 9; i++) scene.push(seg(x + 96 + i * 30, y + picH, x + 126 + i * 30, y, { stroke: '#fff', 'stroke-width': 5, opacity: 0.28 }));
  scene.push(box(x, y + picH - 9, w, 10, { fill: c, opacity: 0.45 }));
  out.push(group({ 'clip-path': `url(#lp${s.n})` }, scene));
  out.push(dot(x + 48, y + 42, 37, { fill: SHEET, stroke: INK, 'stroke-width': 1.5 }));
  out.push(emblem(s.em, x + 19, y + 13, 58, INK, c, '#fffdf6'));
  if (s.em2) {
    out.push(dot(x + w - 44, y + 44, 28, { fill: SHEET, stroke: INK, 'stroke-width': 1.2, opacity: 0.96 }));
    out.push(emblem(s.em2, x + w - 65, y + 23, 42, INK, c, '#fffdf6'));
  }
  out.push(badge(x + 104, y + 20, s.n, 11, c));
  out.push(word(x + 120, y + 24, `${REGION[s.reg].name} · ${s.field.toUpperCase()}`, { size: 10.5, weight: 700, fill: INK, track: 0.6, max: w - 190 }));
  out.push(word(x + 94, y + 47, s.where.toUpperCase(), { size: 14, weight: 700, fill: c, track: 0.4, max: w - 170 }));
  out.push(word(x + 94, y + 66, s.utc ? `${s.utc} UTC` : DAY.short, { size: 13, weight: 700, fill: INK }));
  const head = para(x + 9, y + picH + 19, s.h, { size: 17.5, weight: 700, width: w - 18, lines: 2, lead: 19, fill: INK });
  out.push(head.svg);
  const body = para(x + 9, y + picH + 14 + head.count * 19 + 13, s.d, { size: 11, width: w - 18, lines: head.count === 1 ? 4 : 3, lead: 13, fill: '#2a3142' });
  out.push(body.svg);
  const tg = chip(x + 9, y + h - 20, s.sure, { bg: SURE[s.sure].bg, size: 9.5 });
  out.push(tg.svg);
  out.push(word(x + 9 + tg.w + 6, y + h - 9.5, `source: ${s.src}`, { size: 9.5, fill: MUTED, weight: 700, max: w - tg.w - 30 }));
  return group({}, out);
}

// ---- cards ------------------------------------------------------------------
function cardPanel(s, x, y, w, h) {
  const c = tint(s);
  const out = [box(x, y, w, h, { fill: SHEET, stroke: '#8d93a1', 'stroke-width': 0.9, rx: 3 }), box(x, y, w, 4, { fill: c, rx: 1 })];
  out.push(box(x + 5, y + 9, 40, 40, { fill: c, opacity: 0.14, rx: 4 }));
  out.push(emblem(s.em, x + 7, y + 11, 36, INK, c, '#fffdf6'));
  out.push(badge(x + w - 11, y + 15, s.n, 8, c));
  out.push(word(x + 50, y + 17, `${REGION[s.reg].name} · ${s.field.toUpperCase()}`, { size: 7.2, weight: 700, fill: c, track: 0.3, max: w - 74 }));
  const head = para(x + 50, y + 29, s.h, { size: 11.3, weight: 700, width: w - 56, lines: 3, lead: 12.2, fill: INK });
  out.push(head.svg);
  const bodyTop = Math.max(y + 60, y + 29 + head.count * 12.2 + 1);
  const room = Math.floor((y + h - 17 - bodyTop) / 10.4) + 1;
  out.push(para(x + 6, bodyTop, s.d, { size: 8.9, width: w - 12, lines: Math.max(1, Math.min(3, room)), lead: 10.4, fill: '#2a3142' }).svg);
  const tg = chip(x + 6, y + h - 15, s.sure, { bg: SURE[s.sure].bg, size: 7.6, h: 11 });
  out.push(tg.svg);
  const when = s.utc ? `${s.utc} · ` : '';
  out.push(word(x + 6 + tg.w + 4, y + h - 6.4, `${when}${s.src}`, { size: 7.8, fill: MUTED, weight: 700, max: w - tg.w - 16 }));
  return group({}, out);
}

// ---- briefs -----------------------------------------------------------------
function briefRow(s, x, y, w) {
  const c = tint(s);
  const out = [box(x, y - 9.2, 15, 11.6, { fill: c, rx: 2 }), word(x + 7.5, y, String(s.n), { size: 8.6, weight: 700, fill: '#fff', anchor: 'middle' })];
  const tg = chip(0, 0, SURE[s.sure].short, { bg: SURE[s.sure].bg, size: 6.6, h: 9.6, pad: 2.5, track: 0.2 });
  const srcW = Math.min(62, widthOf(s.src, 7.4) + 2);
  const textW = w - 19 - tg.w - srcW - 8;
  const headW = Math.min(widthOf(s.h, 9.8, true), textW);
  out.push(word(x + 19, y, s.h, { size: 9.8, weight: 700, fill: INK, max: textW }));
  // the place name goes after the headline only when it clearly fits
  const rest = textW - headW * 1.06 - 9;
  if (s.where && widthOf(s.where, 8.4) * 1.08 < rest)
    out.push(word(x + 19 + headW * 1.06 + 9, y, s.where, { size: 8.4, fill: MUTED }));
  out.push(group({ transform: `translate(${x + w - srcW - tg.w - 4} ${y - 8.4})` }, tg.svg));
  out.push(word(x + w, y, s.src, { size: 7.4, fill: MUTED, anchor: 'end', max: srcW }));
  return group({}, out);
}

// ---- assemble ---------------------------------------------------------------
const body = [box(0, 0, W, W, { fill: PAPER })];
const defs = [];
body.push(masthead());
const strip = clock(150);
body.push(strip.svg);

const leadTop = 217;
const leadH = 194;
const leadW = (W - 16 - (leads.length - 1) * 6) / leads.length;
leads.forEach((s, i) => body.push(leadPanel(s, 8 + i * (leadW + 6), leadTop, leadW, leadH)));

const cardTop = leadTop + leadH + 6;
const perRow = Math.ceil(cards.length / 2);
const cardW = (W - 16 - (perRow - 1) * 5) / perRow;
const cardH = 110;
cards.forEach((s, i) => body.push(cardPanel(s, 8 + (i % perRow) * (cardW + 5), cardTop + Math.floor(i / perRow) * (cardH + 5), cardW, cardH)));

const lowTop = cardTop + 2 * cardH + 10;
// map
body.push(box(8, lowTop, 398, 13, { fill: INK, rx: 2 }));
body.push(word(13, lowTop + 9.8, `WHERE IT HAPPENED · ${all.length} NUMBERED PINS`, { size: 9, weight: 700, fill: '#fff', track: 0.8 }));
const pins = all.filter((s) => typeof s.lon === 'number').map((s) => ({ n: s.n, lon: s.lon, lat: s.lat, tint: tint(s) }));
body.push(chart({ x: 8, y: lowTop + 16, w: 398, h: 172 }, pins, { sea: '#cfe0ea', land: '#f6f1df', coast: '#7c8698', grid: '#b6c9d6', pinR: 6 }));
// region tally
const tallyTop = lowTop + 194;
const most = Math.max(...Object.values(perRegion));
Object.keys(REGION).forEach((k, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 8 + col * 201;
  const y = tallyTop + row * 13.5;
  body.push(dot(x + 5, y + 5, 4.4, { fill: REGION[k].tint }));
  body.push(word(x + 13, y + 8.4, REGION[k].name, { size: 8.6, weight: 700, fill: INK }));
  body.push(box(x + 92, y + 1.5, 86, 7.4, { fill: '#ddd6c2', rx: 2 }));
  body.push(box(x + 92, y + 1.5, (86 * perRegion[k]) / most, 7.4, { fill: REGION[k].tint, rx: 2 }));
  body.push(word(x + 196, y + 8.4, String(perRegion[k]), { size: 8.8, weight: 700, fill: INK, anchor: 'end' }));
});
body.push(word(8 + 201 + 13, tallyTop + 3 * 13.5 + 8.4, `${fields.size} fields · ${all.filter((s) => s.utc).length} timed in UTC`, { size: 8.4, weight: 700, fill: MUTED }));

// briefs
const briefX = 414;
const briefW = W - 8 - briefX;
body.push(box(briefX, lowTop, briefW, 13, { fill: INK, rx: 2 }));
body.push(word(briefX + 5, lowTop + 9.8, `IN BRIEF · ${briefs.length} MORE FROM ${DAY.short.toUpperCase()} · NUMBER = MAP PIN · TAG = HOW SURE · THEN THE SOURCE`, { size: 9, weight: 700, fill: '#fff', track: 0.5, max: briefW - 10 }));
const half = Math.ceil(briefs.length / 2);
const colW = (briefW - 10) / 2;
const lowBottom = 908;
const rowH = Math.min(14.2, (lowBottom - lowTop - 18) / half);
briefs.forEach((s, i) => {
  const col = i < half ? 0 : 1;
  const row = col ? i - half : i;
  const y = lowTop + 26 + row * rowH;
  if (row % 2 === 0) body.push(box(briefX + col * (colW + 10) - 2, y - 10.2, colW + 4, rowH, { fill: '#e9e3d2', opacity: 0.6 }));
  body.push(briefRow(s, briefX + col * (colW + 10), y, colW));
});

// how sure + date check
const footTop = 912;
body.push(box(0, footTop - 2, W, W - footTop + 2, { fill: '#e4decb' }));
body.push(box(8, footTop + 2, 268, 13, { fill: INK, rx: 2 }));
body.push(word(13, footTop + 11.8, 'HOW SURE · THE TAG ON EVERY STORY', { size: 9, weight: 700, fill: GOLD, track: 0.7 }));
Object.keys(SURE).forEach((k, i) => {
  const y = footTop + 19 + i * 13.2;
  const tg = chip(8, y, k, { bg: SURE[k].bg, size: 7.6, h: 11 });
  body.push(tg.svg);
  body.push(word(70, y + 8.6, `${perSure[k]}`, { size: 8.6, weight: 700, fill: INK, anchor: 'middle' }));
  body.push(word(80, y + 8.6, SURE[k].means, { size: 8, fill: '#2a3142', max: 196 }));
});
const dcX = 284;
const dcW = W - 8 - dcX;
body.push(box(dcX, footTop + 2, dcW, 13, { fill: '#c0392b', rx: 2 }));
body.push(word(dcX + 5, footTop + 11.8, `DATE CHECK · LEFT OUT ON PURPOSE: NOT ${DAY.short.toUpperCase()} (REAL DATE SHOWN)`, { size: 9, weight: 700, fill: '#fff', track: 0.6, max: dcW - 10 }));
const dcHalf = Math.ceil(leftOut.length / 2);
const dcColW = (dcW - 10) / 2;
leftOut.forEach((r, i) => {
  const col = i < dcHalf ? 0 : 1;
  const row = col ? i - dcHalf : i;
  const x = dcX + col * (dcColW + 10);
  const y = footTop + 27.5 + row * 13.2;
  const later = r.later;
  body.push(box(x, y - 8.6, 40, 11, { fill: later ? '#59616f' : INK, rx: 2 }));
  body.push(word(x + 20, y, r.date, { size: 7.8, weight: 700, fill: '#fff', anchor: 'middle' }));
  body.push(word(x + 45, y, r.what, { size: 8.4, fill: INK, max: dcColW - 47 }));
});
body.push(box(0, W - 14, W, 14, { fill: INK }));
body.push(word(W / 2, W - 4, sourcesLine, { size: 7.8, fill: '#e6e9f2', anchor: 'middle', max: W - 20 }));

writeFileSync(new URL('./front-page.html', import.meta.url), page(W, W, defs.join(''), body.join('')));
console.log(`stories ${all.length} (leads ${leads.length}, cards ${cards.length}, briefs ${briefs.length}) fields ${fields.size} timed ${all.filter((s) => s.utc).length} on strip ${strip.placed}`);
console.log('regions', JSON.stringify(perRegion));
console.log('sure', JSON.stringify(perSure));
console.log('layout', JSON.stringify({ cardTop, lowTop, rowH: Math.round(rowH * 10) / 10 }));

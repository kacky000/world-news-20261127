// emblems.mjs: small pictures, each drawn inside a 100 x 100 square from plain
// shapes. `k` is the dark ink, `c` the story's colour, `p` a pale fill.
import { group, box, dot, oval, seg, trail, shape } from './quill.mjs';

const S = (w = 5) => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

const ART = {
  ballot: (k, c, p) => [
    box(18, 52, 64, 34, { fill: c, rx: 4 }),
    box(30, 48, 40, 7, { fill: k, rx: 3 }),
    shape([[38, 14], [66, 20], [60, 50], [32, 44]], { fill: p, stroke: k, 'stroke-width': 3 }),
    trail('M42 30 l6 7 l11 -12', { ...S(4), stroke: c }),
  ],
  gavel: (k, c, p) => [
    box(14, 78, 46, 9, { fill: k, rx: 3 }),
    group({ transform: 'rotate(-38 52 42)' }, box(30, 28, 44, 24, { fill: c, rx: 4 }), box(48, 52, 9, 40, { fill: k, rx: 3 }), box(26, 26, 8, 28, { fill: k, rx: 2 }), box(70, 26, 8, 28, { fill: k, rx: 2 })),
  ],
  scales: (k, c, p) => [
    seg(50, 14, 50, 84, { ...S(5), stroke: k }),
    seg(20, 28, 80, 28, { ...S(5), stroke: k }),
    trail('M8 54 a14 12 0 0 0 28 0 z', { fill: c }),
    trail('M64 62 a14 12 0 0 0 28 0 z', { fill: c }),
    trail('M22 28 L8 54 M22 28 L36 54 M78 28 L64 62 M78 28 L92 62', { ...S(2.5), stroke: k }),
    box(32, 82, 36, 7, { fill: k, rx: 3 }),
  ],
  columns: (k, c, p) => [
    shape([[50, 12], [90, 34], [10, 34]], { fill: c }),
    ...[20, 38, 56, 74].map((x) => box(x, 40, 8, 36, { fill: k })),
    box(10, 78, 80, 9, { fill: k, rx: 2 }),
    dot(50, 26, 4, { fill: p }),
  ],
  podium: (k, c, p) => [
    dot(50, 24, 12, { fill: k }),
    trail('M30 60 q20 -28 40 0 z', { fill: k }),
    shape([[22, 56], [78, 56], [72, 90], [28, 90]], { fill: c }),
    box(40, 66, 20, 5, { fill: p, rx: 2 }),
    seg(66, 44, 76, 30, { ...S(3), stroke: k }),
    dot(77, 28, 4, { fill: k }),
  ],
  flags: (k, c, p) => [
    seg(30, 14, 30, 88, { ...S(4), stroke: k }),
    seg(70, 14, 70, 88, { ...S(4), stroke: k }),
    trail('M30 16 h30 l-7 11 l7 11 h-30 z', { fill: c }),
    trail('M70 30 h-30 l7 11 l-7 11 h30 z', { fill: k, opacity: 0.55 }),
  ],
  bars: (k, c, p) => [
    box(14, 60, 14, 26, { fill: k }),
    box(34, 46, 14, 40, { fill: k }),
    box(54, 34, 14, 52, { fill: c }),
    box(74, 18, 14, 68, { fill: c }),
    seg(8, 88, 94, 88, { ...S(4), stroke: k }),
  ],
  ticker: (k, c, p) => [
    box(8, 14, 84, 72, { fill: p, stroke: k, 'stroke-width': 4, rx: 5 }),
    trail('M16 66 L32 50 L44 60 L60 34 L72 44 L86 24', { ...S(5), stroke: c }),
    shape([[86, 24], [74, 24], [86, 36]], { fill: c }),
  ],
  coins: (k, c, p) => [
    oval(38, 74, 26, 9, { fill: c, stroke: k, 'stroke-width': 3 }),
    oval(38, 62, 26, 9, { fill: c, stroke: k, 'stroke-width': 3 }),
    oval(38, 50, 26, 9, { fill: c, stroke: k, 'stroke-width': 3 }),
    dot(70, 34, 20, { fill: p, stroke: k, 'stroke-width': 4 }),
    trail('M70 24 v20 M64 30 q6 -5 12 0 q-2 5 -6 5 q-6 1 -6 5 q6 5 12 0', { ...S(2.6), stroke: k }),
  ],
  percent: (k, c, p) => [
    dot(50, 50, 40, { fill: p, stroke: k, 'stroke-width': 5 }),
    dot(36, 36, 9, { fill: c }),
    dot(64, 64, 9, { fill: c }),
    seg(68, 30, 32, 70, { ...S(6), stroke: k }),
  ],
  cart: (k, c, p) => [
    trail('M8 20 h14 l10 42 h46 l8 -30 h-60', { ...S(5), stroke: k }),
    box(34, 36, 40, 22, { fill: c }),
    dot(38, 78, 7, { fill: k }),
    dot(72, 78, 7, { fill: k }),
  ],
  factory: (k, c, p) => [
    shape([[10, 88], [10, 50], [34, 62], [34, 50], [58, 62], [58, 30], [74, 30], [74, 88]], { fill: k }),
    box(78, 20, 12, 68, { fill: c }),
    trail('M84 14 q8 -8 0 -12', { ...S(3), stroke: k, opacity: 0.6 }),
    box(18, 70, 10, 10, { fill: p }),
    box(40, 70, 10, 10, { fill: p }),
  ],
  barrel: (k, c, p) => [
    box(26, 16, 48, 70, { fill: c, rx: 8 }),
    seg(26, 36, 74, 36, { ...S(4), stroke: k }),
    seg(26, 66, 74, 66, { ...S(4), stroke: k }),
    trail('M50 42 q10 12 0 20 q-10 -8 0 -20 z', { fill: k }),
  ],
  bolt: (k, c, p) => [
    dot(50, 50, 40, { fill: p, stroke: k, 'stroke-width': 4 }),
    shape([[56, 14], [30, 54], [48, 54], [42, 86], [70, 44], [52, 44]], { fill: c, stroke: k, 'stroke-width': 2 }),
  ],
  rocket: (k, c, p) => [
    trail('M50 8 q22 22 14 58 h-28 q-8 -36 14 -58 z', { fill: p, stroke: k, 'stroke-width': 4 }),
    dot(50, 36, 7, { fill: c }),
    shape([[36, 54], [22, 74], [36, 68]], { fill: c }),
    shape([[64, 54], [78, 74], [64, 68]], { fill: c }),
    trail('M42 70 q8 26 16 0 z', { fill: '#f08a24' }),
  ],
  orbit: (k, c, p) => [
    dot(50, 50, 18, { fill: c }),
    oval(50, 50, 42, 15, { ...S(4), stroke: k, transform: 'rotate(-24 50 50)' }),
    dot(86, 32, 6, { fill: k }),
    dot(18, 20, 2.5, { fill: k }),
    dot(80, 82, 2.5, { fill: k }),
  ],
  flask: (k, c, p) => [
    trail('M40 12 h20 M44 12 v26 L22 80 q-3 8 6 8 h44 q9 0 6 -8 L56 38 v-26', { ...S(5), stroke: k, fill: p }),
    trail('M32 64 h36 l8 16 q2 6 -5 6 h-42 q-7 0 -5 -6 z', { fill: c }),
    dot(46, 72, 3, { fill: p }),
  ],
  chip: (k, c, p) => [
    box(26, 26, 48, 48, { fill: c, rx: 5 }),
    box(40, 40, 20, 20, { fill: p }),
    ...[36, 50, 64].flatMap((t) => [seg(t, 12, t, 26, { ...S(4), stroke: k }), seg(t, 74, t, 88, { ...S(4), stroke: k }), seg(12, t, 26, t, { ...S(4), stroke: k }), seg(74, t, 88, t, { ...S(4), stroke: k })]),
  ],
  cross: (k, c, p) => [
    dot(50, 50, 40, { fill: p, stroke: k, 'stroke-width': 4 }),
    box(41, 22, 18, 56, { fill: c, rx: 3 }),
    box(22, 41, 56, 18, { fill: c, rx: 3 }),
  ],
  leaf: (k, c, p) => [
    trail('M18 82 q-6 -56 64 -66 q4 62 -64 66 z', { fill: c, stroke: k, 'stroke-width': 4 }),
    trail('M18 84 q22 -34 50 -52', { ...S(3.5), stroke: k }),
  ],
  cloud: (k, c, p) => [
    trail('M24 56 a16 16 0 0 1 8 -30 a22 22 0 0 1 42 4 a14 14 0 0 1 2 26 z', { fill: p, stroke: k, 'stroke-width': 4 }),
    ...[30, 46, 62].map((x) => seg(x, 66, x - 6, 84, { ...S(5), stroke: c })),
  ],
  cyclone: (k, c, p) => [
    trail('M50 50 m-8 0 a8 8 0 1 1 16 0 a8 8 0 1 1 -16 0', { fill: k }),
    trail('M50 22 q30 2 28 30 M50 78 q-30 -2 -28 -30 M22 50 q2 -30 30 -36 M78 50 q-2 30 -30 36', { ...S(7), stroke: c }),
  ],
  wave: (k, c, p) => [
    trail('M8 44 q14 -16 28 0 t28 0 t28 0', { ...S(6), stroke: c }),
    trail('M8 64 q14 -16 28 0 t28 0 t28 0', { ...S(6), stroke: k }),
    trail('M8 84 q14 -16 28 0 t28 0 t28 0', { ...S(6), stroke: c }),
    shape([[40, 30], [50, 10], [60, 30]], { fill: k }),
  ],
  seismo: (k, c, p) => [
    box(8, 18, 84, 64, { fill: p, stroke: k, 'stroke-width': 4, rx: 4 }),
    trail('M14 50 h14 l5 -10 l6 28 l8 -44 l8 52 l7 -34 l5 12 h18', { ...S(4), stroke: c }),
  ],
  flame: (k, c, p) => [
    trail('M50 8 q34 34 22 60 q-8 22 -22 22 q-16 0 -24 -20 q-6 -18 10 -32 q0 14 8 16 q-6 -24 6 -46 z', { fill: c, stroke: k, 'stroke-width': 3.5 }),
    trail('M50 52 q12 14 4 26 q-8 8 -14 -2 q-2 -10 10 -24 z', { fill: p }),
  ],
  shield: (k, c, p) => [
    trail('M50 10 l34 12 v24 q0 30 -34 44 q-34 -14 -34 -44 v-24 z', { fill: c, stroke: k, 'stroke-width': 4 }),
    trail('M50 26 l6 14 h14 l-11 9 l4 15 l-13 -9 l-13 9 l4 -15 l-11 -9 h14 z', { fill: p }),
  ],
  drone: (k, c, p) => [
    shape([[50, 14], [60, 50], [90, 66], [60, 64], [56, 84], [44, 84], [40, 64], [10, 66], [40, 50]], { fill: k }),
    dot(50, 40, 5, { fill: c }),
    trail('M20 26 l10 10 M24 22 l4 4 M80 26 l-10 10', { ...S(3), stroke: c }),
  ],
  megaphone: (k, c, p) => [
    shape([[16, 40], [40, 40], [74, 16], [74, 80], [40, 58], [16, 58]], { fill: c, stroke: k, 'stroke-width': 4, 'stroke-linejoin': 'round' }),
    box(26, 58, 12, 26, { fill: k, rx: 3 }),
    trail('M82 34 q8 14 0 28', { ...S(4), stroke: k }),
  ],
  ship: (k, c, p) => [
    shape([[8, 58], [92, 58], [80, 82], [20, 82]], { fill: k }),
    box(28, 38, 14, 18, { fill: c }),
    box(44, 30, 14, 26, { fill: c }),
    box(60, 40, 14, 16, { fill: c }),
    trail('M6 90 q11 -8 22 0 t22 0 t22 0 t22 0', { ...S(3.5), stroke: c }),
  ],
  plane: (k, c, p) => [
    trail('M10 54 l70 -22 q12 -2 10 6 q-2 6 -12 8 l-20 8 l-10 30 h-8 l4 -24 l-18 6 l-6 12 h-6 l2 -18 z', { fill: k }),
    box(52, 38, 5, 4, { fill: p }),
    box(62, 35, 5, 4, { fill: p }),
    seg(14, 22, 44, 22, { ...S(3), stroke: c }),
  ],
  train: (k, c, p) => [
    box(22, 12, 56, 62, { fill: c, rx: 10 }),
    box(30, 22, 40, 22, { fill: p, rx: 3 }),
    dot(36, 60, 5, { fill: p }),
    dot(64, 60, 5, { fill: p }),
    trail('M30 74 l-12 16 M70 74 l12 16 M24 84 h52', { ...S(4), stroke: k }),
  ],
  wheat: (k, c, p) => [
    seg(50, 30, 50, 90, { ...S(4), stroke: k }),
    ...[30, 44, 58].flatMap((y) => [oval(40, y, 9, 5, { fill: c, transform: `rotate(35 40 ${y})` }), oval(60, y, 9, 5, { fill: c, transform: `rotate(-35 60 ${y})` })]),
    oval(50, 18, 6, 10, { fill: c }),
  ],
  book: (k, c, p) => [
    trail('M50 24 q-18 -10 -38 -4 v58 q20 -6 38 4 q18 -10 38 -4 v-58 q-20 -6 -38 4 z', { fill: p, stroke: k, 'stroke-width': 4, 'stroke-linejoin': 'round' }),
    seg(50, 24, 50, 82, { ...S(3), stroke: k }),
    trail('M20 34 q12 -3 22 2 M20 46 q12 -3 22 2 M58 36 q10 -5 22 -2 M58 48 q10 -5 22 -2', { ...S(3), stroke: c }),
  ],
  film: (k, c, p) => [
    box(14, 40, 72, 46, { fill: k, rx: 4 }),
    shape([[14, 26], [84, 12], [86, 24], [16, 38]], { fill: c }),
    ...[26, 46, 66].map((x) => shape([[x, 24], [x + 8, 22], [x + 12, 32], [x + 4, 34]], { fill: p })),
    shape([[42, 52], [42, 76], [62, 64]], { fill: p }),
  ],
  note: (k, c, p) => [
    trail('M36 74 v-52 l40 -8 v52', { ...S(5), stroke: k }),
    oval(27, 76, 11, 8, { fill: c }),
    oval(67, 68, 11, 8, { fill: c }),
    seg(36, 34, 76, 26, { ...S(5), stroke: k }),
  ],
  lantern: (k, c, p) => [
    trail('M50 12 q-28 6 -28 40 h56 q0 -34 -28 -40 z', { fill: c, stroke: k, 'stroke-width': 4 }),
    box(18, 52, 64, 8, { fill: k, rx: 2 }),
    ...[28, 46, 64].map((x) => box(x, 62, 8, 24, { fill: k })),
    dot(50, 30, 6, { fill: p }),
  ],
  ball: (k, c, p) => [
    dot(50, 50, 38, { fill: p, stroke: k, 'stroke-width': 4 }),
    shape([[50, 34], [65, 45], [59, 62], [41, 62], [35, 45]], { fill: k }),
    trail('M50 34 V14 M65 45 L84 38 M59 62 L72 80 M41 62 L28 80 M35 45 L16 38', { ...S(3), stroke: k }),
  ],
  cricket: (k, c, p) => [
    group({ transform: 'rotate(38 50 50)' }, box(42, 8, 16, 58, { fill: c, rx: 5, stroke: k, 'stroke-width': 3 }), box(46, 66, 8, 26, { fill: k, rx: 3 })),
    dot(76, 72, 10, { fill: '#b3261e', stroke: k, 'stroke-width': 2 }),
    ...[14, 22, 30].map((x) => box(x, 20, 4, 34, { fill: k })),
  ],
  oval: (k, c, p) => [
    oval(50, 50, 40, 25, { fill: c, stroke: k, 'stroke-width': 4, transform: 'rotate(-32 50 50)' }),
    trail('M36 60 L64 40 M42 50 l6 8 M50 44 l6 8 M58 39 l6 8', { ...S(3), stroke: p }),
  ],
  racket: (k, c, p) => [
    oval(42, 38, 24, 28, { fill: p, stroke: k, 'stroke-width': 5, transform: 'rotate(-28 42 38)' }),
    trail('M30 30 l26 14 M26 42 l26 12 M40 20 l10 36 M30 26 l10 34', { ...S(1.6), stroke: k }),
    seg(56, 62, 76, 90, { ...S(7), stroke: k }),
    dot(80, 24, 9, { fill: c }),
  ],
  flagpin: (k, c, p) => [
    seg(44, 12, 44, 84, { ...S(4), stroke: k }),
    shape([[44, 14], [78, 24], [44, 36]], { fill: c }),
    oval(50, 86, 30, 7, { fill: k, opacity: 0.35 }),
    dot(72, 78, 6, { fill: p, stroke: k, 'stroke-width': 2 }),
  ],
  racecar: (k, c, p) => [
    trail('M6 62 h14 l10 -12 h26 l12 8 l24 4 v10 h-86 z', { fill: c, stroke: k, 'stroke-width': 3, 'stroke-linejoin': 'round' }),
    box(4, 42, 6, 22, { fill: k }),
    dot(28, 72, 11, { fill: k }),
    dot(74, 72, 11, { fill: k }),
    dot(28, 72, 4, { fill: p }),
    dot(74, 72, 4, { fill: p }),
    trail('M8 28 h30 M16 36 h18', { ...S(3), stroke: k, opacity: 0.5 }),
  ],
  ski: (k, c, p) => [
    shape([[6, 88], [94, 88], [94, 40]], { fill: p, stroke: k, 'stroke-width': 3 }),
    dot(46, 30, 8, { fill: k }),
    trail('M46 40 l10 16 l-12 12 M56 56 l14 4', { ...S(6), stroke: c }),
    seg(28, 82, 82, 56, { ...S(4), stroke: k }),
  ],
  hoop: (k, c, p) => [
    dot(50, 46, 34, { fill: c, stroke: k, 'stroke-width': 4 }),
    trail('M16 46 h68 M50 12 v68 M26 22 q24 24 0 48 M74 22 q-24 24 0 48', { ...S(2.6), stroke: k }),
  ],
  gridiron: (k, c, p) => [
    oval(50, 50, 40, 24, { fill: c, stroke: k, 'stroke-width': 4, transform: 'rotate(-30 50 50)' }),
    trail('M34 60 L66 40 M40 50 l5 8 M48 45 l5 8 M56 40 l5 8', { ...S(3), stroke: p }),
    trail('M78 60 v28 M70 68 h16 M70 68 v-10 M86 68 v-10', { ...S(3), stroke: k }),
  ],
  puck: (k, c, p) => [
    trail('M30 10 L54 70 q4 10 16 10 h18', { ...S(7), stroke: c }),
    oval(30, 82, 18, 7, { fill: k }),
  ],
  medal: (k, c, p) => [
    shape([[32, 8], [46, 8], [56, 44], [44, 48]], { fill: k }),
    shape([[68, 8], [54, 8], [44, 44], [56, 48]], { fill: c }),
    dot(50, 64, 24, { fill: '#e2b23a', stroke: k, 'stroke-width': 4 }),
    trail('M50 52 l4 8 h8 l-6 6 l2 9 l-8 -5 l-8 5 l2 -9 l-6 -6 h8 z', { fill: p }),
  ],
  globe: (k, c, p) => [
    dot(50, 50, 38, { fill: p, stroke: k, 'stroke-width': 4 }),
    oval(50, 50, 16, 38, { ...S(3), stroke: k }),
    trail('M12 50 h76 M18 32 h64 M18 68 h64', { ...S(3), stroke: k }),
    dot(64, 38, 7, { fill: c }),
  ],
  candle: (k, c, p) => [
    box(40, 44, 20, 44, { fill: p, stroke: k, 'stroke-width': 4, rx: 3 }),
    trail('M50 12 q12 14 0 26 q-12 -12 0 -26 z', { fill: c, stroke: k, 'stroke-width': 2.5 }),
    seg(50, 38, 50, 44, { ...S(3), stroke: k }),
  ],
  tower: (k, c, p) => [
    shape([[44, 10], [56, 10], [64, 88], [36, 88]], { fill: k }),
    trail('M30 30 q20 -16 40 0 M22 20 q28 -22 56 0', { ...S(4), stroke: c }),
    dot(50, 30, 5, { fill: c }),
  ],
};

export const emblemNames = Object.keys(ART);

export function emblem(name, x, y, size, ink = '#1a2233', tint = '#c0392b', pale = '#fbf7ec') {
  const make = ART[name] ?? ART.globe;
  return group({ transform: `translate(${x} ${y}) scale(${size / 100})` }, make(ink, tint, pale));
}

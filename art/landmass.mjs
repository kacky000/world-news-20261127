// landmass.mjs: a hand-plotted outline of the continents (longitude, latitude),
// an equirectangular chart drawn from it, and numbered pins that push each
// other apart until no two overlap.
import { group, box, dot, seg, shape, word } from './quill.mjs';

const LAND = [
  // North and Central America
  [[-168, 66], [-156, 71], [-128, 70], [-110, 68], [-95, 70], [-82, 68], [-78, 62], [-64, 60], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 30], [-97, 26], [-97, 20], [-90, 21], [-87, 16], [-83, 10], [-78, 8], [-83, 8], [-92, 15], [-105, 20], [-110, 24], [-117, 32], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 55], [-160, 60], [-166, 62]],
  // Greenland
  [[-55, 60], [-43, 60], [-22, 70], [-20, 78], [-45, 78], [-68, 77], [-55, 70]],
  // South America
  [[-78, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -6], [-39, -15], [-48, -25], [-55, -34], [-62, -39], [-65, -45], [-68, -54], [-74, -50], [-72, -38], [-71, -18], [-76, -14], [-81, -5], [-80, 1]],
  // Europe
  [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [2, 51], [8, 54], [10, 57], [6, 58], [5, 62], [14, 68], [25, 71], [40, 67], [44, 66], [60, 69], [60, 55], [50, 46], [40, 47], [36, 45], [28, 41], [23, 38], [20, 40], [15, 38], [12, 44], [6, 43], [0, 39], [-5, 36]],
  // Britain and Ireland
  [[-5, 50], [1, 51], [0, 54], [-3, 58], [-6, 56], [-5, 54], [-3, 53]],
  [[-10, 52], [-6, 52], [-6, 55], [-9, 54]],
  // Iceland
  [[-24, 65], [-14, 64], [-14, 66], [-22, 66]],
  // Africa
  [[-17, 15], [-16, 22], [-10, 30], [-6, 35], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 11], [42, -2], [40, -15], [35, -24], [28, -33], [19, -34], [12, -17], [9, -1], [9, 5], [-5, 5], [-13, 8]],
  // Madagascar
  [[44, -16], [50, -13], [49, -25], [44, -24]],
  // Asia
  [[28, 41], [36, 36], [35, 31], [43, 13], [52, 17], [59, 23], [56, 27], [50, 30], [62, 25], [68, 24], [72, 20], [77, 8], [80, 14], [87, 21], [92, 21], [97, 16], [99, 8], [103, 2], [104, 9], [109, 12], [106, 20], [110, 21], [121, 25], [122, 31], [119, 35], [122, 40], [126, 35], [129, 36], [128, 40], [132, 43], [140, 48], [142, 54], [156, 51], [163, 60], [179, 65], [179, 69], [140, 73], [110, 74], [100, 77], [70, 73], [60, 69], [60, 55], [50, 46], [40, 47], [36, 45]],
  // Japan
  [[130, 31], [136, 34], [141, 36], [142, 40], [145, 44], [141, 45], [139, 38], [133, 35]],
  // Sri Lanka, Taiwan
  [[80, 9], [82, 7], [80, 6]],
  [[120, 23], [122, 25], [121, 22]],
  // Indonesia, Borneo, New Guinea, Philippines
  [[95, 5], [104, -5], [114, -8], [106, -6], [102, -2]],
  [[109, 1], [117, 7], [119, 1], [116, -4], [110, -2]],
  [[119, 1], [125, 1], [122, -5], [120, -3]],
  [[131, -1], [141, -3], [150, -6], [147, -9], [138, -8]],
  [[120, 18], [122, 17], [126, 7], [122, 7], [120, 13]],
  // Australia, Tasmania, New Zealand
  [[114, -22], [122, -17], [130, -12], [137, -12], [141, -11], [146, -19], [153, -26], [150, -37], [144, -39], [137, -35], [131, -32], [124, -34], [115, -34]],
  [[145, -41], [148, -41], [147, -43]],
  [[173, -35], [178, -38], [174, -41], [172, -40]],
  [[172, -41], [174, -42], [168, -46], [167, -45]],
];

const TOP = 78;
const BOTTOM = -56;

export function chart(frame, pins, paint) {
  const { x, y, w, h } = frame;
  const px = (lon) => x + ((lon + 180) / 360) * w;
  const py = (lat) => y + ((TOP - lat) / (TOP - BOTTOM)) * h;
  const out = [box(x, y, w, h, { fill: paint.sea, rx: 4 })];
  for (let lon = -120; lon <= 120; lon += 60) out.push(seg(px(lon), y, px(lon), y + h, { stroke: paint.grid, 'stroke-width': 0.6 }));
  for (const lat of [60, 30, 0, -30]) out.push(seg(x, py(lat), x + w, py(lat), { stroke: paint.grid, 'stroke-width': lat === 0 ? 1 : 0.6 }));
  for (const ring of LAND) out.push(shape(ring.map(([lo, la]) => [px(lo), py(la)]), { fill: paint.land, stroke: paint.coast, 'stroke-width': 0.7, 'stroke-linejoin': 'round' }));

  // place pins, then relax overlaps
  const r = paint.pinR ?? 6.2;
  const spots = pins.map((p) => ({ ...p, ax: px(p.lon), ay: py(p.lat), cx: px(p.lon), cy: py(p.lat) }));
  for (let round = 0; round < 260; round++) {
    let moved = false;
    for (let i = 0; i < spots.length; i++) {
      for (let j = i + 1; j < spots.length; j++) {
        const a = spots[i];
        const b = spots[j];
        let dx = b.cx - a.cx;
        let dy = b.cy - a.cy;
        let d = Math.hypot(dx, dy);
        const need = r * 2 + 0.6;
        if (d < need) {
          if (d < 0.01) {
            dx = Math.cos(i * 2.4 + j);
            dy = Math.sin(i * 2.4 + j);
            d = 1;
          }
          const push = (need - d) / 2 + 0.05;
          a.cx -= (dx / d) * push;
          a.cy -= (dy / d) * push;
          b.cx += (dx / d) * push;
          b.cy += (dy / d) * push;
          moved = true;
        }
      }
    }
    for (const s of spots) {
      s.cx = Math.min(x + w - r - 1, Math.max(x + r + 1, s.cx));
      s.cy = Math.min(y + h - r - 1, Math.max(y + r + 1, s.cy));
    }
    if (!moved) break;
  }
  for (const s of spots)
    if (Math.hypot(s.cx - s.ax, s.cy - s.ay) > 2) out.push(seg(s.ax, s.ay, s.cx, s.cy, { stroke: '#222', 'stroke-width': 0.5, opacity: 0.6 }));
  for (const s of spots)
    out.push(
      dot(s.cx, s.cy, r, { fill: s.tint, stroke: '#fff', 'stroke-width': 0.9 }),
      word(s.cx, s.cy + 2.7, String(s.n), { size: s.n > 9 ? 7.4 : 8, weight: 700, fill: '#fff', anchor: 'middle' })
    );
  return group({}, out);
}

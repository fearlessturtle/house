// A tiled roof with a hollow curve and corners that sweep up. It stands on any even shape:
// `low` and `high` are the corners of its lower and upper edge as [x, z], seen from above against the clock.
import * as THREE from 'three';

export function curvedRoof(k, low, high, y, h, { color = '#2f5a50', dark = '#15302c', rib = '#4f8c7a', trim = '#f0b040', lift = 0.8, gap = 0.42, glow } = {}) {
  const n = low.length, NU = 14, NV = 7, rise = (u, v) => y + h * v ** 1.55 + lift * Math.abs(u) ** 3.2 * (1 - v) ** 2, mix = (a, b, t) => a + (b - a) * t;
  const at = (i, u, v, up = 0) => { const a = low[i], b = low[(i + 1) % n], c = high[i], d = high[(i + 1) % n], s = (u + 1) / 2; return [mix(mix(a[0], b[0], s), mix(c[0], d[0], s), v), rise(u, v) + up, mix(mix(a[1], b[1], s), mix(c[1], d[1], s), v)]; };
  const shell = (up, flip) => { const p = []; for (let i = 0; i < n; i++) for (let a = 0; a < NU; a++) for (let b = 0; b < NV; b++) { const u0 = (a / NU) * 2 - 1, u1 = ((a + 1) / NU) * 2 - 1, v0 = b / NV, v1 = (b + 1) / NV, q = [at(i, u0, v0, up), at(i, u1, v0, up), at(i, u1, v1, up), at(i, u0, v1, up)]; for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[j]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  k.add(shell(0, false), color, { mat: 'solid' }); k.add(shell(-0.16, true), dark, { mat: 'matte' });
  for (let i = 0; i < n; i++) {
    const a = low[i], b = low[(i + 1) % n], c = high[i], d = high[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), T = Math.hypot(d[0] - c[0], d[1] - c[1]), m = Math.floor(L / gap);
    for (let j = 0; j <= m; j++) { const s = (j - m / 2) * gap, far = Math.abs(s) <= T / 2 ? 1 : (L / 2 - Math.abs(s)) / (L / 2 - T / 2); if (far < 0.08) continue; const pts = Array.from({ length: 6 }, (_, q) => { const v = (q / 5) * far; return at(i, s / mix(L / 2, T / 2, v), v, 0.05); }); k.tube(pts, 0.075, rib, { seg: 6, sides: 5 }); const e = pts[0]; k.ball(0.115, trim, e[0], e[1], e[2], { seg: 7, mat: 'metal' }); }
    const edge = Array.from({ length: 13 }, (_, q) => at(i, (q / 12) * 2 - 1, 0, -0.1)); k.tube(edge, 0.1, dark, { seg: 24, sides: 6 }); if (glow) k.tube(edge.map(([x, q, z]) => [x, q - 0.15, z]), 0.03, glow, { seg: 24, sides: 5, mat: 'lamp' });
    // the ridge from the corner to the top, with a tip that curls up
    const cx = low.reduce((s, q) => s + q[0], 0) / n, cz = low.reduce((s, q) => s + q[1], 0) / n, q0 = at(i, -1, 0, 0.12), dx = q0[0] - cx, dz = q0[2] - cz, l = Math.hypot(dx, dz), tip = [[q0[0] + (dx / l) * 0.65, q0[1] + 0.62, q0[2] + (dz / l) * 0.65], [q0[0] + (dx / l) * 0.42, q0[1] + 0.2, q0[2] + (dz / l) * 0.42]]; k.tube([...tip, ...Array.from({ length: 6 }, (_, q) => at(i, -1, q / 5, 0.12))], 0.15, rib, { seg: 18, sides: 7 }); k.ball(0.14, trim, ...tip[0], { seg: 9, mat: 'metal' });
  }
}
export const box4 = (x, z, w, d) => [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z - d / 2], [x - w / 2, z - d / 2]];
export const ring = (x, z, r, n, turn = 0) => Array.from({ length: n }, (_, i) => { const a = turn - (i / n) * Math.PI * 2; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });

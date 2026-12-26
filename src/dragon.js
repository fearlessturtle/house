// Chinese roof dragons: a body of golden scales on any path, red fins along the back, a green mane and tail, and clouds under it.
import * as THREE from 'three';

const GOLD = ['#f2b632', '#d8921f', '#ffcf5a'], RED = '#d42a1c', GREEN = ['#1f8f74', '#17705f', '#35b08c'], V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Z = V(0, 0, 1), M = new THREE.Matrix4();
const turned = (x, y, z) => { const e = new THREE.Euler().setFromRotationMatrix(M.makeBasis(x, y, z)); return [e.x, e.y, e.z]; };
const flame = (k, from, way, up, len, r, color, bend = 0.35) => k.tube([0, 0.3, 0.6, 1].map((u, i) => from.clone().addScaledVector(way, len * u).addScaledVector(up, len * bend * [0, 0.45, 0.1, 0.75][i]).toArray()), r, color, { end: r * 0.12, seg: 7, sides: 5 });

// `path` goes from the tail to the neck; back(u, along) is the way its back looks; `face` and `crown` turn the head
export function dragon(k, { path, r, back, face, crown, rings = 80, legs = [] }) {
  const curve = new THREE.CatmullRomCurve3(path), size = r / 0.3, thick = (u) => r * (u < 0.45 ? 0.2 + 0.8 * Math.sin((u / 0.45) * Math.PI * 0.5) : 1 - (u - 0.45) * 0.3), p = V(), n = V(), s = V(), q = V(), spot = V();
  const frame = (u) => { curve.getPointAt(u, p); const t = curve.getTangentAt(u); n.copy(back(u, t)); n.addScaledVector(t, -n.dot(t)).normalize(); s.crossVectors(t, n); return t; };
  const L = curve.getLength(), step = L / rings, scale = new THREE.OctahedronGeometry(1), fin = new THREE.ConeGeometry(1, 1, 4).translate(0, 0.5, 0);
  // the body under the scales
  for (let i = 0; i < 24; i++) { const a = i / 24, b = (i + 1) / 24; k.tube([0, 0.5, 1].map((m) => curve.getPointAt(a + (b - a) * m)), thick(a) * 0.96, '#b5701a', { end: thick(b) * 0.96, seg: 4, sides: 9 }); }
  for (let i = 0; i < rings; i++) {
    const u = (i + 0.5) / rings, t = frame(u), w = thick(u), many = 10;
    for (let j = 0; j < many; j++) { const a = ((j + (i % 2) / 2) / many) * Math.PI * 2, belly = Math.cos(a) < -0.7; q.copy(n).multiplyScalar(Math.cos(a)).addScaledVector(s, Math.sin(a)); spot.copy(p).addScaledVector(q, w * 0.97); k.add(scale, belly ? '#ffe9c0' : GOLD[(i + j * 2) % 3], { p: spot.toArray(), r: turned(t, q, V().crossVectors(t, q)), s: [step * 0.95, w * 0.1, w * 0.36], mat: belly ? 'solid' : 'gloss' }); }
    if (u > 0.04) { const h = w * (i % 2 ? 1.15 : 1.5), lean = V().copy(n).addScaledVector(t, -0.55).normalize(), side = s.clone(); spot.copy(p).addScaledVector(n, w * 0.85); k.add(fin, i % 3 ? RED : '#f0532a', { p: spot.toArray(), r: turned(V().crossVectors(lean, side), lean, side), s: [step * 0.85, h, w * 0.16] }); }
  }
  // the tail is a fan of green flames
  { const t = frame(0.001).clone().negate(), up = n.clone(), o = p.clone(); for (let i = 0; i < 13; i++) { const a = (i / 12 - 0.5) * 1.9, way = t.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a)).addScaledVector(s, ((i % 3) - 1) * 0.18); flame(k, o, way, up, size * (0.75 + (i % 4) * 0.13), 0.085 * size, GREEN[i % 3], i % 2 ? 0.3 : -0.25); } }
  // short legs with green claws
  for (const [u, side, down] of legs) { frame(u); const o = p.clone().addScaledVector(s, side * thick(u) * 0.8), knee = o.clone().addScaledVector(s, side * r * 1.1).addScaledVector(n, r * 0.35), foot = knee.clone().addScaledVector(down, r * 1.7).addScaledVector(s, side * r * 0.2); k.tube([o, knee, foot], r * 0.42, GOLD[0], { end: r * 0.25, seg: 8, sides: 7, mat: 'gloss' }); const t = curve.getTangentAt(u); for (let i = -1; i < 3; i++) { const way = i < 2 ? t.clone().addScaledVector(s, i * 0.7) : t.clone().negate(); k.tube([foot, foot.clone().addScaledVector(way, r * 0.5).addScaledVector(down, -r * 0.18), foot.clone().addScaledVector(way, r * 0.95).addScaledVector(down, r * 0.2)], r * 0.17, GREEN[2], { end: r * 0.04, seg: 5, sides: 5 }); } for (let i = 0; i < 3; i++) flame(k, knee, n.clone().addScaledVector(t, -0.4 - i * 0.5).normalize(), t, r * 1.8, r * 0.16, GREEN[i]); }

  // the head: f forward, c up, d to its side
  const f = face.clone().normalize(), c = crown.clone().addScaledVector(f, -crown.dot(f)).normalize(), d = V().crossVectors(f, c), o = curve.getPointAt(1), rot = turned(f, c, d), at = (x, y, z) => o.clone().addScaledVector(f, x * size).addScaledVector(c, y * size).addScaledVector(d, z * size), dir = (x, y, z) => V().addScaledVector(f, x).addScaledVector(c, y).addScaledVector(d, z).normalize();
  const lump = (rad, color, x, y, z, sc = [1, 1, 1], mat = 'gloss') => k.ball(rad * size, color, ...at(x, y, z).toArray(), { s: sc, r: rot, seg: 14, mat }), limb = (pts, a, b, color, mat = 'solid') => k.tube(pts.map((q) => at(...q)), a * size, color, { end: b * size, seg: 10, sides: 6, mat });
  lump(0.36, GOLD[0], 0.18, 0.05, 0, [1.25, 0.9, 0.9]); lump(0.24, GOLD[2], 0.62, 0.07, 0, [1.5, 0.62, 0.95]); lump(0.2, GOLD[1], 0.5, -0.24, 0, [1.7, 0.42, 0.85]); lump(0.2, '#8f1414', 0.5, -0.09, 0, [1.5, 0.5, 0.8], 'solid'); limb([[0.4, -0.12, 0], [0.7, -0.1, 0], [0.98, 0, 0]], 0.07, 0.03, '#ff5a4a');
  lump(0.12, RED, 0.92, 0.2, 0, [0.9, 0.9, 1.5]); for (const e of [-1, 1]) {
    lump(0.11, '#ffffff', 0.38, 0.25, e * 0.2); lump(0.06, '#120c10', 0.46, 0.27, e * 0.25); limb([[0.2, 0.32, e * 0.24], [0.4, 0.42, e * 0.22], [0.58, 0.32, e * 0.18]], 0.06, 0.03, '#17705f'); lump(0.05, '#5a1410', 1.0, 0.22, e * 0.1);
    limb([[0.1, 0.3, e * 0.16], [-0.12, 0.62, e * 0.24], [-0.48, 0.8, e * 0.3], [-0.72, 1.08, e * 0.26]], 0.075, 0.02, '#2a1a1c'); limb([[-0.2, 0.68, e * 0.26], [-0.2, 0.92, e * 0.36]], 0.045, 0.015, '#2a1a1c');
    limb([[0.92, 0.16, e * 0.16], [1.2, 0.3, e * 0.36], [1.12, 0.78, e * 0.42], [1.36, 1.12, e * 0.34], [1.24, 1.36, e * 0.36]], 0.045, 0.016, '#ffd25a', 'gloss');
    for (const [x, y] of [[0.88, -0.02], [0.72, -0.03], [0.56, -0.03]]) lump(0.04, '#fffdf2', x, y, e * 0.14, [0.7, 1.5, 0.7]);
    for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.3; flame(k, at(-0.02, 0.1 + a * 0.1, e * 0.2), dir(-0.9, a * 0.95, e * 0.55), c, size * (0.8 + (i % 3) * 0.16), 0.09 * size, GREEN[i % 3], i % 2 ? 0.3 : -0.2); }
    for (let i = 0; i < 3; i++) flame(k, at(0.42 - i * 0.16, -0.3, e * 0.08), dir(0.1 - i * 0.3, -1, e * 0.25), f, size * 0.55, 0.065 * size, GREEN[i], 0.3);
  }
}

// curls of cloud in a row, w wide
export function clouds(k, w, y, s, n = 9) { for (let i = 0; i < n; i++) { const x = -w / 2 + (i * w) / (n - 1), a = s * (0.8 + (i % 3) * 0.16); for (const e of [-1, 1]) { k.ball(a, i % 2 ? '#e8f0fa' : '#c3d6ee', x, y + a * 0.5, e * s * 0.35, { s: [1.1, 0.85, 0.6], seg: 12 }); k.torus(a * 0.6, a * 0.1, '#6f9bd0', x, y + a * 0.6, e * s * 0.88, { seg: 16, sides: 5, arc: 5 }); k.torus(a * 0.28, a * 0.09, '#6f9bd0', x + a * 0.06, y + a * 0.56, e * s * 0.94, { seg: 12, sides: 5, arc: 5 }); } } }

// it lies in waves along x, about 6.4 long at size 1, and looks back over its body
export function longDragon(k, y, m = 1, rings = 90) {
  const path = [[3.0, 1.75, 0], [2.85, 1.0, 0], [2.35, 0.5, 0.08], [1.85, 0.9, 0.05], [1.5, 1.65, 0], [0.95, 1.75, 0], [0.6, 1.0, -0.05], [0.15, 0.5, 0], [-0.35, 0.95, 0.05], [-0.7, 1.7, 0], [-1.3, 1.75, 0], [-1.65, 1.0, 0], [-2.15, 0.5, 0.08], [-2.8, 0.7, 0.12], [-3.1, 1.4, 0.05], [-2.85, 2.15, 0], [-2.3, 2.4, 0]].map(([a, b, c]) => V(a * m, y + b * m, c * m));
  dragon(k, { path, r: 0.3 * m, rings, face: V(1, 0.12, 0), crown: V(0, 1, 0), legs: [[0.2, 1, V(0, -1, 0)], [0.23, -1, V(0, -1, 0)], [0.71, 1, V(0, -1, 0)], [0.74, -1, V(0, -1, 0)]], back: (u, t) => { const roll = Math.PI * Math.min(1, Math.max(0, (u - 0.74) / 0.12)), n = V().crossVectors(t, Z).normalize(); return n.multiplyScalar(Math.cos(roll)).addScaledVector(Z, Math.sin(roll)); } });
  clouds(k, 6 * m, y, 0.26 * m, 13);
  k.ball(0.2 * m, '#ffe08a', -0.95 * m, y + 2.75 * m, 0, { mat: 'lamp', seg: 16 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; flame(k, V(-0.95 * m, y + 2.75 * m, 0), V(Math.cos(a), Math.sin(a), 0), V(-Math.sin(a), Math.cos(a), 0), 0.42 * m, 0.06 * m, '#ff6a2c'); }
}

// it climbs round a pillar at x, z and looks to the front
export function climbingDragon(k, x, z, y0, y1, R, r, way = 1) {
  const N = 26, path = Array.from({ length: N }, (_, i) => { const u = i / (N - 1), a = way * (u * Math.PI * 5 + Math.PI * 0.5), out = R + (u > 0.94 ? 0.16 : 0); return V(x + Math.cos(a) * out, y0 + (y1 - y0) * u, z + Math.sin(a) * out); }), p = V();
  const last = path.at(-1), side = Math.sign(last.x - x) || 1;
  dragon(k, { path, r, rings: 64, face: V(side * 0.25, 0.05, 1), crown: V(0, 1, 0), legs: [[0.5, 1, V(0, -1, 0)], [0.85, 1, V(0, -1, 0)]], back: (u) => { new THREE.CatmullRomCurve3(path).getPointAt(u, p); return V(p.x - x, 0, p.z - z); } });
}

// The New Year tree: layers of needles, ornaments, lights that twinkle, a star, and presents under it.
import * as THREE from 'three';
import { Kit, rng, mats, tone } from './kit.js';

const LOOKS = {
  night: { needles: ['#1f8f78', '#2ba58a', '#17705f', '#3cc0a0'], snow: 0.16, balls: ['#ff4fb8', '#ffd36a', '#8f6bff', '#35e6ff'], lights: ['#ffd98a', '#ff7fd0', '#7ce9ff'], chain: '#ffc47a', star: '#ffe08a', gifts: [['#ff4fb8', '#fff0c0'], ['#7c55c8', '#7ce9ff'], ['#2ba6a4', '#ffd36a'], ['#ff9a5a', '#fff']] },
pastel: { needles: ['#6fc7a2', '#8ad6b6', '#55b08b', '#a9e6cc'], snow: 0.16, balls: ['#ff7fb8', '#a883f0', '#ffb765', '#6fbdf7'], lights: ['#fff2cf', '#ffd0e8', '#d8ecff'], chain: '#ffe3ef', star: '#fff0b8', gifts: [['#ffbfdc', '#fff6fb'], ['#cbb9f3', '#ffe6c4'], ['#a9dcc6', '#fff6fb'], ['#afd6f7', '#ffd0e4']] },
};

export function makeTree(h = 5, look = 'night') {
  const root = new THREE.Group(), L = LOOKS[look], k = new Kit(), r = rng(8), R = h * 0.3, LAYERS = 8, was = tone.map; tone.map = null;
  const wide = (u) => R * (1 - u) ** 0.86 + 0.05; // the radius at the height u, from 0 to 1
  k.cyl(h * 0.03, h * 0.04, h * 0.2, look === 'pastel' ? '#d9b8a4' : '#5a3550', 0, 0, 0, { seg: 12 }); k.cyl(h * 0.09, h * 0.075, h * 0.09, L.balls[1], 0, 0, 0, { seg: 26, mat: 'gloss' }); k.add(new THREE.ConeGeometry(R * 0.72, h * 0.78, 20), L.needles[2], { p: [0, h * 0.54, 0], mat: 'matte' });
  // every tuft is a thin cone that points outward and a little down
  const per = [70, 62, 54, 46, 38, 30, 21, 12], N = per.reduce((a, b) => a + b, 0) * 3, tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.5, 1, 5).rotateX(Math.PI / 2).translate(0, 0, 0.5), new THREE.MeshStandardMaterial({ roughness: 0.7 }), N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color(), white = new THREE.Color('#f4faff'); let n = 0;
  for (let l = 0; l < LAYERS; l++) for (let d = 0; d < 3; d++) for (let i = 0; i < per[l]; i++) { const u = (l + d * 0.3) / LAYERS, a = ((i + d * 0.33 + r() * 0.5) / per[l]) * Math.PI * 2, out = wide(u) * (1.08 - d * 0.13), len = out * 0.62 + h * 0.03; p.set(Math.sin(a) * (out - len * 0.8), h * (0.17 + u * 0.8) + h * 0.03, Math.cos(a) * (out - len * 0.8)); q.setFromEuler(e.set(0.42 + r() * 0.22 - u * 0.1, a, 0)); s.set(h * 0.034, h * 0.02, len); tufts.setMatrixAt(n, m.compose(p, q, s)); tufts.setColorAt(n++, c.set(L.needles[Math.floor(r() * 4)]).lerp(white, r() < L.snow ? 0.6 + r() * 0.35 : 0)); }
  tufts.castShadow = tufts.receiveShadow = true; root.add(tufts);
  const spot = (u, a, out = 1.06) => [Math.sin(a) * wide(u) * out, h * (0.17 + u * 0.8), Math.cos(a) * wide(u) * out];
  for (let i = 0; i < 40; i++) { const u = 0.02 + (i / 40) * 0.86, [x, y, z] = spot(u, i * 2.39996, 1.02), z0 = h * (0.024 - u * 0.009); k.ball(z0, L.balls[i % 4], x, y - z0, z, { seg: 12, mat: 'gloss' }); k.cyl(z0 * 0.3, z0 * 0.3, z0 * 0.4, '#fff3d8', x, y - z0 * 0.12, z, { seg: 7, mat: 'metal' }); }
  k.tube(Array.from({ length: 90 }, (_, i) => { const u = (i / 89) * 0.95; return spot(u, u * 34, 1.0 + 0.03 * Math.sin(i * 1.7)); }), h * 0.006, L.chain, { mat: 'lamp', seg: 260, sides: 4 });
  { const f = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, o = h * (i % 2 ? 0.03 : 0.07); f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * o, Math.sin(a) * o); } k.add(new THREE.ExtrudeGeometry(f, { depth: h * 0.012, bevelEnabled: true, bevelSize: h * 0.006, bevelThickness: h * 0.006, bevelSegments: 1 }), L.star, { p: [0, h * 1.02, -h * 0.006], mat: 'lamp' }); }
  [[0.8, 0.25, 0.17, 0.12], [0.45, 0.95, 0.14, 0.16], [-0.5, 0.9, 0.18, 0.11], [-0.95, 0.3, 0.13, 0.13], [0.05, 1.1, 0.11, 0.08], [0.7, -0.75, 0.16, 0.12], [-0.7, -0.75, 0.15, 0.15]].forEach(([x, z, w, t], i) => { const [a, b] = L.gifts[i % 4], W = w * h, T = t * h, X = x * R, Z = z * R; k.box(W, T, W, a, X, 0, Z, { round: 0.02 }); k.box(W * 1.02, T * 1.01, W * 0.16, b, X, 0, Z, { round: 0 }); k.box(W * 0.16, T * 1.01, W * 1.02, b, X, 0, Z, { round: 0 }); for (const g of [-1, 1]) k.torus(W * 0.13, W * 0.035, b, X + g * W * 0.12, T + W * 0.09, Z, { r: [0, 0, g * 0.5], seg: 12, sides: 5 }); });
  root.add(k.build());
  // three sets of small lights, each with its own beat
  const sets = L.lights.map((color, j) => { const b = new Kit(); for (let i = 0; i < 34; i++) { const u = ((i * 3 + j) / 102) * 0.93; b.ball(h * 0.0085, color, ...spot(u, (i * 3 + j) * 1.13, 1.1), { seg: 6, mat: 'lamp' }); } const g = b.build({ cast: false }).children[0]; g.material = mats.lamp.clone(); root.add(g); return g.material; }); let joy = 0; tone.map = was;
  return { root, party() { joy = 6; }, update(t, dt = 0.016) { joy = Math.max(0, joy - dt); sets.forEach((x, j) => x.color.setScalar(joy ? 1 + 2.6 * Math.max(0, Math.sin(t * 11 + j * 2.1)) : 1.5 + 1.1 * Math.sin(t * 1.9 + j * 2.1))); } };
}

// Small things that she can carry: food, the washing, books and her skates.
import * as THREE from 'three';
import { Kit } from './kit.js';

const egg = (k, x, y, z, s = 1) => { k.cyl(0.17 * s, 0.18 * s, 0.025, '#fffaf2', x, y, z, { s: [1.15, 1, 0.95], seg: 18, mat: 'gloss' }); k.ball(0.075 * s, '#ffb52e', x + 0.02, y + 0.035, z, { s: [1, 0.6, 1], seg: 12, mat: 'gloss' }); };
const plate = (k) => { k.cyl(0.36, 0.24, 0.05, '#fdf3f8', 0, 0, 0, { seg: 30, mat: 'gloss' }); k.torus(0.33, 0.014, '#f3a6c8', 0, 0.052, 0, { r: [Math.PI / 2, 0, 0], mat: 'gloss' }); };
export const strands = (k, y, R, n, c = '#ffd98c') => { for (let i = 0; i < n; i++) { const a = i * 2.4, q = R * (0.35 + 0.65 * ((i * 7) % 10) / 10); k.tube(Array.from({ length: 7 }, (_, j) => [Math.cos(a + j * 0.9) * q, y + ((i * 3) % 5) * 0.018 + (j % 2) * 0.02, Math.sin(a + j * 0.9) * q]), 0.017, i % 3 ? c : '#ffe6ab', { seg: 14, sides: 5 }); } };
const MAKE = {
  eggs(k) { k.box(0.56, 0.14, 0.34, '#c9b6e8', 0, 0, 0, { round: 0.04 }); for (let i = 0; i < 6; i++) k.ball(0.075, i % 2 ? '#fff4e8' : '#ffd9c4', -0.17 + (i % 3) * 0.17, 0.17, i < 3 ? -0.08 : 0.08, { s: [1, 1.25, 1], seg: 12 }); },
  milk(k) { k.box(0.24, 0.42, 0.24, '#ffffff', 0, 0, 0, { round: 0.02 }); k.box(0.245, 0.16, 0.245, '#8fd3f5', 0, 0.12, 0, { round: 0.02 }); k.gable(0.24, 0.12, 0.24, '#ffffff', 0, 0.42, 0); k.box(0.2, 0.06, 0.03, '#8fd3f5', 0, 0.53, 0); },
  cake(k, bare) { if (!bare) plate(k); k.cyl(0.24, 0.24, 0.2, '#fff4ea', 0, 0.05, 0, { seg: 28 }); k.cyl(0.245, 0.245, 0.04, '#ff9fbf', 0, 0.13, 0, { seg: 28 }); k.cyl(0.25, 0.25, 0.035, '#fffafc', 0, 0.24, 0, { seg: 28 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; k.add(new THREE.ConeGeometry(0.05, 0.1, 10), '#ff3f6c', { p: [Math.cos(a) * 0.15, 0.32, Math.sin(a) * 0.15], mat: 'gloss' }); } },
  juice(k) { k.cyl(0.12, 0.1, 0.34, '#ffb23f', 0, 0, 0, { mat: 'gloss', seg: 18 }); k.cyl(0.12, 0.12, 0.05, '#fff3d6', 0, 0.34, 0, { seg: 18 }); k.tube([[0.03, 0.2, 0], [0.06, 0.45, 0], [0.13, 0.5, 0]], 0.016, '#ff6fa8', { seg: 8 }); k.torus(0.07, 0.022, '#ff9a2e', -0.1, 0.38, 0.02, { r: [0, 0.4, 0] }); },
  friedEggs(k, bare) { if (!bare) plate(k); egg(k, -0.1, 0.055, 0.03); egg(k, 0.12, 0.06, -0.05); for (let i = 0; i < 5; i++) k.ball(0.022, '#58b57c', Math.cos(i * 2) * 0.22, 0.07, Math.sin(i * 2) * 0.2, { seg: 6 }); },
  spaghetti(k, bare) { if (!bare) plate(k); strands(k, 0.08, 0.22, 16); k.ball(0.13, '#e0402f', 0, 0.17, 0, { s: [1.15, 0.45, 1.1], seg: 14, mat: 'gloss' }); for (const [a, b] of [[-0.05, 0.03], [0.07, -0.03], [0.01, 0.08]]) k.ball(0.045, '#8f4a32', a, 0.24, b, { seg: 9 }); k.ball(0.04, '#4fae66', 0.02, 0.27, -0.01, { s: [1.6, 0.4, 1], seg: 8 }); },
  empty(k) { plate(k); },
  fork(k) { k.box(0.022, 0.3, 0.014, '#f4f6fb', 0, -0.3, 0, { mat: 'gloss', round: 0 }); k.box(0.075, 0.03, 0.014, '#f4f6fb', 0, -0.33, 0, { mat: 'gloss', round: 0 }); for (const x of [-0.03, 0, 0.03]) k.box(0.014, 0.1, 0.012, '#f4f6fb', x, -0.42, 0, { mat: 'gloss', round: 0 }); },
  clothes(k) { k.box(0.78, 0.3, 0.5, '#e8c39a', 0, -0.05, 0, { round: 0.08 }); for (let i = 0; i < 5; i++) k.box(0.8, 0.02, 0.52, '#c99a6c', 0, 0 + i * 0.05, 0, { round: 0 }); [['#ff9fc8', -0.18], ['#fff4fa', 0.03], ['#9fd8f2', 0.2]].forEach(([c, x], i) => k.box(0.22, 0.14 + i * 0.03, 0.4, c, x, 0.22, 0, { round: 0.05, mat: 'cloth' })); },
  skates(k) { for (const s of [-1, 1]) { const x = s * 0.15; k.box(0.18, 0.26, 0.17, '#ffffff', x, 0.12, -0.06, { round: 0.04 }); k.box(0.18, 0.13, 0.36, '#ffffff', x, 0.05, 0.03, { round: 0.05 }); k.box(0.17, 0.035, 0.36, '#7a4f8f', x, 0.02, 0.03); for (let i = 0; i < 3; i++) k.box(0.12, 0.018, 0.02, '#ff8fd0', x, 0.2 + i * 0.05, 0.035); k.box(0.02, 0.03, 0.42, '#e2f7ff', x, -0.06, 0.03, { mat: 'metal', round: 0 }); for (const z of [-0.08, 0.14]) k.box(0.022, 0.07, 0.04, '#e2f7ff', x, -0.04, z, { mat: 'metal', round: 0 }); } },
  book(k) { k.box(0.34, 0.07, 0.46, '#4f68c8', 0, 0, 0, { round: 0.02 }); k.box(0.31, 0.05, 0.44, '#fff6e4', 0.015, 0.012, 0, { round: 0 }); },
};
// `bare` leaves out the plate, so that the food can get smaller on it
export const item = (kind, bare) => { const k = new Kit(); MAKE[kind](k, bare); const g = k.build({ cast: false }); g.name = kind; return g; };
export { egg };

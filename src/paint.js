// Pictures drawn in the browser: signs, windows, the city and the ice.
import * as THREE from 'three';
import { rng, tone, shade } from './kit.js';

export const FONT = 'Consolas, "Cascadia Code Variable", monospace';
// In the rooms, a picture is painted again with the shades of baby blue.
let table; const recolor = (x, w, h) => { table ??= Array.from({ length: 256 }, (_, i) => shade(i / 255)); const d = x.getImageData(0, 0, w, h), a = d.data; for (let i = 0; i < a.length; i += 4) if (a[i + 3]) { const s = table[(a[i] * 77 + a[i + 1] * 151 + a[i + 2] * 28) >> 8]; a[i] = s[0]; a[i + 1] = s[1]; a[i + 2] = s[2]; } x.putImageData(d, 0, 0); };
export function paint(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); if (tone.map) recolor(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export const picture = (map, w, h, power = 1, more = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color: new THREE.Color(power, power, power), ...more }));
const fall = (x, h, list) => { const g = x.createLinearGradient(0, 0, 0, h); list.forEach((c, i) => g.addColorStop(i / (list.length - 1), c)); return g; };

// A soft round patch of coloured light, much cheaper than a real lamp.
const soft = paint(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(255,255,255,${(1 - i / 8) ** 2.2})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
export function wash(scene, color, w, h, [x, y, z], [rx, ry] = [0, 0], power = 0.5) { const m = picture(soft, w, h, 1, { blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }); m.material.color.set(color); if (tone.map) tone.map(m.material.color, 'lamp'); m.material.color.multiplyScalar(power); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.renderOrder = 3; scene.add(m); return m; }

// The big neon sign over the shop front.
export const neonName = (rows) => paint(1400, 250, (x, w, h) => {
  x.fillStyle = '#241c5c'; x.fillRect(0, 0, w, h); x.lineWidth = 7; x.lineJoin = 'round'; const box = (d, c) => { x.strokeStyle = c; x.shadowColor = c; x.shadowBlur = 26; x.strokeRect(d, d, w - 2 * d, h - 2 * d); };
  box(14, '#ffd9f4'); for (let i = 0; i < 4; i++) { x.strokeStyle = x.shadowColor = '#35e3ff'; x.shadowBlur = 18; x.lineWidth = 5; for (const y of [36 + i * 13, h - 36 - i * 13]) { x.beginPath(); x.moveTo(40 + i * 16, y); x.lineTo(w - 40 - i * 16, y); x.stroke(); } }
  const text = rows.join(' '); x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 150; do x.font = `800 ${s--}px ${FONT}`; while (x.measureText(text).width > w - 130); x.fillStyle = '#2a1a5e'; x.fillRect(96, 78, w - 192, h - 156); x.lineWidth = 15; x.strokeStyle = '#ff3fb0'; x.shadowColor = '#ff3fb0'; x.shadowBlur = 40; x.strokeText(text, w / 2, h / 2 + 6); x.shadowBlur = 0; x.lineWidth = 4; x.strokeStyle = '#ffd3ef'; x.strokeText(text, w / 2, h / 2 + 6); x.fillStyle = '#6b1f78'; x.fillText(text, w / 2, h / 2 + 6);
});
// A board on the sign post. dir: -1 points left, 1 points right, 0 is a plain board.
export const arrow = (text, color, dir) => paint(512, 150, (x, w, h) => {
  const shape = (d) => { const a = dir < 0 ? 70 : d, b = dir > 0 ? w - 70 : w - d; x.beginPath(); x.moveTo(a, d); x.lineTo(b, d); if (dir > 0) x.lineTo(w - d * 1.4, h / 2); x.lineTo(b, h - d); x.lineTo(a, h - d); if (dir < 0) x.lineTo(d * 1.4, h / 2); x.closePath(); x.fill(); };
  x.clearRect(0, 0, w, h); x.fillStyle = '#1c1430'; shape(1); x.fillStyle = color; shape(15); x.fillStyle = '#170c26'; x.font = `800 52px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2 + dir * -8, h / 2 + 4, w - 120);
});
// Looking in from the street: a warm room with shelves, lamps and plants.
export const lookIn = (kind, w = 700, h = 460) => paint(w, h, (x) => {
  const r = rng(kind * 13 + 5); x.fillStyle = fall(x, h, kind === 1 ? ['#ffb3a6', '#ffc79a', '#ff9f8f'] : kind === 3 ? ['#ffc3a0', '#ffb0b8', '#c98ad0'] : ['#ffcf83', '#ffdf9f', '#f6a25c']); x.fillRect(0, 0, w, h);
  const lamp = (a, b, q, c = '255,250,215') => { const g = x.createRadialGradient(a, b, 0, a, b, q); g.addColorStop(0, `rgba(${c},.95)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, w, h); };
  if (kind === 0) { // the kitchen
    x.fillStyle = '#d98a55'; x.fillRect(0, h * 0.66, w, h * 0.34); x.fillStyle = '#a95d47'; for (let i = 0; i < 7; i++) x.fillRect(i * w / 7 + 3, h * 0.7, w / 7 - 6, h * 0.3); x.fillStyle = '#fff0cf'; x.fillRect(0, h * 0.64, w, 10);
    x.fillStyle = '#b8684e'; for (const y of [0.22, 0.42]) { x.fillRect(w * 0.08, h * y, w * 0.55, 8); for (let i = 0; i < 13; i++) { x.fillStyle = ['#ff8fb3', '#fff3dc', '#7fd6c8', '#a78be8', '#e8624f'][i % 5]; const q = 14 + r() * 26; x.fillRect(w * (0.09 + i * 0.041), h * y - q, 15, q); } x.fillStyle = '#b8684e'; }
    x.fillStyle = '#efe6f4'; x.fillRect(w * 0.76, h * 0.22, w * 0.15, h * 0.62); x.fillStyle = '#6d4a68'; x.fillRect(w * 0.775, h * 0.32, 5, 50); x.fillStyle = '#7a3a4a'; x.fillRect(w * 0.42, h * 0.56, 60, 36); for (const a of [0.25, 0.5]) { x.strokeStyle = '#7a3a4a'; x.lineWidth = 4; x.beginPath(); x.moveTo(w * a, 0); x.lineTo(w * a, h * 0.1); x.stroke(); lamp(w * a, h * 0.13, 110); }
  } else if (kind === 1) { // upstairs, the bed and the shelves
    x.fillStyle = '#ffe9dc'; x.fillRect(0, h * 0.24, w * 0.7, 9); for (let i = 0; i < 15; i++) { x.fillStyle = ['#ff7fae', '#fff', '#8fd8e8', '#b89bf0'][i % 4]; const q = 20 + r() * 34; x.fillRect(w * (0.03 + i * 0.044), h * 0.24 - q, 18, q); }
    x.fillStyle = '#c9577f'; x.beginPath(); x.roundRect(w * 0.12, h * 0.62, w * 0.6, h * 0.5, 40); x.fill(); x.fillStyle = '#ffe3ee'; for (const a of [0.17, 0.35]) { x.beginPath(); x.roundRect(w * a, h * 0.5, w * 0.16, h * 0.17, 24); x.fill(); } x.fillStyle = '#d96a86'; for (let i = 0; i < 6; i++) x.fillRect(w * 0.82 + i * 21, 0, 15, h); lamp(w * 0.76, h * 0.38, 150);
  } else if (kind === 3) { // the music room
    x.fillStyle = '#7a4a9c'; x.fillRect(0, h * 0.7, w, h * 0.3); lamp(w * 0.72, h * 0.3, 230); x.fillStyle = '#2a1840'; x.beginPath(); x.moveTo(w * 0.16, h * 0.62); x.lineTo(w * 0.72, h * 0.62); x.lineTo(w * 0.66, h * 0.2); x.quadraticCurveTo(w * 0.4, h * 0.3, w * 0.18, h * 0.5); x.fill(); x.fillRect(w * 0.14, h * 0.6, w * 0.62, h * 0.1); for (const a of [0.2, 0.45, 0.7]) x.fillRect(w * a, h * 0.68, 12, h * 0.3); x.fillStyle = '#fff'; x.fillRect(w * 0.62, h * 0.635, w * 0.12, 8);
  } else { x.fillStyle = '#c0745a'; x.fillRect(w * 0.1, h * 0.55, w * 0.8, h * 0.45); lamp(w * 0.5, h * 0.3, 260); }
  x.fillStyle = 'rgba(46,96,74,.9)'; for (let j = 0; j < 3; j++) { const a = w * (0.03 + j * 0.44); for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(a + r() * 50, h * 0.93 - r() * 90, 9, 27, r() * 3, 0, 7); x.fill(); } }
});
// Towers with lit windows. `sky` paints the night behind them, otherwise it stays clear.
export const city = (w, h, { sky, seed = 4, low = 0.6, tall = 0.5 } = {}) => paint(w, h, (x) => {
  const r = rng(seed); if (sky) { x.fillStyle = fall(x, h, sky); x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(255,240,255,${r() * 0.8})`; const q = 1 + r() * 1.8; x.fillRect(r() * w, r() * h * 0.55, q, q); } }
  for (const [n, base, c, k] of [[26, low, '#2b2c74', 0.4], [19, low + 0.12, '#22205c', 0.7], [14, low + 0.24, '#191546', 1]]) for (let i = 0; i < n; i++) {
    const bw = w / n + r() * 22, bx = (i / n) * w - 8, by = h * (base - r() ** 2 * tall); x.fillStyle = c; x.fillRect(bx, by, bw, h); if (r() > 0.75) x.fillRect(bx + bw / 2 - 2, by - 34, 4, 34);
    for (let a = bx + 5; a < bx + bw - 6; a += 9) for (let b = by + 9; b < h; b += 12) if (r() < 0.34) { x.fillStyle = [`rgba(255,196,120,${k * (0.3 + r() * 0.7)})`, `rgba(255,120,200,${k * r()})`, `rgba(110,225,255,${k * r()})`][Math.floor(r() * 3)]; x.fillRect(a, b, 4, 5); }
  }
});
export const ice = () => paint(1024, 1024, (x, w, h) => {
  const r = rng(31); x.fillStyle = '#9fd3f2'; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const a = r() * w, b = r() * h, q = 40 + r() * 150, g = x.createRadialGradient(a, b, 0, a, b, q); g.addColorStop(0, i % 3 ? 'rgba(235,250,255,.35)' : 'rgba(70,130,210,.3)'); g.addColorStop(1, 'rgba(160,210,240,0)'); x.fillStyle = g; x.fillRect(a - q, b - q, q * 2, q * 2); }
  const crack = (a, b, t, len, wide) => { x.strokeStyle = `rgba(248,254,255,${0.35 + wide * 0.18})`; x.lineWidth = wide; x.beginPath(); x.moveTo(a, b); for (let i = 0; i < len; i++) { t += (r() - 0.5) * 0.7; a += Math.cos(t) * 22; b += Math.sin(t) * 22; x.lineTo(a, b); if (wide > 1 && r() < 0.16) { x.stroke(); crack(a, b, t + (r() - 0.5) * 2, len / 2, wide * 0.6); x.beginPath(); x.moveTo(a, b); x.lineWidth = wide; } } x.stroke(); };
  for (let i = 0; i < 15; i++) crack(r() * w, r() * h, r() * 6.3, 18, 1 + r() * 2.2); for (let i = 0; i < 220; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.5})`; x.beginPath(); x.arc(r() * w, r() * h, r() * 3, 0, 7); x.fill(); }
});

// The northern lights over snowy hills, as the windows show them.
// What the rooms see through their windows: the dark, falling snow, and the lake with its snow.
export const lights = (w, h, seed = 5) => paint(w, h, (x) => {
  const r = rng(seed); x.fillStyle = fall(x, h, ['#04040f', '#090a24', '#141543', '#23245f']); x.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { const q = 0.8 + r() ** 4 * 4; x.fillStyle = `rgba(225,232,255,${0.15 + r() * 0.6})`; x.beginPath(); x.arc(r() * w, r() * h * 0.8, q, 0, 7); x.fill(); }
  const g = x.createLinearGradient(0, h * 0.74, 0, h * 0.9); g.addColorStop(0, '#2f5fae'); g.addColorStop(1, '#6fa4e6'); for (const [b, c, k] of [[0.7, '#5b66b4', 0.025], [0.755, g, 0.004], [0.87, '#a9b6ee', 0.03], [0.93, '#d3dcff', 0.03]]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= w; i += 8) x.lineTo(i, h * (b + Math.sin(i / w * 9 + b * 30) * k + Math.sin(i / w * 23 + b * 12) * k * 0.4)); x.lineTo(w, h); x.fill(); }
});
// Wood laid in a zigzag.
export const herring = (tones = ['#c08a62', '#b57c56', '#cf9b70', '#a96f4d']) => paint(1024, 1024, (x) => {
  // 4 by 16 planks make one square, so the picture repeats without a seam
  const L = 256, B = 64, S = Math.SQRT1_2, size = L * S * 8, r = rng(4), pick = Array.from({ length: 128 }, () => r()); x.scale(1024 / size, 1024 / size); x.fillStyle = '#7d4c35'; x.fillRect(0, 0, size, size);
  const plank = (a, b, q, n) => { x.save(); x.translate(a, b); x.rotate(q); x.fillStyle = tones[Math.floor(pick[n] * 4)]; x.fillRect(1.5, 1.5, L - 3, B - 3); for (let i = 0; i < 10; i++) { const u = (pick[n] * 97 + i * 0.37) % 1, v = (pick[n] * 53 + i * 0.61) % 1; x.fillStyle = `rgba(80,40,22,${u * 0.14})`; x.fillRect(4 + u * 90, 4 + v * (B - 10), 60 + v * 100, 1.5); } x.restore(); };
  for (let j = -10; j < 30; j++) for (let i = -2; i < 6; i++) { const a = i * L * S * 2, b = j * B / S, n = (((i + 4) % 4) * 16 + ((j + 16) % 16)) * 2; plank(a, b, Math.PI / 4, n); plank(a + L * S * 2, b, (Math.PI / 4) * 3, n + 1); }
});

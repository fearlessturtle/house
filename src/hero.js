// The rider: a pixel girl with twin tails and a cat-ear headset, built from small cubes.
// Each part is described by a function that says which cube has which colour.
// Her joints are moved by a little code in pose().
import * as THREE from 'three';
import { item } from './food.js';

const V = 0.055, INK = '#241640', INK2 = '#33205a', SKIN = '#ffdccb', HAIR = ['#b78cff', '#c79bf6', '#dd8fe6', '#ff86cf'], PINK = '#ff6fc0', CYAN = '#6fe6ff', WHITE = '#fff2fa', SHOE = '#f3e4f6';
// '!' before a colour makes the cube glow, '~' makes it see-through light
const FACES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((n) => { const u = [n[1], n[2], n[0]], w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]; return { n, q: [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].map(([a, b]) => n.map((v, i) => (v + a * u[i] + b * w[i]) / 2)) }; });

const FRINGE = [6, 5, 6, 5, 6, 4, 0], FACE = 5; // how low the hair hangs, from the middle outwards; the layer of the face

// Her makeup. Every kind has its own place on the face, and a brush only colours the place it belongs to.
// Every copy of her shares it, and the browser remembers it.
export const makeup = (() => {
  const Q = 4, w = 10 * Q, h = 10 * Q, canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; const x = canvas.getContext('2d'), texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.magFilter = texture.minFilter = THREE.NearestFilter; texture.generateMipmaps = false;
  const skin = (a, b) => { const i = Math.floor(a / Q) - 5, j = 9 - Math.floor(b / Q), s = i < 0 ? -1 - i : i; return a >= 0 && b >= 0 && a < w && b < h && s < 5 && j < FRINGE[s] + 3 && !(j === 0 && s > 3); };
  // a place: [pixel x, pixel y, strength], drawn for her left side and mirrored for the other
  const oval = (cx, cy, rx, ry) => { const out = []; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) { const d = Math.hypot((a + 0.5 - cx) / rx, (b + 0.5 - cy) / ry); if (d < 1) out.push([a, b, 0.85 * (1 - d * d * 0.75)]); } return out; }, box = (a0, b0, a1, b1, k) => { const out = []; for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) out.push([a, b, k]); return out; };
  const left = {
    blush: { at: [34, 29.5], near: 8, px: oval(34.2, 29.6, 5.6, 3.2) }, shadow: { at: [33.5, 13], near: 11, px: [...box(27, 5, 39, 7, 0.75), ...box(27, 8, 39, 9, 0.95), ...box(26, 9, 27, 13, 0.55)] },
    liner: { at: [33.5, 16], near: 11, px: [...box(28, 10, 39, 11, 1), ...box(28, 24, 38, 24, 1), ...box(26, 11, 27, 11, 1), ...box(39, 22, 39, 23, 1)] }, glitter: { at: [33.5, 20], near: 14, px: [[30, 26], [33, 28], [36, 26], [38, 29], [35, 30], [28, 28], [31, 30], [29, 7], [37, 6], [26, 12]].map(([a, b], i) => [a, b, 1, i]) },
  }, places = [{ kind: 'lipstick', at: [20, 34], near: 8, px: box(16, 32, 23, 35, 1) }];
  for (const [kind, p] of Object.entries(left)) places.push({ kind, ...p }, { kind, near: p.near, at: [w - p.at[0], p.at[1]], px: p.px.map(([a, b, ...r]) => [w - 1 - a, b, ...r]) });
  for (const p of places) { p.px = p.px.filter(([a, b]) => skin(a, b)); p.c = null; p.k = 0; }
  const order = ['blush', 'shadow', 'liner', 'lipstick', 'glitter'].flatMap((kind) => places.filter((p) => p.kind === kind));
  function draw() {
    x.clearRect(0, 0, w, h); for (const p of order) if (p.k > 0) for (const [a, b, s, i] of p.px) { if (p.kind === 'glitter' && i / p.px.length > p.k) continue; x.globalAlpha = s * (p.kind === 'glitter' ? 1 : p.k); x.fillStyle = p.kind === 'glitter' ? ['#fff6c8', '#ffe08a', '#ffffff'][i % 3] : p.c; x.fillRect(a, b, 1, 1); }
    const lips = places[0]; if (lips.k > 0.6) { x.globalAlpha = 0.5; x.fillStyle = '#ffffff'; x.fillRect(21, 34, 2, 1); x.globalAlpha = 0.25; x.fillStyle = '#3a0a28'; x.fillRect(16, 33, 8, 1); } x.globalAlpha = 1; texture.needsUpdate = true;
  }
  try { localStorage.removeItem('makeup'); const old = JSON.parse(localStorage.getItem('makeup2')); if (Array.isArray(old)) old.forEach(([c, k], i) => { if (places[i] && /^#[0-9a-f]{6}$/i.test(c) && k > 0) { places[i].c = c; places[i].k = Math.min(1, +k); } }); draw(); } catch { /* private window */ }
  const far = (p, at) => Math.hypot(p.at[0] - at.x, p.at[1] - at.y) - p.near;
  return {
    w, h, canvas, texture, places,
    // one touch of the brush; it answers if anything changed
    touch(tool, at) {
      if (tool.kind === 'wipe') { const p = places.filter((q) => q.k > 0 && far(q, at) < 0).sort((a, b) => far(a, at) - far(b, at)); if (!p.length) return false; for (const q of p) q.k = Math.max(0, q.k - 0.25); draw(); return true; }
      const p = places.filter((q) => q.kind === tool.kind && far(q, at) < 0).sort((a, b) => far(a, at) - far(b, at))[0]; if (!p) return false; if (p.c !== tool.c) { p.c = tool.c; p.k = 0; } if (p.k >= 1) return false; p.k = Math.min(1, p.k + (p.k ? 0.12 : 0.5)); draw(); return true;
    },
    save() { try { localStorage.setItem('makeup2', JSON.stringify(places.map((p) => [p.c, p.k]))); } catch { /* private window */ } },
  };
})();

export const BITE = 1.5; // seconds for one bite
export function makeHero(night) {
  const solid = new THREE.ShaderMaterial({ uniforms: { uNight: night }, vertexColors: true, vertexShader: 'varying vec3 vC,vN,vV; void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vC,vN,vV; uniform float uNight; void main(){ vec3 n=normalize(vN); float l=dot(n,normalize(vec3(-.45,.75,.5))); vec3 o=vC*mix(mix(vec3(.66,.58,.82),vec3(.50,.42,.82),uNight),vec3(1.04,1.,1.04),smoothstep(-.5,.75,l)); float rim=1.-clamp(dot(n,normalize(vV)),0.,1.); o+=mix(vec3(1.,.3,.8),vec3(.25,.8,1.),step(0.,n.x))*rim*rim*rim*uNight*.4; gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}` });
  const mats = { solid, glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.3, 1.3, 1.3) }), sheer: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }) };

  // a joint is a group with cubes from (x0,y0,z0) to (x1,y1,z1), counted in cubes
  const joint = (parent, x, y, z, [x0, y0, z0, x1, y1, z1], paint) => {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const cells = new Map(), out = {}, c = new THREE.Color();
    for (let i = x0; i < x1; i++) for (let j = y0; j < y1; j++) for (let k = z0; k < z1; k++) { const v = paint(i, j, k); if (v) cells.set(i + ',' + j + ',' + k, v); }
    for (const [key, v] of cells) {
      const [i, j, k] = key.split(',').map(Number), kind = v[0] === '!' ? 'glow' : v[0] === '~' ? 'sheer' : 'solid', o = (out[kind] ??= { p: [], n: [], c: [] }); c.set(kind === 'solid' ? v : v.slice(1)); if (kind === 'solid') c.multiplyScalar(1 - (((i * 73) ^ (j * 151) ^ (k * 283)) & 7) * 0.011);
      for (const f of FACES) { const by = cells.get(i + f.n[0] + ',' + (j + f.n[1]) + ',' + (k + f.n[2])); if (by && by[0] !== '~') continue; for (const q of f.q) { o.p.push((i + 0.5 + q[0]) * V, (j + 0.5 + q[1]) * V, (k + 0.5 + q[2]) * V); o.n.push(...f.n); o.c.push(c.r, c.g, c.b); } }
    }
    for (const kind in out) { const geo = new THREE.BufferGeometry(); for (const [n, a] of [['position', 'p'], ['normal', 'n'], ['color', 'c']]) geo.setAttribute(n, new THREE.Float32BufferAttribute(out[kind][a], 3)); const m = new THREE.Mesh(geo, mats[kind]); m.frustumCulled = false; if (kind === 'sheer') m.renderOrder = 4; g.add(m); }
    return g;
  };
  const mid = (i) => i + 0.5, side = (i) => (i < 0 ? -1 - i : i); // side() counts from the middle outwards

  const root = new THREE.Group();
  const hips = joint(root, 0, 0.98, 0, [0, 0, 0, 0, 0, 0], () => null), skirt = joint(hips, 0, 0, 0, [-9, -5, -8, 9, 3, 8], (i, j, k) => { // a pleated skirt with a line of light
    const r = Math.max(Math.abs(mid(i)), Math.abs(mid(k)) * 1.12), w = 3.6 + (2 - j) * 0.55; if (r > w || (j < 0 && r < w - 1.7)) return; if (j === 2) return WHITE; if (j === -5) return '!' + CYAN; return (side(i) + side(k)) % 3 ? '#ff9ed6' : '#ff78c4';
  });
  const chest = joint(hips, 0, 0.13, 0, [-5, 0, -4, 5, 10, 4], (i, j, k) => {
    const s = side(i), w = j < 2 ? 3 : 4; if (s >= w || k < -3 || k > 2 || (j > 7 && s > 2)) return; if (j > 8) return s < 2 && k > -2 && k < 2 ? SKIN : undefined; if (j === 8) return WHITE;
    if (k === 2) { if (j === 7 && s === 0) return '!' + CYAN; if ((j === 7 && s < 3) || (j === 6 && s > 0 && s < 3)) return PINK; if (s === 0) return '!' + PINK; } if (j === 0) return '!' + PINK; return j % 3 ? INK : INK2;
  });
  const wings = joint(chest, 0, 0, 0, [-14, 0, -6, 14, 10, -3], (i, j, k) => { const s = side(i), row = ['...000...', '..00000..', '.0000000.', '00000000.', '.00000...', '..000....', '...0.....'][8 - j]; if (k === -5 && s > 1 && s < 11 && row?.[s - 2] === '0') return s % 3 ? '~#ff8fd6' : '~#8fdcff'; });
  const head = joint(chest, 0, 0.56, 0, [-9, 0, -7, 9, 18, 7], (i, j, k) => {
    const s = side(i);
    if (s > 6 || j > 12 || k < -6 || k > FACE) return; const edge = (s > 5) + (j > 11 || j < 1) + (k > FACE - 1 || k < -5); if (edge > 1 || (j === 0 && (s > 3 || k < -2))) return; const hair = HAIR[j > 9 ? 0 : (i * 7 + j * 3) % 5 ? 0 : 1];
    if (k === FACE) return j >= FRINGE[s] + 3 ? (j === 11 && s < 3 ? '#d9bcff' : hair) : s === 5 ? hair : SKIN; if (s > 4 || j > 9 || k < 1) return hair; return SKIN;
  });
  const headset = joint(head, 0, 0, 0, [-9, 0, -7, 9, 18, 7], (i, j, k) => {
    const s = side(i);
    // headset: a band, two cups and cat ears
    if (s === 7 && j > 3 && j < 9 && k > -3 && k < 3) return k === 0 && j === 6 ? '!' + CYAN : WHITE; if (s === 8 && j > 4 && j < 8 && k > -2 && k < 2) return '!' + CYAN; if (k === -1 || k === 0) { if ((s === 7 && j < 12 && j > 3) || (j === 13 && s < 6) || (j === 12 && s === 6)) return WHITE; const e = j - 13; if (e > 0 && e < 5 && s >= 2 + Math.floor(e / 2) && s <= 6 - Math.ceil(e / 2)) return k === 0 && s === 4 && e < 4 ? '!' + PINK : WHITE; }
  });
  // the face is one flat layer of pixels, open or shut
  const EYES = { open: ['.AAA', '.WPA', '.WPP', '.PPP', '.QQ.'], shut: ['....', '....', '....', 'A..A', '.AA.'] }, INKS = { A: '#2a1140', W: '#ffffff', P: '#7a35e8', Q: '#ff86d8' };
  const face = (rows, extra) => joint(head, 0, 0, 0.004, [-7, 0, FACE, 7, 9, FACE + 1], (i, j) => { const s = side(i), row = rows[7 - j]; if (s > 0 && s < 5 && row) { const c = INKS[row[s - 1]]; if (c) return c; } if (j === 2 && s > 2 && s < 5) return '#ffa3b8'; if (extra && j === 1 && s < 1) return '#d0527c'; });
  const open = face(EYES.open, true), shut = face(EYES.shut, true); shut.visible = false;

  const paint = new THREE.Mesh(new THREE.PlaneGeometry(10 * V, 10 * V), new THREE.ShaderMaterial({ uniforms: { uNight: night, uMap: { value: makeup.texture } }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform sampler2D uMap; uniform float uNight; void main(){ vec4 c=texture2D(uMap,v); if(c.a<.02) discard; gl_FragColor=vec4(c.rgb*mix(1.,.86,uNight),c.a);\n#include <colorspace_fragment>\n}' })); paint.position.set(0, 5 * V, (FACE + 1) * V + 0.014); paint.frustumCulled = false; head.add(paint);

  const near = (pts, p) => { let best = 9, at = 0; for (let n = 0; n < pts.length - 1; n++) { const [a, b] = [pts[n], pts[n + 1]], d = b.map((v, m) => v - a[m]), u = THREE.MathUtils.clamp(p.reduce((q, v, m) => q + (v - a[m]) * d[m], 0) / d.reduce((q, v) => q + v * v, 0), 0, 1), l = Math.hypot(...p.map((v, m) => v - a[m] - d[m] * u)); if (l < best) { best = l; at = (n + u) / (pts.length - 1); } } return [best, at]; };
  const tails = [-1, 1].map((s) => joint(head, s * 0.33, 0.52, -0.1, [-12, -25, -7, 12, 4, 5], (i, j, k) => {
    const p = [mid(i) * s, mid(j), mid(k)]; if (Math.abs(p[0] - 1) < 2 && Math.abs(p[1]) < 1 && Math.abs(p[2]) < 2) return '!' + CYAN; const [d, u] = near([[1, 0, 0], [4.5, -1, -1], [6.5, -7, -2], [6, -14, -2], [8, -22, -3]], p); if (d > 2.7 * (1 - u * u * 0.8)) return; const dither = ((i + j + k) & 1) * 0.12; return HAIR[Math.min(3, Math.floor((u + dither) * 4))];
  }));
  const arms = [-1, 1].map((s) => {
    const up = joint(chest, s * 0.275, 0.39, 0, [-2, -5, -2, 2, 2, 2], (i, j, k) => (j === -3 ? '!' + PINK : j > 0 && (i === -2 || i === 1) && (k === -2 || k === 1) ? undefined : INK));
    return { up, low: joint(up, 0, -0.28, 0, [-2, -7, -2, 2, 0, 2], (i, j, k) => (j > -5 ? (j === -4 ? '!' + CYAN : INK2) : i > -2 && k > -2 ? SKIN : undefined)) };
  });
  const legs = [-1, 1].map((s) => {
    const up = joint(hips, s * 0.12, -0.04, 0, [-2, -8, -2, 2, 0, 2], (i, j) => (j > -5 ? SKIN : j === -5 ? '!' + PINK : INK));
    return { up, low: joint(up, 0, -0.43, 0, [-2, -10, -2, 2, 0, 4], (i, j, k) => { if (j === -10) return '!' + PINK; if (j < -7) return SHOE; if (k > 1) return; return j < -4 ? WHITE : j === -4 ? '!' + CYAN : INK; }) };
  });

  // Winter clothes, all baby blue and white: a plush jacket that is open over a dress with a fur hem, a long scarf, earmuffs, mittens,
  // Net tights, leg warmers and white figure skates. Small things (bows, pompoms, wool) are built from cubes of half the size.
  const fur = (i, j, k) => ((i * 31 + j * 57 + k * 91) & 3) !== 0, tuft = (set, i, j, k) => set[(((i * 13) ^ (j * 7) ^ (k * 29)) >>> 0) % 3], PLUSH = ['#86b0e6', '#96bfef', '#78a3db'], SNOW = ['#f6f1f6', '#ebe4ee', '#fdfafd'], BLUSH = ['#fbe0e4', '#f4d0d8', '#fdebee'], DRESS = ['#6aabea', '#78b5f0', '#5f9fe2'], SATIN = '#d6ecff', MITT = ['#fffaf0', '#fff4e6', '#f7ecde'];
  const fine = (parent, box, paint, wide = 1) => { const g = joint(parent, 0, 0, 0, box, paint); g.scale.set(0.5 * wide, 0.5, 0.5 * wide); return g; }, round = (i, k) => Math.max(Math.abs(mid(i)), Math.abs(mid(k)));
  // a bow at [x, y, z] with two ribbons, and a pompom at the end of each: [x, y, z, radius]
  const pompom = (list, i, j, k) => list.some(([x, y, z, r]) => Math.hypot(mid(i) - x, mid(j) - y, mid(k) - z) < r + (fur(i, j, k) ? 0.35 : -0.1)), bow = ([x, y, z], long, i, j, k) => { const a = Math.abs(mid(i) - x), b = mid(j) - y; if (k !== z && !(k === z + 1 && a < 1 && Math.abs(b) < 1)) return false; return (a < 4 && Math.abs(b) < 0.7 + a * 0.55) || (b < 0 && b > -long && a > 0.6 && a < 1.8); };
  const NECK = [[-9, 14, 11], [9, 14, 11]], HEM = [[-7, -4, 15], [7, -4, 15]], front = [[-10, 5.5, 12.5, 1.9], [-8, 2.5, 13, 1.9], [8, 5.5, 12.5, 1.9], [10, 2.5, 13, 1.9], [-3.4, 6, 8.6, 1.7], [-0.6, 5, 8.8, 1.7]], round12 = Array.from({ length: 14 }, (_, n) => { const a = (n / 14) * Math.PI * 2 + 0.22, x = Math.sin(a), z = Math.cos(a), r = 17 / Math.max(Math.abs(x), Math.abs(z) * 1.12); return [x * r, -9.6, z * r, 1.7]; });
  const winter = [
    // the jacket: short, open in the middle, with a thick collar of fur
    joint(chest, 0, 0, 0, [-8, 0, -7, 8, 12, 7], (i, j, k) => { const s = side(i), r = Math.max(mid(s), Math.abs(k + 0.5) + 0.6), gap = k > 0 && s < (j > 7 ? 3 : 2); if (gap) return; if (j > 7) return r < 6.8 && r > 3 && (j < 10 || r > 4) && (r < 5.6 || fur(i, j, k)) ? tuft(BLUSH, i, j, k) : undefined; if (r > 6 || r < 3.6 || (r > 5.6 && !fur(i, j, k))) return; if (k > 3 && s === 2) return '#dfe9f5'; return tuft(PLUSH, i, j, k); }),
    (() => { const g = joint(chest, 0, 0, 0, [-4, 0, -3, 4, 8, 3], (i, j, k) => (j === 7 ? (fur(i, j, k) ? '#ffffff' : '#fdeef3') : tuft(DRESS, i, j, k))); g.scale.set(1.07, 1, 1.09); return g; })(),
    joint(hips, 0, 0, 0, [-11, -5, -10, 11, 4, 10], (i, j, k) => { const r = Math.max(Math.abs(mid(i)), Math.abs(mid(k)) * 1.12), low = j < -1, w = 4.7 + (2 - j) * 0.45 + (low ? 0.7 : 0); if (j < -3) return r < w + (fur(i, j, k) ? 1 : 0) && r > w - 2.2 ? tuft(SNOW, i, j, k) : undefined; if (r > w || r < w - 1.9) return; if (j === -1) return (i + k) & 1 ? '#ffffff' : '#dcecfb'; return (side(i) + side(k)) % 3 ? tuft(DRESS, i, j, k) : '#5490d2'; }),
    fine(hips, [-22, -17, -20, 22, 0, 20], (i, j, k) => (HEM.some((b) => bow(b, 3, i, j, k)) ? SATIN : pompom(round12, i, j, k) ? '#ffffff' : undefined)),
    // the scarf goes round her neck and hangs down on one side; and the bows of the jacket and the dress
    fine(chest, [-12, -18, -10, 13, 22, 17], (i, j, k) => {
      if (j > 14 && j < 20) { const r = Math.max(Math.abs(mid(i)) * 0.95, Math.abs(k + 0.5)); if (r > 4.6 && r < 7.4) return (i + k + 40) % 3 ? '#4f86c8' : '#4176b8'; }
      const out = 11 + Math.floor(Math.max(0, 2 - j) / 4.5) + (j > 12 ? Math.floor((12 - j) / 1.6) : 0); if (i > 0 && i < 7 && j < 17 && j > -14 && (k === out || k === out + 1)) return j < -9 ? (i % 2 ? '#4f86c8' : undefined) : i % 2 ? '#4f86c8' : j % 2 ? '#4176b8' : '#487ec0';
      if (NECK.some((b) => bow(b, 9, i, j, k)) || bow([-2, 12, 7], 6, i, j, k)) return SATIN; if (pompom(front, i, j, k)) return '#ffffff'; }),
    joint(head, 0, 0, 0, [-12, 1, -5, 12, 16, 5], (i, j, k) => { const s = side(i), d = Math.hypot((mid(s) - 8.4) * 1.25, mid(j) - 6.2, k + 0.5); if (s > 5 && d < 3.7 + (fur(i, j, k) ? 0.4 : -0.2)) return tuft(SNOW, i, j, k); if (k < -2 || k > 1) return; if ((j > 8 && j < 13 && s === 7) || (j === 13 && s > 4 && s < 8) || (j === 14 && s < 6)) return tuft(SNOW, i, j, k); }),
    ...arms.flatMap(({ up, low }) => [joint(up, 0, 0, 0, [-4, -6, -4, 4, 4, 4], (i, j, k) => { const r = round(i, k); return r < 3 || (r < 3.6 && fur(i, j, k) && j < 3) ? tuft(PLUSH, i, j, k) : undefined; }), joint(low, 0, 0, 0, [-5, -9, -5, 5, 1, 5], (i, j, k) => { const r = round(i, k); if (j < -4) return r < 2.6 && !(j === -9 && r > 2) ? tuft(MITT, i, j, k) : undefined; if (j < -1) return r < 3.6 || (r < 4.6 && fur(i, j, k) && j === -3) ? tuft(BLUSH, i, j, k) : undefined; return r < 3 ? tuft(PLUSH, i, j, k) : undefined; })]),
    // tights with a net of white thread, and leg warmers of wool
    ...legs.flatMap(({ up, low }) => { const net = (i, j, k) => { const a = i + k + 40; return (a + j + 80) % 6 === 0 || (a - j + 80) % 6 === 0 ? '#fff4f2' : '#e79aa4'; }; return [fine(up, [-4, -16, -4, 4, 0, 4], net, 1.08), fine(low, [-4, -16, -4, 4, 3, 4], net, 1.06), fine(low, [-7, -13, -7, 7, -4, 7], (i, j, k) => { const r = round(i, k); if (j > -7) return r < 5.7 ? (i + k) & 1 ? '#fff8ec' : '#f4eadb' : undefined; return r < (((j % 3) + 3) % 3 ? 6 : 5.1) ? ((i * 3 + j) & 3 ? '#97c1e8' : '#c6def2') : undefined; })]; }),
  ];
  const cover = (g, y0, y1, paint) => joint(g, 0, 0, 0, [-3, y0, -3, 3, y1, 5], paint);
  const boots = legs.map(({ low }) => cover(low, -11, -5, (i, j, k) => { if (j === -11) return k < 5 ? '#d9c3ae' : undefined; if (j < -7) return tuft(MITT, i, j, k); return k > 2 ? undefined : tuft(SNOW, i, j, k); }));
  const skates = legs.map(({ low }) => { const g = cover(low, -10, -5, (i, j, k) => { const s = side(i); if (j < -7) return j === -10 ? '#7a5648' : k === 4 && j === -8 ? undefined : k > 1 && k < 4 && j === -8 && s === 0 ? '#dfe3ea' : '#ffffff'; if (k > 2) return; return k === 2 && s === 0 && j % 2 ? '#cfd6e2' : '#ffffff'; }), metal = new THREE.MeshBasicMaterial({ color: '#e2f7ff' }); for (const [w, h, d, y, z] of [[0.022, 0.05, 0.47, -0.655, 0.07], [0.028, 0.08, 0.05, -0.6, -0.08], [0.028, 0.08, 0.05, -0.6, 0.2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), metal); m.position.set(0, y, z); g.add(m); } return g; });
  const hand = new THREE.Group(); hand.position.set(0, 0.16, 0.46); chest.add(hand); // what she carries in front of her
  const fork = item('fork'); fork.scale.setScalar(1.25); fork.visible = false; arms[1].low.add(fork);
  const wear = { winter: false, skates: false }, dress = () => { for (const m of winter) m.visible = wear.winter; for (const m of boots) m.visible = wear.winter && !wear.skates; for (const m of skates) m.visible = wear.skates; wings.visible = headset.visible = skirt.visible = !wear.winter; }; dress();

  root.scale.setScalar(1.18); let phase = 0, chew = 0, blink = 2, spinning = 0; const now = {}, sway = { x: 0, z: 0, vx: 0, vz: 0 }, last = new THREE.Vector3(), w = new THREE.Vector3(), inv = new THREE.Quaternion();
  // Poses. l and r are her two sides (her weight is on the leg that stays down). Legs: ll swing (+ is back), lz out, lk knee. Arms: la swing (- is up), lo out, le elbow.
  const REST = { hy: 0, pitch: 0, lean: 0, twist: 0, bow: 0, ll: 0, rl: 0, lz: -0.03, rz: 0.03, lk: 0.05, rk: 0.05, la: 0, ra: 0, lo: 0.16, ro: 0.16, le: -0.25, re: -0.25, fork: 0 };
  const POSES = {
    sit: { lean: -0.06, ll: -1.5, rl: -1.5, lz: -0.08, rz: 0.08, lk: 1.45, rk: 1.45, la: -0.5, ra: -0.5, le: -0.5, re: -0.5 },
    type: { lean: 0.1, ll: -1.5, rl: -1.5, lz: -0.08, rz: 0.08, lk: 1.45, rk: 1.45, la: -0.85, ra: -0.85, lo: 0.02, ro: 0.02, le: -0.7, re: -0.7 },
    listen: { lean: -0.06, ll: -1.5, rl: -1.5, lz: -0.08, rz: 0.08, lk: 1.45, rk: 1.45, la: -1.0, ra: -1.0, lo: -0.12, ro: -0.12, le: -1.0, re: -1.0, bow: 0.25 },
    lace: { lean: 0.75, ll: -1.45, rl: -1.45, lz: -0.05, rz: 0.05, lk: 1.2, rk: 1.2, la: -0.95, ra: -0.95, lo: -0.05, ro: -0.05, le: -0.2, re: -0.2, bow: 0.25 },
    lie: { ll: 0, rl: 0.06, lk: 0.05, rk: 0.12, la: -0.35, ra: -0.35, lo: 0.2, ro: 0.2, le: -1.5, re: -1.5 },
    use: { lean: 0.12, la: -1.15, ra: -0.95, lo: 0, ro: 0.05, le: -0.45, re: -0.55, bow: 0.12 },
    back: { lean: 0.2, ll: 0.1, rl: -0.25, lk: 0.35, rk: 0.45, la: 0.1, ra: 0.1, lo: 1.15, ro: 1.15, le: -0.12, re: -0.12 },
    prep: { lean: 0.42, ll: -0.55, lk: 1.05, rl: 0.85, rk: 0.35, la: 0.7, ra: 0.7, lo: 0.5, ro: 0.5, le: -0.1, re: -0.1 },
    pick: { lean: 0.5, ll: -0.6, lk: 1.15, rl: 1.05, rk: 0.05, la: -0.6, ra: 0.8, lo: 0.7, ro: 0.7, le: -0.1, re: -0.1 },
    swing: { lean: 0.05, ll: 0.05, lk: 0.1, rl: -1.35, rk: 1.05, la: -1.9, ra: -1.9, lo: 0.2, ro: 0.2, le: -0.4, re: -0.4 },
    air: { lean: 0.02, ll: 0.06, rl: -0.1, lz: 0.1, rz: -0.1, lk: 0.08, rk: 0.1, la: -1.0, ra: -1.0, lo: -0.32, ro: -0.32, le: -1.75, re: -1.75 },
    land: { lean: 0.3, rl: -0.42, rk: 0.8, ll: 1.05, lk: 0.02, lz: -0.2, la: -0.1, ra: -0.1, lo: 1.45, ro: 1.45, le: -0.05, re: -0.05, bow: -0.25 },
    spin: { rl: -0.45, rk: 1.2, rz: -0.1, la: -2.85, ra: -2.85, lo: 0.1, ro: 0.1, le: -0.35, re: -0.35, bow: -0.15 },
    sitspin: { lean: 0.55, ll: -1.75, lk: 2.15, rl: -1.4, rk: 0.02, rz: 0.12, la: -1.35, ra: -1.35, lo: 0.05, ro: 0.05, le: -0.1, re: -0.1 },
    camel: { pitch: 1.32, lean: -0.08, ll: -1.32, lk: 0.05, rl: 0.22, rk: 0.02, la: 0.1, ra: 0.1, lo: 1.35, ro: 1.35, le: 0, re: 0, bow: -0.7 },
    layback: { lean: -0.75, ll: 0.05, rl: 0.55, rk: 1.25, rz: 0.3, la: -2.5, ra: -2.5, lo: 0.55, ro: 0.55, le: -0.7, re: -0.7, bow: -0.55 },
    biellmann: { pitch: 0.3, lean: -0.62, ll: -0.3, lk: 0.03, rl: 2.45, rk: 0.75, la: -3.0, ra: -3.0, lo: 0.05, ro: 0.05, le: -0.35, re: -0.35, bow: -0.35 },
    // for the programs: arms over her head in the air, turns on one foot, an Ina Bauer, a spread eagle, a lunge, and gestures
    rippon: { lean: 0.02, ll: 0.06, rl: -0.1, lz: 0.1, rz: -0.1, lk: 0.08, rk: 0.1, la: -3.0, ra: -3.0, lo: -0.12, ro: -0.12, le: -0.15, re: -0.15, bow: -0.1 },
    twizzle: { lean: 0.05, ll: 0.02, lk: 0.06, rl: -0.25, rk: 0.95, rz: -0.12, la: -2.95, ra: -0.6, lo: 0.05, ro: -0.25, le: -0.1, re: -1.4 },
    bauer: { lean: -0.72, ll: -0.75, lk: 1.0, lz: -0.1, rl: 0.75, rk: 0.02, rz: 0.12, la: -2.6, ra: -2.3, lo: 0.5, ro: 0.8, le: -0.2, re: -0.2, bow: -0.5 },
    eagle: { lean: -0.12, lz: -0.55, rz: 0.55, lk: 0.02, rk: 0.02, la: -0.5, ra: -0.5, lo: 1.5, ro: 1.5, le: -0.1, re: -0.1, bow: -0.2 },
    lunge: { lean: 0.1, ll: -1.35, lk: 1.55, rl: 1.05, rk: 0.12, la: -2.2, ra: 0.5, lo: 0.3, ro: 0.9, le: -0.2, re: -0.1, bow: -0.2 },
    reach: { lean: -0.16, ll: 0.03, rl: 0.3, rk: 0.35, la: -2.9, ra: 0.25, lo: 0.12, ro: 0.7, le: -0.1, re: -0.2, bow: -0.4 },
    reachR: { lean: -0.16, rl: 0.03, ll: 0.3, lk: 0.35, ra: -2.9, la: 0.25, ro: 0.12, lo: 0.7, re: -0.1, le: -0.2, bow: -0.4 },
    hug: { lean: 0.2, ll: 0.02, rl: 0.22, rk: 0.3, la: -1.0, ra: -1.0, lo: -0.35, ro: -0.35, le: -1.55, re: -1.55, bow: 0.42 },
    sway: { lean: -0.05, ll: -0.1, lk: 0.3, rl: 0.55, rk: 0.1, rz: 0.4, la: -1.5, ra: -1.2, lo: 1.0, ro: 0.2, le: -0.3, re: -0.7, twist: 0.45 },
    swayR: { lean: -0.05, rl: -0.1, rk: 0.3, ll: 0.55, lk: 0.1, lz: -0.4, ra: -1.5, la: -1.2, ro: 1.0, lo: 0.2, re: -0.3, le: -0.7, twist: -0.45 },
    kneel: { lean: 0.15, ll: -1.45, lk: 1.55, rl: 0.15, rk: 1.5, la: -2.5, ra: -2.2, lo: 0.4, ro: 0.55, le: -0.3, re: -0.3, bow: -0.35 },
    fly: { pitch: 0.75, lean: 0.1, ll: 0.75, lk: 0.1, rl: 0.35, rk: 0.1, la: -0.2, ra: -0.2, lo: 1.45, ro: 1.45, le: 0, re: 0, bow: -0.4 },
    bow: { lean: 0.95, ll: 0.12, rl: 0.75, lk: 0.25, rk: 0.2, la: -0.6, ra: 0.5, lo: 1.1, ro: 1.1, le: -0.2, re: -0.2, bow: 0.3 },
  }, FEET = new Set(['back', 'prep', 'pick', 'land', 'spin', 'sitspin', 'camel', 'layback', 'biellmann', 'bow', 'skate', 'twizzle', 'bauer', 'eagle', 'lunge', 'reach', 'reachR', 'hug', 'sway', 'swayR', 'kneel']);
  // her right hand with the fork, over the plate and at her mouth; bite() goes from 0 to 1 and back
  const PLATE = { ra: -0.8, ro: -0.7, re: -2.14, fork: 1.6 }, MOUTH = { ra: 0.42, ro: 0.45, re: -2.5, fork: -0.5 }, bite = (t) => { const u = (t / BITE) % 1; return THREE.MathUtils.smoothstep(u, 0.15, 0.45) * (1 - THREE.MathUtils.smoothstep(u, 0.65, 0.95)); };
  return {
    root, fork, face: paint, wear, dress,
    hold(o) { hand.clear(); if (o) hand.add(o); }, get held() { return hand.children[0] ?? null; },
    pose(dt, t, act, speed = 0) {
      phase += dt * (act === 'skate' ? 2.6 + speed * 2.6 : 5 + speed * 8.5); const s = Math.sin(phase), c = Math.cos(phase), v = act === 'walk' ? speed : 0, idle = Math.sin(t * 1.9) * 0.03, full = hand.children.length > 0 && (act === 'walk' || act === 'skate');
      fork.visible = act === 'dine'; fork.position.set(0, wear.winter ? -0.3 : -0.2, 0.05); if (act !== 'dine') chew = 0;
      const want = { ...REST, ...(POSES[act] ?? {}) };
      if (act === 'jump') Object.assign(want, { lean: 0.1, bow: 0.1, ll: -1, rl: 0.35, lk: 1.4, rk: 0.7, la: -2.4, ra: -2.1, lo: 0.65, ro: 0.65 });
      else if (act === 'skate') Object.assign(want, { lean: 0.12 + 0.3 * speed, bow: -0.05, ll: 0.1 + Math.max(0, s) * 0.75 * speed - 0.25, rl: 0.1 + Math.max(0, -s) * 0.75 * speed - 0.25, lz: -0.04 - Math.max(0, s) * 0.5 * speed, rz: 0.04 + Math.max(0, -s) * 0.5 * speed, lk: 0.4 + Math.max(0, -s) * 0.45 * speed, rk: 0.4 + Math.max(0, s) * 0.45 * speed, la: -s * 0.5 * speed, ra: s * 0.5 * speed, lo: 0.35 + 0.5 * speed, ro: 0.35 + 0.5 * speed, le: -0.2, re: -0.2 });
      else if (act === 'walk') Object.assign(want, { hy: Math.abs(c) * 0.075 * v - 0.02 * v, lean: 0.17 * v + idle * 0.5, bow: idle, ll: s * 0.95 * v, rl: -s * 0.95 * v, lk: 0.12 + Math.max(0, -c) * 1.35 * v, rk: 0.12 + Math.max(0, c) * 1.35 * v, la: -s * 0.95 * v + 0.05, ra: s * 0.95 * v + 0.05, lo: 0.16 + 0.06 * v + idle, ro: 0.16 + 0.06 * v + idle, le: -0.25 - 1.05 * v, re: -0.25 - 1.05 * v });
      else if (act === 'use') { want.la += Math.sin(t * 7) * 0.16; want.ra += Math.cos(t * 7) * 0.16; } else if (act === 'type') { want.le += Math.sin(t * 13) * 0.08; want.re += Math.cos(t * 11) * 0.08; } else if (act === 'dine') { const m = bite(chew += dt); Object.assign(want, POSES.sit, { lean: 0.12 - 0.04 * m, bow: 0.22 - 0.2 * m, la: -0.75, lo: 0.1, le: -0.5 }); for (const n in PLATE) want[n] = PLATE[n] + (MOUTH[n] - PLATE[n]) * m; } else if (act === 'eat') Object.assign(want, POSES.sit, { la: -0.9 + Math.sin(t * 4) * 0.35, le: -1.35, ra: -0.7, re: -0.6, lean: 0.08 }); else if (act === 'sit' || act === 'listen') want.lean += idle; else if (act === 'lace') want.la += Math.sin(t * 9) * 0.12;
      if (full) Object.assign(want, { la: -0.75, ra: -0.75, lo: 0.02, ro: 0.02, le: -0.75, re: -0.75 }); if (wear.winter) { want.lo += 0.12; want.ro += 0.12; }
      const k = 1 - Math.exp(-dt * (act === 'walk' && v > 0.2 ? 26 : act === 'air' || act === 'rippon' ? 20 : 11)); for (const n in want) now[n] = (now[n] ?? want[n]) + (want[n] - (now[n] ?? want[n])) * k;
      // on the ice her height follows from the leg that she stands on
      const reach = (a, b) => 0.43 * Math.cos(a + now.pitch) + 0.55 * Math.cos(a + b + now.pitch); spinning += ((FEET.has(act) ? 1 : 0) - spinning) * k; hips.position.y = 0.98 + now.hy + (Math.max(reach(now.ll, now.lk), reach(now.rl, now.rk)) - 0.98) * spinning; hips.rotation.x = now.pitch;
      chest.rotation.x = now.lean; chest.rotation.y = s * 0.12 * v + now.twist; hips.rotation.y = -s * 0.1 * v; head.rotation.x = now.bow - now.lean * 0.6; head.rotation.y = act === 'walk' && !v ? Math.sin(t * 0.6) * 0.22 : 0; head.rotation.z = Math.sin(t * 0.8) * 0.035;
      legs[0].up.rotation.set(now.ll, 0, now.lz); legs[1].up.rotation.set(now.rl, 0, now.rz); legs[0].low.rotation.x = now.lk; legs[1].low.rotation.x = now.rk; arms[0].up.rotation.set(now.la, 0, -now.lo); arms[1].up.rotation.set(now.ra, 0, now.ro); arms[0].low.rotation.x = now.le; arms[1].low.rotation.x = now.re; fork.rotation.x = now.fork;
      // her hair lags behind, like on a spring
      root.getWorldPosition(w); const move = w.clone().sub(last).divideScalar(Math.max(dt, 0.008)); last.copy(w); if (move.length() > 80) move.set(0, 0, 0); move.applyQuaternion(root.getWorldQuaternion(inv).invert()); const gx = THREE.MathUtils.clamp(move.z * 0.055, -0.4, 1.15) - move.y * 0.02, gz = THREE.MathUtils.clamp(-move.x * 0.05, -0.6, 0.6);
      sway.vx += ((gx - sway.x) * 60 - sway.vx * 7) * dt; sway.vz += ((gz - sway.z) * 60 - sway.vz * 7) * dt; sway.x += sway.vx * dt; sway.z += sway.vz * dt; tails.forEach((g, i) => g.rotation.set(sway.x + Math.sin(t * 2.2 + i) * 0.05 + (v ? s * 0.08 : 0), 0, sway.z + (i ? 1 : -1) * (0.05 + Math.max(0, sway.x) * 0.25)));
      blink -= dt; shut.visible = blink < 0.12; open.visible = !shut.visible; if (blink < 0) blink = 1.8 + ((t * 7.3) % 3);
    },
  };
}

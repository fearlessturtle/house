// A small modelling kit. Shapes are collected with a colour per vertex and
// merged by material, so a whole building is drawn in a few calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const night = { value: 0 }, clock = { value: 0 };

// Noise is worked out once and kept in a small 3D texture, so that a surface
// costs one lookup instead of dozens of sums for every pixel on the screen.
export const uNoise = { value: (() => {
  const N = 64, r = rng(21), lattice = (n) => { const a = new Float32Array(n ** 3).map(() => r()); return (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = (t) => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z), g = (i, j, k) => a[((X + i) % n) + n * (((Y + j) % n) + n * ((Z + k) % n))]; const l = (p, q, t) => p + (q - p) * t; return l(l(l(g(0, 0, 0), g(1, 0, 0), u), l(g(0, 1, 0), g(1, 1, 0), u), v), l(l(g(0, 0, 1), g(1, 0, 1), u), l(g(0, 1, 1), g(1, 1, 1), u), v), w); }; };
  const a = lattice(16), b = lattice(32), c = lattice(64), v = new Float32Array(N ** 3), d = new Uint8Array(N ** 3 * 4);
  for (let z = 0, i = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const n = a(x / 4, y / 4, z / 4); d[i * 4] = n * 255; v[i++] = n * 0.5 + b(x / 2, y / 2, z / 2) * 0.28 + c(x, y, z) * 0.22; }
  for (let i = 0; i < N ** 3; i++) { const right = i % N === N - 1 ? i - N + 1 : i + 1, up = i % (N * N) >= N * (N - 1) ? i - N * (N - 1) : i + N; d[i * 4 + 1] = v[i] * 255; d[i * 4 + 2] = 127.5 + (v[right] - v[i]) * 255; d[i * 4 + 3] = 127.5 + (v[up] - v[i]) * 255; } // the last two hold the slope
  const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapNearestFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t;
})() };
export const NOISE = `
  uniform highp sampler3D uNoise;
  float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float n3(vec3 p){ return texture(uNoise,p/16.).r; }
  float fbm(vec3 p){ return texture(uNoise,p/16.).g; }
  // the colours that shine in the dark: deep blue, leaf green, violet and sky blue, around a circle
  vec3 shine(float h){ h=fract(h)*4.; vec3 a=vec3(.04,.26,1.), b=vec3(.06,.85,.34), c=vec3(.40,.16,1.), d=vec3(.06,.46,1.); return h<1.?mix(a,b,smoothstep(.2,.8,h)):h<2.?mix(b,c,smoothstep(1.2,1.8,h)):h<3.?mix(c,d,smoothstep(2.2,2.8,h)):mix(d,a,smoothstep(3.2,3.8,h)); }`;

// Adds fine relief to a material. `height` and `paint` are GLSL that can use the
// world position p and the world normal wn.
export function detail(m, { height = '0.', paint = '', key }) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uNoise = uNoise; s.uniforms.uNight = night; s.uniforms.uTime = clock;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vWN;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wq=vec4(transformed,1.); vec3 wnn=objectNormal;
      #ifdef USE_INSTANCING
        wq=instanceMatrix*wq; wnn=mat3(instanceMatrix)*wnn;
      #endif
      vP=(modelMatrix*wq).xyz; vWN=mat3(modelMatrix)*wnn;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP,vWN; uniform float uNight,uTime; ${NOISE}\n float relief(vec3 p, vec3 wn){ return ${height}; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float H=relief(vP,normalize(vWN)); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 g=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2); normal=normalize(max(abs(dt),1e-9)*normal-g); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n { vec3 p=vP, wn=normalize(vWN); ${paint} }`);
  };
  m.customProgramCacheKey = () => key; return m;
}

const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
const SHEEN = { key: 'sheen', paint: 'roughnessFactor*=.75+.5*fbm(p*3.);' };
export const mats = {
  solid: detail(std({ roughness: 0.46, metalness: 0.08 }), SHEEN),
  metal: detail(std({ roughness: 0.3, metalness: 0.92 }), SHEEN),
  gloss: detail(std({ roughness: 0.16, metalness: 0.15 }), SHEEN),
  matte: new THREE.MeshLambertMaterial({ vertexColors: true }),
  // brighter at night: windows, crystals, lights on the islands
  glow: detail(std({ roughness: 0.35 }), { key: 'glow', paint: 'totalEmissiveRadiance+=vColor.rgb*mix(.3,1.5,uNight);' }),
  leaf: std({ roughness: 0.45, side: THREE.DoubleSide }),
  // always lit: screens and light strips
  lamp: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.2, 2.2, 2.2) }),
  soft: new THREE.MeshBasicMaterial({ vertexColors: true }),
  glass: new THREE.MeshStandardMaterial({ color: '#dfe9ff', transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0.2, depthWrite: false }),
  // blankets, cushions and carpets
  cloth: detail(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'cloth', height: 'fbm(p*1.1)*.22+fbm(p*14.)*.012', paint: 'diffuseColor.rgb*=.8+.4*fbm(p*9.);' }),
};

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();

// A tube that gets thinner (or thicker) along its length.
export const fine = { value: 1 }; // below 1, round things get fewer sides: for small copies
const cut = (n, least) => Math.min(n, Math.max(least, Math.round(n * fine.value)));
export function taperTube(points, r0, r1, seg = 14, sides = 8, power = 1) {
  seg = cut(seg, 4); sides = cut(sides, 4);
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)))), g = new THREE.TubeGeometry(curve, seg, 1, sides), P = g.attributes.position, c = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { curve.getPointAt(i / seg, c); const r = r0 + (r1 - r0) * (i / seg) ** power; for (let j = 0; j <= sides; j++) { const k = i * (sides + 1) + j; P.setXYZ(k, c.x + (P.getX(k) - c.x) * r, c.y + (P.getY(k) - c.y) * r, c.z + (P.getZ(k) - c.z) * r); } }
  return g;
}

// Everything built while `tone.map` is set gets its colours changed by it, and `tone.table` does the same for painted pictures.
export const tone = { map: null, table: null };
// The rooms are painted in baby blue, cream, beige and coffee. A hue turns any colour into the tint of it that is as light.
const HUES = { cream: [36, 0.55, 1.03], beige: [31, 0.46, 0.92], coffee: [24, 0.44, 0.62], blue: [210, 0.95, 1], sage: [120, 0.2, 0.8] }, MIX = ['blue', 'beige', 'coffee', 'cream', 'blue', 'coffee'], NAMES = Object.keys(HUES), RAMP = [[0, 0.7, 0.26], [0.2, 0.8, 0.4], [0.42, 0.9, 0.56], [0.62, 0.95, 0.7], [0.8, 1, 0.79], [0.92, 0.8, 0.89], [1, 0.6, 0.95]];
const light = (c) => c.r * 0.3 + c.g * 0.59 + c.b * 0.11, tint = (name, l) => { let i = 1; while (i < RAMP.length - 1 && l > RAMP[i][0]) i++; const a = RAMP[i - 1], b = RAMP[i], u = Math.min(1, Math.max(0, (l - a[0]) / (b[0] - a[0]))), [h, s, d] = HUES[name]; return new THREE.Color().setHSL(h / 360, s * (a[1] + (b[1] - a[1]) * u), Math.min(0.96, (a[2] + (b[2] - a[2]) * u) * d), THREE.SRGBColorSpace); };
const tints = Object.fromEntries(NAMES.map((name) => [name, { map: (color, mat) => { const l = light(color.getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace)); return color.copy(tint(name, mat === 'lamp' ? Math.max(0.94, l) : l)); }, table: Array.from({ length: 256 }, (_, i) => { const c = tint(name, i / 255).getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace); return [c.r * 255, c.g * 255, c.b * 255]; }) }]));
let turn = 0; // 'mix' takes the next hue for every part
export const hue = (name) => { const was = { ...tone }; if (name === 'mix') { tone.map = (c, m) => tints[MIX[turn++ % 6]].map(c, m); tone.table = tints[MIX[turn++ % 6]].table; } else Object.assign(tone, tints[name] ?? { map: null, table: null }); return () => Object.assign(tone, was); };
export class Kit {
  constructor() { this.lists = {}; }

  add(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], mat = 'solid', flat = false, top } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
    if (typeof s === 'number') s = [s, s, s];
    M.compose(new THREE.Vector3(...p), Q.setFromEuler(E.set(...r)), new THREE.Vector3(...s));
    if (top) g.computeBoundingBox(); // a second colour towards the top of the shape
    const n = g.attributes.position.count, dye = (v) => { const q = new THREE.Color(v); return tone.map ? tone.map(q, mat) : q; }, c = dye(color), c2 = top && dye(top), col = new Float32Array(n * 3), t = new THREE.Color();
    for (let i = 0; i < n; i++) {
      t.copy(c); if (top) { const b = g.boundingBox; t.lerp(c2, (g.attributes.position.getY(i) - b.min.y) / (b.max.y - b.min.y)); }
      col.set([t.r, t.g, t.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.applyMatrix4(M); if (flat) g.computeVertexNormals();
    (this.lists[mat] ??= []).push(g); return this;
  }
  box(w, h, d, color, x, y, z, o = {}) {
    const r = o.round ?? Math.min(0.09, w / 4, h / 4, d / 4), geo = r > 0.012 && fine.value > 0.6 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
    return this.add(geo, color, { ...o, p: [x, y + h / 2, z] });
  }
  cyl(r1, r2, h, color, x, y, z, o = {}) { return this.add(new THREE.CylinderGeometry(r1, r2, h, cut(o.seg ?? 32, 6)), color, { ...o, p: [x, y + h / 2, z] }); }
  ball(r, color, x, y, z, o = {}) { return this.add(new THREE.SphereGeometry(r, cut(o.seg ?? 24, 6), cut(o.seg ? Math.ceil(o.seg / 1.5) : 16, 4)), color, { ...o, p: [x, y, z] }); }
  torus(R, r, color, x, y, z, o = {}) { return this.add(new THREE.TorusGeometry(R, r, cut(o.sides ?? 8, 4), cut(o.seg ?? 40, 10), o.arc ?? Math.PI * 2), color, { ...o, p: [x, y, z] }); }
  tube(points, r, color, o = {}) { return this.add(taperTube(points, r, o.end ?? r, o.seg ?? 18, o.sides ?? 7), color, o); }
  // A gabled roof whose ridge runs along x.
  gable(w, h, d, color, x, y, z, o = {}) {
    const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]), g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
    g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return this.add(g, color, { ...o, p: [x, y, z] });
  }
  // Striped awning, sloping towards +z.
  awning(w, d, c1, c2, x, y, z, n = 7) {
    for (let i = 0; i < n; i++) { const cx = x - w / 2 + (w / n) * (i + 0.5), c = i % 2 ? c2 : c1; this.box(w / n, 0.1, d, c, cx, y, z + d / 2, { r: [0.42, 0, 0], round: 0 }); this.cyl(w / n / 2, w / n / 2, 0.08, c, cx, y - d * 0.2 - 0.12, z + d * 0.955, { r: [Math.PI / 2, 0, 0], seg: 16 }); }
    return this;
  }
  window(w, h, x, y, z, { frame = '#0d1018', light = '#cfe3ff', bars = true } = {}) {
    this.box(w + 0.2, h + 0.2, 0.14, frame, x, y - 0.1, z, { mat: 'metal' }); this.box(w, h, 0.12, light, x, y, z + 0.05, { mat: 'glow', round: 0 });
    if (bars) { this.box(0.06, h, 0.1, frame, x, y, z + 0.1, { round: 0 }); this.box(w, 0.06, 0.1, frame, x, y + h / 2, z + 0.1, { round: 0 }); }
    return this;
  }
  lantern(x, y, z, color = '#bcd4ff', s = 1) { this.cyl(0.09 * s, 0.09 * s, 0.7 * s, color, x, y - 0.35 * s, z, { mat: 'glow', seg: 14 }); this.cyl(0.13 * s, 0.13 * s, 0.07 * s, '#0d1018', x, y + 0.35 * s, z, { seg: 14 }); return this.cyl(0.13 * s, 0.13 * s, 0.07 * s, '#0d1018', x, y - 0.42 * s, z, { seg: 14 }); }

  build({ cast = true, receive = true } = {}) {
    const group = new THREE.Group();
    for (const [k, list] of Object.entries(this.lists)) {
      const m = new THREE.Mesh(mergeGeometries(list), mats[k]), clear = k === 'glass' || k === 'lamp' || k === 'soft';
      m.castShadow = cast && !clear; m.receiveShadow = receive && !clear; if (k === 'glass') m.renderOrder = 2; group.add(m);
    }
    return group;
  }
}

// A black sign with glowing letters.
export function sign(text, { w = 5, h = 1.1, fg = '#e3f8ff', size = 0.56 } = {}) {
  const k = 160, c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d');
  x.fillStyle = '#06121f'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#4f8dff'; x.fillRect(0, c.height - 9, c.width, 9);
  let px = h * k * size; x.textAlign = 'center'; do { x.font = `600 ${px}px Consolas, "Cascadia Code Variable", "Helvetica Neue", sans-serif`; px *= 0.96; } while (x.measureText(text).width > c.width * 0.88);
  const m = x.measureText('H'); x.fillStyle = fg; x.fillText(text, c.width / 2, c.height / 2 + m.actualBoundingBoxAscent / 2 - 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return board(t, w, h, 0.55);
}
export function board(map, w, h, base = 0.25) { const m = new THREE.MeshStandardMaterial({ map, roughness: 0.3, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: base }); m.userData.base = base; lit.push(m); return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); }
export const lit = []; // boards that shine at night

// Repeatable random numbers, so the islands look the same on every visit.
export function rng(seed = 7) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

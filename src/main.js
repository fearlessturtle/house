// The house of Milena: a street at night, a frozen lake, and the rooms behind the door.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import '@fontsource-variable/cascadia-code';
import './style.css';
import { night, clock } from './kit.js';
import { makeOutside, onIce, LAKE } from './outside.js';
import { makeInside, STAIRS } from './inside.js';
import { makeHero } from './hero.js';
import { audio } from './audio.js';
import { me, projects } from './content.js';
import { ui } from './ui.js';

const { clamp } = THREE.MathUtils, turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), $ = (s) => document.querySelector(s), touchy = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('#world'), antialias: false, powerPreference: 'high-performance' }); } catch { /* no 3D here */ }
if (renderer) boot(); else { $('#loading').hidden = true; $('#b-door').hidden = $('#b-sound').hidden = true; ui.init({}); ui.show('projects'); }

async function boot() {
  await Promise.race([document.fonts.load('800 40px Consolas, "Cascadia Code Variable"', 'MÜ'), new Promise((r) => setTimeout(r, 900))]);
  const canvas = renderer.domElement, FOV = 42; night.value = 1; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  // what shiny things reflect
  const pm = new THREE.PMREMGenerator(renderer), studio = new THREE.Scene(); studio.background = new THREE.Color('#1c1440'); for (const [c, p, x, y, z, w, h] of [['#ffb3e0', 5, 0, 6, 0, 7, 7], ['#ff4fb8', 6, -6, 1, 0, 2, 5], ['#3fdcff', 6, 6, 1, 0, 2, 5], ['#ffc48f', 4, 0, 1, 6, 8, 3]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(p), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); } const shine = pm.fromScene(studio, 0.03).texture;

  const out = makeOutside(); out.scene.environment = shine; out.scene.environmentIntensity = 0.35; let home = null; // the rooms are built a moment later
  const hero = makeHero(night), twin = makeHero(night), P = { x: out.start[0], y: 0, z: out.start[1], h: 0, vx: 0, vz: 0, vy: 0, spin: 0, level: 0 }; twin.root.visible = false; const mirror = new THREE.Group(); mirror.scale.y = -1; mirror.add(twin.root); out.scene.add(mirror);
  const blades = [hero, twin].flatMap((h) => h.feet.map((f) => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.07, 0.44), new THREE.MeshBasicMaterial({ color: '#d9f6ff' })), b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.28), new THREE.MeshBasicMaterial({ color: '#ff8fd0' })); a.position.set(0, -0.63, 0.06); b.position.set(0, -0.575, 0.05); g.add(a, b); f.add(g); return g; }));
  const shade = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#150a2c', transparent: true, opacity: 0.42, depthWrite: false })); shade.renderOrder = 2; const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#7ce9ff', transparent: true, opacity: 0.9, depthWrite: false })); ring.renderOrder = 3; ring.visible = false;
  // ice dust from the skates
  const DUST = 60, dust = Array.from({ length: DUST }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() })), dustMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshBasicMaterial({ color: '#dff6ff' }), DUST); dustMesh.frustumCulled = false; out.scene.add(dustMesh); let dustI = 0; const puff = (n, up = 1) => { for (let i = 0; i < n; i++) { const d = dust[dustI++ % DUST], a = Math.random() * 6.3; d.life = 1; d.p.set(P.x, P.y + 0.08, P.z); d.v.set(Math.cos(a) * 1.6 - P.vx * 0.1, 1 + Math.random() * 2 * up, Math.sin(a) * 1.6 - P.vz * 0.1); } };

  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.4, 200), composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 })), view = new RenderPass(out.scene, cam), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.28, 0.5, 1.0); { const size = bloom.setSize.bind(bloom); bloom.setSize = (w, h) => size(w / 2, h / 2); } composer.addPass(view); composer.addPass(bloom); composer.addPass(new OutputPass());
  let W = 1, H = 1, place = 'outside', yaw = 0, yawGoal = 0, pitch = 0.17, pitchGoal = 0.17, far = 1, farGoal = 1, goal = null, rest = null, busy = false, stuck = 0, iced = false, moved = false; const world = () => (place === 'outside' ? out : home);
  // Picture quality. It steps down by itself until movement is smooth.
  const LEVELS = [[1.5, 4, 1], [1, 4, 1], [0.85, 2, 1], [0.7, 0, 1], [0.55, 0, 0], [0.42, 0, 0]]; let level = 0, times = [], idle = 12, before = 0, settled = false;
  function resize() { W = innerWidth; H = innerHeight; cam.aspect = W / H; const r = Math.min(devicePixelRatio, 1.5) * (level ? LEVELS[level][0] : 1); renderer.setPixelRatio(r); renderer.setSize(W, H, false); composer.setPixelRatio(r); composer.setSize(W, H); }
  function quality(l) { level = clamp(l, 0, 5); for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== LEVELS[level][1]) { t.samples = LEVELS[level][1]; t.dispose(); } bloom.enabled = !!LEVELS[level][2]; resize(); times = []; idle = 8; }
  { const g = renderer.getContext(), i = g.getExtension('WEBGL_debug_renderer_info'), n = i ? g.getParameter(i.UNMASKED_RENDERER_WEBGL) : ''; quality(/swiftshader|basic render|llvmpipe/i.test(n) ? 4 : /intel|uhd|iris|radeon\(tm\) (vega|graphics)|mali|adreno/i.test(n) ? 2 : 0); } addEventListener('resize', resize);

  // ── input ──
  const KEY = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'jump', ShiftLeft: 'run', ShiftRight: 'run' }, keys = new Set();
  addEventListener('keydown', (e) => { if (ui.running || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'Escape') { if (ui.open) ui.hide(); else if (rest) rise(); else if (place === 'inside') enter('outside'); return; } if (e.target.closest?.('button, a, .shots') && ['Enter', 'Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) return; if (ui.open) return; if (e.code === 'KeyE' && !e.repeat) return enter(place === 'outside' ? 'inside' : 'outside'); const k = KEY[e.code]; if (!k) return; e.preventDefault(); if (k === 'jump') { if (!e.repeat) jump(); return; } keys.add(k); if (k !== 'run') { goal = null; if (rest) rise(); } });
  addEventListener('keyup', (e) => keys.delete(KEY[e.code])); addEventListener('blur', () => keys.clear()); $('#jump').onclick = () => jump();
  const ptr = new Map(), stick = $('#stick'), thumb = new THREE.Vector2(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(); let stickId = null, drag = 0;
  function pick(e) {
    ndc.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2); ray.setFromCamera(ndc, cam); const w = world(); if (!w) return null; const thing = ray.intersectObjects(w.hits, true)[0];
    if (place === 'outside') { const p = ray.ray.intersectPlane(ground, hit), d = p ? p.distanceTo(cam.position) : 1e9; if (thing && thing.distance < d + 0.5) return { act: thing.object.userData.act, name: thing.object.userData.name }; return p && d < 80 ? { act: onIce(p.x, p.z) ? 'ice' : 'floor', x: p.x, z: p.z, y: 0 } : null; }
    const f = ray.intersectObjects(w.floors)[0]; if (thing && (!f || thing.distance < f.distance + 0.1)) return { act: thing.object.userData.act, name: thing.object.userData.name }; return f ? { act: 'floor', x: f.point.x, z: f.point.z, y: f.point.y } : null;
  }
  canvas.addEventListener('pointerdown', (e) => { ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } drag = 0; if (e.pointerType === 'touch' && stickId === null && e.clientX < W * 0.5 && e.clientY > H * 0.45) { stickId = e.pointerId; stick.style.translate = `${e.clientX}px ${e.clientY}px`; stick.firstElementChild.style.translate = '0 0'; } });
  canvas.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) { if (e.pointerType !== 'mouse') return; const h = pick(e); ui.tag(h?.name, e.clientX, e.clientY); canvas.style.cursor = h?.name ? 'pointer' : h ? 'grab' : ''; ring.visible = !!h && !h.name; if (ring.visible) ring.position.set(h.x, h.y + 0.05, h.z); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; drag = Math.max(drag, Math.hypot(p.x - p.x0, p.y - p.y0)); if (e.pointerId === stickId) { if (drag < 8) return; goal = null; if (rest) rise(); stick.classList.add('on'); thumb.set(p.x - p.x0, p.y - p.y0); thumb.setLength(Math.min(1, thumb.length() / 56)); stick.firstElementChild.style.translate = `${thumb.x * 50}px ${thumb.y * 50}px`; } else if (drag > 6) { ui.tag(''); yawGoal -= dx * 0.005; if (place === 'inside') yawGoal = clamp(yawGoal, -0.8, 0.8); else yawGoal = clamp(yawGoal, -2.2, 2.2); pitchGoal = clamp(pitchGoal + dy * 0.003, 0.03, place === 'inside' ? 0.75 : 1); } });
  const up = (e) => { ptr.delete(e.pointerId); if (e.pointerId === stickId) { stickId = null; thumb.set(0, 0); stick.classList.remove('on'); } if (e.type === 'pointerup' && drag < 7) { const h = pick(e); if (h) use(h); } }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); farGoal = clamp(farGoal + e.deltaY * 0.0009, 0, 1); }, { passive: false });

  // ── what a click does ──
  const cv = () => { if (me.cvUrl) open(me.cvUrl, '_blank', 'noopener'); };
  function use(h) {
    if (busy) return; const { act } = h; if (act === 'projects' || act === 'about' || act === 'hello') return ui.show(act); if (act === 'cv') return cv(); if (act?.startsWith('open:')) { const p = projects.find((x) => x.id === act.slice(5)); audio.chime(); return p.app ? ui.app(p.id) : ui.show(p.id); }
    if (act === 'penguin') { out.sound(); return audio.hop(); } if (rest && act !== 'floor' && act === rest.act) return rise(); if (rest) rise();
    if (act === 'floor' || act === 'ice') return walk([h.x, h.z, h.y > 2]); if (act === 'enter') return walk(out.door, () => enter('inside')); if (act === 'lake') { farGoal = Math.min(farGoal, 0.45); return walk(out.lake); }
    const spot = home?.places[act]; if (spot) walk(spot.at, () => reach(act, spot));
  }
  function reach(act, spot) { P.h = Math.atan2(spot.to[0] - P.x, spot.to[1] - P.z); if (act === 'leave') return enter('outside'); if (spot.rest) { rest = { act, pose: spot.rest }; if (act === 'bed') home.on.dim = true; if (act === 'sofa') { audio.playMusic(); pressed(); } return ui.hint(act === 'bed' ? 'good night. walk to get up' : 'music is on. walk to get up'); } if (act === 'cat') { home.on.purr = 3; return audio.tone('triangle', 520, 760, 0.35, 0.12); } home.on[act] = !home.on[act]; audio.tone('sine', home.on[act] ? 500 : 420, home.on[act] ? 760 : 260, 0.16, 0.12); }
  function rise() { if (!rest) return; if (rest.act === 'bed') home.on.dim = false; const at = home.places[rest.act].at; [P.x, P.z] = at; P.y = at[2] ? home.UP : 0; P.level = at[2] ? 1 : 0; rest = null; }
  // walking to a place on the other floor goes over the stairs
  function walk(to, then) { const list = []; if (place === 'inside') { const up = !!to[2], mid = (STAIRS.x0 + STAIRS.x1) / 2, now = P.level === 1; if (P.level === 2) list.push(up ? [mid, STAIRS.z0 - 0.8] : [mid, STAIRS.z1 + 0.15]); else if (up !== now) list.push(...(up ? [[5.4, 0.5], [4.9, 3.9], [mid, STAIRS.z1 + 0.15], [mid, STAIRS.z0 - 0.8]] : [[mid, STAIRS.z0 - 0.8], [mid, STAIRS.z1 + 0.15], [4.9, 3.9]])); if (!up && (to[0] < 5 && to[1] < 0) && (P.z > 1 || now)) list.push([3.2, 0]); } list.push(to); goal = { list, then }; stuck = 0; }
  function jump() { if (rest) return rise(); if (P.y > floorAt() + 0.02 || busy) return; P.vy = iced ? 8.6 : 7.4; P.spin = iced ? 1 : 0; audio.hop(); if (iced) puff(16); }
  const pressed = () => $('#b-sound').setAttribute('aria-pressed', audio.on);
  async function enter(to) {
    if (busy || place === to) return; busy = true; goal = null; $('#fade').classList.add('on'); audio.chime(); await new Promise((r) => setTimeout(r, calm ? 0 : 360)); if (to === 'inside') await rooms(); if (rest) rise(); place = to; document.body.dataset.place = to; const w = world(); [P.x, P.z] = to === 'inside' ? w.start : [w.door[0], w.door[1] + 0.8]; P.y = P.vy = P.vx = P.vz = P.level = 0; P.h = 0; yaw = yawGoal = 0; pitch = pitchGoal = to === 'inside' ? 0.22 : 0.17; far = farGoal = 1; moved = false; snap = true; w.scene.add(hero.root, shade, ring); ring.visible = false; view.scene = w.scene; renderer.shadowMap.needsUpdate = true; bloom.strength = to === 'inside' ? 0.14 : 0.28; label(); $('#fade').classList.remove('on'); busy = false; idle = 12;
    ui.hint(to === 'inside' ? 'click things: the bed, the stove, the sofa, the computer' : 'click the ground to walk. the lake is on the right');
  }
  const label = () => { $('#b-door').textContent = place === 'outside' ? 'Come in' : 'Go outside'; };
  let building = null; const rooms = () => (building ??= (async () => { home = makeInside(); home.scene.environment = shine; home.scene.environmentIntensity = 0.3; const was = renderer.shadowMap.needsUpdate; await Promise.race([renderer.compileAsync(home.scene, cam).catch(() => {}), new Promise((r) => setTimeout(r, 6000))]); renderer.shadowMap.needsUpdate = was; })());

  // ── one step ──
  const floorAt = () => (place === 'outside' ? 0 : P.level === 2 ? clamp((STAIRS.z1 - P.z) / (STAIRS.z1 - STAIRS.z0), 0, 1) * STAIRS.up : P.level === 1 ? home.UP : 0);
  const out4 = (list, q) => { for (const [a, b, c, d] of list) { const x0 = a - q, z0 = b - q, x1 = c + q, z1 = d + q; if (P.x <= x0 || P.x >= x1 || P.z <= z0 || P.z >= z1) continue; const m = [P.x - x0, x1 - P.x, P.z - z0, z1 - P.z], i = m.indexOf(Math.min(...m)); if (i === 0) P.x = x0; else if (i === 1) P.x = x1; else if (i === 2) P.z = z0; else P.z = z1; } };
  function solid(z) {
    const w = world(), [a, b, c, d] = w.bounds; if (place === 'outside') { P.x = clamp(P.x, a, c); P.z = clamp(P.z, b, d); return out4(w.blocks, 0.25); } const S = STAIRS;
    if (P.level === 2) { P.x = clamp(P.x, S.x0 + 0.2, S.x1); if (P.z > S.z1) P.level = 0; else if (P.z < S.z0 - 0.1) P.level = 1; return; }
    if (P.level === 1) { if (P.x > S.x0 + 0.1 && P.z > S.z0 - 0.1) { P.level = 2; return; } P.x = clamp(P.x, -4.1, c); P.z = clamp(P.z, b, -0.8 + (P.x > S.x0 + 0.1 ? 1 : 0)); return out4(w.loft, 0.15); }
    P.x = clamp(P.x, a, c); P.z = clamp(P.z, b, d); if (P.x > S.x0 - 0.35 && P.z < S.z1 && P.z > S.z0 - 0.7) { if (z >= S.z1 - 0.05 && P.x > S.x0) P.level = 2; else if (z <= S.z0 - 0.65) P.z = S.z0 - 0.7; else P.x = S.x0 - 0.35; } out4(w.blocks, 0.2);
  }
  const feet = [[0, 0], [0, 0]], m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), v3 = new THREE.Vector3(); let snap = true, glide = 0, last = 0;
  function step(dt) {
    const t = (clock.value += dt), w = world(); let x = 0, z = 0, push = 0; w.update(t, dt); const wasIce = iced; iced = place === 'outside' && onIce(P.x, P.z);
    if (!rest) {
      const f = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0) - thumb.y, s = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + thumb.x, m = Math.min(1, Math.hypot(f, s));
      if (m > 0.1) { x = (Math.cos(yaw) * s - Math.sin(yaw) * f) / Math.hypot(f, s); z = (-Math.sin(yaw) * s - Math.cos(yaw) * f) / Math.hypot(f, s); push = m * (keys.has('run') ? 1.45 : 1); goal = null; if (!moved) { moved = true; if (place === 'outside' && farGoal > 0.7) farGoal = 0.5; } }
      else if (goal) { const [gx, gz] = goal.list[0], d = Math.hypot(gx - P.x, gz - P.z); if (d < (goal.list.length > 1 ? 0.35 : 0.22) || stuck > 1.2) { stuck = 0; goal.list.shift(); if (!goal.list.length) { const g = goal; goal = null; P.vx *= 0.3; P.vz *= 0.3; g.then?.(); } } else { x = (gx - P.x) / d; z = (gz - P.z) / d; push = Math.min(1, 0.25 + d * 0.5); if (!moved) { moved = true; if (place === 'outside' && farGoal > 0.7) farGoal = 0.5; } } }
      const top = 5.6 * push, x0 = P.x, z0 = P.z;
      if (iced) { // on the ice: slow to start, slow to stop
        const g = goal ? 9 : 0; if (push) { P.vx += x * 12 * push * dt; P.vz += z * 12 * push * dt; } const drag = push ? (goal ? 1.5 : 0.75) : 0.35; P.vx *= Math.exp(-drag * dt); P.vz *= Math.exp(-drag * dt); if (g) { const sp = Math.hypot(P.vx, P.vz), q = 1 - Math.exp(-dt * 3); P.vx += (x * sp - P.vx) * q; P.vz += (z * sp - P.vz) * q; }
      } else { const q = 1 - Math.exp(-dt * 11); P.vx += (x * top - P.vx) * q; P.vz += (z * top - P.vz) * q; }
      P.x += P.vx * dt; P.z += P.vz * dt; solid(z0); const real = Math.hypot(P.x - x0, P.z - z0) / Math.max(dt, 1e-4); if (goal) stuck = real < 0.5 ? stuck + dt : 0; if (Math.hypot(P.vx, P.vz) > real + 1) { P.vx = (P.x - x0) / dt; P.vz = (P.z - z0) / dt; }
      const sp = Math.hypot(P.vx, P.vz); if (sp > 0.4 && P.spin <= 0) P.h += turnTo(P.h, iced || push ? Math.atan2(P.vx, P.vz) : P.h) * (1 - Math.exp(-dt * (iced ? 6 : 12)));
      const fl = floorAt(); P.vy -= 23 * dt; P.y += P.vy * dt; const air = P.y > fl + 0.05 && P.vy > -20 && P.level !== 2; if (P.y <= fl || (P.vy < 0 && P.level === 2)) { if (P.spin > 0) { P.spin = 0; if (iced) { puff(22); audio.tone('sine', 900, 300, 0.2, 0.08); } } P.y = fl; P.vy = 0; } if (P.spin > 0) P.h += dt * 21;
      if (iced && !wasIce) { ui.hint(touchy ? 'you are skating. jump makes a spin' : 'you are skating. space makes a spin'); puff(10); } const lean = iced && P.spin <= 0 ? clamp(turnTo(P.h, Math.atan2(P.vx, P.vz)) * 0.5, -0.4, 0.4) * Math.min(1, sp / 4) : 0;
      const pose = P.spin > 0 ? 'spin' : air && P.vy !== 0 && P.y > fl + 0.12 ? 'jump' : iced ? 'skate' : 'walk', k = iced ? Math.min(1, sp / 8) : Math.min(1.25, sp / 5.6);
      for (const h of iced || place === 'outside' ? [hero, twin] : [hero]) { h.root.position.set(P.x, P.y + (iced ? 0.1 : 0.02), P.z); h.root.rotation.set(0, P.h, -lean); h.pose(dt, t, pose, k); }
      if (iced && P.y < 0.02) { const c = Math.cos(P.h), n = Math.sin(P.h); [-1, 1].forEach((side, i) => { const now = [P.x + c * 0.14 * side, P.z - n * 0.14 * side]; if (wasIce && sp > 0.6) out.cut(feet[i], now); feet[i] = now; }); if (sp > 3 && (last += dt * sp) > 1.2) { last = 0; puff(1, 0.3); } glide += (sp - glide) * 0.1; audio.drive(sp * 0.5); } else audio.drive(0);
    } else { const [act, rx, ry, rz, turn] = rest.pose; P.x = rx; P.y = ry; P.z = rz; P.vx = P.vz = 0; hero.root.position.set(rx, ry, rz); hero.root.rotation.set(act === 'lie' ? -Math.PI / 2 : 0, turn, 0, 'YXZ'); if (act === 'sit') hero.root.position.y -= 0.25; hero.pose(dt, t, act, 0); }
    for (const b of blades) b.visible = iced; twin.root.visible = place === 'outside'; shade.visible = !rest; shade.position.set(P.x, floorAt() + 0.045, P.z); shade.material.opacity = 0.42 / (1 + (P.y - floorAt()) * 1.4); if (ring.visible) ring.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
    if (place === 'outside') { dust.forEach((d, i) => { d.life = Math.max(0, d.life - dt * 1.7); d.v.y -= 7 * dt; d.p.addScaledVector(d.v, dt); if (d.p.y < 0.03) d.p.y = 0.03; dustMesh.setMatrixAt(i, m4.compose(d.p, q0, v3.setScalar(d.life))); }); dustMesh.instanceMatrix.needsUpdate = true; } aim(dt, t);
  }
  const at = new THREE.Vector3(), want = new THREE.Vector3(); const smooth = (x) => x * x * (3 - 2 * x);
  function aim(dt, t) { // from the whole scene (far = 1) to close behind her (far = 0)
    const k = snap || calm ? 1 : 1 - Math.exp(-dt * 5); snap = false; yaw += (yawGoal - yaw) * k; pitch += (pitchGoal - pitch) * k; far += (farGoal - far) * (calm ? 1 : 1 - Math.exp(-dt * 2.6)); const wide = Math.max(1, 1.5 / (W / H)), f = smooth(far);
    if (place === 'outside') want.set(THREE.MathUtils.lerp(P.x, 1.6 / wide - (wide > 1.3 ? 1.6 : 0), f), THREE.MathUtils.lerp(P.y * 0.5 + 1.7, 6.6, f), THREE.MathUtils.lerp(P.z, 2, f)); else want.set(THREE.MathUtils.lerp(P.x, 0, f), THREE.MathUtils.lerp(P.y + 1.4, 4.75, f), THREE.MathUtils.lerp(P.z, -1.5, f));
    const d = place === 'outside' ? THREE.MathUtils.lerp(7.5, 27 * Math.min(wide, 1.7), far) : THREE.MathUtils.lerp(6.5, 17.6 * wide, far); at.lerp(want, dt === 0 ? 1 : k); const sway = calm ? 0 : Math.sin(t * 0.22) * 0.05 * far, a = yaw + sway, side = ui.open && W > 820 ? W * 0.16 : 0;
    cam.position.set(at.x + Math.sin(a) * Math.cos(pitch) * d, Math.max(0.5, at.y + Math.sin(pitch) * d), at.z + Math.cos(a) * Math.cos(pitch) * d); if (place === 'inside') { cam.position.y = Math.min(cam.position.y, 9.7); if (far < 0.6) cam.position.x = clamp(cam.position.x, -8, 8); } cam.lookAt(at); cam.setViewOffset(W, H, side, 0, W, H);
  }
  function pace(ms) { if (settled || document.hidden) return; if (idle > 0) { idle--; return; } times.push(ms); if (times.length < 16) return; const m = times.sort((a, b) => a - b)[8]; times = []; if (m < 24) { before = 0; return; } if ((before && m > before * 0.93) || level === 5) { settled = true; return; } before = m > 55 ? 0 : m; quality(level + (m > 55 ? 2 : 1)); }
  const draw = () => composer.render(); let prev = 0; const loop = (now) => { const ms = now - prev; prev = now; step(clamp(ms / 1000, 0, 0.05)); draw(); pace(ms); };

  ui.init({ door: () => (ui.hide(), place === 'outside' ? enter('inside') : enter('outside')), sound: () => { audio.toggle(); pressed(); } }); ui.onRun = (on) => { keys.clear(); if (on) renderer.setAnimationLoop(null); else { prev = performance.now(); idle = 12; renderer.setAnimationLoop(loop); canvas.focus(); } }; ui.onClose = () => canvas.focus(); label();
  out.scene.add(hero.root, shade, ring); for (const s of [out.snow]) s.material.uniforms.k.value = H * 0.9; resize(); renderer.shadowMap.needsUpdate = true; step(0.016); snap = true; aim(0, 0); await Promise.race([renderer.compileAsync(out.scene, cam).catch(() => {}), new Promise((r) => setTimeout(r, 8000))]); draw(); document.body.classList.add('ready'); prev = performance.now(); renderer.setAnimationLoop(loop);
  ui.hint(touchy ? 'drag on the left to walk. the lake is on the right' : 'WASD or click to walk. the lake is on the right', 9000); { const id = location.hash.slice(1); if (id === 'inside') enter('inside'); else if (['projects', 'about', 'hello'].includes(id) || projects.some((p) => p.id === id)) ui.show(id); }
  setTimeout(rooms, 2500);
  if (import.meta.env.DEV) window.app = { P, out, get home() { return home; }, step, draw, enter, use, walk, jump, quality, ui, keys, renderer, cam, get place() { return place; }, get iced() { return iced; }, get rest() { return rest; }, get goal() { return goal; }, look: (y, p, f) => { yaw = yawGoal = y; pitch = pitchGoal = p; far = farGoal = f; snap = true; aim(0, 0); }, stop: () => renderer.setAnimationLoop(null) };
}

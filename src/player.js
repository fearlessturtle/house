// The little music player that you hold in your hands.
import * as THREE from 'three';
import { Kit } from './kit.js';

const W = 240, H = 372, FONT = 'Consolas, "Cascadia Code Variable", monospace';
export function makePlayer() {
  const root = new THREE.Group(), k = new Kit(), canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; const x = canvas.getContext('2d'), texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  k.box(0.42, 0.65, 0.06, '#ff8fc8', 0, -0.325, 0, { round: 0.028 }); for (const s of [-1, 1]) { // two blocky hands hold it from the sides
    k.box(0.1, 0.16, 0.13, '#ffdccb', s * 0.235, -0.32, -0.02, { round: 0 }); for (let i = 0; i < 3; i++) k.box(0.05, 0.034, 0.05, '#ffd2be', s * 0.2, -0.305 + i * 0.045, 0.045, { round: 0 }); k.box(0.05, 0.1, 0.05, '#ffdccb', s * 0.185, -0.2, 0.045, { round: 0, r: [0, 0, s * 0.3] }); k.box(0.17, 0.06, 0.17, '#a9e4ff', s * 0.265, -0.385, -0.03, { round: 0 }); k.box(0.16, 0.5, 0.16, '#33205a', s * 0.29, -0.87, -0.05, { round: 0, r: [0, 0, s * 0.1] });
  } root.add(k.build({ cast: false, receive: false })); root.visible = false;
  const front = new THREE.Mesh(new THREE.PlaneGeometry(0.385, 0.597), new THREE.MeshBasicMaterial({ map: texture })); front.position.z = 0.0615; front.userData.act = 'player'; root.add(front); let n = 0, at = 0; const home = new THREE.Vector3();
  const mark = (kind, a, b, s) => { x.beginPath(); const tri = (o, d) => { x.moveTo(a + o - (d * s) / 2, b - s); x.lineTo(a + o + (d * s) / 2, b); x.lineTo(a + o - (d * s) / 2, b + s); }; if (kind === 'next') { tri(-s * 0.5, 1); tri(s * 0.5, 1); } else if (kind === 'prev') { tri(-s * 0.5, -1); tri(s * 0.5, -1); } else if (kind === 'play') tri(2, 1.6); else { x.rect(a - s * 0.75, b - s, s * 0.5, s * 2); x.rect(a + s * 0.25, b - s, s * 0.5, s * 2); } x.fill(); };
  function draw(music) {
    x.fillStyle = '#ffc4e2'; x.fillRect(0, 0, W, H); x.fillStyle = '#241640'; x.beginPath(); x.roundRect(12, 12, W - 24, 164, 12); x.fill(); x.textAlign = 'left'; x.fillStyle = '#b4efd4'; x.font = `600 13px ${FONT}`; x.fillText(`${(music?.song ?? 0) + 1}/${music?.count ?? 9}`, 24, 36); x.textAlign = 'right'; x.fillText(music?.playing ? 'playing' : 'paused', W - 24, 36);
    x.textAlign = 'center'; x.fillStyle = '#ffd3e8'; x.font = `700 18px ${FONT}`; x.fillText(music?.title ?? 'music.mp4', W / 2, 66, 206); if (music?.artist) { x.fillStyle = '#cbb5ff'; x.font = `600 12px ${FONT}`; x.fillText(music.artist.toLowerCase(), W / 2, 83); } const lv = music?.playing ? music.levels() : null; for (let i = 0; i < 12; i++) { const h = 4 + (lv ? (lv[1 + i] / 255) * 52 : 0); x.fillStyle = ['#ffb4d8', '#cbb5ff', '#a9dcff', '#b4efd4', '#ffeab0'][i % 5]; x.fillRect(30 + i * 15.4, 146 - h, 11, h); } x.fillStyle = '#5a4488'; x.fillRect(28, 158, W - 56, 5); x.fillStyle = '#ffb4d8'; x.fillRect(28, 158, (W - 56) * (music?.at ?? 0), 5);
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(W / 2, 274, 82, 0, 7); x.fill(); x.fillStyle = '#ffd3e8'; x.beginPath(); x.arc(W / 2, 274, 32, 0, 7); x.fill(); x.fillStyle = '#4a2f86'; mark(music?.playing ? 'pause' : 'play', W / 2, 274, 12); mark('prev', W / 2 - 57, 274, 9); mark('next', W / 2 + 57, 274, 9); texture.needsUpdate = true;
  }
  draw();
  return {
    root, front, press(uv) { const a = (uv.x - 0.5) * W, b = (1 - uv.y) * H - 274; return Math.hypot(a, b) < 36 ? 'play' : Math.abs(b) < 92 && Math.abs(a) > 20 ? (a > 0 ? 'next' : 'prev') : 'play'; },
    step(cam, dt, show, big, music, t) {
      at += ((show ? 1 : 0) - at) * Math.min(1, dt * 6); root.visible = at > 0.02; if (!root.visible) return; const D = 1.35, h = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * D, w = h * cam.aspect;
      const s = (big ? 1 : 0.62) * Math.min(1, w / 0.38); root.scale.setScalar(root.scale.x + (s - root.scale.x) * Math.min(1, dt * 7)); home.set(Math.max(0, Math.min(w - 0.36 * s, big ? 0.4 : 9)), big ? -0.17 : -h + 0.25, -D); home.y -= (1 - at) * 0.9; home.y += Math.sin(t * 1.4) * 0.006;
      root.quaternion.copy(cam.quaternion); root.position.copy(home).applyQuaternion(cam.quaternion).add(cam.position); root.rotateX(-0.12); root.updateMatrixWorld(true); if (n++ % 5 === 0) draw(music);
    },
  };
}

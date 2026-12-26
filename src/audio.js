// All sounds are made in the browser. Nothing plays until the visitor turns sound on.
let ctx, out, engine, engineGain, low;
import { makeJukebox } from './jukebox.js';

let music;
export const audio = {
  // songs for the sofa. Asking for music turns the sound on.
  get music() { return music; },
  playMusic() { if (!this.on) this.toggle(); music ??= makeJukebox(ctx, out); music.start(); },
  // the buttons of the music player
  musicKey(k) { if (k === 'play' && music?.playing && this.on) return music.stop(); if (music && k !== 'play') music.skip(k === 'next' ? 1 : -1); this.playMusic(); },
  // the context and the way out, for the piano
  get ctx() { return ctx; }, get out() { return out; },
  on: false,
  toggle() {
    if (!ctx) {
      ctx = new AudioContext(); out = ctx.createGain(); out.connect(ctx.destination);
      // the sound of the skates: soft noise that follows the speed
      engine = ctx.createBufferSource(); const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; engine.buffer = b; engine.loop = true; engineGain = ctx.createGain(); engineGain.gain.value = 0;
      low = ctx.createBiquadFilter(); low.type = 'bandpass'; low.Q.value = 0.7; low.frequency.value = 900; engine.connect(low).connect(engineGain).connect(out); engine.start();
    }
    ctx.resume(); this.on = !this.on; out.gain.setTargetAtTime(this.on ? 0.5 : 0, ctx.currentTime, 0.05); music?.hush(!this.on); if (this.on) this.chime(); return this.on;
  },
  drive(speed) { if (!this.on) return; engineGain.gain.setTargetAtTime(Math.min(0.12, speed * 0.012), ctx.currentTime, 0.1); low.frequency.setTargetAtTime(900 + speed * 260, ctx.currentTime, 0.1); },
  tone(type, from, to, len, vol, delay = 0) {
    if (!this.on) return; const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.05);
  },
  hop() { this.tone('triangle', 420, 980, 0.28, 0.2); this.tone('sine', 840, 1700, 0.3, 0.08, 0.05); },
  star() { [784, 988, 1175, 1568].forEach((n, i) => this.tone('sine', n, n, 0.45, 0.14, i * 0.06)); },
  bump(v) { this.tone('sine', 150, 48, 0.18, Math.min(0.5, v * 0.05)); },
  chime() { [523, 659, 784].forEach((n, i) => this.tone('sine', n, n, 0.5, 0.14, i * 0.08)); },
  // blades on the ice, and a pan with hot butter
  noise(freq, len, vol, delay = 0) { if (!this.on) return; const t = ctx.currentTime + delay, n = Math.ceil(ctx.sampleRate * len), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / n) * Math.PI); const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(t); },
};

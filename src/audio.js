// All sounds are made in the browser. Nothing plays until the visitor turns sound on.
let ctx, out, engine, engineGain;
import { makeMusic } from './music.js';

let music;
export const audio = {
  // songs for the sofa. Asking for music turns the sound on.
  get music() { return music; },
  playMusic() { if (!this.on) this.toggle(); music ??= makeMusic(ctx, out); music.start(); },
  // the buttons of the music player
  musicKey(k) { if (k === 'play' && music?.playing && this.on) return music.stop(); if (music && k !== 'play') music.skip(k === 'next' ? 1 : -1); this.playMusic(); },
  on: false,
  toggle() {
    if (!ctx) {
      ctx = new AudioContext(); out = ctx.createGain(); out.connect(ctx.destination);
      engine = ctx.createOscillator(); engine.type = 'triangle'; engineGain = ctx.createGain(); engineGain.gain.value = 0;
      const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 340; engine.connect(low).connect(engineGain).connect(out); engine.start();
    }
    ctx.resume(); this.on = !this.on; out.gain.setTargetAtTime(this.on ? 0.5 : 0, ctx.currentTime, 0.05); if (this.on) this.chime(); return this.on;
  },
  drive(speed) { if (!this.on) return; engine.frequency.setTargetAtTime(46 + Math.abs(speed) * 6, ctx.currentTime, 0.08); engineGain.gain.setTargetAtTime(0.05 + Math.min(0.13, Math.abs(speed) * 0.012), ctx.currentTime, 0.1); },
  tone(type, from, to, len, vol, delay = 0) {
    if (!this.on) return; const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.05);
  },
  roar() {
    if (!this.on) return; const t = ctx.currentTime, g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 5; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1500, t + 0.25); f.frequency.linearRampToValueAtTime(220, t + 1.1);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15); f.connect(g).connect(out);
    for (const n of [92, 95, 188]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(n, t); o.frequency.linearRampToValueAtTime(n * 1.6, t + 0.25); o.frequency.linearRampToValueAtTime(n * 0.7, t + 1.1); o.connect(f); o.start(t); o.stop(t + 1.2); }
  },
  hop() { this.tone('triangle', 420, 980, 0.28, 0.2); this.tone('sine', 840, 1700, 0.3, 0.08, 0.05); },
  star() { [784, 988, 1175, 1568].forEach((n, i) => this.tone('sine', n, n, 0.45, 0.14, i * 0.06)); },
  bump(v) { this.tone('sine', 150, 48, 0.18, Math.min(0.5, v * 0.05)); },
  chime() { [523, 659, 784].forEach((n, i) => this.tone('sine', n, n, 0.5, 0.14, i * 0.08)); },
  splash() { this.tone('sine', 420, 70, 0.5, 0.35); this.tone('triangle', 900, 160, 0.35, 0.12, 0.05); },
};

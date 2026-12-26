// Songs for the music player, played by the browser itself. No recordings are used.
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const SONGS = [
  { title: 'pastel_rain.mp4', bpm: 74, chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], scale: [72, 74, 76, 79, 81, 84], lead: 'triangle', drums: 1, seed: 3 },
  { title: 'sofa_cloud.mp4', bpm: 86, chords: [[57, 61, 64, 68], [54, 57, 61, 64], [50, 54, 57, 61], [52, 56, 59, 62]], scale: [73, 76, 78, 81, 83, 85], lead: 'sine', drums: 1, seed: 8 },
  { title: 'moon_box.mp4', bpm: 62, chords: [[50, 57, 61, 66], [47, 54, 57, 62], [55, 59, 62, 66], [57, 61, 64, 67]], scale: [74, 76, 78, 81, 83, 86], lead: 'sine', drums: 0, seed: 21 },
  { title: 'pixel_candy.mp4', bpm: 118, chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]], scale: [72, 76, 79, 81, 84, 88], lead: 'square', drums: 1, seed: 33, busy: 0.4 },
  { title: 'neon_sea.mp4', bpm: 98, chords: [[57, 60, 64, 71], [53, 57, 60, 67], [48, 55, 60, 64], [55, 59, 62, 69]], scale: [69, 72, 74, 76, 79, 81], lead: 'sawtooth', drums: 1, seed: 47, busy: 0.55 },
];
const dice = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

export function makeMusic(ctx, out) {
  const bus = ctx.createGain(), soft = ctx.createBiquadFilter(), ear = ctx.createAnalyser(); bus.gain.value = 0; soft.type = 'lowpass'; soft.frequency.value = 2600; bus.connect(soft).connect(ear).connect(out); ear.fftSize = 64; const bins = new Uint8Array(ear.frequencyBinCount);
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  let song = 0, step = 0, next = 0, timer = 0;
  const note = (type, m, t, len, vol, attack = 0.012) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = hz(m); o.detune.value = Math.sin(t * 2) * 6; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(bus); o.start(t); o.stop(t + len + 0.05); };
  const hiss = (t, len, vol, f, type = 'highpass') => { const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(q).connect(g).connect(bus); s.start(t, Math.random() * 0.8); s.stop(t + len + 0.02); };
  const kick = (t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24); o.connect(g).connect(bus); o.start(t); o.stop(t + 0.3); };
  function play(t) { // one sixteenth of a bar
    const s = SONGS[song], i = step % 16, bar = Math.floor(step / 16), chord = s.chords[bar % 4], beat = 60 / s.bpm;
    if (i === 0) { chord.forEach((m, n) => note('triangle', m, t + n * 0.02, beat * 3.6, 0.09, 0.03)); note('sine', chord[0] - 12, t, beat * 1.8, 0.24, 0.02); } if (i === 10) { chord.slice(1).forEach((m) => note('sine', m + 12, t, beat * 1.4, 0.05)); note('sine', chord[0] - 12, t, beat, 0.16, 0.02); }
    const phrase = (bar % 2) * 16 + i + Math.floor(bar / 4) % 3 * 64; if (i % 2 === 0 && dice(phrase + s.seed) > (s.busy ?? (s.drums ? 0.62 : 0.45))) note(s.lead, s.scale[Math.floor(dice(phrase * 3 + s.seed) * s.scale.length)], t, beat * (s.drums ? 0.9 : 1.9), s.lead === 'square' || s.lead === 'sawtooth' ? 0.035 : 0.085);
    if (s.drums) { if (i === 0 || i === 7 || i === 10) kick(t); if (i === 4 || i === 12) hiss(t, 0.16, 0.13, 1500, 'bandpass'); if (i % 2 === 0) hiss(t, 0.05, i % 4 ? 0.05 : 0.028, 7000); } if (Math.random() < 0.25) hiss(t + Math.random() * 0.1, 0.012, 0.035, 3000); // the crackle of a record
  }
  function ahead() { const s = SONGS[song], len = 60 / s.bpm / 4; if (next < ctx.currentTime) next = ctx.currentTime + 0.05; while (next < ctx.currentTime + 0.35) { play(next + (step % 2 ? len * 0.22 : 0)); next += len; step++; if (step >= 512) { step = 0; song = (song + 1) % SONGS.length; } } }
  return {
    get playing() { return !!timer; }, get song() { return song; }, get count() { return SONGS.length; }, get title() { return SONGS[song].title; }, get at() { return (step % 512) / 512; },
    start() { if (timer) return; step = 0; next = 0; bus.gain.setTargetAtTime(0.9, ctx.currentTime, 0.25); ahead(); timer = setInterval(ahead, 90); },
    stop() { clearInterval(timer); timer = 0; bus.gain.setTargetAtTime(0, ctx.currentTime, 0.25); },
    skip(by) { song = (song + by + SONGS.length) % SONGS.length; step = 0; },
    levels() { ear.getByteFrequencyData(bins); return bins; },
  };
}

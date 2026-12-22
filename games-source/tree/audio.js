// The KiSS Tree score: an original synthwave lullaby in C. Layers join as the tree comes alive.
// pad (story) -> bells + bass + soft kick (lit) -> melody (1st ornament) -> hats + snare (3) -> sparkle + counter-line (5).
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const PENTA = [0, 2, 4, 7, 9];
const BPM = 88, BEAT = 60 / BPM, BAR = BEAT * 4;
// Cmaj9 - Am9 - Fmaj9 - G6/9
const CHORDS = [[48, 55, 59, 62, 64], [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [43, 50, 52, 57, 59]];
const ROOTS = [36, 33, 29, 31];
// melody in eighth notes: [start, midi, length]
const MEL = [
  [[0, 76, 1], [1, 79, 1], [2, 81, 2], [4, 79, 1], [5, 76, 1], [6, 74, 2]],
  [[0, 72, 1], [1, 76, 1], [2, 79, 3], [6, 76, 2]],
  [[0, 77, 1], [1, 76, 1], [2, 74, 1], [3, 72, 1], [4, 74, 2], [6, 69, 2]],
  [[0, 71, 1], [1, 74, 1], [2, 79, 2], [4, 76, 2], [6, 74, 2]],
];
const MEL_B = [
  [[0, 79, 2], [2, 81, 1], [3, 84, 1], [4, 83, 2], [6, 79, 2]],
  [[0, 81, 2], [2, 79, 1], [3, 76, 1], [4, 79, 4]],
  [[0, 77, 1], [1, 81, 1], [2, 84, 2], [4, 81, 1], [5, 79, 1], [6, 77, 2]],
  [[0, 79, 3], [3, 76, 1], [4, 74, 2], [6, 71, 2]],
];

export class Score {
  constructor() { this.on = false; this.muted = false; this.bar = 0; this.L = { pad: 1, bells: 0, beat: 0, melody: 0, hats: 0, sparkle: 0 }; }
  init() {
    if (this.ctx) return;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.ctx = new A();
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : .85; this.master.connect(c.destination);
    try { this.rec = c.createMediaStreamDestination(); this.master.connect(this.rec); } catch (e) { this.rec = null; }
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.connect(this.master);
    this.dry = c.createGain(); this.dry.gain.value = .8; this.dry.connect(comp);
    const len = c.sampleRate * 3.4, ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4); }
    this.verb = c.createConvolver(); this.verb.buffer = ir; const wet = c.createGain(); wet.gain.value = .5; this.verb.connect(wet); wet.connect(comp);
    this.send = c.createGain(); this.send.connect(this.verb);
    const n = c.sampleRate; this.noise = c.createBuffer(1, n, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  resume() { this.init(); if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : .85, this.ctx.currentTime, .1); }
  layer(k, v = 1) { this.L[k] = v; }
  out(node, wet = .6) { node.connect(this.dry); if (wet) { const g = this.ctx.createGain(); g.gain.value = wet; node.connect(g); g.connect(this.send); } }
  at(when) { return this.ctx.currentTime + Math.max(0, when); }

  bell(midi, when = 0, vel = .5, bright = 1) {
    if (!this.ctx) return; const c = this.ctx, t = this.at(when), f = mtof(midi);
    const car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    car.frequency.value = f; mod.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 2.2 * bright, t); mg.gain.exponentialRampToValueAtTime(f * .05, t + 1.4);
    mod.connect(mg); mg.connect(car.frequency); car.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * .3, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + 3);
    this.out(g, .8); car.start(t); mod.start(t); car.stop(t + 3.1); mod.stop(t + 3.1);
  }
  lead(midi, when, dur, vel = .5) {
    const c = this.ctx, t = this.at(when), f = mtof(midi);
    const o = c.createOscillator(), o2 = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), lp = c.createBiquadFilter(), g = c.createGain();
    o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2; lfo.frequency.value = 5.2; lg.gain.value = f * .006;
    lfo.connect(lg); lg.connect(o.frequency); lp.type = 'lowpass'; lp.frequency.value = 2600;
    const g2 = c.createGain(); g2.gain.value = .25; o2.connect(g2); g2.connect(lp); o.connect(lp); lp.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * .14, t + .03); g.gain.setValueAtTime(vel * .12, t + dur * .7); g.gain.exponentialRampToValueAtTime(.0005, t + dur + .5);
    this.out(g, .7); for (const x of [o, o2, lfo]) { x.start(t); x.stop(t + dur + .6); }
  }
  pad(notes, when, dur, vol = .04) {
    const c = this.ctx, t = this.at(when);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(450, t); lp.frequency.linearRampToValueAtTime(1400, t + dur * .5); lp.frequency.linearRampToValueAtTime(550, t + dur); lp.Q.value = 2;
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.linearRampToValueAtTime(0, t + dur + .8);
    lp.connect(g); this.out(g, .7);
    for (const n of notes) for (const d of [-8, 8]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(n + 12); o.detune.value = d; o.connect(lp); o.start(t); o.stop(t + dur + 1); }
  }
  bass(midi, when, dur) {
    const c = this.ctx, t = this.at(when), o = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = mtof(midi); lp.type = 'lowpass'; lp.frequency.setValueAtTime(700, t); lp.frequency.exponentialRampToValueAtTime(180, t + dur); lp.Q.value = 4;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(lp); lp.connect(g); this.out(g, 0); o.start(t); o.stop(t + dur + .05);
  }
  kick(when) {
    const c = this.ctx, t = this.at(when), o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .14);
    g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.connect(g); this.out(g, 0); o.start(t); o.stop(t + .5);
  }
  hit(when, freq, q, dur, vol, wet = .3, type = 'bandpass') {
    const c = this.ctx, t = this.at(when), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    s.connect(f); f.connect(g); this.out(g, wet); s.start(t, Math.random() * .5); s.stop(t + dur + .05);
  }
  startMusic() {
    if (!this.ctx || this.on) return; this.on = true; this.next = this.ctx.currentTime + .15;
    const tick = () => {
      if (!this.on) return;
      while (this.next < this.ctx.currentTime + .8) { this.scheduleBar(this.next - this.ctx.currentTime, this.bar); this.bar++; this.next += BAR; }
      setTimeout(tick, 180);
    }; tick();
  }
  scheduleBar(w, b) {
    const L = this.L, i = b % 4, ch = CHORDS[i], E = BEAT / 2;
    if (L.pad) this.pad(ch, w, BAR, L.beat ? .03 : .045);
    if (L.bells) for (let k = 0; k < 8; k++) if (k % 2 === 0 || Math.random() < .35) { const n = 84 + PENTA[(k * 3 + i) % 5] - (k % 4 === 3 ? 12 : 0); this.bell(n, w + k * E, .07 + (k % 2 ? 0 : .04), .5); }
    if (L.beat) {
      this.bass(ROOTS[i], w, BEAT * 1.4); this.bass(ROOTS[i], w + BEAT * 1.5, BEAT * .9); this.bass(ROOTS[i] + 12, w + BEAT * 2.5, BEAT * .5); this.bass(ROOTS[i] + 7, w + BEAT * 3, BEAT * .9);
      this.kick(w); this.kick(w + BEAT * 2.5); if (L.hats) this.kick(w + BEAT * 1.5);
    }
    if (L.hats) {
      for (let k = 0; k < 8; k++) this.hit(w + k * E, 8000, .7, k % 2 ? .04 : .07, k % 2 ? .03 : .05, .1, 'highpass');
      this.hit(w + BEAT, 1900, .8, .22, .12, .5); this.hit(w + BEAT * 3, 1900, .8, .22, .12, .5);
    }
    if (L.melody) {
      const phrase = (Math.floor(b / 4) % 2 && L.sparkle) ? MEL_B : MEL;
      for (const [s, m, l] of phrase[i]) { this.lead(m, w + s * E, l * E * .95, .8); if (L.sparkle) this.bell(m + 12, w + s * E, .08, .4); }
    }
    if (L.sparkle) for (let k = 0; k < 4; k++) if (Math.random() < .5) this.bell(96 + PENTA[(Math.random() * 5) | 0], w + (k * 2 + 1) * E, .05, .3);
  }
  chord(i = 0, when = 0, vel = .5) { CHORDS[i % 4].forEach((n, k) => this.bell(n + 24, when + k * .06, vel)); }
  noteFor(i) { return 72 + PENTA[i % 5] + Math.floor(i / 5) * 12 % 24; }
  buzz(dur = .9) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 120;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 3;
    const g = c.createGain(); g.gain.value = 0;
    for (let k = 0; k < 9; k++) { const tt = t + k * dur / 10 + Math.random() * .04; g.gain.setValueAtTime(Math.random() < .55 ? .05 : 0, tt); }
    g.gain.setValueAtTime(.012, t + dur); g.gain.exponentialRampToValueAtTime(.0001, t + dur + 1.2);
    o.connect(bp); bp.connect(g); g.connect(this.dry); o.start(t); o.stop(t + dur + 1.3);
  }
  whoosh(vol = .12, dur = .9) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.noise; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + dur * .5); f.frequency.exponentialRampToValueAtTime(500, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .35); g.gain.linearRampToValueAtTime(0, t + dur);
    s.connect(f); f.connect(g); this.out(g, .5); s.start(t); s.stop(t + dur + .05);
  }
  shimmer() { if (!this.ctx) return; [0, 2, 4, 7, 9, 12, 14, 16].forEach((d, k) => this.bell(84 + d, k * .05, .18, .7)); }
}

// Generative score for the KiSS Tree: dreamy synth pad + FM bell chimes + a little neon buzz.
const PENTA = [0, 2, 4, 7, 9];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
// Cmaj9 - Am9 - Fmaj9 - G6/9 (midi)
const CHORDS = [[48, 55, 59, 62, 64], [45, 52, 55, 59, 60], [41, 48, 52, 55, 57], [43, 50, 52, 57, 59]];

export class Score {
  constructor() { this.on = false; this.muted = false; this.bar = 0; this.next = 0; }
  init() {
    if (this.ctx) return;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.ctx = new A();
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : .8; this.master.connect(c.destination);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.connect(this.master);
    this.dry = c.createGain(); this.dry.gain.value = .8; this.dry.connect(comp);
    // reverb from a generated impulse
    const len = c.sampleRate * 3.2, ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    this.verb = c.createConvolver(); this.verb.buffer = ir; const wet = c.createGain(); wet.gain.value = .55; this.verb.connect(wet); wet.connect(comp);
    this.send = c.createGain(); this.send.gain.value = 1; this.send.connect(this.verb);
  }
  resume() { this.init(); if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : .8, this.ctx.currentTime, .1); }
  out(node, wet = .6) { node.connect(this.dry); const g = this.ctx.createGain(); g.gain.value = wet; node.connect(g); g.connect(this.send); }

  bell(midi, when = 0, vel = .5, bright = 1) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime + when, f = mtof(midi);
    const car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    car.frequency.value = f; mod.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 2.2 * bright, t); mg.gain.exponentialRampToValueAtTime(f * .05, t + 1.4);
    mod.connect(mg); mg.connect(car.frequency); car.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * .32, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + 3.2);
    this.out(g, .8); car.start(t); mod.start(t); car.stop(t + 3.3); mod.stop(t + 3.3);
    // octave shimmer
    const o2 = c.createOscillator(), g2 = c.createGain(); o2.type = 'sine'; o2.frequency.value = f * 2.001;
    g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(vel * .08, t + .01); g2.gain.exponentialRampToValueAtTime(.0005, t + 1.8);
    o2.connect(g2); this.out(g2, .9); o2.start(t); o2.stop(t + 1.9);
  }
  pad(notes, when, dur, vol = .045) {
    const c = this.ctx, t = c.currentTime + when;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(1500, t + dur * .5); lp.frequency.linearRampToValueAtTime(600, t + dur); lp.Q.value = 2;
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .35); g.gain.linearRampToValueAtTime(0, t + dur + .8);
    lp.connect(g); this.out(g, .7);
    for (const n of notes) for (const d of [-7, 7]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(n + 12); o.detune.value = d; o.connect(lp); o.start(t); o.stop(t + dur + 1);
    }
    const sub = c.createOscillator(), sg = c.createGain(); sub.frequency.value = mtof(notes[0] - 12); sg.gain.setValueAtTime(0, t); sg.gain.linearRampToValueAtTime(vol * 1.4, t + 1); sg.gain.linearRampToValueAtTime(0, t + dur + .5);
    sub.connect(sg); sg.connect(this.dry); sub.start(t); sub.stop(t + dur + 1);
  }
  startMusic() {
    if (!this.ctx || this.on) return; this.on = true; this.next = this.ctx.currentTime + .1;
    const tick = () => {
      if (!this.on) return;
      while (this.next < this.ctx.currentTime + .6) {
        const ch = CHORDS[this.bar % 4], when = this.next - this.ctx.currentTime, BAR = 4.8;
        this.pad(ch, when, BAR);
        // sparkle arpeggio: a few soft bells on an 8th grid
        for (let i = 0; i < 8; i++) if (Math.random() < .42) {
          const root = 72 + (ch[0] % 12); const n = root + PENTA[(Math.random() * 5) | 0] + (Math.random() < .3 ? 12 : 0);
          this.bell(n, when + i * BAR / 8, .12 + Math.random() * .1, .6);
        }
        this.bar++; this.next += BAR;
      }
      setTimeout(tick, 200);
    }; tick();
  }
  chord(i = 0, when = 0, vel = .5) { const ch = CHORDS[i % 4]; ch.forEach((n, k) => this.bell(n + 24, when + k * .06, vel)); }
  noteFor(i) { const o = Math.floor(i / 5); return 72 + PENTA[i % 5] + o * 12; }
  buzz(dur = .9) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 120;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 3;
    const g = c.createGain(); g.gain.value = 0;
    for (let k = 0; k < 9; k++) { const tt = t + k * dur / 10 + Math.random() * .04; g.gain.setValueAtTime(Math.random() < .55 ? .05 : 0, tt); }
    g.gain.setValueAtTime(.012, t + dur); g.gain.exponentialRampToValueAtTime(.0001, t + dur + 1.2);
    o.connect(bp); bp.connect(g); g.connect(this.dry); o.start(t); o.stop(t + dur + 1.3);
  }
  whoosh(vol = .12) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime, n = c.sampleRate * .9;
    const b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + .45); f.frequency.exponentialRampToValueAtTime(500, t + .9);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .3); g.gain.linearRampToValueAtTime(0, t + .9);
    s.connect(f); f.connect(g); this.out(g, .5); s.start(t);
  }
}

/* The band: drums, bass, distorted power chords, organ, choir, sleigh bells. Web Audio only, no files.
   Everything is scheduled on the audio clock one beat ahead by the engine's sequencer. */
import { partAt, chordAt } from './songs.js';

let bus = null, busFor = null;
function dist(A) {
  if (busFor === A.ac && bus) return bus;
  const ac = A.ac, inp = ac.createGain(), ws = ac.createWaveShaper(), lp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), out = ac.createGain(), pk = ac.createBiquadFilter();
  const n = 1024, c = new Float32Array(n), k = 28; for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = (1 + k) * x / (1 + k * Math.abs(x)); }
  ws.curve = c; ws.oversample = '2x'; inp.gain.value = 1.6; hp.type = 'highpass'; hp.frequency.value = 110; lp.type = 'lowpass'; lp.frequency.value = 3400; lp.Q.value = .7;
  pk.type = 'peaking'; pk.frequency.value = 800; pk.gain.value = -5; pk.Q.value = 1; out.gain.value = .16;
  inp.connect(hp); hp.connect(ws); ws.connect(pk); pk.connect(lp); lp.connect(out); out.connect(A.m); const s = ac.createGain(); s.gain.value = .12; out.connect(s); s.connect(A.rv);
  bus = inp; busFor = ac; return bus;
}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function osc(A, type, f, t, a, d, v, dest, o = {}) {
  const ac = A.ac, os = ac.createOscillator(), g = ac.createGain(); os.type = type; os.frequency.setValueAtTime(f, t); if (o.det) os.detune.value = o.det;
  if (o.slide) os.frequency.exponentialRampToValueAtTime(Math.max(20, f * o.slide), t + (o.sd || d));
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); if (o.hold) g.gain.setValueAtTime(v, t + o.hold); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  let n = os; if (o.lp) { const f2 = ac.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = o.lp; if (o.q) f2.Q.value = o.q; os.connect(f2); n = f2; }
  n.connect(g); g.connect(dest || A.m); if (o.rev) { const s = ac.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(A.rv); }
  os.start(t); os.stop(t + d + .05); return g;
}
function noise(A, t, d, v, f, q, type = 'bandpass', rev = 0) {
  const ac = A.ac, s = ac.createBufferSource(), bq = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = A.nzb; bq.type = type; bq.frequency.value = f; bq.Q.value = q;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.004, d * .2)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(bq); bq.connect(g); g.connect(A.m); if (rev) { const r = ac.createGain(); r.gain.value = rev; g.connect(r); r.connect(A.rv); }
  s.start(t, Math.random() * .4); s.stop(t + d + .05);
}
export const kit = {
  kick(A, t, v = 1) { osc(A, 'sine', 150, t, .002, .34, .9 * v, null, { slide: .28, sd: .12 }); noise(A, t, .02, .25 * v, 3000, .8); },
  snare(A, t, v = 1) { noise(A, t, .2, .42 * v, 1900, .6, 'bandpass', .25); osc(A, 'triangle', 190, t, .001, .11, .3 * v, null, { slide: .7 }); },
  hat(A, t, v = 1, open = 0) { noise(A, t, open ? .28 : .045, .12 * v, 9000, 1.1, 'highpass'); },
  crash(A, t, v = 1) { noise(A, t, 2.2, .2 * v, 5200, .4, 'highpass', .4); noise(A, t, 1.2, .08 * v, 9000, .6); },
  clap(A, t, v = 1) { for (let i = 0; i < 3; i++) noise(A, t + i * .011, .09 + i * .03, .2 * v, 1300, .9, 'bandpass', .3); },
  tom(A, t, f = 110, v = 1) { osc(A, 'sine', f, t, .002, .45, .55 * v, null, { slide: .55, rev: .15 }); },
  stick(A, t, v = 1) { osc(A, 'square', 1900, t, .001, .035, .05 * v, null, { lp: 4200 }); osc(A, 'sine', 900, t, .001, .05, .08 * v); },
  sleigh(A, t, v = 1) { for (let i = 0; i < 2; i++) noise(A, t + i * .018, .07, .05 * v, 10500, 2.5); },
  bass(A, m, t, d, v = 1) { osc(A, 'sawtooth', hz(m), t, .006, d, .16 * v, null, { lp: 520, q: 2.5, hold: d * .55 }); osc(A, 'sine', hz(m), t, .006, d, .18 * v, null, { hold: d * .6 }); },
  gtr(A, m, t, d, v = 1, mute = 0) {
    const b = dist(A); for (const [iv, det] of [[0, -6], [7, 5], [12, 3], [0, 9]]) osc(A, 'sawtooth', hz(m + iv), t, .004, d, .09 * v, b, { det, lp: mute ? 700 : 4200, hold: mute ? 0 : d * .5 });
  },
  organ(A, ms, t, d, v = 1) { for (const m of ms) { osc(A, 'sine', hz(m), t, .03, d, .035 * v, null, { hold: d * .7, rev: .4 }); osc(A, 'sine', hz(m + 12), t, .03, d, .02 * v, null, { hold: d * .7, rev: .4 }); osc(A, 'triangle', hz(m + 19), t, .03, d * .7, .008 * v, null, { rev: .4 }); } },
  choir(A, ms, t, d, v = 1) {
    const ac = A.ac; for (const m of ms) for (const det of [-7, 7]) {
      const os = ac.createOscillator(), b1 = ac.createBiquadFilter(), b2 = ac.createBiquadFilter(), g = ac.createGain(), r = ac.createGain();
      os.type = 'sawtooth'; os.frequency.value = hz(m); os.detune.value = det; b1.type = b2.type = 'bandpass'; b1.frequency.value = 720; b2.frequency.value = 1180; b1.Q.value = 3; b2.Q.value = 5;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05 * v, t + Math.min(.35, d * .3)); g.gain.setValueAtTime(.05 * v, t + d * .75); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      os.connect(b1); os.connect(b2); b1.connect(g); b2.connect(g); g.connect(A.m); r.gain.value = .7; g.connect(r); r.connect(A.rv); os.start(t); os.stop(t + d + .05);
    }
  },
  glock(A, m, t, v = 1) { osc(A, 'sine', hz(m), t, .002, 1.1, .07 * v, null, { rev: .45 }); osc(A, 'sine', hz(m) * 2.76, t, .001, .3, .025 * v, null, { rev: .3 }); },
  riser(A, t, d, v = 1) { const ac = A.ac, s = ac.createBufferSource(), bq = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = A.nzb; s.loop = true; bq.type = 'bandpass'; bq.Q.value = 2; bq.frequency.setValueAtTime(400, t); bq.frequency.exponentialRampToValueAtTime(7000, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12 * v, t + d); g.gain.linearRampToValueAtTime(0, t + d + .05); s.connect(bq); bq.connect(g); g.connect(A.m); s.start(t); s.stop(t + d + .1); },
  roar(A, t, d = 3, v = 1) { const ac = A.ac; for (const [f, q] of [[900, .7], [2300, 1.2]]) { const s = ac.createBufferSource(), bq = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = A.nzb; s.loop = true; bq.type = 'bandpass'; bq.frequency.value = f; bq.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11 * v, t + .35); g.gain.setTargetAtTime(0, t + d * .4, d * .3); s.connect(bq); bq.connect(g); g.connect(A.m); const r = ac.createGain(); r.gain.value = .5; g.connect(r); r.connect(A.rv); s.start(t, Math.random()); s.stop(t + d * 1.6); } },
  bell(A, m, t, v = 1) { const f = hz(m); osc(A, 'sine', f, t, .002, 2.4, .2 * v, null, { rev: .35 }); osc(A, 'sine', f * 2.005, t, .002, 1.5, .09 * v, null, { rev: .35 }); osc(A, 'sine', f * 3.01, t, .001, .9, .05 * v, null, { rev: .3 }); osc(A, 'sine', f * 4.2, t, .001, .45, .03 * v, null, { rev: .2 }); osc(A, 'triangle', f * 6.3, t, .001, .06, .05 * v); },
  great(A, t, m = 38, v = 1) { kit.bell(A, m, t, 1.4 * v); kit.bell(A, m + 12, t, .8 * v); osc(A, 'sine', hz(m - 12), t, .01, 4.5, .35 * v, null, { rev: .6 }); kit.kick(A, t, .8 * v); },
  thunk(A, t) { osc(A, 'square', 140, t, .002, .12, .05, null, { lp: 380 }); noise(A, t, .06, .05, 500, 1); },
};

/* the arrangement: what the band plays on song beat n */
function level(act, part) { if (part === 'count') return 0; if (part === 'end') return 9; return [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 2, c: 3, d: 3, e: 4 }, { a: 2, b: 3, build: 8, c: 4 }][act][part] || 2; }
export function bandBeat(A, act, s, n, t, spb, st) {
  const b = n, part = partAt(s, b), bpb = s.bpb, bi = b % bpb, bar = Math.floor(b / bpb), [cr, minor] = chordAt(s, b), root = s.band + cr, L = level(act, part);
  const nextPart = partAt(s, b + bpb), fillBar = nextPart !== part && part !== 'count', e = spb / 2, x = spb / 4, third = minor ? 3 : 4;
  const tri = [root + 12, root + 12 + third, root + 19], three = bpb === 3, en = st.energy || .5;
  if (L === 0) { kit.stick(A, t, bi === 0 ? 1.4 : 1); if (bi === 0 && bar === 0) kit.bell(A, s.mel + (s.minor ? 0 : 0), t, .4); return; }
  if (L === 9) {
    const last = act === 3 ? 140 : s.len - (bpb === 3 ? 3 : 4);
    if (b === partStart(s, 'end')) { kit.crash(A, t, 1.2); kit.kick(A, t); kit.gtr(A, root, t, spb * bpb * 1.6, 1.1); kit.bass(A, root - 12, t, spb * bpb * 1.4, 1.1); kit.choir(A, tri, t, spb * bpb * 1.6, .9); kit.roar(A, t + spb, 4, .6 + en * .5); }
    if (act === 3 && b >= 136 && b < 140) { for (let k = 0; k < 4; k++) kit.tom(A, t + k * x, 160 - (b - 136) * 18 - k * 6, .8); if (b === 139) kit.riser(A, t, spb, .9); }
    if (act === 3 && b === 140) { kit.crash(A, t, 1.4); kit.great(A, t, s.band - 12 + 2, 1); kit.gtr(A, root, t, 4.5, 1.2); kit.bass(A, root - 12, t, 4, 1.2); kit.choir(A, tri, t, 5, 1); kit.roar(A, t + .3, 6, 1.2); }
    if (act === 2 && b > 126 && b <= 135 && bi === 0) { kit.kick(A, t); kit.crash(A, t, .8); kit.gtr(A, root, t, spb * 2.6, 1); kit.bass(A, root - 12, t, spb * 2.6); }
    return;
  }
  // ---- drums
  if (L === 8) { // Joy build: snare roll that tightens, toms, riser
    const k = b - 84, sub = k < 4 ? 2 : 4; for (let i = 0; i < sub; i++) kit.snare(A, t + i * spb / sub, .45 + k * .07); kit.kick(A, t, .9); if (k === 0) kit.riser(A, t, spb * 8, .8); if (k === 7) kit.crash(A, t + spb * .98, 0);
    kit.bass(A, root - 12, t, spb * .9); return;
  }
  if (three) {
    if (L >= 1 && bi === 0) kit.tom(A, t, 82, .9);
    if (L === 1) { kit.hat(A, t + spb * (bi ? 0 : .5), .6); }
    if (L >= 2) { if (bi === 0) kit.kick(A, t); if (bi === 2 || (L >= 3 && bi === 1)) kit.snare(A, t, L >= 3 ? .9 : .7); kit.hat(A, t, .7); kit.hat(A, t + e, .5); }
    if (part === 'd' || L >= 4) { kit.kick(A, t + e, .55); if (L >= 4) kit.kick(A, t, .8); }
    if (L >= 3 && bi === 0 && (part !== 'd' || bar % 2 === 0)) kit.crash(A, t, part === 'c' ? 1 : .75);
  } else {
    if (act === 3 && part === 'a') { kit.kick(A, t, 1); if (bi % 2) kit.clap(A, t, .9); kit.sleigh(A, t); kit.sleigh(A, t + e, .7); }
    else {
      if (bi === 0 || bi === 2 || (L >= 3 && bi === 1 && act !== 0)) kit.kick(A, t + (L >= 3 && bi === 1 ? e : 0), bi === 0 ? 1 : .85);
      if (L >= 4 && bi === 3) kit.kick(A, t + e, .7);
      if (bi % 2) kit.snare(A, t, L >= 2 ? 1 : .6);
      if (L === 1) kit.hat(A, t, .7); else { kit.hat(A, t, .8, L >= 3 && bi % 2 === 0 ? 0 : 0); kit.hat(A, t + e, .55, L >= 3 ? 1 : 0); }
      if (L >= 3 && bi === 0 && (bar % 2 === 0 || L >= 4)) kit.crash(A, t, .75);
      if ((act === 0 && part === 'b') || L >= 4) { kit.sleigh(A, t, .9); kit.sleigh(A, t + e, .6); }
    }
  }
  if (fillBar && bi === bpb - 1) { for (let i = 0; i < 4; i++) kit.snare(A, t + i * x, .5 + i * .14); kit.tom(A, t + 2 * x, 140, .6); }
  // ---- bass
  if (three) { if (L === 1) { if (bi === 0) kit.bass(A, root - 12, t, spb * 2.8, .9); } else { kit.bass(A, root - 12, t, e * .9); kit.bass(A, root - 12, t + e, e * .9, .8); } }
  else if (L === 1) kit.bass(A, root - 12, t, spb * .9);
  else { kit.bass(A, root - 12, t, e * .92); kit.bass(A, (bi === 3 && L >= 3 ? root - 10 : root - 12), t + e, e * .92, .85); }
  // ---- guitars
  if (L >= 2 && !(act === 0 && part === 'a')) {
    const open = (part === 'c' && three) || L >= 4 || (L >= 3 && bi === 0);
    if (open && bi === 0) kit.gtr(A, root, t, spb * bpb * .95, three ? 1 : .95);
    else if (!open || bi) { if (!(three && part === 'c')) { kit.gtr(A, root, t, e * .8, .75, 1); kit.gtr(A, root, t + e, e * .8, .65, 1); } }
  }
  // ---- keys and voices
  if (bi === 0) {
    if (L >= 1 && !(act === 3 && part === 'a' && false)) kit.organ(A, tri.map(m => m - 12), t, spb * bpb, L >= 3 ? .8 : 1);
    if (L >= 3 || st.star) kit.choir(A, tri, t, spb * bpb * 1.02, (L >= 4 ? 1 : .7) * (st.star ? 1.3 : 1) * (.6 + en * .6));
  }
  if (three && (part === 'c' || part === 'e' || part === 'd')) { const o = [3, 2, 3, 0], tt = [0, 1, 1.5, 2]; for (let k = 0; k < 4; k++) if (Math.floor(tt[k]) === bi) kit.glock(A, s.mel + 12 + o[k], t + (tt[k] - bi) * spb, part === 'd' ? .5 : .8); }
  if (st.star) kit.glock(A, tri[bi % 3] + 24, t, .7);
}
function partStart(s, name) { for (const [t, n] of s.parts) if (n === name) return t; return -1; }
export { hz };

/* Bell Tower Isle setlist. Four public-domain carols, arranged as a rock set.
   Melodies are [semitone from tonic, beats]. Each act becomes a chart: notes {t,p,d,lane,star,hold,ph}. */

const seq = (t0, list, shift = 0) => { const o = []; let t = t0; for (const [p, d] of list) { o.push({ t, p: p + shift, d }); t += d; } return o; };
const rep = (a, n) => { let o = []; for (let i = 0; i < n; i++) o = o.concat(a); return o; };

// ---------- I · Jingle Bells (chorus) ----------
const J1 = [[4,1],[4,1],[4,2]], J3 = [[4,1],[7,1],[0,1.5],[2,.5]], J4 = [[4,4]];
const JINGLE = [...J1, ...J1, ...J3, ...J4,
  [5,1],[5,1],[5,1.5],[5,.5], [5,1],[4,1],[4,1],[4,.5],[4,.5], [4,1],[2,1],[2,1],[4,1], [2,2],[7,2],
  ...J1, ...J1, ...J3, ...J4,
  [5,1],[5,1],[5,1],[5,1], [5,1],[4,1],[4,1],[4,.5],[4,.5], [7,1],[7,1],[5,1],[2,1], [0,4]];
const JCH = [0,0,0,0, 5,0,2,7, 0,0,0,0, 5,0,7,0].map(r => [r, 0]);

// ---------- II · Deck the Halls ----------
const D1 = [[7,1.5],[5,.5],[4,1],[2,1], [0,1],[2,1],[4,1],[0,1]];
const D2 = [[2,.5],[4,.5],[5,.5],[2,.5],[4,1.5],[2,.5], [0,1],[-1,1],[0,2]];
const DECK = [...D1, ...D2, ...D1, ...D2,
  [2,1.5],[4,.5],[5,1],[2,1], [4,1.5],[5,.5],[7,1],[2,1],
  [4,.5],[6,.5],[7,1],[9,.5],[11,.5],[12,1], [11,1],[9,1],[7,2],
  ...D1,
  [9,.5],[9,.5],[9,.5],[9,.5],[7,1.5],[5,.5], [4,1],[2,1],[0,2]];
const DCH = [0,0,7,0, 0,0,7,0, 7,0,2,7, 0,0,5,0].map(r => [r, 0]);

// ---------- III · Carol of the Bells (Shchedryk), 3/4 ----------
const OST = [[3,1],[2,.5],[3,.5],[0,1]], OSTH = [[7,1],[5,.5],[7,.5],[3,1]], OSTT = [[10,1],[8,.5],[10,.5],[7,1]];
const RUN1 = [[7,.5],[5,.5],[3,.5],[2,.5],[3,.5],[0,.5]], RUN2 = [[10,.5],[8,.5],[7,.5],[5,.5],[7,.5],[3,.5]];
const GMC = [[0,1],[-2,0],[-4,0],[-5,0]]; // Gm, F, Eb, D  (1 = minor)

// ---------- IV · Joy to the World ----------
const JOY = [[12,1],[11,.75],[9,.25],[7,1.5],[5,.5], [4,1],[2,1],[0,1.5],[7,.5], [9,1.5],[9,.5],[11,1.5],[11,.5], [12,3],[12,.5],[12,.5],
  [11,.5],[9,.5],[7,.5],[7,.75],[5,.25],[4,1],[12,.5], [11,.5],[9,.5],[7,.5],[7,.75],[5,.25],[4,1.5],
  [4,.5],[4,.5],[4,.5],[4,.25],[5,.25],[7,1.5],[5,.25],[4,.25], [2,.5],[2,.5],[2,.5],[2,.25],[4,.25],[5,1.5],[4,.25],[2,.25],
  [0,.5],[12,1],[9,.5],[7,.75],[5,.25],[4,.5],[5,.5], [4,1],[2,1],[0,2]];
const JOYCH = [0,7,5,0, 0,0,0,7, 5,0].map(r => [r, 0]);

/* lanes follow the contour of the tune: up the scale moves right, down moves left, a repeated note rocks between two neighbours */
function lanes(notes) {
  const u = [...new Set(notes.map(n => n.p))].sort((a, b) => a - b), k = u.length - 1, rank = p => k ? Math.round(u.indexOf(p) * 3 / k) : 1;
  let prev = null, base = 1, rp = 0;
  for (const n of notes) {
    if (!prev) base = rank(n.p);
    else if (n.p === prev.p) { rp++; n.lane = rp % 2 ? (base >= 2 ? base - 1 : base + 1) : base; prev = n; continue; }
    else { const s = Math.sign(n.p - prev.p), st = Math.abs(n.p - prev.p) >= 5 ? 2 : 1, nl = base + s * st; base = nl < 0 || nl > 3 ? rank(n.p) : nl; if (base === prev.lane && n.p !== prev.p) base = Math.max(0, Math.min(3, base + s)); }
    rp = 0; n.lane = base; prev = n;
  }
  return notes;
}
const sparse = ns => ns.filter(n => Math.abs(n.t - Math.round(n.t)) < 1e-6);
const chordify = (ns, bpb, t0) => { for (const n of ns) if (n.d >= 1.5 || Math.abs(((n.t - t0) % bpb)) < 1e-6) n.l2 = n.lane < 2 ? n.lane + 2 : n.lane - 2; return ns; };
const star = (ns, a, b, ph) => { for (const n of ns) if (n.t >= a - 1e-6 && n.t < b - 1e-6) { n.star = 1; n.ph = ph; } };
const holds = (ns, min = 2) => { for (const n of ns) if (n.d >= min) n.hold = n.d - .5; return ns; };

function build() {
  const S = [];
  // I
  {
    const a = lanes(sparse(seq(4, JINGLE))), b = lanes(seq(68, JINGLE)), end = [{ t: 132, p: 0, d: 4, lane: 0, l2: 3 }];
    S.push({ name: 'Jingle Bells', bpm: 136, bpb: 4, len: 136, la: 1.75, mel: 74, band: 50, count: 4,
      notes: [...a, ...b, ...end], chords: [[0, 0], ...JCH, ...JCH, [0, 0]], parts: [[0, 'count'], [4, 'a'], [68, 'b'], [132, 'end']], keys: [[0, 0]] });
  }
  // II
  {
    const a = lanes(seq(4, DECK)), b = chordify(lanes(seq(68, DECK, 2)), 4, 68), end = [{ t: 132, p: 2, d: 4, lane: 0, l2: 2 }, { t: 133, p: 14, d: 3, lane: 3, l2: 1 }];
    star(a, 36, 52, 1); star(b, 68, 84, 2); star(b, 116, 132, 3);
    S.push({ name: 'Deck the Halls', bpm: 152, bpb: 4, len: 136, la: 1.55, mel: 72, band: 48, count: 4,
      notes: [...a, ...b, ...end], chords: [[0, 0], ...DCH, ...DCH.map(([r]) => [r + 2, 0]), [2, 0]], parts: [[0, 'count'], [4, 'a'], [68, 'b'], [132, 'end']], keys: [[0, 0], [68, 2]] });
  }
  // III  (bars of 3)
  {
    let t = 6; const N = [];
    const push = (list, bars) => { for (let i = 0; i < bars; i++) { N.push(...seq(t, list(i))); t += 3; } };
    push(() => OST, 8);                                   // A  6..30
    push(i => i < 4 ? (i % 2 ? OSTH : OST) : (i % 2 ? OSTT : OSTH), 8); // B 30..54
    const hp = [12, 10, 8, 7, 5, 3, 2, 0]; for (let i = 0; i < 8; i++) { N.push({ t, p: hp[i], d: 3 }); t += 3; } // C 54..78 holds
    push(i => i % 2 ? RUN2 : RUN1, 4); push(i => i % 2 ? OSTH : OST, 4);   // D 78..102
    push(i => i % 2 ? OSTT : OSTH, 8);                     // E 102..126
    for (let i = 0; i < 3; i++) { N.push({ t, p: 0, d: 3 }); t += 3; } N.push({ t, p: 12, d: 3 }); t += 3; // F 126..138
    lanes(N); holds(N, 3);
    for (const n of N) if (n.t >= 102 && Math.abs((n.t - 102) % 3) < 1e-6) n.l2 = n.lane < 2 ? n.lane + 2 : n.lane - 2;
    for (const n of N) if (n.t >= 126) { n.l2 = n.lane < 2 ? n.lane + 2 : n.lane - 2; n.hold = n.t >= 135 ? 2.5 : 0; }
    star(N, 42, 54, 1); star(N, 54, 66, 2); star(N, 102, 114, 3); star(N, 114, 126, 4);
    const ch = [[0, 1], [0, 1]]; for (let b = 2; b < 46; b++) ch.push(b >= 42 ? [0, 1] : GMC[(b - 2) % 4]);
    S.push({ name: 'Carol of the Bells', bpm: 150, bpb: 3, len: 138, la: 1.4, mel: 67, band: 43, count: 6, minor: 1,
      notes: N, chords: ch, parts: [[0, 'count'], [6, 'a'], [30, 'b'], [54, 'c'], [78, 'd'], [102, 'e'], [126, 'end']], keys: [[0, 0]] });
  }
  // IV
  {
    const a = lanes(seq(4, JOY)), b = chordify(holds(lanes(seq(44, JOY)), 3), 4, 44), c = chordify(holds(lanes(seq(92, JOY, 2)), 2), 4, 92);
    const bld = [0, 3, 1, 2, 0, 3, 1, 2].map((l, i) => ({ t: 84 + i, p: [0, 12, 4, 7][l], d: 1, lane: l, l2: i >= 6 ? 3 - l : undefined }));
    const end = [{ t: 132, p: 2, d: 6, lane: 0, l2: 3, hold: 5 }, { t: 140, p: 14, d: 4, lane: 1, l2: 2 }];
    star(b, 60, 76, 1); star(bld, 84, 92, 2); star(c, 92, 108, 3); star(c, 116, 132, 4);
    S.push({ name: 'Joy to the World', bpm: 140, bpb: 4, len: 144, la: 1.3, mel: 74, band: 50, count: 4,
      notes: [...a, ...b, ...bld, ...c, ...end], chords: [[0, 0], ...JOYCH, ...JOYCH, [7, 0], [7, 0], ...JOYCH.map(([r]) => [r + 2, 0]), [2, 0], [2, 0], [2, 0], [2, 0]],
      parts: [[0, 'count'], [4, 'a'], [44, 'b'], [84, 'build'], [92, 'c'], [132, 'end']], keys: [[0, 0], [92, 2]] });
  }
  for (const s of S) { s.notes.sort((x, y) => x.t - y.t || x.lane - y.lane); s.notes.forEach((n, i) => { n.i = i; if (n.l2 === n.lane) n.l2 = undefined; }); s.phrases = [...new Set(s.notes.filter(n => n.star).map(n => n.ph))]; }
  return S;
}
export const SONGS = build();
export const partAt = (s, b) => { let p = s.parts[0][1]; for (const [t, n] of s.parts) if (b >= t) p = n; return p; };
export const keyAt = (s, b) => { let k = 0; for (const [t, n] of s.keys) if (b >= t) k = n; return k; };
export const chordAt = (s, b) => s.chords[Math.min(s.chords.length - 1, Math.floor(b / s.bpb))] || [0, 0];

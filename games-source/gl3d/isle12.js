/* ================= XII · THE STAR MOORING · link =================
   Christmas Eve at the end of a long pier, the last stop of the ferry. Twelve stars hide in the dark,
   one for every island, and the great Star waits to be hung at the masthead.
   I   Find the Stars   sweep your glass across the sky; rest on a star to catch it (islands you hold are already found)
   II  Link Them        drag from star to star until all twelve are one constellation; lines may not cross
   III Guide the Ferry  tap each star as its ring closes to drop its light on the water and lead the ferry in
   IV  Moor the Star    hold to haul the great Star down; let go as it swings over the mast; three knots
   Finale: the Star is moored, the constellation blazes, and every island you hold burns in its own colour.
   The piece is your constellation over the moored ferry, the Star at its mast. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 11, ROOT = 62, NS = 12, SD = 120, KNOTS = 3, BEAT = 60 / 84;
const ICOL = [0xf3dc9a, 0xbfe6ff, 0xffd27a, 0xffb060, 0xff8fb0, 0x8fd8ff, 0x7fe0a0, 0xffc890, 0x7affd2, 0xa9c8ff, 0xff6a3a, 0xff8fa8];
const CH = [[0, 0], [7, 0], [9, 1], [5, 0]];
let S = null, W = null, CUR = null;

/* twelve stars spread over the northern sky: az/el in radians */
function constellation(seed) { const r = rng((seed ^ 0x51a7) >>> 0), P = []; let k = 0; while (P.length < NS && k < 4000) { k++; const az = (r() - .5) * .46, el = .2 + r() * .62; if (P.every(p => Math.hypot(p[0] - az, (p[1] - el) * .9) > .085)) P.push([az, el]); } while (P.length < NS) P.push([(r() - .5) * .46, .2 + r() * .62]); return P; }
const dirOf = (az, el) => new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
function cross2(a, b, c, d) { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; }

function build() {
  S = makeStage({ isle: 12, fog: 0x040614, fogD: .006, exposure: 1.35, bloom: .8, bloomR: .55, bloomT: .88, hemi: .22, hemiSky: 0x4a5aa8, hemiGround: 0x080a16, moonI: .45, moonGlow: .2, moon: [-160, 60, -240], skyHor: 0x141a48, skyMid: 0x060a24, skyTop: 0x010208, stars: 4200 });
  const { scene, glowT } = S;
  /* the sea */
  const seaU = { t: S.U.time, glow: { value: 0 } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(800, 600, 160, 80), new THREE.ShaderMaterial({ fog: false, uniforms: seaU,
    vertexShader: 'uniform float t;varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=sin(w.z*.4+t)*.1+sin(w.x*.3-t*.7)*.08;wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform float t,glow;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=n(vec2(wp.x*1.2,wp.z*.25-t*.6));vec3 c=vec3(.008,.014,.04)+vec3(.015,.025,.06)*smoothstep(.7,1.,r)*exp(abs(wp.z)*-.004);c+=vec3(1.,.9,.6)*glow*exp(-abs(wp.x)*.25)*smoothstep(.6,1.,r)*.3;gl_FragColor=vec4(c,1.);}' }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.2, -200); scene.add(sea);
  /* the pier: planks on posts, lanterns, running out to the mooring */
  const woodM = new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: .85 }), snowM = new THREE.MeshStandardMaterial({ color: 0xdfe6f8, roughness: .9, envMapIntensity: .25 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, .2, 30), woodM); deck.position.set(0, 1.2, -1); scene.add(deck); const dsn = new THREE.Mesh(new THREE.BoxGeometry(3.1, .06, 30), snowM); dsn.position.set(0, 1.33, -1); dsn.scale.x = .4; dsn.material = new THREE.MeshStandardMaterial({ color: 0x4a5266, roughness: .95, envMapIntensity: .1 }); scene.add(dsn);
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, 3, 8), woodM); p.position.set(s * 1.5, .3, 13 - i * 3); scene.add(p); }
  const lanterns = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(), pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1.8, 6), woodM); pole.position.y = .9; g.add(pole); const l = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a0 })); l.position.y = 1.85; g.add(l); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .45 })); s.scale.setScalar(1.1); s.position.y = 1.85; g.add(s); g.position.set(i % 2 ? 1.4 : -1.4, 1.3, 10 - i * 5); scene.add(g); lanterns.push(g); }
  /* the ferry: sails in during act III and moors at the end of the pier */
  const ferry = new THREE.Group(); { const hm = new THREE.MeshStandardMaterial({ color: 0x1a1e2c, roughness: .6 }), wm = new THREE.MeshBasicMaterial({ color: 0xffc878, fog: false }), whm = new THREE.MeshStandardMaterial({ color: 0xe8e0d0, roughness: .6 });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 10), hm); hull.position.y = .5; ferry.add(hull); const bow = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3, 4), hm); bow.rotation.x = -Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, .62); bow.position.set(0, .5, -6.4); ferry.add(bow);
    const gold = new THREE.Mesh(new THREE.BoxGeometry(3.25, .1, 10.05), new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: .7, roughness: .3 })); gold.position.y = 1.1; ferry.add(gold);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 4), whm); cab.position.set(0, 1.85, 1.2); ferry.add(cab); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.4, .36), wm); w.position.set(s * 1.31, 1.9, -.4 + i * .64); w.rotation.y = s * Math.PI / 2; ferry.add(w); }
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(.35, .4, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0xa02020, roughness: .6 })); fn.position.set(0, 3.1, 2.2); ferry.add(fn);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 7, 8), woodM); mast.position.set(0, 4.6, -3.2); ferry.add(mast); const yard = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.6, 6), woodM); yard.rotation.z = Math.PI / 2; yard.position.set(0, 6.6, -3.2); ferry.add(yard);
    const tip = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xfff0c0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8, fog: false })); tip.scale.setScalar(1.2); tip.position.set(0, 8.15, -3.2); ferry.add(tip);
    const wg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .3, fog: false })); wg.scale.set(3.5, 1.4, 1); wg.position.set(0, 1.9, 1.2); wg.material.opacity = .15; ferry.add(wg); }
  scene.add(ferry);
  /* the twelve stars */
  const starT = radialTex([[0, 'rgba(255,255,255,1)'], [.1, 'rgba(255,250,230,.95)'], [.3, 'rgba(255,230,170,.3)'], [1, 'rgba(0,0,0,0)']]);
  const stars = []; for (let i = 0; i < NS; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starT, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: 0, fog: false })); s.renderOrder = 5; scene.add(s); const ray = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffe0a0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: 0, fog: false })); ray.renderOrder = 4; scene.add(ray); stars.push({ s, ray }); }
  const LN = 24, lnP = new Float32Array(LN * 6), lnC = new Float32Array(LN * 6), lnG = new THREE.BufferGeometry(); lnG.setAttribute('position', new THREE.BufferAttribute(lnP, 3)); lnG.setAttribute('color', new THREE.BufferAttribute(lnC, 3)); lnG.setDrawRange(0, 0);
  const lines = new THREE.LineSegments(lnG, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false })); lines.frustumCulled = false; lines.renderOrder = 3; scene.add(lines);
  /* beams of light dropped onto the water */
  const beams = []; for (let i = 0; i < NS; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.15, 1.4, 1, 16, 1, true), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(255,240,200,.6)'], [1, 'rgba(255,240,200,0)']]), color: 0xfff0c8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); b.visible = false; scene.add(b); const pool = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), new THREE.MeshBasicMaterial({ map: glowT, color: 0xfff0c0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); pool.rotation.x = -Math.PI / 2; pool.visible = false; scene.add(pool); beams.push({ b, pool }); }
  /* the great Star on its rope */
  const gs = new THREE.Group(); { const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, r = i % 2 ? .45 : 1.1; i ? shape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : shape.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const g = new THREE.ExtrudeGeometry(shape, { depth: .3, bevelEnabled: true, bevelSize: .08, bevelThickness: .1, bevelSegments: 2 }); g.center();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffe8a0, emissive: 0xffc860, emissiveIntensity: 1.6, metalness: .5, roughness: .3 })); gs.add(m); const h1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffe0a0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9, fog: false })); h1.scale.setScalar(6); gs.add(h1); gs.userData.halo = h1; gs.userData.mesh = m; }
  gs.visible = false; scene.add(gs);
  const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]), new THREE.LineBasicMaterial({ color: 0xd8c8a0, fog: false })); rope.frustumCulled = false; rope.visible = false; scene.add(rope);
  Object.assign(S, { sea, seaU, ferry, stars, lines, lnP, lnC, LN, beams, gs, rope, lanterns });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 64 : a < .9 ? 56 : 46; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__staS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__staG = G; S.setCard(false);
  const held = E.held(), P = constellation(E.seed >>> 0);
  W = { act: 0, actT0: 0, down: 0, px: null, py: null, st: P.map((p, i) => ({ az: p[0], el: p[1], got: 0, dw: 0, lit: 0, fl: 0, i })), ln: [], from: -1, order: [], oi: 0, b0: 0, fx: [0, -120], perf: 0, late: 0,
    haul: 0, y: 0, th: 0, om: 1.6, amp: .5, knots: 0, miss: 0, links: 0, xmiss: 0, outro: -1, firstMove: 0, bt: 0, mb: null, crown: 0, live: null, botT: 0, held };
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, toE = (px, py) => [(px - E.W / 2) / E.k, (py - E.H / 2) / E.k];
  const spos = s => dirOf(s.az, s.el).multiplyScalar(SD).add(S.cam.position);
  const scr = s => { const v = spos(s); return S.project(v.x, v.y, v.z); };
  const nearStar = (x, y, r = 56, f) => { let b = -1, bd = r; W.st.forEach((s, i) => { if (f && !f(s)) return; const [px, py] = scr(s), d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; b = i; } }); return b; };
  const popS = (s, txt, col = '#fff1c8', big = false) => { const [px, py] = scr(s), [ex, ey] = toE(px, py - 30); E.pop(txt, ex, ey, col, big); };
  const comps = () => { const p = W.st.map((s, i) => i), f = i => p[i] === i ? i : (p[i] = f(p[i])); W.ln.forEach(l => { p[f(l[0])] = f(l[1]); }); return new Set(W.st.map((s, i) => f(i))).size; };
  const beatPh = () => { if (A.ac && A.on && W.mb && !window.__staBot) return W.mb.n + (A.ac.currentTime - W.mb.at) / W.mb.spb; return W.bt / BEAT; };

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger|glass|Hold|Press/i); } press(x, y); };
  G.pmove = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; };
  G.pup = (x, y) => { if (G.live()) release(x, y); W.down = 0; };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  function press(x, y) {
    if (W.act === 1) W.from = nearStar(x, y, 70);
    if (W.act === 2) tapFerry();
  }
  function release(x, y) {
    if (W.act === 1 && W.from >= 0) { const to = nearStar(x, y, 70); if (to >= 0 && to !== W.from) link(W.from, to); W.from = -1; }
    if (W.act === 3) letGo();
  }
  function link(a, b) {
    if (W.ln.some(l => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a))) return;
    const pa = [W.st[a].az, W.st[a].el], pb = [W.st[b].az, W.st[b].el];
    if (W.ln.some(l => l[0] !== a && l[1] !== a && l[0] !== b && l[1] !== b && cross2(pa, pb, [W.st[l[0]].az, W.st[l[0]].el], [W.st[l[1]].az, W.st[l[1]].el]))) { W.xmiss++; E.miss(); popS(W.st[b], 'Lines may not cross', '#9fb0c8'); if (A.ac && A.on) kit.thunk(A, sfx()); return; }
    const c0 = comps(); W.ln.push([a, b]); W.links++; const merged = comps() < c0; E.hit(merged ? 170 : 60); W.st[a].fl = W.st[b].fl = 1; popS(W.st[b], merged ? (comps() === 1 ? 'One constellation!' : 'Joined') : 'Linked', '#fff1c8', comps() === 1);
    if (A.ac && A.on) { kit.bell(A, ROOT + 12 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][a], sfx(), .35); kit.bell(A, ROOT + 12 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][b], sfx() + .1, .3); }
    E.set(cl((NS - comps()) / (NS - 1)));
  }
  /* act III: each star in turn, left to right, due on every second beat */
  const dueOf = k => W.b0 + k * 4;
  function tapFerry() {
    const k = W.oi; if (k >= NS || W.outro > 0) return; const dtb = (beatPh() - dueOf(k)) * BEAT; if (dtb < -.6) { return; }
    const s = W.st[W.order[k]], pf = Math.abs(dtb) < .16; s.lit = 1; s.litT = E.t; W.oi++; if (pf) W.perf++; E.hit(pf ? 240 : 150); popS(s, pf ? 'Perfect' : dtb < 0 ? 'Early' : 'Late', pf ? '#ffe7b0' : '#fff1c8', pf);
    if (A.ac && A.on) kit.bell(A, ROOT + 12 + [0, 2, 4, 7, 9, 12][k % 6], sfx(), .45); E.set(cl(W.oi / NS));
  }
  /* act IV: let go over the mast */
  const mastX = 0; const mastTop = () => S.ferry.localToWorld(new THREE.Vector3(0, 8.2, -3.2));
  function letGo() {
    if (W.knots >= KNOTS || W.outro > 0) return; const sx = Math.sin(W.th) * W.L, ok = Math.abs(sx - mastX) < .9 && W.haul > .25;
    if (ok) { W.knots++; W.haul = 0; W.base = W.knots / KNOTS; E.hit(400); W.amp = .5 + W.knots * .12; W.om = 1.6 + W.knots * .25; S.burst(S.gs.position.x, S.gs.position.y, S.gs.position.z, 0xffe0a0, 70, 4, { life: 1, size: .4, white: 1 }); E.pop(W.knots >= KNOTS ? 'Moored!' : 'Knot ' + W.knots + ' of ' + KNOTS, 0, -120, '#ffe7b0', true); if (A.ac && A.on) { kit.great(A, sfx(), ROOT - 12 + [0, 4, 7][W.knots - 1] || ROOT, .6); kit.crash(A, sfx(), .3); } E.set(cl(W.knots / KNOTS) * .85);
      if (W.knots >= KNOTS) { W.outro = E.t; C.clear(); E.flash = .7; if (A.ac && A.on) { kit.choir(A, [62, 66, 69, 74, 78], sfx(), 9, 1); kit.riser(A, sfx(), 2.5, .7); kit.bass(A, 38, sfx() + 1, 4, 1); } E.banner('Merry Christmas', 'the Star is moored, and every island is lit', 4.2); } }
    else if (W.haul > .1) { W.miss++; E.miss(); W.haul *= .4; E.pop('Not over the mast', 0, -120, '#9fb0c8'); if (A.ac && A.on) kit.thunk(A, sfx()); }
  }

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.from = -1;
    if (n === 0) { const pre = Math.min(8, held.length); for (let i = 0; i < pre; i++) W.st[i].got = 1; if (pre) E.set(pre / NS); }
    if (n >= 1) W.st.forEach(s => s.got = 1);
    if (n === 2) { if (comps() > 1) { const c = W.st.map((s, i) => i).sort((a, b) => W.st[a].az - W.st[b].az); for (let i = 1; i < c.length && comps() > 1; i++) { if (!W.ln.some(l => (l[0] === c[i - 1] && l[1] === c[i]) || (l[1] === c[i - 1] && l[0] === c[i]))) W.ln.push([c[i - 1], c[i]]); } }
      W.order = W.st.map((s, i) => i).sort((a, b) => W.st[a].az - W.st[b].az); W.oi = 0; W.b0 = Math.ceil(beatPh()) + 6; W.st.forEach(s => s.lit = 0); }
    if (n === 3) { W.st.forEach(s => s.lit = 1); W.haul = 0; W.knots = 0; W.base = 0; W.th = .5; W.L = 4; }
    if (E.mode !== 'play') return;
    C.say([tch ? 'Twelve stars are hiding. Sweep your glass across the sky with your finger, and rest on a star to catch it.' : 'Twelve stars are hiding. Sweep your glass across the sky and rest on a star to catch it.', 'Drag from star to star until all twelve are one constellation. Lines may not cross.', 'The ferry is coming in. Tap as each star’s ring closes to drop its light on the water.', 'The great Star. Hold to haul it down, and let go as it swings over the mast.'][n], 6, 1, 2.2);
    E.hint(['Rest the glass on a star.', 'Drag star to star.', 'Tap as each ring closes.', 'Hold to haul, let go over the mast.'][n]);
    if (n === 0 && held.length) C.say('The islands you hold have already shown you ' + Math.min(8, held.length) + ' of them.', 4, 0, 8);
  };

  /* music: D major, a carol at the end of the voyage */
  G.music = (n, dt, spbv) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; W.mb = { n, at: t, spb: spbv }; if (E.mode === 'reveal') { revealMusic(n, t, spbv); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CH[bar % 4], root = ROOT + cr, tri = [root, root + (mi ? 3 : 4), root + 7];
    try {
      if (b4 === 0) { kit.bass(A, root - 24, t, spbv * 3.8, .6); kit.organ(A, tri.map(m => m - 12), t, spbv * 4, .35); kit.choir(A, tri, t, spbv * 3.9, .18 + act * .07); }
      kit.glock(A, [tri[0], tri[2], tri[1] + 12, tri[2]][b4] + 12, t, .14 + act * .03);
      if (act === 2) { if (b4 % 2 === 0) kit.bell(A, root + 24, t, .12); if (b4 === 0) kit.kick(A, t, .3); }
      if (act === 3) { if (b4 === 0) kit.kick(A, t, .35); kit.sleigh(A, t, .4); }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spbv) { if (rv0 < 0) { rv0 = n; kit.choir(A, [62, 66, 69, 74], t, spbv * 8, .9); } const r = n - rv0, mel = [12, 16, 19, 24, 23, 19, 16, 14]; if (r % 2 === 0 && r < 56) kit.glock(A, 62 + mel[(r / 2) % 8], t, .45); if (r % 4 === 0 && r < 56) kit.organ(A, [50, 57, 62], t, spbv * 4, .5); }

  /* the bot */
  function bot(t) {
    if (!W.firstMove) W.firstMove = t; const act = W.act;
    if (act === 0) { const s = W.st.find(s => !s.got); if (s) { const [px, py] = scr(s); W.down = 1; W.px = lerp(W.px ?? S.W / 2, px, .2); W.py = lerp(W.py ?? S.H / 2, py, .2); } }
    if (act === 1 && t > W.botT) { W.botT = t + .7; const n = W.st.length; let best = null; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { if (a === b) continue; const p = W.st.map((s, i) => i), f = i => p[i] === i ? i : (p[i] = f(p[i])); W.ln.forEach(l => { p[f(l[0])] = f(l[1]); }); if (f(a) === f(b)) continue; const pa = [W.st[a].az, W.st[a].el], pb = [W.st[b].az, W.st[b].el]; if (W.ln.some(l => l[0] !== a && l[1] !== a && l[0] !== b && l[1] !== b && cross2(pa, pb, [W.st[l[0]].az, W.st[l[0]].el], [W.st[l[1]].az, W.st[l[1]].el]))) continue; const d = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]); if (!best || d < best[2]) best = [a, b, d]; } if (best) link(best[0], best[1]); }
    if (act === 2 && W.oi < NS) { const dtb = (beatPh() - dueOf(W.oi)) * BEAT; if (dtb > -.05) tapFerry(); }
    if (act === 3 && W.outro < 0) { const sx = Math.sin(W.th) * W.L; if (W.haul < .5) W.down = 1; else if (Math.abs(sx) < .35 && Math.cos(W.th) > 0) { W.down = 0; letGo(); } }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = Math.min(.1, dt0 * scale()), t = E.t, act = W.act; W.bt += dt;
    if (window.__staBot) bot(t);
    W.st.forEach(s => s.fl = Math.max(0, s.fl - dt * 1.5));
    /* act I: the glass */
    if (act === 0) { let any = 0; W.st.forEach(s => { if (s.got) return; const [px, py] = scr(s), d = W.px != null ? Math.hypot(px - W.px, py - W.py) : 1e9; if (W.down && d < 50) { s.dw += dt; any = 1; if (s.dw > .55) { s.got = 1; s.fl = 1; E.hit(160); popS(s, ['Caught!', 'Another star', 'There you are', 'Found'][W.st.filter(q => q.got).length % 4]); if (A.ac && A.on) kit.bell(A, ROOT + 12 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][s.i], sfx(), .45); } } else s.dw = Math.max(0, s.dw - dt * 2); });
      if (W.down && !any) { W.sweep = (W.sweep || 0) + dt; if (W.sweep > 2) { W.sweep = 0; E.hit(15); } }
      const got = W.st.filter(s => s.got).length; E.set(cl(got / NS)); if (t - (W.hintT || 0) > 5) { W.hintT = t; const un = W.st.filter(s => !s.got); if (un.length) un[Math.floor(Math.random() * un.length)].fl = .8; } }
    /* act III: missed beats */
    if (act === 2 && W.oi < NS) { const dtb = (beatPh() - dueOf(W.oi)) * BEAT; if (dtb > .5) { const s = W.st[W.order[W.oi]]; s.lit = 1; s.litT = t; s.dim = 1; W.late++; W.oi++; E.miss(); popS(s, 'Missed', '#9fb0c8'); E.set(cl(W.oi / NS)); } }
    /* act IV: the swing */
    if (act === 3) { W.th = W.amp * Math.sin(t * W.om); if (W.down && W.outro < 0) { W.haul = Math.min(1, W.haul + dt * .24); } else if (!W.down) W.haul = Math.max(0, W.haul - dt * .15); W.L = 4 + (W.base + W.haul / KNOTS) * 3.2; }
    if (W.outro > 0) { const v = t - W.outro; W.crown = ease(cl(v / 3)); E.set(.85 + .15 * cl(v / 9)); if (v > 1.5 && Math.random() < dt * 2) S.firework(rnd(-30, 30), rnd(20, 40), -rnd(40, 80), [0xffe0a0, ...W.held.map(i => ICOL[i]), 0xffffff][Math.random() * (W.held.length + 2) | 0], 2); }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the sky and slowly move it around.' : 'Hold the mouse on the sky and slowly move it around.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play' || W.outro > 0) { C.draw(g, .2); return; } const t = E.t, act = W.act;
    if (act === 0) { const x = W.px != null ? W.px : S.W / 2, y = W.py != null ? W.py : S.H * .4, [ex, ey] = toE(x, y), R = 70 / E.k * 1.2; g.save(); g.fillStyle = 'rgba(2,3,10,.5)'; g.beginPath(); g.rect(-6000, -6000, 12000, 12000); g.arc(ex, ey, R, 0, TAU, true); g.fill(); g.strokeStyle = 'rgba(243,220,154,.8)'; g.lineWidth = 4; g.beginPath(); g.arc(ex, ey, R, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(243,220,154,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ex - R * .3, ey); g.lineTo(ex + R * .3, ey); g.moveTo(ex, ey - R * .3); g.lineTo(ex, ey + R * .3); g.stroke(); g.restore();
      W.st.forEach(s => { if (s.got || s.dw <= 0) return; const [px, py] = scr(s), [sx, sy] = toE(px, py); g.strokeStyle = 'rgba(255,240,200,.9)'; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, 22, -Math.PI / 2, -Math.PI / 2 + TAU * cl(s.dw / .55)); g.stroke(); });
      if (!W.firstMove) drawFinger(g, E, S.W / 2 + Math.sin(t) * 80, S.H * .35 + Math.cos(t * .7) * 50, 1, t, 'SWEEP'); }
    if (act === 1) { if (W.from >= 0 && W.down) { const [px, py] = scr(W.st[W.from]), [ax, ay] = toE(px, py), [bx, by] = toE(W.px, W.py); g.strokeStyle = 'rgba(255,240,200,.8)'; g.lineWidth = 3; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]); }
      if (W.links < 1 && (!W.firstMove || t - W.actT0 < 12)) { const a = W.st[0], b = W.st.slice(1).sort((p, q) => Math.hypot(p.az - a.az, p.el - a.el) - Math.hypot(q.az - a.az, q.el - a.el))[0], [ax, ay] = scr(a), [bx, by] = scr(b), u = (t * .6) % 1; drawFinger(g, E, lerp(ax, bx, ease(u)), lerp(ay, by, ease(u)), 1, t, 'DRAG'); } }
    if (act === 2 && W.oi < NS) { const ph = beatPh(); for (let k = W.oi; k < Math.min(NS, W.oi + 2); k++) { const s = W.st[W.order[k]], lead = (dueOf(k) - ph) * BEAT, [px, py] = scr(s), [ex, ey] = toE(px, py); if (lead > 3) continue; g.strokeStyle = hexA('#ffe7b0', k === W.oi ? .9 : .4); g.lineWidth = k === W.oi ? 5 : 3; g.beginPath(); g.arc(ex, ey, 26 + Math.max(0, lead) * 40, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,240,200,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(ex, ey, 26, 0, TAU); g.stroke(); }
      if (W.oi < 2) { const s = W.st[W.order[W.oi]], [px, py] = scr(s); drawFinger(g, E, px, py, 1, t, 'TAP AS IT CLOSES'); } }
    if (act === 3 && W.outro < 0) { const mt = mastTop(), [mx, my] = S.project(mt.x, mt.y, mt.z), [ex, ey] = toE(mx, my); g.strokeStyle = 'rgba(255,231,176,.55)'; g.lineWidth = 3; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex, ey - 260); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-90, ey + 70, 180, 12); g.fillStyle = '#ffe7b0'; g.fillRect(-90, ey + 70, 180 * W.haul, 12); g.font = '600 20px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,231,176,.9)'; g.fillText('HAUL · KNOTS ' + W.knots + ' / ' + KNOTS, 0, ey + 62);
      if (W.knots < 1 && t - W.actT0 < 14) { const [sx, sy] = S.project(S.gs.position.x, S.gs.position.y, S.gs.position.z); drawFinger(g, E, sx, sy + 60, W.down ? 1 : 0, t, W.haul < .3 ? 'HOLD' : 'LET GO OVER THE MAST'); } }
    C.draw(g, .62);
  };

  G.rec = () => { const r = { v: 3, p: W.st.map(s => [Math.round(s.az * 1000), Math.round(s.el * 1000)]), l: W.ln.map(l => l.slice()), h: W.held.slice(), pf: W.perf, lt: W.late, k: W.knots, xm: W.xmiss, seed: E.seed }; W.live = r; return r; };

  /* draw stars, lines and beams for a state */
  function paintSky(st, ln, held, t, crown, card) {
    st.forEach((s, i) => { const o = S.stars[i], v = dirOf(s.az, s.el).multiplyScalar(SD).add(S.cam.position); o.s.position.copy(v); o.ray.position.copy(v); const col = held.includes(i) && (crown > 0 || card) ? ICOL[i] : 0xffffff; o.s.material.color.setHex(col); o.ray.material.color.setHex(col);
      let a = 0; if (card) a = 1; else if (W.act === 0) { if (s.got) a = 1; else { const [px, py] = scr(s), d = W.px != null && W.down ? Math.hypot(px - W.px, py - W.py) : 1e9; a = d < 84 ? .55 * (1 - d / 84) + .08 : .04 + .25 * s.fl; } } else a = s.dim ? .5 : 1;
      const tw = .85 + .15 * Math.sin(t * 3 + i * 1.7), sz = (card ? 5.5 : 6) * (1 + s.fl * .6 + crown * .5) * tw; o.s.material.opacity = a; o.s.scale.setScalar(sz); o.ray.material.opacity = a * (.1 + s.fl * .3 + crown * .2); o.ray.scale.setScalar(sz * 1.7); });
    const P = S.lnP, Cc = S.lnC; let n = 0; ln.forEach(l => { if (n >= S.LN) return; const a = dirOf(st[l[0]].az, st[l[0]].el).multiplyScalar(SD).add(S.cam.position), b = dirOf(st[l[1]].az, st[l[1]].el).multiplyScalar(SD).add(S.cam.position); P.set([a.x, a.y, a.z, b.x, b.y, b.z], n * 6); const c = .45 + crown * .55 + (card ? .3 : 0); Cc.set([c, c * .92, c * .7, c, c * .92, c * .7], n * 6); n++; });
    S.lines.geometry.setDrawRange(0, n * 2); S.lines.geometry.attributes.position.needsUpdate = S.lines.geometry.attributes.color.needsUpdate = true;
  }

  /* the living card: your constellation over the moored ferry */
  let cardRec = null, cardSt = null;
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; cardSt = (rec.p || constellation(rec.seed >>> 0).map(p => [p[0] * 1000, p[1] * 1000])).map(p => ({ az: p[0] / 1000, el: p[1] / 1000, fl: 0 })); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    const cam = S.cam; cam.fov = 58; cam.aspect = .75; cam.position.set(2.2, 3.2, 10); cam.lookAt(0, 14, -40); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    paintSky(cardSt, rec.l || [], rec.h || [], t, 1, true); S.ferry.position.set(0, 0, -24); S.ferry.rotation.set(0, Math.PI, 0); S.ferry.updateMatrixWorld(); const mt = mastTop();
    S.gs.visible = true; S.gs.position.set(mt.x, mt.y + 1.2, mt.z); S.gs.rotation.y = t * .5; S.gs.userData.halo.scale.setScalar(4 + Math.sin(t * 2) * .5); S.rope.visible = false; S.beams.forEach(b => { b.b.visible = b.pool.visible = false; }); S.seaU.glow.value = 1;
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play', act = W.act;
    /* camera: on the pier; looks up for the stars, down to the sea for the ferry, up the mast for the Star */
    const cam = S.cam, fin = W.crown; let look; if (!play) look = [0, 12, -40]; else if (act <= 1) look = [0, 20, -40]; else if (act === 2) look = [0, 12, -40]; else look = [0, lerp(13, 22, fin), -40];
    W.cl = W.cl || look.slice(); for (let i = 0; i < 3; i++) W.cl[i] = lerp(W.cl[i], look[i], Math.min(1, dt * 1.5));
    cam.position.set(0, 3.2 + fin * 2, 12 + fin * 8); cam.lookAt(W.cl[0], W.cl[1], W.cl[2]); cam.updateMatrixWorld();
    paintSky(W.st, act >= 1 || !play ? W.ln : [], W.held, t, fin, false);
    /* the ferry: far out until act III, sailing in on the lights, moored for act IV */
    let fz = -140, fx = 0; if (act === 2 && play) { const u = cl((beatPh() - W.b0 + 4) / (NS * 4 + 4)); fz = lerp(-140, -24, ease(u)); fx = Math.sin(u * 7) * 6 * (1 - u); } else if (act === 3 || (act === 2 && !play)) fz = -24;
    S.ferry.position.set(fx, Math.sin(t * .9) * .08, fz); S.ferry.rotation.set(Math.sin(t * .7) * .02, Math.PI + Math.cos(TAU * .2 * t) * .02 + (act === 2 && play ? -Math.cos((fz + 140) / 116 * 7) * .3 : 0), 0); S.ferry.updateMatrixWorld();
    /* beams of light from lit stars to the water ahead of the ferry */
    S.beams.forEach((b, k) => { const s = act === 2 || act === 3 ? W.st[W.order[k]] : null; const on = s && s.lit && !s.dim && play; b.b.visible = b.pool.visible = !!on; if (!on) return; const v = dirOf(s.az, s.el).multiplyScalar(SD).add(cam.position), wz = lerp(-140, -24, (k + 1) / (NS + 1)), wx = Math.sin(((k + 1) / (NS + 1)) * 7) * 6 * (1 - (k + 1) / (NS + 1)), age = E.t - (s.litT || 0);
      b.pool.position.set(wx, .02, wz); b.pool.material.opacity = .55 + .1 * Math.sin(t * 2 + k); b.pool.scale.setScalar(1 + .1 * Math.sin(t * 3 + k));
      const top = new THREE.Vector3(lerp(wx, v.x, .08), Math.min(40, v.y * .3), lerp(wz, v.z, .08)), L = top.y; b.b.position.set(wx, L / 2, wz); b.b.scale.set(1, L, 1); b.b.material.opacity = Math.max(0, .3 - age * .12) + .04; });
    S.seaU.glow.value = act >= 2 ? W.oi / NS : 0;
    /* the great Star */
    const showStar = play && act === 3; S.gs.visible = showStar || fin > 0; S.rope.visible = showStar && W.outro < 0;
    if (showStar || fin > 0) { const mt = mastTop(), mx = mt.x, mz = mt.z, topY = mt.y; let sx, sy;
      if (W.outro > 0) { sx = mx; sy = topY + 1.2; } else { const pv = [mx, topY + 12]; sx = pv[0] + Math.sin(W.th) * W.L; sy = pv[1] - Math.cos(W.th) * W.L; S.rope.geometry.setFromPoints([new THREE.Vector3(pv[0], pv[1] + 6, mz), new THREE.Vector3(sx, sy, mz)]); }
      S.gs.position.set(sx, sy, mz); S.gs.rotation.set(0, t * .6, W.outro > 0 ? 0 : -W.th); S.gs.userData.halo.scale.setScalar(5 + fin * 10 + Math.sin(t * 3) * .4); S.gs.userData.mesh.material.emissiveIntensity = 1.6 + fin * 1.5; }
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const CON = ['the Ferryman', 'the Twelve Islands', 'the Long Voyage', 'the Mooring', 'Christmas Eve', 'the Last Stop'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 12) ^ 0x57a) >>> 0), pick = a => a[Math.floor(r() * a.length)], h = (rec.h || []).length;
  const T = [() => 'The Constellation of ' + pick(CON), () => 'Twelve Stars Over ' + pick(CON), () => 'The Star Moored on ' + pick(CON)];
  if (h >= 6) T.push(() => 'The Sky of ' + h + ' Islands');
  if (h >= 11) T.push(() => 'Every Island in the Sky');
  if ((rec.pf || 0) >= 9) T.push(() => 'The Ferry Led Home by Perfect Light');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[12] = { ok: webgl(), make, nameOf };

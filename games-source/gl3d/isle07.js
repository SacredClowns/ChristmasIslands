/* ================= VII · THE LONG TABLE · a feast for everyone who ever sailed here =================
   A great hall with a table forty paces long. The guests are the ghosts of every sailor who ever made harbor here,
   pale blue until you feed them, then warm as candlelight.
   I   The Ovens   tap each oven when its ring reaches the gold: too soon is raw, too late is burnt
   II  Carve       swipe along each line to carve a clean slice off the roast
   III Serve       flick each dish down the long table to stop on the plate of the guest who is calling
   IV  The Toast   light all twelve candles in one stroke, and every sailor raises a glass to you
   The piece is the table as you set it: your dishes where they landed, candles lit, the guests aglow. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 6, ROOT = 65, CHORDS = [[0, 0], [5, 0], [7, 0], [0, 0]], PEN = [0, 2, 4, 7, 9], DISHES = 12, SLICES = 8, GUESTS = 12, CANDLES = 12, TW = 1.25, TZ0 = 2, TZ1 = -40;
const DISHN = ['Roast', 'Pie', 'Pudding'];
let S = null, W = null, CUR = null;
const guestPos = i => [i % 2 ? 1.75 : -1.75, -5 - Math.floor(i / 2) * 5.2 - (i % 2) * 1.3];
const plateAt = i => { const [x, z] = guestPos(i); return [x * .45, z]; };
const candleAt = i => [0, -2.2 - i * 3.0];

function dishMesh(type) {
  const g = new THREE.Group(), plate = new THREE.Mesh(new THREE.CylinderGeometry(.34, .3, .04, 24), new THREE.MeshStandardMaterial({ color: 0xd8d0c4, roughness: .3, envMapIntensity: .5 })); plate.position.y = .02; g.add(plate);
  const food = new THREE.MeshStandardMaterial({ color: 0x9a5a2a, roughness: .5, envMapIntensity: .4 });
  if (type === 0) { const r = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 10), food); r.scale.set(1.2, .7, .85); r.position.y = .14; g.add(r); }
  else if (type === 1) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.24, .22, .1, 20), food); p.position.y = .09; g.add(p); const c = new THREE.Mesh(new THREE.TorusGeometry(.22, .03, 6, 20), food); c.rotation.x = Math.PI / 2; c.position.y = .14; g.add(c); }
  else { const d = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 10, 0, TAU, 0, Math.PI / 2), food); d.position.y = .04; g.add(d); const ic = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 6, 0, TAU, 0, Math.PI / 3), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: .6 })); ic.position.y = .12; g.add(ic); const h = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0xc01020, emissive: 0x400008 })); h.position.y = .23; g.add(h); }
  g.userData.food = food; return g;
}
const doneCol = (q, c) => q < 0 ? c.setRGB(.75, .62, .5) : q > 1.5 ? c.setRGB(.08, .05, .04) : c.setRGB(.6, .32, .12);

function build() {
  S = makeStage({ isle: 7, fog: 0x0a0806, fogD: .02, exposure: 1.55, bloom: .55, bloomR: .45, bloomT: 1.0, hemi: .2, hemiSky: 0x8a7a6a, moonI: .25, moonGlow: .1, skyHor: 0x0a1020, skyMid: 0x050814, skyTop: 0x010204, stars: 1600 });
  const { scene, glowT } = S;
  const stoneM = new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: .95, envMapIntensity: .15 }), woodM = new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: .7, envMapIntensity: .25 }), clothM = new THREE.MeshStandardMaterial({ color: 0x8e8474, roughness: .9, envMapIntensity: .15 });
  const hall = new THREE.Group(); scene.add(hall);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 80), stoneM); floor.rotation.x = -Math.PI / 2; floor.position.set(0, -.8, -18); hall.add(floor);
  for (const sd of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(80, 10), stoneM); w.rotation.y = -sd * Math.PI / 2; w.position.set(sd * 6, 4, -18); hall.add(w);
    for (let k = 0; k < 7; k++) { const z = -3 - k * 6.2, win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(.05, .08, .18), toneMapped: false })); win.rotation.y = -sd * Math.PI / 2; win.position.set(sd * 5.98, 3, z); hall.add(win);
      const wl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0x6080c0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .12 })); wl.scale.set(3, 5, 1); wl.position.set(sd * 5.9, 3, z); hall.add(wl); } }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 80), new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 8.5, -18); hall.add(ceil);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), stoneM); back.position.set(0, 4, -44); hall.add(back);
  const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,240,200,1)'], [.3, 'rgba(255,140,40,.7)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); fire.scale.set(3, 2.4, 1); fire.position.set(0, .4, -43.6); hall.add(fire);
  const fireL = new THREE.PointLight(0xff8a40, 14, 20, 1.5); fireL.position.set(0, 1, -42); hall.add(fireL);
  /* the table, benches */
  const top = new THREE.Mesh(new THREE.BoxGeometry(TW * 2, .08, TZ0 - TZ1), woodM); top.position.set(0, -.04, (TZ0 + TZ1) / 2); hall.add(top);
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(TW * 2 - .2, .02, TZ0 - TZ1 - .4), clothM); cloth.position.set(0, .01, (TZ0 + TZ1) / 2); hall.add(cloth);
  const runner = new THREE.Mesh(new THREE.BoxGeometry(.6, .025, TZ0 - TZ1 - .6), new THREE.MeshStandardMaterial({ color: 0x7a1420, roughness: .7 })); runner.position.set(0, .02, (TZ0 + TZ1) / 2); hall.add(runner);
  for (const sd of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.5, .08, TZ0 - TZ1 - 2), woodM); b.position.set(sd * 1.75, -.35, (TZ0 + TZ1) / 2 - 1); hall.add(b); }
  /* a garland of greenery and berries down the table */
  { const GN = 420, gl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.07, 0), new THREE.MeshStandardMaterial({ color: 0x1a4a2a, roughness: .8, flatShading: true }), GN), br = new THREE.InstancedMesh(new THREE.SphereGeometry(.03, 6, 4), new THREE.MeshStandardMaterial({ color: 0xb01020, emissive: 0x300008, roughness: .4 }), 140), m = new THREE.Matrix4(), q = new THREE.Quaternion(), gr = rng(70);
    for (let i = 0; i < GN; i++) { const sd = i % 2 ? 1 : -1, z = TZ0 - .6 - gr() * (TZ0 - TZ1 - 1.2), s = .7 + gr() * .8; m.compose(new THREE.Vector3(sd * (.36 + gr() * .08), .05, z), q.setFromAxisAngle(new THREE.Vector3(gr(), gr(), gr()).normalize(), gr() * 6), new THREE.Vector3(s, s * .7, s)); gl.setMatrixAt(i, m); }
    for (let i = 0; i < 140; i++) { const sd = i % 2 ? 1 : -1, z = TZ0 - .6 - gr() * (TZ0 - TZ1 - 1.2); m.compose(new THREE.Vector3(sd * (.36 + gr() * .1), .1, z), q.identity(), new THREE.Vector3(1, 1, 1)); br.setMatrixAt(i, m); } hall.add(gl, br); }
  /* chandeliers */
  const chand = []; for (let k = 0; k < 5; k++) { const z = -4 - k * 8.5, g = new THREE.Group(); g.position.set(0, 5, z); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, .05, 6, 30), new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: .8, roughness: .4 })); ring.rotation.x = Math.PI / 2; g.add(ring);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, f = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .7 })); f.scale.setScalar(.35); f.position.set(Math.cos(a) * 1.1, .18, Math.sin(a) * 1.1); g.add(f); }
    const L = new THREE.PointLight(0xffb060, 5, 12, 1.6); L.position.y = -.4; g.add(L); hall.add(g); chand.push({ g, L }); }
  /* ovens at the near end, on the left wall */
  const brickM = new THREE.MeshStandardMaterial({ color: 0x5a3020, roughness: .95, envMapIntensity: .15 }), ovens = [];
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.position.set(-4.6, -.2, -1.2 - i * 1.5); g.rotation.y = Math.PI / 2; const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.8, 1.2), brickM); b.position.y = .3; g.add(b);
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(.48, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, .55, .15), toneMapped: false })); mouth.position.set(0, .05, .61); g.add(mouth);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff7a30, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .4 })); glow.scale.setScalar(2); glow.position.set(0, .25, .8); g.add(glow);
    const L = new THREE.PointLight(0xff8040, 3, 5, 1.6); L.position.set(0, .3, 1.2); g.add(L); hall.add(g); ovens.push({ g, mouth, glow, L }); }
  /* the roast for carving, on a board */
  const roast = new THREE.Group(); roast.position.set(0, .02, .4); roast.rotation.y = 0; hall.add(roast); const board = new THREE.Mesh(new THREE.BoxGeometry(1.9, .06, 1.1), woodM); board.position.y = .03; roast.add(board);
  const roastM = new THREE.MeshStandardMaterial({ color: 0x6a2410, roughness: .32, envMapIntensity: .6 }), meatM = new THREE.MeshStandardMaterial({ color: 0xd89a80, roughness: .7 }), segs = [];
  for (let k = 0; k < SLICES + 1; k++) { const u0 = k / (SLICES + 1), u1 = (k + 1) / (SLICES + 1), um = (u0 + u1) / 2, rf = u => .36 * Math.sqrt(Math.max(.06, 1 - Math.pow(u * 2 - 1, 2))), r = rf(um), wdt = 1.5 / (SLICES + 1);
    const seg = new THREE.Group(), cyl = new THREE.Mesh(new THREE.CylinderGeometry(rf(u1), rf(u0), wdt * .995, 24), [roastM, meatM, meatM]); cyl.rotation.z = Math.PI / 2; seg.add(cyl); seg.position.set(-.75 + um * 1.5, .06 + r * .9, 0); seg.userData = { r, x0: seg.position.x, y0: seg.position.y }; roast.add(seg); segs.push(seg); }
  /* ghost sailors */
  const guests = []; for (let i = 0; i < GUESTS; i++) { const [x, z] = guestPos(i), g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x3050a0, emissive: 0x3060d0, emissiveIntensity: .8, transparent: true, opacity: .32, roughness: .6, depthWrite: false, blending: THREE.AdditiveBlending });
    const prof = [[0, 1.12], [.12, 1.1], [.18, 1.0], [.17, .88], [.11, .8], [.27, .72], [.33, .45], [.36, .0], [.0, 0]].map(q => new THREE.Vector2(q[0], q[1] - .25)); const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), m); g.add(body);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.19, .2, .07, 16), m); cap.position.y = .9; g.add(cap); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .02, 10), m); brim.position.set(0, .88, .2); g.add(brim);
    for (const ex of [-.06, .06]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.022, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.6, 2.2), toneMapped: false })); e.position.set(ex, .74, .16); g.add(e); }
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(.05, .035, .16, 10), new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0x6a4a10, transparent: true, opacity: .7 })); glass.position.set(-Math.sign(x) * .3, .35, -.05); g.add(glass);
    g.position.set(x, -.25, z); g.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; hall.add(g); guests.push({ g, m, glass, warm: 0 }); }
  /* place rings on the table, candles down the middle */
  const rings = []; for (let i = 0; i < GUESTS; i++) { const [x, z] = plateAt(i), r = new THREE.Mesh(new THREE.RingGeometry(.36, .46, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, .5), transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(x, .035, z); hall.add(r); rings.push(r); }
  const candleM = new THREE.MeshStandardMaterial({ color: 0xf0e6d0, roughness: .6 }), flameT = radialTex([[0, 'rgba(255,255,230,1)'], [.25, 'rgba(255,190,90,.9)'], [1, 'rgba(0,0,0,0)']]), candles = [];
  for (let i = 0; i < CANDLES; i++) { const [x, z] = candleAt(i), g = new THREE.Group(); g.position.set(x, .02, z); const holder = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, .06, 12), new THREE.MeshStandardMaterial({ color: 0xa08040, metalness: .8, roughness: .35 })); g.add(holder);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .42, 10), candleM); c.position.y = .24; g.add(c); const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); f.position.y = .52; f.scale.set(.16, .26, 1); g.add(f);
    const L = new THREE.PointLight(0xffb060, 0, 3.5, 1.8); L.position.y = .6; g.add(L); hall.add(g); candles.push({ g, f, L, lit: 0 }); }
  const taper = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, blending: THREE.AdditiveBlending, depthWrite: false })); taper.scale.set(.3, .45, 1); taper.visible = false; scene.add(taper);
  /* dishes pool */
  const dishes = []; for (let i = 0; i < DISHES + 6; i++) { const m = dishMesh(i % 3); m.visible = false; hall.add(m); dishes.push({ m, type: i % 3 }); }
  /* snow outside the windows (far) */
  const SN = 500, snP = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) snP.set([(Math.random() < .5 ? -1 : 1) * rnd(6.3, 16), rnd(-2, 12), rnd(-44, 4)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .1, color: 0xdfe8ff, transparent: true, opacity: .7, depthWrite: false, map: glowT })); snow.frustumCulled = false; scene.add(snow);
  Object.assign(S, { hall, fire, fireL, chand, ovens, roast, segs, guests, rings, candles, taper, dishes, snow, snP, SN });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 58 : a < .9 ? 52 : 44; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__ltS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__ltG = G; S.setCard(false);
  window.__ltW = W = { r: rng(E.seed), act: 0, actT0: 0, down: 0, px: null, py: null, hist: [], ov: [], baked: [], bakedN: 0, perfect: 0, burnt: 0, raw: 0, cut: 0, clean: 0, served: 0, call: -1, slide: null, onTable: [], fails: 0, lit: 0, lifts: 0, outro: -1, firstMove: 0, camZ: 0, live: null };
  S.dishes.forEach(d => { d.m.visible = false; d.state = 0; }); S.guests.forEach(g => { g.warm = 0; }); S.candles.forEach(c => { c.lit = 0; c.f.material.opacity = 0; c.L.intensity = 0; }); S.rings.forEach(r => r.material.opacity = 0);
  S.segs.forEach(s => { s.position.set(s.userData.x0, s.userData.y0, 0); s.rotation.set(0, 0, 0); s.userData.cut = 0; });
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };
  const note = (deg, v = .7, oct = 12) => { if (!A.ac || !A.on) return; deg = ((deg % 10) + 10) % 10; kit.glock(A, ROOT + oct + PEN[deg % 5] + Math.floor(deg / 5) * 12, sfx(), v); };
  const ovenScreen = i => { const p = S.ovens[i].g.localToWorld(new THREE.Vector3(0, .3, .6)); return S.project(p.x, p.y, p.z); };
  const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1, t = cl(((px - ax) * dx + (py - ay) * dy) / l); return Math.hypot(px - ax - dx * t, py - ay - dy * t); };

  /* ---------- act I: ovens ---------- */
  function startOven(i) { const o = W.ov[i] = { t: 0, dur: rnd(3.2, 4.6), type: (W.bakedN + i) % 3, on: 1 }; return o; }
  function pullOven(i) { const o = W.ov[i]; if (!o || !o.on) return; const u = o.t / o.dur; let q, s, c;
    if (u >= .78 && u <= .92) { q = 1; s = u > .82 && u < .88 ? 'Perfect!' : 'Golden'; c = '#ffd27a'; W.perfect++; E.hit(u > .82 && u < .88 ? 300 : 200); note(W.bakedN + 2, .8); }
    else if (u < .78) { q = -1; s = 'Raw'; c = '#ffe8d0'; W.raw++; E.miss(); } else { q = 2; s = 'Burnt'; c = '#9a8a80'; W.burnt++; E.miss(); if (A.ac && A.on) A.noise(.4, .05, 500, .5); }
    W.baked.push({ type: o.type, q }); W.bakedN++; o.on = 0; o.cool = 1.2; const [px, py] = ovenScreen(i); E.pop(s + ' ' + DISHN[o.type].toLowerCase(), (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 70, c, q === 1);
    const p = S.ovens[i].g.localToWorld(new THREE.Vector3(0, .2, .7)); S.burst(p.x, p.y, p.z, q === 2 ? 0x605048 : 0xffb060, 30, 1.6, { life: .8, size: .06, white: q === 1 ? 1 : 0, up: 1 }); E.set(cl(W.bakedN / DISHES)); if (W.bakedN === 1) C.say(q === 1 ? 'Just right. The ring turns gold at the perfect moment.' : 'Wait for the gold part of the ring, then tap.', 3); }
  /* ---------- act II: carve ---------- */
  const cutLine = () => { const k = SLICES - W.cut, s = S.segs[k], rp = S.roast.position, x = rp.x + s.userData.x0 - 1.5 / (SLICES + 1) / 2, r = .42; return [S.project(x, rp.y + .5, rp.z - r), S.project(x, rp.y + .5, rp.z + r)]; };
  function carve(q) { const k = SLICES - W.cut, s = S.segs[k]; s.userData.cut = 1; s.userData.ct = E.t; W.cut++; if (q > .7) { W.clean++; E.hit(q > .88 ? 250 : 170); popAt(S.roast.position.x + s.userData.x0, .7, S.roast.position.z, q > .88 ? 'Clean slice!' : 'Good slice', '#ffd0b0'); note(W.cut + 1, .7); }
    else { E.miss(); popAt(S.roast.position.x + s.userData.x0, .7, S.roast.position.z, 'Ragged', '#c8b8b0'); } if (A.ac && A.on) A.noise(.18, .04, 3000, 1.2); E.set(cl(W.cut / SLICES)); if (W.cut === 1) C.say('Follow the line from end to end for a clean cut.', 3); }
  /* ---------- act III: serve ---------- */
  function nextCall() { const left = []; for (let i = 0; i < GUESTS; i++) if (S.guests[i].warm < 1 && !W.servedSet?.[i]) left.push(i); if (!left.length) { W.call = -1; return; } const order = [0, 1, 3, 2, 5, 4, 7, 6, 9, 8, 11, 10]; W.call = order.find(i => left.includes(i)); }
  function newDish() { const d = S.dishes.find(q => !q.m.visible && q.state === 0); if (!d) return null; const b = W.baked[W.served % Math.max(1, W.baked.length)] || { type: W.served % 3, q: 1 }; d.type = b.type; d.q = b.q; d.m.children.slice(1).forEach(c => c.visible = true);
    rebuildDish(d, b.type); d.m.visible = true; d.state = 1; d.x = 0; d.z = 1.2; d.vx = 0; d.vz = 0; d.m.position.set(0, .04, 1.2); return d; }
  function rebuildDish(d, type) { while (d.m.children.length) d.m.remove(d.m.children[0]); const n = dishMesh(type); while (n.children.length) d.m.add(n.children[0]); d.m.userData.food = n.userData.food; doneCol(d.q, d.m.userData.food.color); }
  function flick(vx, vz) { const d = W.ready; if (!d) return; W.ready = null; d.state = 2; d.vx = vx; d.vz = vz; W.slide = d; if (A.ac && A.on) A.noise(.6, .03, 700, .5); }
  /* ---------- act IV: the toast ---------- */
  function lightCandle(i) { const c = S.candles[i]; c.lit = 1; W.lit++; E.hit(150); note(W.lit, .7, 12 + (W.lit > 6 ? 12 : 0)); const p = c.g.position; S.burst(p.x, .55, p.z, 0xffc070, 18, 1.2, { life: .6, size: .05, white: 1 }); E.set(cl(W.lit / CANDLES) * .85);
    if (W.lit >= CANDLES && W.outro < 0) { W.outro = E.t; C.clear(); E.flash = .6; if (A.ac && A.on) { kit.great(A, sfx(), ROOT - 12, .9); kit.choir(A, [65, 69, 72, 77], sfx(), 6, 1); kit.bell(A, ROOT + 12, sfx() + .5, .8); } E.banner('A Toast to Every Sailor', 'twelve candles, one stroke, all of them home', 3.6); E.hit(800); } }

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; W.hist = [[x, y, performance.now()]]; if (!W.firstMove) { W.firstMove = E.t; C.clear(/tap|finger|press/i); }
    if (W.act === 0) { let best = -1, bd = 120; for (let i = 0; i < 3; i++) { const [qx, qy] = ovenScreen(i), d = Math.hypot(qx - x, qy - y); if (d < bd && W.ov[i] && W.ov[i].on) { bd = d; best = i; } } if (best >= 0) pullOven(best); }
    if (W.act === 3) { W.stroke = 1; } };
  G.pmove = (x, y, d) => { if (!G.live() || !d) return; const ox = W.px, oy = W.py; W.px = x; W.py = y; W.hist.push([x, y, performance.now()]); if (W.hist.length > 8) W.hist.shift();
    if (W.act === 3 && W.lit < CANDLES) { const i = W.lit, p = S.candles[i].g.position, [qx, qy] = S.project(p.x, .55, p.z); if (segDist(qx, qy, ox, oy, x, y) < 44) lightCandle(i); } };
  G.pup = (x, y) => { if (!G.live()) return; W.down = 0; const h = W.hist;
    if (W.act === 1 && h.length >= 2 && W.cut < SLICES) { const [a, b] = cutLine(), s0 = h[0], s1 = h[h.length - 1], len = Math.hypot(s1[0] - s0[0], s1[1] - s0[1]), ln = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len > ln * .5) { const off = (segDist(s0[0], s0[1], a[0], a[1], b[0], b[1]) + segDist(s1[0], s1[1], a[0], a[1], b[0], b[1])) / 2, ang = Math.abs(((s1[0] - s0[0]) * (b[0] - a[0]) + (s1[1] - s0[1]) * (b[1] - a[1])) / (len * ln || 1)); carve(cl(ang * 1.1 - off / 120)); } }
    if (W.act === 2 && W.ready && h.length >= 2) { const s0 = h[0], s1 = h[h.length - 1], dtm = Math.max(30, s1[2] - s0[2]) / 1000, dy = s0[1] - s1[1], dx = s1[0] - s0[0]; if (dy > 30) { const sp = Math.hypot(dx, dy) / dtm, v = cl(sp * .0105 * (S.H / 844 > 0 ? 844 / S.H : 1), 2, 18), ang = Math.atan2(dx, dy) * .55; flick(Math.sin(ang) * v, -Math.cos(ang) * v); } }
    if (W.act === 3 && W.lit > 0 && W.lit < CANDLES) { W.lifts++; C.say('Pick up the taper at the last lit candle and keep going without lifting.', 3); } };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.down = 0;
    if (n === 0) { W.ov = []; for (let i = 0; i < 3; i++) W.ovDelay = [0, 1.2, 2.4]; }
    if (n === 2) { W.servedSet = {}; nextCall(); W.ready = null; W.slide = null; } S.roast.visible = n === 1 || (n === 0 && false);
    if (E.mode !== 'play') return;
    C.say(['Three ovens. Tap each one when its ring reaches the gold.', 'Carve the roast. Swipe along each line, end to end.', 'Flick each dish down the table to the guest who is calling.', 'Light all twelve candles in one stroke. Start at the nearest and do not lift.'][n], 6, 1, 2.2);
    E.hint(['Tap on the gold. Not raw, not burnt.', 'Swipe along the line.', 'Flick the dish onto the glowing plate.', 'One stroke through all twelve candles.'][n]);
  };

  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spb); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CHORDS[bar % 4], root = ROOT + cr - 12, tri = [root, root + (mi ? 3 : 4), root + 7];
    try { /* a jaunty feast-hall reel */
      if (b4 === 0 || b4 === 2) kit.bass(A, (b4 ? root + 7 : root) - 12, t, spb * 1.6, .7); if (b4 === 0) kit.organ(A, tri, t, spb * 4, .45);
      kit.glock(A, [tri[0] + 12, tri[2], tri[1] + 12, tri[2] + 12][b4] + (bar % 2 && b4 === 3 ? 2 : 0), t, .32); kit.stick(A, t, .3); if (b4 === 1 || b4 === 3) kit.sleigh(A, t, .35);
      if (act >= 1 && b4 === 2) kit.clap(A, t, .25); if (act >= 2 && b4 === 0) kit.kick(A, t, .3);
      if (act === 3 && b4 === 0 && bar % 2 === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 7.5, W.outro > 0 ? 1 : .45); if (W.outro > 0 && b4 === 0) kit.crash(A, t, .35);
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [65, 69, 72, 77], t, spb * 8, .8); } const r = n - rv0, mel = [12, 16, 19, 17, 16, 14, 12, 7]; if (r % 2 === 0 && r < 48) kit.glock(A, 65 + mel[(r / 2) % 8], t, .5); if (r % 4 === 0 && r < 48) kit.organ(A, [53, 60, 69], t, spb * 4, .5); }

  function bot() {
    if (!window.__ltBot) return; if (!W.firstMove) W.firstMove = E.t;
    if (W.act === 0) for (let i = 0; i < 3; i++) { const o = W.ov[i]; if (o && o.on && o.t / o.dur > .85) pullOven(i); }
    if (W.act === 1 && E.t - (W.botT || 0) > 1 && W.cut < SLICES) { W.botT = E.t; carve(.95); }
    if (W.act === 2 && W.ready && !W.slide && E.t - (W.readyT || 0) > .6 && W.call >= 0) { const [x, z] = plateAt(W.call), d = 1.2 - z, v = Math.sqrt(2 * 3 * d), ang = Math.atan2(x, d); flick(Math.sin(ang) * v, -Math.cos(ang) * v); }
    if (W.act === 3 && E.t - (W.botT || 0) > .25 && W.lit < CANDLES) { W.botT = E.t; lightCandle(W.lit); }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; bot();
    if (act === 0) { for (let i = 0; i < 3; i++) { if (W.ovDelay && W.ovDelay[i] > 0) { W.ovDelay[i] -= dt; continue; } const o = W.ov[i]; if (!o || (!o.on && (o.cool -= dt) <= 0)) { if (W.bakedN + W.ov.filter(q => q && q.on).length < DISHES) startOven(i); else if (o) o.on = 0; continue; }
        if (o.on) { o.t += dt; if (o.t > o.dur * 1.18) pullOven(i); } } }
    if (act === 1) for (const s of S.segs) if (s.userData.cut) { const u = cl((t - s.userData.ct) * 2.5), k = SLICES - S.segs.indexOf(s); s.rotation.z = -u * Math.PI / 2 * .9; s.position.x = s.userData.x0 + u * (.25 + (SLICES - k) * .0) + u * .15; s.position.y = s.userData.y0 * (1 - u * .55) + u * .02; s.position.z = u * (.32 - (W.cut % 2) * 0); }
    if (act === 2) {
      if (!W.ready && !W.slide && W.call >= 0) { W.ready = newDish(); W.readyT = t; }
      const d = W.slide; if (d) { let sp = Math.hypot(d.vx, d.vz); if (sp > 0) { const ns = Math.max(0, sp - 3 * dt), tr = ns > 0 ? (sp + ns) / 2 * dt : sp * sp / 6, ux = d.vx / sp, uz = d.vz / sp; d.x += ux * tr; d.z += uz * tr; d.vx = ux * ns; d.vz = uz * ns; sp = ns; } d.m.position.set(d.x, .04, d.z); d.m.rotation.y += sp * dt * .4;
        for (const o of W.onTable) { const dx = d.x - o.x, dz = d.z - o.z, dd = Math.hypot(dx, dz); if (dd < .6 && dd > 0) { const nx = dx / dd, nz = dz / dd, vn = d.vx * nx + d.vz * nz; if (vn < 0) { d.vx -= 1.6 * vn * nx; d.vz -= 1.6 * vn * nz; d.vx *= .6; d.vz *= .6; if (A.ac && A.on) kit.stick(A, sfx(), .5); } d.x = o.x + nx * .6; d.z = o.z + nz * .6; } }
        const off = Math.abs(d.x) > TW - .1 || d.z < TZ1 + .3;
        if (off) { d.state = 3; d.fallT = 0; W.slide = null; W.fails++; E.miss(); popAt(d.x, .3, d.z, 'Off the table!', '#c8b8b0'); if (A.ac && A.on) { kit.thunk(A, sfx()); A.noise(.3, .05, 2400, 1); } if (W.fails === 1) C.say('A gentler flick. Aim the dish straight at the glowing plate.', 3); }
        else if (sp < .05) { W.slide = null; const [px, pz] = plateAt(W.call), dist = Math.hypot(d.x - px, d.z - pz);
          if (dist < .5) { const g = S.guests[W.call]; g.warm = .01; W.servedSet[W.call] = 1; W.served++; d.state = 4; d.guest = W.call; d.tx = Math.sign(px) * 1.18; d.tz = pz; W.onTable.push(d); E.hit(dist < .2 ? 350 : 220); popAt(d.x, .5, d.z, dist < .2 ? 'Bullseye!' : 'Served!', '#ffd27a', dist < .2); note(W.served + 2, .8); if (A.ac && A.on) kit.bell(A, ROOT + 12 + PEN[W.served % 5], sfx(), .6); E.set(cl(W.served / GUESTS)); nextCall(); if (W.served === 1) C.say('The sailor warms up. Feed them all.', 3); }
          else { d.state = 5; d.fadeT = 0; W.fails++; E.miss(); popAt(d.x, .4, d.z, dist < 1.2 ? 'So close!' : d.z > pz ? 'Too short' : 'Too far', '#c8b8b0'); } } }
      for (const q of S.dishes) { if (q.state === 4 && q.tx != null) { q.x = lerp(q.x, q.tx, Math.min(1, dt * 3)); q.z = lerp(q.z, q.tz, Math.min(1, dt * 3)); q.m.position.set(q.x, .04, q.z); }
        if (q.state === 3) { q.fallT += dt; q.m.position.y = .04 - q.fallT * q.fallT * 6; q.m.position.x += Math.sign(q.x) * dt * 1.5; q.m.rotation.z += dt * 4; if (q.fallT > .8) { q.state = 0; q.m.visible = false; } }
        if (q.state === 5) { q.fadeT += dt; q.m.position.y = .04 + q.fadeT * .8; q.m.scale.setScalar(Math.max(.01, 1 - q.fadeT)); if (q.fadeT > 1) { q.state = 0; q.m.visible = false; q.m.scale.setScalar(1); } } }
    }
    if (W.outro > 0) { const u = t - W.outro; E.set(.85 + .15 * cl(u / 6)); if (u > 2.5 && Math.random() < dt * 1.6) { const sd = Math.random() < .5 ? -1 : 1; S.firework(sd * rnd(9, 16), rnd(3, 9), -rnd(4, 38), [0xffd27a, 0xff8fb4, 0xbfe8ff, 0xffffff][Math.random() * 4 | 0], 0); } }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Tap an oven when its ring turns gold.' : 'Click an oven when its ring turns gold.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k];
    if (W.act === 0) for (let i = 0; i < 3; i++) { const o = W.ov[i]; if (!o || !o.on) continue; const [qx, qy] = ovenScreen(i), [x, y] = toW(qx, qy), R = 64, u = o.t / o.dur;
      g.lineWidth = 12; g.strokeStyle = 'rgba(20,12,8,.6)'; g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,210,120,.55)'; g.beginPath(); g.arc(x, y, R, -Math.PI / 2 + TAU * .78, -Math.PI / 2 + TAU * .92); g.stroke();
      g.strokeStyle = u > .92 ? '#7a5a4a' : u >= .78 ? '#ffd27a' : '#fff3e0'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, u)); g.stroke(); g.font = '600 13px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,230,200,.85)'; g.fillText(DISHN[o.type].toUpperCase(), x, y + R + 24);
      if (u >= .78 && u <= .92 && !W.firstMove) drawFinger(g, E, qx, qy, 1, t, 'TAP'); }
    if (W.act === 1 && W.cut < SLICES) { const [a, b] = cutLine(), [ax, ay] = toW(...a), [bx, by] = toW(...b); g.setLineDash([10, 9]); g.strokeStyle = hexA('#fff3e0', .65 + .3 * Math.sin(t * 6)); g.lineWidth = 3.5; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]);
      if (W.cut === 0 && !W.down) { const u = (t * .8) % 1; drawFinger(g, E, lerp(a[0], b[0], u), lerp(a[1], b[1], u), 1, t, 'SWIPE'); } }
    if (W.act === 2) { if (W.call >= 0) { const [gx, gz] = guestPos(W.call), [qx, qy, qz] = S.project(gx, 1.5, gz); if (qz < 1) { const [x, y] = toW(qx, qy); g.fillStyle = hexA('#ffd27a', .85 + .15 * Math.sin(t * 6)); g.beginPath(); g.moveTo(x, y + 16); g.lineTo(x - 12, y - 4); g.lineTo(x + 12, y - 4); g.fill(); g.font = '600 13px Cinzel,serif'; g.textAlign = 'center'; g.fillText('HUNGRY', x, y - 12); } }
      if (W.ready && (!W.served || t - W.readyT > 4)) { const [qx, qy] = S.project(0, .1, 1.2), u = (t * 1.1) % 1; drawFinger(g, E, qx, qy - u * 160, 1, t, 'FLICK'); }
      g.font = '600 15px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,220,160,.85)'; g.fillText(W.served + ' / ' + GUESTS + ' FED', 0, wy0(.84)); }
    if (W.act === 3 && W.lit < CANDLES) { const i = W.lit, p = S.candles[i].g.position, [qx, qy] = S.project(p.x, .55, p.z), [x, y] = toW(qx, qy); g.strokeStyle = hexA('#ffd27a', .6 + .4 * Math.sin(t * 7)); g.lineWidth = 3; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.stroke(); if (!W.down) drawFinger(g, E, qx, qy, 1, t, W.lit ? 'KEEP GOING' : 'DRAG'); }
    C.draw(g, .2);
  };

  G.rec = () => { const ds = W.onTable.map(d => [d.type, d.q, Math.round(d.x * 100), Math.round(d.z * 10), d.guest]); const r = { v: 3, d: ds.length ? ds : demoDishes(), b: W.perfect, cut: W.clean, f: W.served, c: W.lit, lifts: W.lifts, seed: E.seed }; W.live = r; return r; };
  function demoDishes() { const o = []; for (let i = 0; i < 9; i++) { const [x, z] = plateAt(i); o.push([i % 3, 1, Math.round(x * 100), Math.round(z * 10), i]); } return o; }

  /* the living card: down the long table, candles lit, sailors aglow, your dishes where they landed */
  let cardRec = null;
  function applyRec(rec) { cardRec = rec; S.dishes.forEach(d => { d.m.visible = false; d.state = 0; }); S.guests.forEach(g => g.warm = 0);
    (rec.d || []).forEach((q, i) => { const d = S.dishes[i]; if (!d) return; d.q = q[1]; rebuildDish(d, q[0]); d.m.visible = true; d.m.position.set(q[2] / 100, .04, q[3] / 10); d.m.rotation.y = i * 1.3; if (q[4] != null && S.guests[q[4]]) S.guests[q[4]].warm = 1; });
    S.candles.forEach((c, i) => { c.lit = i < (rec.c ?? 12) ? 1 : 0; }); }
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) applyRec(rec);
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt); poseHall(t, dt, 1);
    const cam = S.cam; cam.fov = 46; cam.aspect = .75; cam.position.set(Math.sin(t * .15) * .4, 2.3, 4.2); cam.lookAt(0, .5, -14); cam.updateProjectionMatrix();
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  function poseHall(t, dt, glow) {
    S.guests.forEach((g, i) => { if (g.warm > 0 && g.warm < 1) g.warm = Math.min(1, g.warm + dt * 1.5); const w = g.warm; g.m.color.setRGB(lerp(.19, .8, w), lerp(.31, .55, w), lerp(.63, .32, w)); g.m.emissive.setRGB(lerp(.19, .5, w), lerp(.38, .28, w), lerp(.82, .08, w)); g.m.emissiveIntensity = .8 - .25 * w; g.m.opacity = lerp(.32, .8, w); g.m.blending = w > .5 ? THREE.NormalBlending : THREE.AdditiveBlending;
      g.g.position.y = -.25 + Math.sin(t * 1.3 + i) * .03 * (1 - w); const up = W.outro > 0 || glow ? 1 : 0; g.glass.position.y = lerp(g.glass.position.y, up ? .95 : .35, dt * 3); });
    S.candles.forEach((c, i) => { c.f.material.opacity = c.lit ? .9 + .1 * Math.sin(t * 13 + i) : 0; c.f.scale.set(.16, .26 + .03 * Math.sin(t * 17 + i * 2), 1); c.L.intensity = c.lit ? 1.6 : 0; });
    S.rings.forEach((r, i) => r.material.opacity = (W.act === 2 && i === W.call && E.mode === 'play') ? .55 + .35 * Math.sin(t * 6) : 0);
    const warmth = glow ? 1 : W.outro > 0 ? cl((t - W.outro) / 3) : 0; S.chand.forEach((c, k) => { c.L.intensity = 5 + 6 * warmth; }); S.fire.scale.set(3 + Math.sin(t * 7) * .2, 2.4 + Math.sin(t * 9) * .2, 1); S.fireL.intensity = 12 + Math.sin(t * 11) * 2;
    { const P = S.snP; for (let i = 0; i < S.SN; i++) { P[i * 3 + 1] -= dt * .8; if (P[i * 3 + 1] < -2) P[i * 3 + 1] = 12; } S.snow.geometry.attributes.position.needsUpdate = true; }
  }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value; poseHall(t, dt, 0);
    S.ovens.forEach((o, i) => { const ov = W.ov[i], u = ov && ov.on ? ov.t / ov.dur : 0; o.mouth.material.color.setRGB(1.6 + u * 1.4, .55 + u * .5, .15); o.L.intensity = 3 + u * 4 + Math.sin(t * 9 + i) * .5; o.glow.material.opacity = .35 + u * .3; });
    S.taper.visible = W.act === 3 && W.down && E.mode === 'play' && W.lit < CANDLES; if (S.taper.visible) { const i = Math.min(CANDLES - 1, W.lit), p = S.candles[i].g.position, a = aimTable(W.px, W.py); if (a) S.taper.position.set(a.x, .75, a.z); }
    /* camera per act */
    const cam = S.cam, port = S.W / S.H < .8, act = W.act, intro = E.mode !== 'play' ? 1 : 0; let P, L;
    if (act === 0) { P = [port ? 4.2 : 1.6, 1.8, -2.7]; L = [-4.6, .25, -2.7]; }
    else if (act === 1) { P = [0, 2.5, port ? 3.2 : 2.6]; L = [0, .15, .3]; }
    else if (act === 2) { const fz = W.slide ? Math.min(0, W.slide.z + 6) : 0; W.camZ = lerp(W.camZ, fz, dt * 2); P = [0, 2.1, 4.4 + W.camZ]; L = [0, .3, -12 + W.camZ]; }
    else { const fin = W.outro > 0 ? ease(cl((t - W.outro) / 4)) : 0; P = [0, lerp(port ? 7.5 : 6, 3.2, fin), lerp(port ? 6 : 5, 3.5, fin)]; L = [0, lerp(0, .9, fin), lerp(-15, -18, fin)]; }
    W.cp = W.cp || P.slice(); W.cl = W.cl || L.slice(); const k = Math.min(1, dt * (intro ? 1 : 2.5)); for (let i = 0; i < 3; i++) { W.cp[i] = lerp(W.cp[i], P[i] + (intro && i === 2 ? 2 : 0), k); W.cl[i] = lerp(W.cl[i], L[i], k); }
    cam.position.set(...W.cp); cam.lookAt(...W.cl);
    S.comp.render(dt);
  };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.55), hit = new THREE.Vector3();
  function aimTable(cx, cy) { if (cx == null) return null; ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, S.cam); return ray.ray.intersectPlane(pl, hit) ? hit.clone() : null; }
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const FEAST = ['Feast', 'Midnight Supper', 'Sailors\' Banquet', 'Long Table', 'Homecoming Feast', 'Candlelit Table'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x7ab1e) >>> 0), pick = a => a[Math.floor(r() * a.length)], f = rec.f ?? (rec.d || []).length, c = rec.c ?? 12;
  const T = [() => 'The ' + pick(FEAST) + ' of ' + NUMW[Math.min(12, f)] + ' Sailors', () => 'A ' + pick(FEAST) + ' by ' + NUMW[Math.min(12, c)] + ' Candles', () => NUMW[Math.min(12, f)] + ' Sailors Home for Christmas'];
  if (f >= 12 && (rec.lifts || 0) === 0) T.push(() => 'The ' + pick(FEAST) + ', Every Seat Warm');
  if ((rec.b || 0) >= 10) T.push(() => 'Golden from Every Oven');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[7] = { ok: webgl(), make, nameOf };

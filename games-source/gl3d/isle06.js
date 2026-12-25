/* ================= VI · THE EVERGREEN · grow the tallest tree in the world =================
   A seed in the snow on a hilltop. It grows the way you choose.
   I   Plant and Water      hold to rain on the sapling; the wind carries the rain, so lead it
   II  Choose the Branches  buds open along the rising trunk; tap the ones you want to grow
   III The Storm            snow loads the boughs; swipe across a heavy bough to shake it before it breaks
   IV  Dress the Tree       drag along the boughs to string the lights, then tap the top to crown it,
                            and the tree rises into the sky, lights climbing it, the star igniting the night
   The piece is your tree, its boughs where you chose them, dressed and lit on the hill. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl, firGeo, peakGeo } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 5, ROOT = 67, CHORDS = [[0, 0], [7, 0], [9, 1], [5, 0]], PEN = [0, 2, 4, 7, 9], WATER = 420, BOUGHS = 16, STORM = 48, MAXB = 28, BULBS = 9;
const BULBC = [[2.2, .5, .3], [2.2, 1.6, .4], [.5, 1.6, 2.4], [.6, 2, .8], [2.2, .8, 1.8], [2.2, 2.0, 1.4]];
let S = null, W = null, CUR = null;

function build() {
  S = makeStage({ isle: 6, fog: 0x050a16, fogD: .012, exposure: 1.7, bloom: .6, bloomR: .45, bloomT: 1.0, hemi: .34, hemiSky: 0x6a8ab8, moonI: .7, moon: [-160, 140, -260], moonGlow: .15, skyHor: 0x0a1428, skyMid: 0x050a1c, skyTop: 0x010206, stars: 2600 });
  const { scene, glowT } = S;
  /* the hill, snow on it, and a ring of far mountains */
  const gg = new THREE.PlaneGeometry(160, 160, 120, 120); gg.rotateX(-Math.PI / 2); { const P = gg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z); P.setY(i, -Math.pow(r / 14, 2) * 2.2 * (1 - sm(20, 60, r) * .6) + (fbm(x * .1, z * .1) - .5) * 1.2 * sm(3, 10, r) - sm(30, 70, r) * 8); } gg.computeVertexNormals(); }
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ color: 0x8a94b4, roughness: .95, envMapIntensity: .25 })); scene.add(ground);
  const mtM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true, envMapIntensity: .2 }), mr = rng(66);
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + mr() * .2, r = 120 + mr() * 40, h = 18 + mr() * 30, m = new THREE.Mesh(peakGeo(h * .9, h, i + 1, 0x1c2644, 0xc4d2f4), mtM); m.position.set(Math.cos(a) * r, h / 2 - 14, Math.sin(a) * r); m.rotation.y = mr() * 3; scene.add(m); }
  /* the tree: trunk, leader, boughs, bulbs, star */
  const barkM = new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: .95, envMapIntensity: .2 }), needleM = new THREE.MeshStandardMaterial({ color: 0x1c4a30, roughness: .85, envMapIntensity: .35, flatShading: true }), snowM = new THREE.MeshStandardMaterial({ color: 0xc8d2ea, roughness: .9, envMapIntensity: .3 });
  const tree = new THREE.Group(); scene.add(tree);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.06, .22, 1, 10, 1), barkM); tree.add(trunk);
  const core = new THREE.Group(); for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(firGeo(1, 1, 9, .12), needleM); c.rotation.y = k * .7; core.add(c); } tree.add(core);
  const leader = new THREE.Group(); { for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(firGeo(.5 - k * .13, .8, 8, .12), needleM); c.position.y = .3 + k * .35; leader.add(c); } } tree.add(leader);
  const boughs = []; for (let i = 0; i < MAXB; i++) { const g = new THREE.Group(), arm = new THREE.Group(); g.add(arm);
    const br = new THREE.Mesh(new THREE.CylinderGeometry(.025, .05, 1, 6), barkM); br.rotation.z = -Math.PI / 2; br.position.x = .5; arm.add(br);
    const fol = []; for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.42 - k * .07, .95, 7), needleM); c.rotation.z = -Math.PI / 2; c.scale.set(1, 1, .55); arm.add(c); fol.push(c); }
    const sn = new THREE.Mesh(new THREE.SphereGeometry(.5, 10, 6), snowM); sn.scale.set(1, .2, .4); arm.add(sn);
    g.visible = false; tree.add(g); boughs.push({ g, arm, br, fol, sn }); }
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), MAXB * BULBS); bulbs.count = 0; bulbs.frustumCulled = false; tree.add(bulbs);
  { const c = new THREE.Color(1, 1, 1); for (let i = 0; i < MAXB * BULBS; i++) bulbs.setColorAt(i, c); }
  const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, r = i % 2 ? .18 : .45; i ? starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape, { depth: .08, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1 }), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.0, .9), toneMapped: false })); star.geometry.center(); star.visible = false; tree.add(star);
  const starG = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffe0a0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); starG.scale.setScalar(6); tree.add(starG);
  const starL = new THREE.PointLight(0xffd890, 0, 30, 1.4); tree.add(starL);
  const seedG = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0x9fffb0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .5 })); seedG.scale.setScalar(1.2); seedG.position.y = .1; scene.add(seedG);
  /* buds that open along the trunk */
  const budT = radialTex([[0, 'rgba(255,255,240,1)'], [.25, 'rgba(160,255,180,.9)'], [1, 'rgba(0,0,0,0)']]), buds = [];
  for (let i = 0; i < 6; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: budT, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); m.scale.setScalar(.7); tree.add(m); buds.push({ m, on: 0 }); }
  /* the rain cloud and its rain; storm snow */
  const cloud = new THREE.Group(), cT = radialTex([[0, 'rgba(200,210,235,.9)'], [.5, 'rgba(150,165,200,.45)'], [1, 'rgba(0,0,0,0)']]);
  for (let i = 0; i < 6; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cT, color: 0x8a96b8, transparent: true, depthWrite: false })); m.scale.set(1.6 + Math.random(), 1, 1); m.position.set((i - 2.5) * .45, Math.random() * .3, Math.random() * .2); cloud.add(m); }
  cloud.visible = false; scene.add(cloud);
  const RN = 260, rP = new Float32Array(RN * 3), rG = new THREE.BufferGeometry(); rG.setAttribute('position', new THREE.BufferAttribute(rP, 3)); const rain = new THREE.Points(rG, new THREE.PointsMaterial({ size: .07, color: 0xa8d0ff, transparent: true, opacity: .85, depthWrite: false, map: glowT })); rain.frustumCulled = false; scene.add(rain);
  const SN = 900, snP = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) snP.set([rnd(-14, 14), rnd(0, 24), rnd(-14, 14)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .09, color: 0xe8f0ff, transparent: true, opacity: .8, depthWrite: false, map: glowT })); snow.frustumCulled = false; scene.add(snow);
  /* aurora */
  const aurM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { t: S.U.time, a: { value: .3 } },
    vertexShader: 'uniform float t;varying vec2 vu;void main(){vu=uv;vec3 p=position;p.z+=sin(p.x*.04+t*.3)*8.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float t,a;varying vec2 vu;float h(float x){return fract(sin(x*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){float x=vu.x*40.;float rays=n(x+t*.5)*.6+n(x*2.3-t*.8)*.4;float body=smoothstep(0.,.3,vu.y)*smoothstep(1.,.4,vu.y)*smoothstep(0.,.15,vu.x)*smoothstep(1.,.85,vu.x);vec3 c=mix(vec3(.2,1.,.55),vec3(.55,.4,1.),vu.y);gl_FragColor=vec4(c*body*(.3+rays)*a,1.);}' });
  const aur = new THREE.Mesh(new THREE.PlaneGeometry(300, 70, 80, 1), aurM); aur.position.set(0, 70, -170); scene.add(aur);
  /* the village below, a warm scatter of lights */
  const VL = 90, vill = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowT, color: new THREE.Color(1.6, 1.0, .5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), VL);
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), vr = rng(91); for (let i = 0; i < VL; i++) { const a = vr() * TAU, r = 34 + vr() * 30, s = .5 + vr() * .8; m.compose(new THREE.Vector3(Math.cos(a) * r, -9.5 + vr() * 2, Math.sin(a) * r), q, new THREE.Vector3(s, s, s)); vill.setMatrixAt(i, m); } } scene.add(vill);
  Object.assign(S, { tree, trunk, core, leader, boughs, bulbs, star, starG, starL, seedG, buds, cloud, rain, rP, RN, snow, snP, SN, aurM, aur, vill, ground });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 56 : a < .9 ? 50 : 42; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__evgS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__evgG = G; S.setCard(false);
  W = { r: rng(E.seed), act: 0, actT0: 0, down: 0, px: null, py: null, lx: null, ly: null, Ht: .25, water: 0, wind: 0, windT: 3, cloudX: 0, drops: [], bs: [], budT: 1, budsTapped: 0, budsLost: 0, stormT: 0, shaken: 0, broken: 0,
    lit: 0, crowned: 0, outro: -1, firstMove: 0, orbit: 0, grow: 1, palette: 0, live: null };
  for (let i = 0; i < S.RN; i++) W.drops.push({ on: 0 });
  S.boughs.forEach(b => b.g.visible = false); S.bulbs.count = 0; S.star.visible = false; S.starG.material.opacity = 0; S.starL.intensity = 0; S.buds.forEach(b => { b.on = 0; b.m.material.opacity = 0; }); S.tree.scale.setScalar(1); S.aurM.uniforms.a.value = .3;
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };
  const note = (deg, v = .7, oct = 12) => { if (!A.ac || !A.on) return; deg = ((deg % 10) + 10) % 10; kit.glock(A, ROOT + oct + PEN[deg % 5] + Math.floor(deg / 5) * 12, sfx(), v); };
  const wpos = (b, u) => { const a = b.az + S.tree.rotation.y, dr = b.droop + b.load * .45, Lk = b.len * cl(.3 + W.Ht / 9.5 * .7), x = Math.cos(dr) * Lk * u, y = b.y - Math.sin(dr) * Lk * u; return new THREE.Vector3(Math.cos(a) * x * S.tree.scale.x, y * S.tree.scale.y, -Math.sin(a) * x * S.tree.scale.z); };
  const tipScreen = (b, u = .85) => { const p = wpos(b, u); return S.project(p.x, p.y, p.z); };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), pl = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  const aimX = (cx, cy, y) => { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, S.cam); const n = new THREE.Vector3().subVectors(S.cam.position, new THREE.Vector3(0, S.cam.position.y, 0)).setY(0).normalize(); pl.setFromNormalAndCoplanarPoint(n, new THREE.Vector3(0, 0, 0)); return ray.ray.intersectPlane(pl, hit) ? hit.clone() : null; };

  function addBough(y, az, chosen = 1) { if (W.bs.length >= MAXB) return null; const Hm = 9.5, len = .7 + 2.6 * Math.pow(cl(1 - y / Hm), .9) + W.r() * .3; const b = { y, az, len, cur: .05, droop: .12 + W.r() * .12, load: 0, lr: .6 + W.r() * .8, broken: 0, fall: 0, lit: 0, chosen }; W.bs.push(b); return b; }
  function tapBud(bd) { bd.on = 0; bd.m.material.opacity = 0; const b = addBough(bd.y, bd.az); if (!b) return; W.budsTapped++; E.hit(120); note(W.budsTapped, .7); note(W.budsTapped + 2, .4, 24);
    const p = wpos(b, .1); S.burst(p.x, p.y, p.z, 0x9fffb0, 30, 1.6, { life: .7, size: .07, white: 1 }); popAt(p.x, p.y + .5, p.z, W.budsTapped >= BOUGHS ? 'Sixteen boughs!' : 'Bough ' + W.budsTapped, '#c8ffd0', W.budsTapped >= BOUGHS); E.set(cl(W.budsTapped / BOUGHS));
    if (W.budsTapped === 1) C.say('It grows where you choose. Keep picking buds as it rises.', 3.2); }
  function shake(b) { if (b.load < .15) return; const p = wpos(b, .8); S.burst(p.x, p.y, p.z, 0xe8f0ff, 24 + Math.round(b.load * 30), 2.2, { life: .9, size: .08, grav: 3 }); b.load = 0; b.wob = 1; W.shaken++; E.hit(60); if (A.ac && A.on) { A.noise(.3, .05, 2400, .8); kit.glock(A, ROOT + 24 + PEN[W.shaken % 5], sfx(), .35); } }
  function lightBough(b) { if (b.lit || b.broken) return; b.lit = 1; W.lit++; E.hit(160); note(W.lit + 3, .6, 24); const p = wpos(b, .6); S.burst(p.x, p.y, p.z, 0xffd890, 26, 1.4, { life: .6, size: .06, white: 1 });
    const alive = W.bs.filter(q => !q.broken).length; E.set(cl(W.lit / Math.max(1, alive)) * .8); if (W.lit >= alive && !W.crownCall) { W.crownCall = 1; C.say('Every bough is lit. Now tap the very top to crown it.', 4, 1); } }
  function crown() { if (W.crowned) return; W.crowned = 1; W.outro = E.t; S.star.visible = true; E.hit(800); E.flash = .7; E.set(.82); C.clear(); if (A.ac && A.on) { kit.great(A, sfx(), ROOT - 12, .9); kit.choir(A, [67, 71, 74, 79], sfx(), 6, 1); kit.riser(A, sfx(), 2.5, .7); } E.banner('The Tallest Tree in the World', 'it grew the way you chose', 3.6); }

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = W.lx = x; W.py = W.ly = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger|hold/i); }
    if (W.act === 1) { let best = null, bd = 56; for (const b of S.buds) if (b.on) { const p = new THREE.Vector3(); b.m.getWorldPosition(p); const [qx, qy] = S.project(p.x, p.y, p.z), d = Math.hypot(qx - x, qy - y); if (d < bd) { bd = d; best = b; } } if (best) tapBud(best); }
    if (W.act === 3 && W.lit >= Math.max(1, W.bs.filter(q => !q.broken).length) - 0 && !W.crowned) { const top = new THREE.Vector3(0, W.Ht + 1.2, 0), [qx, qy] = S.project(top.x, top.y, top.z); if (Math.hypot(qx - x, qy - y) < 90) crown(); } };
  G.pmove = (x, y, d) => { if (!G.live()) return; const ox = W.lx, oy = W.ly; W.px = x; W.py = y; W.lx = x; W.ly = y; if (!d || ox == null) return;
    if (W.act === 2) for (const b of W.bs) { if (b.broken || b.load < .15) continue; const [qx, qy] = tipScreen(b, .75); if (segDist(qx, qy, ox, oy, x, y) < 46 && Math.hypot(x - ox, y - oy) > 4) shake(b); }
    if (W.act === 3) for (const b of W.bs) { if (b.broken || b.lit) continue; for (const u of [.35, .65, .9]) { const [qx, qy] = tipScreen(b, u); if (segDist(qx, qy, ox, oy, x, y) < 34) { lightBough(b); break; } } } };
  G.pup = () => { W.down = 0; W.lx = W.ly = null; };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);
  const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1, t = cl(((px - ax) * dx + (py - ay) * dy) / l); return Math.hypot(px - ax - dx * t, py - ay - dy * t); };

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.down = 0;
    if (n === 1) { W.Ht = Math.max(W.Ht, 2.4); if (!W.bs.length) { addBough(.9, .4, 0); addBough(1.25, 2.6, 0); addBough(1.55, 4.6, 0); } }
    if (n === 2) { W.stormT = 0; } if (n === 3) { W.bs.forEach(b => b.load = 0); }
    if (E.mode !== 'play') return;
    C.say(['Hold above the seed to rain on it. The wind carries the rain, so lead it.', 'Buds open along the trunk as it rises. Tap the ones you want to grow.', 'A storm! Snow loads the boughs. Swipe across a heavy bough to shake it off.', 'Drag along each bough to string the lights.'][n], 6, 1, 2.2);
    E.hint(['Rain on the seed. Lead the wind.', 'Tap buds to choose the branches.', 'Shake the snow off before boughs break.', 'Light every bough, then crown it.'][n]);
  };

  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spb); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CHORDS[bar % 4], root = ROOT + cr - 12, tri = [root, root + (mi ? 3 : 4), root + 7];
    try {
      if (b4 === 0) { kit.bass(A, root - 12, t, spb * 3.6, .7); kit.organ(A, tri, t, spb * 4, act === 0 ? .4 : .55); }
      kit.glock(A, [tri[0], tri[1], tri[2], tri[1]][b4] + 12 + (act >= 1 ? 12 : 0), t, .3);
      if (act === 1 && b4 % 2 === 1) kit.glock(A, tri[2] + 24, t + spb * .5, .18);
      if (act === 2) { if (b4 === 0 || b4 === 2) kit.tom(A, t, b4 ? 90 : 70, .6); if (b4 === 3) kit.snare(A, t, .14); if (b4 === 0 && A.noise) A.noise(spb * 4, .04, 1400, .4); }
      if (act === 3) { if (b4 === 0 && bar % 2 === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 7.5, W.outro > 0 ? 1 : .5); kit.sleigh(A, t, .3); if (W.outro > 0) { if (b4 === 0) kit.kick(A, t, .45); if (b4 === 2) kit.snare(A, t, .16); if (b4 === 0 && bar % 2 === 0) kit.bell(A, ROOT + 12, t, .5); } }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [67, 71, 74, 79], t, spb * 8, .8); } const r = n - rv0, mel = [12, 16, 19, 24, 23, 19, 16, 14]; if (r % 2 === 0 && r < 48) kit.glock(A, 67 + mel[(r / 2) % 8], t, .5); if (r % 4 === 0 && r < 48) kit.organ(A, [55, 62, 71], t, spb * 4, .5); }

  function bot() {
    if (!window.__evgBot) return; if (!W.firstMove) W.firstMove = E.t;
    if (W.act === 0) { W.down = 1; W.botCloud = -W.wind * 2 * (W.cloudY || 3) / 6 * 1.0; }
    if (W.act === 1) { for (const b of S.buds) if (b.on && E.t - b.t0 > .5) { tapBud(b); break; } }
    if (W.act === 2) for (const b of W.bs) if (!b.broken && b.load > .62) { shake(b); break; }
    if (W.act === 3 && E.t - (W.botT || 0) > .45) { W.botT = E.t; const b = W.bs.find(q => !q.lit && !q.broken); if (b) lightBough(b); else if (!W.crowned) crown(); }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; bot();
    /* act I: rain */
    if (act === 0) { W.windT -= dt; if (W.windT <= 0) { W.windT = rnd(5, 8); W.windTo = (W.r() < .5 ? -1 : 1) * rnd(.4, 1); if (W.water > 20) C.say(W.windTo > 0 ? 'The wind turns. It blows to the right now.' : 'The wind turns. It blows to the left now.', 2.4); } W.wind = lerp(W.wind, W.windTo || .5, dt * .8);
      W.cloudY = Math.max(3, W.Ht + 2.4); let tx = W.cloudX; if (W.botCloud != null) tx = W.botCloud; else if (W.down && W.px != null) { const a = aimX(W.px, W.py, W.cloudY); if (a) tx = cl(a.x, -6, 6); }
      W.cloudX = lerp(W.cloudX, tx, dt * 4); W.raining = W.down ? 1 : 0;
      W.rainAcc = Math.min(6, (W.rainAcc || 0) + (W.raining ? dt * 26 : 0)); while (W.rainAcc >= 1) { W.rainAcc--; const d = W.drops.find(q => !q.on); if (!d) break; Object.assign(d, { on: 1, x: W.cloudX + rnd(-.6, .6), y: W.cloudY - .2, z: rnd(-.3, .3) }); }
      for (const d of W.drops) { if (!d.on) continue; d.y -= 6 * dt; d.x += W.wind * 2 * dt; if (d.y <= .05) { d.on = 0; if (Math.abs(d.x) < .7 && Math.abs(d.z) < .7) { W.water++; if (W.water % 12 === 0) { E.hit(40); note(Math.floor(W.water / 24), .3, 24); } } } }
      W.Ht = .25 + 2.15 * cl(W.water / WATER); E.set(cl(W.water / WATER));
      if (W.water >= WATER * .3 && W.bs.length === 0) { addBough(.9, .4, 0); } if (W.water >= WATER * .6 && W.bs.length === 1) addBough(1.25, 2.6, 0); if (W.water >= WATER * .9 && W.bs.length === 2) addBough(1.55, 4.6, 0);
      if (W.raining && t - (W.missNag || 0) > 7 && W.water < 30 && t - W.actT0 > 9) { W.missNag = t; C.say('Lead the rain: hold the cloud upwind of the seed.', 3); } }
    /* act II: buds on the rising trunk */
    if (act === 1) { W.Ht = Math.min(9.5, lerp(W.Ht, 2.4 + 7.1 * cl(W.budsTapped / BOUGHS), dt * 1.5)); W.budT -= dt;
      if (W.budT <= 0) { W.budT = rnd(.9, 1.4); const b = S.buds.find(q => !q.on); if (b) { const y = cl(W.Ht - rnd(.3, 1.6), .7, W.Ht - .2), az = W.r() * TAU; Object.assign(b, { on: 1, y, az, t0: t }); } }
      for (const b of S.buds) if (b.on && t - b.t0 > 4.2) { b.on = 0; W.budsLost++; if (W.budsLost === 3 && W.budsTapped < 3) C.say('Tap a glowing bud before it closes.', 2.8); } }
    else S.buds.forEach(b => b.on = 0);
    /* act III: the storm */
    if (act === 2) { W.stormT += dt; for (const b of W.bs) { if (b.broken) continue; b.load = Math.min(1, b.load + dt * b.lr * .075 * (1 + W.stormT / STORM));
        if (b.load >= 1) { b.broken = 1; b.fall = 0; W.broken++; E.miss(); const p = wpos(b, .6); popAt(p.x, p.y, p.z, 'Snap!', '#b9c8ff'); S.burst(p.x, p.y, p.z, 0xe8f0ff, 60, 3, { life: 1, size: .1, grav: 4 }); if (A.ac && A.on) kit.thunk(A, sfx()); if (W.broken === 1) C.say('Swipe across the heavy boughs, the white ones, to shake them.', 3); } }
      E.score += Math.round(dt * 20); E.set(cl(W.stormT / STORM)); if (W.stormT >= STORM && !W.sDone) { W.sDone = 1; E.pop(W.broken === 0 ? 'Not one bough lost!' : 'Through the storm', 0, wy0(.4), '#c8ffd0', true); } }
    for (const b of W.bs) { b.cur = Math.min(1, b.cur + dt * 1.4); if (b.broken) b.fall += dt; if (b.wob) b.wob = Math.max(0, b.wob - dt * 1.5); if (act !== 2) b.load = Math.max(0, b.load - dt * .3); }
    /* act IV: finale */
    if (W.outro > 0) { const u = t - W.outro; W.grow = 1 + 2.2 * ease(cl((u - .5) / 4)); E.set(.82 + .18 * cl(u / 6)); if (u > 2.5 && Math.random() < dt * 2.5) S.firework(rnd(-30, 30), W.Ht * W.grow * rnd(.8, 1.4), rnd(-40, -10), [0xffd890, 0x9fffb0, 0xff8fb4, 0xbfe8ff][Math.random() * 4 | 0], 0); }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger above the seed and hold.' : 'Press and hold above the seed.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k];
    if (W.act === 0) { const [cx, cy] = toW(S.W / 2, S.H * .18); g.save(); g.translate(cx, cy); g.strokeStyle = 'rgba(200,225,255,.8)'; g.fillStyle = 'rgba(200,225,255,.8)'; g.lineWidth = 4; const L = 40 * W.wind; g.beginPath(); g.moveTo(-L, 0); g.lineTo(L, 0); g.stroke(); g.beginPath(); g.moveTo(L + Math.sign(L) * 14, 0); g.lineTo(L, -9); g.lineTo(L, 9); g.fill(); g.font = '600 13px Cinzel,serif'; g.textAlign = 'center'; g.fillText('WIND', 0, 26); g.restore();
      if (!W.firstMove || (!W.down && t - W.actT0 < 14)) { const [px, py] = S.project(-W.wind * 2 * (W.cloudY || 3) / 6, W.cloudY || 3, 0); drawFinger(g, E, px, py, 1, t, 'HOLD'); }
      const [sx, sy] = S.project(0, .1, 0), [x, y] = toW(sx, sy); g.strokeStyle = hexA('#9fffb0', .35 + .2 * Math.sin(t * 4)); g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 34, 12, 0, 0, TAU); g.stroke(); }
    if (W.act === 1) { for (const b of S.buds) if (b.on) { const p = new THREE.Vector3(); b.m.getWorldPosition(p); const [qx, qy, qz] = S.project(p.x, p.y, p.z); if (qz > 1) continue; const [x, y] = toW(qx, qy), u = (t - b.t0) / 4.2; g.strokeStyle = hexA('#c8ffd0', .8); g.lineWidth = 3; g.beginPath(); g.arc(x, y, 30, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); g.stroke(); }
      if (W.budsTapped === 0 && t - W.actT0 > 2) { const b = S.buds.find(q => q.on); if (b) { const p = new THREE.Vector3(); b.m.getWorldPosition(p); const [qx, qy] = S.project(p.x, p.y, p.z); drawFinger(g, E, qx, qy, 1, t, 'TAP'); } } }
    if (W.act === 2) { for (const b of W.bs) if (!b.broken && b.load > .45) { const [qx, qy] = tipScreen(b, .75), [x, y] = toW(qx, qy); g.strokeStyle = hexA(b.load > .8 ? '#ff9080' : '#e8f0ff', .5 + .4 * Math.sin(t * 8)); g.lineWidth = 3; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.stroke(); }
      if (W.shaken === 0 && t - W.actT0 > 6) { const b = W.bs.filter(q => !q.broken).sort((a, c) => c.load - a.load)[0]; if (b) { const [qx, qy] = tipScreen(b, .75), u = (t * 1.2) % 1; drawFinger(g, E, qx - 70 + u * 140, qy - 10, 1, t, 'SWIPE'); } } }
    if (W.act === 3 && !W.crowned) { const alive = W.bs.filter(q => !q.broken); for (const b of alive) if (!b.lit) { const [ax, ay] = toW(...tipScreen(b, .3)), [bx, by] = toW(...tipScreen(b, .95)); g.strokeStyle = hexA('#ffd890', .35 + .25 * Math.sin(t * 5 + b.az)); g.lineWidth = 3; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]); }
      if (W.lit === 0 && t - W.actT0 > 2 && alive[0]) { const u = (t * .9) % 1, b = alive[0], [px, py] = tipScreen(b, .3 + u * .65); drawFinger(g, E, px, py, 1, t, 'DRAG'); }
      if (W.lit >= alive.length) { const [px, py] = S.project(0, W.Ht + 1.2, 0), [x, y] = toW(px, py); g.strokeStyle = hexA('#ffe0a0', .6 + .4 * Math.sin(t * 6)); g.lineWidth = 4; g.beginPath(); g.arc(x, y, 40 + 6 * Math.sin(t * 6), 0, TAU); g.stroke(); drawFinger(g, E, px, py + 20, 1, t, 'CROWN IT'); } }
    C.draw(g, .2);
  };

  G.rec = () => { const bs = W.bs.length >= 4 ? W.bs : demoBoughs(E.seed); const r = { v: 3, b: bs.filter(b => !b.broken).slice(0, MAXB).map(b => [Math.round(b.y * 10), Math.round(((b.az % TAU) + TAU) % TAU * 100), Math.round(b.len * 10), b.lit ? 1 : 0]), H: Math.round(Math.max(W.Ht, 6) * 10), lost: W.broken, sh: W.shaken, star: W.crowned ? 1 : 0, pal: (E.seed >>> 3) % 3, seed: E.seed }; W.live = r; return r; };
  function demoBoughs(seed) { const r = rng(seed), o = []; for (let i = 0; i < 16; i++) { const y = .8 + i * .52, Hm = 9.5; o.push({ y, az: r() * TAU, len: .7 + 2.6 * Math.pow(1 - y / Hm, .9), lit: 1 }); } return o; }

  /* the tree, every frame */
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), ss = new THREE.Vector3(1, 1, 1), cc = new THREE.Color();
  function poseTree(bs, Ht, t, lightK, pal) {
    S.trunk.scale.set(1 + Ht * .08, Ht, 1 + Ht * .08); S.trunk.position.y = Ht / 2; S.leader.position.y = Ht - .15; S.leader.scale.setScalar(.5 + Math.min(1, Ht / 3) * .7);
    S.seedG.material.opacity = Ht < .6 ? .5 : 0; let nb = 0; const gk = cl(.3 + Ht / 9.5 * .7);
    S.core.children.forEach((c, k) => { const u = (k + .5) / 9, y = .5 + u * (Ht - 1.1), rr = (1 - u) * Ht * .13 + .18; c.visible = Ht > 1.2; c.position.y = y; c.scale.set(rr, .9 + Ht * .05, rr); });
    S.boughs.forEach((o, i) => { const b = bs[i]; o.g.visible = !!b && !(b.broken && b.fall > 2); if (!o.g.visible) return; const g = ease(cl(b.cur ?? 1)), L = b.len * g * gk;
      o.g.position.y = b.broken ? b.y - b.fall * b.fall * 4 : b.y; o.g.rotation.y = b.az; o.arm.rotation.z = -(b.droop + (b.load || 0) * .45) + (b.wob ? Math.sin(t * 30) * .12 * b.wob : 0) - (b.broken ? b.fall * 2 : 0) + Math.sin(t * 1.3 + b.az * 3) * .02;
      o.br.scale.set(1, L, 1); o.br.position.x = L / 2; o.fol.forEach((c, k) => { const s = (1 - b.y / 11) * .9 + .35; c.position.set(L * (.22 + k * .24), -.04 - k * .02, 0); c.scale.set(s * (1 - k * .12), s * .9, s * .55); c.visible = g > k * .2; });
      o.sn.visible = (b.load || 0) > .05; o.sn.scale.set(L * .55, .18 + .3 * (b.load || 0), .3 + .35 * (b.load || 0)); o.sn.position.set(L * .55, .14, 0);
      if (b.lit && !b.broken && g > .9) { for (let k = 0; k < BULBS; k++) { if (nb >= MAXB * BULBS) break; const u = .18 + k / (BULBS - 1) * .8, dr = b.droop + (b.load || 0) * .45, x = Math.cos(dr) * L * u, y = b.y - Math.sin(dr) * L * u - .12 + Math.sin(u * 9) * .06, a = b.az, side = ((k % 2) ? .12 : -.12);
        const ky = cl((lightK * (Ht + 2) - y) / 1.5); void gk; vv.set(Math.cos(a) * x + Math.sin(a) * side, y, -Math.sin(a) * x + Math.cos(a) * side); S.bulbs.setMatrixAt(nb, mm.compose(vv, qq, ss.setScalar(.4 + .6 * ky)));
        const c0 = BULBC[(k + Math.round(b.az * 3) + pal) % BULBC.length], tw = .55 + .45 * Math.sin(t * 2.2 + k * 1.7 + b.y * 3); S.bulbs.setColorAt(nb, cc.setRGB(c0[0] * tw * ky + .05, c0[1] * tw * ky + .05, c0[2] * tw * ky + .05)); nb++; } } });
    S.bulbs.count = nb; S.bulbs.instanceMatrix.needsUpdate = true; if (S.bulbs.instanceColor) S.bulbs.instanceColor.needsUpdate = true;
    S.star.position.y = Ht + 1.3; S.star.scale.setScalar(1.5); S.star.rotation.y = t * .8; S.starG.position.y = Ht + 1.3; S.starL.position.y = Ht + 1.4;
  }

  /* the living card: your tree on the hill, dressed and lit */
  let cardRec = null, cardBs = null;
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; cardBs = (rec.b || []).map(q => ({ y: q[0] / 10, az: q[1] / 100, len: q[2] / 10, lit: q[3] || (rec.star ? 1 : 0), cur: 1, droop: .16, load: 0 })); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    const Ht = (rec.H || 95) / 10; S.tree.scale.setScalar(1); S.tree.rotation.y = t * .12; poseTree(cardBs, Ht, t, 1, rec.pal || 0); S.star.visible = !!rec.star || true; S.starG.material.opacity = .55; S.starL.intensity = 8;
    S.cloud.visible = false; S.rain.visible = false; S.snow.visible = true; animSnow(dt, .5); S.aurM.uniforms.a.value = .7; S.buds.forEach(b => b.m.material.opacity = 0);
    const cam = S.cam; cam.fov = 40; cam.aspect = .75; cam.position.set(0, Ht * .42, Ht * 1.55 + 4); cam.lookAt(0, Ht * .52, 0); cam.updateProjectionMatrix();
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);
  function animSnow(dt, sp) { const P = S.snP; for (let i = 0; i < S.SN; i++) { P[i * 3 + 1] -= dt * sp * (1 + (i % 5) * .2); P[i * 3] += (W.act === 2 ? W.wind || 1 : .2) * dt * sp; if (P[i * 3 + 1] < -2) P[i * 3 + 1] = 24; if (P[i * 3] > 14) P[i * 3] -= 28; if (P[i * 3] < -14) P[i * 3] += 28; } S.snow.geometry.attributes.position.needsUpdate = true; }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.star.visible = W.crowned; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play';
    W.orbit += dt * (W.act === 0 ? .02 : W.act === 1 ? .22 : .1); S.tree.rotation.y = W.act === 1 ? W.orbit : W.orbit * .5; S.tree.scale.setScalar(W.grow);
    const lightK = W.outro > 0 ? cl((t - W.outro - .5) / 3.5) : 1; poseTree(W.bs, W.Ht, t, lightK, (E.seed >>> 3) % 3);
    S.starG.material.opacity = W.crowned ? .6 + .15 * Math.sin(t * 3) : 0; S.starL.intensity = W.crowned ? 10 : 0;
    /* buds */
    for (const b of S.buds) { if (!b.on) { b.m.material.opacity = 0; continue; } const u = (t - b.t0) / 4.2; b.m.position.set(Math.cos(b.az) * .25, b.y, -Math.sin(b.az) * .25); b.m.material.opacity = Math.min(1, (t - b.t0) * 4) * (1 - u * .5); b.m.scale.setScalar(.6 + .15 * Math.sin(t * 7)); }
    /* rain cloud */
    S.cloud.visible = W.act === 0 && play; S.cloud.position.set(W.cloudX, W.cloudY || 3, 0); S.cloud.children.forEach((m, i) => m.material.opacity = W.raining ? .85 : .6);
    { let n = 0; const P = S.rP; for (const d of W.drops) { if (!d.on) continue; P.set([d.x, d.y, d.z], n * 3); n++; } S.rain.geometry.setDrawRange(0, n); S.rain.geometry.attributes.position.needsUpdate = true; S.rain.visible = n > 0; }
    animSnow(dt * (play ? scale() : 1), W.act === 2 ? 4 : .7); S.snow.material.opacity = W.act === 2 ? .9 : .6;
    S.aurM.uniforms.a.value = lerp(S.aurM.uniforms.a.value, W.crowned ? 1 : W.act === 2 ? .1 : .3, dt * .6); S.skyU.glow.value = W.crowned ? .35 : 0;
    /* camera: grows with the tree, pulls far back for the finale */
    const cam = S.cam, port = S.W / S.H < .8, intro = E.mode !== 'play' ? 1 : 0, Hs = W.Ht * W.grow, fin = W.outro > 0 ? ease(cl((t - W.outro) / 4.5)) : 0;
    const d = (port ? 4.6 : 3.8) + Hs * (port ? 1.25 : .95) + intro * 3, cy = .9 + Hs * .45, ly = .4 + Hs * .48;
    W.camD = lerp(W.camD || d, d, dt * 1.5); W.camY = lerp(W.camY || cy, cy, dt * 1.5); W.camL = lerp(W.camL || ly, ly, dt * 1.5);
    const ca = Math.sin(t * .07) * .25; cam.position.set(Math.sin(ca) * W.camD, W.camY + fin * 2, Math.cos(ca) * W.camD); cam.lookAt(0, W.camL + fin * 1.5, 0);
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const TREEN = ['Evergreen', 'Winter Fir', 'Hill Spruce', 'Star Pine', 'Snow Fir', 'Sentinel'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x3e7a) >>> 0), pick = a => a[Math.floor(r() * a.length)], n = (rec.b || []).length, lit = (rec.b || []).filter(q => q[3]).length;
  const T = [() => 'The ' + pick(TREEN) + ' of ' + NUMW[Math.min(18, n)] + ' Boughs', () => 'A ' + pick(TREEN) + ', Lit ' + NUMW[Math.min(18, lit)] + ' Times', () => 'The Tallest ' + pick(TREEN) + ' in the World'];
  if ((rec.lost || 0) === 0) T.push(() => 'The ' + pick(TREEN) + ' the Storm Could Not Bend');
  if (rec.star) T.push(() => 'Crowned ' + pick(TREEN) + ' on the Hill');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[6] = { ok: webgl(), make, nameOf };

/* ================= V · GLASSBLOWER'S COVE · blow a real glass ornament =================
   A workshop on the cove at night. The furnace roars, and the glass on your blowpipe is really glass:
   it glows when hot, swells where you blow, takes colour, and cools clear enough to see the cove through it.
   I   The Gather       hold to put the glass in the fire, circle to turn the pipe; keep it hot but not runny
   II  Blow and Shape   hold to blow; the glass swells at the height of your finger. Match the ghost shape
   III Colour           tap a pot, swipe across the glass to lay a band; gold leaf on a tap
   IV  Cap and Hang     draw the neck up to the mark, then turn it slowly while it cools,
                        and it is hung in the window over the cove with the fireworks behind it
   The piece is your ornament, turning on its thread in the window. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 4, NP = 30, ROOT = 60, CHORDS = [[0, 0], [5, 0], [9, 1], [7, 0]], PEN = [0, 2, 4, 7, 9];
const POTS = [['Ruby', '#d0203c', 0xd0203c], ['Cobalt', '#2a5ad8', 0x2a5ad8], ['Emerald', '#1fa060', 0x1fa060], ['Gold', '#e8c060', 0xe8c060]];
const SHAPES = ['Sphere', 'Teardrop', 'Finial', 'Lantern'];
let S = null, W = null, CUR = null;

/* target silhouettes, u = 0 at the neck to 1 at the bottom */
function target(kind, u) {
  if (u < .06) return .12;
  const v = (u - .06) / .94;
  if (kind === 0) return .12 + .88 * Math.sqrt(Math.max(0, 1 - Math.pow((v - .5) / .5, 2)));
  if (kind === 1) return .12 + .82 * Math.pow(Math.sin(Math.PI * Math.pow(v, .62)), 1.25);
  if (kind === 2) return .1 + .78 * Math.exp(-Math.pow((v - .33) / .19, 2)) + .4 * Math.exp(-Math.pow((v - .78) / .1, 2)) * (v < .98 ? 1 : 0);
  return .12 + .7 * Math.pow(Math.sin(Math.PI * v), .45) * (1 - .25 * Math.exp(-Math.pow((v - .5) / .12, 2)));
}

function build() {
  S = makeStage({ isle: 5, fog: 0x0a0814, fogD: .006, exposure: 1.5, bloom: .55, bloomR: .4, bloomT: 1.0, hemi: .22, hemiSky: 0x5a6ab8, moonI: .35, moon: [140, 120, -320], moonGlow: .15, skyHor: 0x101830, skyMid: 0x060a1c, skyTop: 0x010205, stars: 2200 });
  const { scene, glowT } = S;
  /* the workshop: a back wall with a window onto the cove, a furnace, shelves of finished ornaments */
  const wallM = new THREE.MeshStandardMaterial({ color: 0x2a1e1c, roughness: .95, envMapIntensity: .2 }), woodM = new THREE.MeshStandardMaterial({ color: 0x3a2418, roughness: .8, envMapIntensity: .25 });
  const room = new THREE.Group(); scene.add(room);
  const wz = -4.2, box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); room.add(b); return b; };
  box(20, 6, .3, wallM, 0, 6.2, wz); box(20, 6, .3, wallM, 0, -5.6, wz); box(8.6, 5.6, .3, wallM, -6.3, .3, wz); box(8.6, 5.6, .3, wallM, 6.9, .3, wz);
  /* window frame and mullions */
  const frameM = new THREE.MeshStandardMaterial({ color: 0x1a120e, roughness: .7 }); box(4.2, .16, .4, frameM, .3, 3.1, wz + .1); box(4.2, .3, .6, woodM, .3, -2.55, wz + .2); box(.16, 5.6, .4, frameM, -1.75, .3, wz + .1); box(.16, 5.6, .4, frameM, 2.35, .3, wz + .1); box(.08, 5.6, .2, frameM, .3, .3, wz + .1); box(4.2, .08, .2, frameM, .3, .4, wz + .1);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ color: 0x1e1612, roughness: .9 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -3.4; room.add(floor);
  box(30, .3, 20, wallM, 0, 7.5, 0).visible = true;
  /* furnace with its glory hole */
  const brickM = new THREE.MeshStandardMaterial({ color: 0x4a2a20, roughness: .95, envMapIntensity: .2 });
  const fur = new THREE.Group(); fur.position.set(-4.4, -1.3, -2.9); room.add(fur);
  const fb = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.6, 2.4), brickM); fur.add(fb); const fd = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.4, 20, 1, false, 0, Math.PI), brickM); fd.rotation.z = Math.PI / 2; fd.rotation.y = Math.PI / 2; fd.position.y = 1.8; fd.rotation.x = 0; fur.add(fd);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(.62, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.3, .35), toneMapped: false })); hole.position.set(.35, .3, 1.21); fur.add(hole);
  const holeG = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff8030, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .55 })); holeG.scale.setScalar(4.5); holeG.position.set(.35, .3, 1.4); fur.add(holeG);
  const furL = new THREE.PointLight(0xff8a40, 22, 14, 1.4); furL.position.set(.5, .3, 2.2); fur.add(furL);
  /* workbench and shelves */
  box(4.6, .18, 1.6, woodM, 3.4, -2.2, -2.6); for (const x of [1.4, 5.4]) box(.16, 1.2, 1.4, woodM, x, -2.85, -2.6);
  const shelfOrn = []; const ornM = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .08, metalness: .1, transmission: .6, thickness: .4, iridescence: .5, envMapIntensity: .8, emissive: c, emissiveIntensity: .08 });
  for (let k = 0; k < 2; k++) { box(3.4, .1, .6, woodM, 5.4, .2 + k * 1.5, -3.8); for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(.24, 20, 14), ornM([0xd0203c, 0x2a5ad8, 0x1fa060, 0xe8c060, 0xc0a0ff, 0x60d0d0][(i + k * 4) % 6])); o.position.set(4.1 + i * .85, .52 + k * 1.5, -3.7); room.add(o); shelfOrn.push(o); } }
  /* the cove outside: hills, the sea, a village of lights, the moon */
  const out = new THREE.Group(); scene.add(out);
  const hillG = new THREE.PlaneGeometry(260, 80, 120, 30); hillG.rotateX(-Math.PI / 2); { const P = hillG.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), d = Math.abs(x) - 18 + z * .25; P.setY(i, Math.max(-1, sm(-6, 30, d) * (8 + fbm(x * .04, z * .05) * 16)) - 1.5); } hillG.computeVertexNormals(); }
  const hills = new THREE.Mesh(hillG, new THREE.MeshStandardMaterial({ color: 0x8890b0, roughness: .95, envMapIntensity: .2 })); hills.position.set(0, -8, -95); out.add(hills);
  const seaM = new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 } }]),
    vertexShader: '#include <fog_pars_vertex>\nvarying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: '#include <fog_pars_fragment>\nuniform float t;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=wp.xz;vec3 c=vec3(.01,.015,.04);float m=exp(-abs(wp.x-60.)*.025)*step(.94,h(floor(q*vec2(2.5,7.)+floor(t*3.))));c+=vec3(.9,.9,1.)*m*.3;gl_FragColor=vec4(c,1.);\n#include <fog_fragment>\n}' });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), seaM); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -9.4, -150); out.add(sea);
  const VL = 70, vill = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowT, color: new THREE.Color(1.8, 1.1, .5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), VL);
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), vr = rng(55); for (let i = 0; i < VL; i++) { const side = vr() < .5 ? -1 : 1, x = side * (14 + vr() * 26), z = -60 - vr() * 60, s = .6 + vr() * 1.2; m.compose(new THREE.Vector3(x, -8 + vr() * 6 + (Math.abs(x) - 14) * .15, z), q, new THREE.Vector3(s, s, s)); vill.setMatrixAt(i, m); } }
  out.add(vill);
  /* the blowpipe and the glass */
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 8, 10), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: .9, roughness: .3, envMapIntensity: .6 })); pipe.position.y = 4;
  const rig = new THREE.Group(); rig.add(pipe); scene.add(rig);
  const paint = document.createElement('canvas'); paint.width = 256; paint.height = 256; const px = paint.getContext('2d'); px.fillStyle = '#fff'; px.fillRect(0, 0, 256, 256);
  const paintT = new THREE.CanvasTexture(paint); paintT.colorSpace = THREE.SRGBColorSpace; paintT.wrapS = THREE.RepeatWrapping;
  const gold = document.createElement('canvas'); gold.width = gold.height = 256; const gx = gold.getContext('2d'); gx.fillStyle = '#000'; gx.fillRect(0, 0, 256, 256); const goldT = new THREE.CanvasTexture(gold); goldT.wrapS = THREE.RepeatWrapping;
  const tmc = document.createElement('canvas'); tmc.width = tmc.height = 256; const tx = tmc.getContext('2d'); tx.fillStyle = '#fff'; tx.fillRect(0, 0, 256, 256); const tmT = new THREE.CanvasTexture(tmc); tmT.wrapS = THREE.RepeatWrapping;
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: paintT, transmissionMap: tmT, roughness: .05, metalness: 0, transmission: 1, thickness: .35, ior: 1.5, iridescence: .45, iridescenceIOR: 1.35, envMapIntensity: 1.0, emissive: 0xffffff, emissiveMap: goldT, emissiveIntensity: 0, side: THREE.DoubleSide, specularIntensity: 1 });
  const hotM = new THREE.MeshStandardMaterial({ color: 0xff7a20, emissive: 0xff6010, emissiveIntensity: 1.5, roughness: .25, transparent: true, opacity: 1, depthWrite: true });
  const glass = new THREE.Mesh(new THREE.BufferGeometry(), glassM), hot = new THREE.Mesh(glass.geometry, hotM); hot.scale.setScalar(1.004); rig.add(glass, hot);
  const glassL = new THREE.PointLight(0xff7020, 0, 5, 1.6); rig.add(glassL);
  const capM = new THREE.MeshStandardMaterial({ color: 0xc8ccd6, metalness: 1, roughness: .32, envMapIntensity: .45 }), cap = new THREE.Group();
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(.16, .19, .2, 16), capM); c.position.y = .1; cap.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(.09, .02, 8, 20), capM); r.position.y = .28; cap.add(r);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, p = new THREE.Mesh(new THREE.BoxGeometry(.03, .14, .02), capM); p.position.set(Math.cos(a) * .19, -.04, Math.sin(a) * .19); p.rotation.y = -a; cap.add(p); } }
  cap.visible = false; rig.add(cap);
  const thread = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, 8, 4), new THREE.MeshBasicMaterial({ color: 0xd8c8a0 })); thread.position.y = 4.3; thread.visible = false; rig.add(thread);
  /* sparks off the hot glass and the furnace */
  const SN = 400, snP = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) snP.set([rnd(-30, 30), rnd(-8, 20), rnd(-120, -20)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .35, color: 0xe8ecff, transparent: true, opacity: .8, depthWrite: false, map: glowT })); snow.frustumCulled = false; out.add(snow);

  Object.assign(S, { room, fur, hole, holeG, furL, out, seaM, vill, rig, pipe, glass, hot, glassM, hotM, glassL, cap, thread, paint, px, paintT, gold, gx, goldT, tx, tmT, snow, snP, SN, shelfOrn });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 50 : a < .9 ? 44 : 36; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__glaS = S;
}

/* the glass as a lathe from its profile; sag leans the bottom sideways */
function bandPath(ctx, v, wdt, ph, amp) { ctx.beginPath(); for (let x = 0; x <= 256; x += 4) { const y = v + Math.sin(x / 256 * TAU * 2 + ph) * amp; x ? ctx.lineTo(x, y - wdt / 2) : ctx.moveTo(x, y - wdt / 2); } for (let x = 256; x >= 0; x -= 4) ctx.lineTo(x, v + Math.sin(x / 256 * TAU * 2 + ph) * amp + wdt / 2); }
function shapeGlass(r, L, sag, neck) {
  const pts = []; for (let i = 0; i < NP; i++) { const u = i / (NP - 1); pts.push(new THREE.Vector2(Math.max(.002, r[i]), -u * L - (i === 0 ? 0 : neck))); }
  pts.unshift(new THREE.Vector2(.075, .02)); pts.push(new THREE.Vector2(.001, pts[pts.length - 1].y - .001));
  const g = new THREE.LatheGeometry(pts, 48); if (sag) { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = Math.pow(Math.max(0, -y / Math.max(.5, L)), 2); P.setX(i, P.getX(i) + sag * k); } } g.computeVertexNormals(); return g;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__glaG = G; S.setCard(false);
  const r0 = rng(E.seed), kind = Math.floor(r0() * 4);
  const R0 = []; for (let i = 0; i < NP; i++) { const u = i / (NP - 1); R0.push(u < .06 ? .1 : .1 + .38 * Math.pow(Math.sin(Math.PI * Math.min(1, (u - .02) / .98)), .8)); }
  W = { r: r0, kind, act: 0, actT0: 0, down: 0, px: null, py: null, dx: 0, dy: 0, moved: 0, rad: R0.slice(), L: .85, sag: 0, neck: 0, T: .55, gather: 0, turnA: null, turnV: 0, inFire: 0, fireK: 0,
    blow: 0, match: 0, matchT: 0, thin: 0, pops: 0, pot: -1, bands: [], flecks: [], step: 0, neckY: 0, neckGood: 0, cool: 0, fast: 0, outro: -1, firstMove: 0, dirty: 1, live: null, botK: 0, perfectNeck: 0 };
  S.px.fillStyle = '#fff'; S.px.fillRect(0, 0, 256, 256); S.paintT.needsUpdate = true; S.tx.fillStyle = '#fff'; S.tx.fillRect(0, 0, 256, 256); S.tmT.needsUpdate = true; S.gx.fillStyle = '#000'; S.gx.fillRect(0, 0, 256, 256); S.goldT.needsUpdate = true;
  S.cap.visible = false; S.thread.visible = false; S.pipe.visible = true; S.rig.position.set(0, 0, 0); S.rig.rotation.set(0, 0, 0);
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };
  const note = (deg, v = .7, oct = 12) => { if (!A.ac || !A.on) return; deg = ((deg % 10) + 10) % 10; kit.glock(A, ROOT + oct + PEN[deg % 5] + Math.floor(deg / 5) * 12, sfx(), v); };
  const tgt = i => target(kind, i / (NP - 1)) * (W.act >= 1 ? 1 : .5);
  /* where things are on screen */
  const gp = () => S.rig.position;
  const screenOf = i => { const y = -i / (NP - 1) * W.L - (i ? W.neck : 0); return S.project(gp().x, gp().y + y, gp().z); };
  const glassCenter = () => S.project(gp().x, gp().y - W.L * .5, gp().z);
  const idxAtY = py => { let best = 0, bd = 1e9; for (let i = 0; i < NP; i++) { const d = Math.abs(screenOf(i)[1] - py); if (d < bd) { bd = d; best = i; } } return best; };
  const potPos = i => { const w = Math.min(S.W, 520), x0 = S.W / 2 - w * .36 + i * w * .24; return [x0, S.H * .86]; };
  const onGlass = (x, y) => { const [cx, cy] = glassCenter(), top = screenOf(0)[1], bot = screenOf(NP - 1)[1], half = Math.abs(S.project(gp().x + 1.2, gp().y - W.L * .5, gp().z)[0] - cx); return y > top - 40 && y < bot + 40 && Math.abs(x - cx) < half + 60; };

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; W.dx = x; W.dy = y; W.moved = 0; W.turnA = null; if (!W.firstMove) { W.firstMove = E.t; C.clear(/hold|finger|press/i); }
    if (W.act === 2) { for (let i = 0; i < 4; i++) { const [qx, qy] = potPos(i); if (Math.hypot(x - qx, y - qy) < 44) { W.pot = i; W.down = 0; if (A.ac && A.on) kit.glock(A, ROOT + 24 + PEN[i], sfx(), .5); return; } } W.stroke = onGlass(x, y) ? { x0: x, y0: y, i: idxAtY(y) } : null; }
    if (W.act === 3 && W.step === 0) { W.neckY0 = y; W.neck0 = W.neck; } };
  G.pmove = (x, y, d) => { if (!G.live() || !d) return; W.moved = Math.max(W.moved, Math.hypot(x - W.dx, y - W.dy)); W.px = x; W.py = y; };
  G.pup = (x, y) => { if (!G.live()) return; const was = W.down; W.down = 0;
    if (W.act === 2 && W.stroke) { const st = W.stroke; W.stroke = null; if (W.pot < 0) { C.say('First tap a colour pot at the bottom.', 2.6); return; }
      if (Math.abs((x ?? W.px) - st.x0) > 50) layBand(st.i, W.pot); else if (W.moved < 14) { if (W.pot === 3) fleck(st.i); else C.say('Swipe across the glass to lay a band.', 2.4); } }
    if (W.act === 3 && W.step === 0 && was && W.neck > .05) releaseNeck(); };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.down = 0; W.step = 0; W.matchT = 0;
    if (n === 1) { W.T = Math.max(W.T, .62); }
    if (E.mode !== 'play') return;
    C.say(['Hold anywhere to put the glass in the fire. Circle your finger to turn the pipe.', 'Hold to blow. The glass swells at the height of your finger. Let go and it settles back. Fill the ghost shape.', 'Tap a colour pot, then swipe across the glass to lay a band.', 'Drag the glass down to stretch its neck to the gold mark, then let go.'][n], 6, 1, 2.2);
    E.hint(['Keep it hot, keep it turning.', 'Blow the glass into the ghost shape.', 'Lay bands of colour. Gold leaf on a tap.', 'Cap it, cool it, hang it.'][n]);
  };

  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spb); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CHORDS[bar % 4], root = ROOT + cr - 12, tri = [root, root + (mi ? 3 : 4), root + 7];
    try {
      if (b4 === 0) { kit.bass(A, root - 12, t, spb * 3.6, .7); kit.organ(A, tri, t, spb * 4, .55); if (W.inFire && A.noise) A.noise(spb * 4, .05, 260, .5); }
      kit.glock(A, [tri[2], tri[1] + 12, tri[0] + 12, tri[1] + 12][b4] + 12, t, .3);
      if (act >= 1 && b4 === 2) kit.glock(A, tri[0] + 31, t + spb * .5, .18);
      if (act >= 2 && b4 === 0 && bar % 2 === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 7.5, W.outro > 0 ? 1 : .45);
      if (act === 3 && W.outro > 0) { if (b4 === 0) kit.kick(A, t, .4); if (b4 === 2) kit.snare(A, t, .14); if (b4 === 0) kit.crash(A, t, .3); }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [60, 64, 67, 72], t, spb * 8, .8); } const r = n - rv0, mel = [16, 19, 24, 19, 21, 24, 28, 24]; if (r % 2 === 0 && r < 48) kit.glock(A, 60 + mel[(r / 2) % 8], t, .5); if (r % 4 === 0 && r < 48) kit.organ(A, [48, 55, 64], t, spb * 4, .5); }

  function layBand(i, pot) {
    const v = (i + .5) / (NP + 1) * 256 + 256 / (NP + 1) * .5, wdt = 10 + W.r() * 10, ph = W.r() * TAU, amp = 4 + W.r() * 10, ctx = S.px; ctx.save(); ctx.globalAlpha = .82; ctx.fillStyle = POTS[pot][1]; ctx.beginPath();
    for (let x = 0; x <= 256; x += 4) { const y = v + Math.sin(x / 256 * TAU * 2 + ph) * amp; x ? ctx.lineTo(x, y - wdt / 2) : ctx.moveTo(x, y - wdt / 2); } for (let x = 256; x >= 0; x -= 4) ctx.lineTo(x, v + Math.sin(x / 256 * TAU * 2 + ph) * amp + wdt / 2); ctx.fill(); ctx.restore(); S.tx.fillStyle = pot === 3 ? '#555' : '#2a2a2a'; bandPath(S.tx, v, wdt, ph, amp); S.tx.fill(); S.tmT.needsUpdate = true; S.paintT.needsUpdate = true;
    if (pot === 3) { const g = S.gx; g.fillStyle = '#b08030'; g.beginPath(); for (let x = 0; x <= 256; x += 4) { const y = v + Math.sin(x / 256 * TAU * 2 + ph) * amp; x ? g.lineTo(x, y - wdt / 2) : g.moveTo(x, y - wdt / 2); } for (let x = 256; x >= 0; x -= 4) g.lineTo(x, v + Math.sin(x / 256 * TAU * 2 + ph) * amp + wdt / 2); g.fill(); S.goldT.needsUpdate = true; }
    W.bands.push([i, pot, Math.round(wdt), Math.round(ph * 100) / 100, Math.round(amp)]); E.hit(220); note(W.bands.length + pot, .7); const [qx, qy] = screenOf(i); E.pop(POTS[pot][0] + ' band', (qx - E.W / 2) / E.k, (qy - E.H / 2) / E.k - 30, POTS[pot][1]);
    S.burst(gp().x, gp().y - i / (NP - 1) * W.L, gp().z + .5, POTS[pot][2], 30, 1.5, { life: .7, size: .06, white: 1 }); prog3(); if (W.bands.length === 1) C.say('Beautiful. Add more bands, any colours you like.', 3);
  }
  function fleck(i) { const v = (i + .5) / (NP + 1) * 256 + 4, g = S.gx, ctx = S.px; for (let k = 0; k < 7; k++) { const x = W.r() * 256, y = v + (W.r() - .5) * 26, s = 2 + W.r() * 5; g.fillStyle = '#ffd890'; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); ctx.fillStyle = '#e8c060'; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); S.tx.fillStyle = '#444'; S.tx.beginPath(); S.tx.arc(x, y, s, 0, TAU); S.tx.fill(); }
    S.goldT.needsUpdate = S.paintT.needsUpdate = S.tmT.needsUpdate = true; W.flecks.push(i); E.hit(120); note(W.flecks.length + 5, .5, 24); prog3(); }
  function prog3() { E.set(cl(W.bands.length * .22 + W.flecks.length * .08)); }
  function releaseNeck() { const markL = .5, err = Math.abs(W.neck - markL);
    if (err < .07) { W.step = 1; W.neckGood = err < .035 ? 2 : 1; W.perfectNeck = W.neckGood === 2; E.hit(W.neckGood === 2 ? 600 : 350); popAt(gp().x, gp().y + .6, gp().z, W.neckGood === 2 ? 'Perfect neck!' : 'Good neck', '#ffe0a0', W.neckGood === 2); S.cap.visible = true; if (A.ac && A.on) { kit.bell(A, ROOT + 12, sfx(), .8); kit.stick(A, sfx(), .6); } E.set(.3); C.say('Now turn it slowly while it cools. Small, gentle circles.', 4, 1); }
    else { E.miss(); popAt(gp().x, gp().y + .6, gp().z, W.neck < markL ? 'Too short' : 'Too long', '#b9c8ff'); W.neck = lerp(W.neck, .15, .7); C.say(W.neck < markL ? 'A little further. Stop right on the gold mark.' : 'Too far. Stop right on the gold mark.', 2.6); } }

  function bot() {
    if (!window.__glaBot) return; if (!W.firstMove) W.firstMove = E.t; const t = E.t;
    if (W.act === 0) { W.down = W.T < .8 ? 1 : 0; W.botTurn = 4.5; }
    if (W.act === 1) { let best = -1, bd = .03; for (let i = 3; i < NP - 1; i++) { const d = tgt(i) - W.rad[i], over = Math.max(W.rad[i - 2] - tgt(i - 2), W.rad[Math.min(NP - 1, i + 2)] - tgt(Math.min(NP - 1, i + 2))); if (d > bd && over < .02) { bd = d; best = i; } } if (best >= 0) { W.down = 1; W.py = screenOf(best)[1]; W.botBlow = 1; } else { W.down = 0; W.botBlow = 0; } }
    if (W.act === 2 && t - (W.botT || 0) > 1.4) { W.botT = t; const k = W.bands.length + W.flecks.length; if (k < 9) { const i = 6 + Math.floor(W.r() * (NP - 10)); if (k % 3 === 2) { W.pot = 3; fleck(i); } else { W.pot = k % 3; layBand(i, W.pot); } } }
    if (W.act === 3) { if (W.step === 0) { W.down = 1; W.botNeck = 1; if (W.neck >= .5) { W.down = 0; W.botNeck = 0; releaseNeck(); } } else if (W.step === 1) { W.down = 1; W.botTurn = 2.2; } }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; W.botTurn = 0; bot();
    /* turning: angle of your finger around the glass */
    if (W.down && W.px != null && !window.__glaBot) { const [cx, cy] = glassCenter(), a = Math.atan2(W.py - cy, W.px - cx); if (W.turnA != null) { let d = a - W.turnA; d = (d + Math.PI * 3) % TAU - Math.PI; W.turnV = lerp(W.turnV, Math.abs(d) / Math.max(dt0, 1e-3), Math.min(1, dt0 * 6)); } W.turnA = a; } else W.turnV = W.botTurn ? lerp(W.turnV, W.botTurn, dt * 4) : lerp(W.turnV, 0, dt * 3);
    S.rig.rotation.y += W.turnV * dt0 * .5 + dt0 * .15;
    /* act I: the gather */
    if (act === 0) { W.inFire = W.down ? 1 : 0; W.fireK = lerp(W.fireK, W.inFire, dt * 3); W.T = cl(W.T + (W.inFire ? .16 : -.07) * dt, .2, 1);
      const turning = W.turnV > 1.4, hotOK = W.T > .6 && W.T < .9;
      if (W.inFire && hotOK) { W.gather = Math.min(1, W.gather + dt * (turning ? .055 : .015)); E.score += Math.round(dt * (turning ? 40 : 8)); if (turning) { W.gT = (W.gT || 0) + dt; if (W.gT > 1.5) { W.gT = 0; E.hit(60); note(Math.floor(W.gather * 9), .35, 24); } } }
      if (W.T > .9) { W.sag = Math.min(.6, W.sag + dt * (turning ? .02 : .25)); if (!W.runWarn || t - W.runWarn > 4) { W.runWarn = t; C.say('Too hot, it is running! Pull it out of the fire.', 2.6); } }
      else if (!turning && W.T > .55) W.sag = Math.min(.6, W.sag + dt * .06); else W.sag = Math.max(0, W.sag - dt * (turning ? .25 : .05));
      if (W.inFire && !turning && W.T > .6 && t - (W.turnNag || 0) > 6) { W.turnNag = t; C.say('Circle your finger to turn the pipe, or the glass droops.', 3); }
      for (let i = 0; i < NP; i++) W.rad[i] = R0[i] * (.62 + .5 * W.gather); W.L = .7 + .35 * W.gather; W.dirty = 1; E.set(W.gather);
      if (W.gather >= 1 && !W.gDone) { W.gDone = 1; E.hit(400); popAt(0, -.4, 0, 'A perfect gather!', '#ffc070', true); } }
    else { W.inFire = 0; W.fireK = lerp(W.fireK, 0, dt * 3); }
    /* act II: blow and shape */
    if (act === 1) { W.T = Math.max(.25, W.T - dt * .006); W.sag = Math.max(0, W.sag - dt * .3);
      if (W.down && W.py != null) { const fi = idxAtY(W.py); W.blowing = 1; for (let i = 3; i < NP - 1; i++) { const g = Math.exp(-Math.pow((i - fi) / 2.4, 2)), lim = 1.18; W.rad[i] += dt * .36 * g * Math.max(0, 1 - W.rad[i] / lim); }
        W.blow += dt; if (A.ac && A.on && Math.random() < dt * 6) A.noise(.25, .015, 900, .4); } else { W.blowing = 0; for (let i = 3; i < NP; i++) W.rad[i] = Math.max(.12, W.rad[i] - dt * .07 * Math.max(0, W.rad[i] - tgt(i) * .7)); }
      for (let i = 4; i < NP - 2; i++) W.rad[i] = lerp(W.rad[i], (W.rad[i - 1] + W.rad[i + 1]) / 2, dt * .6); for (let i = 0; i < 3; i++) W.rad[i] = .1; W.rad[NP - 1] = Math.min(W.rad[NP - 1], .12);
      let mean = 0, tm = 0; for (let i = 0; i < NP; i++) { mean += W.rad[i]; tm += tgt(i); } W.L = lerp(.95, 2.05, cl((mean / tm - .45) / .55)); W.dirty = 1;
      let err = 0; W.hitI = W.hitI || []; for (let i = 3; i < NP; i++) { const e = Math.abs(W.rad[i] - tgt(i)); err += e; if (e < .04 && !W.hitI[i]) { W.hitI[i] = 1; E.hit(30); } } W.match = cl(1 - err / (NP - 3) / .32);
      const mx = Math.max(...W.rad); if (mx > 1.1) { W.thin = Math.min(1, W.thin + dt); if (!W.thinWarn || t - W.thinWarn > 3) { W.thinWarn = t; C.say('Careful, it is getting thin there!', 2.2); } if (mx > 1.16) { W.pops++; E.miss(); for (let i = 0; i < NP; i++) W.rad[i] *= .85; W.sag = .3; popAt(0, -1, 0, 'It sagged!', '#b9c8ff'); if (A.ac && A.on) kit.thunk(A, sfx()); } } else W.thin = Math.max(0, W.thin - dt);
      E.set(cl((W.match - .35) / .43)); if (W.match > .78) { W.matchT += dt; if (W.matchT > .8 && !W.mDone) { W.mDone = 1; E.hit(500); popAt(0, -1, 0, W.match > .9 ? 'A true ' + SHAPES[kind] + '!' : SHAPES[kind] + ' shaped', '#bff8ff', true); E.set(1); } } }
    /* act III cools on its own */
    if (act === 2) W.T = Math.max(.1, W.T - dt * .02);
    /* act IV: the neck, the cooling turns */
    if (act === 3) {
      if (W.step === 0 && W.down) { if (W.botNeck) W.neck = Math.min(.5, W.neck + dt * .3); else if (W.py != null && W.neckY0 != null) { const want = cl(W.neck0 + (W.py - W.neckY0) / pxPerU(), 0, 1); W.neck = lerp(W.neck, want, Math.min(1, dt * 12)); } W.dirty = 1; }
      if (W.step === 1) { W.T = Math.max(0, W.T - dt * .004); const v = W.turnV; if (v > .8 && v < 4.2) { const c0 = Math.floor(W.cool * 10); W.cool = Math.min(1, W.cool + dt / 12); E.score += Math.round(dt * 30); if (Math.floor(W.cool * 10) > c0) { E.hit(80); note(c0 + 2, .4, 24); } } else if (v >= 4.2) { W.fast += dt; if (!W.fastWarn || t - W.fastWarn > 3) { W.fastWarn = t; C.say('Slower! Gentle turns, or it cracks.', 2.2); } }
        W.T = Math.min(W.T, .3 * (1 - W.cool)); E.set(.3 + .55 * W.cool);
        if (W.cool >= 1) { W.step = 2; W.outro = t; C.clear(); E.hit(800); E.flash = .5; S.thread.visible = true; if (A.ac && A.on) { kit.great(A, sfx(), ROOT - 12, .8); kit.choir(A, [60, 64, 67, 72], sfx(), 6, 1); kit.riser(A, sfx(), 2, .7); } E.banner('Hung in the Window', 'one of one, turning on its thread', 3.4); } }
      if (W.outro > 0) { const u = t - W.outro; E.set(.85 + .15 * cl(u / 6)); if (u > 2 && Math.random() < dt * 2.2) S.firework(rnd(-40, 40), rnd(10, 30), -rnd(70, 110), [0xff8fb4, 0xffd27a, 0xbfe8ff, 0x9fffe8][Math.random() * 4 | 0], -5); }
    }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the screen and keep it there.' : 'Press and hold, then circle.', 3);
  };
  const pxPerU = () => Math.abs(S.project(0, 1, 0)[1] - S.project(0, 0, 0)[1]) || 100;

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k], [gcx, gcy] = glassCenter();
    if (W.act === 0) { const [x, y] = toW(S.W - 44, S.H * .42), hh = S.H * .3 / k; g.fillStyle = 'rgba(8,6,16,.65)'; g.fillRect(x - 9, y - hh / 2, 18, hh); g.fillStyle = 'rgba(255,190,90,.25)'; g.fillRect(x - 9, y + hh / 2 - .9 * hh, 18, .3 * hh);
      const c = W.T > .9 ? '#ff5030' : W.T > .6 ? '#ffc060' : '#8090c0'; g.fillStyle = c; g.beginPath(); g.arc(x, y + hh / 2 - W.T * hh, 11, 0, TAU); g.fill(); g.font = '600 12px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,220,170,.85)'; g.fillText('HEAT', x, y + hh / 2 + 18);
      const [cx, cy] = toW(gcx, gcy), R = 150; g.strokeStyle = hexA('#ffd9a0', W.turnV > 1.4 ? .55 : .25 + .2 * Math.sin(t * 4)); g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); const a = S.rig.rotation.y * 2; g.fillStyle = '#ffd9a0'; g.beginPath(); g.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 7, 0, TAU); g.fill();
      if (!W.firstMove && t - W.actT0 > 2) { const u = t * 2; drawFinger(g, E, gcx + Math.cos(u) * 110, gcy + Math.sin(u) * 110, 1, t, 'HOLD + CIRCLE'); } }
    if (W.act === 1) { g.save(); g.setLineDash([8, 8]); g.strokeStyle = hexA('#bff8ff', .55); g.lineWidth = 2.5; for (const sd of [-1, 1]) { g.beginPath(); for (let i = 0; i < NP; i++) { const y = -i / (NP - 1) * W.L, [px, py] = S.project(gp().x + sd * tgt(i), gp().y + y, gp().z), [x, yy] = toW(px, py); i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } g.restore();
      g.font = '600 15px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = hexA('#bff8ff', .9); g.fillText(SHAPES[kind].toUpperCase() + ' · ' + Math.round(W.match * 100) + '%', 0, wy0(.82));
      if (!W.firstMove || (!W.down && t - W.actT0 < 12)) { let best = 3, bd = -1; for (let i = 3; i < NP; i++) { const d = tgt(i) - W.rad[i]; if (d > bd) { bd = d; best = i; } } const [px, py] = screenOf(best); drawFinger(g, E, px + 120, py, 1, t, 'HOLD HERE'); } }
    if (W.act === 2) { for (let i = 0; i < 4; i++) { const [qx, qy] = potPos(i), [x, y] = toW(qx, qy); g.fillStyle = POTS[i][1]; g.globalAlpha = W.pot === i ? 1 : .7; g.beginPath(); g.arc(x, y, W.pot === i ? 40 : 32, 0, TAU); g.fill(); g.globalAlpha = 1; if (W.pot === i) { g.strokeStyle = '#fff3c8'; g.lineWidth = 4; g.stroke(); } g.font = '600 13px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,240,220,.85)'; g.fillText(POTS[i][0].toUpperCase(), x, y + 58); }
      if (W.pot < 0 && t - W.actT0 > 2) { const [qx, qy] = potPos(0); drawFinger(g, E, qx, qy - 10, 1, t, 'TAP'); } else if (W.pot >= 0 && !W.bands.length) { const u = (t * .7) % 1, [px, py] = screenOf(Math.round(NP * .5)); drawFinger(g, E, px - 160 + u * 320, py, 1, t, 'SWIPE'); } }
    if (W.act === 3 && W.step === 0) { const y0 = S.project(gp().x, gp().y - W.neck, gp().z)[1], my = S.project(gp().x, gp().y - .5, gp().z)[1], [x, y] = toW(gcx, my); g.strokeStyle = hexA('#ffd27a', .7 + .3 * Math.sin(t * 6)); g.lineWidth = 3; g.beginPath(); g.moveTo(x - 70, y); g.lineTo(x + 70, y); g.stroke(); g.font = '600 13px Cinzel,serif'; g.textAlign = 'left'; g.fillStyle = '#ffd27a'; g.fillText('MARK', x + 78, y + 5);
      if (!W.down) drawFinger(g, E, gcx + 40, y0 + 30 + ((t * .8) % 1) * 60, 1, t, 'DRAG DOWN'); }
    if (W.act === 3 && W.step === 1) { const [cx, cy] = toW(gcx, gcy), R = 150; g.strokeStyle = 'rgba(191,248,255,.25)'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.strokeStyle = W.turnV >= 4.2 ? '#ff7050' : '#bff8ff'; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * W.cool); g.stroke(); g.font = '600 13px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = '#bff8ff'; g.fillText('COOLING', cx, cy + R + 26);
      if (W.turnV < .8 && t - W.actT0 > 1) { const u = t * 1.2; drawFinger(g, E, gcx + Math.cos(u) * 110, gcy + Math.sin(u) * 110, 1, t, 'SLOW CIRCLES'); } }
    C.draw(g, .2);
  };

  G.rec = () => { const r = { v: 3, kind, rad: W.rad.map(x => Math.round(x * 100)), L: Math.round(W.L * 100), bands: W.bands.slice(0, 12), flecks: W.flecks.slice(0, 16), m: Math.round(W.match * 100), neck: W.neckGood, pops: W.pops, seed: E.seed };
    if (W.match < .3) { r.rad = []; for (let i = 0; i < NP; i++) r.rad.push(Math.round(target(kind, i / (NP - 1)) * 100)); r.L = 200; }
    if (!r.bands.length) r.bands = [[10, 0, 14, 1, 8], [17, 3, 10, 2, 6], [22, 1, 14, 4, 10]]; W.live = r; return r; };

  /* the living card: your ornament turning on its thread in the window over the cove */
  let cardRec = null;
  function applyRec(rec) { cardRec = rec; const rad = (rec.rad || []).map(x => x / 100); while (rad.length < NP) rad.push(.4);
    S.glass.geometry.dispose(); S.glass.geometry = shapeGlass(rad, (rec.L || 200) / 100, 0, .02); S.hot.visible = false;
    S.px.fillStyle = '#fff'; S.px.fillRect(0, 0, 256, 256); S.gx.fillStyle = '#000'; S.gx.fillRect(0, 0, 256, 256); S.tx.fillStyle = '#fff'; S.tx.fillRect(0, 0, 256, 256); const save = W.r; W.r = rng(((rec.seed || 7) ^ 0x51a5) >>> 0);
    for (const b of rec.bands || []) { const [i, pot, wdt, ph, amp] = b, v = (i + .5) / (NP + 1) * 256 + 256 / (NP + 1) * .5; for (const [ctx, col] of [[S.px, POTS[pot][1]], [S.tx, pot === 3 ? '#555' : '#2a2a2a'], pot === 3 ? [S.gx, '#b08030'] : null].filter(Boolean)) { ctx.save(); ctx.globalAlpha = ctx === S.px ? .82 : 1; ctx.fillStyle = col; ctx.beginPath(); for (let x = 0; x <= 256; x += 4) { const y = v + Math.sin(x / 256 * TAU * 2 + ph) * amp; x ? ctx.lineTo(x, y - wdt / 2) : ctx.moveTo(x, y - wdt / 2); } for (let x = 256; x >= 0; x -= 4) ctx.lineTo(x, v + Math.sin(x / 256 * TAU * 2 + ph) * amp + wdt / 2); ctx.fill(); ctx.restore(); } }
    for (const i of rec.flecks || []) { const v = (i + .5) / (NP + 1) * 256 + 4; for (let k = 0; k < 7; k++) { const x = W.r() * 256, y = v + (W.r() - .5) * 26, s = 2 + W.r() * 5; S.gx.fillStyle = '#ffd890'; S.gx.beginPath(); S.gx.arc(x, y, s, 0, TAU); S.gx.fill(); S.px.fillStyle = '#e8c060'; S.px.beginPath(); S.px.arc(x, y, s, 0, TAU); S.px.fill(); S.tx.fillStyle = '#444'; S.tx.beginPath(); S.tx.arc(x, y, s, 0, TAU); S.tx.fill(); } }
    W.r = save; S.paintT.needsUpdate = S.goldT.needsUpdate = S.tmT.needsUpdate = true; }
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) applyRec(rec);
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    S.pipe.visible = false; S.cap.visible = true; S.thread.visible = true; S.cap.position.y = 0; S.thread.position.y = 4.3; const L = (rec.L || 200) / 100;
    S.rig.position.set(.3, .9 + L * .45, -2.6); S.rig.rotation.y = t * .45; S.rig.rotation.z = Math.sin(t * .8) * .04; S.glassM.transmission = 1; S.glassM.emissiveIntensity = .9; S.glassL.intensity = 0; S.furL.intensity = 9;
    S.seaM.uniforms.t.value = S.U.time.value; animOut(dt);
    const cam = S.cam; cam.fov = 34; cam.aspect = .75; cam.position.set(.3 + Math.sin(t * .2) * .3, .95, 3.6); cam.lookAt(.3, .78 - L * .1, -2.6); cam.updateProjectionMatrix();
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);
  function animOut(dt) { const P = S.snP; for (let i = 0; i < S.SN; i++) { P[i * 3 + 1] -= dt * 1.2; if (P[i * 3 + 1] < -9) P[i * 3 + 1] = 20; } S.snow.geometry.attributes.position.needsUpdate = true; }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; W.dirty = 1; S.pipe.visible = W.step < 2; S.hot.visible = true; S.rig.rotation.z = 0; S.furL.intensity = 22; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value;
    if (W.dirty) { W.dirty = 0; S.glass.geometry.dispose(); S.glass.geometry = shapeGlass(W.rad, W.L, W.sag, W.neck); S.hot.geometry = S.glass.geometry; }
    /* the glass: white hot to clear */
    const T = W.T, hotA = sm(.22, .55, T); S.hotM.opacity = hotA; S.hot.visible = hotA > .01; S.hotM.emissive.setRGB(1, .35 + .45 * sm(.7, 1, T), .08 + .4 * sm(.85, 1, T)); S.hotM.emissiveIntensity = .6 + 1.6 * T + W.fireK * .5; S.glassL.intensity = 6 * hotA; S.glassL.position.y = -W.L * .5;
    S.glassM.emissiveIntensity = .6; S.cap.position.y = W.neck + .02;
    /* the rig moves into the fire while you hold in act I */
    const fk = ease(W.fireK); S.rig.position.set(lerp(0, -2.6, fk), lerp(0, -.6, fk), lerp(0, -1.2, fk));
    if (W.outro > 0) { const u = ease(cl((t - W.outro) / 3.5)); S.pipe.position.y = 4 + u * 8; S.rig.position.set(lerp(0, .3, u), lerp(0, .6, u), lerp(0, -2.6, u)); }
    S.hole.material.color.setRGB(3.2 + Math.sin(t * 9) * .2, 1.3, .35); S.furL.intensity = 18 + Math.sin(t * 11) * 2 + Math.sin(t * 7.3) * 2 + W.fireK * 10; S.holeG.material.opacity = .45 + .1 * Math.sin(t * 8);
    S.seaM.uniforms.t.value = t; animOut(dt);
    /* camera: close on the glass; follow it to the fire; then to the window */
    const cam = S.cam, port = S.W / S.H < .8, intro = E.mode !== 'play' ? 1 : 0, fin = W.outro > 0 ? ease(cl((t - W.outro) / 3.5)) : 0;
    const gx = S.rig.position.x, mr = Math.max(...W.rad), cz = (port ? 3.2 : 2.6) + W.L * 1.3 + mr * 1.1 + intro * 2;
    const gy = S.rig.position.y - W.L * .5 - W.neck; cam.position.set(lerp(gx * .6, .3, fin), lerp(gy + .1, .5, fin), lerp(cz + S.rig.position.z, 1.9, fin)); cam.lookAt(lerp(gx * .85, .3, fin), lerp(gy - .05, .25 + .3, fin), lerp(S.rig.position.z, -2.6, fin));
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const GLASSN = ['Moonglass', 'Cove Glass', 'Furnace Light', 'Winter Glass', 'Starblown'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x6a55) >>> 0), pick = a => a[Math.floor(r() * a.length)], shape = SHAPES[rec.kind || 0], b = rec.bands || [], cnt = [0, 0, 0, 0]; b.forEach(x => cnt[x[1]]++);
  const main = POTS[cnt.indexOf(Math.max(...cnt))][0], gilt = cnt[3] > 0 || (rec.flecks || []).length > 0;
  const T = [() => 'The ' + main + ' ' + shape + ' of Glassblower\'s Cove', () => 'A ' + pick(GLASSN) + ' ' + shape + (gilt ? ', Gold-Leafed' : ''), () => main + ' ' + shape + ', ' + b.length + (b.length === 1 ? ' Band' : ' Bands')];
  if ((rec.m || 0) >= 92) T.push(() => 'A True ' + shape + ' in ' + main);
  if (rec.neck === 2) T.push(() => 'The ' + pick(GLASSN) + ' Ornament, Perfectly Capped');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[5] = { ok: webgl(), make, nameOf };

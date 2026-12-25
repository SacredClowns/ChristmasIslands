/* ================= XI · CHIMNEY ROW · deliver =================
   One snowy street of crooked houses, one night, and a flying skiff full of parcels.
   Hold and slide to fly the skiff up and down; let go to drop a parcel. Land it in a glowing chimney
   and that house wakes up, window by window.
   I   First Deliveries  the dotted line shows where each parcel will fall
   II  Crosswind         the wind carries the parcels; the line bends with it, so lead the drop
   III Chimney Smoke     a puffing chimney spits the parcel back; wait for the gap
   IV  The Long Street   faster, gold chimneys count double, and no more dotted line
   Finale: the skiff climbs, the camera pulls back and the whole row is awake, every chimney sending up coloured smoke.
   The piece is the street at midnight, lit wherever you delivered. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, ringTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 10, ROOT = 67, NEED = [10, 10, 10, 14], POOL = 16, GRAV = 11, YMIN = 7.5, YMAX = 14;
const GC = [0xe0364a, 0x2fbf7f, 0x3f8fff, 0xf3dc9a], CH = [[0, 0], [5, 0], [7, 0], [0, 0]];
let S = null, W = null, CUR = null;

/* house i of a street with this seed: width, height, roof, chimney place */
function houseAt(seed, i) { const r = rng((seed * 7919 + i * 104729) >>> 0); const w = 2.5 + r() * 1.3, h = 2.8 + r() * 2.6, rh = .9 + r() * .9, cx = (r() - .5) * w * .5, wall = Math.floor(r() * 5), win = Math.floor(r() * 4), lean = (r() - .5) * .04; return { w, h, rh, cx, wall, win, lean, ch: .9 + r() * .7, target: r() < .5, rr: r() }; }
const WALLS = [0x2a3050, 0x3a2a3c, 0x24364a, 0x3c3028, 0x2c2a44];

function build() {
  S = makeStage({ isle: 11, fog: 0x0a0c22, fogD: .016, exposure: 1.3, bloom: .75, bloomR: .5, bloomT: .9, hemi: .3, hemiSky: 0x5a64a8, hemiGround: 0x101020, moonI: .55, moonGlow: .35, moon: [80, 90, -260], skyHor: 0x2a2450, skyMid: 0x0e1236, skyTop: 0x02030c, stars: 2600 });
  const { scene, glowT } = S;
  /* the street: snow on the cobbles, lamps along the front */
  const snowM = new THREE.MeshStandardMaterial({ color: 0xdfe6f8, roughness: .9, envMapIntensity: .25 });
  const street = new THREE.Mesh(new THREE.PlaneGeometry(4000, 60), snowM); street.rotation.x = -Math.PI / 2; street.position.set(0, 0, 10); scene.add(street);
  /* window texture: a few panes, dark glass by day, warm light by night */
  const winT = []; for (let v = 0; v < 4; v++) { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
    const L = [[[40, 60, 70, 80], [146, 60, 70, 80], [40, 170, 70, 70], [146, 170, 70, 70]], [[30, 50, 196, 70], [60, 160, 50, 80], [146, 160, 50, 80]], [[100, 40, 56, 70], [30, 150, 80, 70], [146, 150, 80, 70]], [[40, 40, 70, 90], [146, 40, 70, 90], [93, 160, 70, 90]]][v];
    for (const [x, y, w, h] of L) { const gr = g.createRadialGradient(x + w / 2, y + h / 2, 4, x + w / 2, y + h / 2, w); gr.addColorStop(0, '#fff0c0'); gr.addColorStop(1, '#ff9a40'); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = '#000'; g.fillRect(x + w / 2 - 3, y, 6, h); g.fillRect(x, y + h / 2 - 3, w, 6); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; winT.push(t); }
  /* a pool of houses, re-dressed as the street scrolls */
  const box = new THREE.BoxGeometry(1, 1, 1), prism = new THREE.CylinderGeometry(1, 1, 1, 3); prism.rotateZ(Math.PI / 2); prism.rotateX(Math.PI / 6);
  const roofM = new THREE.MeshStandardMaterial({ color: 0xe8eefc, roughness: .85, envMapIntensity: .25 }), chM = new THREE.MeshStandardMaterial({ color: 0x5a3028, roughness: .9 }), goldM = new THREE.MeshStandardMaterial({ color: 0xc8a050, emissive: 0xffc860, emissiveIntensity: .8, metalness: .6, roughness: .35 });
  const houses = []; for (let i = 0; i < POOL; i++) { const g = new THREE.Group(), wm = new THREE.MeshStandardMaterial({ color: 0x2a3050, roughness: .9 });
    const body = new THREE.Mesh(box, wm); g.add(body); const roof = new THREE.Mesh(prism, roofM); g.add(roof);
    const fm = new THREE.MeshStandardMaterial({ color: 0x0a0c14, emissive: 0xffffff, emissiveMap: winT[0], emissiveIntensity: 0, map: winT[0], roughness: .4 }); fm.color.setHex(0x182030); const front = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fm); g.add(front);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.55, .95), new THREE.MeshStandardMaterial({ color: 0x3a1a14, roughness: .8 })); g.add(door);
    const ch = new THREE.Mesh(box, chM); g.add(ch); const cap = new THREE.Mesh(box, roofM); g.add(cap);
    const mk = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: ringTex('rgba(255,225,160,1)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); g.add(mk);
    const mg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffd080, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8, fog: false })); mg.scale.setScalar(2); g.add(mg);
    const wg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false })); g.add(wg);
    scene.add(g); houses.push({ g, body, roof, front, fm, door, ch, cap, mk, mg, wg, wm, idx: -1, lit: 0, litT: 0 }); }
  /* the row behind, a church spire, and hills */
  const backM = new THREE.MeshStandardMaterial({ color: 0x141838, roughness: 1 }), bwin = new THREE.MeshBasicMaterial({ color: 0xffb060, fog: true });
  const backG = new THREE.Group(); { const r = rng(3); let x = 0; for (let i = 0; i < 40; i++) { if (x > 116) break; const w = 2 + r() * 3, h = 4 + r() * 5, b = new THREE.Mesh(box, backM); b.scale.set(w, h, 3); b.position.set(x + w / 2, h / 2, -9 - r() * 3); backG.add(b); const rf = new THREE.Mesh(prism, roofM); rf.scale.set(w * 1.05, 1.2, 1.9); rf.position.set(x + w / 2, h + .5, b.position.z); backG.add(rf); if (r() < .6) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(.5, .6), bwin); wn.position.set(x + w * r(), h * (.3 + r() * .5), b.position.z + 1.51); backG.add(wn); } x += w + r() * .6; if (i === 14) { const sp = new THREE.Mesh(new THREE.ConeGeometry(1.4, 9, 6), backM); sp.position.set(x, h + 8, -12); backG.add(sp); const tw = new THREE.Mesh(box, backM); tw.scale.set(3, h + 4, 3); tw.position.set(x, (h + 4) / 2, -12); backG.add(tw); } } } const BL = 120, backs = [backG, backG.clone()]; backs.forEach(b => scene.add(b));
  const hillG = new THREE.PlaneGeometry(800, 120, 160, 12); hillG.rotateX(-Math.PI / 2); { const P = hillG.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, Math.max(0, -z - 10) * .3 * (.6 + fbm(x * .02, 1) * 1.2)); } hillG.computeVertexNormals(); } const hill = new THREE.Mesh(hillG, snowM); hill.position.set(150, -.1, -40); scene.add(hill);
  /* lamps along the street */
  const lamps = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(), pm = new THREE.MeshStandardMaterial({ color: 0x14141c, roughness: .6 }); const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 3.2, 6), pm); p.position.y = 1.6; g.add(p); const l = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a0 })); l.position.y = 3.3; g.add(l); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .7 })); s.scale.setScalar(2.2); s.position.y = 3.3; g.add(s); g.position.set(i * 8, 0, 3.4); scene.add(g); lamps.push(g); }
  /* the skiff */
  const sk = new THREE.Group(), woodM = new THREE.MeshStandardMaterial({ color: 0x6a3a22, roughness: .7 }); const hull = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 2.2, 12, 1, true, 0, Math.PI), woodM); hull.rotation.z = Math.PI / 2; hull.material.side = THREE.DoubleSide; sk.add(hull);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.55, .05, 6, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: .7, roughness: .3 })); rim.rotation.set(Math.PI / 2, Math.PI / 2, 0); rim.scale.set(1, 2, 1); sk.add(rim);
  const sack = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 10), new THREE.MeshStandardMaterial({ color: 0x8a1a2a, roughness: .8 })); sack.scale.set(1, .9, .9); sack.position.set(-.5, .25, 0); sk.add(sack);
  const pil = new THREE.Group(); { const cm = new THREE.MeshStandardMaterial({ color: 0x1c2a4a, roughness: .7 }); const b = new THREE.Mesh(new THREE.CylinderGeometry(.16, .24, .6, 10), cm); b.position.y = .3; pil.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 10), new THREE.MeshStandardMaterial({ color: 0xe8c4a8 })); hd.position.y = .72; pil.add(hd); const hat = new THREE.Mesh(new THREE.ConeGeometry(.17, .4, 10), new THREE.MeshStandardMaterial({ color: 0xb01c2c })); hat.position.y = .98; hat.rotation.z = -.4; pil.add(hat); } pil.position.set(.45, 0, 0); sk.add(pil);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.4, 5), woodM); mast.position.set(.95, .6, 0); sk.add(mast); const lan = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffd080, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9, fog: false })); lan.scale.setScalar(1.6); lan.position.set(1.05, 1.3, 0); sk.add(lan);
  const lanC = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0c0 })); lanC.position.copy(lan.position); sk.add(lanC);
  scene.add(sk);
  /* parcels, the dotted line, smoke */
  const parcels = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(.42, .42, .42), new THREE.MeshStandardMaterial({ color: 0xe0364a, roughness: .5, emissive: 0x200808 })); g.add(m); const rb = new THREE.MeshStandardMaterial({ color: 0xfff0c8, roughness: .4, emissive: 0x403020 }); for (const s of [[.44, .08, .43], [.08, .44, .43]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(...s), rb); g.add(b); }
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffd080, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .4, fog: false })); gl.scale.setScalar(1.3); g.add(gl); g.visible = false; scene.add(g); parcels.push({ g, m }); }
  const DN = 40, dP = new Float32Array(DN * 3), dG = new THREE.BufferGeometry(); dG.setAttribute('position', new THREE.BufferAttribute(dP, 3)); const dots = new THREE.Points(dG, new THREE.PointsMaterial({ size: .22, map: glowT, color: 0xfff0c8, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); dots.frustumCulled = false; scene.add(dots);
  const SMN = 220, smP = new Float32Array(SMN * 3), smC = new Float32Array(SMN * 3), smG = new THREE.BufferGeometry(); smG.setAttribute('position', new THREE.BufferAttribute(smP, 3)); smG.setAttribute('color', new THREE.BufferAttribute(smC, 3));
  const smoke = new THREE.Points(smG, new THREE.PointsMaterial({ size: 1.4, map: glowT, vertexColors: true, transparent: true, opacity: .55, depthWrite: false, fog: false })); smoke.frustumCulled = false; scene.add(smoke);
  /* falling snow that shows the wind */
  const SN = 900, snP = new Float32Array(SN * 3), snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .09, color: 0xffffff, transparent: true, opacity: .8, depthWrite: false, fog: false })); snow.frustumCulled = false; scene.add(snow);
  const snS = []; { const r = rng(9); for (let i = 0; i < SN; i++) snS.push([r() * 40 - 20, r() * 18, r() * 14 - 6, .6 + r() * .8, r() * 6]); }
  Object.assign(S, { backs, BL, hill, houses, winT, goldM, chM, lamps, sk, pil, parcels, dots, dP, DN, smoke, smP, smC, SMN, snow, snP, snS, SN });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 60 : a < .9 ? 52 : 42; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__chiS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__chiG = G; S.setCard(false); window.__chiW = () => W;
  W = { act: 0, actT0: 0, down: 0, px: null, py: null, x: 0, y: 10, ty: 10, v: 4, wind: 0, windT: 2, pts: 0, del: 0, gold: 0, miss: 0, puffed: 0, street: [], hx: 6, hi: 0, parcels: [], smokeI: 0, smP: [], outro: -1, firstMove: 0, drops: 0, live: null, bot: { t: 0 }, seed: E.seed >>> 0, crowd: 0 };
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, toE = (px, py) => [(px - E.W / 2) / E.k, (py - E.H / 2) / E.k];
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const worldY = (px, py) => { ndc.set(px / S.W * 2 - 1, -(py / S.H * 2 - 1)); ray.setFromCamera(ndc, S.cam); const o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.z) < 1e-3) return null; const t = -o.z / d.z; return o.y + d.y * t; };
  const popAt = (x, y, s, col = '#ffe7b0', big = false) => { const [px, py] = S.project(x, y, 0); const [ex, ey] = toE(px, py); E.pop(s, ex, ey, col, big); };

  /* the street: houses laid end to end from x = 6 */
  function addHouse() { const h = houseAt(W.seed, W.hi), a = W.act; h.i = W.hi; h.x = W.hx + h.w / 2; h.smoke = a === 2 && h.target ? 2.6 + h.rr * 1.4 : 0; h.ph = h.rr * 7; h.goldC = a === 3 && h.target && h.rr < .4; h.lit = 0; h.dl = 0; W.hx += h.w + .25 + h.rr * .4; W.hi++; W.street.push(h); }
  for (let i = 0; i < 14; i++) addHouse();
  const chimTop = h => [h.x + h.cx, h.h + h.rh * .55 + h.ch];
  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/Hold|finger/i); } };
  G.pmove = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; };
  G.pup = () => { if (W.down && G.live()) drop(); W.down = 0; };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);
  function drop() { if (W.outro > 0 || W.parcels.length >= 8) return; W.drops++; W.parcels.push({ x: W.x - .3, y: W.y - .3, vx: W.v * .8, vy: -.5, c: W.drops % 4, r: 0, st: 0, t: 0 }); if (A.ac && A.on) kit.glock(A, ROOT + 12 + [0, 4, 7, 12][W.drops % 4], sfx(), .22); }
  const smoking = h => h.smoke && ((E.t + h.ph) % h.smoke) < h.smoke * .45;
  function simulate(x, y, vx, vy, n, dtS, out) { let k = 0; for (let i = 0; i < n; i++) { vy -= GRAV * dtS; vx = lerp(vx, W.v * .8 + W.wind, dtS * 1.2); x += vx * dtS; y += vy * dtS; if (out) { out[k * 3] = x; out[k * 3 + 1] = y; out[k * 3 + 2] = 0; k++; } if (y < 0) break; } return k; }

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.pts = 0; W.v = [4, 4.4, 4.4, 5.8][n]; W.wind = 0; W.windT = 2;
    W.street.forEach(h => { if (h.x > W.x + 6) { h.smoke = n === 2 && h.target ? 2.6 + h.rr * 1.4 : 0; h.goldC = n === 3 && h.target && h.rr < .4; } });
    if (E.mode !== 'play') return;
    C.say([tch ? 'Hold anywhere and slide up or down to fly. Let go to drop a parcel into a glowing chimney.' : 'Hold the mouse and move up or down to fly. Let go to drop a parcel into a glowing chimney.', 'Crosswind! The wind carries the parcels. Watch the dotted line bend and lead your drop.', 'Smoking chimneys spit parcels back. Wait for the smoke to stop, then drop.', 'The long street. Faster now, gold chimneys count double, and no more dotted line.'][n], 6, 1, 2.2);
    E.hint(['Hold to fly, let go to drop.', 'Lead the drop into the wind.', 'Wait for the smoke to clear.', 'Gold chimneys count double.'][n]);
  };

  /* music: a sprightly G major */
  G.music = (n, dt, spbv) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spbv); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr] = CH[bar % 4], root = ROOT + cr, tri = [root, root + 4, root + 7];
    try {
      if (b4 === 0 || b4 === 2) kit.bass(A, root - 24 + (b4 === 2 ? 7 : 0), t, spbv * 1.8, .55);
      if (b4 === 1 || b4 === 3) kit.organ(A, tri.map(m => m - 12), t, spbv * .7, .25);
      kit.sleigh(A, t, .5); if (b4 === 0) kit.kick(A, t, .35); if (b4 === 2) kit.snare(A, t, .12);
      const mel = [12, 16, 19, 16, 14, 12, 11, 7, 9, 12, 14, 16, 19, 21, 19, 16]; kit.glock(A, root + mel[(bar * 4 + b4) % 16], t, .18 + .06 * act);
      if (act >= 2 && b4 === 0) kit.choir(A, tri, t, spbv * 3.8, .2);
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spbv) { if (rv0 < 0) { rv0 = n; kit.choir(A, [67, 71, 74, 79], t, spbv * 8, .8); } const r = n - rv0, mel = [12, 16, 19, 24, 23, 19, 16, 14]; if (r % 2 === 0 && r < 48) kit.glock(A, 67 + mel[(r / 2) % 8], t, .4); if (r % 4 === 0 && r < 48) kit.organ(A, [55, 62, 67], t, spbv * 4, .45); }

  /* the bot: fly above the roofs and drop when the line meets a waiting chimney */
  const tmp = new Float32Array(300);
  function bot(t) {
    if (!W.firstMove) W.firstMove = t; const nx = W.street.find(h => h.target && !h.dl && h.x + h.cx > W.x + .5); if (!nx) { W.down = 1; return; }
    const [cx, cy] = chimTop(nx); W.ty = cl(cy + 3.2, YMIN, YMAX); W.down = 1;
    if (t < W.bot.t) return; if (smoking(nx)) { const left = nx.smoke - (E.t + nx.ph) % nx.smoke; if (left > .2) return; }
    const k = simulate(W.x - .3, W.y - .3, W.v * .8, -.5, 140, 1 / 60, tmp); for (let i = 1; i < k; i++) { const y0 = tmp[(i - 1) * 3 + 1], y1 = tmp[i * 3 + 1]; if (y0 >= cy && y1 < cy) { const xh = tmp[i * 3]; if (Math.abs(xh - cx) < .12) { drop(); W.bot.t = t + .5; } break; } }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = Math.min(.1, dt0 * scale()), t = E.t, act = W.act;
    if (window.__chiBot) bot(t); else if (W.down && W.py != null) { const y = worldY(W.px, W.py); if (y != null) W.ty = cl(y, YMIN, YMAX); }
    W.y = lerp(W.y, W.ty, Math.min(1, dt * 5)); W.x += W.v * dt * (W.outro > 0 ? 1.6 : 1);
    if (act >= 1 && W.outro < 0) { W.windT -= dt; if (W.windT <= 0) { W.windT = 3 + Math.random() * 2.5; W.windTo = (Math.random() < .5 ? -1 : 1) * (1.4 + Math.random() * (act === 3 ? 2.2 : 1.8)); if (A.ac && A.on) A.noise(1.6, .05, 900, .5); } W.wind = lerp(W.wind, W.windTo || 0, Math.min(1, dt * 1.2)); } else W.wind = lerp(W.wind, 0, dt);
    while (W.hx < W.x + 34) addHouse(); while (W.street.length && W.street[0].x < W.x - 14) W.street.shift();
    /* parcels */
    for (let i = W.parcels.length - 1; i >= 0; i--) { const q = W.parcels[i], py = q.y; q.t += dt; q.vy -= GRAV * dt; q.vx = lerp(q.vx, (q.st ? 0 : W.v * .8) + W.wind, dt * 1.2); q.x += q.vx * dt; q.y += q.vy * dt; q.r += dt * 5; let gone = false;
      if (!q.st) for (const h of W.street) { if (Math.abs(q.x - h.x) > h.w / 2 + .4) continue; const [cx, cy] = chimTop(h);
        if (py >= cy && q.y < cy && Math.abs(q.x - cx) < .42) { if (smoking(h)) { q.vy = 6; q.vx = -2; q.st = 1; W.miss++; W.puffed++; E.miss(); popAt(cx, cy + 1.5, 'Puffed back!', '#9fb0c8'); if (A.ac && A.on) A.noise(.3, .12, 600, .8); }
          else if (!h.dl) { h.dl = 1; h.lit = 1; h.litT = t; const p = h.goldC ? 2 : 1; W.pts += p; W.del++; if (h.goldC) W.gold++; gone = true; E.hit(h.goldC ? 360 : 200); popAt(cx, cy + 1.6, h.goldC ? 'Gold! ×2' : ['Delivered!', 'Right down the chimney', 'Sweet dreams', 'Merry Christmas!'][W.del % 4], h.goldC ? '#ffd890' : '#ffe7b0', h.goldC); S.burst(cx, cy + .3, 0, h.goldC ? 0xffd890 : GC[q.c], 46, 3.2, { life: .9, size: .3, up: 1 }); if (A.ac && A.on) { kit.bell(A, ROOT + 12 + [0, 2, 4, 7, 9, 12][W.del % 6], sfx(), .4); kit.bell(A, ROOT + 19 + [0, 2, 4, 7, 9, 12][W.del % 6], sfx() + .09, .25); } }
          else gone = true; break; }
        const roof = h.h + h.rh * .5; if (q.y < roof && q.vy < 0 && Math.abs(q.x - h.x) < h.w / 2) { q.st = 1; q.vy = 2.5; q.vx = -1.5; W.miss++; E.miss(); popAt(q.x, roof + 1, 'On the roof', '#9fb0c8'); if (A.ac && A.on) kit.thunk(A, sfx()); break; } }
      if (gone || q.y < -1 || q.t > 6) W.parcels.splice(i, 1); }
    /* small rewards for flying well: skimming the roofs */
    if (W.outro < 0) { const near = W.street.find(h => Math.abs(h.x - W.x) < h.w / 2); if (near && W.y - (near.h + near.rh) < 4.6) { W.skim = (W.skim || 0) + dt; if (W.skim > 2) { W.skim = 0; E.hit(20); } } }
    /* progress */
    if (W.outro < 0) { const need = NEED[act]; E.set(act === 3 ? cl(W.pts / need) * .85 : cl(W.pts / need));
      if (act === 3 && W.pts >= need) { W.outro = t; C.clear(); E.flash = .5; W.street.forEach(h => { if (!h.lit) { h.lit = 1; h.litT = t + .5 + Math.random() * 2.5; h.wake = 1; } }); if (A.ac && A.on) { kit.crash(A, sfx(), .9); kit.choir(A, [67, 71, 74, 79, 83], sfx(), 8, 1); kit.riser(A, sfx(), 2.5, .6); } E.banner('The Whole Row Wakes', 'every chimney, every window, by your hand', 3.8); } }
    if (W.outro > 0) { const v = t - W.outro; E.set(.85 + .15 * cl(v / 8)); W.ty = YMAX + 4; if (v > 2 && Math.random() < dt * 1.5) S.firework(W.x + rnd(-6, 12), rnd(16, 24), -rnd(4, 12), [0xffd890, 0xe0364a, 0x2fbf7f, 0x3f8fff][Math.random() * 4 | 0], 2); }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Hold your finger anywhere on the screen.' : 'Hold the mouse button down anywhere.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play' || W.outro > 0) { C.draw(g, .2); return; } const t = E.t, act = W.act;
    if (!W.firstMove || (act === 0 && t - W.actT0 < 7 && W.drops < 2)) { const [px, py] = S.project(W.x + 3, W.y - 1, 0); drawFinger(g, E, px + Math.sin(t * 2) * 10, py + Math.sin(t * 1.5) * 30, 1, t, W.firstMove ? 'LET GO TO DROP' : 'HOLD'); }
    if (act >= 1 && Math.abs(W.wind) > .2) { const [px, py] = S.project(W.x + 2, W.y + 2.2, 0), [ex, ey] = toE(px, py), d = Math.sign(W.wind), L = 30 + Math.abs(W.wind) * 18; g.strokeStyle = 'rgba(207,232,255,.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(ex - d * L / 2, ey); g.lineTo(ex + d * L / 2, ey); g.lineTo(ex + d * (L / 2 - 10), ey - 8); g.moveTo(ex + d * L / 2, ey); g.lineTo(ex + d * (L / 2 - 10), ey + 8); g.stroke(); g.font = '600 18px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(207,232,255,.85)'; g.fillText('WIND', ex, ey - 14); }
    W.street.forEach(h => { if (!h.smoke || h.dl || Math.abs(h.x - W.x) > 16) return; const s = smoking(h), [cx, cy] = chimTop(h), [px, py] = S.project(cx, cy + .9, 0), [ex, ey] = toE(px, py); if (!s) { const f = ((E.t + h.ph) % h.smoke - h.smoke * .45) / (h.smoke * .55); g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 4; g.beginPath(); g.arc(ex, ey, 16, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - f)); g.stroke(); } else { g.font = '700 18px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(200,200,210,.9)'; g.fillText('WAIT', ex, ey); } });
    g.font = '600 24px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,231,176,.9)'; g.fillText((act === 3 ? 'POINTS ' : 'DELIVERED ') + W.pts + ' / ' + NEED[act], 0, (S.H * .82 - E.H / 2) / E.k);
    C.draw(g, .62);
  };

  G.rec = () => { const seen = W.street.concat(W.past || []); void seen; const st = (W.log || '').slice(-18); const r = { v: 3, st, d: W.del, g: W.gold, m: W.miss, pf: W.puffed, seed: W.seed }; W.live = r; return r; };

  /* dress one pooled house as street house h */
  function dress(o, h, gold) {
    o.idx = h.i; o.g.position.set(h.x, 0, 0); o.g.rotation.z = h.lean; o.body.scale.set(h.w, h.h, 3); o.body.position.set(0, h.h / 2, 0); o.wm.color.setHex(WALLS[h.wall]);
    o.roof.scale.set(h.w * 1.08, h.rh, 1.85); o.roof.position.set(0, h.h + h.rh * .25, 0);
    o.front.scale.set(h.w * .85, h.h * .78, 1); o.front.position.set(0, h.h * .52, 1.51); o.fm.map = o.fm.emissiveMap = S.winT[h.win]; o.fm.needsUpdate = true;
    o.door.position.set(h.w * .3 * (h.rr > .5 ? 1 : -1), .48, 1.52);
    o.ch.material = gold ? S.goldM : S.chM; o.ch.scale.set(.6, h.ch + h.rh * .55, .6); o.ch.position.set(h.cx, h.h + (h.ch + h.rh * .55) / 2, 0); o.cap.scale.set(.72, .14, .72); o.cap.position.set(h.cx, h.h + h.rh * .55 + h.ch + .03, 0);
    o.mk.position.set(h.cx, h.h + h.rh * .55 + h.ch + 1.2, .2); o.mg.position.copy(o.mk.position); o.wg.position.set(0, h.h * .5, 2.2); o.wg.scale.set(h.w * 1.8, h.h * 1.2, 1);
  }
  function paintStreet(list, t, card) {
    const used = new Set(); S.houses.forEach(o => o.g.visible = false);
    list.forEach(h => { const k = h.i % POOL, o = S.houses[k]; if (used.has(k)) return; used.add(k); o.g.visible = true; if (o.idx !== h.i || o.gold !== !!h.goldC) { dress(o, h, h.goldC); o.gold = !!h.goldC; }
      const on = h.lit ? cl((t - h.litT) * 1.5) : 0, flick = .9 + .1 * Math.sin(t * 3 + h.i); o.fm.emissiveIntensity = on * 2.2 * flick; o.wg.material.opacity = on * .55;
      const want = !card && h.target && !h.dl && W.outro < 0; o.mk.visible = o.mg.visible = want; if (want) { o.mk.lookAt(S.cam.position); const s = 1 + .12 * Math.sin(t * 5 + h.i); o.mk.scale.setScalar(s * .6); o.mg.material.opacity = .5 + .3 * Math.sin(t * 5 + h.i); o.mk.material.color.setHex(h.goldC ? 0xffd890 : 0xffffff); } });
  }
  /* smoke from chimneys: grey puffs for smoking ones, coloured for the woken row */
  function smokeTick(list, dt, t, card) {
    const P = S.smP, Cc = S.smC; if (!W.smk) W.smk = [];
    list.forEach(h => { const [cx, cy] = chimTop(h), sm2 = !card && smoking(h), col = h.lit && (W.outro > 0 || card || E.t - h.litT < 3) ? GC[h.i % 4] : null; if ((sm2 && Math.random() < dt * 14) || (col != null && Math.random() < dt * (card ? 3 : 5))) W.smk.push({ x: cx, y: cy + .2, vx: rnd(-.2, .2) + (card ? .1 : W.wind * .2), vy: rnd(.8, 1.4), l: 0, L: rnd(1.6, 2.6), c: new THREE.Color(col != null ? col : 0x8a8a98) }); });
    for (let i = W.smk.length - 1; i >= 0; i--) { const s = W.smk[i]; s.l += dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.l > s.L) W.smk.splice(i, 1); } if (W.smk.length > S.SMN) W.smk.splice(0, W.smk.length - S.SMN);
    for (let i = 0; i < S.SMN; i++) { const s = W.smk[i]; if (s) { P[i * 3] = s.x; P[i * 3 + 1] = s.y; P[i * 3 + 2] = 0; const f = (1 - s.l / s.L) * .8; Cc[i * 3] = s.c.r * f; Cc[i * 3 + 1] = s.c.g * f; Cc[i * 3 + 2] = s.c.b * f; } else { P[i * 3 + 1] = -99; } }
    S.smoke.geometry.attributes.position.needsUpdate = S.smoke.geometry.attributes.color.needsUpdate = true;
  }

  /* the living card: the street at midnight, lit wherever you delivered */
  let cardRec = null, cardList = null;
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; const s = (rec.st || '').padStart(9, '.').slice(-9); cardList = []; let x = 0; for (let k = 0; k < 9; k++) { const hh = houseAt(rec.seed >>> 0, 900 + k); hh.i = 900 + k; hh.x = x + hh.w / 2; x += hh.w + .3; hh.lit = s[k] !== '.'; hh.goldC = s[k] === 'G'; hh.litT = -9; hh.dl = 1; cardList.push(hh); } S.houses.forEach(o => o.idx = -1); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    paintStreet(cardList, t, true); smokeTick(cardList, dt, t, true); S.parcels.forEach(p => p.g.visible = false); S.dots.visible = false;
    const mid = cardList[4].x; S.sk.position.set(mid + 2.5 + Math.sin(t * .4) * .6, 12.5 + Math.sin(t * 1.2) * .25, 0); S.sk.rotation.z = Math.sin(t * 1.1) * .05; S.lamps.forEach((l, i) => l.position.x = mid - 20 + i * 8);
    snowTick(dt, mid, true);
    const cam = S.cam; cam.fov = 50; cam.aspect = .75; cam.position.set(mid + 1, 6.8, 31); cam.lookAt(mid + 1, 7.4, 0); cam.updateProjectionMatrix(); follow(cam);
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);
  function follow(cam) { const x = cam.position.x; S.sky.position.set(x, 0, 0); if (S.stars) S.stars.position.set(x, 0, 0); S.moon.position.set(x + 80, 90, -260); const k = Math.floor((x - 60) / S.BL); S.backs[0].position.x = k * S.BL; S.backs[1].position.x = (k + 1) * S.BL; S.hill.position.x = x + 60; }
  function snowTick(dt, cx, card) { const P = S.snP; for (let i = 0; i < S.SN; i++) { const q = S.snS[i]; q[1] -= dt * q[3]; q[0] += dt * ((card ? .2 : W.wind * .9) + Math.sin(S.U.time.value + q[4]) * .2); if (q[1] < 0) q[1] += 18; let rx = ((q[0] - cx + 20) % 40 + 40) % 40 - 20; P[i * 3] = cx + rx; P[i * 3 + 1] = q[1]; P[i * 3 + 2] = q[2]; } S.snow.geometry.attributes.position.needsUpdate = true; }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.houses.forEach(o => o.idx = -1); S.dots.visible = true; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play', act = W.act;
    /* keep a running log of houses passed, for the card */
    W.street.forEach(h => { if (!h.logged && h.x < W.x - 2 && W.outro < 0) { h.logged = 1; W.log = (W.log || '') + (h.dl ? (h.goldC ? 'G' : 'L') : '.'); } });
    paintStreet(W.street, E.t, false); smokeTick(W.street, dt, E.t, false);
    /* skiff */
    const bob = Math.sin(t * 2.2) * .12; S.sk.position.set(W.x, W.y + bob, 0); S.sk.rotation.z = lerp(S.sk.rotation.z, cl((W.ty - W.y) * .08, -.3, .3), dt * 4); S.pil.rotation.y = W.down ? .3 : 0;
    S.lamps.forEach(l => { if (l.position.x < W.x - 30) l.position.x += 96; });
    /* parcels */
    S.parcels.forEach((p, i) => { const q = W.parcels[i]; p.g.visible = !!q; if (!q) return; p.g.position.set(q.x, q.y, 0); p.g.rotation.set(q.r * .7, q.r, q.r * .3); p.m.material.color.setHex(GC[q.c]); });
    /* the dotted line */
    const showDots = play && act < 3 && W.outro < 0 && (W.down || !W.firstMove); S.dots.visible = showDots; if (showDots) { const k = simulate(W.x - .3, W.y - .3, W.v * .8, -.5, S.DN, .045, S.dP); S.dots.geometry.setDrawRange(0, k); S.dots.geometry.attributes.position.needsUpdate = true; S.dots.material.opacity = act === 2 ? .5 : .8; }
    snowTick(dt, W.x, false);
    /* camera: side-on, a little below the skiff; in the finale it pulls back to show the whole row */
    const cam = S.cam, intro = E.mode !== 'play' ? 1 : 0, fin = W.outro > 0 ? ease(cl((E.t - W.outro) / 4)) : 0;
    if (intro) { cam.position.set(W.x + 4 + Math.sin(t * .2) * 2, 7, 19); cam.lookAt(W.x + 5, 6.5, 0); }
    else { cam.position.set(W.x + 2.2 + fin * 6, lerp(W.y * .5 + 3, 9, fin), 25 + fin * 14); cam.lookAt(W.x + 2.6 + fin * 6, lerp(W.y * .45 + 2.6, 8, fin), 0); }
    cam.updateMatrixWorld(); follow(cam);
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const ST = ['Chimney Row', 'the Sleeping Street', 'the Crooked Roofs', 'Midnight Lane', 'Parcel Row'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 11) ^ 0xc41) >>> 0), pick = a => a[Math.floor(r() * a.length)], lit = (rec.st || '').replace(/\./g, '').length;
  const T = [() => 'Midnight on ' + pick(ST) + ', ' + (rec.d || 0) + ' Chimneys', () => 'The Night ' + pick(ST) + ' Woke Up', () => 'Every Window on ' + pick(ST)];
  if ((rec.g || 0) >= 4) T.push(() => 'The Gold Chimneys of ' + pick(ST));
  if ((rec.m || 0) === 0) T.push(() => 'Not One Parcel on the Roof');
  if (lit >= 7) T.push(() => pick(ST) + ', Lit From End to End');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[11] = { ok: webgl(), make, nameOf };

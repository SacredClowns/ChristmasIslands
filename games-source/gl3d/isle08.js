/* ================= VIII · AURORA POINT · conduct the northern lights =================
   A spit of rock at the edge of black water. A small figure at its tip raises a baton, and the sky answers.
   Follow the guiding star with your finger and the aurora rises wherever you conduct, in time with the music.
   I   The First Curtain   follow the star's slow sweeps; green curtains rise where you conduct
   II  A Second Colour     the star beats a three-in-a-bar pattern; be with it on every beat to raise the violet
   III The Storm           the sky shakes and the star is thrown about; hold it inside the ring
   IV  Crescendo           one great sweep to a bar; give it everything, and the aurora becomes a crown overhead
   The piece is your aurora: the curtains exactly as you raised them, over the water that mirrors them. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, vnoise, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 7, ROOT = 59, NS = 64, BAR = 4, ON_GOAL = 44, BEATS2 = 30, STORM = 54, SWEEPS = 12;
const CH = [[0, 1], [8, 0], [3, 0], [10, 0]], PEN = [0, 3, 5, 7, 10];
let S = null, W = null, CUR = null;

function build() {
  S = makeStage({ isle: 8, fog: 0x02040a, fogD: .004, exposure: 1.6, bloom: .7, bloomR: .55, bloomT: .9, hemi: .18, hemiSky: 0x4a6a8a, moonI: .2, moonGlow: 0, skyHor: 0x040a14, skyMid: 0x02050e, skyTop: 0x000104, stars: 3600 });
  const { scene, glowT } = S; S.moon.visible = false;
  /* the water: black glass that mirrors the sky */
  const waterM = new THREE.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: { t: S.U.time },
    vertexShader: 'varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform float t;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=n(wp.xz*vec2(.3,1.2)+vec2(0.,t*.4))*.5+n(wp.xz*vec2(1.,3.)-vec2(t*.2,t*.6))*.5;vec3 c=vec3(.004,.008,.016)+vec3(.01,.02,.03)*r;gl_FragColor=vec4(c,.86);}' });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), waterM); water.rotation.x = -Math.PI / 2; water.renderOrder = 2; scene.add(water);
  /* the aurora: curtains on an arc across the north, each with its own strength along its length */
  const mkTex = () => { const d = new Float32Array(NS * 4); const t = new THREE.DataTexture(d, NS, 1, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  const curtains = [], refl = [];
  const mkCurtain = (R, base, hgt, c0, c1, seed, refl) => {
    const tex = mkTex(), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !refl, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      uniforms: { t: S.U.time, k: { value: tex }, c0: { value: new THREE.Color(...c0) }, c1: { value: new THREE.Color(...c1) }, sd: { value: seed }, g: { value: refl ? .2 : 1 }, crown: { value: 0 } },
      vertexShader: 'uniform float t,sd,crown;varying vec2 vu;void main(){vu=uv;vec3 p=position;float w=sin(uv.x*11.+t*.22+sd)*5.5+sin(uv.x*29.-t*.5+sd*2.)*1.6+sin(uv.x*67.+t*.9)*.5;p.x+=w*cos(uv.x*3.)*.6;p.z+=w;float bo=sin(uv.x*6.3+sd+t*.08)*3.5+sin(uv.x*15.-sd)*1.5;p.y=(p.y+bo*sign(p.y))*(1.+crown*.6);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform float t,sd,g;uniform sampler2D k;uniform vec3 c0,c1;varying vec2 vu;float h(float x){return fract(sin(x*127.1+sd)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){float s=texture2D(k,vec2(vu.x,.5)).r;float rays=n(vu.x*220.+t*1.6)*.55+n(vu.x*90.-t*.9)*.45;float y=vu.y;float top=mix(.25,1.,s);float body=smoothstep(0.,.08,y)*smoothstep(top,top*.35,y)*smoothstep(0.,.04,vu.x)*smoothstep(1.,.96,vu.x);vec3 c=mix(c0,c1,smoothstep(.1,.9,y/top));float a=mix(1.,smoothstep(0.,.45,y),step(1.5,sd))*body*(.1+rays*.8)*(s*.8+.03)*(1.+.9*smoothstep(.1,0.,y)*step(sd,1.5))*.62;if(g<.5){a*=.7+.3*n(vu.y*160.+t*1.3+vu.x*4.);}gl_FragColor=vec4(c*a*g,1.);}' });
    const N = 240, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N, a = lerp(-1.05, 1.05, u), x = Math.sin(a) * R, z = -Math.cos(a) * R; pos.push(x, base, z, x, base + hgt, z); uv.push(u, 0, u, 1); if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; if (refl) { mesh.scale.y = -1; mesh.renderOrder = 3; } scene.add(mesh); return { mesh, m, tex };
  };
  const LAY = [[120, 14, 42, [.15, 1.6, .55], [.3, .9, 1.1], 1.3], [134, 22, 58, [.5, .3, 1.5], [1.1, .25, 1.], 4.1], [150, 32, 56, [1.5, .35, .6], [.9, .1, .35], 7.7]];
  for (const L of LAY) { const c = mkCurtain(L[0], L[1], L[2], L[3], L[4], L[5], false), r = mkCurtain(L[0], L[1], L[2], L[3], L[4], L[5], true); r.m.uniforms.k = c.m.uniforms.k; curtains.push(c); refl.push(r); }
  /* far mountains along the northern shore, black against the lights */
  { const N = 160, pos = [], idx = [], r = rng(31); for (let i = 0; i <= N; i++) { const u = i / N, an = lerp(-1.5, 1.5, u), R = 230 + fbm(u * 6, 2) * 30, hh = 6 + fbm(u * 9, 1) * 18 + (r() < .1 ? r() * 8 : 0); pos.push(Math.sin(an) * R, -2, -Math.cos(an) * R, Math.sin(an) * R, hh, -Math.cos(an) * R); if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mt = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x03060c, side: THREE.DoubleSide, fog: false })); scene.add(mt); const mr = mt.clone(); mr.scale.y = -1; mr.material = new THREE.MeshBasicMaterial({ color: 0x010204, side: THREE.DoubleSide, fog: false }); scene.add(mr); }
  /* the point: a spit of rock with snow, and a figure with a baton */
  const rockG = new THREE.PlaneGeometry(30, 60, 60, 120); rockG.rotateX(-Math.PI / 2); { const P = rockG.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), sp = Math.abs(x - Math.sin(z * .08) * 2) / (1.7 + Math.max(0, z) * .25), h = (1 - sp) * (.7 + fbm(x * .5, z * .3) * .9) * (z < -12 ? Math.max(0, 1 + (z + 12) * .08) : 1) * (z > -6 ? Math.max(0, 1 - (z + 6) * .35) : 1); P.setY(i, Math.max(-1.5, h) - .4); } rockG.computeVertexNormals(); const N = rockG.attributes.normal, col = []; for (let i = 0; i < P.count; i++) { const sn = sm(.9, .98, N.getY(i)) * sm(-.1, .4, P.getY(i)); col.push(lerp(.05, .36, sn), lerp(.06, .42, sn), lerp(.09, .55, sn)); } rockG.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
  const rock = new THREE.Mesh(rockG, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .95, envMapIntensity: .2, flatShading: true, transparent: true })); rock.renderOrder = 6; rock.position.set(1.6, 0, 8); scene.add(rock);
  const fig = new THREE.Group(), figM = new THREE.MeshStandardMaterial({ color: 0x141820, roughness: .9, transparent: true }); const body = new THREE.Mesh(new THREE.CylinderGeometry(.16, .3, 1.2, 10), figM); body.position.y = .6; fig.add(body); const head = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 8), figM); head.position.y = 1.36; fig.add(head);
  const arm = new THREE.Group(); arm.position.set(.16, 1.08, 0); const ua = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .6, 6), figM); ua.position.y = .3; arm.add(ua); const baton = new THREE.Mesh(new THREE.CylinderGeometry(.008, .012, .45, 5), new THREE.MeshBasicMaterial({ color: 0xf0f0ff })); baton.position.y = .8; arm.add(baton);
  const tipG = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xc0ffe8, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8 })); tipG.scale.setScalar(.3); tipG.position.y = 1.03; arm.add(tipG); fig.add(arm);
  const scarf = new THREE.Mesh(new THREE.BoxGeometry(.05, .4, .12), new THREE.MeshStandardMaterial({ color: 0x8a1a2a, roughness: .8 })); scarf.position.set(-.1, 1.05, .14); fig.add(scarf);
  fig.position.set(.2, H0(), -2); fig.traverse(o => { o.renderOrder = 7; }); scene.add(fig);
  function H0() { const z = -10, x = Math.sin(z * .08) * 2; return Math.max(-1.5, (.7 + fbm(x * .5, z * .3) * .9)) - .45; }
  /* the guiding star */
  const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,255,255,1)'], [.12, 'rgba(220,255,240,.95)'], [.4, 'rgba(120,255,200,.25)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); star.scale.setScalar(5); star.renderOrder = 10; scene.add(star);
  const trailN = 40, trP = new Float32Array(trailN * 3), trG = new THREE.BufferGeometry(); trG.setAttribute('position', new THREE.BufferAttribute(trP, 3));
  const trail = new THREE.Points(trG, new THREE.PointsMaterial({ size: 1.6, map: glowT, color: 0x9fffe0, transparent: true, opacity: .55, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); trail.frustumCulled = false; trail.renderOrder = 9; scene.add(trail);
  /* drifting ice floes catching the light */
  const fl = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1.1, .2, 7), new THREE.MeshStandardMaterial({ color: 0x8090b0, roughness: .6, envMapIntensity: .4, flatShading: true }), 40); { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), r = rng(8); for (let i = 0; i < 40; i++) { const x = (r() - .5) * 120, z = -10 - r() * 90, s = .4 + r() * 1.6; m.compose(new THREE.Vector3(x, .02, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6), new THREE.Vector3(s, 1, s * (.6 + r() * .6))); fl.setMatrixAt(i, m); } } scene.add(fl);
  Object.assign(S, { water, waterM, curtains, refl, rock, fig, arm, tipG, star, trail, trP, trailN });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 70 : a < .9 ? 62 : 52; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__aurS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__aurG = G; S.setCard(false);
  W = { r: rng(E.seed), act: 0, actT0: 0, down: 0, px: null, py: null, k: [new Float32Array(NS), new Float32Array(NS), new Float32Array(NS)], on: 0, onT: 0, beatHits: 0, beatMiss: 0, lastBeat: -1, stormT: 0, stormOn: 0, sweeps: 0, sweepOn: 0, sweepBar: -1,
    outro: -1, firstMove: 0, bt: 0, mb: null, shk: 0, sx: .5, sy: .3, trail: [], crown: 0, chunk: 0, live: null };
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const spb = () => 60 / 90;
  const beatPh = () => { if (A.ac && A.on && W.mb && !window.__aurBot) return W.mb.n + (A.ac.currentTime - W.mb.at) / W.mb.spb; return W.bt / spb(); };
  /* where the star is, in screen fractions, for each act */
  function path(ph) {
    const act = W.act;
    if (act === 0) return [.5 + .34 * Math.sin(TAU * ph / 16), .3 + .1 * Math.sin(TAU * ph / 8)];
    if (act === 1) { const P = [[.5, .16], [.4, .5], [.74, .4], [.5, .16]], b = Math.floor(ph) % 3, f = ease(ph - Math.floor(ph)); return [lerp(P[b][0], P[b + 1][0], f), lerp(P[b][1], P[b + 1][1], f)]; }
    if (act === 2) { const j = (vnoise(ph * .9, 3) - .5) * .22 * (1 + W.stormT / STORM), jj = (vnoise(5, ph * .8) - .5) * .16; return [.5 + .22 * Math.sin(ph * .55) + j, .32 + .1 * Math.cos(ph * .41) + jj]; }
    const bar = Math.floor(ph / BAR), f = (ph - bar * BAR) / BAR, dir = bar % 2 ? -1 : 1, x = .5 + dir * (ease(f) - .5) * .76; return [x, .44 - Math.sin(Math.PI * f) * .3];
  }
  const ringR = () => [64, 58, 48, 70][W.act] * Math.min(1.2, S.H / 844 * 1.1);
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const dirAt = (fx, fy) => { ndc.set(fx * 2 - 1, -(fy * 2 - 1)); ray.setFromCamera(ndc, S.cam); return ray.ray.direction.clone(); };
  const uAt = dir => cl((Math.atan2(dir.x, -dir.z) + 1.05) / 2.1);
  const raise = (layer, u, amt, w = .07) => { const K = W.k[layer]; for (let i = 0; i < NS; i++) { const d = (i / (NS - 1) - u) / w; K[i] = Math.min(1, K[i] + amt * Math.exp(-d * d)); } };

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger|star/i); } };
  G.pmove = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; };
  G.pup = () => { W.down = 0; };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.onT = 0; W.sweepBar = -1;
    if (E.mode !== 'play') return;
    C.say(['Put your finger on the guiding star and follow it. The aurora rises where you conduct.', 'Now it beats three in a bar. Be inside the ring on every beat to raise the violet.', 'The storm! The star is thrown about. Hold it inside the ring.', 'Crescendo. One great sweep to a bar. Give it everything.'][n], 6, 1, 2.2);
    E.hint(['Follow the star.', 'Be with the star on every beat.', 'Hold steady in the storm.', 'Sweep with every bar.'][n]);
  };

  /* music: a slow B minor that the aurora seems to breathe with */
  G.music = (n, dt, spbv) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; W.mb = { n, at: t, spb: spbv }; if (E.mode === 'reveal') { revealMusic(n, t, spbv); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CH[bar % 4], root = ROOT + cr, tri = [root, root + (mi ? 3 : 4), root + 7], amp = .4 + .6 * W.on;
    try {
      if (b4 === 0) { kit.bass(A, root - 24, t, spbv * 3.8, .7); kit.organ(A, tri.map(m => m - 12), t, spbv * 4, .5); kit.choir(A, tri, t, spbv * 3.9, .25 + .45 * amp * (act >= 1 ? 1 : .6)); }
      kit.glock(A, [tri[0], tri[2], tri[1] + 12, tri[2]][b4] + 12 + (act === 1 ? 12 : 0), t, .2 + .25 * amp);
      if (act === 1 && b4 < 3) kit.bell(A, tri[b4 % 3] + 12, t, .25 * amp);
      if (act === 2) { kit.tom(A, t, b4 % 2 ? 96 : 66, .5); if (b4 === 3) kit.snare(A, t, .14); if (b4 === 0 && A.noise) A.noise(spbv * 4, .05, 800, .3); }
      if (act === 3) { if (b4 === 0) { kit.kick(A, t, .55); kit.crash(A, t, .25 * amp); } if (b4 === 2) kit.snare(A, t, .2); kit.choir(A, tri.map(m => m + 12), t, spbv * .95, .3 * amp); }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spbv) { if (rv0 < 0) { rv0 = n; kit.choir(A, [59, 62, 66, 71], t, spbv * 8, .8); } const r = n - rv0, mel = [12, 15, 19, 24, 22, 19, 15, 14]; if (r % 2 === 0 && r < 48) kit.glock(A, 59 + mel[(r / 2) % 8], t, .45); if (r % 4 === 0 && r < 48) kit.organ(A, [47, 54, 62], t, spbv * 4, .5); }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; W.bt += dt;
    const ph = beatPh(), [sx, sy] = path(ph); W.sx = sx; W.sy = sy;
    if (window.__aurBot) { W.down = 1; W.px = sx * S.W + (Math.random() - .5) * 10; W.py = sy * S.H + (Math.random() - .5) * 10; if (!W.firstMove) W.firstMove = t; }
    const d = W.down && W.px != null ? Math.hypot(W.px - sx * S.W, W.py - sy * S.H) : 1e9, on = d < ringR() ? 1 : 0; W.on = lerp(W.on, on, Math.min(1, dt * 6));
    const u = uAt(dirAt(sx, sy)), lay = act === 1 ? 1 : act === 3 ? 2 : 0;
    for (let L = 0; L < 3; L++) for (let i = 0; i < NS; i++) W.k[L][i] = Math.max(act === 3 || W.outro > 0 ? W.k[L][i] : 0, W.k[L][i] - dt * .006);
    if (on) { W.chunk += dt; if (W.chunk > spb()) { W.chunk = 0; E.hit(30); } raise(lay, u, dt * (act === 3 ? .9 : .55)); if (act === 3) raise(0, u, dt * .3, .1); }
    /* act I: time on the star */
    if (act === 0) { if (on) W.onT += dt; E.set(cl(W.onT / ON_GOAL)); if (!on && W.down && t - (W.nag || 0) > 6 && t - W.actT0 > 6) { W.nag = t; C.say('Stay inside the ring around the star.', 2.6); } }
    /* act II: be with it on each beat */
    if (act === 1) { const b = Math.floor(ph); if (b !== W.lastBeat) { W.lastBeat = b; if (t - W.actT0 > 2) { if (on) { W.beatHits++; E.hit(120); raise(1, u, .25, .06); S.burst(...starW(sx, sy), 0xb080ff, 18, 2, { life: .7, size: .5, white: 1 }); } else if (W.down || W.beatHits > 0) { W.beatMiss++; E.miss(); } E.set(cl(W.beatHits / BEATS2)); } } }
    /* act III: the storm */
    if (act === 2) { W.stormT += dt; if (on) W.stormOn += dt; W.shk = .25 + .25 * Math.sin(t * .7) ** 2; const b = Math.floor(ph); if (b !== W.lastBeat) { W.lastBeat = b; if (!on && W.down && t - W.actT0 > 3) E.miss(); }
      E.set(cl(W.stormT / STORM)); if (W.stormT >= STORM && !W.sDone) { W.sDone = 1; const p = W.stormOn / STORM; E.pop(p > .85 ? 'Steady as the pole star!' : 'Through the storm', 0, wy0(.5), '#c8ffe8', true); } } else W.shk = lerp(W.shk, 0, dt * 2);
    /* act IV: sweeps */
    if (act === 3 && W.outro < 0) { const bar = Math.floor(ph / BAR); if (bar !== W.sweepBar) { if (W.sweepBar >= 0 && t - W.actT0 > 2) { const frac = W.sweepOn / (BAR * spb()); if (frac > .62) { W.sweeps++; E.hit(400); S.firework(...starW(.5, .25).map((v, i) => i === 1 ? v + 6 : v), [0x9fffe0, 0xc0a0ff, 0xff9ab0][W.sweeps % 3], 4); for (let L = 0; L < 3; L++) raise(L, uAt(dirAt(.5, .3)), .35, .45); if (A.ac && A.on) kit.great(A, sfx(), ROOT - 12 + PEN[W.sweeps % 5], .55); E.pop(W.sweeps >= SWEEPS ? 'Crescendo!' : 'Sweep ' + W.sweeps + ' of ' + SWEEPS, 0, wy0(.62), '#c8ffe8', W.sweeps >= SWEEPS); } else { E.miss(); } }
        W.sweepBar = bar; W.sweepOn = 0; } if (on) W.sweepOn += dt; E.set(cl(W.sweeps / SWEEPS) * .85);
      if (W.sweeps >= SWEEPS) { W.outro = t; C.clear(); E.flash = .6; if (A.ac && A.on) { kit.crash(A, sfx(), 1); kit.choir(A, [59, 62, 66, 71, 74], sfx(), 7, 1); kit.riser(A, sfx(), 2, .7); } E.banner('The Crown of the North', 'the whole sky, conducted by you', 3.6); } }
    if (W.outro > 0) { const v = t - W.outro; W.crown = ease(cl(v / 4)); E.set(.85 + .15 * cl(v / 6)); for (let L = 0; L < 3; L++) for (let i = 0; i < NS; i++) W.k[L][i] = Math.min(1, W.k[L][i] + dt * .08); if (v > 2 && Math.random() < dt * 1.4) S.firework(rnd(-60, 60), rnd(30, 60), -rnd(60, 110), [0x9fffe0, 0xc0a0ff, 0xff9ab0, 0xffffff][Math.random() * 4 | 0], 5); }
    W.trail.unshift(starW(sx, sy)); if (W.trail.length > S.trailN) W.trail.pop();
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the star.' : 'Press on the star and follow it.', 3);
  };
  function starW(fx, fy) { const d = dirAt(fx, fy); return [S.cam.position.x + d.x * 60, S.cam.position.y + d.y * 60, S.cam.position.z + d.z * 60]; }

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play' || W.outro > 0) { C.draw(g, .2); return; } const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k], [x, y] = toW(W.sx * S.W, W.sy * S.H), R = ringR() / k;
    g.strokeStyle = hexA(W.act === 1 ? '#d0b0ff' : W.act === 2 ? '#ffffff' : '#c8ffe8', .35 + .45 * W.on); g.lineWidth = 3 + 3 * W.on; g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke();
    if (W.act === 1) { const ph = beatPh(), f = ph - Math.floor(ph); g.strokeStyle = hexA('#d0b0ff', (1 - f) * .8); g.lineWidth = 3; g.beginPath(); g.arc(x, y, R * (1 + f * .8), 0, TAU); g.stroke(); }
    if (W.act === 3) { const ph = beatPh(), bar = Math.floor(ph / BAR); g.font = '600 15px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(200,255,232,.85)'; g.fillText('SWEEP ' + Math.min(SWEEPS, W.sweeps + 1) + ' / ' + SWEEPS, 0, wy0(.8)); const fr = cl(W.sweepOn / (BAR * spb()) / .62); g.fillStyle = 'rgba(200,255,232,.25)'; g.fillRect(-90, wy0(.82), 180, 8); g.fillStyle = '#c8ffe8'; g.fillRect(-90, wy0(.82), 180 * fr, 8); void bar; }
    if (!W.firstMove || (!W.down && t - W.actT0 < 10)) drawFinger(g, E, W.sx * S.W, W.sy * S.H, 1, t, 'FOLLOW');
    C.draw(g, .62);
  };

  G.rec = () => { const q = L => Array.from(W.k[L]).filter((_, i) => i % 2 === 0).map(v => Math.round(v * 99)); const r = { v: 3, g: q(0), vi: q(1), ro: q(2), bh: W.beatHits, st: Math.round(W.stormOn / STORM * 100), sw: W.sweeps, seed: E.seed };
    if (r.g.reduce((a, b) => a + b, 0) < 200) { const rr = rng(E.seed); r.g = r.g.map((_, i) => Math.round(50 + 40 * Math.sin(i * .4 + rr() * 6))); r.vi = r.vi.map((_, i) => Math.round(30 + 30 * Math.sin(i * .3 + 2))); } W.live = r; return r; };

  /* the living card: your aurora over the point, mirrored in the water */
  let cardRec = null;
  function setK(rec) { const ex = a => { const o = new Float32Array(NS); for (let i = 0; i < NS; i++) { const j = i / 2, a0 = a[Math.floor(j)] ?? 0, a1 = a[Math.min(a.length - 1, Math.ceil(j))] ?? a0; o[i] = lerp(a0, a1, j - Math.floor(j)) / 99; } return o; }; return [ex(rec.g || []), ex(rec.vi || []), ex(rec.ro || [])]; }
  function upload(K, t) { S.curtains.forEach((c, L) => { const d = c.tex.image.data; for (let i = 0; i < NS; i++) { const v = K[L][i] * (.85 + .15 * Math.sin(t * .8 + i * .3 + L)); d[i * 4] = v; } c.tex.needsUpdate = true; }); }
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; W.cardK = setK(rec); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt); upload(W.cardK, t);
    S.curtains.forEach(c => c.m.uniforms.crown.value = .2); S.refl.forEach(c => c.m.uniforms.crown.value = .2); S.star.visible = false; S.trail.visible = false; S.arm.rotation.z = -1.2 + Math.sin(t * 1.2) * .25; S.arm.rotation.x = -.3;
    const cam = S.cam; cam.fov = 64; cam.aspect = .75; cam.position.set(-1.2, 2.2, 5.5); cam.lookAt(0, 14, -60); cam.updateProjectionMatrix();
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.star.visible = S.trail.visible = true; }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play';
    upload(W.k, t); S.curtains.forEach(c => c.m.uniforms.crown.value = W.crown); S.refl.forEach(c => c.m.uniforms.crown.value = W.crown);
    /* camera behind the conductor, looking out over the water */
    const cam = S.cam, intro = E.mode !== 'play' ? 1 : 0, fin = W.crown, sh = W.shk;
    cam.position.set(-1.6 + rnd(-sh, sh) * .3, 2.9 + intro * 1.5 + fin * 1, 5.5 + intro * 4); cam.lookAt(rnd(-sh, sh) * .6, lerp(12, 30, fin) + rnd(-sh, sh) * .6, -60); cam.updateMatrixWorld();
    const sw = starW(W.sx, W.sy); S.star.position.set(...sw); S.star.visible = play && W.outro < 0; S.star.scale.setScalar(4.5 + 1.5 * W.on + Math.sin(t * 6) * .4);
    { const P = S.trP; for (let i = 0; i < S.trailN; i++) { const q = W.trail[Math.min(i, W.trail.length - 1)] || sw; P.set(q, i * 3); } S.trail.geometry.attributes.position.needsUpdate = true; S.trail.visible = play && W.outro < 0; }
    /* the conductor's baton points at the star */
    const fx = W.down && W.px != null ? W.px / S.W : W.sx, fy = W.down && W.py != null ? W.py / S.H : W.sy; S.arm.rotation.z = lerp(S.arm.rotation.z, -(fx - .5) * 2.2 - .1, dt * 8); S.arm.rotation.x = lerp(S.arm.rotation.x, -(.6 - fy) * 1.2, dt * 8); S.tipG.material.opacity = .4 + .6 * W.on;
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const AUR = ['Aurora', 'Northern Curtain', 'Merry Dancers', 'Polar Veil', 'Sky Choir', 'Lights of the North'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0xa0ba) >>> 0), pick = a => a[Math.floor(r() * a.length)], gs = (rec.g || []).reduce((a, b) => a + b, 0), vs = (rec.vi || []).reduce((a, b) => a + b, 0), rs = (rec.ro || []).reduce((a, b) => a + b, 0);
  const col = rs > gs && rs > vs ? 'Rose' : vs > gs ? 'Violet' : 'Green';
  const T = [() => 'The ' + col + ' ' + pick(AUR) + ' of Aurora Point', () => 'A ' + pick(AUR) + ' in ' + col + ' and Gold', () => 'Conducted ' + pick(AUR) + ', ' + (rec.sw || 0) + ' Sweeps'];
  if ((rec.st || 0) >= 85) T.push(() => 'The ' + pick(AUR) + ' That Held Through the Storm');
  if ((rec.sw || 0) >= SWEEPS) T.push(() => 'The Crown of the North, in ' + col);
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[8] = { ok: webgl(), make, nameOf };

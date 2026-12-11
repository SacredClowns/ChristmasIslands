/* Shared 3D stage kit for the island games (three.js r160).
   One WebGL canvas under the 2D overlay, bloom, a night sky, sparks and fireworks, a coach that talks to the player,
   adaptive quality, and the frame loop that shows the stage only while its island is on screen.
   Each island module builds its own world on top of this and plugs into the island engine the way Bell Tower does. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { THREE };

export const TAU = Math.PI * 2;
export const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
export const sm = (a, b, x) => ease(cl((x - a) / (b - a)));
export const rnd = (a, b) => a + Math.random() * (b - a);
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); }
export function fbm(x, y) { let s = 0, a = .5, f = 1; for (let i = 0; i < 4; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; }
export function hexA(h, a) { const n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + cl(a).toFixed(3) + ')'; }
export function wrap(g, s, w) { const out = []; let ln = ''; for (const word of s.split(' ')) { const t = ln ? ln + ' ' + word : word; if (g.measureText(t).width > w && ln) { out.push(ln); ln = word; } else ln = t; } if (ln) out.push(ln); return out; }
export const touch = () => matchMedia('(pointer:coarse)').matches;

export function radialTex(stops = [[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']], s = 128) {
  const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  for (const [o, col] of stops) g.addColorStop(o, col); x.fillStyle = g; x.fillRect(0, 0, s, s); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function ringTex(col = 'rgba(255,225,160,1)') {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.strokeStyle = col; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 54, 0, TAU); x.stroke(); x.globalAlpha = .35; x.lineWidth = 18; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- the stage ---------- */
export function makeStage(o = {}) {
  const cv = document.createElement('canvas'); cv.className = 'gl3d'; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:none;touch-action:none';
  document.body.insertBefore(cv, document.querySelector('#c'));
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', stencil: false });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = o.exposure || 1.1; R.outputColorSpace = THREE.SRGBColorSpace;
  if (o.shadows) { R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; }
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 600);
  if (o.fog) scene.fog = new THREE.FogExp2(o.fog, o.fogD || .012);
  const pm = new THREE.PMREMGenerator(R), env = pm.fromScene(new RoomEnvironment(R), .04).texture; scene.environment = env;
  const U = { time: { value: 0 } }, glowT = radialTex();

  /* sky dome: night gradient, moon glow, an optional aurora tint */
  const skyU = { top: { value: new THREE.Color(o.skyTop || 0x020309) }, mid: { value: new THREE.Color(o.skyMid || 0x0a1236) }, hor: { value: new THREE.Color(o.skyHor || 0x1a2058) }, moon: { value: new THREE.Vector3(-.3, .25, -1).normalize() }, glow: { value: 0 }, mg: { value: o.moonGlow == null ? 1 : o.moonGlow }, glowC: { value: new THREE.Color(0x40ffb0) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 top,mid,hor,moon,glowC;uniform float glow,mg;varying vec3 v;void main(){float h=v.y;vec3 c=mix(hor,mid,smoothstep(-.04,.28,h));c=mix(c,top,smoothstep(.28,.85,h));float m=max(0.,dot(v,moon));c+=(vec3(.16,.15,.12)*pow(m,24.)+vec3(.05,.06,.1)*pow(m,4.))*mg;c+=glowC*glow*smoothstep(.0,.2,h)*smoothstep(.75,.25,h)*.35;gl_FragColor=vec4(c,1.);}' }));
  sky.renderOrder = -10; scene.add(sky);
  /* twinkling stars */
  const stars = (() => { const r = rng(77), n = o.stars || 2400, pos = new Float32Array(n * 3), ph = new Float32Array(n), sz = new Float32Array(n);
    for (let i = 0; i < n; i++) { const th = r() * TAU, y = Math.pow(r(), .75) * .96 + .02, rr = Math.sqrt(1 - y * y); pos.set([Math.cos(th) * rr * 380, y * 380, Math.sin(th) * rr * 380], i * 3); ph[i] = r() * TAU; sz[i] = .6 + Math.pow(r(), 7) * 3.6; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1)); g.setAttribute('sz', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { t: U.time, pr: { value: 1 } },
      vertexShader: 'attribute float ph,sz;uniform float t,pr;varying float a;void main(){a=.5+.5*sin(t*(1.+sz*.5)+ph);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=sz*pr*1.7;}',
      fragmentShader: 'varying float a;void main(){vec2 d=gl_PointCoord-.5;float f=smoothstep(.5,0.,length(d));gl_FragColor=vec4(vec3(1.,.96,.88)*f*a,1.);}' });
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = -9; scene.add(p); return p; })();
  /* the moon */
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,250,235,1)'], [.15, 'rgba(255,247,225,1)'], [.18, 'rgba(255,232,190,.38)'], [.45, 'rgba(200,210,255,.08)'], [1, 'rgba(0,0,0,0)']], 256), fog: false, depthWrite: false }));
  const moonAt = o.moon || [-110, 85, -330]; moon.position.set(...moonAt); moon.scale.set(150, 150, 1); moon.renderOrder = -8; scene.add(moon); skyU.moon.value.set(...moonAt).normalize();

  /* sparks: one additive point system for hits, bursts and fireworks */
  const SPN = o.sparks || 3000, spP = new Float32Array(SPN * 3), spC = new Float32Array(SPN * 3), spA = new Float32Array(SPN), spS = new Float32Array(SPN), spV = new Float32Array(SPN * 3), spL = new Float32Array(SPN), spM = new Float32Array(SPN), spG = new Float32Array(SPN), spD = new Float32Array(SPN);
  const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(spP, 3)); spGeo.setAttribute('color', new THREE.BufferAttribute(spC, 3)); spGeo.setAttribute('aA', new THREE.BufferAttribute(spA, 1)); spGeo.setAttribute('aS', new THREE.BufferAttribute(spS, 1));
  const spU = { uScale: { value: 600 }, uMap: { value: glowT } };
  const sparks = new THREE.Points(spGeo, new THREE.ShaderMaterial({ uniforms: spU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: 'attribute float aA,aS;varying float va;varying vec3 vc;uniform float uScale;void main(){va=aA;vc=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS*uScale/-mv.z,64.);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D uMap;varying float va;varying vec3 vc;void main(){float a=texture2D(uMap,gl_PointCoord).a;gl_FragColor=vec4(vc*a*va*2.2,a*va);}' }));
  sparks.frustumCulled = false; scene.add(sparks); let spI = 0;
  const burst = (x, y, z, col, n, sp = 4, b = {}) => { const c = new THREE.Color(col); for (let k = 0; k < n; k++) { const i = spI = (spI + 1) % SPN, th = Math.random() * TAU, ph = b.up ? rnd(0, .9) : Math.acos(rnd(-1, 1)), v = sp * rnd(.35, 1);
    spP[i * 3] = x + (b.jit ? rnd(-b.jit, b.jit) : 0); spP[i * 3 + 1] = y; spP[i * 3 + 2] = z + (b.jit ? rnd(-b.jit, b.jit) : 0); spV[i * 3] = Math.cos(th) * Math.sin(ph) * v; spV[i * 3 + 1] = Math.cos(ph) * v + (b.lift || 0); spV[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * v * (b.flat || 1);
    const w = b.white && Math.random() < .3 ? 1 : 0; spC[i * 3] = w ? 1 : c.r; spC[i * 3 + 1] = w ? 1 : c.g; spC[i * 3 + 2] = w ? 1 : c.b; spL[i] = spM[i] = (b.life || .8) * rnd(.6, 1.2); spS[i] = (b.size || .18) * rnd(.6, 1.3); spG[i] = b.grav == null ? -6 : b.grav; spD[i] = b.drag == null ? 1.2 : b.drag; } };
  const rockets = [], firework = (x, y, z, col, y0 = -2) => rockets.push({ x, y: y0, y0, z, ty: y, col, t: 0 });

  /* lights */
  const hemi = new THREE.HemisphereLight(o.hemiSky || 0x6a7ad0, o.hemiGround || 0x0a0a16, o.hemi == null ? .7 : o.hemi); scene.add(hemi);
  const moonL = new THREE.DirectionalLight(o.moonC || 0xc8d6ff, o.moonI == null ? 1.4 : o.moonI); moonL.position.set(moonAt[0] * .06, Math.abs(moonAt[1]) * .2, moonAt[2] * .06); scene.add(moonL); scene.add(moonL.target);
  if (o.shadows) { moonL.castShadow = true; moonL.shadow.mapSize.set(1024, 1024); const sc = moonL.shadow.camera, s = o.shadowSize || 9; sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = 80; moonL.shadow.bias = -.0008; moonL.shadow.normalBias = .03; }

  const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), o.bloom || .7, o.bloomR || .5, o.bloomT || .82); comp.addPass(bloom); comp.addPass(new OutputPass());

  const S = { cv, R, scene, cam, comp, bloom, env, U, glowT, sky, skyU, stars, moon, moonL, hemi, burst, firework, rockets, W: 0, H: 0, pr: 1, slow: 0, ft: [], card: 0, onResize: null,
    sp: { geo: spGeo, P: spP, V: spV, A: spA, L: spL, M: spM, G: spG, S: spS, D: spD, U: spU, N: SPN } };
  S.resize = force => {
    if (S.card) return; const W = innerWidth, H = innerHeight; if (!force && W === S.W && H === S.H) return; S.W = W; S.H = H;
    S.pr = Math.min(devicePixelRatio || 1, S.slow > 1 ? 1 : S.slow ? 1.25 : 1.75); R.setPixelRatio(S.pr); R.setSize(W, H, false); comp.setPixelRatio(S.pr); comp.setSize(W, H); bloom.resolution.set(W * S.pr / 2, H * S.pr / 2);
    cam.aspect = W / H; cam.updateProjectionMatrix(); spU.uScale.value = H * S.pr / (2 * Math.tan(cam.fov * Math.PI / 360)); stars.material.uniforms.pr.value = S.pr; if (S.onResize) S.onResize(W, H);
  };
  /* card mode: the hidden canvas renders the collectible at a fixed size, so the reveal can draw it into the card */
  S.setCard = (on, w = 540, h = 720) => {
    if (on === !!S.card) return; S.card = on ? 1 : 0;
    if (on) { R.setPixelRatio(1); R.setSize(w, h, false); comp.setPixelRatio(1); comp.setSize(w, h); bloom.resolution.set(w / 2, h / 2); S.cw = w; S.ch = h; spU.uScale.value = h / (2 * Math.tan(cam.fov * Math.PI / 360)); stars.material.uniforms.pr.value = 1; }
    else { S.W = 0; S.resize(true); }
  };
  addEventListener('resize', () => S.resize(true)); S.resize(true);

  /* per-frame shared systems */
  S.tick = dt => {
    U.time.value += dt; const A = S.audio;
    for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.t += dt; r.y = lerp(r.y0, r.ty, ease(cl(r.t / 1.1))); burst(r.x, r.y, r.z, 0xffe0a0, 1, .4, { life: .4, size: .2, grav: 0 });
      if (r.t >= 1.1) { burst(r.x, r.ty, r.z, r.col, 150, 7.5, { life: 1.9, size: .45, grav: -3, white: 1 }); burst(r.x, r.ty, r.z, 0xffffff, 30, 3, { life: .5, size: .6, grav: 0 }); rockets.splice(i, 1); if (S.boom) S.boom(); } }
    const sp = S.sp; for (let i = 0; i < sp.N; i++) { if (sp.L[i] <= 0) { if (sp.A[i]) sp.A[i] = 0; continue; } sp.L[i] -= dt; const k = i * 3, dr = 1 - dt * sp.D[i]; sp.V[k + 1] += sp.G[i] * dt; sp.V[k] *= dr; sp.V[k + 1] *= dr; sp.V[k + 2] *= dr; sp.P[k] += sp.V[k] * dt; sp.P[k + 1] += sp.V[k + 1] * dt; sp.P[k + 2] += sp.V[k + 2] * dt; sp.A[i] = cl(sp.L[i] / sp.M[i]); }
    sp.geo.attributes.position.needsUpdate = sp.geo.attributes.aA.needsUpdate = sp.geo.attributes.color.needsUpdate = sp.geo.attributes.aS.needsUpdate = true;
  };
  /* adaptive quality: pixel ratio first, then bloom, then shadows */
  S.perf = dt => { if (S.card) return; S.ft.push(dt); if (S.ft.length < 90) return; const avg = S.ft.reduce((a, b) => a + b, 0) / S.ft.length; S.ft.length = 0;
    if (avg > .03 && S.slow < 3) { S.slow++; S.resize(true); if (S.slow === 2 && R.shadowMap.enabled) { R.shadowMap.enabled = false; scene.traverse(m => { if (m.material) m.material.needsUpdate = true; }); } if (S.slow >= 3) bloom.enabled = false; } };
  S.project = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x * .5 + .5) * S.W, (-v.y * .5 + .5) * S.H, v.z]; };
  return S;
}

/* ---------- the frame loop: one per island module ---------- */
export function runLoop(idx, S, getG) {
  (function frame() {
    requestAnimationFrame(frame); const g = getG(), E = window.CI && window.CI.E;
    const on = g && E && E.isle && E.isle.i === idx && E.mode !== 'chart' && (E.G === g || E.G === g.proxy);
    const vis = on && !(E.mode === 'reveal' && S.card);
    if (!vis) { if (S.cv.style.display !== 'none') { S.cv.style.display = 'none'; document.body.classList.remove('rhythm'); } if (!on) return; }
    else if (S.cv.style.display === 'none') { S.cv.style.display = 'block'; document.body.classList.add('rhythm'); }
    if (E.mode === 'reveal' && S.card) return; // the card renders on demand from the piece painter
    try { g.render(); } catch (e) { if (!frame.err) { frame.err = 1; console.error('gl3d', idx, e); } }
  })();
}

/* ---------- the coach: big friendly lines in the middle of the screen, never more than two ---------- */
export function makeCoach(E) {
  let lines = [];
  const C = {
    say(s, d = 3.2, big = 0, dl = 0) { lines = lines.filter(c => c.s !== s); lines.push({ s, t: E.t + dl, d, big }); if (lines.length > 2) lines.shift(); },
    clear(re) { lines = re ? lines.filter(c => !re.test(c.s)) : []; },
    draw(g, yFrac = .28) {
      const wy = py => (py - E.H / 2) / E.k; let cy = wy(E.H * yFrac) + 40;
      for (const c of lines) { const u = E.t - c.t; if (u < 0) continue; const a = cl(Math.min(u * 3, (c.d - u) * 2)); if (a <= 0) continue;
        g.save(); g.globalAlpha = a; g.font = c.big ? "italic 500 42px 'Cormorant Garamond',Georgia,serif" : "italic 500 35px 'Cormorant Garamond',Georgia,serif"; g.textAlign = 'center'; g.fillStyle = '#fff8e8'; g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 18;
        const lh = c.big ? 48 : 41; wrap(g, c.s, Math.min(E.hw * 1.7, 880)).forEach((ln, i) => g.fillText(ln, 0, cy + i * lh)); cy += c.big ? 118 : 96; g.restore(); }
      lines = lines.filter(c => E.t - c.t < c.d);
    },
    get n() { return lines.length; }
  };
  return C;
}

/* a finger that shows the gesture: drawn on the 2D overlay at a screen point */
export function drawFinger(g, E, px, py, press = 1, t = 0, label) {
  const k = E.k, x = (px - E.W / 2) / k, y = (py - E.H / 2) / k;
  g.save(); g.translate(x, y); const s = 1.1;
  if (press > .5) { const u = (t * 1.4) % 1; g.strokeStyle = 'rgba(255,243,200,' + (1 - u) * .9 + ')'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 26 + u * 46, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgba(255,248,232,.92)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.beginPath(); g.ellipse(14 * s, 34 * s, 15 * s, 22 * s, -.35, 0, TAU); g.fill(); g.beginPath(); g.ellipse(4 * s, 8 * s, 7 * s, 16 * s, -.2, 0, TAU); g.fill();
  if (label) { g.shadowBlur = 12; g.font = '700 22px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = '#fff3c8'; g.fillText(label, 0, -44); }
  g.restore();
}

/* pointer: every press and drag on the 2D overlay, in client pixels */
export function wirePointer(cv, h) {
  const ids = new Map();
  cv.addEventListener('pointerdown', e => { ids.set(e.pointerId, 1); h.down && h.down(e.clientX, e.clientY, e); }, true);
  addEventListener('pointermove', e => { if (h.move) h.move(e.clientX, e.clientY, ids.has(e.pointerId), e); }, true);
  const up = e => { if (!ids.has(e.pointerId)) return; ids.delete(e.pointerId); h.up && h.up(e.clientX, e.clientY, e); };
  addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
}

export function webgl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }

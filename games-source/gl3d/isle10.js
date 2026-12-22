/* ================= X · EMBER ISLE · tend =================
   A cove of black sand between two headlands, a ring of hearth stones, and the longest night of the year.
   Keep the fire burning and at dawn the ferry finds its way in by it.
   I   Driftwood  drag the driftwood up from the surf to the hearth before the sea takes it back
   II  Kindle     swipe fast across the hearth to strike sparks, then hold to blow and keep your breath in the gold
   III The Storm  your hand is the windbreak: stand between each gust and the flame; tap wood to feed it
   IV  Dawn       the storm is spent; sweep the scattered coals back into the hearth
   Finale: the fire climbs into a beacon and the ferry comes in out of the dawn.
   The piece is the hearth at dawn, the stack you built, its flame tinted by the driftwood you saved. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 9, ROOT = 57, LOGS = 8, STORM = 50, COALS = 18, ZS = -6.5;
const CH = [[0, 1], [8, 0], [3, 0], [10, 0]];
const TONES = [['Amber', [1, .55, .18]], ['Copper', [1, .42, .2]], ['Rose', [1, .38, .32]], ['Sea-Salt Blue', [1, .5, .2]]];
let S = null, W = null, CUR = null;
const sandH = (x, z) => (z < -4 ? (z + 4) * .12 : 0) + (Math.abs(x) > 14 ? (Math.abs(x) - 14) * .25 : 0);

function build() {
  S = makeStage({ isle: 10, fog: 0x07060a, fogD: .012, exposure: 1.25, bloom: .8, bloomR: .55, bloomT: .88, hemi: .14, hemiSky: 0x40486a, hemiGround: 0x100a08, moonI: .35, moonGlow: .25, moon: [90, 70, -300], skyHor: 0x2a1418, skyMid: 0x0e0a14, skyTop: 0x030208, stars: 1800 });
  const { scene, glowT } = S;
  /* sand: black volcanic beach sloping into the sea, headlands either side */
  const SG = new THREE.PlaneGeometry(120, 90, 120, 90); SG.rotateX(-Math.PI / 2); SG.translate(0, 0, 10); { const P = SG.attributes.position, col = []; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), hd = Math.max(0, Math.abs(x) - 11 + z * .35); const h = sandH(x, z) + (fbm(x * .4, z * .4) - .5) * .12 + hd * hd * .05 * (1 + fbm(x * .2, z * .2)); P.setY(i, h); const v = .16 + fbm(x * 1.5, z * 1.5) * .08 + Math.min(.12, hd * .02); col.push(v * 1.05, v * .95, v * .9); } SG.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); SG.computeVertexNormals(); }
  scene.add(new THREE.Mesh(SG, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .95, envMapIntensity: .15 })));
  /* pebbles and kelp on the beach */
  { const N = 260, pb = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.1, 0), new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: .8, flatShading: true }), N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), rr = rng(12); let k = 0;
    for (let i = 0; i < N; i++) { const x = (rr() - .5) * 26, z = -6 + rr() * 16; if (Math.hypot(x, z) < 2.2) continue; const s = .4 + rr() * rr() * 3; m.compose(new THREE.Vector3(x, sandH(x, z) + .02, z), q.setFromEuler(new THREE.Euler(rr() * 3, rr() * 3, rr() * 3)), new THREE.Vector3(s, s * .6, s)); pb.setMatrixAt(k++, m); } pb.count = k; scene.add(pb);
    const kelpM = new THREE.MeshStandardMaterial({ color: 0x1a2414, roughness: .9 }); for (let i = 0; i < 14; i++) { const x = (rr() - .5) * 22, z = ZS + 1 + rr() * 1.6, c = new THREE.CatmullRomCurve3([0, 1, 2, 3].map(j => new THREE.Vector3(x + j * .5, sandH(x, z) + .03, z + Math.sin(j * 2 + i) * .3))); const k2 = new THREE.Mesh(new THREE.TubeGeometry(c, 12, .04, 4), kelpM); scene.add(k2); } }
  /* headland rocks */
  const rockM = new THREE.MeshStandardMaterial({ color: 0x2a2624, roughness: .95, flatShading: true, envMapIntensity: .15 }), r = rng(4);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const v = new THREE.Vector3().fromBufferAttribute(P, k); v.multiplyScalar(1 + (r() - .5) * .45); P.setXYZ(k, v.x, v.y, v.z); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, rockM), sz = 2 + r() * 4 - i * .15; m.scale.set(sz, sz * (1.1 + r()), sz); m.position.set(s * (13 + i * 1.2 + r() * 2), sz * .5 - .8 - i * .25, -2 - i * 5 - r() * 3); m.rotation.set(r(), r() * 6, r()); scene.add(m); }
  /* the sea */
  const seaU = { t: S.U.time, fire: { value: 0 }, dawn: { value: 0 }, tint: { value: new THREE.Color(1, .55, .18) } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 300, 200, 80), new THREE.ShaderMaterial({ transparent: true, depthWrite: true, fog: false, uniforms: seaU,
    vertexShader: 'uniform float t;varying vec3 wp;varying float wv;void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);float a=sin(w.z*.55+t*1.3)*.12+sin(w.x*.3+w.z*.21-t*.9)*.08+sin(w.x*.9-t*1.7)*.03;w.y+=a;wv=a;wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform float t,fire,dawn;uniform vec3 tint;varying vec3 wp;varying float wv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float sh=(wp.z<-4.?(wp.z+4.)*.12:0.);float dep=wp.y-sh;vec3 c=mix(vec3(.006,.01,.02),vec3(.05,.07,.1),dawn)+vec3(.02,.03,.05)*wv*3.;float d=length(wp.xz);float refl=exp(-abs(wp.x)*.7)*exp(-max(0.,-wp.z-6.)*.05)*smoothstep(.35,.9,n(vec2(wp.x*3.,wp.z*1.2-t*1.5)));c+=tint*refl*fire*.25;c+=vec3(1.,.6,.4)*dawn*exp(-abs(wp.x+20.)*.02)*smoothstep(-40.,-200.,wp.z)*.35*n(vec2(wp.x*.8,wp.z*.3+t));float fo=smoothstep(.2,0.,dep)*(.5+.5*n(vec2(wp.x*1.5,wp.z*3.+t*2.)));float lap=smoothstep(.06,.0,abs(dep-.12-.06*sin(t*1.2+wp.x*.3)));c+=vec3(.55,.6,.65)*(fo*.5+lap*.35)*(.4+fire*.6+dawn);gl_FragColor=vec4(c,.97);}' }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.3, -150); scene.add(sea);
  /* hearth stones */
  const stM = new THREE.MeshStandardMaterial({ color: 0x24201e, roughness: .9, flatShading: true }), stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.24, 0), stM, 16); { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), rr = rng(2); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, s = .8 + rr() * .5; m.compose(new THREE.Vector3(Math.cos(a) * 1.5, .12, Math.sin(a) * 1.5), q.setFromEuler(new THREE.Euler(rr() * 3, rr() * 3, rr() * 3)), new THREE.Vector3(s, s * .75, s)); stones.setMatrixAt(i, m); } } scene.add(stones);
  const bed = new THREE.Mesh(new THREE.CircleGeometry(1.35, 24), new THREE.MeshStandardMaterial({ color: 0x0a0604, emissive: 0xff4a10, emissiveMap: radialTex([[0, 'rgba(255,255,255,1)'], [.5, 'rgba(160,160,160,1)'], [1, 'rgba(0,0,0,1)']]), emissiveIntensity: 0, roughness: 1 })); bed.rotation.x = -Math.PI / 2; bed.position.y = .02; scene.add(bed);
  /* driftwood: on the beach and stacked in the hearth */
  const logG = new THREE.CylinderGeometry(.11, .15, 1.7, 8); logG.rotateZ(Math.PI / 2); const logM = new THREE.MeshStandardMaterial({ color: 0x8a7c6a, roughness: .9 }), stackM = new THREE.MeshStandardMaterial({ color: 0x140e0a, roughness: .9, emissive: 0xff5010, emissiveIntensity: 0 });
  const beach = [], stack = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(logG, logM); m.visible = false; scene.add(m); beach.push(m); }
  for (let i = 0; i < LOGS + 6; i++) { const m = new THREE.Mesh(logG, stackM), a = i * 2.39996, k = i < LOGS ? 0 : 1, tilt = .75 - (i % 4) * .06; m.scale.set(.75 + (i % 3) * .08, 1, 1); m.position.set(Math.cos(a) * .42, .5 + Math.floor(i / 5) * .1, Math.sin(a) * .42); m.rotation.set(0, -a, 0); m.rotateZ(Math.PI / 2 - tilt); m.visible = false; void k; scene.add(m); stack.push(m); }
  /* the fire: GPU particles for flame, embers and smoke */
  const fireU = { t: S.U.time, fire: { value: 0 }, wind: { value: new THREE.Vector2() }, c0: { value: new THREE.Color(1, .82, .45) }, c1: { value: new THREE.Color(1, .55, .18) }, scale: { value: 400 }, beacon: { value: 0 }, salt: { value: 0 } };
  const mkP = (n, vs, fs, blend) => { const g = new THREE.BufferGeometry(), sd = new Float32Array(n * 4), r = rng(n); for (let i = 0; i < n * 4; i++) sd[i] = r(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('sd', new THREE.BufferAttribute(sd, 4)); const m = new THREE.ShaderMaterial({ uniforms: fireU, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: blend, fog: false }); const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p); return p; };
  const flame = mkP(700, 'uniform float t,fire,scale,beacon;uniform vec2 wind;attribute vec4 sd;varying float vl;varying float va;varying float vs;void main(){vs=sd.y;float rate=.9+sd.y*.8;float l=fract(t*rate+sd.x);vl=l;float H=(2.+beacon*3.2)*fire+.2;float a=sd.z*6.2832,rr=sqrt(sd.w)*(.55+fire*.35)*(1.-l*.85);vec3 p=vec3(cos(a)*rr,.25+l*l*.6*H+l*H*.55,sin(a)*rr);p.xz+=wind*l*l*2.2+vec2(sin(t*7.+sd.x*30.),cos(t*6.+sd.y*30.))*.06*l;va=fire>.02?1.:0.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=scale*(.2+fire*.28+beacon*.3)*smoothstep(0.,.18,l)*(1.-l*.55)/-mv.z;}',
    'uniform vec3 c0,c1;uniform float salt;varying float vl;varying float va;varying float vs;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float s=pow(1.-d,1.6);vec3 c=mix(c0,c1,smoothstep(.04,.35,vl));c=mix(c,vec3(.45,.05,.02),smoothstep(.45,.9,vl));c=mix(c,vec3(.15,.8,.95),salt*step(.72,vs)*smoothstep(.1,.3,vl)*.85);gl_FragColor=vec4(c*s*(1.-vl)*va*.21,1.);}', THREE.AdditiveBlending);
  const embers = mkP(140, 'uniform float t,fire,scale,beacon;uniform vec2 wind;attribute vec4 sd;varying float vl;varying float va;void main(){float l=fract(t*(.18+sd.y*.2)+sd.x);vl=l;float a=sd.z*6.2832;vec3 p=vec3(cos(a)*.4*sd.w,.4+l*(5.+beacon*10.)*(.4+fire),sin(a)*.4*sd.w);p.xz+=wind*l*6.+vec2(sin(t*1.3+sd.x*20.),cos(t*1.1+sd.w*20.))*l*1.2;va=fire>.05?1.:0.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=scale*.016*(1.+sd.w)/-mv.z;}',
    'uniform vec3 c1;varying float vl;varying float va;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;gl_FragColor=vec4(vec3(1.,.55,.18)*1.4*(1.-d)*(1.-vl*vl)*va,1.);}', THREE.AdditiveBlending);
  const smoke = mkP(160, 'uniform float t,fire,scale;uniform vec2 wind;attribute vec4 sd;varying float vl;varying float va;void main(){float l=fract(t*(.08+sd.y*.05)+sd.x);vl=l;vec3 p=vec3((sd.z-.5)*.6,1.4+l*7.,(sd.w-.5)*.6);p.xz+=wind*l*l*9.+vec2(sin(t*.4+sd.x*9.),0.)*l;va=fire>.05?1.:0.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=scale*(.6+l*2.6)/-mv.z;}',
    'varying float vl;varying float va;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;gl_FragColor=vec4(vec3(.16,.14,.15),(1.-d)*sin(vl*3.1416)*.08*va);}', THREE.NormalBlending);
  smoke.renderOrder = 4; flame.renderOrder = 5; embers.renderOrder = 6;
  const fl = new THREE.PointLight(0xff8a40, 0, 40, 2); fl.position.set(0, 2.3, 0); scene.add(fl);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff7a30, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false })); halo.position.set(0, 1.1, 0); halo.scale.setScalar(5); scene.add(halo);
  /* rain and wind */
  const RN = 1400, rnP = new Float32Array(RN * 6), rnG = new THREE.BufferGeometry(); rnG.setAttribute('position', new THREE.BufferAttribute(rnP, 3)); const rain = new THREE.LineSegments(rnG, new THREE.LineBasicMaterial({ color: 0x8090a8, transparent: true, opacity: 0, depthWrite: false, fog: false })); rain.frustumCulled = false; scene.add(rain);
  const rnS = []; { const rr = rng(6); for (let i = 0; i < RN; i++) rnS.push([rr() * 40 - 20, rr() * 14, rr() * 30 - 22, .7 + rr() * .6]); }
  const WN = 70, wnP = new Float32Array(WN * 6), wnG = new THREE.BufferGeometry(); wnG.setAttribute('position', new THREE.BufferAttribute(wnP, 3)); const wind = new THREE.LineSegments(wnG, new THREE.LineBasicMaterial({ color: 0xc8d8f0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); wind.frustumCulled = false; scene.add(wind);
  const warn = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.4, 32, 1, -.5, 1), new THREE.MeshBasicMaterial({ color: 0x9fc8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); warn.rotation.x = -Math.PI / 2; warn.position.y = .05; scene.add(warn);
  const shield = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 2.2, 24, 1, true, -.6, 1.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { t: S.U.time, a: { value: 0 } },
    vertexShader: 'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t,a;varying vec2 vu;void main(){float e=sin(vu.x*3.1416)*(1.-vu.y);float w=.6+.4*sin(vu.y*30.-t*8.+vu.x*6.);gl_FragColor=vec4(vec3(1.,.62,.3)*e*w*a*.28,1.);}' })); shield.position.y = 1.1; shield.visible = false; scene.add(shield);
  /* coals for dawn, and wood to feed in the storm */
  const coalM = new THREE.MeshStandardMaterial({ color: 0x1a0a04, emissive: 0xff4a10, emissiveIntensity: 1.6, roughness: .8 }), coals = []; for (let i = 0; i < COALS; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.13, 0), coalM); m.visible = false; scene.add(m); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff6020, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .6, fog: false })); gl.scale.setScalar(.9); m.add(gl); coals.push(m); }
  /* the ferry, for the finale and the card */
  const ferry = new THREE.Group(); { const hm = new THREE.MeshStandardMaterial({ color: 0x1a1c24, roughness: .7 }), wm = new THREE.MeshBasicMaterial({ color: 0xffc070, fog: false }); const hull = new THREE.Mesh(new THREE.BoxGeometry(7, 1.2, 2), hm); hull.position.y = .5; ferry.add(hull); const bow = new THREE.Mesh(new THREE.ConeGeometry(1, 2, 4), hm); bow.rotation.z = -Math.PI / 2; bow.rotation.x = Math.PI / 4; bow.scale.set(.6, 1, 1.4); bow.position.set(4.3, .5, 0); ferry.add(bow);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 1.6), new THREE.MeshStandardMaterial({ color: 0xe8e0d0, roughness: .6 })); cab.position.set(-.4, 1.65, 0); ferry.add(cab); for (let i = 0; i < 6; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.32, .3), wm); w.position.set(-1.8 + i * .56, 1.7, .81); ferry.add(w); }
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(.3, .35, 1, 10), new THREE.MeshStandardMaterial({ color: 0xa02020, roughness: .6 })); fn.position.set(-.8, 2.7, 0); ferry.add(fn); const ml = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xfff0c0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); ml.scale.setScalar(1.1); ml.position.set(1.2, 3.4, 0); ferry.add(ml);
    const wg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .22, fog: false })); wg.scale.set(4, 1.2, 1); wg.position.set(-.4, 1.7, 1); ferry.add(wg); }
  ferry.rotation.y = -Math.PI / 2 - .25; ferry.visible = false; scene.add(ferry);
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,240,210,1)'], [.08, 'rgba(255,200,140,.9)'], [.35, 'rgba(255,120,80,.25)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false })); sun.position.set(-60, 2, -260); sun.scale.setScalar(160); sun.renderOrder = -7; scene.add(sun);
  Object.assign(S, { sea, seaU, beach, stack, stackM, bed, flame, fireU, fl, halo, rain, rnP, rnS, RN, wind, wnP, WN, warn, shield, coals, coalM, ferry, sun });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 62 : a < .9 ? 56 : 46; S.cam.updateProjectionMatrix(); S.fireU.scale.value = h * S.pr * .9; };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__embS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__embG = G; S.setCard(false);
  W = { act: 0, actT0: 0, down: 0, px: null, py: null, gp: null, gpPrev: null, fire: 0, wind: [0, 0], stacked: 0, lost: 0, logs: [], spawnT: 1, carry: -1, spark: 0, lit: 0, breath: 0, heat: 0, zoneT: 0, over: 0,
    stormT: 0, gust: null, gustT: 3, blocks: 0, gmiss: 0, feeds: 0, fuel: [], fuelT: 5, coals: [], swept: 0, dawn: 0, outro: -1, firstMove: 0, beacon: 0, crackT: 0, sw: 0, ferryT: -1, live: null, botT: 0 };
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, toE = (px, py) => [(px - E.W / 2) / E.k, (py - E.H / 2) / E.k];
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const ground = (px, py) => { ndc.set(px / S.W * 2 - 1, -(py / S.H * 2 - 1)); ray.setFromCamera(ndc, S.cam); const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -.01) return null; const t = (.1 - o.y) / d.y; return [o.x + d.x * t, o.z + d.z * t]; };
  const popAt = (x, y, z, s, col = '#ffd9a0', big = false) => { const [px, py] = S.project(x, y, z); const [ex, ey] = toE(px, py); E.pop(s, ex, ey, col, big); };
  const tone = () => { const salt = W.stacked >= LOGS && W.lost === 0; return salt ? 3 : (E.seed >>> 3) % 3; };

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; W.gp = ground(x, y); W.gpPrev = W.gp; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger|Press|Drag/i); } press(); };
  G.pmove = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; if (W.down) W.gp = ground(x, y); };
  G.pup = () => { W.down = 0; release(); };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  function press() {
    const g = W.gp; if (!g) return;
    if (W.act === 0 && W.carry < 0) { let best = -1, bd = 1.6; W.logs.forEach((l, i) => { const d = Math.hypot(l.x - g[0], l.z - g[1]); if (d < bd) { bd = d; best = i; } }); if (best >= 0) { W.carry = best; W.logs[best].held = 1; if (A.ac && A.on) kit.thunk(A, sfx()); } }
    if (W.act === 2) { for (let i = W.fuel.length - 1; i >= 0; i--) { const f = W.fuel[i]; if (Math.hypot(f.x - g[0], f.z - g[1]) < 1.3) { W.fuel.splice(i, 1); feed(f); break; } } }
  }
  function release() {
    if (W.act === 0 && W.carry >= 0) { const l = W.logs[W.carry]; l.held = 0; W.carry = -1; if (Math.hypot(l.x, l.z) < 2.2) stackLog(l); }
  }
  function stackLog(l) { W.logs.splice(W.logs.indexOf(l), 1); S.stack[W.stacked].visible = true; W.stacked++; E.hit(160); popAt(0, 1.4, 0, W.stacked >= LOGS ? 'The hearth is built' : W.stacked + ' / ' + LOGS, '#ffd9a0', W.stacked >= LOGS); S.burst(0, .6, 0, 0xc8b8a0, 24, 2, { life: .7, size: .25, up: 1 }); if (A.ac && A.on) { kit.thunk(A, sfx()); kit.bell(A, ROOT + 12 + [0, 3, 7, 10, 12, 15, 19, 22][W.stacked % 8], sfx(), .3); } E.set(cl(W.stacked / LOGS)); }
  function feed(f) { W.feeds++; W.fire = Math.min(1.25, W.fire + .2); E.hit(90); popAt(0, 2, 0, 'Fed', '#ffd9a0'); S.burst(0, 1, 0, 0xffa040, 40, 3, { life: .8, size: .35, up: 1 }); if (A.ac && A.on) { kit.thunk(A, sfx()); A.noise(.6, .08, 900, .6); } const k = LOGS + W.feeds - 1; if (k < S.stack.length) S.stack[k].visible = true; void f; }

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.carry = -1;
    if (n === 1) { W.logs.length = 0; W.fire = 0; }
    if (n === 2) { W.fire = Math.max(W.fire, .9); W.gustT = 4; }
    if (n === 3) { W.gust = null; W.fuel.length = 0; const rr = rng(E.seed ^ 77); W.coals = []; for (let i = 0; i < COALS; i++) { const a = rr() * TAU, d = 2.6 + rr() * 5.5; W.coals.push({ x: Math.cos(a) * d, z: Math.max(-5.5, Math.sin(a) * d * .8), t: -1 }); } }
    if (E.mode !== 'play') return;
    C.say(['Driftwood is washing in. Drag each piece up to the hearth before the surf takes it back.', 'Swipe fast back and forth across the hearth to strike sparks.', 'The storm! Put your finger on the side the wind comes from, between it and the flame. Tap wood to feed the fire.', 'Dawn. Sweep each scattered coal back into the hearth.'][n], 6, 1, 2.2);
    E.hint(['Drag driftwood to the hearth.', 'Swipe to strike sparks, then hold to blow.', 'Shield the flame from each gust.', 'Sweep the coals home.'][n]);
  };

  /* music: A minor, a slow pulse like the sea */
  G.music = (n, dt, spbv) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spbv); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CH[bar % 4], root = ROOT + cr, tri = [root, root + (mi ? 3 : 4), root + 7], f = cl(W.fire);
    try {
      if (b4 === 0) { kit.bass(A, root - 24, t, spbv * 3.8, .6); kit.organ(A, tri.map(m => m - 12), t, spbv * 4, .3 + .25 * f); if (act >= 1) kit.choir(A, tri, t, spbv * 3.8, .15 + .3 * f * (act === 3 ? 1.4 : 1)); }
      if (b4 === 2 && bar % 2 === 0) A.noise(spbv * 3, .03 + (act === 2 ? .06 : 0), 500, .5);
      if (act >= 1) kit.glock(A, [tri[0], tri[2], tri[1] + 12, tri[2]][b4] + 12, t, .1 + .2 * f);
      if (act === 2) { kit.tom(A, t, b4 % 2 ? 90 : 60, .45); if (b4 === 3) kit.snare(A, t, .12); }
      if (act === 3) { if (b4 === 0) kit.kick(A, t, .35); kit.bell(A, tri[b4 % 3] + 24, t, .12 + .1 * W.dawn); }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spbv) { if (rv0 < 0) { rv0 = n; kit.choir(A, [57, 60, 64, 69], t, spbv * 8, .8); } const r = n - rv0, mel = [12, 15, 19, 24, 22, 19, 17, 15]; if (r % 2 === 0 && r < 48) kit.glock(A, 57 + mel[(r / 2) % 8], t, .4); if (r % 4 === 0 && r < 48) kit.organ(A, [45, 52, 60], t, spbv * 4, .45); }

  /* the bot plays by moving a virtual finger */
  function bot(t, dt) {
    const act = W.act; if (!W.firstMove) W.firstMove = t;
    const go = (x, z, sp = 9) => { if (!W.gp) W.gp = [x, z]; const dx = x - W.gp[0], dz = z - W.gp[1], d = Math.hypot(dx, dz), s = Math.min(d, sp * dt); W.gpPrev = W.gp; W.gp = d > 1e-3 ? [W.gp[0] + dx / d * s, W.gp[1] + dz / d * s] : W.gp; return d; };
    if (act === 0) { if (W.carry >= 0) { if (go(0, 0) < .6) { W.down = 0; release(); } } else { const l = W.logs.filter(l => l.state === 1)[0]; if (l) { if (go(l.x, l.z, 14) < .5) { W.down = 1; press(); } } } }
    if (act === 1) { if (!W.lit) { W.down = 1; W.gp = [Math.sin(t * 9) * 1.2, 0]; W.swipe = 14; } else { W.down = W.breath < .58 ? 1 : W.breath > .74 ? 0 : W.down; W.gp = [0, 0]; W.swipe = 0; } }
    if (act === 2) { if (W.fuel.length && t > W.botT) { const f = W.fuel[0]; W.gp = [f.x, f.z]; W.down = 1; press(); W.botT = t + .6; } else if (W.gust) { const a = W.gust.a; W.gp = [Math.cos(a) * 2.8, Math.sin(a) * 2.8]; W.down = 1; } }
    if (act === 3) { const c = W.coals.find(c => c.t < 0); if (c) { W.down = 1; go(c.x, c.z, 12); } }
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = Math.min(.1, dt0 * scale()), t = E.t, act = W.act;
    if (window.__embBot) bot(t, dt);
    /* the surf: driftwood washes in, and the sea takes back what is left */
    if (act === 0 && W.stacked < LOGS) { W.spawnT -= dt; const onBeach = W.logs.length; if (W.spawnT <= 0 && onBeach < 3) { W.spawnT = 2.6 + Math.random() * 1.6; const x = rnd(-8, 8); W.logs.push({ x, z: ZS - 5, tz: ZS + rnd(.6, 2.2), rot: rnd(-.6, .6), state: 0, age: 0, held: 0, mesh: null }); }
      for (let i = W.logs.length - 1; i >= 0; i--) { const l = W.logs[i]; if (l.held) { if (W.gp) { l.x = lerp(l.x, W.gp[0], Math.min(1, dt * 12)); l.z = lerp(l.z, W.gp[1], Math.min(1, dt * 12)); } continue; }
        if (l.state === 0) { l.z = lerp(l.z, l.tz, Math.min(1, dt * .9)); if (Math.abs(l.z - l.tz) < .1) l.state = 1; }
        else if (l.state === 1) { l.age += dt; if (l.age > 8.5) { l.state = 2; } }
        else { l.z -= dt * 2.4; if (l.z < ZS - 5) { W.logs.splice(i, 1); W.lost++; E.miss(); popAt(l.x, .5, ZS, 'The sea took it', '#9fb0c8'); } } }
      if (W.down && W.carry < 0 && t - (W.nagC || 0) > 7 && W.firstMove) { W.nagC = t; } }
    /* kindling */
    if (act === 1) { let sp = W.swipe || 0; if (!window.__embBot && W.down && W.gp && W.gpPrev) { const d = Math.hypot(W.gp[0] - W.gpPrev[0], W.gp[1] - W.gpPrev[1]); sp = Math.hypot(W.gp[0], W.gp[1]) < 2.4 ? d / Math.max(dt, 1e-3) : 0; W.gpPrev = W.gp; }
      if (!W.lit) { if (sp > 5) { W.spark += dt * (sp - 4) * .045; if (Math.random() < dt * 12) { S.burst(rnd(-.5, .5), .3, rnd(-.5, .5), 0xffd070, 6, 2.5, { life: .5, size: .2, up: 1 }); if (A.ac && A.on && Math.random() < .5) kit.stick(A, sfx(), .6); } if (Math.random() < dt * 2) E.hit(25); }
        if (W.spark >= 1) { W.lit = 1; W.fire = .12; E.hit(200); popAt(0, 1.2, 0, 'It caught!', '#ffd9a0', true); if (A.ac && A.on) { A.noise(1.2, .1, 1500, .5); kit.great(A, sfx(), ROOT, .4); } C.clear(); C.say('Now hold to blow on it. Keep your breath in the gold.', 4, 1); } }
      else { W.breath = cl(W.breath + (W.down ? .55 : -.7) * dt); const z = W.breath > .5 && W.breath < .82; if (z) { W.heat = cl(W.heat + dt * .065); W.zoneT += dt; if (W.zoneT > .9) { W.zoneT = 0; E.hit(40); } } if (W.breath > .9) { if (!W.over) { W.over = 1; E.miss(); popAt(0, 1.5, 0, 'Too hard!', '#9fb0c8'); } W.heat = Math.max(0, W.heat - dt * .12); } else if (W.breath < .8) W.over = 0;
        W.fire = lerp(W.fire, .12 + W.heat * .95, Math.min(1, dt * 2)); if (W.down && A.ac && A.on && Math.random() < dt * 4) A.noise(.25, .03, 700, .4); }
      E.set(cl(W.spark * .25 + W.heat * .75)); }
    /* the storm */
    if (act === 2) { W.stormT += dt; W.fire = Math.max(.1, W.fire - dt * .01); W.gustT -= dt;
      if (!W.gust && W.gustT <= 0) { const a = -Math.PI / 2 + rnd(-1.6, 1.6); W.gust = { a, t: 1.8, T: 1.8 }; if (A.ac && A.on) A.noise(1.8, .1, 600, .4); }
      if (W.gust) { W.gust.t -= dt; if (W.gust.t <= 0) { const g = W.gust, gp = W.down ? W.gp : null; let ok = false; if (gp) { const d = Math.hypot(gp[0], gp[1]); let da = Math.atan2(gp[1], gp[0]) - g.a; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; ok = d > .9 && d < 7 && Math.abs(da) < .6; }
          if (ok) { W.blocks++; E.hit(140); popAt(Math.cos(g.a) * 2.5, 1.6, Math.sin(g.a) * 2.5, W.blocks % 5 === 0 ? 'Not tonight, wind' : 'Blocked!', '#ffd9a0', W.blocks % 5 === 0); S.burst(Math.cos(g.a) * 2.5, 1.1, Math.sin(g.a) * 2.5, 0xffc080, 40, 3, { life: .6, size: .3 }); if (A.ac && A.on) kit.great(A, sfx(), ROOT - 12 + [0, 3, 7][W.blocks % 3], .3); }
          else { W.gmiss++; E.miss(); W.fire = Math.max(.1, W.fire - .2); W.sw = 1; popAt(0, 2, 0, 'The flame gutters', '#9fb0c8'); if (A.ac && A.on) A.noise(.8, .12, 300, .3); }
          W.wind = [Math.cos(g.a + Math.PI) * 1.2, Math.sin(g.a + Math.PI) * 1.2]; W.gust = null; W.gustT = 1.2 + rnd(.4, 1.6) * (1 - W.stormT / STORM * .4); } }
      W.wind = [lerp(W.wind[0], 0, dt * 1.5), lerp(W.wind[1], 0, dt * 1.5)];
      W.fuelT -= dt; if (W.fuelT <= 0 && W.fuel.length < 2) { W.fuelT = 6 + rnd(0, 3); const a = rnd(0, TAU), d = rnd(2.8, 4.2); W.fuel.push({ x: Math.cos(a) * d, z: Math.max(-4, Math.sin(a) * d), a: rnd(0, 3), t: 0 }); }
      W.fuel.forEach(f => f.t += dt);
      if (W.fire < .3 && t - (W.nagF || 0) > 8) { W.nagF = t; C.say('The fire is low. Tap the wood to feed it!', 3); }
      E.set(cl(W.stormT / STORM)); }
    /* dawn */
    if (act === 3) { W.dawn = lerp(W.dawn, .25 + .75 * W.swept / COALS, Math.min(1, dt * .8)); W.fire = lerp(W.fire, .7 + .4 * W.swept / COALS, dt);
      if (W.outro < 0) { if (W.down && W.gp) W.coals.forEach(c => { if (c.t < 0 && Math.hypot(c.x - W.gp[0], c.z - W.gp[1]) < 1.2) { c.t = 0; c.x0 = c.x; c.z0 = c.z; W.swept++; E.hit(70); if (A.ac && A.on) kit.glock(A, ROOT + 12 + [0, 3, 7, 10, 12, 15][W.swept % 6], sfx(), .3); } });
        E.set(cl(W.swept / COALS) * .85);
        if (W.swept >= COALS && W.coals.every(c => c.t > .7)) { W.outro = t; C.clear(); E.flash = .5; if (A.ac && A.on) { kit.crash(A, sfx(), .9); kit.choir(A, [57, 61, 64, 69, 73], sfx(), 8, 1); kit.bass(A, 33, sfx() + 1.5, 3, 1); kit.bass(A, 40, sfx() + 1.5, 3, .8); } E.banner('The Ferry Finds Its Way', 'by the fire you kept all night', 3.8); } }
      W.coals.forEach(c => { if (c.t >= 0 && c.t < 1) c.t += dt * 1.6; }); }
    if (W.outro > 0) { const v = t - W.outro; W.beacon = ease(cl(v / 2.5)); W.dawn = Math.min(1, W.dawn + dt * .2); E.set(.85 + .15 * cl(v / 8)); if (W.ferryT < 0) W.ferryT = t; if (v > 2 && Math.random() < dt * .8) S.firework(rnd(-20, 20), rnd(14, 24), -rnd(20, 40), [0xffd890, 0xff9a50, 0xffffff][Math.random() * 3 | 0], 2); }
    /* crackle */
    W.crackT -= dt; if (W.crackT <= 0 && W.fire > .1) { W.crackT = rnd(.08, .5) / (.5 + W.fire); if (A.ac && A.on) kit.stick(A, sfx(), .15 + W.fire * .25); if (Math.random() < .3) S.burst(rnd(-.3, .3), .8 + W.fire, rnd(-.3, .3), 0xffb050, 2, 1.5, { life: .6, size: .16, up: 1 }); }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on a piece of driftwood and drag it up the beach.' : 'Press on a piece of driftwood and drag it up the beach.', 3.5);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play' || W.outro > 0) { C.draw(g, .2); return; } const t = E.t, act = W.act;
    if (act === 0 && W.carry < 0) { const l = W.logs.find(l => l.state === 1); if (l && (!W.firstMove || t - W.actT0 < 12)) { const [px, py] = S.project(l.x, .2, l.z), [hx, hy] = S.project(0, .3, 0); const u = (t * .6) % 1; drawFinger(g, E, lerp(px, hx, ease(u)), lerp(py, hy, ease(u)), 1, t, 'DRAG'); } }
    if (act === 0) W.logs.forEach(l => { if (l.state === 1 && l.age > 5.5 && !l.held) { const [px, py] = S.project(l.x, .4, l.z), [ex, ey] = toE(px, py); g.fillStyle = hexA('#9fc8ff', .5 + .5 * Math.sin(t * 10)); g.font = '700 22px Cinzel,serif'; g.textAlign = 'center'; g.fillText('!', ex, ey - 20); } });
    if (act === 1) { const [hx, hy] = S.project(0, .3, 0), [ex, ey] = toE(hx, hy);
      if (!W.lit) { g.strokeStyle = 'rgba(255,220,150,.35)'; g.lineWidth = 6; g.beginPath(); g.arc(ex, ey + 150, 70, Math.PI, Math.PI + Math.PI * cl(W.spark)); g.stroke(); if (!W.firstMove || t - W.actT0 < 8) { const u = Math.sin(t * 6); drawFinger(g, E, hx + u * 90 * E.k, hy, 1, t, 'SWIPE'); } }
      else { const x0 = -150, y0 = ey + 160, w = 300; g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x0, y0, w, 18); g.fillStyle = 'rgba(255,210,120,.35)'; g.fillRect(x0 + w * .5, y0, w * .32, 18); g.fillStyle = W.breath > .9 ? '#ff7050' : '#ffe0a0'; g.fillRect(x0 + w * W.breath - 3, y0 - 6, 6, 30); g.font = '600 22px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,235,200,.85)'; g.fillText('BREATH', 0, y0 - 14); } }
    if (act === 2 && W.gust) { const g0 = W.gust, [px, py] = S.project(Math.cos(g0.a) * 3, .3, Math.sin(g0.a) * 3), [ex, ey] = toE(px, py); g.strokeStyle = hexA('#cfe0ff', .5 + .5 * Math.sin(t * 14)); g.lineWidth = 5; g.beginPath(); g.arc(ex, ey, 40 + 30 * g0.t / g0.T, 0, TAU); g.stroke(); if (W.blocks < 2) drawFinger(g, E, px, py, 1, t, 'SHIELD'); }
    if (act === 2) W.fuel.forEach(f => { const [px, py] = S.project(f.x, .3, f.z), [ex, ey] = toE(px, py); g.strokeStyle = hexA('#ffd9a0', .5 + .4 * Math.sin(t * 6 + f.a)); g.lineWidth = 4; g.beginPath(); g.arc(ex, ey, 34, 0, TAU); g.stroke(); if (W.feeds < 1) { g.font = '700 20px Cinzel,serif'; g.fillStyle = '#ffd9a0'; g.textAlign = 'center'; g.fillText('TAP', ex, ey - 44); } });
    if (act === 3) { const c = W.coals.find(c => c.t < 0); if (c && (!W.firstMove || t - W.actT0 < 10)) { const [px, py] = S.project(c.x, .2, c.z); drawFinger(g, E, px, py, 1, t, 'SWEEP'); } }
    C.draw(g, .62);
  };

  G.rec = () => { const r = { v: 3, st: W.stacked, lost: W.lost, ht: Math.round(W.heat * 100), bl: W.blocks, gm: W.gmiss, fd: W.feeds, co: W.swept, tone: tone(), seed: E.seed }; W.live = r; return r; };

  /* the living card: the hearth at dawn, the ferry coming in */
  let cardRec = null;
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; const tn = TONES[rec.tone || 0][1]; S.fireU.c1.value.setRGB(...tn); S.seaU.tint.value.setRGB(...tn); S.stack.forEach((m, i) => m.visible = i < Math.max(4, rec.st || 0)); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    S.fireU.scale.value = 800 * .9; apply(.9, .5, .15, 0, t, [Math.sin(t * .7) * .15, 0]); S.ferry.visible = true; S.ferry.position.set(-6.5, -.2, -30); S.ferry.rotation.y = -Math.PI / 2 - .5; S.fireU.salt.value = rec.tone === 3 ? 1 : 0;
    S.coals.forEach(m => m.visible = false); S.beach.forEach(m => m.visible = false); S.warn.material.opacity = 0; S.shield.visible = false; S.rain.material.opacity = 0; S.wind.material.opacity = 0;
    const cam = S.cam; cam.fov = 55; cam.aspect = .75; cam.position.set(2.2, 2.1, 6.2); cam.lookAt(-1.6, 1.6, -18); cam.updateProjectionMatrix();
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  /* shared look: fire, dawn, beacon */
  const nightTop = new THREE.Color(0x030208), nightMid = new THREE.Color(0x0e0a14), nightHor = new THREE.Color(0x2a1418), dTop = new THREE.Color(0x1a2a4a), dMid = new THREE.Color(0x6a5a7a), dHor = new THREE.Color(0xffa070);
  function apply(fire, dawn, beacon, storm, t, wind) {
    const fl = .82 + .18 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1) + .06 * Math.sin(t * 31);
    S.fireU.fire.value = fire; S.fireU.beacon.value = beacon; S.fireU.wind.value.set(wind[0], wind[1]);
    S.fl.intensity = (9 + beacon * 30) * fire * fl; S.halo.material.opacity = Math.min(.8, fire * .5 + beacon * .3) * fl; S.halo.scale.setScalar(4 + fire * 3 + beacon * 6); S.halo.position.y = 1.1 + beacon * 2;
    S.bed.material.emissiveIntensity = fire * .45 * fl; S.stackM.emissiveIntensity = fire * .22 * fl; S.seaU.fire.value = fire * fl; S.seaU.dawn.value = dawn;
    S.skyU.top.value.lerpColors(nightTop, dTop, dawn); S.skyU.mid.value.lerpColors(nightMid, dMid, dawn); S.skyU.hor.value.lerpColors(nightHor, dHor, dawn); S.hemi.intensity = .14 + dawn * .5; S.sun.material.opacity = sm(.3, 1, dawn); S.sun.position.y = -6 + dawn * 14; S.moon.visible = dawn < .5; S.stars.material.opacity = 1 - dawn;
    if (S.scene.fog) S.scene.fog.color.lerpColors(new THREE.Color(0x07060a), new THREE.Color(0x4a3a48), dawn);
    void storm;
  }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.resize(true); }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play', act = W.act;
    const tn = TONES[tone()][1]; S.fireU.c1.value.setRGB(...tn); S.seaU.tint.value.setRGB(...tn); S.fireU.salt.value = tone() === 3 ? 1 : 0;
    const storm = act === 2 && play ? sm(0, 3, W.stormT) * (1 - sm(STORM - 4, STORM, W.stormT)) : 0;
    W.sw = Math.max(0, W.sw - dt * 1.5); const wnd = [W.wind[0] + Math.sin(t * .8) * .1 * (1 + storm * 3), W.wind[1]];
    apply(E.mode === 'intro' ? .55 : W.fire, W.dawn, W.beacon, storm, t, wnd);
    /* camera */
    const cam = S.cam, intro = E.mode !== 'play' ? 1 : 0, fin = W.beacon, sh = W.sw * .15 + storm * .03;
    if (intro) { const a = Math.sin(t * .1) * .3; cam.position.set(Math.sin(a) * 9, 3.6, 8 + Math.cos(a)); cam.lookAt(0, 1, -6); }
    else { const zz = act === 1 ? -2 : 0; cam.position.set(rnd(-sh, sh), 6.2 + zz * .5 + fin * 1.5, 9.5 + zz + fin * 3); cam.lookAt(rnd(-sh, sh) * .5, .3 + fin * 2.5, -6 + (act === 1 ? 2 : 0) - fin * 10); }
    cam.updateMatrixWorld();
    /* driftwood */
    S.beach.forEach(m => m.visible = false); if (act === 0) W.logs.forEach((l, i) => { const m = S.beach[i]; if (!m) return; m.visible = true; const bob = l.state !== 1 && !l.held ? Math.sin(t * 2 + i) * .06 : 0; m.position.set(l.x, (l.held ? .7 : Math.max(sandH(l.x, l.z) + .1, -.2)) + bob, l.z); m.rotation.set(0, l.rot + (l.held ? Math.sin(t * 3) * .1 : 0), 0); });
    if (act === 2) W.fuel.forEach((f, i) => { const m = S.beach[i]; if (!m) return; m.visible = true; m.position.set(f.x, .12 + Math.abs(Math.sin(t * 3 + f.a)) * .05, f.z); m.rotation.set(0, f.a, 0); });
    S.stack.forEach((m, i) => { if (E.mode === 'intro') m.visible = i < 6; });
    /* rain */
    const ro = storm * .55; S.rain.material.opacity = ro; if (ro > .01) { const P = S.rnP; for (let i = 0; i < S.RN; i++) { const q = S.rnS[i]; q[1] -= dt * 18 * q[3]; if (q[1] < 0) { q[1] += 14; q[0] = rnd(-20, 20) + cam.position.x; q[2] = rnd(-22, 8); } const o = i * 6; P[o] = q[0]; P[o + 1] = q[1]; P[o + 2] = q[2]; P[o + 3] = q[0] + wnd[0] * .2 + .1; P[o + 4] = q[1] - .5; P[o + 5] = q[2] + wnd[1] * .2; } S.rain.geometry.attributes.position.needsUpdate = true; }
    /* the gust: streaks from its side, the warning arc, and your shield */
    const g0 = play && act === 2 ? W.gust : null; S.wind.material.opacity = g0 ? .55 * (1 - g0.t / g0.T) + .1 : Math.max(0, S.wind.material.opacity - dt * 2);
    if (g0) { const P = S.wnP, ux = Math.cos(g0.a), uz = Math.sin(g0.a), px = -uz, pz = ux, f = 1 - g0.t / g0.T; for (let i = 0; i < S.WN; i++) { const s = ((i * .618) % 1 - .5) * 6, d = 14 - f * 11 + (i % 7) * .9, y = .3 + (i % 5) * .35, L = .9 + (i % 3) * .5; const o = i * 6; P[o] = ux * d + px * s; P[o + 1] = y; P[o + 2] = uz * d + pz * s; P[o + 3] = ux * (d - L) + px * s; P[o + 4] = y; P[o + 5] = uz * (d - L) + pz * s; } S.wind.geometry.attributes.position.needsUpdate = true; S.warn.rotation.z = -g0.a; S.warn.material.opacity = .25 + .35 * Math.abs(Math.sin(t * 10)); }
    else S.warn.material.opacity = 0;
    const shOn = play && act === 2 && W.down && W.gp && Math.hypot(W.gp[0], W.gp[1]) > .9; S.shield.visible = !!shOn; if (shOn) { S.shield.rotation.y = -Math.atan2(W.gp[1], W.gp[0]) + Math.PI / 2; S.shield.material.uniforms.a.value = 1; }
    /* coals */
    S.coals.forEach((m, i) => { const c = W.coals[i]; m.visible = !!c && act === 3 && play && c.t < 1; if (!m.visible) return; if (c.t < 0) m.position.set(c.x, .1, c.z); else { const u = ease(cl(c.t)); m.position.set(lerp(c.x0, 0, u), .1 + Math.sin(u * Math.PI) * 1.4, lerp(c.z0, 0, u)); } });
    S.coalM.emissiveIntensity = 1.2 + .5 * Math.sin(t * 3);
    /* the ferry comes in */
    S.ferry.visible = W.ferryT > 0; if (W.ferryT > 0) { const v = E.t - W.ferryT; S.ferry.position.set(-30 + v * 1.6, -.2 + Math.sin(t) * .08, -70 + v * 2.2); S.ferry.rotation.y = -Math.PI / 2 - .6; }
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const FIRE = ['Hearth', 'Beacon', 'Watchfire', 'Ember', 'Longest Night', 'Driftwood Fire'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 10) ^ 0xe3b) >>> 0), pick = a => a[Math.floor(r() * a.length)], tn = TONES[rec.tone || 0][0];
  const T = [() => 'The ' + tn + ' ' + pick(FIRE) + ' of Ember Isle', () => 'A ' + pick(FIRE) + ' Kept Until Dawn', () => 'The ' + pick(FIRE) + ' That Brought the Ferry Home'];
  if ((rec.tone || 0) === 3) T.push(() => 'The Sea-Salt Flame, Every Piece of Driftwood Saved');
  if ((rec.bl || 0) >= 16 && (rec.gm || 0) === 0) T.push(() => 'The ' + pick(FIRE) + ' No Wind Could Touch');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[10] = { ok: webgl(), make, nameOf };

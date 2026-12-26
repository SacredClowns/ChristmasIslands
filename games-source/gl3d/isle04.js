/* ================= IV · RIBBON STRAND · satin on a moonlit shore =================
   Ribbons wash in with the tide. You draw one with your finger and it lies down on the sand like real satin.
   I   Thread the Rings   draw one ribbon from the spool through nine hoops, in order
   II  The Tide           the hoops ride the surf; thread them while the tide is out, or the sea takes your ribbon
   III Knots              circle each driftwood post once, all the way round, and the ribbon wraps it in a knot
   IV  The Bow            loop the left peg, loop the right, pull down through the middle;
                          then the whole island wraps itself in your ribbons and a great bow blooms on the hill
   The piece is the island as a gift: your own ribbons laid across it, banded and bowed, under the moon. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl, firGeo } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 3, RINGS = 9, TRINGS = 8, POSTS = 6, ROOT = 65, CHORDS = [[0, 0], [9, 1], [5, 0], [7, 0]], PEN = [0, 2, 4, 7, 9];
const TONES = [[0xb01c34, 0xff8fa0], [0xc8a040, 0xfff0c0], [0x1f7a4c, 0x9fe8bf], [0xb8bfdc, 0xffffff]];
const TONE_NAMES = ['Crimson', 'Gold', 'Evergreen', 'Silver'];
let S = null, W = null, CUR = null;

/* the island: a dune plateau with a hill at the back and a beach falling to the sea in front */
const IC = -8;
function H(x, z) { const r = Math.hypot(x, z - IC); return .45 + 2.4 * Math.exp(-(r * r) / 20) + (fbm(x * .22 + 3, z * .22) - .5) * .5 * (1 - sm(9, 12.5, r)) - 1.35 * sm(12, 17.5, r) - 1.2 * sm(18, 26, r); }

function stripMesh(maxN, mat) { /* a flat ribbon strip: two vertices per point */
  const g = new THREE.BufferGeometry(), P = new Float32Array(maxN * 6), N = new Float32Array(maxN * 6), U = new Float32Array(maxN * 4), idx = [];
  for (let i = 0; i < maxN - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(idx); g.setDrawRange(0, 0);
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; return { m, g, P, N, U, maxN };
}
/* lay a strip along points [{x,y,z}], half-width hw, twisting like satin */
function layStrip(st, pts, hw, tw0 = 0, n = pts.length) {
  n = Math.min(n, st.maxN); const { P, N, U } = st; let s = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], p = pts[i]; let tx = b.x - a.x, ty = b.y - a.y, tz = b.z - a.z; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    if (i) s += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
    let sx = -tz, sz = tx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl; /* side vector on the ground */
    const tw = Math.sin(s * .45 + tw0) * .55, c = Math.cos(tw), si = Math.sin(tw), w = hw * (i === 0 || i === n - 1 ? .6 : 1);
    const wx = sx * c, wy = si, wz = sz * c; P.set([p.x - wx * w, p.y - wy * w, p.z - wz * w, p.x + wx * w, p.y + wy * w, p.z + wz * w], i * 6);
    const nx = -sx * si, ny = c, nz = -sz * si; N.set([nx, ny, nz, nx, ny, nz], i * 6); U.set([s * .5, 0, s * .5, 1], i * 4);
  }
  st.g.attributes.position.needsUpdate = st.g.attributes.normal.needsUpdate = st.g.attributes.uv.needsUpdate = true; st.g.setDrawRange(0, Math.max(0, n - 1) * 6);
}
const satin = (tone, emi = .06) => new THREE.MeshPhysicalMaterial({ color: TONES[tone][0], roughness: .36, metalness: .05, sheen: 1, sheenRoughness: .28, sheenColor: new THREE.Color(TONES[tone][1]), emissive: TONES[tone][0], emissiveIntensity: emi, side: THREE.DoubleSide, envMapIntensity: .55 });

function bowGroup(tone) { /* two loops, two tails, a knot: flattened tubes so they read as satin */
  const g = new THREE.Group(), m = satin(tone, .12), V = (x, y) => new THREE.Vector3(x, y, 0);
  const loop = sgn => new THREE.CatmullRomCurve3([V(0, 0), V(sgn * .5, .45), V(sgn * 1.25, .75), V(sgn * 1.7, .45), V(sgn * 1.55, -.1), V(sgn * .9, -.15), V(sgn * .2, -.02), V(0, 0)], true);
  const tail = sgn => new THREE.CatmullRomCurve3([V(0, 0), V(sgn * .35, -.6), V(sgn * .55, -1.2), V(sgn * .5, -1.8), V(sgn * .85, -2.3)]);
  for (const sgn of [-1, 1]) { const a = new THREE.Mesh(new THREE.TubeGeometry(loop(sgn), 60, .2, 8, true), m); a.scale.z = .32; g.add(a); const b = new THREE.Mesh(new THREE.TubeGeometry(tail(sgn), 30, .19, 8, false), m); b.scale.z = .3; g.add(b); }
  const k = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), m); k.scale.set(1, 1.1, .6); g.add(k); return g;
}

function build() {
  S = makeStage({ isle: 4, fog: 0x0c0820, fogD: .018, exposure: 1.7, bloom: .6, bloomR: .45, bloomT: 1.0, hemi: .36, hemiSky: 0x8a6ab8, moonI: .75, moon: [-170, 130, -280], moonGlow: .12, skyHor: 0x1a0c2a, skyMid: 0x0a0620, skyTop: 0x020108, stars: 2400 });
  const { scene } = S, glowT = S.glowT;

  /* terrain with sand, snow on the dunes, wet sand at the waterline */
  const TN = 150, tg = new THREE.PlaneGeometry(64, 64, TN, TN); tg.rotateX(-Math.PI / 2); tg.translate(0, 0, -6);
  const P = tg.attributes.position, col = new Float32Array(P.count * 3), sand = new THREE.Color(0x70546a), wet = new THREE.Color(0x2a1e36), snow = new THREE.Color(0xb8bee0), grass = new THREE.Color(0x1c2a2c), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = H(x, z); P.setY(i, y); const r = Math.hypot(x, z - IC), sn = sm(.62, .8, fbm(x * .35, z * .35 + 7) + (y - .45) * .25) * (1 - sm(11, 12.5, r));
    c.copy(sand).lerp(grass, sm(4, 7, 9 - r) * .5).lerp(snow, sn).lerp(wet, sm(.25, -.1, y)).multiplyScalar(.8 + .4 * fbm(x * 1.7 + 3, z * 1.7) + .12 * Math.sin((x + z * .6) * 2.4 + fbm(x * .3, z * .3) * 6)); col.set([c.r, c.g, c.b], i * 3); }
  tg.setAttribute('color', new THREE.BufferAttribute(col, 3)); tg.computeVertexNormals();
  const ground = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, envMapIntensity: .3 })); scene.add(ground);

  /* the sea, whose level is the tide */
  const seaM = new THREE.ShaderMaterial({ fog: true, transparent: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, md: { value: new THREE.Vector3(-170, 130, -280).normalize() } }]),
    vertexShader: '#include <fog_pars_vertex>\nvarying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: '#include <fog_pars_fragment>\nuniform float t;uniform vec3 md;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
      'void main(){vec2 q=wp.xz;float dd=length(cameraPosition-wp);float rip=n(q*.9+vec2(t*.15,t*.4))*.6+n(q*2.6-vec2(t*.3,t*.7))*.4;rip=mix(rip,.5,smoothstep(14.,60.,dd));vec3 c=mix(vec3(.012,.01,.04),vec3(.03,.025,.07),rip);vec3 v=normalize(cameraPosition-wp);vec3 r=reflect(-v,vec3(0.,1.,0.));float g=pow(max(0.,dot(r,md)),90.)*pow(rip,3.)*1.4;c+=vec3(1.,.85,.9)*g*(1.-smoothstep(30.,120.,dd)*.7);float sp=step(.996,h(floor(q*14.)+floor(t*4.)))*rip*(1.-smoothstep(10.,40.,dd));c+=vec3(1.,.8,.9)*sp*.35;gl_FragColor=vec4(c,.94);\n#include <fog_fragment>\n}' });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 500, 1, 1), seaM); sea.rotation.x = -Math.PI / 2; scene.add(sea);
  /* surf: a foam line traced around the island where the sea meets the sand */
  const FN = 180, foamG = new THREE.BufferGeometry(), fP = new Float32Array(FN * 2 * 3), fA = new Float32Array(FN * 2), fi = []; for (let i = 0; i < FN; i++) { const a = i * 2, b = ((i + 1) % FN) * 2; fi.push(a, a + 1, b, a + 1, b + 1, b); }
  foamG.setAttribute('position', new THREE.BufferAttribute(fP, 3)); foamG.setAttribute('a', new THREE.BufferAttribute(fA, 1)); foamG.setIndex(fi);
  const foam = new THREE.Mesh(foamG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'attribute float a;varying float va;void main(){va=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float va;void main(){gl_FragColor=vec4(vec3(.75,.68,.8)*va,1.);}' }));
  foam.frustumCulled = false; scene.add(foam);

  /* the hill: pines with snow, a cottage with a lit window */
  const pineM = new THREE.MeshStandardMaterial({ color: 0x163024, roughness: .9, envMapIntensity: .3 }), snowM = new THREE.MeshStandardMaterial({ color: 0xb8c0dc, roughness: .9, envMapIntensity: .3 }), trunkM = new THREE.MeshStandardMaterial({ color: 0x2a1a14, roughness: 1 });
  const pr = rng(404); for (let i = 0; i < 22; i++) { const a = pr() * TAU, r = 3 + pr() * 6.5, x = Math.cos(a) * r, z = IC + Math.sin(a) * r * .8; if (z > -1.5) continue; const s = .6 + pr() * .7, g = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, .5, 5), trunkM); tr.position.y = .25; g.add(tr);
    for (let k = 0; k < 3; k++) { const cn = new THREE.Mesh(firGeo(.75 - k * .18, .9, 7), pineM); cn.position.y = .7 + k * .45; g.add(cn); const sc = new THREE.Mesh(firGeo(.42 - k * .1, .3, 7, .25), snowM); sc.position.y = .98 + k * .45; g.add(sc); }
    g.scale.setScalar(s); g.position.set(x, H(x, z) - .05, z); scene.add(g); }
  const hut = new THREE.Group(), wallM = new THREE.MeshStandardMaterial({ color: 0x4a3440, roughness: .9 }), roofM = new THREE.MeshStandardMaterial({ color: 0xb8bcd6, roughness: .9, envMapIntensity: .3 });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 1.2), wallM); wall.position.y = .5; hut.add(wall); const roof = new THREE.Mesh(new THREE.ConeGeometry(1.35, .8, 4), roofM); roof.position.y = 1.4; roof.rotation.y = Math.PI / 4; hut.add(roof);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(.36, .36), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.4, .7), toneMapped: false })); win.position.set(0, .55, .61); hut.add(win);
  const hutL = new THREE.PointLight(0xffa860, 6, 8, 1.6); hutL.position.set(0, .6, 1.2); hut.add(hutL); hut.position.set(2.6, H(2.6, IC + 1.5), IC + 1.5); hut.rotation.y = -.35; scene.add(hut);

  /* washed-up gifts on the beach */
  const GN = 12, gift = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .6, envMapIntensity: .4 }), GN), gRib = new THREE.InstancedMesh(new THREE.BoxGeometry(1.04, 1.04, .2), new THREE.MeshStandardMaterial({ color: 0xffe0a0, roughness: .4, emissive: 0x3a2a10, envMapIntensity: .6 }), GN * 2);
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), gr = rng(77); let k = 0;
    for (let i = 0; i < GN; i++) { const a = -Math.PI * .1 - gr() * Math.PI * .8 + (gr() < .5 ? Math.PI : 0), r = 13 + gr() * 1.5, x = Math.cos(a) * r, z = IC + Math.sin(a) * r, s = .35 + gr() * .35; e.set(0, gr() * TAU, (gr() - .5) * .3); q.setFromEuler(e);
      const p = new THREE.Vector3(x, H(x, z) + s * .4, z), sc = new THREE.Vector3(s, s * .8, s); gift.setMatrixAt(i, m.compose(p, q, sc)); gift.setColorAt(i, new THREE.Color([0x2a4a8a, 0x8a2a48, 0x2f6a4a, 0x6a2a6a][i % 4]));
      gRib.setMatrixAt(k++, m.compose(p, q, sc)); const q2 = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)); gRib.setMatrixAt(k++, m.compose(p, q2, sc)); } }
  scene.add(gift, gRib);

  /* spools, hoops, posts, pegs */
  const spool = new THREE.Group(); { const wm = new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: .7 }); for (const y of [.05, .55]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .08, 20), wm); d.position.y = y; spool.add(d); } const core = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .45, 20), satin(0)); core.position.y = .3; spool.add(core); spool.userData.core = core;
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffb0c8, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .35 })); h.scale.setScalar(2.4); h.position.y = .4; spool.add(h); spool.userData.h = h; } scene.add(spool);
  const hoopM = () => new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, .6), toneMapped: false, transparent: true });
  const hoops = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(), t = new THREE.Mesh(new THREE.TorusGeometry(.8, .055, 8, 40), hoopM()); g.add(t);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffc0a0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .2 })); h.scale.setScalar(2.6); g.add(h); g.visible = false; scene.add(g); hoops.push({ g, t, h }); }
  const driftM = new THREE.MeshStandardMaterial({ color: 0x6a5a58, roughness: .95, envMapIntensity: .3 });
  const posts = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 1.5, 7), driftM); p.position.y = .55; p.rotation.z = (i % 2 ? .08 : -.06); g.add(p);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 6), driftM); cap.position.y = 1.3; g.add(cap); g.visible = false; scene.add(g); posts.push({ g, knot: null }); }

  /* the strokes you draw: one strip per act, plus the finale bands */
  const strips = []; for (let i = 0; i < 4; i++) { const st = stripMesh(1400, satin(i)); scene.add(st.m); strips.push(st); }
  const bands = []; for (let i = 0; i < 2; i++) { const st = stripMesh(200, satin(0, .1)); scene.add(st.m); bands.push(st); }
  const bow = bowGroup(0); bow.visible = false; scene.add(bow);
  /* fairy lights strung along the bands once the island is wrapped */
  const FL = 140, flP = new Float32Array(FL * 3), flG = new THREE.BufferGeometry(); flG.setAttribute('position', new THREE.BufferAttribute(flP, 3)); flG.setDrawRange(0, 0);
  const fairy = new THREE.Points(flG, new THREE.PointsMaterial({ size: 1.1, map: glowT, color: new THREE.Color(1.8, 1.25, .6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); fairy.frustumCulled = false; scene.add(fairy);
  const bowGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff7090, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); bowGlow.scale.setScalar(9); scene.add(bowGlow);
  /* the tip of your ribbon */
  const tip = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,255,255,1)'], [.2, 'rgba(255,190,210,.8)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); tip.scale.setScalar(1.1); scene.add(tip);
  /* drifting snow */
  const SN = 700, snP = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) snP.set([rnd(-20, 20), rnd(0, 18), rnd(-26, 14)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snowP = new THREE.Points(snG, new THREE.PointsMaterial({ size: .08, color: 0xf0e4ff, transparent: true, opacity: .7, depthWrite: false, map: glowT })); snowP.frustumCulled = false; scene.add(snowP);
  /* aurora, pink and gold, that opens for the finale */
  const aurM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { t: S.U.time, a: { value: .15 } },
    vertexShader: 'uniform float t;varying vec2 vu;void main(){vu=uv;vec3 p=position;p.z+=sin(p.x*.05+t*.3)*6.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float t,a;varying vec2 vu;float h(float x){return fract(sin(x*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){float x=vu.x*36.;float rays=n(x+t*.4)*.6+n(x*2.1-t*.7)*.4;float body=smoothstep(0.,.3,vu.y)*smoothstep(1.,.4,vu.y)*smoothstep(0.,.15,vu.x)*smoothstep(1.,.85,vu.x);vec3 c=mix(vec3(1.,.35,.6),vec3(1.,.8,.4),vu.y);gl_FragColor=vec4(c*body*(.3+rays)*a,1.);}' });
  const aur = new THREE.Mesh(new THREE.PlaneGeometry(240, 50, 60, 1), aurM); aur.position.set(0, 42, -120); scene.add(aur);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.9), hit = new THREE.Vector3();
  const aimAt = (cx, cy) => { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, S.cam); return ray.ray.intersectPlane(pl, hit) ? hit.clone() : null; };

  Object.assign(S, { seaM, sea, foam, fP, fA, FN, spool, hoops, posts, strips, bands, bow, bowGlow, fairy, flP, FL, tip, snowP, snP, SN, aurM, aur, gift, aimAt, hutL });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 58 : a < .9 ? 52 : 44; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: () => CUR && CUR.pup() });
  window.__ribS = S;
}

/* the play area fits the screen: narrower on a phone */
const XW = () => S && S.W / S.H < .7 ? 3.9 : 6;
const Z0 = -3.6, Z1 = 5.6;

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__ribG = G; S.setCard(false);
  const r0 = rng(E.seed);
  W = { r: r0, act: 0, actT0: 0, down: 0, px: null, py: null, tipX: 0, tipZ: 0, tipOn: 0, strokes: [[], [], [], []], thr: [], next: 0, hoops: [], posts: [], tied: 0, cuts: 0, thrIdx: 0,
    sea: -.3, tideT: 0, circ: 0, circP: -1, circA: null, step: 0, pulled: 0, outro: -1, firstMove: 0, nudge: 0, camT: 0, wrapK: 0, bowK: 0, shk: 0, rings: 0, botA: 0, live: null };
  S.hoops.forEach(h => h.g.visible = false); S.posts.forEach(p => { p.g.visible = false; if (p.knot) { S.scene.remove(p.knot); p.knot = null; } }); S.strips.forEach(st => st.g.setDrawRange(0, 0)); S.bands.forEach(st => st.g.setDrawRange(0, 0)); S.bow.visible = false; S.bowGlow.material.opacity = 0; S.aurM.uniforms.a.value = .15;
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };
  const note = (deg, v = .7, oct = 12) => { if (!A.ac || !A.on) return; deg = ((deg % 10) + 10) % 10; kit.glock(A, ROOT + oct + PEN[deg % 5] + Math.floor(deg / 5) * 12, sfx(), v); };
  const spoolAt = [[-XW() + .6, 5], [XW() - .6, -2.8], [-XW() + .6, -3], [0, -3.2]];
  const stroke = () => W.strokes[W.act];
  const endPt = () => { const s = stroke(); return s.length ? s[s.length - 1] : null; };

  /* layouts for each act, from the island's seed */
  function layout(n) {
    const xw = XW(), r = W.r;
    if (n === 0) { W.hoops = []; for (let i = 0; i < RINGS; i++) { const z = 4.6 - i * (8.4 / (RINGS - 1)), x = (i % 2 ? 1 : -1) * (1 + r() * (xw - 1.9)); W.hoops.push({ x, z, by: 0, done: 0 }); } }
    if (n === 1) { W.hoops = []; for (let i = 0; i < TRINGS; i++) { const x = (xw - 1) - i * (2 * (xw - 1) / (TRINGS - 1)), z = 3.2 + (i % 2) * 1.5 + r() * .5; W.hoops.push({ x, z, by: 0, done: 0, tide: 1 }); } }
    if (n === 2) { W.posts = []; const pts = [[-.55, .5], [.5, -.1], [-.45, -.55], [.55, .75], [0, .1], [.45, -.6]]; for (let i = 0; i < POSTS; i++) W.posts.push({ x: pts[i][0] * xw * 1.25 + (r() - .5) * .6, z: lerp(Z0 + .6, Z1 - .8, (pts[i][1] + .6) / 1.4), done: 0 }); }
    if (n === 3) { W.posts = [{ x: -xw * .5, z: 0, done: 0, peg: 1 }, { x: xw * .5, z: 0, done: 0, peg: 1 }]; }
    S.hoops.forEach((h, i) => { const o = W.hoops[i]; h.g.visible = !!o && n < 2; if (o) { const nx = W.hoops[i + 1] || o, pv = W.hoops[i - 1] || { x: spoolAt[n][0], z: spoolAt[n][1] }; h.g.rotation.y = Math.atan2(nx.x - pv.x, nx.z - pv.z); h.t.material.color.setRGB(1.5, 1.05, .6); } });
    S.posts.forEach((p, i) => { const o = W.posts[i]; p.g.visible = !!o && n >= 2; if (o) p.g.position.set(o.x, H(o.x, o.z) - .2, o.z); });
    const sp = spoolAt[n]; S.spool.position.set(sp[0], H(sp[0], sp[1]), sp[1]); S.spool.userData.core.material = S.strips[n].m.material;
  }

  G.pdown = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; const a = S.aimAt(x, y); if (!a) return; const e = endPt(), sp = spoolAt[W.act];
    const near = e ? Math.hypot(a.x - e.x, a.z - e.z) < 2.2 : Math.hypot(a.x - sp[0], a.z - sp[1]) < 2.4;
    if (!near) { W.nudge = E.t; if (!e) C.say('Start at the spool. Press on it and draw.', 2.4); else C.say('Pick the ribbon up where it ends, at the glowing tip.', 2.4); return; }
    W.down = 1; if (!e) { stroke().push({ x: sp[0], z: sp[1], y: H(sp[0], sp[1]) + .45 }); W.tipX = sp[0]; W.tipZ = sp[1]; } else { W.tipX = e.x; W.tipZ = e.z; }
    if (!W.firstMove) { W.firstMove = E.t; C.clear(/spool|finger/i); } };
  G.pmove = (x, y, d) => { if (!G.live()) return; W.px = x; W.py = y; };
  G.pup = () => { W.down = 0; };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); W.down = 0; W.thr = W.thr.filter(q => q.keep); W.next = 0; W.step = 0; W.circ = 0; W.circP = -1; W.thrIdx = 0; W.tideT = 0; layout(n);
    if (E.mode !== 'play') return;
    C.say(['Press on the spool and draw your ribbon through the glowing hoops, in order.', 'The tide is coming. Thread the hoops while the sea is out, or it takes your ribbon.', 'Circle each driftwood post once, all the way round, to tie a knot.', 'Now the bow. Loop the left peg, loop the right, then pull straight down.'][n], 6, 1, 2.2);
    E.hint(['Thread nine hoops in order.', 'Thread the hoops between the waves.', 'Tie a knot on all six posts.', 'Loop left, loop right, pull down.'][n]);
  };

  /* music: a waltzing 4/4 in F that adds waves, harp and choir */
  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spb); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b4 = n % 4, bar = Math.floor(n / 4), act = W.act, [cr, mi] = CHORDS[bar % 4], root = ROOT + cr - 12, tri = [root, root + (mi ? 3 : 4), root + 7];
    try {
      if (b4 === 0) { kit.bass(A, root - 12, t, spb * 3.6, .8); kit.organ(A, tri, t, spb * 4, act === 0 ? .45 : .6); }
      const arp = [tri[0] + 12, tri[2] + 12, tri[1] + 12, tri[2] + 12]; kit.glock(A, arp[b4] + (bar % 2 && b4 === 3 ? 2 : 0), t, .38);
      if (act >= 1 && b4 === 0 && A.noise) A.noise(spb * 3.5, .025, 500, .4);
      if (act >= 2) { kit.glock(A, tri[(b4 + 1) % 3] + 24, t + spb * .5, .22); if (b4 === 2) kit.sleigh(A, t, .5); }
      if (act === 3) { if (b4 === 0) kit.kick(A, t, .45); if (b4 === 2) kit.snare(A, t, .16); if (b4 === 0 && bar % 2 === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 7.5, W.outro > 0 ? 1 : .5); }
      if (W.outro > 0 && b4 === 0) kit.crash(A, t, .45);
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [65, 69, 72, 77], t, spb * 8, .8); } const r = n - rv0, mel = [12, 16, 19, 24, 21, 19, 16, 14]; if (r % 2 === 0 && r < 48) kit.glock(A, 65 + mel[(r / 2) % 8], t, .5); if (r % 4 === 0 && r < 48) kit.organ(A, [53, 60, 69], t, spb * 4, .5); }

  function target() { /* what the ribbon is trying to reach next */
    if (W.act < 2) { const h = W.hoops[W.next]; return h ? [h.x, h.z] : null; }
    if (W.act === 2) { let best = null, bd = 1e9; const e = endPt() || { x: spoolAt[2][0], z: spoolAt[2][1] }; for (const p of W.posts) if (!p.done) { const d = Math.hypot(p.x - e.x, p.z - e.z); if (d < bd) { bd = d; best = p; } } return best ? [best.x, best.z] : null; }
    if (W.act === 3) { if (W.step < 2) { const p = W.posts[W.step]; return [p.x, p.z]; } return [0, Z1 - .2]; }
    return null;
  }
  function bot() {
    if (!window.__ribBot) return null; const e = endPt(), sp = spoolAt[W.act];
    if (!e) { W.down = 1; stroke().push({ x: sp[0], z: sp[1], y: H(sp[0], sp[1]) + .45 }); W.tipX = sp[0]; W.tipZ = sp[1]; if (!W.firstMove) W.firstMove = E.t; }
    W.down = 1; const tg = target(); if (!tg) return null;
    if (W.act === 1) { const h = W.hoops[W.next], wet = H(h.x, h.z) < W.sea + .35, rising = Math.sin(W.tideT * .55) > -.2; if (wet || (rising && H(h.x, h.z) < .2)) return [tg[0], Math.min(W.tipZ, 1.6)]; return [tg[0], tg[1] - .2]; }
    if (W.act === 2 || (W.act === 3 && W.step < 2)) { const d = Math.hypot(W.tipX - tg[0], W.tipZ - tg[1]); if (d > 1.6) { W.botA = Math.atan2(W.tipZ - tg[1], W.tipX - tg[0]); return [tg[0] + Math.cos(W.botA) * 1.1, tg[1] + Math.sin(W.botA) * 1.1]; } W.botA += .09 * scale(); return [tg[0] + Math.cos(W.botA) * 1.1, tg[1] + Math.sin(W.botA) * 1.1]; }
    if (W.act === 3 && W.step === 2) return W.tipZ < 1.2 && !W.pullArm ? [0, 1] : [0, Z1];
    return tg;
  }
  const threadHoop = (h, i) => { h.done = 1; W.next++; W.rings++; W.thr.push({ x: h.x, z: h.z, keep: 1 }); W.thrIdx = stroke().length; E.hit(200); note(W.rings + 1, .8); note(W.rings + 3, .45);
    const hy = (h.tide ? Math.max(H(h.x, h.z), W.sea) : H(h.x, h.z)) + 1; S.burst(h.x, hy, h.z, 0xffb0c8, 60, 3, { life: 1, size: .14, white: 1, grav: -1 }); S.hoops[i].t.material.color.setRGB(1.2, .5, .7);
    const goal = W.act === 0 ? RINGS : TRINGS; popAt(h.x, hy + 1, h.z, W.next >= goal ? (W.act === 0 ? 'Nine hoops threaded!' : 'Through the tide!') : W.next + ' of ' + goal, '#ffd0dc', W.next >= goal); E.set(cl(W.next / goal));
    if (W.act === 0 && W.next === 1) C.say('Lovely. Keep the ribbon flowing to the next hoop. You can lift your finger and pick it up again.', 3.4); };
  const tie = (p, i) => { p.done = 1; W.tied++; E.hit(320); W.circ = 0; W.circP = -1; if (A.ac && A.on) { kit.bell(A, ROOT + PEN[W.tied % 5] + (W.act === 3 ? 12 : 0), sfx(), .8); kit.glock(A, ROOT + 12 + PEN[(W.tied + 2) % 5], sfx() + .08, .5); }
    const tone = W.act, hel = []; for (let k = 0; k <= 60; k++) { const u = k / 60, a = u * TAU * 3; hel.push(new THREE.Vector3(Math.cos(a) * .24, .35 + u * .7, Math.sin(a) * .24)); }
    const kn = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel), 90, .06, 6, false), S.strips[tone].m.material); const bw = bowGroup(tone); bw.scale.setScalar(.22); bw.position.y = 1.08; bw.rotation.y = rnd(-.4, .4);
    const g = new THREE.Group(); g.add(kn, bw); g.position.copy(S.posts[i].g.position); S.scene.add(g); if (S.posts[i].knot) S.scene.remove(S.posts[i].knot); S.posts[i].knot = g;
    S.burst(p.x, H(p.x, p.z) + 1, p.z, TONES[tone][1], 70, 3, { life: 1.1, size: .14, white: 1, grav: -1.5 });
    if (W.act === 2) { popAt(p.x, 1.8, p.z, W.tied >= POSTS ? 'Six knots tied!' : 'Knot ' + W.tied + ' of ' + POSTS, '#bff0d0', W.tied >= POSTS); E.set(cl(W.tied / POSTS)); if (W.tied === 1) C.say('Tied. The ribbon remembers. Now the next post.', 3); } };

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act, bt = bot();
    /* tide */
    W.tideT += dt; W.sea = act === 1 ? -.35 + .75 * (.5 + .5 * Math.sin(W.tideT * .55 - 1.2)) : lerp(W.sea, -.32, dt);
    /* the tip follows your finger */
    if (W.down && (bt || W.px != null)) {
      let ax, az; if (bt) { ax = bt[0]; az = bt[1]; } else { const a = S.aimAt(W.px, W.py); if (!a) return; ax = a.x; az = a.z; }
      ax = cl(ax, -XW() - .4, XW() + .4); az = cl(az, Z0 - .6, Z1 + .5);
      const k = 1 - Math.pow(.0005, dt), nx = lerp(W.tipX, ax, k), nz = lerp(W.tipZ, az, k), s = stroke(), e = s[s.length - 1];
      const sp = Math.hypot(nx - W.tipX, nz - W.tipZ) / Math.max(dt, 1e-3); W.tipX = nx; W.tipZ = nz;
      if (e && Math.hypot(nx - e.x, nz - e.z) > .14 && s.length < 1390) { s.push({ x: nx, z: nz, y: H(nx, nz) + .9 }); if (A.ac && A.on && s.length % 9 === 0) A.noise(.12, .012 + Math.min(.02, sp * .002), 2400, .8); }
    }
    const s = stroke(), e = s[s.length - 1];
    /* act I and II: hoops */
    if (act < 2) { for (let i = 0; i < W.hoops.length; i++) { const h = W.hoops[i]; h.by = h.tide ? Math.max(H(h.x, h.z), W.sea + Math.sin(t * 2 + i) * .08) : H(h.x, h.z); }
      const h = W.hoops[W.next]; if (h && e && W.down && Math.hypot(e.x - h.x, e.z - h.z) < .72) threadHoop(h, W.next);
      if (act === 1 && e && s.length > W.thrIdx + 2) { let wet = 0; for (let k = Math.max(W.thrIdx, s.length - 5); k < s.length; k++) if (H(s[k].x, s[k].z) < W.sea + .04) wet = 1;
        if (wet) { const keep = Math.max(W.thrIdx, s.length - 40, 1); const c0 = s[keep - 1] || s[0]; s.length = keep; W.down = 0; W.cuts++; E.miss(); W.shk = .25; if (A.ac && A.on) A.noise(.6, .07, 700, .5); S.burst(e.x, W.sea + .2, e.z, 0xe0d8ff, 50, 2.6, { life: .8, size: .12, up: 1 });
          popAt(e.x, 1.2, e.z, 'The surf took it!', '#c8d8ff'); W.tipX = c0.x; W.tipZ = c0.z; if (W.cuts === 1) C.say('Wait for the tide to slip out, then dash in to the hoop and back.', 3.4); } } }
    /* act III and IV: circling posts */
    if (act >= 2 && e && W.down) {
      const list = act === 2 ? W.posts.map((p, i) => [p, i]).filter(q => !q[0].done) : W.step < 2 ? [[W.posts[W.step], W.step]] : [];
      let cur = null, cd = 1e9; for (const [p, i] of list) { const d = Math.hypot(e.x - p.x, e.z - p.z); if (d < cd) { cd = d; cur = [p, i]; } }
      if (cur && cd < 1.9) { const [p, i] = cur, a = Math.atan2(e.z - p.z, e.x - p.x); if (W.circP !== i) { W.circP = i; W.circ = 0; W.circA = a; } else { let d = a - W.circA; d = (d + Math.PI * 3) % TAU - Math.PI; W.circ += d; W.circA = a; }
        if (Math.abs(W.circ) >= TAU * .97) { tie(p, i); if (act === 3) { W.step++; popAt(p.x, 1.8, p.z, W.step === 1 ? 'Left loop!' : 'Right loop!', '#ffd0dc'); C.say(W.step === 1 ? 'Now loop the right peg.' : 'Now pull straight down through the middle.', 3); E.set(W.step * .3); } } }
      else if (W.circP >= 0 && cd > 2.4) { W.circP = -1; W.circ = 0; }
      if (act === 3 && W.step === 2) { if (e.z < 1.5 && Math.abs(e.x) < 1.8) W.pullArm = 1; if (W.pullArm && e.z > Z1 - .7 && Math.abs(e.x) < 2 && W.outro < 0) { W.step = 3; W.outro = t; E.set(.7); C.clear(); E.hit(600); E.flash = .6; if (A.ac && A.on) { kit.riser(A, sfx(), 2, .8); kit.great(A, sfx() + .3, ROOT - 24, .8); } E.banner('The Island, Wrapped', 'your ribbons wrap the whole shore', 3.4); } }
    }
    /* finale: bands sweep over the island, the bow blooms */
    if (W.outro > 0) { const u = t - W.outro; W.wrapK = cl((u - .6) / 2.6); W.bowK = cl((u - 3) / 1.2); E.set(.7 + .3 * cl(u / 6));
      if (W.bowK > 0 && !W.bowed) { W.bowed = 1; if (A.ac && A.on) { kit.crash(A, sfx(), 1); kit.choir(A, [65, 69, 72, 77], sfx(), 6, 1); kit.bell(A, ROOT, sfx(), 1); } E.score += 1500; S.burst(0, H(0, IC) + 2, IC, 0xff8fb4, 160, 6, { life: 1.6, size: .2, white: 1, grav: -1, up: 1 }); }
      if (u > 3.5 && Math.random() < dt * 2.5) S.firework(rnd(-12, 12), rnd(9, 15), IC - rnd(4, 14), [0xff8fb4, 0xffd27a, 0xbfe8ff, 0xffffff][Math.random() * 4 | 0], 2); }
    /* coaching */
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the spool and draw.' : 'Press on the spool and drag.', 3);
    if (W.down && e && act < 2 && t - W.actT0 > 25 && W.next === 0 && C.n === 0) C.say('Draw right through the middle of the bright hoop.', 3);
  };

  /* 2D overlay: what to do next */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k], e = endPt(), sp = spoolAt[W.act];
    if (!W.down && W.outro < 0) { const p = e || { x: sp[0], z: sp[1] }, [px, py] = S.project(p.x, H(p.x, p.z) + .5, p.z); if (!W.firstMove || !e || t - W.nudge < 3) drawFinger(g, E, px, py, 1, t, e ? 'PICK UP' : 'DRAW'); }
    if (W.act < 2) { const h = W.hoops[W.next]; if (h) { const [px, py] = S.project(h.x, h.by + 2.1, h.z), [x, y] = toW(px, py); g.font = '700 22px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = hexA('#ffe0e8', .75 + .25 * Math.sin(t * 6)); g.fillText(String(W.next + 1), x, y); }
      if (W.act === 1) { const [cx, cy] = toW(S.W - 46, S.H * .3), u = (W.sea + .35) / .75, hh = 90; g.fillStyle = 'rgba(8,6,22,.6)'; g.fillRect(cx - 8, cy - hh / 2, 16, hh); g.fillStyle = u > .55 ? '#9fb8ff' : '#e0d8ff'; g.fillRect(cx - 8, cy + hh / 2 - u * hh, 16, u * hh); g.font = '600 12px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(230,220,255,.85)'; g.fillText('TIDE', cx, cy + hh / 2 + 18); g.fillText(Math.cos(W.tideT * .55 - 1.2) > 0 ? '▲' : '▼', cx, cy - hh / 2 - 8); } }
    if (W.act >= 2 && W.outro < 0) { const list = W.act === 2 ? W.posts.filter(p => !p.done) : W.step < 2 ? [W.posts[W.step]] : [];
      for (const p of list) { const [px, py] = S.project(p.x, H(p.x, p.z) + .6, p.z), [x, y] = toW(px, py), on = W.circP >= 0 && W.posts[W.circP] === p, R = 46; g.strokeStyle = hexA(W.act === 2 ? '#bff0d0' : '#ffd0dc', on ? .9 : .35 + .2 * Math.sin(t * 4)); g.lineWidth = on ? 6 : 2.5; g.beginPath(); if (on) g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + Math.min(TAU, Math.abs(W.circ)) * Math.sign(W.circ || 1), W.circ < 0); else g.arc(x, y, R, 0, TAU); g.stroke();
        if (!on) { const a = t * 2.4; g.fillStyle = hexA('#ffffff', .7); g.beginPath(); g.arc(x + Math.cos(a) * R, y + Math.sin(a) * R * .5, 5, 0, TAU); g.fill(); } }
      if (W.act === 3) { const lab = ['LOOP LEFT', 'LOOP RIGHT', 'PULL DOWN'][W.step]; if (lab) { g.font = '700 16px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = hexA('#ffd0dc', .9); g.fillText(lab, 0, wy0(.8)); }
        if (W.step === 2) { const [x0, y0] = toW(...S.project(0, 1, 1)), [x1, y1] = toW(...S.project(0, 1, Z1)); g.strokeStyle = hexA('#ffd0dc', .5 + .3 * Math.sin(t * 5)); g.setLineDash([10, 10]); g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); g.fillStyle = hexA('#ffd0dc', .9); g.beginPath(); g.moveTo(x1, y1 + 14); g.lineTo(x1 - 11, y1 - 4); g.lineTo(x1 + 11, y1 - 4); g.fill(); } } }
    C.draw(g, .2);
  };

  G.rec = () => {
    const thin = (a, m) => { const o = []; if (a.length < 2) return o; for (let i = 0; i < m; i++) { const p = a[Math.round(i / (m - 1) * (a.length - 1))]; o.push(Math.round(p.x * 10) + ',' + Math.round(p.z * 10)); } return o.join(' '); };
    const st = W.strokes.map(s => s.length > 8 ? thin(s, Math.min(80, s.length)) : '');
    const r = { v: 3, st: st.some(Boolean) ? st : demoStrokes(E.seed), r: W.rings, k: W.tied, c: W.cuts, bow: W.outro > 0 ? 1 : 0, tone: W.cuts === 0 && W.rings >= RINGS + TRINGS && W.tied >= POSTS + 2 ? 3 : W.rings >= RINGS + TRINGS - 2 ? 1 : 0 };
    W.live = r; return r;
  };
  function demoStrokes(seed) { const r = rng(seed), o = []; for (let k = 0; k < 4; k++) { const pts = []; let x = (r() - .5) * 6, z = 4 - k * 2; for (let i = 0; i < 50; i++) { x = cl(x + Math.sin(i * .3 + k) * .5 + (r() - .5) * .3, -4, 4); z = cl(z + Math.cos(i * .21 + k * 2) * .35, -3.5, 5.5); pts.push(Math.round(x * 10) + ',' + Math.round(z * 10)); } o.push(pts.join(' ')); } return o; }

  /* the living card: the island as a gift, banded and bowed, your ribbons across it */
  let cardRec = null;
  function applyRec(rec) {
    cardRec = rec; W.cardStrokes = (rec.st || []).map(s => (s || '').split(' ').filter(Boolean).map(q => { const [x, z] = q.split(',').map(Number); return { x: x / 10, z: z / 10, y: H(x / 10, z / 10) + .1 }; }));
    S.posts.forEach(p => { if (p.knot) { S.scene.remove(p.knot); p.knot = null; } p.g.visible = false; }); S.hoops.forEach(h => h.g.visible = false);
    const pr = rng(((rec.seed || E.seed || 7) ^ 0x4b1d) >>> 0); for (let i = 0; i < Math.min(6, rec.k || 0); i++) { const a = i / 6 * TAU + .4, x = Math.cos(a) * 3.6, z = Math.sin(a) * 2.6 + 1; S.posts[i].g.visible = true; S.posts[i].g.position.set(x, H(x, z) - .2, z); const bw = bowGroup(2); bw.scale.setScalar(.22); bw.position.copy(S.posts[i].g.position); bw.position.y += 1.08; bw.rotation.y = pr() - .5; S.scene.add(bw); S.posts[i].knot = bw; }
  }
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true); if (cardRec !== rec) applyRec(rec);
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    W.cardStrokes.forEach((s, i) => { if (s.length > 1) layStrip(S.strips[i], s, .2, i); else S.strips[i].g.setDrawRange(0, 0); });
    const tone = rec.tone || 0; S.bands.forEach(b => b.m.material = S.strips[0].m.material); setWrap(1, tone); setBow(1, tone, t);
    S.sea.position.y = -.32; S.seaM.uniforms.t.value = S.U.time.value; foamAt(-.32, S.U.time.value); S.aurM.uniforms.a.value = .16; S.tip.visible = false; S.spool.visible = false; S.snowP.visible = false;
    /* a nocturne: low on the water, the bow standing against the sky beside the moon, the island across the lower half */
    const cam = S.cam; cam.fov = 44; cam.aspect = .75; const a = Math.sin(t * .16) * .22; cam.position.set(Math.sin(a) * 25, 5.2, IC + Math.cos(a) * 25); cam.lookAt(0, 4.1, IC); cam.updateProjectionMatrix(); S.setMoon(-58, 78, -330); S.cardFill(.55, 1);
    S.comp.render(dt); S.cardDraw(c, w); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  function setWrap(k, tone) { /* two satin bands over the island, drawn on as k goes 0 → 1 */
    if (k <= 0) { S.bands.forEach(b => b.g.setDrawRange(0, 0)); S.fairy.geometry.setDrawRange(0, 0); return; } const N = 160;
    for (let bI = 0; bI < 2; bI++) { const pts = []; for (let i = 0; i < N; i++) { const u = i / (N - 1), L = 34; let x, z; if (bI === 0) { x = -L / 2 + u * L; z = IC + .5; } else { x = .3; z = IC - L / 2 + u * L; } const r = Math.hypot(x, z - IC); pts.push({ x, z, y: Math.max(H(x, z), -.3) + .16 + .4 * Math.exp(-r * r / 30) }); }
      const n = Math.max(2, Math.round(N * ease(k))), ord = bI ? pts.slice().reverse() : pts; layStrip(S.bands[bI], ord, .55, bI * 2, n);
      for (let j = 0; j < S.FL / 2; j++) { const q = ord[Math.min(n - 1, Math.round(j / (S.FL / 2 - 1) * (N - 1)))], sd = (j % 2 ? 1 : -1) * .62; S.flP.set([q.x + (bI ? sd : 0), q.y + .12, q.z + (bI ? 0 : sd)], (bI * S.FL / 2 + j) * 3); } }
    S.fairy.geometry.attributes.position.needsUpdate = true; S.fairy.geometry.setDrawRange(0, Math.round(S.FL * cl(k * 1.2))); S.fairy.material.opacity = .55 + .45 * Math.sin(S.U.time.value * 3.1);
  }
  function setBow(k, tone, t) { S.bow.visible = k > 0; if (k <= 0) { S.bowGlow.material.opacity = 0; return; } const el = k < 1 ? 1 + Math.sin(k * Math.PI * 2.5) * (1 - k) * .4 : 1, y = H(0, IC + .5) + 1.9;
    S.bow.scale.setScalar(1.6 * ease(cl(k * 1.3)) * el); S.bow.position.set(0, y + Math.sin(t * 1.4) * .08, IC + .5); S.bow.rotation.y = Math.sin(t * .6) * .15; S.bowGlow.position.set(0, y, IC + .3); S.bowGlow.material.opacity = .22 * k; }
  function foamAt(sea, t) { /* trace the waterline round the island */
    const { fP, fA, FN } = S; for (let i = 0; i < FN; i++) { const a = i / FN * TAU, dx = Math.cos(a), dz = Math.sin(a); let lo = 8, hi = 26; for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; if (H(dx * m, IC + dz * m) > sea) lo = m; else hi = m; }
      const r = lo, wv = .5 + .5 * Math.sin(a * 11 - t * 2.2), r0 = r - .15 - wv * .2, r1 = r + .35 + wv * .35; fP.set([dx * r0, sea + .03, IC + dz * r0, dx * r1, sea + .03, IC + dz * r1], i * 6); fA[i * 2] = .55 + .35 * wv; fA[i * 2 + 1] = 0; }
    S.foam.geometry.attributes.position.needsUpdate = S.foam.geometry.attributes.a.needsUpdate = true; }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.posts.forEach(p => { if (p.knot) { S.scene.remove(p.knot); p.knot = null; } }); S.tip.visible = S.spool.visible = S.snowP.visible = true; layout(W.act); }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play';
    /* ribbons: points settle onto the sand, and rise through the hoops you threaded */
    for (let i = 0; i < 4; i++) { const s = W.strokes[i]; if (s.length < 2) { S.strips[i].g.setDrawRange(0, 0); continue; }
      for (const p of s) { let rest = H(p.x, p.z) + .1; for (const q of W.thr) { const d2 = (p.x - q.x) ** 2 + (p.z - q.z) ** 2; if (d2 < 2) rest += .9 * Math.exp(-d2 / .3); } p.y = lerp(p.y, rest, Math.min(1, dt * 2.2)); }
      layStrip(S.strips[i], s, .2, i); }
    /* hoops */
    W.hoops.forEach((h, i) => { const o = S.hoops[i]; if (!o || W.act > 1) return; o.g.position.set(h.x, h.by + 1, h.z); const nxt = i === W.next; o.t.material.opacity = h.done ? .6 : nxt ? .8 + .2 * Math.sin(t * 6) : .35; o.h.material.opacity = nxt ? .3 + .15 * Math.sin(t * 6) : h.done ? .12 : .05; o.g.scale.setScalar(nxt ? 1 + .06 * Math.sin(t * 6) : 1); });
    /* the tip, the spool, the sea */
    const e = endPt(); S.tip.visible = !!e && W.outro < 0; if (e) { S.tip.position.set(e.x, e.y + .05, e.z); S.tip.material.opacity = W.down ? .9 : .5 + .4 * Math.sin(t * 5); }
    S.spool.userData.h.material.opacity = !e ? .35 + .25 * Math.sin(t * 5) : .12; S.spool.rotation.y += dt * (W.down ? 6 : .3);
    S.sea.position.y = W.sea; S.seaM.uniforms.t.value = t; foamAt(W.sea, t);
    setWrap(W.wrapK, 0); setBow(W.bowK, 0, t); S.aurM.uniforms.a.value = lerp(S.aurM.uniforms.a.value, W.bowK > 0 ? .9 : .15, dt * .6); S.skyU.glow.value = W.bowK * .3;
    { const P = S.snP; for (let i = 0; i < S.SN; i++) { P[i * 3 + 1] -= dt * .7; P[i * 3] += Math.sin(t * .3 + i) * dt * .2; if (P[i * 3 + 1] < -.5) P[i * 3 + 1] = 18; } S.snowP.geometry.attributes.position.needsUpdate = true; }
    /* camera: a high three-quarter view of the beach, pulling back to show the whole island at the end */
    const cam = S.cam, port = S.W / S.H < .8, fin = W.outro > 0 ? ease(cl((t - W.outro) / 3.5)) : 0, intro = E.mode !== 'play' ? 1 : 0; W.shk *= Math.pow(.03, dt);
    const sw = Math.sin(t * .15) * .6, cy = port ? 13.5 : 11, cz = port ? 15.5 : 13;
    cam.position.set(sw + rnd(-W.shk, W.shk), lerp(cy + intro * 4, 19, fin), lerp(cz + intro * 6, 24, fin) + rnd(-W.shk, W.shk)); cam.lookAt(0, lerp(.2, 1.5, fin), lerp(port ? .6 : .2, IC + 2, fin));
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const BOWS = ['Bow', 'True-Lover\'s Knot', 'Tide Knot', 'Satin Promise', 'Wrapping', 'Ribbon Psalm'];
const SHORES = ['Ribbon Strand', 'the Rose Shore', 'Low Tide', 'the Silver Surf', 'the Gift Dunes', 'Moonlit Sand'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x7ab0) >>> 0), pick = a => a[Math.floor(r() * a.length)], tone = TONE_NAMES[rec.tone || 0], k = rec.k || 0;
  const T = [() => 'The ' + tone + ' ' + pick(BOWS) + ' of ' + pick(SHORES), () => 'A ' + pick(BOWS) + ' at ' + pick(SHORES), () => NUMW[Math.min(17, rec.r || 0)] + ' Hoops, ' + NUMW[Math.min(14, k)] + (k === 1 ? ' Knot' : ' Knots')];
  if ((rec.c || 0) === 0) T.push(() => 'Untouched by the Tide');
  if (rec.tone === 3) T.push(() => 'The Island, Wrapped in Silver');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[4] = { ok: webgl(), make, nameOf };

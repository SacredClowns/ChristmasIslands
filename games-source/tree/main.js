// The KiSS Tree: a white Christmas tree under the aurora, neon accents, silver garland, a pink neon KiSS + satin bow
// topper, and gold/silver picture-frame ornaments, one per partner project. Players hang an NFT from their wallet.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PROJECTS, HOUSE } from './projects.js';
import { drawProject, drawEmptySlot, drawNft, AW, AH } from './art.js';
import { Score } from './audio.js';
import { connectWallet, walletNfts, tokenInstance, loadImage, CHAIN_NAME } from './wallet.js';

const $ = s => document.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PINK = new THREE.Color(1, .22, .66), CYAN = new THREE.Color(.16, .86, 1), VIOLET = new THREE.Color(.6, .32, 1), MINT = new THREE.Color(.3, 1, .72);
const params = new URLSearchParams(location.search);
const TS = () => window.__treeScale || 1;

// ---------------- tree silhouette ----------------
const H = 6.2, R0 = 2.55, TIERS = 7;
function rAt(y) { y = clamp(y, 0, H); const t = y / H, k = t * TIERS, f = k - Math.floor(k); return R0 * Math.pow(1 - t, 1.05) * (.8 + .24 * Math.pow(1 - f, 2)); }

// ---------------- renderer ----------------
const canvas = $('#gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch (e) { $('#nogl').hidden = false; throw e; }
const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
renderer.setPixelRatio(DPR);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.9;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0d0824, .008);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 500);
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: DPR > 1.4 ? 2 : 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .18, .85);
composer.addPass(bloom); composer.addPass(new OutputPass());
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = .07; controls.enablePan = false;
controls.minPolarAngle = .55; controls.maxPolarAngle = Math.PI * .54; controls.rotateSpeed = .6; controls.zoomSpeed = .7;
controls.autoRotateSpeed = .35; controls.enabled = false;

// ---------------- sky: aurora, stars, moon ----------------
const SKY_VS = `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }`;
const SKY_FS = `
varying vec3 vDir; uniform float uTime, uAur, uFlare;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p*=2.03; a*=.5; } return s; }
void main(){
  vec3 d = normalize(vDir); float h = d.y; float az = atan(d.z, d.x);
  vec3 col = mix(vec3(.022,.008,.05), vec3(.0015,.0012,.006), smoothstep(-.05,.6,h));
  col += vec3(.09,.015,.075) * pow(1.-clamp(abs(h),0.,1.), 14.);   // magenta horizon haze
  col += vec3(.01,.04,.06) * pow(1.-clamp(abs(h-.06),0.,1.), 22.);
  // stars
  vec3 sp = d*220.; vec3 ci = floor(sp); float st = h31(ci);
  float sd = length(fract(sp)-.5);
  float tw = .6+.4*sin(uTime*(1.5+st*3.)+st*60.);
  col += vec3(.9,.92,1.) * step(.9965, st) * smoothstep(.32,.0,sd) * tw * smoothstep(.0,.25,h) * 1.6;
  // moon
  vec3 md = normalize(vec3(-.55,.42,-.72)); float m = dot(d, md);
  col += vec3(1.,.96,.92) * smoothstep(.99935,.99955,m) * .75 + vec3(.08,.07,.12) * pow(max(m,0.), 300.);
  // aurora curtains: three ribbons of light
  vec3 ac = vec3(0.);
  for (int i=0;i<3;i++){
    float fi = float(i);
    float base = .16 + .1*fi + .07*sin(az*2. + uTime*.04 + fi*2.1) + .05*(fbm(vec2(az*2.2+fi*7., uTime*.02))-.5);
    float above = h - base;
    float prof = smoothstep(-.012, .02, above) * exp(-max(above,0.)*(4.5+fi*1.5));
    float rays = fbm(vec2(az*(16.+fi*6.) + uTime*(.05+.03*fi), fi*3.1 + above*1.5));
    rays = .25 + 1.2*pow(rays, 2.2);
    float mask = smoothstep(.25, .75, n2(vec2(az*1.3 + fi*5.3 + uTime*.015, fi)));
    vec3 lo = i==0 ? vec3(.15,1.,.7) : (i==1 ? vec3(1.,.25,.7) : vec3(.35,.8,1.));
    vec3 hi = i==0 ? vec3(.55,.3,1.) : (i==1 ? vec3(.7,.3,1.) : vec3(.9,.4,1.));
    vec3 cc = mix(lo, hi, smoothstep(0., .22, above));
    ac += cc * prof * rays * mask;
  }
  col += ac * uAur * (.26 + uFlare*.7) * smoothstep(-.02,.06,h);
  gl_FragColor = vec4(col, 1.);
}`;
function skyMaterial() { return new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uTime: { value: 0 }, uAur: { value: .35 }, uFlare: { value: 0 } } }); }
const skyMat = skyMaterial();
const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), skyMat); sky.renderOrder = -10; scene.add(sky);

// environment for reflections: the aurora sky plus soft neon "softboxes" so metals catch pink and cyan
{
  const es = new THREE.Scene(); const em = skyMaterial(); em.uniforms.uAur.value = 1.4; em.uniforms.uTime.value = 30;
  es.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), em));
  const box = (c, k, p, s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.copy(p); es.add(m); };
  box(0xff4fb8, 3, V(9, 3, 6), 5); box(0x38e0ff, 3, V(-9, 2, 6), 5); box(0xffffff, 2.5, V(0, 14, 2), 5); box(0xa06bff, 2, V(0, 3, -10), 6); box(0xffe9c8, 1.5, V(3, 6, 10), 3);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, .02).texture; pm.dispose();
}

// ---------------- lights ----------------
const hemi = new THREE.HemisphereLight(0xc9c0ff, 0x1b2448, .2); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xdfe6ff, .38); moon.position.set(-6, 9, -4); scene.add(moon);
const front = new THREE.DirectionalLight(0xffeef8, .08); front.position.set(2, 4, 9); scene.add(front);
const neonLights = [
  [0xff3cac, V(4.2, 2.4, 3.0), 3], [0x2ee6ff, V(-4.2, 1.8, 2.8), 3], [0x9a5bff, V(0, 4.8, -3.8), 2.6], [0xff3cac, V(0, H + .8, 1.0), .8], [0x6bffcf, V(2.8, .7, -2.8), 1.4],
].map(([c, p, k]) => { const l = new THREE.PointLight(c, 0, 14, 2); l.position.copy(p); l.userData.k = k; scene.add(l); return l; });

// ---------------- island + sea ----------------
{
  const g = new THREE.SphereGeometry(1, 128, 24, 0, Math.PI * 2, 0, Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
    const drift = Math.sin(x * 9.1 + z * 3.3) * .04 + Math.sin(z * 11.7 - x * 5.1) * .03;
    p.setY(i, y + drift * y);
  }
  g.computeVertexNormals();
  const isl = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xeef0ff, roughness: .92, envMapIntensity: .2 }));
  isl.scale.set(8.5, .5, 8.5); isl.position.y = -.47; scene.add(isl);
  const sea = window.__sea = new THREE.Mesh(new THREE.CircleGeometry(220, 64), new THREE.MeshStandardMaterial({ color: 0x05040f, metalness: .9, roughness: .14, envMapIntensity: .18 }));
  sea.rotation.x = -Math.PI / 2; sea.position.y = -.12; scene.add(sea);
}

// ---------------- the tree ----------------
const treeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .78, metalness: 0, envMapIntensity: .12, emissive: 0x2e2a3a, emissiveIntensity: .35 });
{
  // needle tuft: a twig with fanned needles, built along +X
  const parts = []; const twig = new THREE.CylinderGeometry(.012, .02, 1, 5, 1, true); twig.rotateZ(-Math.PI / 2); twig.translate(.5, 0, 0); parts.push(twig);
  const needle = new THREE.ConeGeometry(.026, .26, 4, 1, true);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < 16; i++) {
    const t = .12 + (i / 15) * .9, side = i % 2 ? 1 : -1, rot = (i % 4 < 2 ? 1 : -1);
    e.set(rot * .5, 0, -Math.PI / 2 + side * .75 * (1 - t * .3)); q.setFromEuler(e);
    m.compose(V(t, Math.sin(i) * .02, side * .02), q, V(1, 1 - t * .25, 1));
    const n = needle.clone(); n.translate(0, .12, 0); n.applyMatrix4(m); parts.push(n);
  }
  const tip = new THREE.ConeGeometry(.03, .3, 4, 1, true); tip.rotateZ(-Math.PI / 2); tip.translate(1.08, 0, 0); parts.push(tip);
  const tuft = mergeGeometries(parts.map(p => p.toNonIndexed ? (p.index ? p.toNonIndexed() : p) : p));
  tuft.computeVertexNormals();
  const N = 2600, im = new THREE.InstancedMesh(tuft, treeMat, N);
  const tints = [new THREE.Color(1, 1, 1), new THREE.Color(1, .9, .97), new THREE.Color(.92, .95, 1), new THREE.Color(.95, .92, 1)];
  const c = new THREE.Color(), dir = new THREE.Vector3(), X = V(1, 0, 0);
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const u = R(); let y = H * (1 - Math.sqrt(u)); y = clamp(y, .25, H - .12);
    const a = R() * Math.PI * 2, d = .62 + .38 * Math.sqrt(R());
    const len = (.32 + .55 * (1 - y / H)) * (.8 + .4 * R());
    const rad = Math.max(.04, rAt(y) * d - len * .82);
    dir.set(Math.cos(a), -.18 - .22 * R() + (y > H - .6 ? .5 : 0), Math.sin(a)).normalize();
    q.setFromUnitVectors(X, dir); const roll = new THREE.Quaternion().setFromAxisAngle(dir, R() * 6.28); q.premultiply(roll);
    m.compose(V(Math.cos(a) * rad, y, Math.sin(a) * rad), q, V(len, len * .9, len * .9)); im.setMatrixAt(i, m);
    c.copy(tints[(R() * 4) | 0]).lerp(tints[0], .5); im.setColorAt(i, c);
  }
  scene.add(im);
  // inner body so no sky shows through
  const prof = []; for (let i = 0; i <= 40; i++) { const y = i / 40 * H; prof.push(new THREE.Vector2(rAt(y) * .58, y)); }
  scene.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), treeMat));
}

// ---------------- neon helix accents ----------------
const helices = [];
for (const [col, ph] of [[PINK, 0], [CYAN, Math.PI]]) {
  const pts = []; for (let i = 0; i <= 500; i++) { const t = i / 500, y = .35 + t * (H - 1.0), a = ph + t * 5.5 * Math.PI * 2, r = rAt(y) * .97 + .05; pts.push(V(Math.cos(a) * r, y, Math.sin(a) * r)); }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 1200, .021, 6);
  const mt = new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(.15) }); mt.userData.col = col;
  const mesh = new THREE.Mesh(g, mt); g.setDrawRange(0, 0); scene.add(mesh); helices.push(mesh);
}

// ---------------- fairy bulbs ----------------
const BULBS = 380;
const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), BULBS);
const bulbData = [];
{
  const m = new THREE.Matrix4(); const pal = [PINK, CYAN, VIOLET, new THREE.Color(1, .95, .9), MINT];
  for (let i = 0; i < BULBS; i++) {
    const y = clamp(H * (1 - Math.sqrt(Math.random())), .3, H - .25), a = Math.random() * 6.28, r = rAt(y) * (.9 + Math.random() * .1);
    m.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r); bulbs.setMatrixAt(i, m);
    bulbData.push({ y, col: pal[(Math.random() * pal.length) | 0], ph: Math.random() * 6.28, sp: .6 + Math.random() * 2.2 });
    bulbs.setColorAt(i, new THREE.Color(0, 0, 0));
  }
  scene.add(bulbs);
}

// ---------------- silver garland + glints ----------------
const garlandMat = new THREE.MeshStandardMaterial({ color: 0xe6eaf4, metalness: 1, roughness: .3, envMapIntensity: .8 });
{
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 16; const c = cv.getContext('2d');
  c.fillStyle = '#777'; c.fillRect(0, 0, 64, 16);
  for (let x = -16; x < 80; x += 4) { c.strokeStyle = x % 8 ? '#fff' : '#222'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 16, 16); c.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(220, 1);
  garlandMat.bumpMap = t; garlandMat.bumpScale = 4; garlandMat.roughnessMap = t;
}
const glintPos = [];
for (const yt of [.75, 1.75, 2.75, 3.65, 4.45, 5.1]) {
  const r0 = rAt(yt), n = Math.max(5, Math.round(r0 * 3.6)), sag = .14 + r0 * .08, pts = [];
  const off = yt * 1.3;
  for (let k = 0; k < n; k++) for (let j = 0; j < 12; j++) {
    const s = j / 12, a = off + (k + s) / n * Math.PI * 2, y = yt - Math.sin(Math.PI * s) * sag + (k % 2 ? .0 : .0);
    const r = rAt(y) * .98 + .08; pts.push(V(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, n * 40, .045, 8, true), garlandMat));
  for (let i = 0; i < n * 22; i++) { const p = curve.getPoint(Math.random()); p.x += (Math.random() - .5) * .08; p.y += (Math.random() - .5) * .08; p.z += (Math.random() - .5) * .08; glintPos.push(p.x, p.y, p.z); }
}
const GLINT_VS = `attribute float aSeed; uniform float uTime, uOn, uSize; varying vec3 vC; varying float vB;
void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
  float tw = pow(max(0., sin(uTime*(1.2+aSeed*2.5) + aSeed*40.)), 14.);
  vB = uOn * (.25 + tw*3.2); gl_PointSize = uSize * (.5 + tw*1.6) / -mv.z;
  vC = mix(vec3(1.), aSeed > .8 ? vec3(1.,.45,.85) : (aSeed > .65 ? vec3(.45,.9,1.) : vec3(1.)), .8); }`;
const GLINT_FS = `varying vec3 vC; varying float vB;
void main(){ vec2 q = gl_PointCoord-.5; float a = exp(-abs(q.x)*42.)*smoothstep(.5,.0,abs(q.y)) + exp(-abs(q.y)*42.)*smoothstep(.5,.0,abs(q.x)); a = a*.7 + smoothstep(.16,.0,length(q));
  gl_FragColor = vec4(vC*a*vB, 1.); }`;
function pointsMat(vs, fs, extra = {}) { return new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uOn: { value: 0 }, uSize: { value: 60 }, ...extra } }); }
const glintMat = pointsMat(GLINT_VS, GLINT_FS);
{
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(glintPos, 3));
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(glintPos.filter((_, i) => i % 3 == 0).map(() => Math.random()), 1));
  scene.add(new THREE.Points(g, glintMat));
}

// ---------------- topper: neon KiSS + satin bow ----------------
const topper = new THREE.Group(); topper.position.set(0, H - .12, 0); topper.scale.setScalar(1.3); scene.add(topper);
const neonMat = new THREE.MeshBasicMaterial({ color: 0x220812 });
const haloMat = new THREE.MeshBasicMaterial({ color: 0x07121a });
function ribbonGeo(curve, width, segs, taper = 0) {
  const pos = [], nor = [], uv = [], idx = [], Z = V(0, 0, 1);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, p = curve.getPointAt(t), tan = curve.getTangentAt(t);
    const side = Z.clone().sub(tan.clone().multiplyScalar(tan.dot(Z))).normalize(), n = tan.clone().cross(side).normalize();
    const w = width * (1 - taper * t) * (.75 + .25 * Math.sin(Math.PI * t));
    for (const k of [-1, 1]) { const q = p.clone().addScaledVector(side, k * w / 2); pos.push(q.x, q.y, q.z); nor.push(n.x, n.y, n.z); uv.push(t, (k + 1) / 2); }
    if (i < segs) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const satin = new THREE.MeshPhysicalMaterial({ color: 0xff5fb6, roughness: .38, metalness: .05, sheen: 1, sheenColor: new THREE.Color(1, .8, .95), sheenRoughness: .35, clearcoat: .6, clearcoatRoughness: .25, side: THREE.DoubleSide, envMapIntensity: 1.1 });
function makeBow(mat = satin) {
  const g = new THREE.Group();
  const loop = s => new THREE.CatmullRomCurve3([V(0, 0, 0), V(.16 * s, .17, .05), V(.42 * s, .27, .02), V(.62 * s, .16, -.04), V(.6 * s, -.04, 0), V(.36 * s, -.1, .04), V(.04 * s, -.01, 0)]);
  const tail = s => new THREE.CatmullRomCurve3([V(.02 * s, -.03, .02), V(.14 * s, -.24, .07), V(.22 * s, -.46, .02), V(.34 * s, -.68, .06)]);
  for (const s of [-1, 1]) { g.add(new THREE.Mesh(ribbonGeo(loop(s), .2, 60), mat)); g.add(new THREE.Mesh(ribbonGeo(tail(s), .17, 30, .1), mat)); }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(.1, 20, 14), mat); knot.scale.set(1, 1.05, .8); g.add(knot);
  return g;
}
const bow = makeBow(); bow.position.set(0, .02, -.06); topper.add(bow);
{
  const word = new THREE.Group(); const S = .44, R = .024;
  const tube = (pts, closed = false) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x * S, y * S, 0)), closed, 'catmullrom', .5); word.add(new THREE.Mesh(new THREE.TubeGeometry(c, pts.length > 2 ? 80 : 4, R, 8, closed), neonMat)); };
  const sh = (dx, pts) => pts.map(([x, y]) => [x + dx, y]);
  tube(sh(0, [[0, 0], [0, 1]])); tube(sh(0, [[.6, 1], [.05, .47]])); tube(sh(0, [[.2, .62], [.64, 0]]));
  tube(sh(.9, [[0, 0], [0, .62]]));
  const hs = new THREE.Shape(); { const x = 0, y = 0, s = .11; hs.moveTo(x, y - s * .35); hs.bezierCurveTo(x - s * .9, y + s * .25, x - s * .45, y + s * .95, x, y + s * .45); hs.bezierCurveTo(x + s * .45, y + s * .95, x + s * .9, y + s * .25, x, y - s * .35); }
  const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: .02, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2 }), neonMat);
  heart.position.set(.9 * S, .84 * S, -.01); heart.scale.setScalar(S * 2.4); word.add(heart);
  const Sp = [[.5, .86], [.33, .99], [.1, .95], [.02, .76], [.14, .58], [.38, .47], [.52, .28], [.45, .07], [.23, -.01], [.0, .1]];
  tube(sh(1.12, Sp)); tube(sh(1.78, Sp));
  word.position.set(-1.15 * S, .2, .06); topper.add(word);
  // a thin heart-shaped halo ring behind the word
  const hp = []; for (let i = 0; i <= 120; i++) { const t = i / 120 * Math.PI * 2; const x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); hp.push(V(x * .045, y * .045 + .42, -.14)); }
  const halo = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp, true), 240, .014, 6, true), haloMat); topper.add(halo);
}
const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOn: { value: 0 } },
  vertexShader: `varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 vU; uniform float uOn; void main(){ float d=length(vU-.5)*2.; float a=exp(-d*d*5.)*.55; gl_FragColor=vec4(vec3(1.,.25,.7)*a*uOn,1.); }`,
}));
glow.position.set(0, .4, -.3); topper.add(glow);

// ---------------- gifts at the base ----------------
const giftMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .25, metalness: .25, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 820], envMapIntensity: 1.2 });
const giftRibbons = [];
{
  const spots = [[.3, 3.05, .62], [.75, 3.25, .45], [1.25, 3.0, .52], [2.0, 3.2, .4], [2.6, 3.0, .58], [3.35, 3.3, .46], [4.1, 3.0, .55], [4.8, 3.3, .42], [5.5, 3.05, .5]];
  const cols = [PINK, CYAN, VIOLET, MINT];
  spots.forEach(([a, r, s], i) => {
    const g = new THREE.Group(); const h = s * (.75 + (i % 3) * .15);
    const box = new THREE.Mesh(new THREE.BoxGeometry(s, h, s * .9), giftMat); box.position.y = h / 2; g.add(box);
    const rm = new THREE.MeshBasicMaterial({ color: cols[i % 4].clone().multiplyScalar(.1) }); rm.userData.col = cols[i % 4]; giftRibbons.push(rm);
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(s * 1.01, h * 1.01, s * .12), rm); r1.position.y = h / 2; g.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(s * .12, h * 1.01, s * .91), rm); r2.position.y = h / 2; g.add(r2);
    const b = makeBow(satin); b.scale.setScalar(s * .5); b.position.set(0, h + .02, 0); g.add(b);
    g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.rotation.y = a * 1.7; scene.add(g);
  });
}

// ---------------- distant islands + the Midnight Ferry ----------------
{
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1640, roughness: 1, envMapIntensity: .2 });
  const glowM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .78, .4).multiplyScalar(3) });
  for (let i = 0; i < 9; i++) {
    const a = -2.4 + i * .62 + Math.sin(i * 7) * .2, r = 55 + (i % 3) * 14;
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 8, 0, 6.28, 0, Math.PI / 2), dark); const s = 4 + (i * 37 % 5);
    m.scale.set(s, s * .35, s * .8); m.position.set(Math.cos(a) * r, -.2, Math.sin(a) * r); scene.add(m);
    for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.16, 6, 4), glowM); l.position.set(m.position.x + (k - 1) * s * .35, s * .3 - Math.abs(k - 1) * s * .12, m.position.z); scene.add(l); }
  }
}
const ferry = new THREE.Group(); scene.add(ferry);
{
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, .42, .7), new THREE.MeshStandardMaterial({ color: 0x14143a, roughness: .5 })); hull.position.y = .1; ferry.add(hull);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, .4, .55), new THREE.MeshStandardMaterial({ color: 0xf2ecff, roughness: .6, emissive: 0x332244 })); cab.position.set(-.1, .5, 0); ferry.add(cab);
  const win = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .8, .45).multiplyScalar(3) });
  for (let i = 0; i < 4; i++) for (const z of [-.28, .28]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.14, .12), win); w.position.set(-.5 + i * .26, .52, z * 1.0); w.rotation.y = z > 0 ? 0 : Math.PI; ferry.add(w); }
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .85, .5).multiplyScalar(4) });
  for (let i = 0; i <= 10; i++) { const t = i / 10, b = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 4), lamp); b.position.set(-1.05 + t * 2.1, .35 + Math.sin(t * Math.PI) * .85, 0); ferry.add(b); }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.2), hull.material); mast.position.set(0, .95, 0); ferry.add(mast);
  const fl = new THREE.PointLight(0xffc070, 6, 6, 2); fl.position.set(0, 1, 0); ferry.add(fl);
  ferry.scale.setScalar(1.2);
}
const ferryHit = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 2), new THREE.MeshBasicMaterial({ visible: false })); ferryHit.position.y = .8; ferry.add(ferryHit);

// ---------------- snowfall + snow glitter ----------------
const SNOW_VS = `attribute float aSeed; uniform float uTime, uSize; varying vec3 vC; varying float vA;
void main(){ vec3 p = position; float sp = .25 + aSeed*.45; p.y = mod(p.y - uTime*sp, 16.) - 1.;
  p.x += sin(uTime*.5 + aSeed*40.)*.4; p.z += cos(uTime*.4 + aSeed*31.)*.4;
  vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
  float g = step(.86, aSeed); gl_PointSize = uSize*(.35 + aSeed*.5 + g*.4) / -mv.z;
  vC = g > 0. ? mix(vec3(1.,.35,.8), vec3(.35,.9,1.), fract(aSeed*17.)) * (.8 + 1.6*max(0.,sin(uTime*3. + aSeed*90.))) : vec3(.75,.76,.85); vA = .8; }`;
const SNOW_FS = `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.05,d); gl_FragColor = vec4(vC*a*vA, 1.); }`;
const snowMat = pointsMat(SNOW_VS, SNOW_FS);
{
  const N = 1800, p = [], s = []; for (let i = 0; i < N; i++) { p.push((Math.random() - .5) * 34, Math.random() * 16, (Math.random() - .5) * 34); s.push(Math.random()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aSeed', new THREE.Float32BufferAttribute(s, 1));
  const pts = new THREE.Points(g, snowMat); pts.frustumCulled = false; scene.add(pts);
  const gp = [], gs = []; for (let i = 0; i < 700; i++) { const a = Math.random() * 6.28, r = 2.6 + Math.sqrt(Math.random()) * 5.5, y = Math.max(0, .03 + .5 * Math.sqrt(Math.max(0, 1 - (r / 8.5) ** 2)) - .47); gp.push(Math.cos(a) * r, y + .01, Math.sin(a) * r); gs.push(Math.random()); }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); g2.setAttribute('aSeed', new THREE.Float32BufferAttribute(gs, 1));
  scene.add(new THREE.Points(g2, glintMat));
}

// ---------------- glitter burst ----------------
const BURST = 700; const burstG = new THREE.BufferGeometry(); const bP = new Float32Array(BURST * 3), bC = new Float32Array(BURST * 3), bV = new Float32Array(BURST * 3), bL = new Float32Array(BURST);
burstG.setAttribute('position', new THREE.BufferAttribute(bP, 3)); burstG.setAttribute('color', new THREE.BufferAttribute(bC, 3));
const burstMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uSize: { value: 60 } },
  vertexShader: `attribute vec3 color; varying vec3 vC; uniform float uSize; void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uSize*.5/-mv.z; }`,
  fragmentShader: `varying vec3 vC; void main(){ vec2 q=gl_PointCoord-.5; float a=exp(-abs(q.x)*30.)*smoothstep(.5,.0,abs(q.y))+exp(-abs(q.y)*30.)*smoothstep(.5,.0,abs(q.x))+smoothstep(.2,.0,length(q)); gl_FragColor=vec4(vC*a,1.); }`,
});
const burstPts = new THREE.Points(burstG, burstMat); burstPts.frustumCulled = false; scene.add(burstPts);
let burstHead = 0;
function burst(at, n = 200, speed = 2.5, cols = [PINK, CYAN, VIOLET, new THREE.Color(1, 1, 1)]) {
  for (let k = 0; k < n; k++) {
    const i = burstHead; burstHead = (burstHead + 1) % BURST;
    const d = V(Math.random() - .5, Math.random() - .3, Math.random() - .5).normalize().multiplyScalar(speed * (.3 + Math.random()));
    bP.set([at.x, at.y, at.z], i * 3); bV.set([d.x, d.y + 1, d.z], i * 3); bL[i] = 1 + Math.random() * 1.2;
    const c = cols[(Math.random() * cols.length) | 0]; bC.set([c.r * 3, c.g * 3, c.b * 3], i * 3);
  }
}
function stepBurst(dt) {
  for (let i = 0; i < BURST; i++) {
    if (bL[i] <= 0) continue; bL[i] -= dt;
    bV[i * 3 + 1] -= 2.2 * dt; for (let k = 0; k < 3; k++) { bV[i * 3 + k] *= (1 - 1.2 * dt); bP[i * 3 + k] += bV[i * 3 + k] * dt; }
    const f = clamp(bL[i]) * .985; for (let k = 0; k < 3; k++) bC[i * 3 + k] *= bL[i] > 0 ? (f > .97 ? 1 : .985) : 0;
    if (bL[i] <= 0) bC.fill(0, i * 3, i * 3 + 3);
  }
  burstG.attributes.position.needsUpdate = true; burstG.attributes.color.needsUpdate = true;
}

// ---------------- picture-frame ornaments ----------------
function shapeOf(kind, w, h) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  if (kind === 'oval') s.absellipse(0, 0, w / 2, h / 2, 0, Math.PI * 2, false);
  else if (kind === 'arch') { const r = w / 2; s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h - r); s.absarc(0, y + h - r, r, 0, Math.PI, false); s.lineTo(x, y); }
  else { const r = Math.min(w, h) * .12; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); }
  return s;
}
function holeOf(kind, w, h) { const sh = shapeOf(kind, w, h); const p = new THREE.Path(sh.getPoints(48).reverse()); return p; }
function artGeo(kind, w, h) {
  const g = new THREE.ShapeGeometry(shapeOf(kind, w, h), 32); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); return g;
}
const gold = new THREE.MeshStandardMaterial({ color: 0xffb545, metalness: 1, roughness: .26, envMapIntensity: .9 });
const silver = new THREE.MeshStandardMaterial({ color: 0xe4e8f2, metalness: 1, roughness: .24, envMapIntensity: .85 });
const backMat = new THREE.MeshStandardMaterial({ color: 0xd8d4ea, metalness: .6, roughness: .4, envMapIntensity: .8 });
const FRAME_KINDS = ['rect', 'oval', 'arch', 'rect'];
const MINE = { slug: 'yours', name: 'Your ornament', by: 'you', motif: 'plus', pal: ['#2a1458', '#173a6b'], mine: true };
const LIST = [...PROJECTS, ...HOUSE, MINE];
const ornaments = [], hitMeshes = [];

function tierCounts(n) {
  const ys = n <= 16 ? [1.2, 2.35, 3.45] : [1.05, 2.05, 3.0, 3.95];
  const r = ys.map(rAt), tot = r.reduce((a, b) => a + b, 0);
  let c = r.map(x => Math.max(2, Math.round(n * x / tot / 2) * 2));
  let sum = c.reduce((a, b) => a + b, 0);
  while (sum > n) { let k = c.indexOf(Math.max(...c)); c[k] -= sum - n >= 2 ? 2 : 1; sum = c.reduce((a, b) => a + b, 0); }
  while (sum < n) { c[0] += Math.min(2, n - sum); sum = c.reduce((a, b) => a + b, 0); }
  return ys.map((y, i) => ({ y, n: c[i] }));
}
function layout() {
  const tiers = tierCounts(LIST.length), slots = [];
  tiers.forEach((t, ti) => {
    const off = Math.PI / 2 + (ti === 1 ? 0 : Math.PI / t.n);
    for (let k = 0; k < t.n; k++) slots.push({ ti, y: t.y, a: off + k * Math.PI * 2 / t.n, metal: (k + ti) % 2 ? 'silver' : 'gold', kind: FRAME_KINDS[ti % 4], size: [.92, .8, .64, .5][ti] });
  });
  const front = s => Math.cos(s.a - Math.PI / 2); // 1 = facing the opening camera
  const free = slots.slice();
  const take = pred => { let best = -1, bv = -9; free.forEach((s, i) => { const v = pred(s); if (v > bv) { bv = v; best = i; } }); return free.splice(best, 1)[0]; };
  const assign = new Map();
  assign.set(MINE, take(s => (s.ti === 1 ? 10 : 0) + front(s)));
  HOUSE.forEach(h => assign.set(h, take(s => (s.ti === 0 ? 10 : 0) - front(s))));
  PROJECTS.forEach(p => assign.set(p, take(s => -s.ti * 3 + front(s) * 1.5)));
  return assign;
}
const SLOTS = layout();

function makeOrnament(p, idx) {
  const s = SLOTS.get(p), w = s.size, h = w * 1.25, b = w * .085;
  const pivot = new THREE.Group(); const holder = new THREE.Group(); pivot.add(holder);
  const r = rAt(s.y) * .97 + .1 + w * .1;
  pivot.position.set(Math.cos(s.a) * r, s.y + h * .55, Math.sin(s.a) * r);
  pivot.lookAt(pivot.position.x * 3, pivot.position.y, pivot.position.z * 3);
  pivot.rotateX(-.3);
  const outer = shapeOf(s.kind, w + b * 2, h + b * 2); outer.holes.push(holeOf(s.kind, w, h));
  const fg = new THREE.ExtrudeGeometry(outer, { depth: .03, bevelEnabled: true, bevelThickness: .016, bevelSize: .014, bevelSegments: 3, curveSegments: 40 }); fg.translate(0, 0, -.015);
  const metal = s.metal === 'gold' ? gold : silver;
  const frame = new THREE.Mesh(fg, metal); frame.position.y = -h / 2 - b - .06; holder.add(frame);
  // thin inner fillet in the other metal, for the "encased" look
  const lip = shapeOf(s.kind, w + b * .55, h + b * .55); lip.holes.push(holeOf(s.kind, w, h));
  const lipG = new THREE.ExtrudeGeometry(lip, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .005, bevelSegments: 2, curveSegments: 40 }); lipG.translate(0, 0, .02);
  const lipM = new THREE.Mesh(lipG, metal === gold ? silver : gold); frame.add(lipM);
  const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const artMat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(.45, .45, .45) });
  const art = new THREE.Mesh(artGeo(s.kind, w, h), artMat); art.position.z = .004; frame.add(art);
  const back = new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(s.kind, w + b * 2, h + b * 2), 24), backMat); back.position.z = -.032; back.rotation.y = Math.PI; frame.add(back);
  // hanger: ring, ribbon and a little satin bow
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.035, .008, 8, 20), metal); ring.position.y = -.035; holder.add(ring);
  const rib = new THREE.Mesh(new THREE.BoxGeometry(.03, .22, .004), satin); rib.position.set(0, .08, -.02); rib.rotation.x = .2; holder.add(rib);
  const mb = makeBow(); mb.scale.setScalar(.22 + w * .12); mb.position.set(0, -.05, .03); holder.add(mb);
  scene.add(pivot);
  const o = { p, idx, slot: s, pivot, holder, frame, art, artMat, tex, cv, w, h, pop: 0, popAt: 0, ph: Math.random() * 6.28, spin: 0, glow: 0 };
  frame.userData.o = o; art.userData.o = o; hitMeshes.push(frame, art);
  holder.scale.setScalar(.001);
  ornaments.push(o); return o;
}
LIST.forEach((p, i) => makeOrnament(p, i));
const mineO = ornaments.find(o => o.p.mine);
function paint(o) {
  if (o.p.mine) { if (o.nftImg !== undefined) drawNft(o.cv, o.nftImg, o.mineData && o.mineData.kind === 'upload' ? '' : o.nftTitle); else drawEmptySlot(o.cv); }
  else drawProject(o.cv, o.p);
  o.tex.needsUpdate = true; o.thumb = null;
}
function thumb(o) {
  if (o.thumb) return o.thumb;
  const c = document.createElement('canvas'); c.width = 192; c.height = 240; c.getContext('2d').drawImage(o.cv, 0, 0, 192, 240);
  return (o.thumb = c.toDataURL('image/jpeg', .82));
}
// pop order: bottom to top, front first
const popOrder = ornaments.slice().sort((a, b) => a.slot.y - b.slot.y || Math.cos(b.slot.a - Math.PI / 2) - Math.cos(a.slot.a - Math.PI / 2));
popOrder.forEach((o, k) => o.popAt = 3.0 + k * .2);

// ---------------- camera framing ----------------
let baseDist = 12, W = 1, HH = 1;
const OVER_T = V(0, 3.3, 0);
function resize() {
  W = window.innerWidth; HH = window.innerHeight;
  renderer.setSize(W, HH, false); composer.setSize(W, HH); composer.setPixelRatio(DPR);
  camera.aspect = W / HH; camera.updateProjectionMatrix();
  const vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
  // keep the tree in the part of the screen the title and the ornament dock leave free
  const wide = W >= 900, dock = $('#dock'), topH = wide ? 150 : 105, botH = wide ? 30 : (dock ? dock.offsetHeight : 260), sideW = wide ? 460 : 0;
  const free = Math.max(.35, (HH - topH - botH) / HH);
  camera.setViewOffset(W, HH, sideW / 2, (botH - topH) / 2, W, HH);
  const hfree = Math.atan(Math.tan(hf) * (W - sideW) / W);
  baseDist = Math.max(8.4 / (2 * Math.tan(vf) * free), 2.9 / Math.tan(hfree));
  controls.maxDistance = baseDist * 1.35; controls.minDistance = 2.2;
  const px = HH * DPR; snowMat.uniforms.uSize.value = px * .045; glintMat.uniforms.uSize.value = px * .05; burstMat.uniforms.uSize.value = px * .09;
}
window.addEventListener('resize', resize); resize();
const introCam = () => V(Math.cos(.95) * baseDist * .8, 1.3, Math.sin(.95) * baseDist * .8);
const overCam = (az = Math.PI / 2) => V(Math.cos(az) * baseDist, 4.0, Math.sin(az) * baseDist);
camera.position.copy(introCam()); controls.target.set(0, 3.4, 0); camera.lookAt(controls.target);

let fly = null;
function flyTo(pos, target, dur = 1.5, arc = .5) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, s: 0, d: dur, arc }; controls.enabled = false; }
function stepFly(dt) {
  if (!fly) return; fly.s = Math.min(1, fly.s + dt / fly.d); const e = ease(fly.s);
  // travel around the tree's axis (cylindrical) so moves read as a crane/orbit, never cutting through it
  const r0 = Math.hypot(fly.p0.x, fly.p0.z), r1 = Math.hypot(fly.p1.x, fly.p1.z);
  const a0 = Math.atan2(fly.p0.z, fly.p0.x); let da = Math.atan2(fly.p1.z, fly.p1.x) - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
  const r = r0 + (r1 - r0) * e, a = a0 + da * e;
  camera.position.set(Math.cos(a) * r, fly.p0.y + (fly.p1.y - fly.p0.y) * e + Math.sin(Math.PI * e) * fly.arc, Math.sin(a) * r);
  controls.target.lerpVectors(fly.t0, fly.t1, e); camera.lookAt(controls.target);
  if (fly.s >= 1) { const f = fly; fly = null; if (phase === 'explore') controls.enabled = true; f.done && f.done(); }
}
function flyP(pos, target, dur, arc) { return new Promise(r => { flyTo(pos, target, dur, arc); fly.done = r; }); }

// ---------------- sound ----------------
const score = new Score();
$('#mute').addEventListener('click', () => { score.resume(); score.setMuted(!score.muted); $('#mute').classList.toggle('off', score.muted); $('#mute').setAttribute('aria-pressed', score.muted); });

// ---------------- state ----------------
let phase = 'intro', lt = 0, clock = 0, selected = null, flickerAt = -1;
function setNeon(k) {
  helices.forEach(m => m.material.color.copy(m.material.userData.col).multiplyScalar(.15 + 2.4 * k));
  giftRibbons.forEach(m => m.color.copy(m.userData.col).multiplyScalar(.1 + 1.4 * k));
  neonLights.forEach(l => l.intensity = l.userData.k * k);
}
function setTopper(k) {
  neonMat.color.setRGB(.15 + 1 * 4.5 * k, .03 + .2 * 4.5 * k, .08 + .62 * 4.5 * k);
  haloMat.color.setRGB(.03 + .25 * 2.2 * k, .05 + .8 * 2.2 * k, .07 + 1 * 2.2 * k);
  glow.material.uniforms.uOn.value = k;
}
setNeon(0); setTopper(0);

function lightUp(fast) {
  if (phase !== 'intro') return; phase = 'lighting'; lt = fast ? 8 : 0;
  score.resume(); score.whoosh(.1);
  $('#intro').classList.add('gone');
  flyTo(overCam(Math.PI / 2 + .35), OVER_T.clone(), fast ? .01 : 8.2, .8);
  if (!fast) setTimeout(() => score.startMusic(), 3200);
}
$('#light').addEventListener('click', () => lightUp(false));

function stepLighting(dt) {
  lt += dt;
  const neon = clamp((lt - .6) / 3.2);
  helices.forEach(m => { const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * ease(neon) / 6) * 6); });
  setNeon(clamp((lt - .4) / 2.4));
  skyMat.uniforms.uAur.value = .35 + .65 * clamp(lt / 5);
  glintMat.uniforms.uOn.value = clamp((lt - 2) / 2);
  ornaments.forEach(o => { if (!o.popped && lt >= o.popAt) { o.popped = true; o.pop = 0.0001; score.bell(score.noteFor(popOrder.indexOf(o)), 0, .35); burst(worldOf(o), 30, 1.2); } });
  if (lt >= 6.6 && flickerAt < 0) { flickerAt = clock; score.buzz(1.0); }
  if (lt >= 7.7 && !stepLighting.flared) {
    stepLighting.flared = true; score.chord(0, 0, .55); burst(topper.position.clone().add(V(0, .45, 0)), 420, 4.2);
  }
  if (lt >= 8.3) { phase = 'explore'; setNeon(1); revealUI(); }
}
function worldOf(o) { return o.frame.getWorldPosition(new THREE.Vector3()); }

// ---------------- UI ----------------
const rail = $('#rail');
function buildRail() {
  rail.innerHTML = '';
  const order = [...ornaments.filter(o => !o.p.house && !o.p.mine), ...ornaments.filter(o => o.p.house), mineO];
  for (const o of order) {
    const b = document.createElement('button'); b.className = 'card' + (o.p.mine ? ' mine' : '') + (o.p.house ? ' house' : ''); b.dataset.i = o.idx;
    b.innerHTML = `<span class="ph ${o.slot.metal}"><img alt="" src="${thumb(o)}"></span><b>${o.p.mine && o.nftTitle ? esc(o.nftTitle) : esc(o.p.name)}</b><i>${o.p.mine ? (o.nftImg !== undefined ? 'hung by you' : 'hang yours') : esc(o.p.by)}</i>`;
    b.addEventListener('click', () => o.p.mine && o.nftImg === undefined ? openHang() : select(o));
    rail.appendChild(b);
  }
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function revealUI() {
  document.body.classList.add('lit'); resize();
  controls.enabled = true; controls.autoRotate = true;
  buildRail();
  const o = params.get('o'); if (o) { const t = ornaments.find(x => x.p.slug === o); if (t) setTimeout(() => select(t), 400); }
  if (guestPending) setTimeout(() => select(mineO), 400);
}
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), ms); }

function select(o) {
  if (phase !== 'explore') return;
  selected = o; controls.autoRotate = false; score.resume(); score.whoosh(.07);
  const wp = worldOf(o), out = V(Math.cos(o.slot.a), .32, Math.sin(o.slot.a)).normalize();
  const d = 2.2 + o.w * 2.6 + (camera.aspect < .7 ? 1.6 : 0);
  const drop = d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.aspect < .7 ? .3 : .38);
  flyTo(wp.clone().addScaledVector(out, d).add(V(0, .12 - drop, 0)), wp.clone().add(V(0, -drop, 0)), 1.3, .3);
  o.spin = 1; o.glow = 1;
  setTimeout(() => score.bell(score.noteFor(o.idx) + 12, 0, .4), 900);
  document.querySelectorAll('#rail .card').forEach(c => c.classList.toggle('sel', +c.dataset.i === o.idx));
  const card = rail.querySelector(`[data-i="${o.idx}"]`); card && card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  const p = o.p, P = $('#panel');
  $('#pThumb').src = thumb(o); $('#pThumb').parentElement.className = 'ph ' + o.slot.metal;
  $('#pKicker').textContent = p.house ? 'Christmas Islands' : p.mine ? (o.guest ? 'A friend\'s ornament' : 'Your ornament') : `${o.slot.metal === 'gold' ? 'Gold' : 'Silver'} frame · ornament ${PROJECTS.indexOf(p) + 1} of ${PROJECTS.length}`;
  $('#pName').textContent = p.mine && o.nftTitle ? o.nftTitle : p.name;
  $('#pBy').textContent = p.mine ? (o.nftSub || 'Hang an NFT from your wallet on the tree') : (p.house ? p.by : 'by ' + p.by);
  $('#pBlurb').textContent = p.blurb || (p.mine ? (o.nftImg !== undefined ? (o.guest ? 'Someone hung this on the KiSS Tree and sent it to you. Hang one of your own.' : 'It\'s hanging on the KiSS Tree. Make a postcard and share it.') : 'Pick a piece from your wallet, choose a gold or silver frame, and it hangs here for you.') : `One of the projects lighting up the KiSS Tree this Christmas.`);
  const cta = $('#pCta');
  if (p.house) { cta.textContent = p.cta[0]; cta.onclick = () => location.href = p.cta[1]; cta.hidden = false; }
  else if (p.url) { cta.textContent = 'Visit ' + p.name; cta.onclick = () => window.open(p.url, '_blank', 'noopener'); cta.hidden = false; }
  else if (p.mine) { cta.textContent = o.nftImg !== undefined && !o.guest ? 'Make my postcard' : 'Hang your ornament'; cta.onclick = () => (o.nftImg !== undefined && !o.guest) ? postcard() : openHang(); cta.hidden = false; }
  else cta.hidden = true;
  $('#pShare').hidden = p.mine && o.nftImg === undefined;
  P.classList.add('on');
}
function deselect() {
  if (!selected) return; selected = null; $('#panel').classList.remove('on');
  document.querySelectorAll('#rail .card').forEach(c => c.classList.remove('sel'));
  const az = Math.atan2(camera.position.z, camera.position.x);
  flyTo(overCam(az), OVER_T.clone(), 1.4, .3); setTimeout(() => { if (!selected) controls.autoRotate = true; }, 4000);
}
$('#pClose').addEventListener('click', deselect);
$('#pShare').addEventListener('click', () => {
  const o = selected; if (!o) return;
  if (o.p.mine) return shareMine();
  const url = `${location.origin}${location.pathname}?o=${o.p.slug}`;
  const text = o.p.house ? `${o.p.name} hangs on the KiSS Tree 💋🎄` : `${o.p.name} by ${o.p.by} is an ornament on the KiSS Tree 💋🎄 a neon white Christmas under the northern lights`;
  share(text, url);
});
async function share(text, url, file) {
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: text + ' ' + url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  if (!file && navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'noopener');
}

// picking
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; controls.autoRotate = false; });
canvas.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (phase === 'intro') return lightUp(false);
  if (phase !== 'explore' || moved > 8 || dt > 500) return;
  const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects([...hitMeshes, ferryHit], false)[0];
  if (!h) return deselect();
  if (h.object === ferryHit) return select(ornaments.find(o => o.p.slug === 'midnight-ferry'));
  select(h.object.userData.o);
});
window.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closePost(); deselect(); } });

// ---------------- hang your ornament ----------------
const D = $('#drawer'); let picked = null, metal = 'gold', nextPage = null, curAddr = '';
function openHang() { score.resume(); D.classList.add('on'); $('#panel').classList.remove('on'); showStep('connect'); }
function closeDrawer() { D.classList.remove('on'); }
function showStep(s) { D.dataset.step = s; }
$('#hangBtn').addEventListener('click', openHang);
$('#dClose').addEventListener('click', closeDrawer);
$('#dConnect').addEventListener('click', async () => {
  try { const a = await connectWallet(); $('#dAddr').value = a; lookup(a); }
  catch (e) { msg(e.message === 'nowallet' ? 'No wallet in this browser. Paste your address below, or open this page in your wallet app.' : 'Wallet connection was cancelled.'); }
});
$('#dLook').addEventListener('click', () => lookup($('#dAddr').value.trim()));
$('#dAddr').addEventListener('keydown', e => { if (e.key === 'Enter') lookup($('#dAddr').value.trim()); });
function msg(t) { $('#dMsg').textContent = t; }
async function lookup(a, more) {
  if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return msg('That doesn\'t look like a wallet address (0x… with 40 characters).');
  if (!more) { curAddr = a; $('#dGrid').innerHTML = ''; nextPage = null; }
  msg(`Looking through your ${CHAIN_NAME} wallet…`); showStep('pick');
  try {
    const r = await walletNfts(a, more ? nextPage : null); nextPage = r.next;
    for (const it of r.items) {
      const b = document.createElement('button'); b.className = 'nft';
      b.innerHTML = `<img loading="lazy" alt="" referrerpolicy="no-referrer" src="${esc(it.img)}"><span>${esc(it.name)}</span>`;
      b.querySelector('img').onerror = function () { this.src = `https://images.weserv.nl/?url=${encodeURIComponent(it.img.replace(/^https?:\/\//, ''))}&w=240&h=240&fit=cover`; this.onerror = null; };
      b.addEventListener('click', () => { picked = { ...it, kind: 'nft' }; document.querySelectorAll('.nft').forEach(x => x.classList.toggle('sel', x === b)); $('#dHang').disabled = false; });
      $('#dGrid').appendChild(b);
    }
    $('#dMore').hidden = !nextPage;
    const n = $('#dGrid').children.length;
    msg(n ? `Pick the piece you want on the tree (${n}${nextPage ? '+' : ''} found).` : `No NFTs with images found for this wallet on ${CHAIN_NAME}. You can upload an image instead.`);
  } catch (e) { msg(`Couldn't reach the ${CHAIN_NAME} explorer just now. Try again, or upload an image.`); }
}
$('#dMore').addEventListener('click', () => lookup(curAddr, true));
$('#dUpload').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader(); rd.onload = () => { picked = { kind: 'upload', img: rd.result, name: 'My ornament', collection: '' }; showStep('pick'); $('#dGrid').innerHTML = `<button class="nft sel"><img alt="" src="${rd.result}"><span>${esc(picked.name)}</span></button>`; $('#dMore').hidden = true; $('#dHang').disabled = false; msg('Ready to hang.'); };
  rd.readAsDataURL(f);
});
document.querySelectorAll('[data-metal]').forEach(b => b.addEventListener('click', () => { metal = b.dataset.metal; document.querySelectorAll('[data-metal]').forEach(x => x.classList.toggle('sel', x === b)); }));
$('#dHang').addEventListener('click', async () => {
  if (!picked) return; $('#dHang').disabled = true; msg('Hanging it on the tree…');
  try {
    const img = await loadImage(picked.img);
    let src = picked.img;
    if (picked.kind === 'upload') { const c = document.createElement('canvas'); drawNft(c, img, ''); src = c.toDataURL('image/jpeg', .85); }
    const mine = { kind: picked.kind, img: src, name: picked.name, collection: picked.collection || '', contract: picked.contract || '', id: picked.id || '', metal };
    try { localStorage.setItem('kiss-tree-mine', JSON.stringify(mine)); } catch (e) { }
    closeDrawer(); await hangMine(mine, img, false, true);
  } catch (e) { msg('That image wouldn\'t load into the frame. Try another piece, or upload the image.'); $('#dHang').disabled = false; }
});
async function hangMine(m, img, guest, animate) {
  const o = mineO; o.nftImg = img; o.nftTitle = m.name; o.nftSub = m.collection ? `from ${m.collection}` : (guest ? 'hung by a friend' : 'hung by you'); o.guest = guest; o.mineData = m;
  const mt = m.metal === 'silver' ? silver : gold;
  o.frame.material = mt; o.frame.children[0].material = mt === gold ? silver : gold; o.slot.metal = m.metal;
  paint(o); buildRail();
  if (animate && phase === 'explore') {
    selected = null; $('#panel').classList.remove('on');
    const wp = worldOf(o), out = V(Math.cos(o.slot.a), .3, Math.sin(o.slot.a)).normalize();
    await flyP(wp.clone().addScaledVector(out, 2.6 + (camera.aspect < .7 ? 1 : 0)), wp, 1.3, .3);
    o.pop = 0.0001; o.drop = 1; score.chord(1, 0, .5); burst(wp, 260, 2.6);
    setTimeout(() => { select(o); toast('Your ornament is on the KiSS Tree ✦'); }, 1300);
  }
}
let guestPending = false;
(function restore() {
  const h = params.get('hang');
  if (h && /^0x[0-9a-fA-F]{40}-\d+$/.test(h)) {
    guestPending = true; const [c, id] = h.split('-');
    tokenInstance(c, id).then(it => loadImage(it.img).then(img => hangMine({ ...it, metal: params.get('m') === 's' ? 'silver' : 'gold' }, img, true, false))).catch(() => { guestPending = false; });
    return;
  }
  try { const m = JSON.parse(localStorage.getItem('kiss-tree-mine') || 'null'); if (m && m.img) loadImage(m.img).then(img => hangMine(m, img, false, false)).catch(() => { }); } catch (e) { }
})();

// ---------------- postcard ----------------
function shareLink(m) { const base = location.origin + location.pathname; return m && m.contract && m.id ? `${base}?hang=${m.contract}-${m.id}&m=${m.metal === 'silver' ? 's' : 'g'}` : base; }
function shareMine() { const m = mineO.mineData; share(`I hung ${m ? m.name : 'my ornament'} on the KiSS Tree 💋🎄 come hang yours`, shareLink(m)); }
async function postcard() {
  const o = mineO; if (o.nftImg === undefined) return openHang();
  $('#panel').classList.remove('on'); controls.autoRotate = false;
  const wp = worldOf(o), out = V(Math.cos(o.slot.a), .5, Math.sin(o.slot.a)).normalize();
  camera.clearViewOffset(); camera.aspect = 1080 / 1350; camera.updateProjectionMatrix();
  await flyP(wp.clone().addScaledVector(out, 6.6).add(V(0, .9, 0)), wp.clone().add(V(0, 1.15, 0)), 1.1, .2);
  renderer.setSize(540, 675, false); composer.setSize(540, 675); composer.render();
  const W2 = 1080, H2 = 1350, c = document.createElement('canvas'); c.width = W2; c.height = H2; const x = c.getContext('2d');
  const src = renderer.domElement, r = Math.max(W2 / src.width, H2 / src.height);
  x.drawImage(src, (W2 - src.width * r) / 2, (H2 - src.height * r) / 2, src.width * r, src.height * r);
  let g = x.createLinearGradient(0, H2 * .62, 0, H2); g.addColorStop(0, 'rgba(12,5,34,0)'); g.addColorStop(1, 'rgba(12,5,34,.92)'); x.fillStyle = g; x.fillRect(0, 0, W2, H2);
  g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(12,5,34,.75)'); g.addColorStop(1, 'rgba(12,5,34,0)'); x.fillStyle = g; x.fillRect(0, 0, W2, 260);
  x.textAlign = 'center'; x.fillStyle = '#fff'; x.shadowColor = '#ff3cac'; x.shadowBlur = 30;
  x.font = '120px Neonderthaw, cursive'; x.fillText('The KiSS Tree', W2 / 2, 150);
  x.shadowBlur = 0; x.font = '600 30px Fredoka, sans-serif'; x.fillStyle = 'rgba(255,255,255,.8)'; x.fillText('a neon white Christmas under the northern lights', W2 / 2, 200);
  x.shadowColor = '#ff3cac'; x.shadowBlur = 18; x.fillStyle = '#fff'; x.font = '700 56px Fredoka, sans-serif';
  x.fillText(o.mineData && o.mineData.kind === 'upload' ? 'I hung my ornament' : `I hung ${o.nftTitle.length > 24 ? o.nftTitle.slice(0, 23) + '…' : o.nftTitle}`, W2 / 2, H2 - 175);
  x.shadowBlur = 0; x.font = '600 32px Fredoka, sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)';
  x.fillText(`with ${PROJECTS.slice(0, 4).map(p => p.name).join(', ')} and friends`, W2 / 2, H2 - 118);
  x.fillStyle = '#f3dc9a'; x.font = '600 30px Fredoka, sans-serif'; x.fillText('christmasislands.co/tree', W2 / 2, H2 - 58);
  const url = c.toDataURL('image/png'); resize();
  $('#postImg').src = url; $('#post').classList.add('on');
  $('#postDl').href = url;
  $('#postShare').onclick = async () => { const blob = await (await fetch(url)).blob(); const file = new File([blob], 'kiss-tree-postcard.png', { type: 'image/png' }); const m = o.mineData; share(`I hung ${m ? m.name : 'my ornament'} on the KiSS Tree 💋🎄 come hang yours`, shareLink(m), file); };
  $('#postX').onclick = shareMine;
  $('#postCopy').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(shareLink(o.mineData)).then(() => toast('Link copied')); };
  controls.enabled = true;
}
function closePost() { $('#post').classList.remove('on'); }
$('#postClose').addEventListener('click', () => { closePost(); select(mineO); });

// ---------------- frame loop ----------------
const tmpC = new THREE.Color();
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(.05, (now - last) / 1000) * TS(); last = now; clock += dt;
  skyMat.uniforms.uTime.value = clock; snowMat.uniforms.uTime.value = clock; glintMat.uniforms.uTime.value = clock;
  if (phase === 'lighting') stepLighting(dt);
  else if (phase === 'intro') { camera.position.copy(introCam()).add(V(Math.sin(clock * .2) * .3, Math.sin(clock * .3) * .1, 0)); controls.target.set(0, 3.4, 0); }
  stepFly(dt);
  // topper faces the camera's side of the tree
  const az = Math.atan2(camera.position.x, camera.position.z); topper.rotation.y += (az - topper.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI > 0 ? 0 : 0;
  topper.rotation.y = az; topper.position.y = H - .12 + Math.sin(clock * 1.2) * .02;
  if (flickerAt >= 0) {
    const f = clock - flickerAt;
    const k = f < 1.1 ? ((Math.sin(f * 90) > .2 && Math.random() > .35) ? 1 : .08) * clamp(f / .4 + .3) : 1;
    const pulse = .92 + .08 * Math.sin(clock * 2.1);
    setTopper(k * pulse); bow.scale.setScalar(Math.min(1, easeOutBack(clamp(f / .9))));
    if (phase === 'lighting') skyMat.uniforms.uFlare.value = Math.max(0, 1 - Math.abs(f - 1.3) / 1.4);
    else skyMat.uniforms.uFlare.value *= .98;
  } else bow.scale.setScalar(phase === 'intro' ? 1 : 1);
  // bulbs
  const on = phase === 'intro' ? -1 : lt;
  for (let i = 0; i < BULBS; i++) {
    const b = bulbData[i], start = 1.0 + (b.y / H) * 3.2; let k = on < start ? 0 : clamp((on - start) * 4);
    k *= .55 + .45 * Math.sin(clock * b.sp + b.ph) ** 2;
    tmpC.copy(b.col).multiplyScalar(k * 2.5 + (on < start ? .35 : 0)); bulbs.setColorAt(i, tmpC);
  }
  bulbs.instanceColor.needsUpdate = true;
  // ornaments
  for (const o of ornaments) {
    if (o.pop > 0 && o.pop < 1) { o.pop = Math.min(1, o.pop + dt / .7); }
    const s = o.pop > 0 ? easeOutBack(o.pop) : .001; o.holder.scale.setScalar(Math.max(.001, s));
    if (o.drop) { o.drop = Math.max(0, o.drop - dt / .8); o.holder.position.y = ease(o.drop) * 1.2; }
    o.holder.rotation.z = Math.sin(clock * .9 + o.ph) * .035;
    if (o.spin > 0) { o.spin = Math.max(0, o.spin - dt / 1.1); o.holder.rotation.y = (1 - ease(1 - o.spin)) * 0 + ease(1 - o.spin) * Math.PI * 2; if (o.spin === 0) o.holder.rotation.y = 0; }
    const sel = selected === o ? 1 : 0; o.glow += (sel - o.glow) * Math.min(1, dt * 3);
    const base = o.p.mine && o.nftImg === undefined ? .24 + .08 * Math.sin(clock * 2.5) : .27;
    o.artMat.color.setScalar(base + o.glow * (.06 + .03 * Math.sin(clock * 3)));
  }
  // ferry sails around the island
  const fa = clock * .028 + 2.2, fr = 19; ferry.position.set(Math.cos(fa) * fr, -.1 + Math.sin(clock * 1.3) * .04, Math.sin(fa) * fr); ferry.rotation.y = -fa; ferry.rotation.z = Math.sin(clock * 1.1) * .03;
  stepBurst(dt);
  if (!fly) controls.update();
  composer.render();
}

// ---------------- boot ----------------
const fontsReady = Promise.race([Promise.all(['700 60px Fredoka', '600 26px Fredoka', '80px Neonderthaw'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]);
fontsReady.then(() => {
  ornaments.forEach(paint);
  document.body.classList.add('ready');
  requestAnimationFrame(t => { last = t; frame(t); });
  if (params.get('o') || params.get('hang') || params.get('skip')) lightUp(true);
});
$('#count').textContent = PROJECTS.length;
window.__tree = { bloom, renderer, scene, skyMat, setNeon, setTopper, lightUp, select: i => select(ornaments[i]), ornaments, deselect, postcard, hangMine, get phase() { return phase; }, camera, controls, render: () => composer.render() };

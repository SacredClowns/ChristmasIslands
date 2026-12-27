// The KiSS Tree: a giant white Christmas tree under the aurora, neon accents, silver garland, a pink neon KiSS + satin bow
// topper, gold/silver picture-frame ornaments for the partner projects, and up to 13 of the player's own NFTs.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { PROJECTS, HOUSE, partnerOf, partnerContracts, chainProjects } from './projects.js';
import { drawProject, drawEmptySlot, drawNft, AW, AH } from './art.js';
import { Score } from './audio.js';
import { CHAINS, chainById, connectWallet, chainNfts, indexNfts, rhPartnerNfts, rhTokenInstance, ethPartnerNfts, ethTokenInstance, tokenInstance, loadImage, proxied, otherGateway, ipfs } from './wallet.js';

const $ = s => document.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PINK = new THREE.Color(1, .22, .66), CYAN = new THREE.Color(.16, .86, 1), VIOLET = new THREE.Color(.6, .32, 1), MINT = new THREE.Color(.3, 1, .72);
const params = new URLSearchParams(location.search);
const TS = () => window.__treeScale || 1;

// ---------------- tree silhouette ----------------
const H = 9.6, R0 = 3.6, TIERS = 9;
function rAt(y) { y = clamp(y, 0, H); const t = y / H, k = t * TIERS, f = k - Math.floor(k); return R0 * Math.pow(1 - t, 1.05) * (.8 + .24 * Math.pow(1 - f, 2)); }

// ---------------- renderer ----------------
const canvas = $('#gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch (e) { $('#nogl').hidden = false; throw e; }
// If the GPU drops the context (low memory), reload once instead of leaving a blank white page.
canvas.addEventListener('webglcontextlost', e => {
  e.preventDefault();
  if (!sessionStorage.getItem('kiss-ctx')) { sessionStorage.setItem('kiss-ctx', '1'); setTimeout(() => location.reload(), 600); }
});
setTimeout(() => sessionStorage.removeItem('kiss-ctx'), 20000);
const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
renderer.setPixelRatio(DPR);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.9;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0d0824, .0065);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 500);
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: DPR > 1.4 ? 2 : 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .18, .85);
composer.addPass(bloom);
// cinematic grade: soft vignette, a little warmth in the highlights and fine film grain
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: .55 } },
  vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig; varying vec2 vU;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
  void main(){ vec4 c = texture2D(tDiffuse, vU); vec2 d = vU-.5; float v = 1. - uVig*dot(d,d)*1.6;
    c.rgb *= v; c.rgb += (h(vU*1000. + fract(uTime)*91.) - .5) * .012; gl_FragColor = c; }` });
composer.addPass(grade); composer.addPass(new OutputPass());
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = .07; controls.enablePan = false;
controls.minPolarAngle = .55; controls.maxPolarAngle = Math.PI * .54; controls.rotateSpeed = .6; controls.zoomSpeed = .7;
controls.autoRotateSpeed = .35; controls.enabled = false;

// ---------------- sky: aurora, stars, moon ----------------
const SKY_VS = `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }`;
const SKY_FS = `
varying vec3 vDir; uniform float uTime, uAur, uFlare, uBow, uStars;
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
  // moonbow: a faint rainbow arc behind the tree
  vec3 bc = normalize(vec3(0.,-.32,-1.)); float ba = acos(clamp(dot(d, bc), -1., 1.));
  float bx = (ba - .74) / .055; float bw = exp(-bx*bx*.5);
  vec3 rb = clamp(abs(mod(bx*.55 + vec3(0.,4.,2.), 6.) - 3.) - 1., 0., 1.);
  col += rb * bw * uBow * .22 * smoothstep(0., .12, h);
  // shooting stars
  for (int i=0;i<2;i++){
    float fi = float(i); float per = 7. + fi*4.3; float tt = mod(uTime + fi*3.1, per); float k = floor((uTime + fi*3.1)/per);
    vec2 s0 = vec2(-2.2 + 4.4*fract(sin(k*12.7+fi)*437.5), .35 + .3*fract(sin(k*7.3+fi)*91.7));
    vec2 dir = normalize(vec2(1., -.35)); vec2 p = vec2(az, h); vec2 head = s0 + dir*tt*1.4;
    vec2 q = p - head; float al = dot(q, -dir); float pr = length(q + dir*al);
    float tail = step(0., al) * exp(-al*6.) * exp(-pr*pr*40000.);
    col += vec3(1.,.85,1.) * tail * uStars * smoothstep(1.2, 0., tt) * 3.;
  }
  gl_FragColor = vec4(col, 1.);
}`;
function skyMaterial() { return new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uTime: { value: 0 }, uAur: { value: .35 }, uFlare: { value: 0 }, uBow: { value: 0 }, uStars: { value: 0 } } }); }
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
  [0xff3cac, V(6, 3.6, 4.3), 6.5], [0x2ee6ff, V(-6, 2.6, 4), 6.5], [0x9a5bff, V(0, 7, -5.5), 5.5], [0xff3cac, V(0, H + 1.2, 1.5), 1.8], [0x6bffcf, V(4, 1, -4), 3], [0xff7ad9, V(0, 4.5, 6.5), 2.5],
].map(([c, p, k]) => { const l = new THREE.PointLight(c, 0, 20, 2); l.position.copy(p); l.userData.k = k; scene.add(l); return l; });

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
  isl.scale.set(11, .55, 11); isl.position.y = -.47; scene.add(isl);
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
  const N = 5600, im = new THREE.InstancedMesh(tuft, treeMat, N);
  const tints = [new THREE.Color(1, 1, 1), new THREE.Color(1, .9, .97), new THREE.Color(.92, .95, 1), new THREE.Color(.95, .92, 1)];
  const c = new THREE.Color(), dir = new THREE.Vector3(), X = V(1, 0, 0);
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const u = R(); let y = H * (1 - Math.sqrt(u)); y = clamp(y, .25, H - .12);
    const a = R() * Math.PI * 2, d = .62 + .38 * Math.sqrt(R());
    const len = (.42 + .78 * (1 - y / H)) * (.8 + .4 * R());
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
  const pts = []; for (let i = 0; i <= 500; i++) { const t = i / 500, y = .45 + t * (H - 1.3), a = ph + t * 8 * Math.PI * 2, r = rAt(y) * .97 + .05; pts.push(V(Math.cos(a) * r, y, Math.sin(a) * r)); }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 2000, .026, 6);
  const mt = new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(.15) }); mt.userData.col = col;
  const mesh = new THREE.Mesh(g, mt); g.setDrawRange(0, 0); scene.add(mesh); helices.push(mesh);
}

// ---------------- fairy bulbs ----------------
const BULBS = 720;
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
for (const yt of [.1, .23, .36, .48, .59, .69, .78, .86].map(f => f * H)) {
  const r0 = rAt(yt), n = Math.max(5, Math.round(r0 * 3.6)), sag = .14 + r0 * .08, pts = [];
  const off = yt * 1.3;
  for (let k = 0; k < n; k++) for (let j = 0; j < 12; j++) {
    const s = j / 12, a = off + (k + s) / n * Math.PI * 2, y = yt - Math.sin(Math.PI * s) * sag + (k % 2 ? .0 : .0);
    const r = rAt(y) * .98 + .08; pts.push(V(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, n * 40, .055, 8, true), garlandMat));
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
const topper = new THREE.Group(); topper.position.set(0, H - .15, 0); topper.scale.setScalar(1.8); scene.add(topper);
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
  const spots = [[.3, 4.1, .72], [.72, 4.45, .5], [1.2, 4.05, .6], [1.65, 4.6, .44], [2.05, 4.2, .66], [2.6, 4.05, .5], [3.1, 4.5, .58], [3.6, 4.1, .48], [4.1, 4.3, .64], [4.6, 4.05, .46], [5.1, 4.45, .56], [5.7, 4.1, .52]];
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
  const fl = new THREE.PointLight(0xffc070, 2.2, 5, 2); fl.position.set(0, 1, 0); ferry.add(fl);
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
  const N = 2600, p = [], s = []; for (let i = 0; i < N; i++) { p.push((Math.random() - .5) * 46, Math.random() * 16, (Math.random() - .5) * 46); s.push(Math.random()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aSeed', new THREE.Float32BufferAttribute(s, 1));
  const pts = new THREE.Points(g, snowMat); pts.frustumCulled = false; scene.add(pts);
  const gp = [], gs = []; for (let i = 0; i < 1100; i++) { const a = Math.random() * 6.28, r = 3.9 + Math.sqrt(Math.random()) * 6.5, y = Math.max(0, .03 + .55 * Math.sqrt(Math.max(0, 1 - (r / 11) ** 2)) - .47); gp.push(Math.cos(a) * r, y + .01, Math.sin(a) * r); gs.push(Math.random()); }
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


// ---------------- holographic baubles ----------------
{
  const N = 240, m = new THREE.Matrix4(), cols = [new THREE.Color(1, .75, .92), new THREE.Color(.72, .95, 1), new THREE.Color(.85, .78, 1), new THREE.Color(.78, 1, .9), new THREE.Color(1, 1, 1)];
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .12, metalness: .55, iridescence: 1, iridescenceIOR: 1.8, iridescenceThicknessRange: [220, 900], envMapIntensity: 1.1, clearcoat: 1, clearcoatRoughness: .1 });
  const baubles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), mat, N);
  let s = 99; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const y = clamp(H * (1 - Math.sqrt(R())), .5, H - .5), a = R() * 6.28, r = rAt(y) * .93 + .04, sc = .08 + .07 * R() * (1 - y / H * .5);
    m.compose(V(Math.cos(a) * r, y, Math.sin(a) * r), new THREE.Quaternion(), V(sc, sc, sc)); baubles.setMatrixAt(i, m); baubles.setColorAt(i, cols[(R() * cols.length) | 0]);
  }
  scene.add(baubles);
}

// ---------------- neon butterflies ----------------
const FLY = 48;
const flyMat = new THREE.ShaderMaterial({
  side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOn: { value: 0 } },
  vertexShader: `attribute vec4 aOrb; attribute vec3 aC1; attribute vec3 aC2; attribute float aSeed; uniform float uTime, uOn;
  varying vec2 vU; varying vec3 vC1; varying vec3 vC2; varying float vF;
  void main(){
    vU = uv; vC1 = aC1; vC2 = aC2;
    float t = uTime; float ang = aOrb.x + t*aOrb.z; float rad = aOrb.y + sin(t*.37 + aSeed*20.)*.8;
    float y = aOrb.w + sin(t*.6 + aSeed*11.)*.9;
    vec3 c = vec3(cos(ang)*rad, y, sin(ang)*rad);
    vec3 f = normalize(vec3(-sin(ang), .15*cos(t*.6+aSeed*11.), cos(ang)) * sign(aOrb.z));
    vec3 up = vec3(0.,1.,0.); vec3 rt = normalize(cross(f, up)); up = cross(rt, f);
    float flap = sin(t*(11. + aSeed*5.) + aSeed*30.)*.95 + .25;
    float side = sign(position.x); float ax = abs(position.x);
    vec3 lp = vec3(side*ax*cos(flap), ax*sin(flap), position.z);
    float sc = (.22 + aSeed*.14) * uOn; vF = flap;
    vec3 w = c + (rt*lp.x + up*lp.y + f*lp.z) * sc;
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
  }`,
  fragmentShader: `varying vec2 vU; varying vec3 vC1; varying vec3 vC2; varying float vF;
  float el(vec2 p, vec2 c, vec2 r){ vec2 d = (p-c)/r; return 1. - dot(d,d); }
  void main(){
    vec2 q = vec2(abs(vU.x-.5)*2., vU.y-.5);
    float up = el(q, vec2(.52,.16), vec2(.5,.34)), lo = el(q, vec2(.4,-.24), vec2(.36,.24));
    float inside = max(up, lo); float body = step(q.x, .05) * step(abs(q.y), .3);
    if (inside < 0. && body < .5) discard;
    float edge = smoothstep(0., .18, inside);
    vec3 col = mix(vC2, vC1, smoothstep(.9, .1, q.x));
    col = mix(col*1.9, vec3(1.), .15*smoothstep(.6,.9,1.-length(q-vec2(.6,.18))*4.));
    float spot = smoothstep(.2,.0,length(q-vec2(.62,.2))) + smoothstep(.13,.0,length(q-vec2(.45,-.24)));
    col = mix(col, vec3(1.6), spot*.6);
    col *= mix(.35, 1., edge) ; col = mix(vec3(.05,.0,.08), col, max(edge, .2));
    if (body > .5) col = vec3(.08,.02,.1);
    gl_FragColor = vec4(col * (1.15 + .25*vF), .95);
  }`,
});
{
  const base = new THREE.PlaneGeometry(2, 1.4, 2, 1); base.rotateX(-Math.PI / 2);
  const g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv; g.instanceCount = FLY;
  const orb = [], c1 = [], c2 = [], sd = [];
  const pal = [[1, .25, .7], [.2, .9, 1], [.65, .35, 1], [1, .85, .25], [.35, 1, .6], [1, .5, .3]];
  for (let i = 0; i < FLY; i++) {
    const y = 1 + Math.random() * (H + 1); orb.push(Math.random() * 6.28, rAt(Math.min(y, H)) + 1.3 + Math.random() * 3.5, (.12 + Math.random() * .22) * (Math.random() < .5 ? -1 : 1), y);
    const a = pal[(Math.random() * 6) | 0], b = pal[(Math.random() * 6) | 0]; c1.push(...a); c2.push(...b); sd.push(Math.random());
  }
  g.setAttribute('aOrb', new THREE.InstancedBufferAttribute(new Float32Array(orb), 4));
  g.setAttribute('aC1', new THREE.InstancedBufferAttribute(new Float32Array(c1), 3));
  g.setAttribute('aC2', new THREE.InstancedBufferAttribute(new Float32Array(c2), 3));
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array(sd), 1));
  const flies = new THREE.Mesh(g, flyMat); flies.frustumCulled = false; flies.renderOrder = 5; scene.add(flies);
}

// ---------------- the tree's light on the water ----------------
const waterGlow = new THREE.Mesh(new THREE.PlaneGeometry(9, 60, 1, 1), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uOn: { value: 0 } },
  vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 vU; uniform float uTime, uOn;
  void main(){ float x = (vU.x-.5)*2.; float d = 1. - vU.y;
    float bands = .5 + .5*sin(d*140. - uTime*2.2 + sin(d*37.+uTime)*2.);
    float w = exp(-x*x*(3. + d*6.)) * bands * smoothstep(1., .25, d) * smoothstep(0.,.05,d);
    vec3 c = mix(vec3(1.,.25,.7), vec3(.2,.85,1.), .5+.5*sin(d*9.+x*2.+uTime*.3));
    gl_FragColor = vec4(c * w * .55 * uOn, 1.); }`,
}));
waterGlow.rotation.x = -Math.PI / 2; waterGlow.position.set(0, -.1, 30); const waterRig = new THREE.Group(); waterRig.add(waterGlow); scene.add(waterRig);

// ---------------- picture-frame ornaments ----------------
function shapeOf(kind, w, h) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  if (kind === 'oval') s.absellipse(0, 0, w / 2, h / 2, 0, Math.PI * 2, false);
  else if (kind === 'arch') { const r = w / 2; s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h - r); s.absarc(0, y + h - r, r, 0, Math.PI, false); s.lineTo(x, y); }
  else { const r = Math.min(w, h) * .12; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); }
  return s;
}
function holeOf(kind, w, h) { return new THREE.Path(shapeOf(kind, w, h).getPoints(48).reverse()); }
function artGeo(kind, w, h) {
  const g = new THREE.ShapeGeometry(shapeOf(kind, w, h), 32); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); return g;
}
const gold = new THREE.MeshStandardMaterial({ color: 0xffb545, metalness: 1, roughness: .26, envMapIntensity: .9 });
const silver = new THREE.MeshStandardMaterial({ color: 0xe4e8f2, metalness: 1, roughness: .24, envMapIntensity: .85 });
const backMat = new THREE.MeshStandardMaterial({ color: 0xd8d4ea, metalness: .6, roughness: .4, envMapIntensity: .8 });
const FRAME_KINDS = ['rect', 'oval', 'arch', 'rect', 'oval', 'arch'];
const MAX_MINE = 24;
const MINE = Array.from({ length: MAX_MINE }, (_, k) => ({ slug: 'yours-' + k, name: 'Your ornament', by: 'you', mine: true, k }));
const TREE = [...PROJECTS, ...HOUSE];
const LIST = [...TREE, ...MINE];
const ornaments = [], hitMeshes = [];

function tierCounts(n) {
  const ys = (n <= 18 ? [.14, .32, .5] : n <= 30 ? [.13, .28, .43, .57, .7] : [.11, .24, .37, .5, .62, .73]).map(f => f * H);
  const r = ys.map(rAt), tot = r.reduce((a, b) => a + b, 0);
  const c = r.map(x => Math.max(2, Math.round(n * x / tot / 2) * 2));
  let sum = c.reduce((a, b) => a + b, 0);
  while (sum > n) { const k = c.indexOf(Math.max(...c)); c[k] -= sum - n >= 2 ? 2 : 1; sum = c.reduce((a, b) => a + b, 0); }
  while (sum < n) { c[0] += Math.min(2, n - sum); sum = c.reduce((a, b) => a + b, 0); }
  return ys.map((y, i) => ({ y, n: c[i] }));
}
// One tree, 24 frames in five calm tiers. The partner and house frames (17 as of 2026-12-27) dress it by default.
// A player's ornament takes over a frame's place on the tree (its own project's frame first),
// and the remaining places stay bare until a player fills them.
function layout() {
  const tiers = [{ y: .12 * H, n: 7 }, { y: .28 * H, n: 6 }, { y: .43 * H, n: 5 }, { y: .57 * H, n: 4 }, { y: .69 * H, n: 2 }], slots = [];
  tiers.forEach((t, ti) => {
    const off = Math.PI / 2 + (ti % 2 ? Math.PI / t.n : 0);
    for (let k = 0; k < t.n; k++) slots.push({ ti, y: t.y, a: off + k * Math.PI * 2 / t.n, metal: (k + ti) % 2 ? 'silver' : 'gold', kind: FRAME_KINDS[ti % 6], size: [1.12, 1.02, .92, .82, .7][ti] });
  });
  const front = s => Math.cos(s.a - Math.PI / 2);
  const free = slots.slice(), assign = new Map();
  const take = score => { let best = 0, bv = -1e9; free.forEach((s, i) => { const v = score(s); if (v > bv) { bv = v; best = i; } }); return free.splice(best, 1)[0]; };
  HOUSE.forEach(h => assign.set(h, take(s => (s.ti === 0 ? 10 : 0) - front(s))));
  PROJECTS.forEach(p => assign.set(p, take(s => front(s) * 1.6 - s.ti * .9)));
  // the player's places: first the dressed frames, then the bare ones
  TREE.forEach((t, k) => assign.set(MINE[k], assign.get(t)));
  free.sort((x, y) => x.ti - y.ti || front(y) - front(x)).forEach((sl, j) => assign.set(MINE[TREE.length + j], sl));
  return assign;
}
const SLOTS = layout();
const angOf = o => { const w = worldOf(o); return Math.atan2(w.z, w.x); };

const hookMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uOn: { value: 0 } },
  vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 vU; uniform float uTime, uOn; void main(){ vec2 q = vU-.5; float r = length(q);
    float ring = exp(-pow((r-.3)*28., 2.)) * (.6+.4*sin(uTime*3.));
    float plus = 0.;
    float halo = exp(-r*r*18.)*.35;
    vec3 c = mix(vec3(1.,.3,.75), vec3(.3,.9,1.), .5+.5*sin(uTime*1.3));
    gl_FragColor = vec4(c*(ring*1.6 + plus*1.4 + halo)*uOn, 1.); }`,
});

function makeOrnament(p, idx) {
  const s = SLOTS.get(p), w = s.size, h = w * 1.25, b = w * .085;
  const pivot = new THREE.Group(), holder = new THREE.Group(), body = new THREE.Group(); pivot.add(holder); holder.add(body);
  const r = rAt(s.y) * .97 + .12 + w * .1 + (p.mine ? .02 : 0);
  pivot.position.set(Math.cos(s.a) * r, s.y + h * .55, Math.sin(s.a) * r);
  pivot.lookAt(pivot.position.x * 3, pivot.position.y, pivot.position.z * 3); pivot.rotateX(-.3);
  const outer = shapeOf(s.kind, w + b * 2, h + b * 2); outer.holes.push(holeOf(s.kind, w, h));
  const fg = new THREE.ExtrudeGeometry(outer, { depth: .03, bevelEnabled: true, bevelThickness: .016, bevelSize: .014, bevelSegments: 3, curveSegments: 40 }); fg.translate(0, 0, -.015);
  const metal = s.metal === 'gold' ? gold : silver;
  const frame = new THREE.Mesh(fg, metal); frame.position.y = -h / 2 - b - .06; body.add(frame);
  const lip = shapeOf(s.kind, w + b * .55, h + b * .55); lip.holes.push(holeOf(s.kind, w, h));
  const lipG = new THREE.ExtrudeGeometry(lip, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .005, bevelSegments: 2, curveSegments: 40 }); lipG.translate(0, 0, .02);
  frame.add(new THREE.Mesh(lipG, metal === gold ? silver : gold));
  const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const artMat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(.3, .3, .3) });
  const art = new THREE.Mesh(artGeo(s.kind, w, h), artMat); art.position.z = .004; frame.add(art);
  const back = new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(s.kind, w + b * 2, h + b * 2), 24), backMat); back.position.z = -.032; back.rotation.y = Math.PI; frame.add(back);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.035, .008, 8, 20), metal); ring.position.y = -.035; body.add(ring);
  const rib = new THREE.Mesh(new THREE.BoxGeometry(.03, .22, .004), satin); rib.position.set(0, .08, -.02); rib.rotation.x = .2; body.add(rib);
  const mb = makeBow(); mb.scale.setScalar(.22 + w * .12); mb.position.set(0, -.05, .03); body.add(mb);
  let hook = null;
  if (p.mine) { hook = new THREE.Mesh(new THREE.PlaneGeometry(w * .55, w * .55), hookMat); hook.position.set(0, -h / 2 - .06, .06); holder.add(hook); body.visible = false; }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(w + .25, h + .35, .3), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = -h / 2 - .06; holder.add(hit);
  scene.add(pivot);
  const o = { p, idx, slot: s, pivot, holder, body, frame, art, artMat, tex, cv, w, h, hook, pop: 0, popAt: 0, ph: Math.random() * 6.28, spin: 0, glow: 0, item: null };
  hit.userData.o = o; hitMeshes.push(hit);
  holder.scale.setScalar(.001);
  ornaments.push(o); return o;
}
LIST.forEach((p, i) => makeOrnament(p, i));
const mineOs = ornaments.filter(o => o.p.mine);
// which partner frame each player place covers (null for the bare places)
mineOs.forEach(m => { m.covers = ornaments.find(o => !o.p.mine && o.slot === m.slot) || null; });
const coveredBy = o => mineOs.find(m => m.covers === o && m.item);
const filled = () => mineOs.filter(o => o.item);
function paint(o) {
  if (o.p.mine) { if (o.item) drawNft(o.cv, o.item.el, o.item.kind === 'upload' ? '' : o.item.name); else drawEmptySlot(o.cv); }
  else drawProject(o.cv, o.p);
  o.tex.needsUpdate = true; o.thumb = null;
}
function thumb(o) {
  if (o.thumb) return o.thumb;
  const c = document.createElement('canvas'); c.width = 192; c.height = 240; c.getContext('2d').drawImage(o.cv, 0, 0, 192, 240);
  return (o.thumb = c.toDataURL('image/jpeg', .82));
}
const popOrder = ornaments.slice().sort((a, b) => a.slot.y - b.slot.y || Math.cos(b.slot.a - Math.PI / 2) - Math.cos(a.slot.a - Math.PI / 2));
popOrder.forEach((o, k) => o.popAt = 3.0 + k * .12);
function worldOf(o) { return o.frame.getWorldPosition(new THREE.Vector3()); }

// ---------------- camera framing ----------------
let baseDist = 20, W = 1, HH = 1, wide = false;
const OVER_T = V(0, H * .5, 0);
function resize() {
  W = window.innerWidth; HH = window.innerHeight; wide = W >= 900;
  renderer.setPixelRatio(DPR); renderer.setSize(W, HH, false); composer.setPixelRatio(DPR); composer.setSize(W, HH);
  camera.aspect = W / HH; camera.updateProjectionMatrix();
  const vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
  const dock = $('#dock'), lit = document.body.classList.contains('lit');
  const topH = wide ? 120 : 100, botH = !lit ? 40 : wide ? 30 : (dock ? dock.offsetHeight : 260), sideW = wide && lit ? 460 : 0;
  const free = Math.max(.35, (HH - topH - botH) / HH);
  camera.setViewOffset(W, HH, sideW / 2, (botH - topH) / 2, W, HH);
  const hfree = Math.atan(Math.tan(hf) * (W - sideW) / W);
  baseDist = Math.max((H + 2.6) / (2 * Math.tan(vf) * free), (R0 * .82) / Math.tan(hfree));
  controls.maxDistance = baseDist * 1.35; controls.minDistance = 2.5;
  const px = HH * DPR; snowMat.uniforms.uSize.value = px * .045; glintMat.uniforms.uSize.value = px * .05; burstMat.uniforms.uSize.value = px * .09;
}
window.addEventListener('resize', () => { if (phase !== 'rec') resize(); });
const overCam = (az = Math.PI / 2) => V(Math.cos(az) * baseDist, H * .62, Math.sin(az) * baseDist);

let fly = null;
function flyTo(pos, target, dur = 1.5, arc = .5) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, s: 0, d: dur, arc }; controls.enabled = false; }
function stepFly(dt) {
  if (!fly) return; fly.s = Math.min(1, fly.s + dt / fly.d); const e = ease(fly.s);
  const r0 = Math.hypot(fly.p0.x, fly.p0.z), r1 = Math.hypot(fly.p1.x, fly.p1.z);
  const a0 = Math.atan2(fly.p0.z, fly.p0.x); let da = Math.atan2(fly.p1.z, fly.p1.x) - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
  const r = r0 + (r1 - r0) * e, a = a0 + da * e;
  camera.position.set(Math.cos(a) * r, fly.p0.y + (fly.p1.y - fly.p0.y) * e + Math.sin(Math.PI * e) * fly.arc, Math.sin(a) * r);
  controls.target.lerpVectors(fly.t0, fly.t1, e); camera.lookAt(controls.target);
  if (fly.s >= 1) { const f = fly; fly = null; if (phase === 'explore') controls.enabled = true; f.done && f.done(); }
}
const flyP = (pos, target, dur, arc) => new Promise(r => { flyTo(pos, target, dur, arc); fly.done = r; });
const wait = ms => new Promise(r => setTimeout(r, ms / TS()));

// ---------------- sound ----------------
const score = new Score();
$('#mute').addEventListener('click', () => { score.resume(); score.setMuted(!score.muted); $('#mute').classList.toggle('off', score.muted); $('#mute').setAttribute('aria-pressed', score.muted); });

// ---------------- state ----------------
let phase = 'title', lt = 0, clock = 0, selected = null, flickerAt = null, auraBoost = 0;
function setNeon(k) {
  helices.forEach(m => m.material.color.copy(m.material.userData.col).multiplyScalar(.15 + 2.4 * k));
  giftRibbons.forEach(m => m.color.copy(m.userData.col).multiplyScalar(.1 + 1.4 * k));
  neonLights.forEach(l => l.intensity = l.userData.k * k);
}
function setTopper(k) {
  neonMat.color.setRGB(.15 + 4.5 * k, .03 + .9 * k, .08 + 2.8 * k);
  haloMat.color.setRGB(.03 + .55 * k, .05 + 1.76 * k, .07 + 2.2 * k);
  glow.material.uniforms.uOn.value = k;
}
setNeon(0); setTopper(0);

// ---------------- story ----------------
const STORY = [
  { text: 'North of the Christmas Islands, past the last lighthouse, the northern lights come down to touch the sea.', from: V(-3, 3.2, 62), to: V(4, 3, 40), at: V(0, 5, 0), d: 6.5 },
  { text: 'Where they touch, a tree grows. White as first snow, a little taller every winter.', to: V(15, 2.6, 21), at: V(0, H * .55, 0), d: 6 },
  { text: 'All year its branches wait for frames to fill, with the worlds that artists and collectors bring it.', to: V(8.5, 1.5, 11), at: V(0, 3.2, 0), d: 6 },
  { text: 'It only wakes one way.', to: V(2.6, H + 3.4, 8), at: V(0, H + .7, 0), d: 5.5 },
];
// Arriving from the Christmas Islands home page on the Midnight Ferry (?arrive=ferry)
const ARRIVE = params.get('arrive') === 'ferry';
const DOCK = V(-4.2, -.1, 24.6), ARRIVE_LEN = 30;
let arriveT = 0, ferryA0 = null, chase = ARRIVE;
const chaseCam = () => { camera.position.copy(ferry.position).add(V(2.2 + Math.sin(clock * .15) * .4, 3.4 + Math.sin(clock * .2) * .12, 12.5)); controls.target.copy(ferry.position).add(V(-.4, 2.2, -22)); camera.lookAt(controls.target); };
if (ARRIVE) {
  document.body.classList.add('arrive');
  $('#titleCard .kick').textContent = 'The Midnight Ferry · now arriving';
  $('#titleCard h1').textContent = "Jessica's Island";
  $('#titleCard p').innerHTML = 'Home of <b>The KiSS Tree</b>: a giant white tree under the northern lights, strung in neon and silver, with a frame for every partner project. Wake it with a kiss, hang your own NFTs on it, make a wish and record your tree.';
  $('#begin').textContent = 'Come ashore ✦';
}
if (ARRIVE) STORY[0].text = 'The Midnight Ferry sails north, past the last lighthouse, to where the northern lights come down to touch the sea.';
let storyRun = 0;
function caption(t, cls = '') { const c = $('#caption'); c.classList.remove('on'); setTimeout(() => { c.textContent = t; c.className = cls; if (t) c.classList.add('on'); }, 450); }
async function playStory() {
  phase = 'story'; const run = ++storyRun; document.body.classList.add('story');
  score.resume(); score.startMusic();
  if (ARRIVE) {
    chase = true; caption('All aboard the Midnight Ferry. Next stop: Jessica\'s Island.');
    await wait(5200); chase = false; if (run !== storyRun) return;
  }
  for (let i = 0; i < STORY.length; i++) {
    const b = STORY[i]; if (run !== storyRun) return;
    caption(b.text); if (i === 3) score.bell(84, .4, .3);
    await flyP(b.to.clone(), b.at.clone(), b.d, i === 3 ? 1.5 : .3);
    if (run !== storyRun) return;
  }
  readyToLight();
}
function readyToLight() {
  storyRun++; chase = false; phase = 'ready'; document.body.classList.remove('story'); document.body.classList.add('ready-kiss');
  caption('It only wakes one way.', 'big');
  if (fly) { fly = null; }
  const b = STORY[3]; camera.position.copy(b.to); controls.target.copy(b.at); camera.lookAt(b.at);
}
$('#begin').addEventListener('click', () => { score.resume(); $('#titleCard').classList.add('gone'); playStory(); });
$('#skipStory').addEventListener('click', () => { score.resume(); score.startMusic(); $('#titleCard').classList.add('gone'); readyToLight(); });
$('#skip2').addEventListener('click', readyToLight);
$('#kiss').addEventListener('click', () => lightUp(false));

function lightUp(fast) {
  if (phase === 'lighting' || phase === 'explore') return;
  phase = 'lighting'; lt = fast ? 9 : 0; storyRun++; chase = false;
  score.resume(); score.startMusic(); score.layer('bells', 1);
  document.body.classList.remove('ready-kiss', 'story'); $('#titleCard').classList.add('gone'); caption('');
  if (fast) { camera.position.copy(overCam(Math.PI / 2 + .3)); controls.target.copy(OVER_T); flickerAt = clock - 3; }
  else { flickerAt = clock; score.buzz(1.0); setTimeout(() => flyTo(overCam(Math.PI / 2 + .3), OVER_T.clone(), 7.2, 1.0), 1100 / TS()); }
}
function stepLighting(dt) {
  lt += dt;
  const neon = clamp((lt - 1.4) / 3.2);
  helices.forEach(m => { const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * ease(neon) / 6) * 6); });
  setNeon(clamp((lt - 1.2) / 2.6));
  skyMat.uniforms.uAur.value = .35 + .65 * clamp(lt / 5);
  glintMat.uniforms.uOn.value = clamp((lt - 2.5) / 2);
  flyMat.uniforms.uOn.value = .55 * clamp((lt - 5) / 2); waterGlow.material.uniforms.uOn.value = clamp((lt - 2) / 3);
  ornaments.forEach(o => { if (!o.popped && lt >= o.popAt) { o.popped = true; o.pop = .0001; if (!o.p.mine || o.item) { score.bell(score.noteFor(popOrder.indexOf(o)), 0, .25); burst(worldOf(o), 24, 1.2); } } });
  if (lt >= 1.0 && !stepLighting.b1) { stepLighting.b1 = true; score.chord(0, 0, .5); burst(topper.position.clone().add(V(0, .8, 0)), 380, 4.5); }
  if (lt >= 7.4 && !stepLighting.b2) { stepLighting.b2 = true; score.chord(2, 0, .45); score.layer('beat', 1); skyMat.uniforms.uFlare.value = 1; }
  if (lt >= 8.4) { phase = 'explore'; setNeon(1); revealUI(); }
}

// ---------------- UI ----------------
const rail = $('#rail');
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function buildRail() {
  rail.innerHTML = '';
  const mine = filled();
  const groups = [['Your ornaments', mine], ['The projects', ornaments.filter(o => !o.p.house && !o.p.mine)], ['Christmas Islands', ornaments.filter(o => o.p.house)]];
  for (const [label, list] of groups) {
    if (!list.length && label !== 'Your ornaments') continue;
    const h = document.createElement('div'); h.className = 'rl'; h.textContent = label; rail.appendChild(h);
    if (label === 'Your ornaments' && !list.length) {
      const b = document.createElement('button'); b.className = 'card add'; b.innerHTML = `<span class="ph"><i>+</i></span><b>Add yours</b><i>up to 24</i>`; b.onclick = openHang; rail.appendChild(b); continue;
    }
    for (const o of list) {
      const b = document.createElement('button'); b.className = 'card' + (o.p.house ? ' house' : ''); b.dataset.i = o.idx;
      b.innerHTML = `<span class="ph ${o.slot.metal}"><img alt="" src="${thumb(o)}"></span><b>${esc(o.item ? o.item.name : o.p.name)}</b><i>${esc(o.item ? (o.item.collection || 'yours') : o.p.by)}</i>`;
      b.onclick = () => select(o); rail.appendChild(b);
    }
  }
  progressUI();
}
const UNLOCKS = [[1, 'Butterflies + melody'], [4, 'Moonbow + drums'], [8, 'Shooting stars + sparkle'], [MAX_MINE, 'A fully dressed tree']];
function progressUI() {
  const n = filled().length;
  $('#prog').innerHTML = `<b>${n}<span>/${MAX_MINE}</span></b><div class="chips">${UNLOCKS.map(([k, t]) => `<span class="${n >= k ? 'on' : ''}">${n >= k ? '✦' : k}&nbsp;${t}</span>`).join('')}</div>`;
  $('#wish').hidden = !n || guest; $('#decorate').textContent = n ? '+ Add more' : '+ Add yours';
  $('#guestBar').hidden = !guest;
}
function applyProgress(animate) {
  const n = filled().length;
  score.layer('melody', n >= 1 ? 1 : 0); score.layer('hats', n >= 4 ? 1 : 0); score.layer('sparkle', n >= 8 ? 1 : 0);
  auraBoost = Math.min(8, n) * .05;
  const unlocked = UNLOCKS.filter(([k]) => n >= k).length;
  if (animate && unlocked > (applyProgress.u || 0)) { const u = UNLOCKS[unlocked - 1]; toast(`Unlocked: ${u[1]} ✦`, 3200); score.shimmer(); }
  applyProgress.u = unlocked; progressUI();
}
function revealUI() {
  document.body.classList.add('lit'); resize();
  controls.enabled = true; controls.autoRotate = true;
  buildRail(); applyProgress(false);
  const o = params.get('o'); if (o) { const t = ornaments.find(x => x.p.slug === o); if (t) setTimeout(() => select(t), 400); }
  if (guest) setTimeout(() => toast('A friend decorated this tree for you ✦', 3600), 600);
}
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), ms); }

function focusOn(o, dur = 1.3) {
  const wp = worldOf(o), oa = o.slot.a, out = V(Math.cos(oa), .32, Math.sin(oa)).normalize();
  const d = 2.4 + o.w * 2.8 + (camera.aspect < .7 ? 1.8 : 0);
  const drop = d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.aspect < .7 ? .3 : .38);
  return flyP(wp.clone().addScaledVector(out, d).add(V(0, .12 - drop, 0)), wp.clone().add(V(0, -drop, 0)), dur, .3);
}
function select(o) {
  if (phase !== 'explore') return;
  if (o.p.mine && !o.item) { if (guest) return; return openHang(o); }
  selected = o; controls.autoRotate = false; score.resume(); score.whoosh(.07);
  focusOn(o); o.spin = 1;
  setTimeout(() => score.bell(score.noteFor(o.idx) + 12, 0, .4), 900);
  document.querySelectorAll('#rail .card').forEach(c => c.classList.toggle('sel', +c.dataset.i === o.idx));
  const card = rail.querySelector(`[data-i="${o.idx}"]`); card && card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  const p = o.p, it = o.item;
  $('#pThumb').src = thumb(o); $('#pThumb').parentElement.className = 'ph ' + o.slot.metal;
  $('#pKicker').textContent = p.house ? 'Christmas Islands' : p.mine ? (guest ? 'Hung by a friend' : 'Your ornament') + ` · ${o.slot.metal} frame` : `${o.slot.metal === 'gold' ? 'Gold' : 'Silver'} frame · project ${PROJECTS.indexOf(p) + 1} of ${PROJECTS.length}`;
  $('#pName').textContent = it ? it.name : p.name;
  $('#pBy').textContent = it ? [it.collection, it.chain ? chainById(it.chain).name : ''].filter(Boolean).join(' · ') || 'Uploaded by you' : (p.house ? p.by : p.by ? 'by ' + p.by : '');
  $('#pBlurb').textContent = p.blurb || (it ? (guest ? 'A friend hung this on their KiSS Tree and sent it to you.' : 'Hanging on your KiSS Tree next to the projects that lit it.') : 'One of the projects lighting up the KiSS Tree this Christmas.');
  const cta = $('#pCta');
  cta.hidden = false;
  if (p.house) { cta.textContent = p.cta[0]; cta.onclick = () => location.href = p.cta[1]; }
  else if (p.url) { cta.textContent = 'Visit ' + p.name; cta.onclick = () => window.open(p.url, '_blank', 'noopener'); }
  else if (it && !guest) { cta.textContent = 'Take it down'; cta.onclick = () => takeDown(o); }
  else if (guest) { cta.textContent = 'Decorate your own'; cta.onclick = startOwn; }
  else cta.hidden = true;
  $('#panel').classList.add('on');
}
function deselect() {
  if (!selected) return; selected = null; $('#panel').classList.remove('on');
  document.querySelectorAll('#rail .card').forEach(c => c.classList.remove('sel'));
  const az = Math.atan2(camera.position.z, camera.position.x);
  flyTo(overCam(az), OVER_T.clone(), 1.4, .3); setTimeout(() => { if (!selected && phase === 'explore') controls.autoRotate = true; }, 4000);
}
$('#pClose').addEventListener('click', deselect);
$('#pShare').addEventListener('click', () => {
  const o = selected; if (!o) return;
  if (o.p.mine) return shareTree();
  share(o.p.house ? `${o.p.name} hangs on the KiSS Tree 💋🎄` : `${o.p.name}${o.p.by ? ' by ' + o.p.by : ''} is an ornament on the KiSS Tree 💋🎄`, `${location.origin}${location.pathname}?o=${o.p.slug}`);
});
async function share(text, url, file) {
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: text + (url ? ' ' + url : '') }); return true; } catch (e) { if (e.name === 'AbortError') return true; } }
  if (!file && navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ text, url }); return true; } catch (e) { if (e.name === 'AbortError') return true; } }
  if (!file) window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'noopener');
  return !file;
}

// picking
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; if (phase === 'explore') controls.autoRotate = false; });
canvas.addEventListener('pointerup', e => {
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (phase !== 'explore' || moved > 8 || dt > 500) return;
  const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects([...hitMeshes, ferryHit], false).find(x => x.object === ferryHit || x.object.userData.o.holder.scale.x > .5 && x.object.userData.o.pivot.visible);
  if (!h) return deselect();
  if (h.object === ferryHit) return select(ornaments.find(o => o.p.slug === 'midnight-ferry'));
  select(h.object.userData.o);
});
window.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeVid(); deselect(); } });

// ---------------- decorate: pull up your assets and hang them ----------------
const D = $('#drawer'); let assets = [], picks = new Set(), chainFilter = 'all', targetSlot = null, lookups = {};
function freeSlots() { return mineOs.filter(o => !o.item && !o.res); }
function openHang(slot) {
  if (guest) return startOwn();
  score.resume(); targetSlot = slot && slot.p ? slot : null;
  D.classList.add('on'); $('#panel').classList.remove('on');
  if (!assets.length) showStep('connect'); else { showStep('pick'); renderGrid(); }
}
function closeDrawer() { D.classList.remove('on'); }
function showStep(s) { D.dataset.step = s; }
function msg(t) { $('#dMsg').textContent = t; }
$('#decorate').addEventListener('click', () => openHang());
$('#dClose').addEventListener('click', closeDrawer);
$('#dBack').addEventListener('click', () => showStep('connect'));
$('#dConnect').addEventListener('click', async () => {
  try { const a = await connectWallet(); $('#dAddr').value = a; lookup(a); }
  catch (e) {
    if (e.message !== 'nowallet') return msg('Wallet connection was cancelled.');
    const here = location.host + location.pathname;
    $('#dMsg').innerHTML = `No wallet in this browser. Paste your wallet address above, or open the tree in your wallet app: <a href="https://metamask.app.link/dapp/${here}">MetaMask</a> · <a href="https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(location.origin + location.pathname)}">Coinbase Wallet</a>`;
  }
});
$('#dLook').addEventListener('click', () => lookup($('#dAddr').value.trim()));
$('#dAddr').addEventListener('keydown', e => { if (e.key === 'Enter') lookup($('#dAddr').value.trim()); });
// A piece whose own picture cannot be fetched (its host refuses the browser, or its gateway is down) is still the
// holder's to hang: it gets its collection's card as a stand-in rather than being left out.
const stand = {};
function standIn(p) { return p ? stand[p.slug] || (stand[p.slug] = drawProject(document.createElement('canvas'), p).toDataURL('image/jpeg', .82)) : ''; }
const artOf = x => ipfs(x.img) || standIn(partnerOf(x));
let lookRun = 0, lookBusy = false, gridT = 0;
const BUILD = 15;   // matches app.js?v= in tree/index.html
async function lookup(a) {
  if (!/^0x[0-9a-fA-F]{40}$/.test(a)) return msg('That doesn\'t look like a wallet address (0x… with 40 characters).');
  const run = ++lookRun; lookBusy = true;
  assets = []; picks.clear(); lookups = {}; chainFilter = 'all';
  showStep('pick'); renderGrid(); msg('Looking through your wallet…');
  const seen = new Map();
  const add = items => {
    if (run !== lookRun) return;
    for (const x of items || []) {
      const p = partnerOf(x), key = `${x.chain}:${x.contract}:${x.id}`;
      if (!p) continue;
      const had = seen.get(key);
      if (had) { if (!had.img && x.img) { had.img = x.img; if (x.name) had.name = x.name; } continue; }
      const it = { ...x, collection: x.collection || p.name, project: p.slug, key }; seen.set(key, it); assets.push(it);
    }
    // redraw the grid at most a few times a second while pieces stream in, not once per piece
    if (!gridT) gridT = setTimeout(() => { gridT = 0; if (run === lookRun) renderGrid(); }, 300);
  };
  // First OpenSea's index (one request through the relay, a few seconds), which fills the grid straight away; then the
  // chain itself, which confirms the count for each collection and walks only the ones where the two disagree. The
  // explorer is read alongside when it answers. If the index does not answer, the chain is walked for everything.
  // Collections on Ethereum (Foxes) go the same way: OpenSea's list first, the contract's own count to confirm.
  let chain = null, explorer = false, index = null, indexErr = '', eth = null;
  const ethP = chainProjects('eth');
  const ex = chainNfts(CHAINS[0], a, 4).then(r => { explorer = true; add(r); }, () => {});
  try {
    index = await indexNfts(a, partnerContracts(), ethP.map(p => p.os).filter(Boolean));
    add(Object.values(index.by).flat()); if (index.eth && index.eth.ok) add(Object.values(index.eth.by).flat());
    if (run === lookRun && assets.length) msg(`Found ${assets.length} so far… checking with the chain`);
  } catch (e) { indexErr = String(e && e.message || e).slice(0, 60); }
  if (run !== lookRun) return;
  await Promise.all([
    rhPartnerNfts(a, partnerContracts(), 40, x => { add([x]); if (run === lookRun) msg(`Found ${assets.length} so far… still looking`); }, index).then(r => { chain = r; add(r); }, () => {}),
    ethP.length ? ethPartnerNfts(a, ethP, 40, index && index.eth).then(r => { eth = r; add(r); }, () => {}) : null,
    ex,
  ]);
  if (run !== lookRun) return; lookBusy = false; clearTimeout(gridT); gridT = 0; renderGrid();
  const ethC = partnerContracts('eth');
  const n = assets.length, failed = [...(chain ? chain.failed : partnerContracts()), ...(ethP.length ? (eth ? eth.failed : ethC) : [])], down = !chain || chain.down, rep = chain && chain.report;
  const names = [...new Set(failed.map(c => { const p = PROJECTS.find(q => (q.contracts || []).includes(c.toLowerCase())); return p ? p.name : ''; }).filter(Boolean))];
  // What happened, for whoever is helping: in the console (F12), and as text behind the "Copy details" link.
  const lines = [`KiSS Tree wallet lookup · ${new Date().toISOString()} · build ${BUILD}`, `wallet ${a}`, `browser ${navigator.userAgent}`,
    `shown ${n} · chain says the wallet holds ${rep ? rep.held : '?'} · not fully checked: ${names.join(', ') || 'none'} · chain reachable: ${down ? 'NO' : 'yes'}${chain && chain.error ? ' (' + chain.error + ')' : ''} · explorer answered: ${explorer ? 'yes' : 'no'}`,
    `OpenSea index: ${index ? `answered in ${index.seconds}s with ${index.count} piece${index.count === 1 ? '' : 's'} (wallet holds ${index.total} NFTs on the chain${index.more ? ', list cut short' : ''})${index.eth ? `; Ethereum: ${index.eth.ok ? index.eth.count + ' piece' + (index.eth.count === 1 ? '' : 's') : 'no answer (' + index.eth.error + ')'}` : ''}` : 'no answer (' + indexErr + ')'}`];
  for (const c of eth ? eth.rows : []) if (c.holds || c.error) lines.push(`  ${c.name}: holds ${c.holds == null ? '?' : c.holds}, listed ${c.listed}, from ${c.from || '?'}${c.error ? ', ERROR ' + c.error : ''}`);
  if (ethP.length && !eth) lines.push('  Ethereum collections: the reader did not finish');
  if (rep) {
    lines.push(`${rep.seconds}s · ${rep.posts} requests (${rep.calls} calls, ${rep.logs} log queries) · told to slow down ${rep.busy}x · retried ${rep.retried} · gave up ${rep.gaveUp}`);
    for (const c of rep.collections) if (c.holds || c.error) lines.push(`  ${(c.name || c.contract).trim()}: holds ${c.holds == null ? '?' : c.holds}, listed ${c.listed}, from ${c.from || '?'}, ${c.spans} spans${c.error ? ', ERROR ' + c.error : ''}`);
    console.info('[KiSS Tree] wallet lookup', rep); if (console.table) console.table(rep.collections.filter(c => c.holds || c.error));
  } else console.warn('[KiSS Tree] wallet lookup: the chain reader did not finish');
  const details = lines.join('\n'), busy = rep && rep.busy ? ` The chain asked us to slow down ${rep.busy} time${rep.busy === 1 ? '' : 's'}.` : '';
  const links = ` <a href="#" id="dRetry">Try again</a> · <a href="#" id="dCopy">Copy details</a>`;
  if (down && !n && index && !index.more) $('#dMsg').innerHTML = `OpenSea shows nothing from the KiSS Tree collections in this wallet (${a.slice(0, 6)}…${a.slice(-4)}), and Robinhood Chain did not answer to double-check.` + links;
  else if (down && !n) $('#dMsg').innerHTML = (explorer ? 'Robinhood Chain did not answer, so this wallet could not be checked properly.' : 'Could not reach Robinhood Chain from this browser, so this wallet was not checked. A slow connection, a VPN or an ad blocker can cause that.') + links;
  else if (names.length) $('#dMsg').innerHTML = `${n ? `Found ${n} piece${n === 1 ? '' : 's'} so far. ` : ''}The network dropped out before ${names.length === 1 ? esc(names[0]) + ' was' : names.length + ' collections were'} fully checked${names.length > 1 && names.length <= 4 ? ' (' + esc(names.join(', ')) + ')' : ''}.${busy}` + links;
  else if (n) msg(`Found ${n} piece${n === 1 ? '' : 's'} from the KiSS Tree collections. Pick up to ${MAX_MINE} to hang on the tree.`);
  else if (chain.held) $('#dMsg').innerHTML = `This wallet holds ${chain.held} piece${chain.held === 1 ? '' : 's'} from the KiSS Tree collections, but the chain has no transfer record to list ${chain.held === 1 ? 'it' : 'them'} from. Send us the details and we will add ${chain.held === 1 ? 'it' : 'them'} by hand. <a href="#" id="dCopy">Copy details</a>`;
  else $('#dMsg').innerHTML = `${ethP.length ? 'Robinhood Chain and Ethereum say' : 'Robinhood Chain says'} this wallet holds nothing from the KiSS Tree collections (${a.slice(0, 6)}…${a.slice(-4)}). If your pieces are in another wallet, look that one up. <a href="#" id="dCopy">Copy details</a>`;
  const rb = $('#dRetry'); if (rb) rb.onclick = e => { e.preventDefault(); lookup(a); };
  const cb = $('#dCopy'); if (cb) cb.onclick = async e => {
    e.preventDefault();
    try { await navigator.clipboard.writeText(details); cb.textContent = 'Copied'; }
    catch (err) { const t = document.createElement('textarea'); t.value = details; t.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { } t.remove(); if (ok) cb.textContent = 'Copied'; else window.prompt('Copy these details:', details); }
  };
}
function renderChips() {
  const all = [{ id: 'all', name: 'All' }, ...CHAINS];
  $('#dChains').innerHTML = all.map(c => {
    const st = c.id === 'all' ? assets.length : lookups[c.id];
    const lab = st === 'loading' ? '…' : st === 'error' ? '!' : st ?? '';
    return `<button data-c="${c.id}" class="${chainFilter === c.id ? 'sel' : ''}">${esc(c.name)}${lab !== '' ? ` <i>${lab}</i>` : ''}</button>`;
  }).join('');
  $('#dChains').querySelectorAll('button').forEach(b => b.onclick = () => { chainFilter = b.dataset.c; renderChips(); renderGrid(); });
}
// The grid keeps its tiles between redraws: pieces stream in over many seconds, and rebuilding the grid for each one
// would throw away every picture that was still loading and start it again.
const tiles = new Map();
function tileFor(x, i = 0) {
  let b = tiles.get(x.key); if (b) return b;
  b = document.createElement('button'); b.className = 'nft'; b.dataset.k = x.key;
  const im = document.createElement('img'); im.alt = ''; im.referrerPolicy = 'no-referrer'; im.decoding = 'async';
  if (i >= 30) im.loading = 'lazy';   // the first rows load at once; a very full wallet's later rows load as they are scrolled to
  // a picture that fails moves to the next IPFS gateway, then to the collection's own card: a tile is never left empty
  im.onerror = () => { const src = im.getAttribute('src') || '', next = otherGateway(src), card = standIn(partnerOf(x)); if (next) im.src = next; else if (card && src !== card) { im.src = card; b.classList.add('noart'); } else im.onerror = null; };
  im.src = artOf(x); b._src = x.img;
  const sp = document.createElement('span'); sp.textContent = x.name; b.append(im, sp);
  if (x.collection) { const em = document.createElement('em'); em.textContent = x.collection; b.append(em); }
  b.onclick = () => {
    const k = x.key, room = freeSlots().length;
    if (picks.has(k)) picks.delete(k); else if (picks.size < room) picks.add(k); else return toast(room ? `The tree has ${room} free place${room === 1 ? '' : 's'}` : 'The tree is full. Take one down to make room.');
    b.classList.toggle('sel', picks.has(k)); countUI();
  };
  tiles.set(x.key, b); return b;
}
function renderGrid() {
  const g = $('#dGrid'); const list = assets.filter(x => chainFilter === 'all' || x.chain === chainFilter);
  const keep = new Set(list.map(x => x.key));
  for (const [k, b] of tiles) if (!keep.has(k)) { b.remove(); tiles.delete(k); }
  let at = g.firstElementChild;
  let i = 0;
  for (const x of list) {
    const b = tileFor(x, i++);
    if (b._src !== x.img) { b._src = x.img; b.classList.remove('noart'); b.querySelector('img').src = artOf(x); b.querySelector('span').textContent = x.name; }   // a better picture arrived for a piece already shown
    b.classList.toggle('sel', picks.has(x.key));
    if (b === at) at = at.nextElementSibling; else g.insertBefore(b, at);
  }
  while (at) { const n = at.nextElementSibling; at.remove(); at = n; }
  countUI();
}
function countUI() {
  const room = freeSlots().length, n = picks.size;
  $('#dHang').disabled = !n; $('#dHang').textContent = n ? `Hang ${n} on the tree ✦` : 'Pick your ornaments';
  $('#dRoom').textContent = `${room} of ${MAX_MINE} places free`;
}
$('#dHang').addEventListener('click', async () => {
  const chosen = assets.filter(x => picks.has(x.key)); if (!chosen.length) return;
  picks.clear(); closeDrawer(); selected = null; $('#panel').classList.remove('on'); controls.autoRotate = false;
  let first = true;
  for (const x of chosen) {
    const slot = (first && targetSlot && !targetSlot.item) ? targetSlot : nearestFree(x); first = false; if (!slot) break;
    try { await hang(x, slot, chosen.length <= 4); } catch (e) { toast(`Couldn't load "${x.name}". Skipped it.`); }
  }
  targetSlot = null; saveMine(); buildRail(); applyProgress(true);
  if (chosen.length > 4) flyTo(overCam(Math.atan2(camera.position.z, camera.position.x)), OVER_T.clone(), 1.4, .4);
  setTimeout(() => { if (phase === 'explore' && filled().length) toast(filled().length >= MAX_MINE ? 'Your tree is fully dressed. Make a wish ✦' : 'Make a wish when your tree is ready ✦', 3200); }, 1800);
});
function nearestFree(x) {
  const p = x && partnerOf(x), az = Math.atan2(camera.position.z, camera.position.x);
  const score = o => (o.covers ? (p && o.covers.p === p ? 100 : o.covers.p.house ? 20 : 50) : 0) + Math.cos(o.slot.a - az) * 2 - o.slot.ti * .3;
  return freeSlots().sort((a, b) => score(b) - score(a))[0];
}
async function hang(x, o, flyEach) {
  o.res = true; let el; try { el = await loadImage(artOf(x)).catch(e => { const s = standIn(partnerOf(x)); if (!s || !x.img) throw e; return loadImage(s); }); } finally { o.res = false; }
  o.item = { ...x, el }; paint(o); o.body.visible = true;
  if (phase !== 'explore' && phase !== 'lighting') { o.pop = o.popped ? 1 : 0; return; }
  if (flyEach) await focusOn(o, 1.0);
  o.pop = .0001; o.drop = 1; o.popped = true;
  score.bell(score.noteFor(filled().length + 3) + 12, 0, .5); score.bell(score.noteFor(filled().length + 5) + 12, .12, .35);
  setTimeout(() => burst(worldOf(o), 160, 2.4), 450);
  await wait(flyEach ? 900 : 350);
}
function takeDown(o) {
  o.item = null; paint(o); o.body.visible = false; burst(worldOf(o), 60, 1.6); score.whoosh(.06, .5);
  $('#panel').classList.remove('on'); selected = null; saveMine(); buildRail(); applyProgress(false);
}

// persistence + share links
const KEY = 'kiss-tree-v2';
function saveMine() {
  if (guest) return;
  const items = mineOs.filter(o => o.item).map(o => { const { el, ...it } = o.item; return { k: o.p.k, ...it }; });
  try { localStorage.setItem(KEY, JSON.stringify({ items })); } catch (e) { try { localStorage.setItem(KEY, JSON.stringify({ items: items.filter(i => i.kind === 'nft') })); } catch (e2) { } }
}
function treeCode() {
  return mineOs.filter(o => o.item && o.item.kind === 'nft' && (o.item.chain === 'rh' || o.item.chain === 'eth')).map(o => `${o.item.contract.replace(/^0x/, '').slice(0, 8).toLowerCase()}.${o.item.id}`).join('_');
}
function treeLink() { const c = treeCode(); return location.origin + location.pathname + (c ? '?t=' + c : ''); }
function shareTree() { share(`I decorated the KiSS Tree 💋🎄 come hang yours`, treeLink()); }
let guest = false;
async function pool(list, n, fn) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) await fn(list[i++]); })); }
async function restore() {
  const t = params.get('t');
  if (t) {
    guest = true;
    const all = [...partnerContracts(), ...partnerContracts('eth')], onEth = new Set(partnerContracts('eth'));
    const parts = t.split('_').slice(0, MAX_MINE).map(s => s.split('.')).filter(p => p.length === 2 && /^[0-9a-f]{8}$/i.test(p[0]) && /^\d+$/.test(p[1]));
    await pool(parts, 4, async ([pre, id]) => {
      const c = all.find(a => a.toLowerCase().startsWith('0x' + pre.toLowerCase())); if (!c) return;
      try { const eth = onEth.has(c), it = eth ? await ethTokenInstance(c, id, (PROJECTS.find(q => (q.contracts || []).includes(c)) || {}).name || '') : await rhTokenInstance(c, id); if (!partnerOf(it)) return; const o = nearestFree(it); if (o) await hang({ ...it, key: (eth ? 'eth' : 'rh') + c + id }, o, false); } catch (e) { }
    });
    return;
  }
  const d = params.get('d');
  if (d) {
    guest = true;
    const parts = d.split('~').slice(0, MAX_MINE).map(s => s.split('.')).filter(p => p.length === 4 && /^[0-9a-f]{40}$/i.test(p[1]));
    await pool(parts, 4, async ([chain, c, id, k]) => {
      try { const it = chain === 'rh' ? await rhTokenInstance('0x' + c, id) : await tokenInstance(chain, '0x' + c, id); if (!partnerOf(it)) return; const o = nearestFree(it); if (o) await hang({ ...it, key: chain + c + id }, o, false); } catch (e) { }
    });
    return;
  }
  let data = null; try { data = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
  if (!data) { try { const m = JSON.parse(localStorage.getItem('kiss-tree-mine') || 'null'); if (m && m.img) data = { items: [{ ...m, chain: m.contract ? 'rh' : '', k: 0 }] }; } catch (e) { } }
  if (data && data.items) await pool(data.items.filter(it => partnerOf(it)), 4, async it => { const o = nearestFree(it); if (o) { try { await hang(it, o, false); } catch (e) { } } });
}
function startOwn() {
  guest = false; mineOs.forEach(o => { o.item = null; paint(o); o.body.visible = false; });
  history.replaceState(null, '', location.pathname);
  restore().then(() => { buildRail(); applyProgress(false); $('#panel').classList.remove('on'); toast('This is your tree now ✦'); });
}
$('#guestOwn').addEventListener('click', startOwn);

// ---------------- make a wish ----------------
const HEART = []; for (let i = 0; i < 160; i++) { const t = i / 160 * Math.PI * 2; HEART.push([16 * Math.pow(Math.sin(t), 3), 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)]); }
function heartBurst(at, scale = .09) {
  for (const [x, y] of HEART) {
    const i = burstHead; burstHead = (burstHead + 1) % BURST;
    bP.set([at.x, at.y, at.z], i * 3);
    const az = Math.atan2(camera.position.x - at.x, camera.position.z - at.z), cx = Math.cos(az), sx = Math.sin(az);
    bV.set([x * scale * cx, y * scale + 1.8, -x * scale * sx], i * 3); bL[i] = 1.6 + Math.random() * .4;
    const c = Math.random() < .7 ? PINK : new THREE.Color(1, 1, 1); bC.set([c.r * 3.2, c.g * 3.2, c.b * 3.2], i * 3);
  }
}
async function wish() {
  if (phase !== 'explore') return;
  phase = 'wish'; selected = null; $('#panel').classList.remove('on'); document.body.classList.add('cine'); controls.enabled = false; controls.autoRotate = false;
  score.whoosh(.1, 1.4);
  const az = Math.atan2(camera.position.z, camera.position.x);
  await flyP(V(Math.cos(az) * 7, H + 2.2, Math.sin(az) * 7), V(0, H + .6, 0), 2.2, .6);
  caption('Make a wish…', 'big'); score.buzz(.5);
  await wait(1600);
  heartBurst(topper.position.clone().add(V(0, 1, 0))); score.chord(0, 0, .6); score.shimmer(); skyMat.uniforms.uFlare.value = 1.2;
  await wait(700);
  caption(''); flyTo(overCam(az + .9), OVER_T.clone(), 5, 2);
  for (let i = 0; i < 6; i++) setTimeout(() => burst(V((Math.random() - .5) * 6, 2 + Math.random() * (H - 2), (Math.random() - .5) * 6), 120, 3), 600 * i / TS());
  await wait(5200);
  caption('Merry KiSSmas', 'big'); score.chord(3, 0, .5);
  await wait(2400);
  caption(''); phase = 'explore'; document.body.classList.remove('cine'); controls.enabled = true; controls.autoRotate = true;
  $('#recAsk').classList.add('on');
}
$('#wish').addEventListener('click', wish);
$('#recAskGo').addEventListener('click', () => { $('#recAsk').classList.remove('on'); record(); });
$('#recAskNo').addEventListener('click', () => $('#recAsk').classList.remove('on'));

// ---------------- record + share a video ----------------
const REC_LEN = 13, RW = 720, RH = 1280;
let rec = null;
function pickMime() {
  const opts = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return opts.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
}
async function record() {
  if (phase !== 'explore') return;
  const rc = $('#recView');
  if (!window.MediaRecorder || !rc.captureStream) { toast('This browser can\'t record video. Saving a postcard instead.'); return postcard(); }
  score.resume(); selected = null; $('#panel').classList.remove('on'); closeDrawer();
  phase = 'rec'; document.body.classList.add('recording'); controls.enabled = false; controls.autoRotate = false; fly = null;
  rc.width = RW; rc.height = RH;
  renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); composer.setPixelRatio(1); composer.setSize(RW, RH);
  camera.clearViewOffset(); camera.aspect = RW / RH; camera.updateProjectionMatrix();
  const stream = rc.captureStream(30);
  if (score.rec) score.rec.stream.getAudioTracks().forEach(t => stream.addTrack(t));
  const mime = pickMime(), chunks = [];
  let mr; try { mr = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 8e6 } : { videoBitsPerSecond: 8e6 }); }
  catch (e) { endRec(); toast('Recording isn\'t available here. Saving a postcard instead.'); return postcard(); }
  mr.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
  mr.onstop = () => { const type = mr.mimeType || mime || 'video/webm'; showVid(new Blob(chunks, { type }), type); };
  rec = { t: 0, mr, a0: Math.atan2(camera.position.z, camera.position.x), wished: false, ctx: rc.getContext('2d') };
  $('#recDot').classList.add('on');
  mr.start(250);
}
function endRec() {
  phase = 'explore'; document.body.classList.remove('recording'); $('#recDot').classList.remove('on');
  resize(); controls.enabled = true; camera.position.copy(overCam(rec ? rec.a0 : Math.PI / 2)); controls.target.copy(OVER_T); rec = null;
}
function stepRec(dt) {
  rec.t += dt; const t = rec.t, k = clamp(t / 9);
  if (t < 9) {
    const a = rec.a0 + ease(k) * Math.PI * 1.6, r = baseDist * (1.05 - .3 * k) * 1.05, y = 2.2 + ease(k) * 4.5;
    camera.position.set(Math.cos(a) * r, y, Math.sin(a) * r); controls.target.set(0, H * .45 + k * 1.5, 0);
  } else {
    const e = ease(clamp((t - 9) / 3)), a = rec.a0 + Math.PI * 1.6 + e * .6, r = baseDist * .78 * (1 - e * .55), y = 6.7 + e * (H - 4.2);
    camera.position.set(Math.cos(a) * r, y, Math.sin(a) * r); controls.target.set(0, H * .45 + 1.5 + e * (H * .55 - .8), 0);
    if (t > 10.6 && !rec.wished) { rec.wished = true; heartBurst(topper.position.clone().add(V(0, 1, 0))); score.chord(0, 0, .55); score.shimmer(); skyMat.uniforms.uFlare.value = 1; }
  }
  camera.lookAt(controls.target);
}
function compositeRec() {
  const x = rec.ctx, t = rec.t;
  x.drawImage(renderer.domElement, 0, 0, RW, RH);
  const fadeIn = clamp(t / .6), fadeOut = clamp((REC_LEN - t) / .6);
  if (fadeIn < 1 || fadeOut < 1) { x.fillStyle = `rgba(8,3,22,${1 - Math.min(fadeIn, fadeOut)})`; x.fillRect(0, 0, RW, RH); }
  const ta = clamp((t - .4) / 1) * clamp((7.5 - t) / 1);
  let g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(10,4,30,.55)'); g.addColorStop(1, 'rgba(10,4,30,0)'); x.fillStyle = g; x.fillRect(0, 0, RW, 260);
  x.textAlign = 'center'; x.save(); x.globalAlpha = Math.max(ta, clamp((t - 11.2) / .8));
  x.shadowColor = '#ff3cac'; x.shadowBlur = 26; x.fillStyle = '#fff'; x.font = '92px Neonderthaw, cursive'; x.fillText('The KiSS Tree', RW / 2, 128);
  x.shadowBlur = 0; x.font = '600 24px Fredoka, sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)';
  const n = filled().length; x.fillText(n ? `decorated with ${n} of my own ornament${n === 1 ? '' : 's'}` : 'a neon white Christmas under the northern lights', RW / 2, 172);
  x.restore();
  g = x.createLinearGradient(0, RH - 220, 0, RH); g.addColorStop(0, 'rgba(10,4,30,0)'); g.addColorStop(1, 'rgba(10,4,30,.75)'); x.fillStyle = g; x.fillRect(0, RH - 220, RW, 220);
  x.font = '600 22px Fredoka, sans-serif'; x.fillStyle = 'rgba(255,255,255,.8)';
  x.fillText(`with ${PROJECTS.slice(0, 3).map(p => p.name).join(', ')} and ${PROJECTS.length - 3} more`, RW / 2, RH - 92);
  x.fillStyle = '#f3dc9a'; x.font = '700 28px Fredoka, sans-serif'; x.fillText('christmasislands.co/tree', RW / 2, RH - 52);
  if (t > 11.3) { x.save(); x.globalAlpha = clamp((t - 11.3) / .6); x.shadowColor = '#ff3cac'; x.shadowBlur = 30; x.fillStyle = '#fff'; x.font = '110px Neonderthaw, cursive'; x.fillText('Merry KiSSmas', RW / 2, RH * .5); x.restore(); }
}
let vidBlob = null, vidUrl = '';
function showVid(blob, type) {
  endRec(); vidBlob = blob; if (vidUrl) URL.revokeObjectURL(vidUrl); vidUrl = URL.createObjectURL(blob);
  const ext = type.includes('mp4') ? 'mp4' : 'webm';
  const v = $('#vid'); v.src = vidUrl; v.play().catch(() => { });
  $('#vidDl').href = vidUrl; $('#vidDl').download = `kiss-tree.${ext}`;
  $('#vidShare').onclick = async () => { const f = new File([blob], `kiss-tree.${ext}`, { type: type.split(';')[0] }); const ok = await share('I decorated the KiSS Tree 💋🎄 come hang yours', treeLink(), f); if (!ok) { $('#vidDl').click(); toast('Saved. Post it anywhere ✦'); } };
  $('#vidX').onclick = shareTree;
  $('#vidCopy').onclick = () => navigator.clipboard && navigator.clipboard.writeText(treeLink()).then(() => toast('Link copied'));
  $('#vidBox').classList.add('on');
}
function closeVid() { $('#vidBox').classList.remove('on'); const v = $('#vid'); v.pause(); }
$('#vidClose').addEventListener('click', closeVid);
$('#vidAgain').addEventListener('click', () => { closeVid(); record(); });
$('#vidPhoto').addEventListener('click', () => { closeVid(); postcard(); });
$('#recBtn').addEventListener('click', record);
$('#photoBtn').addEventListener('click', postcard);

// ---------------- postcard (still) ----------------
async function postcard() {
  if (phase !== 'explore') return;
  $('#panel').classList.remove('on'); controls.autoRotate = false;
  const az = Math.atan2(camera.position.z, camera.position.x);
  camera.clearViewOffset(); camera.aspect = 1080 / 1350; camera.updateProjectionMatrix();
  await flyP(V(Math.cos(az) * baseDist * .95, H * .55, Math.sin(az) * baseDist * .95), V(0, H * .52, 0), 1.1, .2);
  renderer.setPixelRatio(1); renderer.setSize(1080, 1350, false); composer.setPixelRatio(1); composer.setSize(1080, 1350); composer.render();
  const W2 = 1080, H2 = 1350, c = document.createElement('canvas'); c.width = W2; c.height = H2; const x = c.getContext('2d');
  x.drawImage(renderer.domElement, 0, 0, W2, H2);
  let g = x.createLinearGradient(0, H2 * .72, 0, H2); g.addColorStop(0, 'rgba(12,5,34,0)'); g.addColorStop(1, 'rgba(12,5,34,.9)'); x.fillStyle = g; x.fillRect(0, 0, W2, H2);
  g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(12,5,34,.7)'); g.addColorStop(1, 'rgba(12,5,34,0)'); x.fillStyle = g; x.fillRect(0, 0, W2, 260);
  x.textAlign = 'center'; x.fillStyle = '#fff'; x.shadowColor = '#ff3cac'; x.shadowBlur = 30; x.font = '120px Neonderthaw, cursive'; x.fillText('The KiSS Tree', W2 / 2, 150);
  x.shadowBlur = 0; x.font = '600 32px Fredoka, sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)';
  const n = filled().length; x.fillText(n ? (guest ? `${n} ornament${n === 1 ? '' : 's'} hung on it` : `I hung ${n} ornament${n === 1 ? '' : 's'} on it`) : 'a neon white Christmas under the northern lights', W2 / 2, H2 - 110);
  x.fillStyle = '#f3dc9a'; x.font = '700 32px Fredoka, sans-serif'; x.fillText('christmasislands.co/tree', W2 / 2, H2 - 56);
  const blob = await new Promise(r => c.toBlob(r, 'image/png')); resize();
  const url = URL.createObjectURL(blob); const file = new File([blob], 'kiss-tree.png', { type: 'image/png' });
  const v = $('#vid'); v.removeAttribute('src'); $('#vidBox').classList.add('on', 'photo'); $('#vidImg').src = url; $('#vidDl').href = url; $('#vidDl').download = 'kiss-tree.png';
  $('#vidShare').onclick = async () => { const ok = await share('I decorated the KiSS Tree 💋🎄 come hang yours', treeLink(), file); if (!ok) $('#vidDl').click(); };
  $('#vidX').onclick = shareTree; $('#vidCopy').onclick = () => navigator.clipboard && navigator.clipboard.writeText(treeLink()).then(() => toast('Link copied'));
}
$('#vidBox').addEventListener('transitionend', () => { if (!$('#vidBox').classList.contains('on')) $('#vidBox').classList.remove('photo'); });

// ---------------- frame loop ----------------
const tmpC = new THREE.Color(), STORY0 = STORY[0];
let last = performance.now();
camera.position.copy(STORY0.from); controls.target.copy(STORY0.at); camera.lookAt(STORY0.at);
let slowMs = 16;
function frame(now) {
  requestAnimationFrame(frame);
  // While a wallet lookup is running on a machine that is already struggling to draw the tree, draw it only a few times
  // a second (once a second on a very slow one) so the answers from the chain are not left waiting behind the picture.
  if (!lookBusy) slowMs += (Math.min(400, now - last) - slowMs) * .05;
  else if (D.classList.contains('on') && slowMs > 30 && now - last < (slowMs > 90 ? 1000 : 250)) return;
  const raw = (now - last) / 1000; last = now; let dt = phase === "rec" ? Math.min(.25, raw) : Math.min(.05, raw) * TS(); clock += dt;
  for (const m of [skyMat, snowMat, glintMat, flyMat, hookMat, waterGlow.material]) m.uniforms.uTime.value = clock; grade.uniforms.uTime.value = clock;
  if (phase === 'lighting') stepLighting(dt);
  if (ARRIVE && chase && (phase === 'title' || phase === 'story')) chaseCam();
  else if (phase === 'title') { camera.position.copy(STORY0.from).add(V(Math.sin(clock * .15) * 1.5, Math.sin(clock * .2) * .3, 0)); camera.lookAt(STORY0.at); }
  if (phase === 'rec') stepRec(dt); else stepFly(dt);
  const lit = phase === 'explore' || phase === 'wish' || phase === 'rec';
  if (lit) {
    skyMat.uniforms.uAur.value += ((1 + auraBoost) - skyMat.uniforms.uAur.value) * Math.min(1, dt);
    const n = filled().length;
    flyMat.uniforms.uOn.value += ((n >= 1 ? 1 : .55) - flyMat.uniforms.uOn.value) * Math.min(1, dt * .8);
    skyMat.uniforms.uBow.value += ((n >= 3 ? 1 : 0) - skyMat.uniforms.uBow.value) * Math.min(1, dt * .5);
    skyMat.uniforms.uStars.value = n >= 5 ? 1 : 0;
    hookMat.uniforms.uOn.value += ((guest ? 0 : D.classList.contains('on') ? 1.4 : .75) - hookMat.uniforms.uOn.value) * Math.min(1, dt * 3);
  }
  skyMat.uniforms.uFlare.value *= Math.pow(.6, dt);
  const az = Math.atan2(camera.position.x, camera.position.z);
  topper.rotation.y = az; topper.position.y = H - .15 + Math.sin(clock * 1.2) * .03; waterRig.rotation.y = az;
  if (flickerAt !== null) {
    const f = clock - flickerAt;
    const k = f < 1.1 ? ((Math.sin(f * 90) > .2 && Math.random() > .35) ? 1 : .08) * clamp(f / .4 + .3) : 1;
    setTopper(k * (.92 + .08 * Math.sin(clock * 2.1))); bow.scale.setScalar(Math.min(1, easeOutBack(clamp(f / .9))));
  }
  const on = phase === 'title' || phase === 'story' || phase === 'ready' ? -1 : (phase === 'lighting' ? lt : 99);
  for (let i = 0; i < BULBS; i++) {
    const b = bulbData[i], start = 1.6 + (b.y / H) * 3.4; let k = on < start ? 0 : clamp((on - start) * 4);
    k *= .55 + .45 * Math.sin(clock * b.sp + b.ph) ** 2;
    tmpC.copy(b.col).multiplyScalar(k * 2.5 + (on < start ? .35 : 0)); bulbs.setColorAt(i, tmpC);
  }
  bulbs.instanceColor.needsUpdate = true;
  for (const o of ornaments) {
    if (o.pop > 0 && o.pop < 1) o.pop = Math.min(1, o.pop + dt / .7);
    o.holder.scale.setScalar(Math.max(.001, o.pop > 0 ? easeOutBack(o.pop) : .001));
    if (o.drop) { o.drop = Math.max(0, o.drop - dt / .8); o.holder.position.y = ease(o.drop) * 1.6; }
    o.holder.rotation.z = Math.sin(clock * .9 + o.ph) * .035;
    if (o.spin > 0) { o.spin = Math.max(0, o.spin - dt / 1.1); o.holder.rotation.y = o.spin ? ease(1 - o.spin) * Math.PI * 2 : 0; }
    const sel = selected === o ? 1 : 0; o.glow += (sel - o.glow) * Math.min(1, dt * 3);
    o.artMat.color.setScalar(.27 + o.glow * (.06 + .03 * Math.sin(clock * 3)));
    if (o.hook) o.hook.visible = !o.item && lit && !o.covers && D.classList.contains('on');
    if (!o.p.mine) o.pivot.visible = !coveredBy(o);
  }
  const sailing = ARRIVE && (phase === 'title' || phase === 'story' || phase === 'ready' || phase === 'lighting');
  if (sailing) {
    arriveT += dt; const k = Math.min(1, arriveT / ARRIVE_LEN), e = 1 - Math.pow(1 - k, 2.2);
    ferry.position.set(DOCK.x + 1.2 * (1 - e) * Math.sin(arriveT * .2), -.1 + Math.sin(clock * 1.3) * .05, DOCK.z + 85 * (1 - e));
    ferry.rotation.y = Math.PI / 2 + Math.sin(arriveT * .2) * .05; ferry.rotation.z = Math.sin(clock * 1.1) * .035;
  } else {
    const fr = 25;
    if (ferryA0 === null) ferryA0 = ARRIVE ? Math.atan2(DOCK.z, DOCK.x) - clock * .022 : 2.2;
    const fa = clock * .022 + ferryA0; ferry.position.set(Math.cos(fa) * fr, -.1 + Math.sin(clock * 1.3) * .04, Math.sin(fa) * fr); ferry.rotation.y = -fa; ferry.rotation.z = Math.sin(clock * 1.1) * .03;
  }
  stepBurst(dt);
  if (!fly && phase !== 'rec' && phase !== 'title') controls.update();
  composer.render();
  if (phase === 'rec' && rec) { compositeRec(); if (rec.t >= REC_LEN && rec.mr.state === 'recording') rec.mr.stop(); }
}

// ---------------- boot ----------------
const fontsReady = Promise.race([Promise.all(['700 60px Fredoka', '600 26px Fredoka', '80px Neonderthaw'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]);
resize();
fontsReady.then(async () => {
  ornaments.forEach(paint);
  document.body.classList.add('ready');
  requestAnimationFrame(t => { last = t; frame(t); });
  restore().then(() => { if (phase === 'explore') { buildRail(); applyProgress(false); } });
  if (params.get('o') || params.get('d') || params.get('t') || params.get('skip')) lightUp(true);
});
{ const c = $('#count'); if (c) c.textContent = PROJECTS.length; }
window.__tree = { bloom, renderer, scene, skyMat, lightUp, readyToLight, select: i => select(ornaments[i]), ornaments, mineOs, hang, deselect, postcard, record, wish, get phase() { return phase; }, camera, controls, assets, renderGrid, renderChips, showStep, lookup };

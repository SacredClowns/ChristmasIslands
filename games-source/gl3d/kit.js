/* Shared 3D stage kit for the island games (three.js r160).
   One WebGL canvas under the 2D overlay, bloom, a night sky, sparks and fireworks, a coach that talks to the player,
   adaptive quality, and the frame loop that shows the stage only while its island is on screen.
   Each island module builds its own world on top of this and plugs into the island engine the way Bell Tower does. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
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


/* ---------- the painted skies ----------
   One look per island: the painting that hangs behind its game. Change a colour here and that island's whole sky changes.
   neb: the two nebula colours, nebAmt: how strong; cloud: 0 none .. 1 heavy, cloudC body, cloudL the moonlit edge;
   ridge: far mountains and islands on the horizon (0 none), ridgeC their colour, lights: lit windows on those far islands;
   halo: ring round the moon; band: the tilt of the Milky Way; grade: vig(nette), grain, sh(adow tint), hi(ghlight tint), amt;
   atmo: d(ensity), h(eight falloff), y (water level), a(mount) of the depth haze, ao and cs (contact shadow) strength, blur (motion blur shutter). */
export const LOOKS = {
  0:  { neb: [0x1c3a6e, 0x6a5a9e], nebAmt: .5,  cloud: .4,  cloudC: 0x18203e, cloudL: 0x9fb4e8, ridge: .8,  ridgeC: 0x0a1230, lights: 1,   halo: .4, band: [.35, .8, .2],  grade: { sh: 0x0a1230, hi: 0xfff2dc } },
  1:  { neb: [0x1e448a, 0x7a66b8], nebAmt: .55, cloud: .55, cloudC: 0x1a2446, cloudL: 0xa8c0f4, ridge: .9,  ridgeC: 0x0a1230, lights: 1.2, halo: .7, band: [.3, .85, .25], grade: { sh: 0x0a1434, hi: 0xfff0d8 } },
  3:  { neb: [0x2a2a86, 0x7a4aa0], nebAmt: .8,  cloud: .2,  cloudC: 0x14183a, cloudL: 0x9aa8ea, ridge: 0,   ridgeC: 0x070a22, lights: 0,   halo: .3, band: [.1, .7, .6],   grade: { sh: 0x0a0c30, hi: 0xffe8c4 } },
  4:  { neb: [0x74305e, 0xc86a8e], nebAmt: .75, cloud: .62, cloudC: 0x2c1838, cloudL: 0xffa8c6, ridge: .7,  ridgeC: 0x180a26, lights: 1,   halo: .5, band: [.5, .7, -.2],  grade: { sh: 0x1a0a28, hi: 0xffe6ee } },
  5:  { atmo: { a: .12 }, neb: [0x1c5e70, 0x3a7ab4], nebAmt: .7,  cloud: .4,  cloudC: 0x122036, cloudL: 0x9fe4ea, ridge: .6,  ridgeC: 0x081424, lights: 1.3, halo: .4, band: [.2, .8, .4],   grade: { sh: 0x061a24, hi: 0xffe4c0 } },
  6:  { neb: [0x1a5e4e, 0x2a6a8e], nebAmt: .5,  cloud: .3,  cloudC: 0x101e30, cloudL: 0xa8e8d0, ridge: 1.3, ridgeC: 0x07101e, lights: .4,  halo: .5, band: [.4, .8, .1],   grade: { sh: 0x061a1c, hi: 0xf4ffe8 } },
  7:  { atmo: { a: .1 }, neb: [0x4a3a2a, 0x6a4a3a], nebAmt: .4,  cloud: .3,  cloudC: 0x141826, cloudL: 0xd8c0a0, ridge: .5,  ridgeC: 0x080a14, lights: .8,  halo: .3, band: [.3, .8, .3],   grade: { sh: 0x1a0e06, hi: 0xffe2b4, vig: .7 } },
  8:  { neb: [0x1c3e72, 0x5e3e92], nebAmt: .7,  cloud: .12, cloudC: 0x0a1222, cloudL: 0x8ad8c8, ridge: .5,  ridgeC: 0x040a14, lights: .6,  halo: 0,  band: [.25, .75, .5],  grade: { sh: 0x04121c, hi: 0xeafff4 } },
  9:  { neb: [0x2a4c8e, 0x6a8cc4], nebAmt: .6,  cloud: .36, cloudC: 0x14223e, cloudL: 0xc4dcff, ridge: 1.1, ridgeC: 0x0a1630, lights: .7,  halo: 1,  band: [.35, .8, .2],   grade: { sh: 0x081834, hi: 0xf2f8ff } },
  10: { neb: [0x702a1a, 0x8e4a2a], nebAmt: .5,  cloud: .5,  cloudC: 0x1e1218, cloudL: 0xffa868, ridge: .6,  ridgeC: 0x0e080c, lights: .4,  halo: .3, band: [.3, .8, .3],   grade: { sh: 0x180806, hi: 0xffdcae } },
  11: { neb: [0x3c2c80, 0x7c5cb4], nebAmt: .6,  cloud: .7,  cloudC: 0x1e1c48, cloudL: 0xc8b8ff, ridge: 0,   ridgeC: 0x100e2c, lights: 0,   halo: .6, band: [.4, .8, -.1],  grade: { sh: 0x100c30, hi: 0xffecc8 } },
  12: { neb: [0x2c3c9e, 0xa07c40], nebAmt: .7, cloud: .15, cloudC: 0x0e1430, cloudL: 0xb0c0ff, ridge: .4,  ridgeC: 0x060a1e, lights: 1.6, halo: .4, band: [.15, .7, .55], grade: { sh: 0x080c2c, hi: 0xfff0cc } },
};
const N3 = 'float h31(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}' +
  'float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
  'float fbm3(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,4.1);a*=.5;}return s;}';
/* shared by the dome and the stars, so stars never show through a mountain or a cloud */
const SKYFN = 'vec2 eq(vec3 d){return vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);}' +
  'float h11(float p){return fract(sin(p*127.1)*43758.5453);}' +
  'float n1p(float x,float P,float s){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h11(mod(i,P)+s),h11(mod(i+1.,P)+s),f);}' +
  'float ridgeF(float u,float s){return n1p(u*9.,9.,s)*.55+n1p(u*23.,23.,s+3.)*.28+n1p(u*61.,61.,s+7.)*.12+n1p(u*151.,151.,s+11.)*.05;}' +
  'float ridge1(float u,float k){return k*(.018+.15*ridgeF(u,1.));}float ridge2(float u,float k){return k*(.005+.065*ridgeF(u+.37,31.));}' +
  'float cloudAt(sampler2D paint,vec2 uv,float h,float cloud,float time,out float raw){raw=texture2D(paint,uv+vec2(time*.0006,0.)).b;float low=smoothstep(.8,.0,h);float thr=mix(.74,.36,cloud*(.35+.65*low));return smoothstep(thr,thr+.2,raw)*step(.001,cloud);}';


/* ---------- shared scenery ---------- */
/* a fir tier: a cone whose skirt breaks into drooping bough tips, so stacked tiers read as a fir. Same size and origin as ConeGeometry(r, h). */
export function firGeo(r, h, n = 7, droop = .16) {
  const pos = [], top = [0, h / 2, 0], m = n * 2, ring = [];
  for (let i = 0; i < m; i++) { const a = i / m * TAU, tip = i % 2 === 0, rr = tip ? r : r * .6; ring.push([Math.cos(a) * rr, -h / 2 + (tip ? -h * droop : h * .1), Math.sin(a) * rr]); }
  for (let i = 0; i < m; i++) { const a = ring[i], b = ring[(i + 1) % m]; pos.push(...top, ...b, ...a, 0, -h / 2 + h * .12, 0, ...a, ...b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
/* a snow-capped peak: a cone broken into crags, rock below and snow above (vertex colours; use a material with vertexColors and flatShading). Same size as ConeGeometry(r, h). */
export function peakGeo(r, h, seed = 1, rock = 0x2a3458, snow = 0xd8e2fa) {
  const g = new THREE.ConeGeometry(r, h, 11, 6).toNonIndexed(), P = g.attributes.position, R = rng(seed * 7919 + 3), ox = R() * 50, oz = R() * 50, C = new Float32Array(P.count * 3), cr = new THREE.Color(rock), cs = new THREE.Color(snow), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = (y + h / 2) / h;
    if (u < .999 && Math.hypot(x, z) > r * .01) { const n = fbm(x / r * 2.2 + ox, z / r * 2.2 + oz + u * 3) - .5, n2 = fbm(x / r * 5 + oz, z / r * 5 + ox) - .5, k = 1 + n * 1.1 * (1 - u); P.setXYZ(i, x * k + n2 * r * .1, y + n * h * .2 * sm(.05, .3, u), z * k + n * r * .1); }
    c.copy(cr).lerp(cs, sm(.4, .62, u + (fbm(x / r * 4 + ox, z / r * 4) - .5) * .4)); C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
}


/* ====================================================================================================================
   THE RENDER PIPELINE (shared by every island that uses this kit)
   scene → HDR colour + depth → contact shadows, ambient occlusion, atmospheric depth → temporal anti-aliasing and
   camera motion blur → bloom → filmic tone map → anti-aliasing fallback → grade.
   Lighting comes from each island's own sky, baked to an HDR environment. Every standard material gets detail normal
   and roughness maps. Three quality steps: 2 = everything, 1 = no AO / TAA / motion blur (phones start here), 0 = the
   plain path. It steps down by itself when frames run slow. Add ?q=0, ?q=1 or ?q=2 to the address to pin a step.
   ==================================================================================================================== */
const QPIN = (() => { try { const m = /[?&]q=([0-2])/.exec(location.search); return m ? +m[1] : null; } catch (e) { return null; } })();
const FSV = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const HAL2 = [.5, .25, .75, .125, .625, .375, .875, .0625], HAL3 = [.3333, .6667, .1111, .4444, .7778, .2222, .5556, .8889];
const lum = c => .2126 * c.r + .7152 * c.g + .0722 * c.b;

/* one tileable detail texture for every material: RG = normal, B = roughness variation, A = cavity */
let DETAIL = null;
function detailTex(R) {
  if (DETAIL) return DETAIL; const n = 256, h = new Float32Array(n * n), d = new Uint8Array(n * n * 4), r = rng(4242), oct = [[8, .46], [16, .26], [32, .14], [64, .09], [128, .05]];
  const grids = oct.map(([f]) => { const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = r(); return g; });
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (let k = 0; k < oct.length; k++) { const f = oct[k][0], g = grids[k], u = x / n * f, w = y / n * f, x0 = Math.floor(u), y0 = Math.floor(w), fx = u - x0, fy = w - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), x1 = (x0 + 1) % f, y1 = (y0 + 1) % f;
    v += oct[k][1] * ((g[y0 * f + x0] * (1 - sx) + g[y0 * f + x1] * sx) * (1 - sy) + (g[y1 * f + x0] * (1 - sx) + g[y1 * f + x1] * sx) * sy); } h[y * n + x] = v; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const H = (a, b) => h[((b + n) % n) * n + (a + n) % n], dx = (H(x + 1, y) - H(x - 1, y)) * 9, dy = (H(x, y + 1) - H(x, y - 1)) * 9, l = Math.hypot(dx, dy, 1), i = (y * n + x) * 4, v = h[y * n + x];
    d[i] = (-dx / l * .5 + .5) * 255; d[i + 1] = (-dy / l * .5 + .5) * 255; d[i + 2] = cl((v - .5) * 2.2 + .5) * 255; d[i + 3] = sm(.3, .52, v) * 255; }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(4, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return DETAIL = t;
}
/* give one standard material its detail maps (triplanar, so no UVs are needed and nothing swims when an object moves) */
function dressMaterial(m, DT, Q, list) {
  if (!m || !m.isMeshStandardMaterial || m.userData.aaa || m.userData.noDetail) return; m.userData.aaa = 1;
  const P = m.userData.detail || {}, glass = m.transmission > 0 || (m.transparent && m.opacity < .6), metal = m.metalness > .5, rough = m.roughness == null ? 1 : m.roughness;
  const u = { aaaD: { value: DT }, aaaS: { value: P.scale || (metal ? 2.4 : 1.15) }, aaaN: { value: P.normal != null ? P.normal : glass ? .03 : metal ? .045 : .02 + .4 * rough * rough }, aaaR: { value: P.rough != null ? P.rough : glass ? .03 : metal ? .14 : .3 * sm(.3, .75, rough) }, aaaC: { value: P.cavity != null ? P.cavity : glass ? 0 : .26 * rough * sm(.2, .6, rough) } }; // smooth surfaces (ice, still water) get almost none, so no repeat shows in their reflections
  const prev = m.onBeforeCompile, ownKey = Object.prototype.hasOwnProperty.call(m, 'customProgramCacheKey') ? m.customProgramCacheKey : null, prevSrc = prev ? prev.toString() : '';
  m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); if (!Q.detail) return; const v = sh.vertexShader, f = sh.fragmentShader;
    if (!v.includes('#include <begin_vertex>') || !f.includes('#include <map_fragment>') || !f.includes('#include <roughnessmap_fragment>') || !f.includes('#include <normal_fragment_maps>')) return;
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'varying vec3 vAaaP;varying vec3 vAaaN;\n' + v.replace('#include <begin_vertex>', '#include <begin_vertex>\n{vec3 aS=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));\n#ifdef USE_INSTANCING\naS*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\n#endif\nvAaaP=transformed*aS;vAaaN=normal;}');
    sh.fragmentShader = 'uniform sampler2D aaaD;uniform float aaaS,aaaN,aaaR,aaaC;varying vec3 vAaaP;varying vec3 vAaaN;vec4 aaaT;\n' + f
      .replace('#include <map_fragment>', '#include <map_fragment>\n{vec3 w=abs(vAaaN)+1e-4;w=w*w*w*w;w/=(w.x+w.y+w.z);vec3 p=vAaaP*aaaS;aaaT=texture2D(aaaD,p.zy)*w.x+texture2D(aaaD,p.xz)*w.y+texture2D(aaaD,p.xy)*w.z;diffuseColor.rgb*=1.-aaaC*(1.-aaaT.a);}')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(aaaT.b-.5)*aaaR,.045,1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec2 dd=(aaaT.rg*2.-1.)*aaaN;vec3 tt=normalize(cross(normal,vec3(.31,.89,.33)));vec3 bb=cross(normal,tt);normal=normalize(normal+tt*dd.x+bb*dd.y);}'); };
  m.customProgramCacheKey = function () { return 'aaa' + (Q.detail ? 1 : 0) + '|' + prevSrc + (ownKey ? ownKey.call(this) : ''); };
  m.needsUpdate = true; list.push(m);
}

/* scene → HDR colour + depth, then (in one full-screen step) contact shadows, ambient occlusion and atmospheric depth */
class ScenePass extends Pass {
  constructor(S, A) { super(); this.S = S; this.needsSwap = true; this.frame = 0; this.w = this.h = 4;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    this.vp = new THREE.Matrix4(); this.pvp = new THREE.Matrix4(); this.ivp = new THREE.Matrix4(); this.moved = 0; this.lw = new THREE.Vector3();
    this.u = { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, pm: { value: new THREE.Matrix4() }, ipm: { value: new THREE.Matrix4() }, cw: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2(1, 1) },
      lv: { value: new THREE.Vector3(0, 1, 0) }, fogC: { value: new THREE.Color() }, fogM: { value: new THREE.Color() }, moonW: S.skyU.moon, fogD: { value: A.d }, fogH: { value: A.h }, fogY: { value: A.y }, fogA: { value: A.a }, aoR: { value: A.aoR }, aoA: { value: A.ao }, csA: { value: A.cs }, aoOn: { value: 1 }, frame: { value: 0 } };
    this.mat = new THREE.ShaderMaterial({ defines: {}, uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader:
      'uniform sampler2D tC,tD;uniform mat4 pm,ipm,cw;uniform vec2 px;uniform vec3 lv,fogC,fogM,moonW;uniform float fogD,fogH,fogY,fogA,aoR,aoA,csA,aoOn,frame;varying vec2 vUv;' +
      'float dep(vec2 u){return texture2D(tD,u).x;}vec3 vp(vec2 u){vec4 v=ipm*vec4(u*2.-1.,dep(u)*2.-1.,1.);return v.xyz/v.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}' +
      'void main(){vec4 col=texture2D(tC,vUv);float d=dep(vUv);if(d>=.999999){gl_FragColor=col;return;}vec3 P=vp(vUv);\n#ifdef AAA_AO\nif(aoOn>.5){' +
      /* view normal from depth, taking the nearer neighbour on each axis so silhouettes stay clean */
      'vec3 Pl=vp(vUv-vec2(px.x,0.)),Pr=vp(vUv+vec2(px.x,0.)),Pd=vp(vUv-vec2(0.,px.y)),Pu=vp(vUv+vec2(0.,px.y));vec3 dx=abs(Pr.z-P.z)<abs(P.z-Pl.z)?Pr-P:P-Pl,dy=abs(Pu.z-P.z)<abs(P.z-Pd.z)?Pu-P:P-Pd;vec3 N=normalize(cross(dx,dy));' +
      /* ambient occlusion: eight taps on a turning spiral, the pattern changes every frame and the temporal pass resolves it */
      'float n=ign(gl_FragCoord.xy+frame*5.588238),rs=aoR*pm[1][1]/max(-P.z,.1)*.5,s=0.;for(int i=0;i<8;i++){float fi=float(i)+.5,a=(n+fi*.618034)*6.2831853,rr=sqrt(fi/8.)*rs;vec3 v=vp(vUv+vec2(cos(a)*px.x/px.y,sin(a))*rr)-P;float l=length(v)+1e-4;s+=max(0.,dot(N,v)/l-.1)*(1.-smoothstep(aoR*.5,aoR*1.5,l));}' +
      'float occ=1.-clamp(s/8.*aoA*1.7,0.,.85);' +
      /* contact shadow: a short march toward the moon through the depth buffer, for the small shadows a shadow map misses */
      'if(dot(N,lv)>0.){float st=max(.05,-P.z*.004),j=ign(gl_FragCoord.yx*1.3+frame*3.17);vec3 rp=P+N*(.012-P.z*.0016);for(int i=0;i<8;i++){vec3 q=rp+lv*st*(float(i)+j);vec4 c=pm*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float dz=vp(u).z-q.z;if(dz>.012&&dz<st*2.5+.1){occ*=1.-csA*(1.-float(i)/8.);break;}}}' +
      'col.rgb*=mix(occ,1.,smoothstep(.9,3.,dot(col.rgb,vec3(.2126,.7152,.0722))));}\n#endif\n' +
      /* atmospheric depth: haze that thickens with distance and toward the water, lit by the sky's horizon and the moon */
      'vec3 W=(cw*vec4(P,1.)).xyz;float f=(1.-exp(-length(P)*fogD*(.3+.7*exp(-max(W.y-fogY,0.)*fogH))))*fogA;vec3 vd=normalize(W-cw[3].xyz);col.rgb=mix(col.rgb,fogC+fogM*pow(max(dot(vd,moonW),0.),5.),clamp(f,0.,1.));gl_FragColor=col;}' });
    this.fsq = new FullScreenQuad(this.mat); }
  setSize(w, h) { this.w = w; this.h = h; this.rt.setSize(w, h); this.u.px.value.set(1 / w, 1 / h); }
  render(R, write) { const S = this.S, cam = S.cam, u = this.u, taa = S.fx.taa; this.frame = (this.frame + 1) % 1024;
    if (taa) { const k = this.frame % 8; cam.setViewOffset(this.w, this.h, HAL2[k] - .5, HAL3[k] - .5, this.w, this.h); }
    R.setRenderTarget(this.rt); R.render(S.scene, cam);
    if (taa) cam.clearViewOffset();
    this.pvp.copy(this.vp); this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.ivp.copy(this.vp).invert();
    let mv = 0; for (let i = 0; i < 16; i++) mv = Math.max(mv, Math.abs(this.vp.elements[i] - this.pvp.elements[i])); this.moved = mv;
    u.pm.value.copy(cam.projectionMatrix); u.ipm.value.copy(cam.projectionMatrixInverse); u.cw.value.copy(cam.matrixWorld); u.frame.value = taa ? this.frame : 0; u.aoOn.value = taa ? 1 : 0;
    const L = S.moonL; this.lw.copy(L.position).sub(L.target.position).normalize(); u.lv.value.copy(this.lw).transformDirection(cam.matrixWorldInverse);
    const U = S.skyU; u.fogC.value.copy(U.hor.value).lerp(U.mid.value, .35).multiplyScalar(1.7); u.fogM.value.copy(L.color).multiplyScalar(.1 * U.mg.value);
    R.setRenderTarget(this.renderToScreen ? null : write); this.fsq.render(R); }
}
/* temporal anti-aliasing (jittered frames, reprojected through depth, clamped to the neighbourhood) and, on its way out, camera motion blur */
class TemporalPass extends Pass {
  constructor(S, sp) { super(); this.S = S; this.sp = sp; this.needsSwap = true; this.k = 0; this.reset = true;
    const mk = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.hist = [mk(), mk()];
    const head = 'uniform sampler2D tC,tH,tD;uniform mat4 ivp,pvp;uniform vec2 px;uniform float blend,mb;varying vec2 vUv;float L(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}vec2 prevUv(out float ok){float d=texture2D(tD,vUv).x;vec4 w=ivp*vec4(vUv*2.-1.,d*2.-1.,1.);w/=w.w;vec4 p=pvp*w;vec2 h=p.xy/p.w*.5+.5;ok=step(0.,h.x)*step(h.x,1.)*step(0.,h.y)*step(h.y,1.)*step(0.,p.w);return h;}';
    const U = () => ({ tC: { value: null }, tH: { value: null }, tD: { value: sp.rt.depthTexture }, ivp: { value: sp.ivp }, pvp: { value: sp.pvp }, px: { value: new THREE.Vector2(1, 1) }, blend: { value: .9 }, mb: { value: 0 } });
    this.res = new THREE.ShaderMaterial({ uniforms: U(), depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: head +
      'void main(){vec3 c=texture2D(tC,vUv).rgb,a=texture2D(tC,vUv+vec2(px.x,0.)).rgb,b=texture2D(tC,vUv-vec2(px.x,0.)).rgb,e=texture2D(tC,vUv+vec2(0.,px.y)).rgb,f=texture2D(tC,vUv-vec2(0.,px.y)).rgb;vec3 mn=min(c,min(min(a,b),min(e,f))),mx=max(c,max(max(a,b),max(e,f)));' +
      'float ok;vec2 h=prevUv(ok);vec3 hc=clamp(texture2D(tH,h).rgb,mn,mx);float w=blend*ok,wc=(1.-w)/(1.+L(c)),wh=w/(1.+L(hc));gl_FragColor=vec4((c*wc+hc*wh)/max(wc+wh,1e-5),1.);}' });
    this.out = new THREE.ShaderMaterial({ uniforms: U(), depthTest: false, depthWrite: false, vertexShader: FSV, fragmentShader: head +
      'void main(){vec3 c=texture2D(tC,vUv).rgb;if(mb>0.){float ok;vec2 v=(vUv-prevUv(ok))*mb*ok;float l=length(v);if(l>.0008){v*=min(1.,.025/l);float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=1;i<8;i++)c+=texture2D(tC,vUv-v*((float(i)+n-.5)/8.)).rgb;c/=8.;}}gl_FragColor=vec4(c,1.);}' });
    this.fsq = new FullScreenQuad(this.res); }
  setSize(w, h) { this.hist[0].setSize(w, h); this.hist[1].setSize(w, h); this.res.uniforms.px.value.set(1 / w, 1 / h); this.reset = true; }
  render(R, write, read) { const a = this.res.uniforms, b = this.out.uniforms, to = this.hist[1 - this.k];
    a.tC.value = read.texture; a.tH.value = this.hist[this.k].texture; a.blend.value = this.reset ? 0 : .9; this.reset = false;
    R.setRenderTarget(to); this.fsq.material = this.res; this.fsq.render(R); this.k = 1 - this.k;
    b.tC.value = to.texture; b.mb.value = this.sp.moved > 2e-4 ? this.S.fx.blur : 0;
    R.setRenderTarget(this.renderToScreen ? null : write); this.fsq.material = this.out; this.fsq.render(R); }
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
  const pm = new THREE.PMREMGenerator(R);
  const U = { time: { value: 0 } }, glowT = radialTex();

  /* the painted sky: a night gradient, with this island's painting baked once into a texture (nebula, Milky Way, cloud, brush grain)
     and laid over it; far ridges and the lit windows of the other islands along the horizon; the moon's glow and halo. */
  const L = Object.assign({}, LOOKS[0], LOOKS[o.isle] || {}, o.sky || {}), col = h => new THREE.Color(h);
  const paint = (() => { const w = touch() ? 1024 : 1536, rt = new THREE.WebGLRenderTarget(w, w / 2, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, generateMipmaps: false });
    const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { band: { value: new THREE.Vector3(...L.band).normalize() }, seed: { value: (o.isle || 0) * 3.17 + 1.3 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: N3 + 'varying vec2 vUv;uniform vec3 band;uniform float seed;void main(){float az=(vUv.x-.5)*6.2831853,el=(vUv.y-.5)*3.14159265;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));' +
        'float bm=smoothstep(.5,1.,1.-abs(dot(d,band)));vec3 q=d*2.2+seed;vec3 w=vec3(fbm3(q*1.3),fbm3(q*1.3+7.),fbm3(q*1.3+13.))-.5;' +
        'float nA=fbm3(q*1.6+w*1.5),nB=fbm3(q*2.6-w*1.2+21.),dust=fbm3(q*5.5+w*2.+40.);' +
        'float R=smoothstep(.4,.82,nA)*mix(.3,1.,bm);float G=smoothstep(.42,.8,nB)*bm*bm*(1.-.7*smoothstep(.45,.7,dust));' +
        'vec3 c=vec3(d.x,d.y*3.4,d.z)*2.4+seed*1.7;vec3 cw=vec3(fbm3(c+3.),0.,fbm3(c+11.))-.5;float B=fbm3(c+cw*1.1);' +
        'float A=fbm3(d*34.+seed)*.6+n3(vec3(d.x*80.,d.y*12.,d.z*80.))*.4;gl_FragColor=vec4(R,G,B,A);}' });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), sc = new THREE.Scene(), oc = new THREE.Camera(); sc.add(q); const prev = R.getRenderTarget(); R.setRenderTarget(rt); R.render(sc, oc); R.setRenderTarget(prev); m.dispose(); q.geometry.dispose(); return rt.texture; })();
  const skyU = { top: { value: new THREE.Color(o.skyTop || 0x020309) }, mid: { value: new THREE.Color(o.skyMid || 0x0a1236) }, hor: { value: new THREE.Color(o.skyHor || 0x1a2058) }, moon: { value: new THREE.Vector3(-.3, .25, -1).normalize() }, glow: { value: 0 }, mg: { value: o.moonGlow == null ? 1 : o.moonGlow }, glowC: { value: new THREE.Color(0x40ffb0) },
    paint: { value: paint }, time: U.time, night: { value: 1 }, nebA: { value: col(L.neb[0]) }, nebB: { value: col(L.neb[1]) }, nebAmt: { value: L.nebAmt }, cloud: { value: L.cloud }, cloudC: { value: col(L.cloudC) }, cloudL: { value: col(L.cloudL) },
    ridge: { value: L.ridge }, ridgeC: { value: col(L.ridgeC) }, lights: { value: L.lights }, halo: { value: L.halo }, gain: { value: 1 }, sat: { value: 1 }, fill: { value: new THREE.Color(0, 0, 0) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D paint;uniform vec3 top,mid,hor,moon,glowC,nebA,nebB,cloudC,cloudL,ridgeC,fill;uniform float glow,mg,time,night,nebAmt,cloud,ridge,lights,halo,gain,sat;varying vec3 v;' + SKYFN +
      'void main(){vec3 d=normalize(v);float h=d.y;vec3 c=mix(hor,mid,smoothstep(-.04,.28,h));c=mix(c,top,smoothstep(.28,.85,h));vec2 uv=eq(d);vec4 P=texture2D(paint,uv);float gr=P.a,up=smoothstep(-.02,.22,h);' +
      'c+=(nebA*P.r*(.55+.9*gr)+nebB*P.g*1.5*(.45+1.1*gr))*nebAmt*night*up;' +
      'float m=max(0.,dot(d,moon));c+=(vec3(.16,.15,.12)*pow(m,24.)+vec3(.05,.06,.1)*pow(m,4.))*mg;c+=vec3(.42,.5,.7)*halo*mg*.05*smoothstep(.011,0.,abs(m-.972))*(.6+.8*gr);' +
      'float raw;float cd=cloudAt(paint,uv,h,cloud,time,raw);if(cd>0.){vec3 tm=moon-d*dot(moon,d);vec2 uv2=eq(normalize(d+normalize(tm+1e-4)*.045));float raw2=texture2D(paint,uv2+vec2(time*.0006,0.)).b;float rim=clamp((raw-raw2)*7.,0.,1.);' +
      'vec3 cc=cloudC*(.5+.7*gr)+mix(hor,mid,.5)*.5;cc+=cloudL*rim*(.1+.9*pow(m,2.5))*(.5+mg)+cloudL*.05*cd;cc=mix(cc,hor*1.15,smoothstep(.2,0.,h)*.6);c=mix(c,cc,cd*.88);}' +
      'c+=glowC*glow*smoothstep(.0,.2,h)*smoothstep(.75,.25,h)*.35;' +
      'if(ridge>0.){float u=uv.x,e1=ridge1(u,ridge),e2=ridge2(u,ridge);float m1=smoothstep(e1+.0025,e1-.0025,h);vec3 r1=mix(ridgeC,hor,.5)+cloudL*.11*smoothstep(e1-.05,e1,h)*smoothstep(.04,.12,e1)*(.3+gr)*(.5+mg);c=mix(c,r1,m1);' +
      'float m2=smoothstep(e2+.002,e2-.002,h);c=mix(c,ridgeC*.6+hor*.08,m2);' +
      'float cell=floor(u*520.),lf=fract(u*520.);float on=step(1.-lights*.13,h11(cell*1.7+2.));float ly=e2*(.25+.5*h11(cell+9.));float tw=.65+.35*sin(time*(1.+h11(cell)*3.)+cell);c+=vec3(1.,.72,.36)*on*tw*m2*smoothstep(.5,0.,abs(lf-.5))*smoothstep(.0028,0.,abs(h-ly))*1.6;}' +
      'c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat);gl_FragColor=vec4(c*gain+fill*(.5+.5*smoothstep(-.25,.35,h)),1.);}' }));
  sky.renderOrder = -10; scene.add(sky);
  /* twinkling stars, in three colours, hidden behind cloud and ridge */
  const stars = (() => { const r = rng(77), n = o.stars || 2400, pos = new Float32Array(n * 3), ph = new Float32Array(n), sz = new Float32Array(n);
    for (let i = 0; i < n; i++) { const th = r() * TAU, y = Math.pow(r(), .75) * .96 + .02, rr = Math.sqrt(1 - y * y); pos.set([Math.cos(th) * rr * 380, y * 380, Math.sin(th) * rr * 380], i * 3); ph[i] = r() * TAU; sz[i] = .6 + Math.pow(r(), 7) * 3.6; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1)); g.setAttribute('sz', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { t: U.time, pr: { value: 1 }, op: { value: 1 }, paint: skyU.paint, cloud: skyU.cloud, ridge: skyU.ridge },
      vertexShader: 'attribute float ph,sz;uniform float t,pr,cloud,ridge;uniform sampler2D paint;varying float a,big;varying vec3 sc;' + SKYFN + 'void main(){vec3 d=normalize(position);vec2 uv=eq(d);float raw;float cd=cloudAt(paint,uv,d.y,cloud,t,raw);float hid=ridge>0.?step(d.y,max(ridge1(uv.x,ridge),ridge2(uv.x,ridge))+.004):0.;' +
        'a=(.5+.5*sin(t*(1.+sz*.5)+ph))*(1.-cd*.92)*(1.-hid);big=smoothstep(2.2,4.,sz);float k=fract(ph*3.71);sc=k<.6?vec3(.82,.9,1.):k<.85?vec3(1.,.97,.9):vec3(1.,.82,.62);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=sz*pr*(1.7+big*1.6);}',
      fragmentShader: 'uniform float op;varying float a,big;varying vec3 sc;void main(){vec2 d=gl_PointCoord-.5;float f=smoothstep(.5,0.,length(d));f=mix(f,f*f*.7+.5*max(smoothstep(.06,0.,abs(d.x))*smoothstep(.5,0.,abs(d.y)),smoothstep(.06,0.,abs(d.y))*smoothstep(.5,0.,abs(d.x))),big);gl_FragColor=vec4(sc*f*a*op,1.);}' });
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = -9; scene.add(p); return p; })();
  const starM = stars.material;
  /* the moon */
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,250,235,1)'], [.15, 'rgba(255,247,225,1)'], [.18, 'rgba(255,232,190,.38)'], [.45, 'rgba(200,210,255,.08)'], [1, 'rgba(0,0,0,0)']], 256), fog: false, depthWrite: false }));
  const moonAt = o.moon || [-110, 85, -330]; moon.position.set(...moonAt); moon.scale.set(150, 150, 1); moon.renderOrder = -8; scene.add(moon); skyU.moon.value.set(...moonAt).normalize();
  /* image-based lighting from this island's own sky: the painted sky (raised to a level that lights the scene the way the old
     studio room did) plus the moon as a small, very bright disc, baked to a prefiltered HDR environment. Re-baked when the sky changes. */
  const envScene = new THREE.Scene(), envMoon = new THREE.Mesh(new THREE.SphereGeometry(15, 16, 10), new THREE.MeshBasicMaterial({ fog: false })); envMoon.material.toneMapped = false; envScene.add(new THREE.Mesh(sky.geometry, sky.material), envMoon);
  const ENV_LEVEL = o.envLevel || 1.35, // measured: this level lights a white surface as brightly as the old studio room did
    skyKey = () => [skyU.hor.value, skyU.mid.value, skyU.top.value].map(c => (c.r * 40 | 0) + ',' + (c.g * 40 | 0) + ',' + (c.b * 40 | 0)).join('|') + '|' + (skyU.night.value * 10 | 0);
  /* the sky itself is raised only a little (so a mirror or still water shows the sky it sees, not a floodlit one); the rest of the
     level comes as an even fill in the sky's own horizon tint, which is what lights rough surfaces */
  const bakeEnv = () => { const mean = lum(skyU.hor.value) * .3 + lum(skyU.mid.value) * .45 + lum(skyU.top.value) * .25 + L.nebAmt * skyU.night.value * (lum(skyU.nebA.value) * .1 + lum(skyU.nebB.value) * .05);
    const g = Math.min(9, Math.max(1, ENV_LEVEL / Math.max(mean, 1e-4))), rest = Math.max(0, ENV_LEVEL - mean * g) / .78, tint = skyU.hor.value.clone().lerp(skyU.mid.value, .4), tl = Math.max(lum(tint), 1e-4);
    skyU.gain.value = g; skyU.sat.value = .7; skyU.fill.value.copy(tint).multiplyScalar(1 / tl).lerp(new THREE.Color(1, 1, 1), .85).multiplyScalar(rest); // mostly neutral, so the colours each island was tuned with hold
    envMoon.position.copy(skyU.moon.value).multiplyScalar(380); envMoon.material.color.set(o.moonC || 0xc8d6ff).multiplyScalar(30 * Math.max(.2, skyU.mg.value) * skyU.night.value + .001);
    const t = pm.fromScene(envScene, 0, 1, 1000).texture; skyU.gain.value = 1; skyU.sat.value = 1; skyU.fill.value.setRGB(0, 0, 0); return t; };
  let envKey = skyKey(), envT = 0; const env = o.envRoom ? pm.fromScene(new RoomEnvironment(R), .04).texture : bakeEnv(); scene.environment = env;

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
  if (o.shadows) { moonL.castShadow = true; moonL.shadow.mapSize.set(touch() ? 1024 : 2048, touch() ? 1024 : 2048); const sc = moonL.shadow.camera, s = o.shadowSize || 9; sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = 80; moonL.shadow.bias = -.0008; moonL.shadow.normalBias = .03; }

  const AT = Object.assign({ d: .0048, h: .1, y: 0, a: .55, ao: 1, aoR: .7, cs: .5, blur: .5 }, L.atmo || {}, o.atmo || {});
  const fx = { taa: false, blur: AT.blur }, Q = { detail: true }, dressed = [], DT = detailTex(R);
  const comp = new EffectComposer(R), rp = new RenderPass(scene, cam), sp = new ScenePass({ scene, cam, skyU, fx, get moonL() { return moonL; } }, AT), tp = new TemporalPass({ fx }, sp);
  comp.addPass(rp); comp.addPass(sp); comp.addPass(tp);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), (o.bloom || .7) * .85, o.bloomR || .5, o.bloomT || .82); comp.addPass(bloom); comp.addPass(new OutputPass());
  const fxaa = new ShaderPass(FXAAShader); comp.addPass(fxaa);
  /* the grade: a gentle curve, cool shadows and warm lights in this island's own tints, a vignette, a breath of lens fringe, film grain */
  const Gd = Object.assign({ vig: .5, grain: .03, amt: .55, ca: .9 }, L.grade || {}, o.grade || {});
  const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, time: U.time, vig: { value: Gd.vig }, grain: { value: Gd.grain }, amt: { value: Gd.amt }, ca: { value: Gd.ca }, sh: { value: col(Gd.sh).convertLinearToSRGB() }, hi: { value: col(Gd.hi).convertLinearToSRGB() } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;uniform float time,vig,grain,amt,ca;uniform vec3 sh,hi;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
      'void main(){vec2 p=vUv-.5;float r2=dot(p,p);vec2 o=p*r2*ca*.012;vec3 c=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);float l=dot(c,vec3(.299,.587,.114));' +
      'c=mix(c,c*c*(3.-2.*c),.3*amt);c+=sh*(1.-smoothstep(0.,.4,l))*amt*.55;c*=mix(vec3(1.),hi,smoothstep(.4,1.,l)*amt);c*=1.-vig*smoothstep(.1,.75,r2*1.7);' +
      'c+=(hh(gl_FragCoord.xy+fract(time)*91.7)-.5)*(grain*(1.-l*.6)+.006);gl_FragColor=vec4(c,1.);}' });
  comp.addPass(grade);
  /* the printmaker: only for the collectible, in two pulls.
     First the blocks are cut: each pixel takes the calmest of eight wedges of its neighbourhood, which lays the picture down as flat shapes with clean edges (small lights are kept aside so they stay sharp).
     Then it is printed: an indigo key line where two shapes meet, inks that keep their colour in the dark, baren streaks through the flats, and paper showing through the lights. */
  const PVS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    PNZ = 'float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){return vn(p)*.5+vn(p*2.1+3.7)*.3+vn(p*4.3+9.1)*.2;}';
  const PAINT_OFF = /[?&]np=1/.test(location.search);
  const painter = new ShaderPass({ defines: { RS: touch() ? 3 : 4 }, uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2(1 / 960, 1 / 1280) }, rad: { value: 7 } }, vertexShader: PVS,
    fragmentShader: 'uniform sampler2D tDiffuse;uniform vec2 px;uniform float rad;varying vec2 vUv;' + PNZ +
      'void main(){vec2 q=vUv/px;vec2 wob=vec2(fb(q*.011),fb(q*.011+31.7))-.5;vec2 uv=vUv+wob*px*4.;vec3 acc=vec3(0.);float wsum=0.;vec3 c0=texture2D(tDiffuse,uv).rgb;' +
      'for(int k=0;k<8;k++){float a=float(k)*.7853982;vec3 m=c0;vec3 s=c0*c0;' +
      'for(int i=1;i<=RS;i++){float r=float(i)/float(RS)*rad;for(int j=-1;j<=1;j++){float b=a+float(j)*.3;vec3 c=texture2D(tDiffuse,uv+vec2(cos(b),sin(b))*r*px).rgb;m+=c;s+=c*c;}}' +
      'float n=float(RS*3+1);m/=n;s=abs(s/n-m*m);float sg=s.r+s.g+s.b;float w=1./(1.+pow(sg*900.,4.));acc+=m*w;wsum+=w;}' +
      'vec3 c=acc/wsum;float l0=dot(c0,vec3(.299,.587,.114)),lk=dot(c,vec3(.299,.587,.114));gl_FragColor=vec4(c,clamp((l0-lk-.06)*2.2,0.,1.));}' });
  const printer = new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2(1 / 960, 1 / 1280) }, sh: { value: col(Gd.sh).convertLinearToSRGB() }, line: { value: o.cardLine == null ? .8 : o.cardLine } }, vertexShader: PVS,
    fragmentShader: 'uniform sampler2D tDiffuse;uniform vec2 px;uniform vec3 sh;uniform float line;varying vec2 vUv;' + PNZ +
      'void main(){vec2 q=vUv/px;vec4 t0=texture2D(tDiffuse,vUv);vec3 c=t0.rgb;float e=1.3;' +
      'vec3 cl=texture2D(tDiffuse,vUv-vec2(e,0.)*px).rgb,cr=texture2D(tDiffuse,vUv+vec2(e,0.)*px).rgb,cu=texture2D(tDiffuse,vUv+vec2(0.,e)*px).rgb,cd=texture2D(tDiffuse,vUv-vec2(0.,e)*px).rgb;' +
      'float g=length(cr-cl)+length(cu-cd);float l=dot(c,vec3(.299,.587,.114));' +
      /* inks: a little more chroma, and the darks are indigo, never black */
      'c=mix(vec3(l),c,1.16);vec3 ink=sh*.45+vec3(.016,.022,.07);c=1.-(1.-c)*(1.-ink*1.3*(1.-smoothstep(0.,.4,l)));' +
      /* baren streaks and the grain of the block through the flat colour */
      'float bar=fb(vec2(q.x*.004,q.y*.035))-.5,grn=fb(vec2(q.x*.012+bar*2.,q.y*.11))-.5;c*=1.+bar*.09+grn*.03;' +
      /* the key line, cut by hand: it thins and breaks */
      'float cut=.55+.9*fb(q*.02);float k=smoothstep(.075,.2,g*cut)*line;c=mix(c,ink*.9,k*(1.-smoothstep(.62,.95,l)));' +
      /* small lights, kept sharp */
      'c+=vec3(1.,.95,.82)*t0.a;' +
      /* paper: warm, fibrous, showing in the lights */
      'float fib=vn(vec2(q.x*.9,q.y*.05)+7.)*.5+vn(vec2(q.x*.05,q.y*.9)+3.)*.5-.5;vec3 paper=vec3(.965,.94,.875)*(1.+fib*.05);c=min(c,vec3(1.))*mix(vec3(1.),paper,.35+.65*smoothstep(.5,1.,l));' +
      'c+=(hh(q)-.5)*.014;gl_FragColor=vec4(clamp(c,0.,1.),1.);}' });
  painter.enabled = printer.enabled = false; comp.addPass(painter); comp.addPass(printer);

  const S = { cv, R, scene, cam, comp, bloom, grade, painter, printer, look: L, fx, scenePass: sp, temporal: tp, fxaa, q: QPIN != null ? QPIN : touch() ? 1 : 2, env, U, glowT, sky, skyU, stars, moon, moonL, hemi, burst, firework, rockets, W: 0, H: 0, pr: 1, slow: 0, ft: [], card: 0, onResize: null,
    sp: { geo: spGeo, P: spP, V: spV, A: spA, L: spL, M: spM, G: spG, S: spS, D: spD, U: spU, N: SPN } };
  /* quality steps: what is switched on at each */
  S.applyQ = () => { const q = S.q, c = !!S.card; rp.enabled = q === 0; sp.enabled = q > 0; fx.taa = q >= 2 && !c; tp.enabled = fx.taa; tp.reset = true; fxaa.enabled = q >= 1 && !fx.taa;
    const ao = q >= 2; if (!!sp.mat.defines.AAA_AO !== ao) { if (ao) sp.mat.defines.AAA_AO = 1; else delete sp.mat.defines.AAA_AO; sp.mat.needsUpdate = true; }
    if (Q.detail !== q > 0) { Q.detail = q > 0; dressed.forEach(m => { m.needsUpdate = true; }); } };
  S.dress = () => scene.traverse(ob => { const m = ob.material; if (!m) return; if (Array.isArray(m)) m.forEach(x => dressMaterial(x, DT, Q, dressed)); else dressMaterial(m, DT, Q, dressed); });
  S.applyQ(); let dressT = 0;
  S.resize = force => {
    if (S.card) return; const W = innerWidth, H = innerHeight; if (!force && W === S.W && H === S.H) return; S.W = W; S.H = H;
    S.pr = Math.min(devicePixelRatio || 1, S.slow > 1 ? 1 : S.slow ? 1.25 : 1.75); R.setPixelRatio(S.pr); R.setSize(W, H, false); comp.setPixelRatio(S.pr); comp.setSize(W, H); bloom.resolution.set(W * S.pr / 2, H * S.pr / 2); fxaa.material.uniforms.resolution.value.set(1 / (W * S.pr), 1 / (H * S.pr));
    cam.aspect = W / H; cam.updateProjectionMatrix(); spU.uScale.value = H * S.pr / (2 * Math.tan(cam.fov * Math.PI / 360)); starM.uniforms.pr.value = S.pr; if (S.onResize) S.onResize(W, H);
  };
  /* card mode: the hidden canvas renders the collectible at a fixed size, so the reveal can draw it into the card */
  /* the collectible is rendered large and painted, whatever size the island asks for: a picture to keep should not be a small soft copy of the game */
  const CARD_W = o.cardW || (touch() ? 660 : 960), GU = grade.material.uniforms; const EXPO0 = R.toneMappingExposure, BLOOM0 = bloom.strength; S.cardExpo = k => { R.toneMappingExposure = EXPO0 * k; };
  S.setCard = (on) => {
    if (on === !!S.card) return; S.card = on ? 1 : 0; S.applyQ(); const w = CARD_W, h = Math.round(w * 4 / 3);
    painter.enabled = printer.enabled = !!on && S.q > 0 && !PAINT_OFF; GU.grain.value = on ? 0 : Gd.grain; GU.ca.value = on ? 0 : Gd.ca; GU.vig.value = on ? Gd.vig * .35 : Gd.vig;
    if (on) { R.setPixelRatio(1); R.setSize(w, h, false); comp.setPixelRatio(1); comp.setSize(w, h); bloom.resolution.set(w / 2, h / 2); fxaa.material.uniforms.resolution.value.set(1 / w, 1 / h); S.cw = w; S.ch = h; spU.uScale.value = h / (2 * Math.tan(cam.fov * Math.PI / 360)); starM.uniforms.pr.value = w / 600;
      painter.material.uniforms.px.value.set(1 / w, 1 / h); printer.material.uniforms.px.value.set(1 / w, 1 / h); painter.material.uniforms.rad.value = w / 150; }
    else { S.W = 0; S.resize(true); S.setMoon(...moonAt); cardFill.intensity = 0; R.toneMappingExposure = EXPO0; }
    bloom.strength = BLOOM0 * (on ? .7 : 1);
  };
  S.cardDraw = (c, w) => c.drawImage(S.cv, 0, 0, S.cw, S.ch, 0, 0, w, w * 4 / 3);
  /* the picture may put the moon where the composition wants it; leaving card mode puts it back */
  S.setMoon = (x, y, z) => { moon.position.set(x, y, z); skyU.moon.value.set(x, y, z).normalize(); moonL.position.set(x * .06, Math.abs(y) * .2, z * .06); };
  const cardFill = new THREE.DirectionalLight(o.cardFillC || 0xffe9d2, 0); scene.add(cardFill); scene.add(cardFill.target); const CFV = new THREE.Vector3();
  S.cardFill = (k = .5, side = -1) => { cardFill.intensity = k; CFV.set(side * .8, .75, .35).applyQuaternion(cam.quaternion); cardFill.position.copy(CFV); cardFill.target.position.set(0, 0, 0); };
  addEventListener('resize', () => S.resize(true)); S.resize(true);

  /* per-frame shared systems */
  S.tick = dt => {
    U.time.value += dt; const A = S.audio; starM.uniforms.op.value = starM.opacity; skyU.night.value = starM.opacity;
    if ((dressT -= dt) <= 0) { dressT = .6; if (Q.detail) S.dress(); }
    if (!o.envRoom && S.q > 0 && (envT += dt) > (S.q > 1 ? 1.5 : 4)) { envT = 0; const k = skyKey(); if (k !== envKey) { envKey = k; const old = scene.environment; scene.environment = bakeEnv(); if (old && old !== env) old.dispose(); } }
    for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.t += dt; r.y = lerp(r.y0, r.ty, ease(cl(r.t / 1.1))); burst(r.x, r.y, r.z, 0xffe0a0, 1, .4, { life: .4, size: .2, grav: 0 });
      if (r.t >= 1.1) { burst(r.x, r.ty, r.z, r.col, 150, 7.5, { life: 1.9, size: .45, grav: -3, white: 1 }); burst(r.x, r.ty, r.z, 0xffffff, 30, 3, { life: .5, size: .6, grav: 0 }); rockets.splice(i, 1); if (S.boom) S.boom(); } }
    const sp = S.sp; for (let i = 0; i < sp.N; i++) { if (sp.L[i] <= 0) { if (sp.A[i]) sp.A[i] = 0; continue; } sp.L[i] -= dt; const k = i * 3, dr = 1 - dt * sp.D[i]; sp.V[k + 1] += sp.G[i] * dt; sp.V[k] *= dr; sp.V[k + 1] *= dr; sp.V[k + 2] *= dr; sp.P[k] += sp.V[k] * dt; sp.P[k + 1] += sp.V[k + 1] * dt; sp.P[k + 2] += sp.V[k + 2] * dt; sp.A[i] = cl(sp.L[i] / sp.M[i]); }
    sp.geo.attributes.position.needsUpdate = sp.geo.attributes.aA.needsUpdate = sp.geo.attributes.color.needsUpdate = sp.geo.attributes.aS.needsUpdate = true;
  };
  /* adaptive quality: pixel ratio first, then bloom, then shadows */
  S.perf = dt => { if (S.card) return; S.ft.push(dt); if (S.ft.length < 90) return; const avg = S.ft.reduce((a, b) => a + b, 0) / S.ft.length; S.ft.length = 0;
    if (avg > .03 && QPIN == null && S.q > 1) { S.q = 1; S.applyQ(); return; }
    if (avg > .03 && S.slow < 3) { S.slow++; S.resize(true); if (S.slow === 2 && QPIN == null && S.q > 0) { S.q = 0; S.applyQ(); } if (S.slow === 2 && R.shadowMap.enabled) { R.shadowMap.enabled = false; scene.traverse(m => { if (m.material) m.material.needsUpdate = true; }); } if (S.slow >= 3) bloom.enabled = false; } };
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

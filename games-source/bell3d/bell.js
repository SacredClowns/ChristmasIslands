/* ================= II · BELL TOWER ISLE · a rock show in a belfry =================
   Real-time 3D (three.js) over the island engine. The engine still owns the act flow, HUD, score total, voyage log and the reveal.
   This module owns the stage, the chart, the judging, the band and the coaching. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SONGS } from './songs.js';
import { kit, bandBeat } from './band.js';

const LANE = [0xff4d6a, 0xffc94a, 0x46e08a, 0x5cc8ff], LCSS = ['#ff4d6a', '#ffc94a', '#46e08a', '#5cc8ff'], STARC = 0xbfe8ff;
const LW = 1.12, HW = LW * 4, HL = 28, laneX = l => (l - 1.5) * LW, KEYS = ['D', 'F', 'J', 'K'];
const WIN = { perfect: .055, great: .1, good: .165 };
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- textures made in code ---------- */
function radialTex(stops = [[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']], s = 128) {
  const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  for (const [o, col] of stops) g.addColorStop(o, col); x.fillStyle = g; x.fillRect(0, 0, s, s); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function pillarTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); let g = x.createLinearGradient(0, 256, 0, 0);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  x.globalCompositeOperation = 'destination-in'; g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  return new THREE.CanvasTexture(c);
}

/* a bell, mouth down, crown at y=1 */
function bellGeo(seg = 40) {
  const P = [[0, 1.02], [.14, 1.0], [.22, .96], [.27, .87], [.29, .74], [.3, .6], [.33, .45], [.38, .31], [.46, .18], [.54, .08], [.6, .02], [.61, -.01], [.57, -.02], [.5, .03], [.43, .1]];
  const g = new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), seg); g.computeVertexNormals(); return g;
}

/* ---------- the stage (built once, kept for the session) ---------- */
let S = null;
function stage() {
  if (S) return S;
  const cv = document.createElement('canvas'); cv.id = 'gl'; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:none;touch-action:none';
  document.body.insertBefore(cv, document.querySelector('#c'));
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', stencil: false });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 400);
  scene.fog = new THREE.FogExp2(0x080b1e, .016);
  const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(R), .04).texture;

  const glowT = radialTex(), U = { time: { value: 0 } };
  const M = {
    gold: new THREE.MeshStandardMaterial({ color: 0xd8a64a, metalness: 1, roughness: .26, envMapIntensity: 1.1 }),
    goldDim: new THREE.MeshStandardMaterial({ color: 0x9c7430, metalness: 1, roughness: .4, envMapIntensity: .8 }),
    stone: new THREE.MeshStandardMaterial({ color: 0x2a2f4c, roughness: .92, metalness: 0, envMapIntensity: .25 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0d1024, roughness: .8, envMapIntensity: .2 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x3a2412, roughness: .7, envMapIntensity: .3 }),
    snow: new THREE.MeshStandardMaterial({ color: 0xdfe8ff, roughness: .85, envMapIntensity: .4 }),
    crowd: new THREE.MeshStandardMaterial({ color: 0x151a33, roughness: .9, envMapIntensity: .15 }),
  };
  const add = (geo, mat, x = 0, y = 0, z = 0, p) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); (p || scene).add(m); return m; };

  /* sky, stars, moon, aurora */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uStar: { value: 0 } },
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;uniform float uStar;void main(){float h=clamp(v.y,-.2,1.);vec3 top=vec3(.0015,.002,.008),mid=vec3(.006,.008,.03),hor=vec3(.03,.028,.075);vec3 c=mix(hor,mid,smoothstep(-.05,.25,h));c=mix(c,top,smoothstep(.25,.8,h));float m=pow(max(0.,dot(v,normalize(vec3(-.13,.2,-1.)))),18.);c+=vec3(.12,.1,.06)*m;c+=vec3(.02,.12,.18)*uStar*smoothstep(0.,.5,h);gl_FragColor=vec4(c,1.);}' }));
  scene.add(sky);
  { const n = 1800, p = new Float32Array(n * 3), c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = Math.random() * Math.PI * 2, ph = Math.acos(rnd(.05, 1)), r = 260; p.set([Math.cos(th) * Math.sin(ph) * r, Math.cos(ph) * r, Math.sin(th) * Math.sin(ph) * r], i * 3); const w = rnd(.5, 1.3); c.set([w, w, w * rnd(1, 1.2)], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.1, sizeAttenuation: true, vertexColors: true, fog: false, transparent: true, opacity: .95, depthWrite: false }))); }
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,250,235,1)'], [.16, 'rgba(255,246,220,1)'], [.19, 'rgba(255,230,180,.35)'], [.45, 'rgba(255,220,160,.08)'], [1, 'rgba(0,0,0,0)']], 256), fog: false, depthWrite: false, color: 0xffffff }));
  moon.position.set(-38, 62, -260); moon.scale.set(110, 110, 1); scene.add(moon);
  const aur = []; for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(220, 60, 60, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      uniforms: { uT: U.time, uA: { value: 0 }, uS: { value: i * 1.7 } },
      vertexShader: 'varying vec2 vu;uniform float uT,uS;void main(){vu=uv;vec3 p=position;p.z+=sin(p.x*.03+uT*.25+uS)*14.;p.y+=sin(p.x*.05+uT*.4+uS)*4.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: 'varying vec2 vu;uniform float uT,uA,uS;void main(){float x=vu.x*40.+uS*7.;float n=.5+.5*sin(x*.7+uT*.6)*sin(x*.23-uT*.3+uS);float a=pow(vu.y,1.6)*(1.-smoothstep(.75,1.,vu.y))*n*uA*smoothstep(0.,.15,vu.x)*smoothstep(1.,.85,vu.x);vec3 c=mix(vec3(.1,1.,.6),vec3(.45,.4,1.),vu.y);gl_FragColor=vec4(c*a*1.6,a);}' }));
    m.position.set(i * 30 - 30, 52 + i * 6, -150 - i * 20); m.rotation.y = (i - 1) * .25; scene.add(m); aur.push(m);
  }

  /* the bridge: a lacquered runway into the belfry, with a shader for lanes, beat lines, flashes and starlight */
  const hwU = { uBeat: { value: 0 }, uZpb: { value: 4 }, uBpb: { value: 4 }, uStar: { value: 0 }, uFlash: { value: new THREE.Vector4() }, uHeld: { value: new THREE.Vector4() }, uMiss: { value: new THREE.Vector4() }, uE: { value: .5 }, uT: U.time };
  const hwy = new THREE.Mesh(new THREE.PlaneGeometry(HW + .5, HL + 1.2, 1, 1), new THREE.ShaderMaterial({ uniforms: hwU, fog: false,
    vertexShader: 'varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 wp;uniform float uBeat,uZpb,uBpb,uStar,uE,uT;uniform vec4 uFlash,uHeld,uMiss;
      vec3 lc(int i){return i==0?vec3(1.,.3,.42):i==1?vec3(1.,.79,.29):i==2?vec3(.27,.88,.54):vec3(.36,.78,1.);}
      void main(){float x=wp.x,z=-wp.z;float hw=${(HW / 2).toFixed(3)},lw=${LW.toFixed(3)};
        float lx=(x+hw)/lw;int li=int(clamp(floor(lx),0.,3.));float fx=fract(lx);
        vec3 base=mix(vec3(.018,.02,.05),vec3(.045,.05,.11),smoothstep(0.,.5,1.-abs(fx-.5)*2.));
        base+=lc(li)*.035*(1.-smoothstep(0.,14.,z));
        float grain=sin(x*41.+sin(z*.7)*3.)*.5+.5;base*=.85+.3*grain*.4;
        float b=uBeat+z/uZpb;float fb=fract(b);float line=smoothstep(.06,0.,min(fb,1.-fb)*uZpb/1.6)*0.;
        float d=min(fb,1.-fb)*uZpb;float bl=smoothstep(.07,.0,d);float bar=step(abs(mod(floor(b+.5),uBpb)),.5);
        vec3 c=base+vec3(1.,.85,.55)*bl*(.16+.4*bar)*(1.-smoothstep(2.,26.,z));
        float sep=min(fx,1.-fx)*lw;c+=vec3(1.,.82,.5)*smoothstep(.035,0.,sep)*.45*step(.5,lx)*step(lx,3.5);
        float ed=hw-abs(x);c+=vec3(1.,.8,.45)*smoothstep(.09,0.,ed)*.75;
        float fl=li==0?uFlash.x:li==1?uFlash.y:li==2?uFlash.z:uFlash.w;float hd=li==0?uHeld.x:li==1?uHeld.y:li==2?uHeld.z:uHeld.w;float ms=li==0?uMiss.x:li==1?uMiss.y:li==2?uMiss.z:uMiss.w;
        float near=1.-smoothstep(0.,9.,z);c+=lc(li)*(fl*1.8*near*near+hd*.35*near)*(1.-abs(fx-.5)*1.2);
        c=mix(c,c*.4+vec3(.15,.18,.35)*.4,ms*near);
        vec3 ice=vec3(.35,.7,1.);float sp=pow(fract(sin(dot(floor(vec2(x*9.,z*9.-uT*6.)),vec2(12.9,78.2)))*43758.5),40.);
        c=mix(c,c*vec3(.6,.85,1.2)+ice*.12,uStar);c+=vec3(.7,.9,1.)*sp*uStar*1.5;
        float strike=smoothstep(.07,0.,abs(z-0.));c+=vec3(1.,.9,.7)*strike*.9;
        float fog=smoothstep(14.,${HL.toFixed(1)},z);c=mix(c,vec3(.03,.035,.09),fog);
        gl_FragColor=vec4(c,1.);}` }));
  hwy.rotation.x = -Math.PI / 2; hwy.position.set(0, 0, -HL / 2 + .55); scene.add(hwy);
  add(new THREE.BoxGeometry(HW + .7, .5, HL + 1.4), M.dark, 0, -.26, -HL / 2 + .5);
  for (const sx of [-1, 1]) { const r = add(new THREE.BoxGeometry(.12, .16, HL + 1.2), M.goldDim, sx * (HW / 2 + .3), .05, -HL / 2 + .55); }

  /* strike rings and the four bells you ring */
  const rings = [], bells = [], pillars = [], halos = [];
  const bg = bellGeo(), ringG = new THREE.RingGeometry(.36, .47, 48), discG = new THREE.CircleGeometry(.36, 40), pT = pillarTex();
  add(new THREE.BoxGeometry(HW + .9, .14, .16), M.wood, 0, .12, .98);
  for (let l = 0; l < 4; l++) {
    const rm = new THREE.MeshBasicMaterial({ color: new THREE.Color(LANE[l]).multiplyScalar(1.6), transparent: true, opacity: .95, toneMapped: false, depthWrite: false });
    const r = add(ringG, rm, laneX(l), .015, 0); r.rotation.x = -Math.PI / 2; const d = add(discG, new THREE.MeshBasicMaterial({ color: LANE[l], transparent: true, opacity: .12, depthWrite: false, toneMapped: false }), laneX(l), .012, 0); d.rotation.x = -Math.PI / 2;
    rings.push({ r, d, rm });
    const piv = new THREE.Group(); piv.position.set(laneX(l), .1, .98); scene.add(piv);
    const mat = M.gold.clone(); mat.emissive = new THREE.Color(LANE[l]); mat.emissiveIntensity = 0;
    const b = new THREE.Mesh(bg, mat); b.scale.setScalar(.66); b.position.y = -.68; piv.add(b);
    const band = new THREE.Mesh(new THREE.TorusGeometry(.2, .026, 8, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(LANE[l]).multiplyScalar(2), toneMapped: false })); band.rotation.x = Math.PI / 2; band.position.y = -.68 + .62 * .66; piv.add(band);
    const clap = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), M.goldDim); clap.position.y = -.72; piv.add(clap);
    bells.push({ piv, mat, ang: 0, v: 0, band });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(.7, 6), new THREE.MeshBasicMaterial({ map: pT, color: new THREE.Color(LANE[l]).multiplyScalar(.8), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pl.position.set(laneX(l), 3.4, -.05); scene.add(pl); pillars.push(pl);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: LANE[l], blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); h.position.set(laneX(l), .3, .1); h.scale.set(2.2, 2.2, 1); scene.add(h); halos.push(h);
  }

  /* the belfry at the far end and the Great Bell */
  const TZ = -HL - 3.2;
  for (const sx of [-1, 1]) { add(new THREE.BoxGeometry(1.5, 16, 1.6), M.stone, sx * 5, -.8, TZ); add(new THREE.BoxGeometry(1.9, .5, 2), M.stone, sx * 5, 7.4, TZ); add(new THREE.BoxGeometry(1.9, .6, 2), M.stone, sx * 5, -8.4, TZ); }
  { const a = add(new THREE.TorusGeometry(5, .75, 10, 40, Math.PI), M.stone, 0, 7.4, TZ); const a2 = add(new THREE.TorusGeometry(4.35, .12, 8, 40, Math.PI), M.gold, 0, 7.4, TZ + .85);
    add(new THREE.BoxGeometry(12.5, 1.2, 2.2), M.stone, 0, 13.4, TZ); const sp = add(new THREE.ConeGeometry(4.6, 9, 4), M.stone, 0, 18.6, TZ); sp.rotation.y = Math.PI / 4; add(new THREE.SphereGeometry(.45, 16, 12), M.gold, 0, 23.4, TZ); }
  add(new THREE.BoxGeometry(9, .5, .6), M.wood, 0, 6.6, TZ);
  const gpiv = new THREE.Group(); gpiv.position.set(0, 6.4, TZ); scene.add(gpiv);
  const gmat = M.gold.clone(); gmat.emissive = new THREE.Color(0xffc870); gmat.emissiveIntensity = 0;
  const great = new THREE.Mesh(bg, gmat); great.scale.setScalar(3.5); great.position.y = -3.6; gpiv.add(great);
  const gband = new THREE.Mesh(new THREE.TorusGeometry(1.08, .07, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(STARC).multiplyScalar(1.2), toneMapped: false, transparent: true, opacity: .25 })); gband.rotation.x = Math.PI / 2; gband.position.y = -3.6 + .55 * 3.5; gpiv.add(gband);
  const gclap = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 12), M.goldDim); gclap.position.y = -3.75; gpiv.add(gclap);
  const ghalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffd890, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .25 })); ghalo.position.set(0, 3.6, TZ + 1); ghalo.scale.set(16, 16, 1); scene.add(ghalo);

  /* terraces, crowd with lanterns, the harbor town below */
  for (const sx of [-1, 1]) { add(new THREE.BoxGeometry(2.6, .4, 30), M.stone, sx * 4.3, -1.9, -11); add(new THREE.BoxGeometry(.08, .06, 30), M.gold, sx * 3.02, -1.68, -11); }
  const crowdN = 176, body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .34, 4, 8), M.crowd, crowdN), head = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 10, 8), M.crowd, crowdN);
  const lant = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), crowdN);
  const crowd = []; { let i = 0; for (const sx of [-1, 1]) for (let row = 0; row < 2; row++) for (let k = 0; k < crowdN / 4; k++) { crowd.push({ x: sx * (3.35 + row * .55 + rnd(-.08, .08)), z: 1.2 - k * .58 - row * .29, ph: Math.random() * 6.28, hand: Math.random() < .7, h: rnd(.92, 1.08), sx }); i++; } }
  const lc = new THREE.Color(); crowd.forEach((c, i) => { lc.setHSL(rnd(.06, .1), 1, .5).multiplyScalar(1.5); lant.setColorAt(i, lc); });
  scene.add(body, head, lant);
  { const n = 70, house = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.dark, n), roof = new THREE.InstancedMesh(new THREE.ConeGeometry(.78, .7, 4), M.snow, n), win = new THREE.InstancedMesh(new THREE.PlaneGeometry(.22, .3), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, side: THREE.DoubleSide }), n * 3);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), wc = new THREE.Color(); let wi = 0;
    for (let i = 0; i < n; i++) { const sx = i % 2 ? 1 : -1, x = sx * rnd(6.2, 15), z = rnd(6, -46), h = rnd(1.4, 3.6), w = rnd(1, 1.6), y = -5.2 + h / 2;
      q.setFromEuler(new THREE.Euler(0, rnd(-.3, .3), 0)); house.setMatrixAt(i, m.compose(p.set(x, y, z), q, s.set(w, h, w))); roof.setMatrixAt(i, m.compose(p.set(x, y + h / 2 + .35 * w, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 4, 0)), s.set(w * .95, w, w * .95)));
      for (let k = 0; k < 3 && wi < n * 3; k++) { if (Math.random() < .25) continue; win.setMatrixAt(wi, m.compose(p.set(x - sx * (w / 2 + .01), y + rnd(-h * .3, h * .3), z + rnd(-w * .3, w * .3)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)), s.set(1, 1, 1))); wc.setHSL(rnd(.08, .12), .9, .6).multiplyScalar(rnd(1.2, 2.6)); win.setColorAt(wi, wc); wi++; } }
    win.count = wi; scene.add(house, roof, win); }

  /* string lights over the bridge */
  { const bulbs = [], poles = []; for (const sx of [-1, 1]) for (let z = 1; z > -HL; z -= 5) poles.push([sx * (HW / 2 + .5), z]);
    for (const [x, z] of poles) add(new THREE.CylinderGeometry(.04, .05, 2.6, 6), M.wood, x, 1.2, z);
    for (const sx of [-1, 1]) for (let z = 1; z - 5 > -HL; z -= 5) for (let k = 1; k < 10; k++) { const u = k / 10; bulbs.push([sx * (HW / 2 + .5), 2.45 - Math.sin(u * Math.PI) * .55, z - u * 5]); }
    for (let k = 0; k < 18; k++) { const u = k / 17; bulbs.push([lerp(-4.4, 4.4, u), 5.6 - Math.sin(u * Math.PI) * 1.2, TZ + 1.2]); }
    const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), bulbs.length), mm = new THREE.Matrix4(), c = new THREE.Color();
    bulbs.forEach((b, i) => { mm.makeTranslation(b[0], b[1], b[2]); bm.setMatrixAt(i, mm); bm.setColorAt(i, c.set(LANE[i % 4]).multiplyScalar(1.5)); }); scene.add(bm); S_bulbs = { bm, n: bulbs.length }; }

  /* notes: a pool of little glowing bells, plus hold tails */
  const noteMat = LANE.map(c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.1, metalness: .55, roughness: .22, envMapIntensity: 1.2 }));
  const starMat = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, emissive: STARC, emissiveIntensity: 1.6, metalness: .8, roughness: .15, envMapIntensity: 1.5 });
  const missMat = new THREE.MeshStandardMaterial({ color: 0x3a4058, emissive: 0x101428, metalness: .3, roughness: .6 });
  const pool = []; for (let i = 0; i < 90; i++) { const g = new THREE.Group(), m = new THREE.Mesh(bg, noteMat[0]); m.scale.setScalar(.5); g.add(m); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 })); h.scale.set(1.25, 1.25, 1); h.position.y = .1; g.add(h); g.visible = false; scene.add(g); pool.push({ g, m, h }); }
  const tails = []; for (let i = 0; i < 16; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.2, .03, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); t.visible = false; scene.add(t); tails.push(t); }

  /* sparks and fireworks: one additive point system */
  const SPN = 2400, spP = new Float32Array(SPN * 3), spC = new Float32Array(SPN * 3), spA = new Float32Array(SPN), spS = new Float32Array(SPN), spV = new Float32Array(SPN * 3), spL = new Float32Array(SPN), spM = new Float32Array(SPN), spG = new Float32Array(SPN);
  const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(spP, 3)); spGeo.setAttribute('color', new THREE.BufferAttribute(spC, 3)); spGeo.setAttribute('aA', new THREE.BufferAttribute(spA, 1)); spGeo.setAttribute('aS', new THREE.BufferAttribute(spS, 1));
  const spU = { uScale: { value: 600 }, uMap: { value: glowT } };
  const sparks = new THREE.Points(spGeo, new THREE.ShaderMaterial({ uniforms: spU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: 'attribute float aA,aS;varying float va;varying vec3 vc;uniform float uScale;void main(){va=aA;vc=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uScale/-mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D uMap;varying float va;varying vec3 vc;void main(){float a=texture2D(uMap,gl_PointCoord).a;gl_FragColor=vec4(vc*a*va*2.2,a*va);}' }));
  sparks.frustumCulled = false; scene.add(sparks); let spI = 0;
  const burst = (x, y, z, col, n, sp = 4, o = {}) => { const c = new THREE.Color(col); for (let k = 0; k < n; k++) { const i = spI = (spI + 1) % SPN, th = Math.random() * 6.283, ph = o.up ? rnd(0, .9) : Math.acos(rnd(-1, 1)), v = sp * rnd(.35, 1);
    spP[i * 3] = x; spP[i * 3 + 1] = y; spP[i * 3 + 2] = z; spV[i * 3] = Math.cos(th) * Math.sin(ph) * v; spV[i * 3 + 1] = Math.cos(ph) * v + (o.lift || 0); spV[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * v * (o.flat || 1);
    const w = o.white && Math.random() < .3 ? 1 : 0; spC[i * 3] = w ? 1 : c.r; spC[i * 3 + 1] = w ? 1 : c.g; spC[i * 3 + 2] = w ? 1 : c.b; spL[i] = spM[i] = (o.life || .8) * rnd(.6, 1.2); spS[i] = (o.size || .18) * rnd(.6, 1.3); spG[i] = o.grav == null ? -6 : o.grav; } };
  const rockets = [];
  const firework = (x, y, z, col) => rockets.push({ x, y: -4, z, ty: y, col, t: 0 });

  /* snow */
  const snN = 900, snP = new Float32Array(snN * 3); for (let i = 0; i < snN; i++) snP.set([rnd(-16, 16), rnd(-4, 16), rnd(-40, 10)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3));
  const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .07, color: 0xdfe8ff, transparent: true, opacity: .75, depthWrite: false, map: glowT, alphaTest: .01 })); snow.frustumCulled = false; scene.add(snow);

  /* sky lanterns for the finale */
  const skyN = 140, skyL = new THREE.InstancedMesh(new THREE.CylinderGeometry(.16, .12, .32, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), skyN), skyD = [];
  for (let i = 0; i < skyN; i++) { const c = crowd[i % crowd.length]; skyD.push({ x: c.x, z: c.z, y: -99, v: rnd(.5, 1.1), ph: Math.random() * 6, on: 0 }); skyL.setColorAt(i, new THREE.Color().setHSL(rnd(.05, .09), 1, .5).multiplyScalar(1.35)); }
  skyL.frustumCulled = false; scene.add(skyL);

  /* light */
  scene.add(new THREE.HemisphereLight(0x5466b8, 0x07070f, .55));
  const moonL = new THREE.DirectionalLight(0xaabfff, 1.1); moonL.position.set(-10, 20, -12); scene.add(moonL);
  const key = new THREE.PointLight(0xffc27a, 26, 22, 1.7); key.position.set(0, 3.4, 3); scene.add(key);
  const hitL = new THREE.PointLight(0xffffff, 0, 9, 1.8); hitL.position.set(0, 1.2, .5); scene.add(hitL);
  const gL = new THREE.PointLight(0xffcf8a, 60, 26, 1.6); gL.position.set(0, 4.6, TZ + 4); scene.add(gL);
  const rim = new THREE.PointLight(0x7aa8ff, 30, 30, 1.5); rim.position.set(0, 5, -14); scene.add(rim);

  /* post */
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .6, .42, .86); comp.addPass(bloom); comp.addPass(new OutputPass());

  S = { cv, R, scene, cam, comp, bloom, M, U, hwU, sky, aur, rings, bells, pillars, halos, great: { piv: gpiv, mat: gmat, band: gband, halo: ghalo, ang: 0, v: 0, TZ }, crowd, body, head, lant, pool, tails, noteMat, starMat, missMat,
    sparks: { geo: spGeo, P: spP, V: spV, A: spA, L: spL, M: spM, G: spG, S: spS, U: spU, N: SPN }, burst, rockets, firework, snow: { geo: snG, P: snP, N: snN }, sky2: { m: skyL, d: skyD }, key, hitL, gL, rim, bulbs: S_bulbs,
    base: { pos: new THREE.Vector3(0, 5, 8), tgt: new THREE.Vector3(0, 0, -8) }, W: 0, H: 0, pr: 1, slow: 0, ft: [] };
  window.__bellS = S; addEventListener("resize", () => resize(true)); resize(true);
  return S;
}
let S_bulbs = null;

function resize(force) {
  const W = innerWidth, H = innerHeight; if (!force && W === S.W && H === S.H) return; S.W = W; S.H = H;
  S.pr = Math.min(devicePixelRatio || 1, S.slow > 1 ? 1 : S.slow ? 1.25 : 1.75); S.R.setPixelRatio(S.pr); S.R.setSize(W, H, false); S.comp.setPixelRatio(S.pr); S.comp.setSize(W, H);
  S.bloom.resolution.set(W * S.pr / 2, H * S.pr / 2);
  const cam = S.cam, a = W / H; cam.aspect = a; cam.fov = a < .7 ? 64 : a < 1.1 ? 58 : 48; cam.updateProjectionMatrix();
  S.sparks.U.uScale.value = H * S.pr / (2 * Math.tan(cam.fov * Math.PI / 360));
  // frame the bridge: strike line ~76% down the screen, all four lanes and the hanging bells in view, as close as that allows
  const el = a < .7 ? .42 : a < 1.1 ? .4 : .36, v = new THREE.Vector3(), pr = (x, y, z) => v.set(x, y, z).project(cam);
  const set = (d, tz) => { cam.position.set(0, Math.sin(el) * d, tz + Math.cos(el) * d); cam.lookAt(0, 0, tz); cam.updateMatrixWorld(); };
  let best = null;
  for (let d = 4; d < 30 && !best; d += .25) {
    let lo = -40, hi = 6, tz = 0; for (let i = 0; i < 26; i++) { tz = (lo + hi) / 2; set(d, tz); if (pr(0, 0, 0).y < -.56) lo = tz; else hi = tz; }
    set(d, tz); if (cam.position.z < 1.6) continue;
    const wx = pr(HW / 2 + .35, 0, 0).x, by = pr(0, -.75, .98).y; if (wx < .93 && by > -.93) best = { d, tz };
  }
  if (!best) best = { d: 14, tz: -6 };
  set(best.d, best.tz); S.base.pos.copy(cam.position); S.base.tgt.set(0, 0, best.tz);
}

/* ---------- input: every pointer is its own thumb ---------- */
let CUR = null; const held = new Map();
function laneAt(px, py) { const g = CUR; if (!g) return -1; if (py < S.H * .4) return -2; let b = 0, bd = 1e9; for (let l = 0; l < 4; l++) { const d = Math.abs(px - g.ringPx[l]); if (d < bd) { bd = d; b = l; } } return b; }
function wire(cv) {
  if (wire.done) return; wire.done = 1;
  const down = e => { const g = CUR; if (!g || !g.live()) return; const l = laneAt(e.clientX, e.clientY); if (l === -2) { g.starTap(); return; } if (l < 0) return; held.set(e.pointerId, l); g.press(l, g.sec()); };
  const up = e => { const g = CUR, l = held.get(e.pointerId); held.delete(e.pointerId); if (g && l != null) g.release(l); };
  cv.addEventListener('pointerdown', down, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
  const km = { d: 0, f: 1, j: 2, k: 3, '1': 0, '2': 1, '3': 2, '4': 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3, a: 0, s: 1, l: 3, ';': 3 };
  addEventListener('keydown', e => { const g = CUR; if (!g || !g.live()) return; if (e.key === ' ' || e.key === 'Enter') { g.starTap(); e.preventDefault(); return; } const l = km[e.key]; if (l == null || e.repeat) return; held.set('k' + e.key, l); g.press(l, g.sec()); e.preventDefault(); }, true);
  addEventListener('keyup', e => { const g = CUR, l = held.get('k' + e.key); held.delete('k' + e.key); if (g && l != null) g.release(l); }, true);
}

/* ---------- the game ---------- */
export function make(E, X) {
  const S = stage(), A = X.A; wire(X.cv);
  const G = { is3d: true, ringPx: [0, 0, 0, 0], ringPy: 0 };
  let song = null, actN = 0, spb = .5, t0a = 0, t0p = 0, lat = 0, notes = [], streak = 0, meter = 0, starOn = 0, starEnd = 0, energy = .45, stars = 0, perf = 0, results = [], failed = new Set(), coach = [], finishAt = 0, outroT = -1;
  const laneDown = [0, 0, 0, 0], laneT = [-9, -9, -9, -9], missT = [-9, -9, -9, -9], holding = [null, null, null, null], voices = [null, null, null, null];
  let actStartRT = 0, camK = 1, camShake = 0, starK = 0, firstStarReady = true, revealT = -1, lastBeatFx = -1, actStartT = 0, taught = { hits: 0, miss: 0, holds: 0, chord: 0 };
  const touch = matchMedia('(pointer:coarse)').matches;
  CUR = G; window.__bellG = G;

  const wy0 = f => (S.H * f - E.H / 2) / E.k;
  const audioOK = () => A.ac && A.ac.state === 'running' && A.on !== undefined;
  G.sec = () => audioOK() ? A.ac.currentTime - t0a - lat : E.now() - t0p;
  G.live = () => CUR === G && E.mode === 'play' && !!song && (E.G === G || E.G === G.proxy);
  const say = (s, d = 3.2, big = 0, dl = 0) => { coach = coach.filter(c => c.s !== s); coach.push({ s, t: E.t + dl, d, big }); if (coach.length > 2) coach.shift(); };

  G.act = n => {
    actN = n; song = SONGS[n]; spb = 60 / song.bpm; A.bpm = song.bpm; const lead = 2.3; A.sync(lead);
    t0a = A.ac ? A.ac.currentTime + lead : 0; t0p = E.now() + lead; lat = A.ac ? Math.min(.12, (A.ac.outputLatency || 0) + (A.ac.baseLatency || 0) * .5) : 0;
    notes = []; for (const n0 of song.notes) { notes.push({ ...n0, lane: n0.lane, s: n0.t * spb, j: 0 }); if (n0.l2 != null) notes.push({ ...n0, lane: n0.l2, p: n0.p + (n0.l2 > n0.lane ? 7 : -5), s: n0.t * spb, j: 0, harm: 1 }); }
    notes.sort((a, b) => a.s - b.s); starOn = 0; failed = new Set(); finishAt = 0; outroT = -1; actStartT = E.t; actStartRT = performance.now() / 1000; camK = 1; coach = [];
    for (let l = 0; l < 4; l++) stopVoice(l);
    if (E.mode === 'play') {
      const first = [`Bells slide down the bridge. Tap their lane the moment they land in the ring.`, `Silver bells are Starlight. Catch a whole silver run to charge the Great Bell.`, `Long bells: keep your thumb down until the light runs out.`, `The encore. The whole harbor is singing with you.`][n];
      say(first, 6.5, 1, 2.3); E.hint(touch ? ['Tap the lane under each bell. Two thumbs work best.', 'Two bells at once? Use both thumbs.', 'Hold long bells. Tap the Great Bell when Starlight is ready.', 'Everything you know. Bring it home.'][n] : ['Keys D F J K, or click the lanes.', 'Two bells at once: press both keys.', 'Hold the key for long bells. Space rings the Great Bell.', 'Everything you know. Bring it home.'][n]);
    }
  };
  G.music = (n, dt, sp) => {
    if (!A.ac || !song) return; const t = A.ac.currentTime + dt;
    if (E.mode === 'reveal') { revealMusic(n, t, sp); return; }
    if (E.mode !== 'play' || n > song.len + 2) return;
    try { bandBeat(A, actN, song, n, t, sp, { star: starOn, energy }); } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1;
  function revealMusic(n, t, sp) {
    if (rv0 < 0) { rv0 = n; kit.roar(A, t, 5, 1.1); }
    const r = n - rv0, mel = [12, 11, 9, 7, 5, 4, 2, 0], root = 62;
    if (r % 2 === 0 && r < 64) kit.glock(A, 74 + mel[(r / 2) % 8] + 12, t, .55);
    if (r % 8 === 0 && r < 64) kit.organ(A, [root, root + 4, root + 7], t, sp * 8, .7);
  }

  function stopVoice(l) { const v = voices[l]; if (v && A.ac) { try { v.g.gain.cancelScheduledValues(A.ac.currentTime); v.g.gain.setTargetAtTime(0, A.ac.currentTime, .06); v.o.stop(A.ac.currentTime + .4); v.o2.stop(A.ac.currentTime + .4); } catch (e) {} } voices[l] = null; }
  function startVoice(l, m) { if (!A.ac || !A.on) return; const ac = A.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain(); const f = 440 * Math.pow(2, (m - 69) / 12);
    o.type = 'triangle'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2; lf.frequency.value = 5.5; lg.gain.value = f * .006; lf.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(.07, ac.currentTime + .08); o.connect(g); o2.connect(g); g.connect(A.m); const r = ac.createGain(); r.gain.value = .5; g.connect(r); r.connect(A.rv); o.start(); o2.start(); lf.start(); lf.stop(ac.currentTime + 30); o.stop(ac.currentTime + 30); o2.stop(ac.currentTime + 30); voices[l] = { o, o2, g }; }

  function score(n, q) {
    const mult = Math.min(4, 1 + Math.floor(streak / 10)), pts = Math.round((q === 0 ? 60 : q === 1 ? 50 : 35) * mult * (starOn ? 2 : 1));
    E.score += pts; return pts;
  }
  function judgeFx(l, q, n) {
    const col = n.star ? STARC : LANE[l]; S.burst(laneX(l), .25, 0, col, q === 0 ? 34 : 20, q === 0 ? 5 : 3.4, { up: 1, lift: 2.5, life: .7, white: q === 0, size: .16 });
    S.pillars[l].material.opacity = q === 0 ? .7 : .45; S.halos[l].material.opacity = 1; S.bells[l].v += (l < 2 ? -1 : 1) * (q === 0 ? 5 : 3.5); S.bells[l].mat.emissiveIntensity = 2.4;
    S.hitL.position.x = laneX(l); S.hitL.color.set(col); S.hitL.intensity = 22;
    const [px, py] = [G.ringPx[l], G.ringPy]; const wx = (px - E.W / 2) / E.k, wy = (py - E.H / 2) / E.k - 150;
    E.pop(q === 0 ? 'Perfect' : q === 1 ? 'Great' : 'Good', wx, wy, q === 0 ? '#fff3c8' : q === 1 ? LCSS[l] : '#c8d4ff');
  }
  function hit(n, err) {
    const q = Math.abs(err) <= WIN.perfect ? 0 : Math.abs(err) <= WIN.great ? 1 : 2; n.j = 1; streak++; E.combo = streak; E.hits++; E.maxCombo = Math.max(E.maxCombo, streak); if (q === 0) perf++;
    const before = Math.min(4, 1 + Math.floor((streak - 1) / 10)), after = Math.min(4, 1 + Math.floor(streak / 10));
    const pts = score(n, q); energy = cl(energy + .025 + (q === 0 ? .01 : 0)); results.push([actN, n.lane, q, n.star ? 1 : 0]);
    if (A.ac) { const t = A.ac.currentTime; kit.bell(A, song.mel + n.p + (actN === 1 ? 0 : 0), t, n.harm ? .55 : .95); if (n.star) kit.glock(A, song.mel + n.p + 24, t + .02, .6); }
    judgeFx(n.lane, q, n); taught.hits++;
    if (n.hold) { holding[n.lane] = n; startVoice(n.lane, song.mel + n.p + 12); n.hs = 1; }
    if (after > before) { E.pop('×' + after + ' Multiplier', 0, wy0(.45), '#ffe08a', true); for (let l = 0; l < 4; l++) S.burst(laneX(l), .3, 0, LANE[l], 12, 3, { up: 1, lift: 3 }); if (A.ac) { kit.glock(A, song.mel + 12, A.ac.currentTime, .8); kit.glock(A, song.mel + 19, A.ac.currentTime + .08, .8); } }
    if ([25, 50, 100, 150, 200, 300].includes(streak)) { E.pop(streak + ' bell streak!', 0, wy0(.5), '#bfe8ff', true); if (A.ac) kit.roar(A, A.ac.currentTime, 2.5, .8); energy = cl(energy + .1); S.firework(rnd(-8, 8), rnd(11, 15), rnd(-34, -26), LANE[streak % 4]); }
    if (n.star && n.ph) { const all = notes.filter(m => m.ph === n.ph && m.star); if (!failed.has(n.ph) && all.every(m => m.j === 1)) { const was = meter; meter = Math.min(1, meter + .25); E.pop('Starlight charged', 0, wy0(.55), '#bfe8ff', true); if (A.ac) for (let k = 0; k < 4; k++) kit.glock(A, song.mel + 12 + [0, 4, 7, 12][k], A.ac.currentTime + k * .06, .7);
      S.great.mat.emissiveIntensity = 1.5; if (was < .5 && meter >= .5 && !starOn) { say(touch ? 'Starlight ready! Tap the Great Bell up top for double points.' : 'Starlight ready! Press Space (or click the Great Bell) for double points.', 4.5, 1); } } }
    if (actN === 0 && taught.hits === 6) say('That is it. Ten in a row lights ×2, up to ×4.', 3.5);
    if (actN === 1 && n.harm && !taught.chord++) say('Two bells together: one thumb each.', 3);
    X.hud();
  }
  function miss(n, why) {
    n.j = 2; const had = streak; streak = 0; E.combo = 0; E.misses++; energy = cl(energy - .06); results.push([actN, n.lane, 3, n.star ? 1 : 0]); missT[n.lane] = E.t;
    if (n.star && n.ph) failed.add(n.ph);
    if (A.ac) kit.thunk(A, A.ac.currentTime); camShake = Math.max(camShake, had >= 20 ? .14 : .06);
    if (had >= 15) { E.pop('Streak broken at ' + had, 0, wy0(.5), '#b9c8ff'); if (A.ac) kit.roar(A, A.ac.currentTime, 1.2, .25); }
    if (++taught.miss === 2 && actN === 0) say('Tap as the bell touches its ring, not before.', 3);
    X.hud();
  }
  G.press = (l, t) => {
    laneDown[l]++; laneT[l] = E.t; S.rings[l].d.material.opacity = .55;
    let best = null; for (const n of notes) { if (n.j || n.lane !== l) continue; const d = n.s - t; if (d > WIN.good) break; if (Math.abs(d) <= WIN.good && (!best || Math.abs(d) < Math.abs(best.s - t))) best = n; }
    if (best) hit(best, t - best.s); else { if (A.ac) kit.glock(A, song.mel + [0, 2, 4, 7][l] - 12, A.ac.currentTime, .25); S.bells[l].v += (l < 2 ? -1 : 1) * 1.2; }
  };
  G.release = l => { laneDown[l] = Math.max(0, laneDown[l] - 1); if (!laneDown[l]) { const n = holding[l]; if (n && n.hs === 1) { n.hs = 2; stopVoice(l); if (!taught.holds++) say('Keep holding until the light ends.', 2.5); } holding[l] = null; } };
  G.starTap = () => {
    if (starOn || meter < .5) { if (meter > 0 && meter < .5) E.pop('Charge Starlight with silver runs', 0, wy0(.47), '#9fb6e0'); return; }
    starOn = 1; stars++; starEnd = 0; firstStarReady = false; energy = cl(energy + .2); E.flash = .9; E.pop('STARLIGHT ×2', 0, wy0(.4), '#bfe8ff', true);
    S.great.v += 1.6; S.great.mat.emissiveIntensity = 3; if (A.ac) { const t = A.ac.currentTime; kit.great(A, t, song.band - 12, 1); kit.roar(A, t, 3, 1); kit.riser(A, t, .5, .6); }
    for (let k = 0; k < 3; k++) S.firework(rnd(-9, 9), rnd(11, 16), rnd(-36, -24), k % 2 ? STARC : 0xffd890);
    coach = coach.filter(c => !/Starlight ready/.test(c.s));
  };
  if (window.__bellBot) G.bot = true;

  G.update = dt => {
    if (!song || E.mode !== 'play') return;
    const s = G.sec(), b = s / spb, total = song.len * spb + .9;
    if (G.bot || window.__bellBot) {
      for (const n of notes) { if (n.s > s + .02) break; if (!n.j && n.s <= s) { G.press(n.lane, n.s); if (n.hold) setTimeout(() => G.release(n.lane), n.hold * spb * 1000); else G.release(n.lane); } }
      if (meter >= .5 && !starOn) G.starTap();
    }
    for (const n of notes) { if (n.s > s) break; if (!n.j && s - n.s > WIN.good) miss(n); }
    for (let l = 0; l < 4; l++) { const n = holding[l]; if (!n) continue; const end = (n.t + n.hold) * spb; if (n.hs === 1) { if (s >= end) { n.hs = 3; stopVoice(l); holding[l] = null; E.score += 120 * (starOn ? 2 : 1); E.pop('Held!', (G.ringPx[l] - E.W / 2) / E.k, (G.ringPy - E.H / 2) / E.k - 210, '#fff3c8'); S.burst(laneX(l), .3, 0, LANE[l], 30, 5, { up: 1, lift: 3 }); } else { E.score += Math.round(dt * 90 * Math.min(4, 1 + Math.floor(streak / 10)) * (starOn ? 2 : 1)); if (Math.random() < dt * 40) S.burst(laneX(l), .2, rnd(-.2, .1), n.star ? STARC : LANE[l], 1, 2.2, { up: 1, lift: 2, life: .5 }); } } }
    if (starOn) { meter -= dt / (spb * 32); if (meter <= 0) { meter = 0; starOn = 0; E.pop('Starlight fades', 0, wy0(.4), '#9fb6e0'); } }
    energy += (.45 - energy) * dt * .04;
    E.set(cl(s / total));
    if (s > total && !finishAt) { finishAt = E.t; if (actN < 3) E.set(1); else outroT = E.t; }
    if (outroT > 0) { const u = E.t - outroT; if (Math.random() < dt * 6) S.firework(rnd(-12, 12), rnd(10, 17), rnd(-40, -22), [LANE[0], LANE[1], LANE[2], LANE[3], STARC, 0xffffff][Math.random() * 6 | 0]); if (u > 3.2) E.set(1); }
    if (b > song.count - .5 && b < song.count + .5 && lastBeatFx !== -2) { lastBeatFx = -2; }
  };

  /* 2D overlay: pads, dial, coaching, count-in */
  G.draw = g => {
    if (!song || E.mode === 'reveal') return; const s = G.sec(), b = s / spb, k = E.k, W = E.W, H = E.H, wx = px => (px - W / 2) / k, wy = py => (py - H / 2) / k;
    const play = E.mode === 'play'; if (!play) return;
    // pads
    const py = G.ringPy, bot = H; for (let l = 0; l < 4; l++) {
      const x0 = l === 0 ? 0 : (G.ringPx[l - 1] + G.ringPx[l]) / 2, x1 = l === 3 ? W : (G.ringPx[l] + G.ringPx[l + 1]) / 2, pr = Math.max(0, 1 - (E.t - laneT[l]) * 6) + (laneDown[l] ? .5 : 0);
      const gr = g.createLinearGradient(0, wy(py + 30), 0, wy(bot)); gr.addColorStop(0, hexA(LCSS[l], .04 + pr * .14)); gr.addColorStop(1, hexA(LCSS[l], .0 + pr * .04)); g.fillStyle = gr; g.fillRect(wx(x0) + 3, wy(py + 30), wx(x1) - wx(x0) - 6, wy(bot) - wy(py + 30));
      g.fillStyle = hexA(LCSS[l], .35 + pr * .6); g.fillRect(wx(x0) + 10, wy(py + 30), wx(x1) - wx(x0) - 20, 3);
      if (!touch) { g.font = '600 26px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = hexA(LCSS[l], .7 + pr * .3); g.fillText(KEYS[l], wx(G.ringPx[l]), wy(py + 30) + 54); }
    }
    // coach: the first bells of the night get a TAP marker
    if (actN === 0) { let shown = 0; for (const n of notes) { if (n.i > 7) break; if (n.j) continue; const d = n.s - s; if (d < -.1 || d > .9) continue; const a = cl(1 - d / .9), x = wx(G.ringPx[n.lane]), y = wy(py) - 10, r = 60 + (1 - a) * 70; g.strokeStyle = hexA(LCSS[n.lane], a); g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); g.font = "700 30px Cinzel,serif"; g.textAlign = 'center'; g.fillStyle = 'rgba(255,248,226,' + a + ')'; g.fillText(touch ? 'TAP' : KEYS[n.lane], x, y - r - 14); if (++shown > 1) break; } }
    // count-in
    if (b < song.count && b > -1.2) { const c = b < 0 ? '' : String(Math.floor(b) % song.bpb + 1), u = b < 0 ? 0 : b % 1; if (c) { g.save(); g.globalAlpha = 1 - u * .8; g.font = "700 " + Math.round(150 + (1 - u) * 60) + "px 'Cinzel Decorative',Cinzel,serif"; g.textAlign = 'center'; g.fillStyle = '#fff3c8'; g.shadowColor = '#ffcf70'; g.shadowBlur = 40; g.fillText(c, 0, wy(H * .5) + 60); g.restore(); } }
    // dial: multiplier ring with streak ticks, and the Starlight arc around it
    const R = 50, dx = wx(W - Math.max(62, W * .02 + 52)), dy = wy(Math.max(150, H * .16)), mult = Math.min(4, 1 + Math.floor(streak / 10)), m2 = mult * (starOn ? 2 : 1);
    g.save(); g.translate(dx, dy); g.fillStyle = 'rgba(6,8,22,.72)'; g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 10; i++) { const a0 = -Math.PI / 2 + i / 10 * Math.PI * 2 + .05, on = mult >= 4 || i < streak % 10; g.strokeStyle = on ? (starOn ? '#bfe8ff' : '#ffd27a') : 'rgba(255,255,255,.14)'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, R - 9, a0, a0 + Math.PI * 2 / 10 - .1); g.stroke(); }
    g.strokeStyle = 'rgba(191,232,255,.18)'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, R + 9, 0, Math.PI * 2); g.stroke();
    const rdy = meter >= .5 && !starOn, pul = rdy ? .6 + .4 * Math.sin(E.t * 8) : 1; g.strokeStyle = starOn ? '#ffffff' : 'rgba(150,215,255,' + pul + ')'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, R + 9, -Math.PI / 2, -Math.PI / 2 + meter * Math.PI * 2); g.stroke();
    if (rdy || starOn) X.glow(0, 0, R * 3, '#9fd8ff', rdy ? .25 * pul : .35);
    g.font = "700 40px 'Cinzel Decorative',Cinzel,serif"; g.textAlign = 'center'; g.fillStyle = starOn ? '#dff4ff' : '#fff3c8'; g.fillText('×' + m2, 0, 14);
    g.font = '600 15px Cinzel,serif'; g.textAlign = 'right'; g.fillStyle = rdy ? 'rgba(191,232,255,' + pul + ')' : 'rgba(243,220,154,.75)'; const lbl = rdy ? (touch ? ['STARLIGHT READY', 'TAP UP HERE'] : ['STARLIGHT READY', 'PRESS SPACE']) : starOn ? ['STARLIGHT ×2'] : streak >= 3 ? [streak + ' IN A ROW'] : ['STREAK']; lbl.forEach((t, i) => g.fillText(t, R + 14, R + 36 + i * 20));
    g.restore();
    // coaching lines
    let cy = wy(H * .3) + 40; for (const c of coach) { const u = E.t - c.t; if (u < 0) continue; const a = cl(Math.min(u * 3, (c.d - u) * 2)); if (a <= 0) continue; g.save(); g.globalAlpha = a; g.font = (c.big ? "italic 500 40px 'Cormorant Garamond',Georgia,serif" : "italic 500 34px 'Cormorant Garamond',Georgia,serif"); g.textAlign = 'center'; g.fillStyle = '#fff8e8'; g.shadowColor = '#000'; g.shadowBlur = 18;
      wrap(g, c.s, 0, cy, Math.min(E.hw * 1.6, 860), c.big ? 46 : 40).forEach((ln, i) => g.fillText(ln, 0, cy + i * (c.big ? 46 : 40))); cy += c.big ? 110 : 90; g.restore(); }
    coach = coach.filter(c => E.t - c.t < c.d);
    if (rdy && E.t % 6 < .02 && !firstStarReady) say(touch ? 'Tap the Great Bell for Starlight.' : 'Space for Starlight.', 2.4);
  };

  G.dbg = () => ({ sec: G.sec(), t0a, t0p, lat, actN, n: notes.length, actStartT, Et: E.t, mode: E.mode, isG: E.G === G || E.G === G.proxy });
  G.rec = () => {
    const q = results.map(([a, l, qq, st]) => String.fromCharCode(256 + a * 32 + l * 8 + qq * 2 + st)).join(''), n = results.length, ok = results.filter(r => r[2] < 3).length;
    return { v: 2, q, s: { n, ok, acc: n ? ok / n : 0, perf, streak: E.maxCombo, stars, score: E.score } };
  };

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; S.U.time.value += dt; const T = S.U.time.value;
    resize(false); perfWatch(dt);
    const play = E.mode === 'play' && song, s = song ? G.sec() : 0, b = song ? s / spb : T * 2, la = song ? song.la : 1.6, zps = HL / la;
    // highway
    const hu = S.hwU; hu.uBeat.value = b; hu.uZpb.value = zps * spb; hu.uBpb.value = song ? song.bpb : 4; starK = lerp(starK, starOn ? 1 : 0, dt * 4); hu.uStar.value = starK; hu.uE.value = energy;
    const fl = hu.uFlash.value, hd = hu.uHeld.value, ms = hu.uMiss.value, arr = ['x', 'y', 'z', 'w'];
    for (let l = 0; l < 4; l++) { fl[arr[l]] = Math.max(0, 1 - (E.t - laneT[l]) * 5) * (laneDown[l] ? 1 : .8); hd[arr[l]] = laneDown[l] ? 1 : 0; ms[arr[l]] = Math.max(0, 1 - (E.t - missT[l]) * 3); }
    // notes
    let pi = 0, ti = 0; if (play) for (const n of notes) {
      const z = -(n.s - s) * zps; if (z < -HL - .5) break; const tailEnd = n.hold ? -((n.t + n.hold) * spb - s) * zps : z;
      if (n.hold && n.j === 1 && n.hs === 1 && ti < S.tails.length) { const t = S.tails[ti++]; const z0 = 0, z1 = Math.max(-HL, tailEnd); t.visible = true; t.position.set(laneX(n.lane), .04, (z0 + z1) / 2); t.scale.set(1.6 + Math.sin(T * 30) * .25, 1, Math.max(.01, z0 - z1)); t.material.color.set(n.star ? STARC : LANE[n.lane]).multiplyScalar(2.2); t.material.opacity = .9; }
      if (n.j === 1 || (n.j === 2 && z > 3)) continue;
      if (n.hold && !n.j && ti < S.tails.length) { const t = S.tails[ti++], z1 = Math.max(-HL, tailEnd); t.visible = true; t.position.set(laneX(n.lane), .03, (z + z1) / 2); t.scale.set(1, 1, Math.max(.01, z - z1)); t.material.color.set(n.star ? STARC : LANE[n.lane]).multiplyScalar(1.1); t.material.opacity = .65; }
      if (pi >= S.pool.length) continue; const P = S.pool[pi++]; P.g.visible = true;
      const app = cl((z + HL) / 3); P.g.position.set(laneX(n.lane), n.j === 2 ? -Math.max(0, z) * .5 : .02 + Math.abs(Math.sin(b * Math.PI)) * .04, z); P.g.rotation.y = T * 1.6 + n.i; P.g.scale.setScalar(.85 * (.3 + .7 * app));
      P.m.material = n.j === 2 ? S.missMat : n.star ? S.starMat : S.noteMat[n.lane]; P.h.material.color.set(n.j === 2 ? 0x223 : n.star ? STARC : LANE[n.lane]); P.h.material.opacity = n.j === 2 ? .2 : .85 * app;
    }
    for (; pi < S.pool.length; pi++) S.pool[pi].g.visible = false; for (; ti < S.tails.length; ti++) S.tails[ti].visible = false;
    // bells, rings, pillars
    for (let l = 0; l < 4; l++) {
      const B = S.bells[l]; B.v += (-B.ang * 60 - B.v * 5) * dt; B.ang += B.v * dt; B.piv.rotation.z = B.ang * .5; B.piv.rotation.x = B.ang * .25; B.mat.emissiveIntensity = Math.max(0, B.mat.emissiveIntensity - dt * 6) + (holding[l] ? .8 + .4 * Math.sin(T * 30) : 0);
      const pr = Math.max(0, 1 - (E.t - laneT[l]) * 6); S.rings[l].r.scale.setScalar(1 + pr * .25 + (laneDown[l] ? .08 : 0)); S.rings[l].d.material.opacity = .1 + pr * .5 + (laneDown[l] ? .2 : 0);
      S.pillars[l].material.opacity = Math.max(holding[l] ? .45 : 0, S.pillars[l].material.opacity - dt * 3.5); S.halos[l].material.opacity = Math.max(0, S.halos[l].material.opacity - dt * 4);
      // next-note anticipation: ring brightens as a bell approaches
      let soon = 0; if (play) for (const n of notes) { if (n.s - s > .5) break; if (!n.j && n.lane === l) soon = Math.max(soon, 1 - (n.s - s) / .5); } S.rings[l].rm.opacity = .55 + soon * .45;
      const v = new THREE.Vector3(laneX(l), 0, 0).project(S.cam); G.ringPx[l] = (v.x * .5 + .5) * S.W; G.ringPy = (-v.y * .5 + .5) * S.H;
    }
    S.hitL.intensity = Math.max(0, S.hitL.intensity - dt * 70);
    // great bell
    const GB = S.great, rdy = meter >= .5 && !starOn; GB.v += (-GB.ang * 4 - GB.v * .7) * dt; GB.ang += GB.v * dt; GB.piv.rotation.z = GB.ang * .35;
    GB.mat.emissiveIntensity = Math.max(rdy ? .5 + .4 * Math.sin(T * 6) : starOn ? 1.2 : 0, GB.mat.emissiveIntensity - dt * 1.5); GB.band.material.opacity = .15 + meter * .85; GB.halo.material.opacity = .22 + (rdy ? .35 + .25 * Math.sin(T * 6) : 0) + starK * .5; GB.halo.material.color.set(starK > .5 || rdy ? 0xbfe8ff : 0xffd890);
    // beat: bulbs and crowd
    const beatPh = song ? ((b % 1) + 1) % 1 : 0, pulse = play ? Math.exp(-beatPh * 5) : 0;
    S.bulbs.bm.material.color.setScalar(.6 + pulse * .5 + starK * .3);
    const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), en = play ? energy : .5;
    S.crowd.forEach((c, i) => { const hop = play ? Math.max(0, Math.sin(b * Math.PI + c.ph * .3)) * (.03 + en * en * .26) : Math.sin(T * 1.5 + c.ph) * .02, y = -1.4 + hop;
      S.body.setMatrixAt(i, mm.compose(p.set(c.x, y, c.z), q.identity(), sc.set(1, c.h, 1))); S.head.setMatrixAt(i, mm.compose(p.set(c.x, y + .42 * c.h, c.z), q, sc.set(1, 1, 1)));
      const sway = Math.sin(T * 2 + c.ph) * .08 + (play ? Math.sin(b * Math.PI * .5 + c.ph) * .12 * en : 0); S.lant.setMatrixAt(i, mm.compose(p.set(c.x - c.sx * .16 + sway, y + (c.hand ? .78 + en * .2 : .2), c.z), q, sc.setScalar(c.hand ? 1 : .001))); });
    S.body.instanceMatrix.needsUpdate = S.head.instanceMatrix.needsUpdate = S.lant.instanceMatrix.needsUpdate = true; S.lant.material.color.setScalar(.45 + en * .6 + pulse * .25).lerp(new THREE.Color(.75, .95, 1.4), starK * .6);
    // aurora + sky
    const finale = outroT > 0 || E.mode === 'reveal'; for (const a of S.aur) a.material.uniforms.uA.value = lerp(a.material.uniforms.uA.value, starK * .9 + (finale ? .7 : 0) + (actN === 3 && play ? .15 : 0), dt * 2); S.sky.material.uniforms.uStar.value = starK;
    S.bloom.strength = .55 + starK * .3 + pulse * .1 * (play ? 1 : 0) + (finale ? .2 : 0);
    // fireworks: auto in starlight and finale, on bar downbeats
    if (play && starOn && Math.floor(b) !== lastBeatFx && Math.floor(b) % (song.bpb) === 0) { lastBeatFx = Math.floor(b); S.firework(rnd(-11, 11), rnd(11, 16), rnd(-38, -24), [STARC, 0xffffff, LANE[Math.random() * 4 | 0]][Math.random() * 3 | 0]); }
    if (E.mode === 'reveal') { if (revealT < 0) { revealT = T; S.sky2.d.forEach((d, i) => { d.y = -1.2 - Math.random() * 2; d.on = T + i * .03; }); } if (Math.random() < dt * 1.6) S.firework(rnd(-14, 14), rnd(12, 20), rnd(-45, -25), [LANE[0], LANE[1], LANE[2], LANE[3], STARC][Math.random() * 5 | 0]); } else revealT = -1;
    if (outroT > 0 && E.t - outroT < .1 && !G.lanterns) { G.lanterns = 1; S.sky2.d.forEach((d, i) => { d.y = -1.2; d.on = T + i * .02; }); }
    // sky lanterns
    { const d = S.sky2.d; let any = 0; d.forEach((L, i) => { if (L.y < -50 || T < L.on) { S.sky2.m.setMatrixAt(i, mm.makeScale(0, 0, 0)); return; } any = 1; L.y += L.v * dt; const x = L.x * (1 + L.y * .05) + Math.sin(T * .7 + L.ph) * .3; S.sky2.m.setMatrixAt(i, mm.compose(p.set(x, L.y, L.z - L.y * .4), q.identity(), sc.setScalar(.7 + Math.min(.6, L.y * .03)))); if (L.y > 40) L.y = -99; }); S.sky2.m.instanceMatrix.needsUpdate = true; }
    // rockets and sparks
    for (let i = S.rockets.length - 1; i >= 0; i--) { const r = S.rockets[i]; r.t += dt; r.y = lerp(-4, r.ty, ease(cl(r.t / 1.1))); S.burst(r.x, r.y, r.z, 0xffe0a0, 1, .4, { life: .4, size: .2, grav: 0 }); if (r.t >= 1.1) { S.burst(r.x, r.ty, r.z, r.col, 140, 7.5, { life: 1.8, size: .45, grav: -3, white: 1 }); S.rockets.splice(i, 1); if (A.ac && A.on) { kit.kick(A, A.ac.currentTime + .05, .25); } } }
    const sp = S.sparks; for (let i = 0; i < sp.N; i++) { if (sp.L[i] <= 0) { sp.A[i] = 0; continue; } sp.L[i] -= dt; const k = i * 3; sp.V[k + 1] += sp.G[i] * dt; sp.V[k] *= 1 - dt * 1.2; sp.V[k + 1] *= 1 - dt * 1.2; sp.V[k + 2] *= 1 - dt * 1.2; sp.P[k] += sp.V[k] * dt; sp.P[k + 1] += sp.V[k + 1] * dt; sp.P[k + 2] += sp.V[k + 2] * dt; sp.A[i] = cl(sp.L[i] / sp.M[i]) * (sp.L[i] > 0 ? 1 : 0); }
    sp.geo.attributes.position.needsUpdate = sp.geo.attributes.aA.needsUpdate = sp.geo.attributes.color.needsUpdate = sp.geo.attributes.aS.needsUpdate = true;
    // snow
    { const P = S.snow.P; for (let i = 0; i < S.snow.N; i++) { P[i * 3 + 1] -= dt * (.6 + (i % 7) * .08); P[i * 3] += Math.sin(T * .6 + i) * dt * .15; if (P[i * 3 + 1] < -4) P[i * 3 + 1] = 16; } S.snow.geo.attributes.position.needsUpdate = true; }
    // camera: wide drift before the show, a dolly into the bridge at each act, a crane into the sky for the finale
    const cam = S.cam, bp = S.base.pos, bt = S.base.tgt; const wideP = new THREE.Vector3(Math.sin(T * .12) * 6, 7.5, 12), wideT = new THREE.Vector3(0, 4, -22), highP = new THREE.Vector3(Math.sin(T * .08) * 9, 9 + Math.sin(T * .1), 16), highT = new THREE.Vector3(0, 8, -28);
    const rt = performance.now() / 1000; let k1 = 0, k2 = 0; if (E.mode === 'play' && song) { const u = (rt - actStartRT) / 2.6; k1 = 1 - ease(cl(u)); if (outroT > 0) k2 = ease(cl((E.t - outroT) / 3)); } else if (E.mode === 'reveal') k2 = 1; else k1 = 1;
    if (E.ending && actN < 3) k1 = Math.max(k1, ease(cl((E.t - (finishAt || E.t)) / 1.6)) * .35);
    camK = k1; const P0 = bp.clone().lerp(wideP, k1).lerp(highP, k2), T0 = bt.clone().lerp(wideT, k1).lerp(highT, k2);
    camShake *= Math.pow(.02, dt); const sh = camShake + (play ? pulse * .012 * (actN + 1) * (.5 + energy) : 0);
    cam.position.set(P0.x + (Math.random() - .5) * sh, P0.y + (Math.random() - .5) * sh + starK * .3, P0.z); cam.lookAt(T0); cam.rotateZ(play ? Math.sin(b * Math.PI / 2) * .004 * (actN + 1) : 0);
    const fov0 = cam.userData.f0 || (cam.userData.f0 = cam.fov); cam.fov = fov0 + starK * 3 - pulse * .5 * (play ? 1 : 0); cam.updateProjectionMatrix();
    S.comp.render(dt);
  };
  return G;
}

/* adaptive quality: drop pixel ratio, then bloom, if the phone is struggling */
function perfWatch(dt) { S.ft.push(dt); if (S.ft.length < 90) return; const avg = S.ft.reduce((a, b) => a + b, 0) / S.ft.length; S.ft.length = 0; if (avg > .03 && S.slow < 2) { S.slow++; resize(true); if (S.slow >= 2) S.bloom.enabled = false; } }

function hexA(h, a) { const n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
function wrap(g, s, x, y, w) { const out = []; let ln = ''; for (const word of s.split(' ')) { const t = ln ? ln + ' ' + word : word; if (g.measureText(t).width > w && ln) { out.push(ln); ln = word; } else ln = t; } if (ln) out.push(ln); return out; }

/* the frame loop for the stage: runs whenever Bell Tower Isle is on screen */
function frame() {
  requestAnimationFrame(frame); const g = CUR, E = window.CI && window.CI.E;
  const on = g && S && E && E.isle && E.isle.i === 1 && E.mode !== 'chart' && (E.G === g || E.G === g.proxy);
  if (!on) { if (S && S.cv.style.display !== 'none') { S.cv.style.display = 'none'; document.body.classList.remove('rhythm'); } return; }
  if (S.cv.style.display === 'none') { S.cv.style.display = 'block'; document.body.classList.add('rhythm'); }
  try { g.render(); } catch (e) { if (!frame.err) { frame.err = 1; console.error('bell3d', e); } }
}
function webgl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
window.BELL3D = { ok: webgl(), make };
requestAnimationFrame(frame);

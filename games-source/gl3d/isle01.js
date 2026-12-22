/* ================= I · THE ISLE OF FIRST SNOW · you are the weather =================
   Real-time 3D over the island engine (the engine keeps the act flow, HUD, score, voyage log and the reveal).
   Press and drag to steer a snow cloud over a floating isle. Snow really piles up on the land, the pines and the roofs.
   I   First Flakes      cover the isle; every roof you bury wakes its windows
   II  Chimney Wishes    wishes rise from the lit chimneys; sweep the cloud through them
   III The Blizzard      the wind strips the roofs; pour upwind and keep every hearth lit
   IV  The Lamplighter   the shore lamps call one by one; hold the cloud on each until it lights
   Finale: the lighthouse wakes, the aurora opens and a glass globe closes over the village you made.
   The piece is that globe, rendered live in 3D on the card. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, ringTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 0, N = 81, SIZE = 13, HALF = SIZE / 2, CELL = SIZE / (N - 1), FL = 2200, AMB = 700, ROOF = 34;
const SKIES = [{ n: 'Emerald', a: 0x6dffb0, b: 0x3fd0ff }, { n: 'Violet', a: 0xb48cff, b: 0xff7ad9 }, { n: 'Rose', a: 0xff8fb4, b: 0xffd27a }];
const WISH_GOAL = 18, BLIZ = 48, LAMPS = 10;
const ROOT = 62, CH = [[0, 0], [9, 1], [5, 0], [7, 0], [0, 0], [5, 0], [7, 0], [0, 0]], CHM = [[9, 1], [7, 0], [2, 0], [4, 0], [9, 1], [7, 0], [4, 0], [4, 0]];
const MEL = [12, null, 14, 16, 14, 12, 9, null, null, 11, 12, 14, 16, null, 19, 17, 16, 14, 12, null, 11, 12, null, null];
const LAMPMEL = [7, 9, 11, 12, 14, 12, 11, 9, 12, 19];
const PEN = [0, 2, 4, 7, 9];

let S = null, W = null, CUR = null;

/* ---------- the world (built once) ---------- */
function build() {
  S = makeStage({ fog: 0x060a1e, fogD: .011, exposure: 1.9, bloom: .6, bloomR: .45, bloomT: 1.0, shadows: true, shadowSize: 7.5, hemi: .38, moonI: .8, moon: [-120, 80, -300], skyHor: 0x0c1234, skyMid: 0x050a1e, skyTop: 0x010205 });
  const { scene } = S, glowT = S.glowT, R = rng(1113);
  S.moonL.position.set(-8, 14, -5);
  const warm = new THREE.PointLight(0xffb36b, 0, 16, 1.6); warm.position.set(0, 3, 0); scene.add(warm);
  const rim = new THREE.PointLight(0x7aa8ff, 10, 40, 1.5); rim.position.set(4, 8, -10); scene.add(rim);

  /* the sea: slow swell, the moon path, glitter */
  const seaM = new THREE.ShaderMaterial({ transparent: true, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, fade: { value: 1 }, md: { value: new THREE.Vector3(-120, 0, -300).normalize() } }]),
    vertexShader: '#include <fog_pars_vertex>\nuniform float t;varying vec3 wp;void main(){vec3 p=position;p.z+=sin(p.x*.35+t*.8)*.05+sin(p.y*.42-t*.6)*.05;vec4 mvPosition=modelViewMatrix*vec4(p,1.);wp=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: '#include <fog_pars_fragment>\nuniform float t,fade;uniform vec3 md;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
      'void main(){vec3 c=vec3(.01,.025,.075);vec2 q=wp.xz;float rip=n(q*1.3+vec2(t*.3,t*.2))*.6+n(q*3.1-vec2(t*.4,0.))*.4;vec2 m=normalize(md.xz);vec2 d=normalize(q-cameraPosition.xz);float side=d.x*m.y-d.y*m.x,along=dot(d,m);float path=smoothstep(.22,0.,abs(side))*smoothstep(-.2,.8,along);' +
      'c+=vec3(.55,.62,.85)*path*smoothstep(.45,.9,rip)*.35;vec2 cq=q*26.;vec2 cf=fract(cq)-.5;float sp=step(.996,h(floor(cq)+floor(t*2.5)))*smoothstep(.12,0.,length(cf))*smoothstep(.4,1.,rip);c+=vec3(1.)*sp*1.4*(.3+path*2.)*smoothstep(45.,6.,length(q));' +
      'float shore=smoothstep(6.4,5.,length(q));c+=vec3(.25,.35,.6)*shore*(.15+.15*sin(length(q)*9.-t*1.6));gl_FragColor=vec4(c*.42,fade);\n#include <fog_fragment>\n}' });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(300, 300, 100, 100), seaM); sea.rotation.x = -Math.PI / 2; scene.add(sea);

  /* the isle */
  const isle = new THREE.Group(); scene.add(isle);
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, N - 1, N - 1); geo.rotateX(-Math.PI / 2);
  const P = geo.attributes.position, base = new Float32Array(N * N), land = new Uint8Array(N * N), col = new Float32Array(N * N * 3), gcol = new Float32Array(N * N * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const gA = new THREE.Color('#22332b'), gB = new THREE.Color('#33304a'), rock = new THREE.Color('#1a1c2c'), sand = new THREE.Color('#3e3858'), c = new THREE.Color();
  for (let i = 0; i < N * N; i++) {
    const x = P.getX(i), z = P.getZ(i), ang = Math.atan2(z, x), rr = Math.hypot(x, z) / (4.9 + .8 * fbm(Math.cos(ang) * 1.3 + 3, Math.sin(ang) * 1.3 + 7)), m = sm(1, .72, rr);
    const hills = fbm(x * .28 + 11, z * .28 - 4) * 1.6 + Math.max(0, 1 - Math.hypot(x + 1.6, z + 1.2) / 2.2) * 1.3, y = m * (.35 + hills * m) - (1 - m) * 1.6;
    base[i] = y; land[i] = y > .08 ? 1 : 0; P.setY(i, y);
    c.copy(gA).lerp(gB, fbm(x * .7, z * .7)); if (y < .25) c.lerp(sand, sm(.25, .05, y)); if (y < 0) c.copy(rock);
    gcol[i * 3] = col[i * 3] = c.r; gcol[i * 3 + 1] = col[i * 3 + 1] = c.g; gcol[i * 3 + 2] = col[i * 3 + 2] = c.b;
  }
  geo.computeVertexNormals();
  const tU = { uT: S.U.time, uHint: { value: 0 } };
  const terrM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0, envMapIntensity: .35 });
  terrM.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, tU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec2 vL;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vL=transformed.xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_fragment>', 'if(length(vL)>5.3)discard;\n#include <clipping_planes_fragment>')
      .replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec2 vL;uniform float uT,uHint;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat white=smoothstep(.5,.78,min(vColor.r,min(vColor.g,vColor.b)));vec3 nW=normalize(cross(dFdx(vW),dFdy(vW)));float up=smoothstep(.55,.85,abs(nW.y));vec3 cq=vW*30.;vec3 cell=floor(cq);vec3 cp=vec3(hh(cell),hh(cell+3.1),hh(cell+7.7));float dd=length(fract(cq)-cp);float gl=hh(cell+floor(dot(normalize(cameraPosition-vW),vec3(7.,3.,5.))*1.5));totalEmissiveRadiance+=vec3(.9,.95,1.)*step(.982,gl)*smoothstep(.18,.0,dd)*white*up*1.8;totalEmissiveRadiance+=vec3(.12,.16,.3)*white*.15;' +
        'float bare=(1.-white)*step(.1,vW.y);totalEmissiveRadiance+=vec3(1.,.55,.18)*bare*uHint*(.5+.5*sin(uT*3.2+vW.x*1.7+vW.z*1.3))*.11;');
  };
  const terrain = new THREE.Mesh(geo, terrM); terrain.receiveShadow = true; terrain.castShadow = true; isle.add(terrain);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 3.0, 3.2, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x14162a, roughness: 1, side: THREE.DoubleSide })); skirt.position.y = -2.65; isle.add(skirt);
  const baseAt = (x, z) => { const i = Math.max(0, Math.min(N - 1, Math.round((x + HALF) / CELL))), j = Math.max(0, Math.min(N - 1, Math.round((z + HALF) / CELL))); return base[j * N + i]; };
  const hAt = (x, z) => { const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL, i0 = Math.max(0, Math.min(N - 2, Math.floor(gx))), j0 = Math.max(0, Math.min(N - 2, Math.floor(gz))), fx = gx - i0, fz = gz - j0;
    return lerp(lerp(P.getY(j0 * N + i0), P.getY(j0 * N + i0 + 1), fx), lerp(P.getY((j0 + 1) * N + i0), P.getY((j0 + 1) * N + i0 + 1), fx), fz); };

  /* cottages: snow cap on the roof, windows that wake, chimney smoke */
  const houses = [], wallM = new THREE.MeshStandardMaterial({ color: 0x4a3446, roughness: .9 }), capGeo = new THREE.CylinderGeometry(.001, 1, 1, 4, 1), winTex = radialTex([[0, 'rgba(255,200,120,.95)'], [.3, 'rgba(255,150,70,.3)'], [1, 'rgba(0,0,0,0)']]);
  const snowM = new THREE.MeshStandardMaterial({ color: 0xdfe6f6, roughness: .6, emissive: 0x334466, emissiveIntensity: .06, envMapIntensity: .35 });
  [[-2.2, 1.6], [1.4, 2.4], [2.8, -.6], [-.6, -2.6], [-3.3, -.8], [.4, .2], [2.0, -2.6]].forEach(s => {
    const y = baseAt(s[0], s[1]); if (y < .15) return;
    const g = new THREE.Group(); g.position.set(s[0], y - .05, s[1]); g.rotation.y = R() * TAU;
    const w = .8 + R() * .3, d = .65 + R() * .2, hg = .55 + R() * .25;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, hg, d), wallM); body.position.y = hg / 2; body.castShadow = body.receiveShadow = true; g.add(body);
    const roofM = new THREE.MeshStandardMaterial({ color: [0x6a2232, 0x2a4a3a, 0x3a2e5a][houses.length % 3], roughness: .7 });
    const roof = new THREE.Mesh(capGeo, roofM); roof.rotation.y = Math.PI / 4; roof.scale.set(w * .78, .55, w * .78 * d / w * 1.1); roof.position.y = hg + .27; roof.castShadow = true; g.add(roof);
    const cap = new THREE.Mesh(capGeo, snowM); cap.rotation.y = Math.PI / 4; cap.position.y = hg + .3; cap.userData = { w: w * .82, d: w * .82 * d / w * 1.1 }; cap.scale.set(.001, .001, .001); g.add(cap);
    const chim = new THREE.Mesh(new THREE.BoxGeometry(.13, .34, .13), wallM); chim.position.set(w * .22, hg + .45, 0); g.add(chim);
    const winM = new THREE.MeshBasicMaterial({ color: new THREE.Color(.02, .02, .04), toneMapped: false });
    for (const sd of [-1, 1]) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(.16, .2), winM); wn.position.set(sd * w * .25, hg * .52, d / 2 + .003); g.add(wn); const w2 = wn.clone(); w2.position.z = -d / 2 - .003; w2.rotation.y = Math.PI; g.add(w2); }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.18, .32), winM); door.position.set(0, .16, d / 2 + .004); g.add(door);
    const spill = new THREE.Sprite(new THREE.SpriteMaterial({ map: winTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); spill.scale.set(1.2, 1.2, 1); spill.position.y = .4; g.add(spill);
    isle.add(g); const cw = new THREE.Vector3(w * .22, hg + .62, 0).applyEuler(g.rotation).add(g.position);
    houses.push({ g, roofM, winM, spill, cap, x: s[0], z: s[1], r: Math.max(w, d) * .66, top: y + hg + .55, snow: 0, lit: 0, cold: 0, litAt: -1, flick: 0, chim: cw });
  });

  /* pines, with snow caps that grow */
  const trees = [], pineM = new THREE.MeshStandardMaterial({ color: 0x123428, roughness: .9 }), trunkM = new THREE.MeshStandardMaterial({ color: 0x2a1c18, roughness: 1 });
  for (let tries = 0; trees.length < 34 && tries < 900; tries++) {
    const x = (R() * 2 - 1) * 5, z = (R() * 2 - 1) * 5, y = baseAt(x, z);
    if (y < .2 || houses.some(h => Math.hypot(h.x - x, h.z - z) < 1.1) || trees.some(t => Math.hypot(t.x - x, t.z - z) < .55)) continue;
    const s = .55 + R() * .6, g = new THREE.Group(); g.position.set(x, y - .05, z);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.05 * s, .07 * s, .3 * s, 6), trunkM); tr.position.y = .15 * s; g.add(tr);
    const caps = []; for (let k = 0; k < 3; k++) { const r = (.5 - k * .13) * s, h = (.6 - k * .1) * s, yy = (.3 + k * .32) * s;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), pineM); cone.position.y = yy + h / 2; cone.castShadow = true; g.add(cone);
      const cp = new THREE.Mesh(new THREE.ConeGeometry(r * .88, h * .5, 7), snowM); cp.position.y = yy + h * .78; cp.scale.setScalar(.001); g.add(cp); caps.push(cp); }
    g.rotation.y = R() * TAU; isle.add(g); trees.push({ x, z, caps, snow: 0 });
  }

  /* the lighthouse */
  const lh = new THREE.Group(); { let lx = 3.9, lz = 2.6, ly = baseAt(lx, lz); if (ly < .1) { lx = 3.2; lz = 2.1; ly = baseAt(lx, lz); } lh.position.set(lx, Math.max(.1, ly) - .05, lz);
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 1.6, 16), new THREE.MeshStandardMaterial({ color: 0xe8e0d8, roughness: .6 })); tw.position.y = .8; tw.castShadow = true; lh.add(tw);
    const bd = new THREE.Mesh(new THREE.CylinderGeometry(.215, .26, .25, 16), new THREE.MeshStandardMaterial({ color: 0x8a2030 })); bd.position.y = .9; lh.add(bd);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(.3, .25, .15), toneMapped: false })); lamp.position.y = 1.72; lh.add(lamp);
    const cr = new THREE.Mesh(new THREE.ConeGeometry(.24, .25, 16), new THREE.MeshStandardMaterial({ color: 0x2a2030 })); cr.position.y = 1.95; lh.add(cr);
    const beamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { a: { value: 0 } },
      vertexShader: 'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float a;varying vec2 vu;void main(){gl_FragColor=vec4(vec3(1.,.92,.7)*pow(vu.y,2.2)*.6*a,1.);}' });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.6, 11, 24, 1, true), beamM); beam.geometry.translate(0, -5.5, 0); beam.rotation.z = Math.PI / 2; const piv = new THREE.Group(); piv.position.y = 1.72; piv.add(beam); lh.add(piv);
    lh.userData = { lamp, beamM, piv }; isle.add(lh); }

  /* shore lamps for the lamplighter */
  const lamps = [], ironM = new THREE.MeshStandardMaterial({ color: 0x1c1820, roughness: .5, metalness: .6 }), lampTex = radialTex([[0, 'rgba(255,214,140,1)'], [.25, 'rgba(255,150,70,.35)'], [1, 'rgba(0,0,0,0)']]), rT = ringTex();
  for (let tries = 0; lamps.length < LAMPS && tries < 800; tries++) {
    const a = (lamps.length / LAMPS) * TAU + R() * .5, rr = 3.5 + R() * 1.1, x = Math.cos(a) * rr, z = Math.sin(a) * rr, y = baseAt(x, z);
    if (y < .14 || houses.some(h => Math.hypot(h.x - x, h.z - z) < .9) || Math.hypot(x - lh.position.x, z - lh.position.z) < .8) continue;
    const g = new THREE.Group(); g.position.set(x, y - .04, z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.025, .04, .7, 6), ironM); post.position.y = .35; post.castShadow = true; g.add(post);
    const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(.12, .1, .08), toneMapped: false }), bulb = new THREE.Mesh(new THREE.SphereGeometry(.065, 10, 6), bulbM); bulb.position.y = .74; g.add(bulb);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: lampTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); glow.position.y = .74; glow.scale.setScalar(1.5); g.add(glow);
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: rT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .1; g.add(ring);
    const col2 = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 6, 20, 1, true), new THREE.MeshBasicMaterial({ map: (() => { const cc = document.createElement('canvas'); cc.width = 4; cc.height = 128; const xx = cc.getContext('2d'), gg = xx.createLinearGradient(0, 0, 0, 128); gg.addColorStop(0, 'rgba(255,220,150,0)'); gg.addColorStop(1, 'rgba(255,220,150,.55)'); xx.fillStyle = gg; xx.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(cc); })(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    col2.position.y = 3; g.add(col2);
    isle.add(g); lamps.push({ g, bulbM, glow, ring, col: col2, x, z, y: y + .7, lit: 0, litAt: -1, hold: 0 });
  }

  /* the globe that closes over everything at the end */
  const GR = 6.8, GC = .4, CUT = Math.PI * .7, ringY = GC + GR * Math.cos(CUT), ringR = GR * Math.sin(CUT), env = S.env;
  const globe = new THREE.Group(); globe.visible = false; isle.add(globe); const glassG = new THREE.Group(); globe.add(glassG);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xdfeeff, roughness: .04, envMap: env, envMapIntensity: .35, clearcoat: 1, clearcoatRoughness: .04, transparent: true, opacity: .1, depthWrite: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(GR, 80, 48, 0, TAU, 0, CUT), glassM); dome.position.y = GC; dome.renderOrder = 5; glassG.add(dome);
  const rimM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { a: { value: 0 } },
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform float a;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-max(dot(n,v),0.),3.);float s=pow(max(dot(reflect(-v,n),normalize(vec3(-.55,.75,.6))),0.),220.);float s2=pow(max(dot(reflect(-v,n),normalize(vec3(.7,.3,.65))),0.),400.);gl_FragColor=vec4((vec3(.6,.78,1.)*f*.4+vec3(1.)*(s*1.3+s2*.7))*a,1.);}' });
  const rimS = new THREE.Mesh(new THREE.SphereGeometry(GR * 1.002, 80, 48, 0, TAU, 0, CUT), rimM); rimS.position.y = GC; rimS.renderOrder = 6; glassG.add(rimS);
  const woodM = new THREE.MeshPhysicalMaterial({ color: 0x3a1208, roughness: .3, clearcoat: 1, clearcoatRoughness: .08, envMap: env, envMapIntensity: 1.1 }), goldM = new THREE.MeshPhysicalMaterial({ color: 0xd8ab4c, metalness: 1, roughness: .2, envMap: env, envMapIntensity: 1.4, clearcoat: .4 });
  const prof = [[0, ringY + .06], [ringR - .1, ringY + .06], [ringR + .08, ringY + .14], [ringR + .3, ringY - .05], [ringR + .34, ringY - .5], [ringR + .4, ringY - .95], [ringR + .6, ringY - 1.5], [ringR + .78, ringY - 1.95], [ringR + .84, ringY - 2.3], [ringR + .7, ringY - 2.45], [0, ringY - 2.45]].map(q => new THREE.Vector2(q[0], q[1]));
  globe.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 96), woodM));
  [[ringR + .3, ringY - .04, .07], [ringR + .46, ringY - .95, .05], [ringR + .85, ringY - 2.15, .08]].forEach(b => { const t = new THREE.Mesh(new THREE.TorusGeometry(b[0], b[2], 12, 120), goldM); t.rotation.x = Math.PI / 2; t.position.y = b[1]; globe.add(t); });
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(ringR - .05, ringR - .05, .5, 64), new THREE.MeshStandardMaterial({ color: 0xf2f6ff, roughness: .9, emissive: 0x4a5888, emissiveIntensity: .5 })); fill.position.y = ringY + .2; globe.add(fill);
  const plateC = document.createElement('canvas'); plateC.width = 1024; plateC.height = 256; const plateT = new THREE.CanvasTexture(plateC); plateT.colorSpace = THREE.SRGBColorSpace;
  const setPlate = (title, sub) => { const x = plateC.getContext('2d'), Wd = 1024, H = 256, g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3dc9a'); g.addColorStop(.45, '#c99b45'); g.addColorStop(1, '#7c5a1f'); x.fillStyle = g; x.fillRect(0, 0, Wd, H);
    x.strokeStyle = 'rgba(60,38,8,.7)'; x.lineWidth = 6; x.strokeRect(14, 14, Wd - 28, H - 28); x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 78; do { x.font = 'italic 600 ' + fs + 'px "Cormorant Garamond", Georgia, serif'; fs -= 3; } while (fs > 34 && x.measureText(title).width > Wd - 120);
    x.fillStyle = 'rgba(255,246,214,.55)'; x.fillText(title, Wd / 2, 112); x.fillStyle = '#3a2606'; x.fillText(title, Wd / 2, 109); x.font = '600 30px "Cinzel", Georgia, serif'; x.fillStyle = '#4a320a'; x.fillText(sub, Wd / 2, 190); plateT.needsUpdate = true; };
  setPlate('The Isle of First Snow', 'CHRISTMAS ISLANDS · I');
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .85), new THREE.MeshPhysicalMaterial({ map: plateT, metalness: .85, roughness: .3, envMap: env, envMapIntensity: 1.1 })); plate.position.set(0, ringY - 1.5, ringR + .62); plate.rotation.x = -.5; globe.add(plate);

  /* aurora */
  const aurM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { t: S.U.time, a: { value: 0 }, c1: { value: new THREE.Color(0x6dffb0) }, c2: { value: new THREE.Color(0x3fd0ff) } },
    vertexShader: 'uniform float t;varying vec2 vu;void main(){vu=uv;vec3 p=position;p.z+=sin(p.x*.05+t*.3)*6.+sin(p.x*.13-t*.2)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float t,a;uniform vec3 c1,c2;varying vec2 vu;float h(float x){return fract(sin(x*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){float x=vu.x*40.;float rays=n(x+t*.6)*.6+n(x*2.3-t*.9)*.4;float y=vu.y;float body=smoothstep(0.,.25,y)*smoothstep(1.,.35,y)*smoothstep(0.,.15,vu.x)*smoothstep(1.,.85,vu.x);vec3 c=mix(c1,c2,smoothstep(.2,.9,y+rays*.3));gl_FragColor=vec4(c*body*(.35+rays*.9)*a,1.);}' });
  [[-40, 30, -70, 0], [10, 36, -80, .3], [55, 26, -60, -.4]].forEach(p => { const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 26, 80, 1), aurM); m.position.set(p[0], p[1], p[2]); m.rotation.y = p[3]; scene.add(m); });

  /* flakes you pour, ambient snow, and snow inside the globe */
  const flakeM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { pr: { value: 1 }, tint: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: 'attribute float a,s;uniform float pr;varying float va;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);va=a*smoothstep(5.,11.,-mv.z);gl_Position=projectionMatrix*mv;gl_PointSize=min(s*pr*230./-mv.z,5.*pr);}',
    fragmentShader: 'uniform vec3 tint;varying float va;void main(){vec2 d=gl_PointCoord-.5;float f=smoothstep(.5,.0,length(d));gl_FragColor=vec4(tint*f*va,1.);}' });
  const pts = (n, mat, parent) => { const p = new Float32Array(n * 3), a = new Float32Array(n), s = new Float32Array(n), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 1)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); const m = new THREE.Points(g, mat); m.frustumCulled = false; (parent || scene).add(m); return { p, a, s, g, m }; };
  const fl = pts(FL, flakeM), amb = pts(AMB, flakeM.clone()), gs = pts(520, flakeM.clone(), globe);
  for (let i = 0; i < AMB; i++) { amb.p.set([rnd(-22, 22), rnd(0, 16), rnd(-22, 22)], i * 3); amb.a[i] = rnd(.25, .6); amb.s[i] = rnd(.03, .07); }
  const gsSeed = []; for (let k = 0; k < 520; k++) { gsSeed.push({ r: Math.sqrt(Math.random()) * (GR - .7), a: Math.random() * TAU, y: Math.random() * 6, v: rnd(.15, .45), w: rnd(.2, .7) }); gs.a[k] = .8; gs.s[k] = rnd(.035, .075); }

  /* the cloud you steer, and where its snow will land */
  const cloud = new THREE.Group(), puffs = [], puffT = radialTex([[0, 'rgba(235,240,255,.6)'], [.3, 'rgba(170,190,240,.2)'], [1, 'rgba(0,0,0,0)']]);
  for (let i = 0; i < 11; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0, color: 0x8a9cc8 })); const a = i / 11 * TAU; sp.position.set(Math.cos(a) * rnd(0, 1), rnd(0, .4), Math.sin(a) * rnd(0, 1)); const s = rnd(.8, 1.5); sp.scale.set(s, s * .62, 1); cloud.add(sp); puffs.push(sp); }
  const cglow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xbfd8ff, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); cglow.scale.set(2.6, 1.4, 1); cloud.add(cglow); scene.add(cloud);
  const aim = new THREE.Mesh(new THREE.RingGeometry(.52, .6, 48), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); aim.rotation.x = -Math.PI / 2; scene.add(aim);
  const tether = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineDashedMaterial({ color: 0xdfe8ff, dashSize: .15, gapSize: .12, transparent: true, opacity: 0 })); scene.add(tether);

  /* wishes */
  const wishT = radialTex([[0, 'rgba(255,246,210,1)'], [.18, 'rgba(255,214,140,.9)'], [.4, 'rgba(255,170,80,.25)'], [1, 'rgba(0,0,0,0)']]), wishes = [];
  for (let i = 0; i < 14; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: wishT, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xffffff })); m.visible = false; scene.add(m); wishes.push({ m, on: 0 }); }

  /* wind streaks for the blizzard */
  const wsN = 160, ws = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, .02), new THREE.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), wsN), wsD = [];
  for (let i = 0; i < wsN; i++) wsD.push({ x: rnd(-10, 10), y: rnd(.5, 7), z: rnd(-10, 10), l: rnd(.6, 1.8), v: rnd(.8, 1.4) }); ws.frustumCulled = false; scene.add(ws);

  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.9), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
  const aimFrom = (cx, cy) => { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, S.cam); if (ray.ray.intersectPlane(plane, hit)) { const r = Math.hypot(hit.x, hit.z); if (r > 6.2) hit.multiplyScalar(6.2 / r); return hit.clone(); } return null; };

  Object.assign(S, { warm, rim, seaM, isle, terrain, geo, P, base, land, col, gcol, tU, hAt, baseAt, houses, trees, lh, lamps, globe, glassG, rimM, fill, setPlate, gs, gsSeed, GR, GC, aurM, fl, amb, flakeM, cloud, puffs, cglow, aim, tether, wishes, ws, wsD, aimFrom });
  S.depth = new Float32Array(N * N);
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 50 : a < .9 ? 46 : 36; S.cam.updateProjectionMatrix(); flakeM.uniforms.pr.value = amb.m.material.uniforms.pr.value = gs.m.material.uniforms.pr.value = S.pr; };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: () => CUR && CUR.pup() });
  window.__snowS = S;
}

/* ---------- snow on the land ---------- */
function deposit(x, z, amt, tint) {
  const { P, base, land, col, gcol } = S, D = S.depth, gi = (x + HALF) / CELL, gj = (z + HALF) / CELL, Rr = 2.6;
  for (let j = Math.max(0, Math.floor(gj - Rr)); j <= Math.min(N - 1, Math.ceil(gj + Rr)); j++) for (let i = Math.max(0, Math.floor(gi - Rr)); i <= Math.min(N - 1, Math.ceil(gi + Rr)); i++) {
    const k = j * N + i; if (!land[k]) continue; const d2 = ((i - gi) ** 2 + (j - gj) ** 2) / (Rr * Rr); if (d2 > 1) continue;
    D[k] = Math.min(1, D[k] + amt * Math.exp(-d2 * 3)); paint(k, tint);
  }
  W.dirty = 1;
}
function paint(k, tint = 0) { const { P, base, col, gcol } = S, s = S.depth[k], w = sm(0, .06, s); P.setY(k, base[k] + s * .42); col[k * 3] = lerp(gcol[k * 3], .8 - tint * .2, w); col[k * 3 + 1] = lerp(gcol[k * 3 + 1], .85 - tint * .08, w); col[k * 3 + 2] = lerp(gcol[k * 3 + 2], .96, w); }
function coverage() { let tot = 0, cov = 0; for (let k = 0; k < N * N; k += 2) { if (!S.land[k]) continue; tot++; if (S.depth[k] > .06) cov++; } return cov / Math.max(1, tot); }
function resetWorld() {
  S.depth.fill(0); for (let k = 0; k < N * N; k++) paint(k); S.P.needsUpdate = true; S.geo.attributes.color.needsUpdate = true; S.geo.computeVertexNormals();
  S.houses.forEach(h => { h.snow = 0; h.lit = 0; h.cold = 0; h.litAt = -1; h.cap.scale.set(.001, .001, .001); h.winM.color.setRGB(.02, .02, .04); h.spill.material.opacity = 0; });
  S.trees.forEach(t => { t.snow = 0; t.caps.forEach(c => c.scale.setScalar(.001)); });
  S.lamps.forEach(l => { l.lit = 0; l.litAt = -1; l.hold = 0; l.bulbM.color.setRGB(.12, .1, .08); l.glow.material.opacity = 0; l.ring.material.opacity = 0; l.col.material.opacity = 0; });
  S.fl.a.fill(0); S.fl.g.attributes.a.needsUpdate = true; S.wishes.forEach(w => { w.on = 0; w.m.visible = false; });
  S.globe.visible = false; S.glassG.scale.setScalar(1); S.rimM.uniforms.a.value = 0; S.seaM.uniforms.fade.value = 1; S.aurM.uniforms.a.value = 0; S.skyU.glow.value = 0;
  S.lh.userData.beamM.uniforms.a.value = 0; S.lh.userData.lamp.material.color.setRGB(.3, .25, .15); S.warm.intensity = 0; S.isle.rotation.y = 0; S.isle.position.y = 0; S.fill.visible = true;
}
function setRoof(h) { const s = Math.max(.001, sm(0, 1, h.snow)); h.cap.scale.set(h.cap.userData.w * (.6 + .4 * s), .62 * s, h.cap.userData.d * (.6 + .4 * s)); }
function setTree(t) { t.caps.forEach((c, i) => c.scale.setScalar(Math.max(.001, sm(i * .15, .5 + i * .15, t.snow)))); }

/* ---------- the game ---------- */
function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__snowG = G; S.setCard(false);
  W = { r: rng(E.seed), dirty: 0, normT: 0, pour: 0, aimT: null, aimP: null, speed: 0, last: null, pourAcc: 0, landed: 0, fast: 0, slow: 0, blue: 0, flakes: [], free: [],
    wishT: 1.5, caught: 0, gold: 0, wpts: 0, escaped: 0, wind: new THREE.Vector2(), windT: 0, windDir: 0, gust: 0, blizT: 0, kept: 0, lostAny: 0, coldN: 0, lampOn: -1, lampT: 0, lampWait: 1.2, lampsLit: 0, lampMiss: 0, lampSeq: [],
    act: 0, actT0: 0, outro: -1, firstPour: 0, poured: 0, idle: 0, hintT: 0, camR: 22, camH: 13, tickT: 0, roofs: 0, deep: 0, title: null, recApplied: null, live: null };
  W.sky = SKIES[Math.floor(W.r() * SKIES.length)]; S.aurM.uniforms.c1.value.set(W.sky.a); S.aurM.uniforms.c2.value.set(W.sky.b); S.skyU.glowC.value.set(W.sky.a);
  for (let k = FL - 1; k >= 0; k--) W.free.push(k);
  resetWorld();
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0;
  const scale = () => +window.__i3dScale || 1;
  const wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };

  /* input */
  G.pdown = (x, y) => { if (!G.live()) return; const a = S.aimFrom(x, y); if (!a) return; W.pour = 1; W.aimT = a; if (!W.aimP) W.aimP = a.clone(); W.last = { x, y, t: performance.now() }; if (!W.firstPour) { W.firstPour = E.t; C.clear(/Press and drag|Tap and drag/); } };
  G.pmove = (x, y, d) => { if (!d || !W.pour || !G.live()) return; const a = S.aimFrom(x, y); if (a) W.aimT = a; if (W.last) { const now = performance.now(), dd = Math.hypot(x - W.last.x, y - W.last.y), dt = Math.max(8, now - W.last.t); W.speed = lerp(W.speed, dd / dt * 16 / Math.max(.5, innerWidth / 800), .3); W.last = { x, y, t: now }; } };
  G.pup = () => { W.pour = 0; W.last = null; };
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; W.blizT = 0; W.hintT = 0; C.clear();
    if (n === 1) { W.wishT = 1.2; }
    if (n === 2) { W.windT = 0; W.coldN = 0; S.houses.forEach(h => { if (!h.lit) { h.snow = 1; h.lit = 1; h.litAt = E.t; setRoof(h); } }); }
    if (n === 3) { W.lampOn = -1; W.lampWait = 1.6; S.houses.forEach(h => { h.cold = 0; if (!h.lit) { h.lit = 1; h.litAt = E.t; } h.snow = Math.max(h.snow, .8); setRoof(h); }); }
    if (E.mode !== 'play') return;
    const first = [tch ? 'Press and drag over the isle. Snow falls from your cloud.' : 'Press and drag over the isle. Snow falls from your cloud.', 'Wishes are rising from the chimneys. Sweep your cloud through them.', 'A blizzard! The wind strips the roofs. Watch the ring: that is where your snow lands.', 'The shore lamps are calling. Hold your cloud on each glowing lamp until it lights.'][n];
    C.say(first, 6, 1, 2.2);
    E.hint(['Cover the whole isle in snow. Bury the roofs to wake their windows.', 'Catch the rising wishes with your cloud.', 'Keep every window lit: pour on roofs that turn blue.', 'Light all ten lamps, one at a time.'][n]);
  };

  /* music: a waltz for music box and strings that grows with each act */
  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt;
    if (E.mode === 'reveal') { revealMusic(n, t, spb); return; }
    if (E.mode !== 'play' && E.mode !== 'intro') return;
    const beat = n % 3, bar = Math.floor(n / 3), act = W.act, minor = act === 2, cs = minor ? CHM : CH, [cr, mi] = cs[bar % 8], root = ROOT + cr, third = mi ? 3 : 4, tri = [root, root + third, root + 7];
    try {
      if (beat === 0) { kit.bass(A, root - 24, t, spb * 2.6, act >= 2 ? .9 : .6); if (bar % 2 === 0) kit.organ(A, tri.map(m => m - 12), t, spb * 6, act === 0 ? .45 : act === 1 ? .65 : .8); }
      const arp = [tri[0] + 12, tri[1] + 12, tri[2] + 12, tri[1] + 12];
      if (beat > 0) kit.glock(A, arp[(beat + bar) % 4] + (act === 3 ? 12 : 0), t, act === 0 ? .4 : .5);
      if (minor) { if (beat === 0) kit.tom(A, t, 82, .7); if (beat === 2) kit.glock(A, tri[2] + 24, t + spb / 2, .3); if (bar % 4 === 0 && beat === 0) kit.choir(A, tri, t, spb * 11, .55); }
      if (act === 1 || act === 3) { kit.sleigh(A, t, beat === 0 ? 1.2 : .7); if (bar % 4 === 0 && beat === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 11, act === 3 ? .7 : .4); }
      if (!minor && act >= 1) { const m = MEL[(bar % 8) * 3 + beat]; if (m != null) kit.glock(A, ROOT + m + (act === 3 ? 12 : 0), t, .75); }
      if (act === 0 && bar >= 8) { const m = MEL[(bar % 8) * 3 + beat]; if (m != null && bar % 16 >= 8) kit.glock(A, ROOT + m, t, .45); }
      if (W.outro > 0 && beat === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 3.2, 1);
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1;
  function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [ROOT, ROOT + 4, ROOT + 7, ROOT + 12], t, spb * 8, .8); } const r = n - rv0, mel = [19, 16, 14, 12, 11, 9, 7, 4]; if (r % 2 === 0 && r < 48) kit.glock(A, ROOT + 12 + mel[(r / 2) % 8], t, .55); if (r % 6 === 0 && r < 48) kit.organ(A, [ROOT, ROOT + 4, ROOT + 7], t, spb * 6, .55); }

  const bell = (deg, v = .8, oct = 12) => { if (!A.ac || !A.on) return; deg = deg % 10; const k = ((deg % 5) + 5) % 5, o = Math.floor(deg / 5); kit.bell(A, ROOT + oct + PEN[k] + o * 12, sfx(), v); };
  function lightHouse(h, quiet) {
    h.lit = 1; h.cold = 0; h.litAt = E.t; W.roofs = S.houses.filter(x => x.lit).length;
    if (quiet) return; const [x, y, z] = [h.x, h.top, h.z];
    S.burst(x, y, z, 0xffd9a0, 60, 2.2, { life: 1, size: .14, grav: -1, white: 1 }); bell(W.roofs + 3, .9); bell(W.roofs + 5, .4);
    E.hit(250); popAt(x, y + .4, z, W.roofs === S.houses.length ? 'Every window awake!' : 'Windows awake', '#ffe2a8', W.roofs === S.houses.length);
    if (W.roofs === 1) C.say('A buried roof wakes its windows. Find the rest.', 3.4);
  }

  /* the bot plays for headless tests */
  function bot(dt) {
    if (!window.__snowBot) return; let tgt = null;
    if (W.act === 0) { if (!W.botT || E.t > W.botT) { W.botT = E.t + .5; let best = null, bd = 1e9; const cx = W.aimP ? W.aimP.x : 0, cz = W.aimP ? W.aimP.z : 0; for (const h of S.houses) if (!h.lit) { const d = Math.hypot(h.x - cx, h.z - cz); if (d < bd) { bd = d; best = [h.x, h.z]; } } if (!best) for (let k = 0; k < N * N; k += 7) if (S.land[k] && S.depth[k] < .06) { const x = (k % N) * CELL - HALF, z = Math.floor(k / N) * CELL - HALF, d = Math.hypot(x - cx, z - cz) + Math.random() * 2; if (d < bd) { bd = d; best = [x, z]; } } W.botTg = best; } if (W.botTg) tgt = W.botTg; }
    if (W.act === 1) { let bd = 1e9; for (const w of S.wishes) if (w.on && w.y > 1.4) { const d = w.y; if (d < bd) { bd = d; tgt = [w.x, w.z]; } } }
    if (W.act === 2) { let worst = null; for (const h of S.houses) if (!worst || h.snow < worst.snow) worst = h; if (worst) tgt = [worst.x - W.wind.x * 1.45, worst.z - W.wind.y * 1.45]; }
    if (W.act === 3) { const L = S.lamps[W.lampOn]; if (L) tgt = [L.x, L.z]; }
    if (tgt) { W.pour = 1; W.aimT = new THREE.Vector3(tgt[0], .9, tgt[1]); if (!W.aimP) W.aimP = W.aimT.clone(); W.speed = 2; if (!W.firstPour) W.firstPour = E.t; } else W.pour = 0;
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; bot(dt);
    if (W.aimT) { if (!W.aimP) W.aimP = W.aimT.clone(); W.aimP.lerp(W.aimT, Math.min(1, dt * 10)); }
    const showCloud = W.pour && W.aimP;
    /* wind */
    if (act === 2 && W.outro < 0) { W.windT -= dt; if (W.windT <= 0) { W.windT = rnd(8, 11); W.windDir = W.windDir + (W.r() < .5 ? 1 : -1) * rnd(1.4, 2.6); const names = ['east', 'south', 'west', 'north']; const a = ((W.windDir % TAU) + TAU) % TAU, from = names[Math.round(((a + Math.PI) % TAU) / (Math.PI / 2)) % 4]; C.clear(/wind swings/); C.say('The wind swings round, from the ' + from + '. Pour upwind of the roofs.', 3.2); if (A.ac && A.on) kit.riser(A, sfx(), 1.6, .5); }
      W.gust = (.55 + .45 * Math.sin(t * .9)) * (.7 + .3 * Math.sin(t * .27)); }
    else W.gust = lerp(W.gust, 0, dt);
    const ws = act === 2 ? 1.25 * (.5 + W.gust) : .12; W.wind.set(Math.cos(W.windDir) * ws, Math.sin(W.windDir) * ws);
    /* pour */
    if (showCloud) {
      const rate = (110 + W.speed * 40) * (act === 2 ? 1.7 : 1); W.pourAcc += rate * dt; W.poured += dt; W.idle = 0;
      const spread = .32 + Math.min(1.1, W.speed * .1); if (W.speed > 6) W.fast += dt; else W.slow += dt; W.blue = lerp(W.blue, cl((W.speed - 3) / 10), dt * 2);
      while (W.pourAcc > 1) { W.pourAcc--; const k = W.free.pop(); if (k == null) break; const a = Math.random() * TAU, rr = Math.sqrt(Math.random()) * spread;
        W.flakes[k] = { x: W.aimP.x + Math.cos(a) * rr, y: 5.6 + Math.random() * .4, z: W.aimP.z + Math.sin(a) * rr, vy: -(2.9 + Math.random() * 1.2), ph: Math.random() * TAU }; S.fl.s[k] = rnd(.05, .1); }
      W.tickT -= dt; if (W.tickT <= 0 && A.ac && A.on) { W.tickT = .09; A.noise(.12, .012 + Math.min(.02, W.speed * .002), 2600 + Math.random() * 1600, .8); }
    } else W.idle += dt;
    W.speed = lerp(W.speed, 0, dt * 3);
    /* flakes fall, drift, land */
    const fp = S.fl.p, fa = S.fl.a; let landed = 0;
    for (let k = 0; k < FL; k++) { const f = W.flakes[k]; if (!f) continue;
      f.vy = Math.max(-4.5, f.vy - dt * .8); f.x += (W.wind.x + Math.sin(t * 2 + f.ph) * .22) * dt; f.z += (W.wind.y + Math.cos(t * 1.7 + f.ph) * .22) * dt; f.y += f.vy * dt;
      let ground = -.05, roof = null; if (Math.abs(f.x) < HALF - .1 && Math.abs(f.z) < HALF - .1) { ground = Math.max(0, S.hAt(f.x, f.z)); for (const h of S.houses) if (Math.hypot(h.x - f.x, h.z - f.z) < h.r) { ground = Math.max(ground, h.top - .3); roof = h; break; } }
      if (f.y <= ground) {
        if (roof) { roof.snow = Math.min(1.25, roof.snow + 1 / ROOF); setRoof(roof); if (!roof.lit && roof.snow >= 1) lightHouse(roof); else if (roof.cold && roof.snow >= .75) { roof.cold = 0; roof.litAt = E.t; bell(5, .6); E.hit(120); popAt(roof.x, roof.top + .4, roof.z, 'Relit', '#ffe2a8'); S.burst(roof.x, roof.top, roof.z, 0xffd9a0, 30, 1.6, { life: .8, size: .12 }); } }
        else if (ground > .02) { deposit(f.x, f.z, .02, W.blue); landed++; for (const tr of S.trees) if (Math.abs(tr.x - f.x) < .6 && Math.abs(tr.z - f.z) < .6 && tr.snow < 1) { tr.snow = Math.min(1, tr.snow + .04); setTree(tr); } }
        W.flakes[k] = null; W.free.push(k); fa[k] = 0; continue; }
      fp[k * 3] = f.x; fp[k * 3 + 1] = f.y; fp[k * 3 + 2] = f.z; fa[k] = .6; }
    S.fl.g.attributes.position.needsUpdate = S.fl.g.attributes.a.needsUpdate = S.fl.g.attributes.s.needsUpdate = true;
    if (landed) { W.landed += landed; E.score += landed; }
    /* the blizzard strips snow and roofs */
    if (act === 2 && W.outro < 0) {
      const D = S.depth, rate = .05 * W.gust * dt, sx = Math.sign(W.wind.x), sz = Math.sign(W.wind.y), ax = Math.abs(W.wind.x) > Math.abs(W.wind.y);
      for (let k = 0; k < N * N; k++) { if (!S.land[k] || D[k] < .02) continue; const mv = D[k] * rate; D[k] -= mv; const i = k % N, j = (k / N) | 0, ni = ax ? i + sx : i, nj = ax ? j : j + sz; if (ni >= 0 && ni < N && nj >= 0 && nj < N) { const k2 = nj * N + ni; if (S.land[k2]) D[k2] = Math.min(1, D[k2] + mv * .7); } }
      if ((W.blizT * 10 | 0) % 3 === 0) { for (let k = 0; k < N * N; k++) paint(k); W.dirty = 1; }
      W.coldN = 0; for (const h of S.houses) { h.snow = Math.max(0, h.snow - dt * .085 * W.gust * (1 + W.blizT / BLIZ)); setRoof(h); if (!h.cold && h.snow < .38) { h.cold = 1; W.lostAny = 1; E.miss(); popAt(h.x, h.top + .5, h.z, 'A hearth is going cold', '#9fc8ff'); if (A.ac && A.on) kit.thunk(A, sfx()); C.say('Blue roofs are going cold. Bury them again.', 3); } if (h.cold) W.coldN++; }
      W.blizT += dt; const litN = S.houses.length - W.coldN; W.kept += litN * dt; E.score += Math.round(litN * dt * 6);
      E.set(cl(W.blizT / BLIZ)); if (W.blizT >= BLIZ) { const all = W.coldN === 0; E.pop(all ? 'Every hearth held!' : litN + ' of ' + S.houses.length + ' hearths held', 0, wy0(.42), '#ffe2a8', true); if (all) E.score += 1500; }
    }
    /* normals catch up a few times a second */
    W.normT += dt; if (W.dirty && W.normT > .14) { W.normT = 0; W.dirty = 0; S.P.needsUpdate = true; S.geo.attributes.color.needsUpdate = true; S.geo.computeVertexNormals(); if (act === 0) E.set(cl(coverage() / .62)); }
    /* act I coaching */
    if (act === 0) { W.hintT += dt; const cov = coverage(); if (W.firstPour && W.hintT > 9 && cov < .4 && C.n === 0) { W.hintT = 0; C.say('Bare ground glows gold. Pour there.', 3); }
      if (W.firstPour && W.idle > 4 && C.n === 0) C.say('Press and keep your finger down to keep pouring.', 3); }
    /* act II: wishes */
    if (act === 1 && W.outro < 0) {
      W.wishT -= dt; const lit = S.houses.filter(h => h.lit);
      if (W.wishT <= 0 && lit.length) { const w = S.wishes.find(x => !x.on); if (w) { const h = lit[Math.floor(W.r() * lit.length)], gold = (W.caught + W.escaped) % 6 === 5; Object.assign(w, { on: 1, x: h.chim.x, z: h.chim.z, y: h.chim.y, ph: Math.random() * TAU, gold, v: gold ? .8 : .55, born: t }); w.m.visible = true; w.m.material.color.set(gold ? 0xbfe8ff : 0xffffff).multiplyScalar(gold ? 2.2 : 1.6); } W.wishT = Math.max(.8, 1.35 - W.wpts * .02); }
      for (const w of S.wishes) { if (!w.on) continue; w.y += w.v * dt; const x = w.x + Math.sin(t * 1.2 + w.ph) * .35, z = w.z + Math.cos(t * .9 + w.ph) * .35; w.m.position.set(x, w.y, z); w.m.scale.setScalar((w.gold ? .9 : .7) + .15 * Math.sin(t * 7 + w.ph));
        if (Math.random() < dt * 14) S.burst(x, w.y - .1, z, w.gold ? 0xbfe8ff : 0xffd9a0, 1, .3, { life: .7, size: .08, grav: -.4 });
        if (showCloud && w.y > 1.2 && Math.hypot(W.aimP.x - x, W.aimP.z - z) < 1.25) { w.on = 0; w.m.visible = false; W.caught++; const p = w.gold ? 3 : 1; W.wpts += p; if (w.gold) W.gold++;
          S.burst(x, w.y, z, w.gold ? 0xbfe8ff : 0xffd9a0, w.gold ? 90 : 50, w.gold ? 3 : 2, { life: 1, size: .14, white: 1, grav: -.5 }); E.hit(w.gold ? 400 : 150); popAt(x, w.y, z, w.gold ? 'Silver wish ×3' : 'Wish caught', w.gold ? '#bfe8ff' : '#ffe2a8', w.gold);
          bell(W.caught + 2, .8); if (w.gold) { bell(W.caught + 4, .6); bell(W.caught + 6, .5); }
          if (W.caught === 3) C.say('Silver wishes are worth three. Do not let them get away.', 3.2); E.set(cl(W.wpts / WISH_GOAL)); }
        else if (w.y > 8.5) { w.on = 0; w.m.visible = false; W.escaped++; if (W.escaped === 2 || W.escaped % 5 === 0) C.say('Get under the wishes early, while they are low.', 2.6); } }
    }
    /* act IV: lamps */
    if (act === 3 && W.outro < 0) {
      if (W.lampWait > 0) W.lampWait -= dt;
      else if (W.lampOn < 0) { const dark = S.lamps.map((l, i) => i).filter(i => !S.lamps[i].lit); if (dark.length) { const prev = W.lampSeq.length ? S.lamps[W.lampSeq[W.lampSeq.length - 1]] : null; dark.sort((a, b) => prev ? Math.hypot(S.lamps[a].x - prev.x, S.lamps[a].z - prev.z) - Math.hypot(S.lamps[b].x - prev.x, S.lamps[b].z - prev.z) : 0);
          W.lampOn = dark[Math.min(dark.length - 1, Math.floor(W.r() * 2))]; W.lampT = W.lampT0 = Math.max(5, 9 - W.lampsLit * .4); S.lamps[W.lampOn].hold = 0; if (A.ac && A.on) kit.glock(A, ROOT + 12 + LAMPMEL[W.lampsLit % 10], sfx(), .7); } }
      const L = S.lamps[W.lampOn];
      if (L) { W.lampT -= dt; const near = showCloud && Math.hypot(W.aimP.x - L.x, W.aimP.z - L.z) < 1.05; L.hold = near ? L.hold + dt : Math.max(0, L.hold - dt * .5); const k = cl(L.hold / 1.25);
        L.ring.material.opacity = .55 + .35 * Math.sin(t * 6) * (1 - k) + k * .4; L.ring.scale.setScalar(.6 + .4 * (W.lampT / W.lampT0)); L.col.material.opacity = .5 + .3 * Math.sin(t * 5); L.bulbM.color.setRGB(.12 + k * 1.8, .1 + k * 1.3, .08 + k * .6); L.glow.material.opacity = k * .6;
        if (near && Math.floor((L.hold - dt) * 8) !== Math.floor(L.hold * 8) && A.ac && A.on) A.noise(.05, .012, 3000 + k * 3000, .6);
        if (L.hold >= 1.25) { L.lit = 1; L.litAt = t; L.ring.material.opacity = 0; L.col.material.opacity = 0; W.lampsLit++; W.lampSeq.push(W.lampOn); W.lampOn = -1; W.lampWait = .7; const quick = W.lampT / W.lampT0;
          if (A.ac && A.on) { kit.bell(A, ROOT + 12 + LAMPMEL[(W.lampsLit - 1) % 10], sfx(), 1); kit.bell(A, ROOT + 19 + LAMPMEL[(W.lampsLit - 1) % 10], sfx() + .05, .4); }
          E.hit(200 + Math.round(quick * 200)); S.burst(L.x, L.y, L.z, 0xffd9a0, 70, 2.4, { life: 1.1, size: .14, white: 1, grav: -1 }); popAt(L.x, L.y + .3, L.z, W.lampsLit === LAMPS ? 'Every lamp is burning' : W.lampsLit + ' of ' + LAMPS, '#ffe2a8', W.lampsLit === LAMPS);
          if (W.lampsLit === 1) C.say('That is it. The next lamp is calling.', 2.6);
          if (W.lampsLit >= LAMPS) { W.outro = E.t; C.clear(); E.set(.985); if (A.ac && A.on) { kit.riser(A, sfx(), 2, .8); kit.great(A, sfx() + 2, ROOT - 24, .8); } } }
        else if (W.lampT <= 0) { L.ring.material.opacity = 0; L.col.material.opacity = 0; L.bulbM.color.setRGB(.12, .1, .08); L.glow.material.opacity = 0; W.lampOn = -1; W.lampMiss++; W.lampWait = .6; E.miss(); C.say('The wind took that one. It will call again.', 2.4); } }
      if (W.outro < 0) E.set(cl(W.lampsLit / LAMPS) * .985);
    }
    if (W.outro > 0) { const u = E.t - W.outro; if (u > 1.2 && Math.random() < dt * 3) S.firework(rnd(-9, 9), rnd(9, 14), rnd(-14, -6), [W.sky.a, W.sky.b, 0xffd9a0, 0xffffff][Math.random() * 4 | 0]); if (u > 6.4) E.set(1); }
  };

  /* 2D overlay: the finger demo, markers on what matters, the coach */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k];
    if (W.act === 0 && !W.firstPour && t - W.actT0 > 2.4) { const u = ((t - W.actT0 - 2.4) * .35) % 1, a = u * TAU, [px, py] = S.project(Math.cos(a) * 3, 1, Math.sin(a) * 2); drawFinger(g, E, px, py, 1, t, tch ? 'DRAG' : 'DRAG'); }
    if (W.act === 1) { for (const w of S.wishes) if (w.on && w.y > 1) { const [px, py] = S.project(w.m.position.x, w.m.position.y, w.m.position.z), [x, y] = toW(px, py); g.strokeStyle = hexA(w.gold ? '#bfe8ff' : '#ffe2a8', .5 + .3 * Math.sin(t * 6)); g.lineWidth = 3; g.beginPath(); g.arc(x, y, 34 + 6 * Math.sin(t * 5), 0, TAU); g.stroke(); } }
    if (W.act === 2) { for (const h of S.houses) { if (h.snow > .62 && !h.cold) continue; const [px, py] = S.project(h.x, h.top + .7, h.z), [x, y] = toW(px, py), col = h.cold ? '#7fb8ff' : '#ffd27a'; g.fillStyle = hexA(col, .9); g.beginPath(); g.moveTo(x, y + 18); g.lineTo(x - 12, y); g.lineTo(x + 12, y); g.fill(); g.strokeStyle = hexA(col, .6 + .4 * Math.sin(t * 8)); g.lineWidth = 3; g.beginPath(); g.arc(x, y - 22, 16, -Math.PI / 2, -Math.PI / 2 + TAU * cl(h.snow / 1)); g.stroke(); }
      const a = Math.atan2(W.wind.y, W.wind.x), [cx, cy] = toW(S.W / 2, S.H * .8); g.save(); g.translate(cx, cy); const [p0x, p0y] = S.project(0, 2, 0), [p1x, p1y] = S.project(Math.cos(a), 2, Math.sin(a)); g.rotate(Math.atan2(p1y - p0y, p1x - p0x)); g.globalAlpha = .55 + .3 * W.gust; g.strokeStyle = '#dfeaff'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-80, 0); g.lineTo(80, 0); g.moveTo(50, -28); g.lineTo(84, 0); g.lineTo(50, 28); g.stroke(); g.restore();
      g.font = '600 18px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(223,234,255,.8)'; g.fillText('WIND  ·  ' + Math.max(0, Math.ceil(BLIZ - W.blizT)) + 's', cx, cy + 52); }
    if (W.act === 3 && W.lampOn >= 0) { const L = S.lamps[W.lampOn], [px, py] = S.project(L.x, L.y + .6, L.z), [x, y] = toW(px, py); g.strokeStyle = 'rgba(255,226,168,.9)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 30, 22, -Math.PI / 2, -Math.PI / 2 + TAU * cl(L.hold / 1.25)); g.stroke(); g.strokeStyle = 'rgba(255,226,168,.25)'; g.beginPath(); g.arc(x, y - 30, 22, 0, TAU); g.stroke();
      if (!W.pour && W.lampsLit < 2) drawFinger(g, E, px, py + 30, 1, t, 'HOLD'); }
    C.draw(g, .2);
  };

  /* what the piece remembers */
  G.rec = () => {
    const q = 41, gch = []; for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) { const k = Math.round(j * (N - 1) / (q - 1)) * N + Math.round(i * (N - 1) / (q - 1)); gch.push(Math.round(cl(S.depth[k]) * 35).toString(36)); }
    const prof = []; for (let i = 0; i < 60; i++) { let m = 0; const ii = Math.round(i / 59 * (N - 1)); for (let j = 0; j < N; j++) m = Math.max(m, S.depth[j * N + ii]); prof.push(Math.round(10 + m * 50)); }
    const lit6 = S.houses.slice(0, 6).map(h => h.lit && !h.cold ? 1 : .5);
    return { v: 3, d: prof, lit: lit6, w: W.caught, g: gch.join(''), h: S.houses.map(h => h.lit && !h.cold ? 1 : 0), lamps: W.lampsLit, sky: SKIES.indexOf(W.sky), gold: W.gold, kept: W.lostAny ? 0 : 1, blue: W.fast > W.slow * 1.2 ? 1 : 0, flakes: W.landed, miss: W.lampMiss };
  };

  /* apply a stored piece to the world, for viewing it again */
  function applyRec(rec) {
    if (!rec || !rec.g) return; const q = 41;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const gx = i / (N - 1) * (q - 1), gz = j / (N - 1) * (q - 1), i0 = Math.min(q - 2, Math.floor(gx)), j0 = Math.min(q - 2, Math.floor(gz)), fx = gx - i0, fz = gz - j0, v = (a, b) => parseInt(rec.g[b * q + a] || '0', 36) / 35;
      const k = j * N + i; S.depth[k] = S.land[k] ? lerp(lerp(v(i0, j0), v(i0 + 1, j0), fx), lerp(v(i0, j0 + 1), v(i0 + 1, j0 + 1), fx), fz) : 0; paint(k, rec.blue ? .6 : 0); }
    S.P.needsUpdate = true; S.geo.attributes.color.needsUpdate = true; S.geo.computeVertexNormals();
    S.houses.forEach((h, i) => { h.snow = (rec.h || [])[i] ? 1 : .5; h.lit = (rec.h || [])[i] ? 1 : 0; h.cold = 0; h.litAt = -9; setRoof(h); });
    S.trees.forEach(t => { t.snow = cl(S.depth[Math.round((t.z + HALF) / CELL) * N + Math.round((t.x + HALF) / CELL)] * 6); setTree(t); });
    S.lamps.forEach((l, i) => { l.lit = i < (rec.lamps || 0) ? 1 : 0; l.litAt = -9; });
    const sk = SKIES[rec.sky] || SKIES[0]; S.aurM.uniforms.c1.value.set(sk.a); S.aurM.uniforms.c2.value.set(sk.b); S.skyU.glowC.value.set(sk.a);
  }
  /* the living card: the globe on a turntable, rendered in 3D and drawn into the piece */
  G.card = (c, w, h, rec, t, meta) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (rec !== W.live && rec !== W.recApplied) { applyRec(rec); W.recApplied = rec; }
    if (W.plate !== meta.name) { W.plate = meta.name; S.setPlate(meta.name, 'CHRISTMAS ISLANDS · I'); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    worldTick(dt, 1); S.isle.rotation.y = -.4 + t * .32; S.isle.position.y = 1.5; S.globe.visible = true; S.glassG.scale.setScalar(1); S.rimM.uniforms.a.value = 1; S.seaM.uniforms.fade.value = 0; S.aurM.uniforms.a.value = 1; S.skyU.glow.value = .6;
    S.cloud.visible = S.aim.visible = false; const cam = S.cam; cam.fov = 40; cam.aspect = 600 / 800; cam.position.set(0, 4.2, 27); cam.lookAt(0, .5, 0); cam.updateProjectionMatrix(); S.U.time.value += 0;
    const L = S.lh.userData; L.beamM.uniforms.a.value = .32; L.piv.rotation.y += dt * 1.1; L.lamp.material.color.setRGB(4, 3.4, 2.2);
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600);
    S.cloud.visible = S.aim.visible = true; return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  /* shared per-frame world animation (play and card) */
  function worldTick(dt, card) {
    const t = S.U.time.value;
    let litN = 0; S.houses.forEach(h => { const on = h.lit && !h.cold; if (on) litN++; const k = on ? Math.min(1, (t - (h.lt || 0)) / 1.2 + (h.litAt < 0 ? 1 : 0)) : 0; if (on && h.lt == null) h.lt = t; if (!on) h.lt = null;
      const fl = .85 + .15 * Math.sin(t * 9 + h.x * 3) * Math.sin(t * 5.3 + h.z), cold = h.cold ? .25 + .2 * Math.sin(t * 10) : 1, kk = (on ? 1 : h.cold ? .35 : 0) * fl * cold; h.winM.color.setRGB(.02 + 1.6 * kk, .02 + .95 * kk, .04 + .35 * kk); h.spill.material.opacity = .09 * kk; h.spill.material.color.set(h.cold ? 0x6f98ff : 0xff9a50); });
    S.warm.intensity = lerp(S.warm.intensity, litN * .22, dt * 2);
    S.lamps.forEach(l => { if (!l.lit) return; const k = l.litAt < 0 ? 1 : Math.min(1, (t - (l.lt || (l.lt = t))) / .6), fl = .9 + .1 * Math.sin(t * 11 + l.x * 5); l.bulbM.color.setRGB(3 * k * fl, 2.1 * k * fl, 1 * k * fl); l.glow.material.opacity = .85 * k * fl; });
    S.seaM.uniforms.t.value = t;
    /* ambient snow */
    const ap = S.amb.p, fall = W.act === 2 && !card ? 2.4 : .6; for (let i = 0; i < AMB; i++) { ap[i * 3 + 1] -= fall * dt * (.6 + (i % 7) * .1); ap[i * 3] += W.wind.x * dt * 1.6; ap[i * 3 + 2] += W.wind.y * dt * 1.6; if (ap[i * 3 + 1] < 0) { ap[i * 3 + 1] = 16; ap[i * 3] = rnd(-22, 22); ap[i * 3 + 2] = rnd(-22, 22); } if (ap[i * 3] > 22) ap[i * 3] -= 44; if (ap[i * 3] < -22) ap[i * 3] += 44; if (ap[i * 3 + 2] > 22) ap[i * 3 + 2] -= 44; if (ap[i * 3 + 2] < -22) ap[i * 3 + 2] += 44; }
    S.amb.g.attributes.position.needsUpdate = true;
    /* snow in the globe */
    if (S.globe.visible) { const P2 = S.gs.p; S.gsSeed.forEach((q, k) => { q.y -= q.v * dt * .5; if (q.y < 0) q.y += 6.2; const a = q.a + t * q.w * .35, lim = Math.sqrt(Math.max(.01, (S.GR - .45) ** 2 - (q.y - S.GC) ** 2)), rr = Math.min(q.r, lim); P2[k * 3] = Math.cos(a) * rr; P2[k * 3 + 1] = q.y; P2[k * 3 + 2] = Math.sin(a) * rr; }); S.gs.g.attributes.position.needsUpdate = true; }
  }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) S.setCard(false); S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play';
    worldTick(dt * (play ? scale() : 1), 0);
    S.tU.uHint.value = lerp(S.tU.uHint.value, play && W.act === 0 && W.firstPour ? 1 : 0, dt * 2);
    /* cloud + landing ring */
    const show = play && W.pour && W.aimP; S.cloud.visible = S.aim.visible = true;
    S.puffs.forEach((p, i) => { p.material.opacity = lerp(p.material.opacity, show ? .3 : 0, dt * 6); p.position.y = Math.sin(t * 1.3 + i) * .08; }); S.cglow.material.opacity = lerp(S.cglow.material.opacity, show ? .1 : 0, dt * 6);
    if (W.aimP) { S.cloud.position.set(W.aimP.x, 6, W.aimP.z); const lx = W.aimP.x + W.wind.x * 1.45, lz = W.aimP.z + W.wind.y * 1.45, ly = Math.max(.1, S.hAt(lx, lz)) + .06; S.aim.position.set(lx, ly, lz);
      const tp = S.tether.geometry.attributes.position; tp.setXYZ(0, W.aimP.x, 5, W.aimP.z); tp.setXYZ(1, lx, ly, lz); tp.needsUpdate = true; S.tether.computeLineDistances(); }
    S.aim.material.opacity = lerp(S.aim.material.opacity, show ? .7 : 0, dt * 8); S.aim.scale.setScalar(1 + Math.sin(t * 6) * .05); S.tether.material.opacity = lerp(S.tether.material.opacity, show && W.act === 2 ? .45 : 0, dt * 6);
    /* wind streaks */
    const wa = play && W.act === 2 ? .35 * (.4 + W.gust) : 0; S.ws.material.opacity = lerp(S.ws.material.opacity, wa, dt * 3);
    if (S.ws.material.opacity > .01) { const mm = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.atan2(W.wind.y, W.wind.x), 0)), sc = new THREE.Vector3(), p = new THREE.Vector3(), sp = Math.hypot(W.wind.x, W.wind.y) * 6;
      S.wsD.forEach((d, i) => { d.x += W.wind.x / Math.max(.01, Math.hypot(W.wind.x, W.wind.y)) * sp * d.v * dt; d.z += W.wind.y / Math.max(.01, Math.hypot(W.wind.x, W.wind.y)) * sp * d.v * dt; if (Math.abs(d.x) > 11) d.x = -Math.sign(d.x) * 10.9; if (Math.abs(d.z) > 11) d.z = -Math.sign(d.z) * 10.9; S.ws.setMatrixAt(i, mm.compose(p.set(d.x, d.y, d.z), q, sc.set(d.l * (1 + W.gust), 1, 1))); }); S.ws.instanceMatrix.needsUpdate = true; }
    /* sky and finale */
    const fin = W.outro > 0 ? E.t - W.outro : -1, aurW = fin > 0 ? 1 : play && W.act >= 2 ? .3 : 0;
    S.aurM.uniforms.a.value = lerp(S.aurM.uniforms.a.value, aurW, dt * .6); S.skyU.glow.value = S.aurM.uniforms.a.value * .6;
    const L = S.lh.userData; if (fin > 0) { L.beamM.uniforms.a.value = lerp(L.beamM.uniforms.a.value, .34, dt); L.piv.rotation.y += dt * 1.1; L.lamp.material.color.setRGB(4, 3.4, 2.2); }
    if (fin > 1.6) { if (!S.globe.visible) { S.globe.visible = true; S.setPlate(W.title || 'The Isle of First Snow', 'CHRISTMAS ISLANDS · I'); S.burst(0, 6, 0, 0xffffff, 220, 3.4, { life: 1.6, size: .16, grav: -.6 }); if (A.ac && A.on) kit.crash(A, sfx(), .8); }
      const gk = sm(1.6, 5, fin), back = (k => { const c2 = 1.4; return 1 + (c2 + 1) * Math.pow(k - 1, 3) + c2 * Math.pow(k - 1, 2); })(cl((fin - 1.8) / 2.2));
      S.glassG.scale.setScalar(Math.max(.001, back)); S.rimM.uniforms.a.value = gk; S.seaM.uniforms.fade.value = 1 - gk; S.isle.position.y = gk * 1.5; S.isle.rotation.y += dt * .25 * gk;
      if (fin > 4.6 && !W.shook) { W.shook = 1; W.shk = .5; S.gsSeed.forEach(q => { q.y = rnd(0, 6.2); q.w = rnd(.8, 2); q.v = rnd(.1, .3); }); if (A.ac && A.on) { kit.sleigh(A, sfx(), 2); kit.glock(A, ROOT + 31, sfx() + .1, .8); } } if (W.shook) S.gsSeed.forEach(q => { q.w = lerp(q.w, .45, dt * .3); }); }
    /* camera: a slow drift while you play, a pull back for the globe */
    const cam = S.cam, a = S.W / S.H, port = a < .8, r0 = port ? 18.5 : 17, h0 = port ? 12 : 10;
    const intro = E.mode === 'intro' || E.mode === 'card' ? 1 : 0, wantR = fin > 0 ? (port ? 34 : 27) : intro ? r0 + 8 : r0, wantH = fin > 0 ? 7 : intro ? h0 + 4 : h0;
    W.camR = lerp(W.camR, wantR, dt * .9); W.camH = lerp(W.camH, wantH, dt * .9); const sway = Math.sin(t * .11) * .16 + (fin > 0 ? fin * .05 : 0), shake = (play && W.act === 2 ? W.gust * .04 : 0) + (W.shk || 0); W.shk = (W.shk || 0) * Math.pow(.05, dt);
    cam.position.set(Math.sin(sway) * W.camR + rnd(-shake, shake), W.camH + rnd(-shake, shake), Math.cos(sway) * W.camR); cam.lookAt(0, fin > 0 ? 1.4 : port ? 1.5 : .6, port ? .4 : 0);
    S.bloom.strength = .55 + (fin > 0 ? .2 : 0);
    S.comp.render(dt);
  };

  G.title = rec => nameOf(rec, E.seed);
  W.live = null; const recOrig = G.rec; G.rec = () => { const r = recOrig(); W.live = r; W.title = nameOf(r, E.seed); return r; };
  return G;
}

/* names come from what you made: the sky, the snow, the lamps, the wishes */
const PLACES = ['Lantern Hollow', 'Bellwether Point', 'Hearthside', 'Frostmere', 'Candlewick Rise', 'Hollyhock Bay', 'Starling Cove', 'Juniper Reach', 'Wren’s Landing', 'Evensong Hill', 'Mistletoe Quay', 'Kindlewood'];
const SKYW = [['Emerald', 'Verdigris', 'Northern'], ['Amethyst', 'Violet', 'Plum'], ['Rose', 'Coral', 'Blush']];
const HUSH = ['Hush', 'Vigil', 'Stillness', 'Lullaby', 'Nocturne', 'Vespers', 'Reverie', 'Benediction'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x9e3779b9) >>> 0), pick = a => a[Math.floor(r() * a.length)];
  const sky = pick(SKYW[rec.sky] || SKYW[0]), hush = pick(HUSH), place = pick(PLACES), snow = rec.blue ? pick(['Blue', 'Sapphire', 'Hoarfrost', 'Glacier']) : pick(['White', 'Quiet', 'Soft', 'Linen']);
  const T = [() => 'The ' + sky + ' ' + hush, () => hush + ' at ' + place, () => 'When ' + place + ' Went ' + snow, () => snow + ' Drift, ' + place, () => 'The ' + sky + ' Sky over ' + place];
  if (rec.w >= 6) T.push(() => (NUMW[rec.w] || rec.w) + ' Wishes over ' + place, () => (NUMW[rec.w] || rec.w) + ' Wishes over ' + place);
  if (rec.kept) T.push(() => 'Every Hearth Burning, ' + place, () => 'The Hearths of ' + place + ' Held');
  if (rec.lamps >= 10 && !rec.miss) T.push(() => 'The Lamplighter of ' + place, () => 'Ten Lamps for ' + place);
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[1] = { ok: webgl(), make, nameOf };

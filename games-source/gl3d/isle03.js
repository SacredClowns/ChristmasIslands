/* ================= III · LANTERN REACH · night flight up an ice fjord =================
   You are a paper sky lantern carrying one wish. It follows your finger; let go and it drifts.
   I   Drift              fly through rings of warm air to learn the heat
   II  The Beacons        nine braziers wait on the cliffs; brush past to light them, and the fire leaps the fjord
   III The Squall         ice falls and the wind shoves you; catch embers to keep your flame
   IV  Above the Clouds   relight twelve lost lanterns, lead them up through the clouds,
                          and break out into a sky where the whole harbor is rising with you
   The piece is your flight as a ribbon of light over the fjord, with your beacons burning and your flock above. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, vnoise, hexA, touch, radialTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 2, SEG = 90, NSEG = 4, SPD = 7, RING_GOAL = 10, BEACONS = 9, SQUALL = 50, FLOCK = 12, CLOUD = 24, TOP = 46;
const ROOT = 57, CH = [[0, 1], [8, 0], [3, 0], [10, 0]], CHS = [[0, 1], [5, 1], [7, 0], [0, 1]], CHU = [[8, 0], [10, 0], [3, 0], [0, 1]], PEN = [0, 3, 5, 7, 10];
let S = null, W = null, CUR = null;

/* the fjord: a channel that winds and narrows with z */
const midX = z => Math.sin(z * .011) * 6 + Math.sin(z * .027 + 1.3) * 2.5;
const halfW = z => 8.5 + Math.sin(z * .019 + .7) * 1.8;
function cliffY(side, z, h) { return h; }

function build() {
  S = makeStage({ isle: 3, fog: 0x04071a, fogD: .016, exposure: 1.6, bloom: .7, bloomR: .5, bloomT: .95, hemi: .5, hemiSky: 0x5a6ab8, moonI: .9, moon: [-150, 120, -340], moonGlow: .3, skyHor: 0x070a24, skyMid: 0x03061a, skyTop: 0x010205, stars: 2600 });
  const { scene } = S, glowT = S.glowT;
  const rock = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .92, envMapIntensity: .45, vertexColors: true, side: THREE.DoubleSide });

  /* cliff segments, rebuilt as you fly */
  const NX = 60, NY = 34, segs = [];
  for (let s = 0; s < NSEG * 2; s++) { const g = new THREE.PlaneGeometry(1, 1, NX - 1, NY - 1), c = new Float32Array(NX * NY * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(g, rock); m.frustumCulled = false; scene.add(m); segs.push({ m, g, side: s % 2 ? 1 : -1, z0: 1e9 }); }
  const snowC = new THREE.Color(0x8a98c0), rockC = new THREE.Color(0x1e2340), iceC = new THREE.Color(0x3c5aa8), tmp = new THREE.Color();
  function shape(sg, z0) {
    sg.z0 = z0; const P = sg.g.attributes.position, C = sg.g.attributes.color, side = sg.side;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const k = j * NX + i, z = z0 - i / (NX - 1) * SEG, v = j / (NY - 1), y = -3 + v * 34, hw = halfW(z), n = fbm(z * .05 + side * 9, y * .07) * 5 + fbm(z * .16, y * .2 + side) * 1.6 + fbm(z * .5 + side * 3, y * .6) * .55;
      const lean = (1 - v) * 0 + Math.pow(v, 1.6) * 6, x = midX(z) + side * (hw + n + lean - (v < .08 ? 1.5 : 0));
      P.setXYZ(k, x, y, z);
      const ledge = Math.abs(Math.sin(y * .45 + z * .02)), sn = sm(.35, .9, fbm(z * .09 + 3, y * .15) + ledge * .25) * sm(.05, .3, v);
      tmp.copy(rockC).lerp(iceC, sm(.0, .15, v) * (1 - sm(.15, .3, v)) * .5).lerp(snowC, sn); C.setXYZ(k, tmp.r, tmp.g, tmp.b);
    }
    P.needsUpdate = true; C.needsUpdate = true; sg.g.computeVertexNormals(); sg.g.computeBoundingSphere();
  }

  /* water with the lantern's reflection */
  const seaM = new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, L: { value: new THREE.Vector3() }, lc: { value: new THREE.Color(1, .6, .25) } }]),
    vertexShader: '#include <fog_pars_vertex>\nvarying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: '#include <fog_pars_fragment>\nuniform float t;uniform vec3 L,lc;varying vec3 wp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
      'void main(){vec2 q=wp.xz;float rip=n(q*1.2+vec2(t*.2,t*.5))*.6+n(q*3.-vec2(0.,t*.8))*.4;vec3 c=vec3(.006,.012,.035);vec2 d=q-L.xz;float r=exp(-abs(d.x)*.5)*exp(-abs(d.y)*.05)*smoothstep(-40.,0.,-abs(d.y));c+=lc*r*pow(rip,2.)*.9*smoothstep(30.,2.,L.y);float sp=step(.995,h(floor(q*20.)+floor(t*3.)))*rip;c+=vec3(.6,.7,1.)*sp*.4;gl_FragColor=vec4(c,1.);\n#include <fog_fragment>\n}' });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(700, 900, 1, 1), seaM); sea.rotation.x = -Math.PI / 2; sea.position.y = -2; scene.add(sea);

  /* the lantern: paper lathe, a flame, its own warm light */
  const lan = new THREE.Group();
  const paperM = new THREE.MeshStandardMaterial({ color: 0xffc890, emissive: 0xff9a40, emissiveIntensity: .8, roughness: .8, side: THREE.DoubleSide, transparent: true, opacity: .96 });
  const prof = [[.0, -.55], [.32, -.55], [.42, -.2], [.46, .2], [.44, .5], [.36, .62], [.0, .64]].map(p => new THREE.Vector2(p[0], p[1]));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), paperM); lan.add(body);
  for (let i = 0; i < 6; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(.43, .008, 4, 28), new THREE.MeshBasicMaterial({ color: 0x8a4a20 })); rib.rotation.x = Math.PI / 2; rib.position.y = -.4 + i * .17; rib.scale.setScalar([.78, .95, 1.03, 1.05, 1.0, .88][i]); lan.add(rib); }
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,255,230,1)'], [.2, 'rgba(255,200,90,.9)'], [.5, 'rgba(255,110,30,.3)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); flame.position.y = -.42; flame.scale.set(.5, .7, 1); lan.add(flame);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .45 })); halo.scale.setScalar(4.5); lan.add(halo);
  const lanL = new THREE.PointLight(0xffa860, 40, 26, 1.5); lanL.position.y = -.2; lan.add(lanL); scene.add(lan);

  /* the trail: a ribbon of light behind you */
  const TRN = 160, trP = new Float32Array(TRN * 2 * 3), trA = new Float32Array(TRN * 2), trG = new THREE.BufferGeometry(); const idx = []; for (let i = 0; i < TRN - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  trG.setAttribute('position', new THREE.BufferAttribute(trP, 3)); trG.setAttribute('a', new THREE.BufferAttribute(trA, 1)); trG.setIndex(idx);
  const trM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(1.4, .8, .35) } }, vertexShader: 'attribute float a;varying float va;void main(){va=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;varying float va;void main(){gl_FragColor=vec4(c*va,1.);}' });
  const trail = new THREE.Mesh(trG, trM); trail.frustumCulled = false; scene.add(trail);

  /* warm-air rings */
  const ringM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, .5), transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const rings = []; for (let i = 0; i < 8; i++) { const g = new THREE.Group(), t = new THREE.Mesh(new THREE.TorusGeometry(1.5, .06, 8, 48), ringM.clone()); g.add(t); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .25 })); h.scale.setScalar(4.5); g.add(h); g.visible = false; scene.add(g); rings.push({ g, t, h, on: 0 }); }

  /* beacons on the cliff ledges */
  const stoneM = new THREE.MeshStandardMaterial({ color: 0x3a3850, roughness: .9, envMapIntensity: .3 }), ironM = new THREE.MeshStandardMaterial({ color: 0x1a1612, roughness: .5, metalness: .7 });
  const fireT = radialTex([[0, 'rgba(255,250,220,1)'], [.2, 'rgba(255,190,80,.95)'], [.5, 'rgba(255,90,20,.35)'], [1, 'rgba(0,0,0,0)']]);
  const beacons = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group();
    const ledge = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, .6, 10), stoneM); ledge.position.y = -.3; g.add(ledge);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, 1.4, 8), ironM); post.position.y = .7; g.add(post);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.55, .25, .45, 12), ironM); bowl.position.y = 1.55; g.add(bowl);
    const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireT, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); fire.position.y = 2.3; fire.scale.set(2, 2.8, 1); g.add(fire);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff9040, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); glow.position.y = 2; glow.scale.setScalar(9); g.add(glow);
    const call = new THREE.Mesh(new THREE.TorusGeometry(1.7, .025, 6, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, .8, .4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); call.position.y = 1.6; g.add(call);
    g.visible = false; scene.add(g); beacons.push({ g, fire, glow, call, on: 0, lit: 0 }); }
  /* light that leaps the fjord between lit beacons */
  const arcs = []; for (let i = 0; i < 10; i++) { const geo = new THREE.BufferGeometry().setFromPoints(new Array(24).fill(0).map(() => new THREE.Vector3())); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: new THREE.Color(1.8, 1.0, .4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, toneMapped: false })); l.frustumCulled = false; scene.add(l); arcs.push({ l, t: -1 }); }

  /* the squall: falling ice and drifting embers */
  const ICE = 40, ice = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.45, 0), new THREE.MeshStandardMaterial({ color: 0xbfe0ff, emissive: 0x3a6aa8, emissiveIntensity: .6, roughness: .15, metalness: .1, envMapIntensity: 1.2 }), ICE); ice.frustumCulled = false; scene.add(ice);
  const embT = radialTex([[0, 'rgba(255,240,200,1)'], [.25, 'rgba(255,150,50,.8)'], [1, 'rgba(0,0,0,0)']]), embers = []; for (let i = 0; i < 10; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: embT, blending: THREE.AdditiveBlending, depthWrite: false })); m.visible = false; m.scale.setScalar(1.3); scene.add(m); embers.push({ m, on: 0 }); }

  /* clouds, lost lanterns, and the sky full of lanterns */
  const cloudT = radialTex([[0, 'rgba(170,180,215,.4)'], [.4, 'rgba(120,135,180,.16)'], [1, 'rgba(0,0,0,0)']], 256), clouds = [];
  for (let i = 0; i < 70; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, depthWrite: false, opacity: 0, color: 0x5c6690, fog: false })); const s = rnd(14, 30); m.scale.set(s, s * .45, 1); m.userData = { x: rnd(-40, 40), y: CLOUD + rnd(-2.5, 2.5), dz: rnd(-70, 30) }; scene.add(m); clouds.push(m); }
  const lostM = new THREE.MeshStandardMaterial({ color: 0x6a5a48, emissive: 0xff9a40, emissiveIntensity: 0, roughness: .8 }), lost = [];
  for (let i = 0; i < 16; i++) { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), lostM.clone()); b.scale.setScalar(.55); g.add(b); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); h.scale.setScalar(2.2); g.add(h);
    const call = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(0,0,0,0)'], [.62, 'rgba(0,0,0,0)'], [.7, 'rgba(255,230,180,.9)'], [.78, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); call.scale.setScalar(2.6); g.add(call);
    g.visible = false; scene.add(g); lost.push({ g, b, h, call, on: 0, lit: 0 }); }
  const SKYN = 1400, skyL = new THREE.InstancedMesh(new THREE.CylinderGeometry(.22, .17, .45, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false }), SKYN), skyD = [];
  for (let i = 0; i < SKYN; i++) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 110 + 6; skyD.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: rnd(-30, 30), v: rnd(.6, 1.6), ph: rnd(0, TAU) }); skyL.setColorAt(i, new THREE.Color().setHSL(rnd(.04, .1), 1, rnd(.45, .6)).multiplyScalar(rnd(1.4, 2.4))); }
  skyL.frustumCulled = false; skyL.visible = false; scene.add(skyL);
  /* aurora high above */
  const aurM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { t: S.U.time, a: { value: .25 } },
    vertexShader: 'uniform float t;varying vec2 vu;void main(){vu=uv;vec3 p=position;p.z+=sin(p.x*.04+t*.3)*8.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float t,a;varying vec2 vu;float h(float x){return fract(sin(x*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){float x=vu.x*40.;float rays=n(x+t*.5)*.6+n(x*2.3-t*.8)*.4;float body=smoothstep(0.,.3,vu.y)*smoothstep(1.,.4,vu.y)*smoothstep(0.,.15,vu.x)*smoothstep(1.,.85,vu.x);vec3 c=mix(vec3(.2,1.,.6),vec3(.5,.4,1.),vu.y);gl_FragColor=vec4(c*body*(.3+rays)*a,1.);}' });
  const aur = new THREE.Mesh(new THREE.PlaneGeometry(260, 60, 80, 1), aurM); aur.position.set(0, 80, -200); scene.add(aur);
  /* drifting snow around the camera */
  const SN = 900, snP = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) snP.set([rnd(-14, 14), rnd(-6, 14), rnd(-30, 6)], i * 3);
  const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3)); const snow = new THREE.Points(snG, new THREE.PointsMaterial({ size: .07, color: 0xdfe8ff, transparent: true, opacity: .7, depthWrite: false, map: glowT })); snow.frustumCulled = false; scene.add(snow);


  /* ---- the waking fjord ---- */
  /* glowing ice seams and frost glints in the cliffs, pulsing slowly upward like breath */
  const veinU = { value: .8 };
  rock.onBeforeCompile = sh => { sh.uniforms.vt = S.U.time; sh.uniforms.vp = veinU;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float vt,vp;varying vec3 vWp;float vh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),f.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),f.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),f.x),f.y),f.z);}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{vec3 q=vWp*vec3(.2,.15,.08);float n=vn(q)*.62+vn(q*2.4+7.)*.38;float fw=fwidth(n);float v=(1.-smoothstep(0.,fw*1.4+.002,abs(n-.5)))*smoothstep(.06,.01,fw);float low=smoothstep(26.,0.,vWp.y);float fl=.45+.55*pow(.5+.5*sin(vWp.y*.35-vt*1.3+vWp.z*.06),3.);vec3 vc=mix(vec3(.12,.5,1.),vec3(.3,1.,.78),.5+.5*sin(vWp.z*.017+vt*.15));vec3 gq=floor(vWp*5.);float g=step(.988,vh(gq))*pow(.5+.5*sin(vt*2.5+vh(gq+3.)*60.),6.);totalEmissiveRadiance+=vc*v*low*fl*vp*1.1+vec3(.75,.88,1.)*g*1.6;}');
  };
  /* candle lanterns floating on the water, set adrift by the harbor */
  const WLN = 180, wlP = new Float32Array(WLN * 3), wlC = new Float32Array(WLN * 3), wlD = [];
  for (let i = 0; i < WLN; i++) { wlD.push({ x: 0, z: 1e9, ph: rnd(0, TAU), v: rnd(.15, .5) }); const c = new THREE.Color().setHSL(rnd(.05, .11), 1, rnd(.5, .62)).multiplyScalar(rnd(1, 1.6)); if (Math.random() < .12) c.setRGB(1.6, .7, .9); wlC.set([c.r, c.g, c.b], i * 3); }
  const wlG = new THREE.BufferGeometry(); wlG.setAttribute('position', new THREE.BufferAttribute(wlP, 3)); wlG.setAttribute('color', new THREE.BufferAttribute(wlC, 3));
  const wlHalo = new THREE.Points(wlG, new THREE.PointsMaterial({ size: 1.3, map: glowT, vertexColors: true, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending }));
  const wlCore = new THREE.Points(wlG, new THREE.PointsMaterial({ size: .32, map: glowT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  wlHalo.frustumCulled = wlCore.frustumCulled = false; scene.add(wlHalo, wlCore);
  /* far ahead, the whole harbor is letting its lanterns go */
  const RLN = 220, rlP = new Float32Array(RLN * 3), rlC = new Float32Array(RLN * 3), rlD = [];
  for (let i = 0; i < RLN; i++) { rlD.push({ z: 1e9, x: 0, y: 0, v: rnd(.7, 1.6), ph: rnd(0, TAU) }); const c = new THREE.Color().setHSL(rnd(.05, .1), 1, .55).multiplyScalar(rnd(1.2, 2)); rlC.set([c.r, c.g, c.b], i * 3); }
  const rlG = new THREE.BufferGeometry(); rlG.setAttribute('position', new THREE.BufferAttribute(rlP, 3)); rlG.setAttribute('color', new THREE.BufferAttribute(rlC, 3));
  const rlPts = new THREE.Points(rlG, new THREE.PointsMaterial({ size: 1.6, map: glowT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
  rlPts.frustumCulled = false; scene.add(rlPts);
  /* low mist on the water */
  const mist = []; for (let i = 0; i < 26; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, depthWrite: false, opacity: .16, color: 0x6a78b0 })); const sc = rnd(12, 22); m.scale.set(sc, sc * .25, 1); m.userData = { x: rnd(-1, 1), dz: rnd(-120, 10), y: rnd(-1.4, .4), v: rnd(.3, .9) }; scene.add(m); mist.push(m); }
  /* the sky whale: a whale made of starlight that lives in the fjord */
  const whM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, uniforms: { t: S.U.time, a: { value: 0 } },
    vertexShader: 'varying vec3 vn,vv,vp;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vn=normalize(normalMatrix*normal);vv=normalize(-mv.xyz);vp=position;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform float t,a;varying vec3 vn,vv,vp;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}void main(){float r=1.-abs(dot(normalize(vn),vv));float rim=pow(r,2.4);vec3 c=mix(vec3(.08,.3,.85),vec3(.75,.95,1.),rim)*(rim*1.5+.05);vec3 g=floor(vp*9.);float s=step(.95,h(g))*pow(.5+.5*sin(t*3.+h(g+1.)*40.),3.);c+=vec3(.9,.95,1.)*s*1.4;float band=pow(.5+.5*sin(vp.y*4.-t*2.5),8.);c+=vec3(.25,.75,1.)*band*(.15+rim*.6);gl_FragColor=vec4(c*a,1.);}' });
  const whale = new THREE.Group(), whBody = new THREE.Group(); whale.add(whBody);
  const wprof = [[0, -3.1], [.55, -2.85], [.95, -2.2], [1.15, -1.2], [1.12, 0], [.92, 1.1], [.6, 2.1], [.3, 2.9], [.14, 3.5], [0, 3.7]].map(p => new THREE.Vector2(p[0], p[1]));
  const wb = new THREE.Mesh(new THREE.LatheGeometry(wprof, 28), whM); wb.scale.set(1, 1, .82); whBody.add(wb);
  const finG = new THREE.SphereGeometry(1, 18, 8);
  for (const sx of [-1, 1]) { const fl = new THREE.Mesh(finG, whM); fl.scale.set(1.3, .1, .55); fl.position.set(sx * .95, 3.75, 0); fl.rotation.y = sx * .35; whBody.add(fl); const pf = new THREE.Mesh(finG, whM); pf.scale.set(1.25, .07, .42); pf.position.set(sx * 1.25, -1.1, -.35); pf.rotation.set(0, sx * -.5, sx * -.45); whBody.add(pf); }
  whBody.rotation.x = Math.PI / 2; whale.scale.setScalar(2.3); whale.visible = false; scene.add(whale);
  const whGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0x5aa8ff, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false })); whGlow.scale.setScalar(26); scene.add(whGlow);
  /* stardust the whale leaves in the air */
  const moteT = radialTex([[0, 'rgba(255,255,255,1)'], [.2, 'rgba(170,220,255,.85)'], [.5, 'rgba(80,150,255,.25)'], [1, 'rgba(0,0,0,0)']]), motes = [];
  for (let i = 0; i < 10; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: moteT, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(1.1); m.visible = false; scene.add(m); motes.push({ m, on: 0 }); }
  /* birds of light */
  const bcv = document.createElement('canvas'); bcv.width = 128; bcv.height = 64; { const g = bcv.getContext('2d'); g.strokeStyle = '#fff'; g.lineCap = 'round'; g.shadowColor = '#bfe0ff'; g.shadowBlur = 10; g.lineWidth = 5; g.beginPath(); g.moveTo(10, 26); g.quadraticCurveTo(38, 8, 64, 38); g.quadraticCurveTo(90, 8, 118, 26); g.stroke(); }
  const birdT = new THREE.CanvasTexture(bcv), birds = [];
  for (let i = 0; i < 16; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: birdT, color: new THREE.Color(1.3, 1.5, 2), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true })); m.visible = false; scene.add(m); birds.push({ m, on: 0 }); }
  /* shooting stars */
  const shG = new THREE.BufferGeometry(); shG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); shG.setAttribute('color', new THREE.BufferAttribute(new Float32Array([3, 3, 3.4, 0, 0, 0]), 3));
  const shoot = new THREE.Line(shG, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); shoot.frustumCulled = false; shoot.visible = false; scene.add(shoot);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), pl = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  const aimAt = (cx, cy, z) => { ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, S.cam); pl.constant = -z; return ray.ray.intersectPlane(pl, hit) ? hit.clone() : null; };

  Object.assign(S, { segs, shape, seaM, sea, lan, paperM, flame, halo, lanL, trail, trP, trA, trG, TRN, rings, beacons, arcs, ice, embers, clouds, lost, skyL, skyD, aurM, aur, snow, snP, SN, aimAt, veinU, wlD, wlP, wlG, wlHalo, wlCore, rlD, rlP, rlG, rlPts, mist, whale, whM, whGlow, motes, birds, shoot, shG });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 66 : a < .9 ? 60 : 50; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: () => CUR && CUR.pup() });
  addEventListener('keydown', e => CUR && CUR.key(e.key, 1)); addEventListener('keyup', e => CUR && CUR.key(e.key, 0));
  window.__lanS = S;
}

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__lanG = G; S.setCard(false);
  W = { r: rng(E.seed), act: 0, actT0: 0, z: 0, x: midX(0), y: 4, vx: 0, vy: 0, tx: null, ty: null, down: 0, keys: {}, heat: .5, flame: 1, trail: [], path: [], pathT: 0,
    ringT: 2, ringsHit: 0, ringsMissed: 0, ringZ: -30, bcnZ: -50, bcnSide: 1, lit: [], litN: 0, bOffered: 0, sqT: 0, iceT: 0, embT: 0, iceHits: 0, embersGot: 0, gust: 0, gustT: 0,
    flock: [], lostN: 0, top: 0, broke: 0, outro: -1, firstMove: 0, idle: 0, camY: 6, fwd: SPD, shk: 0, recApplied: null, live: null, plate: null };
  for (const sg of S.segs) sg.z0 = 1e9; for (const r of S.rings) { r.on = 0; r.g.visible = false; } for (const b of S.beacons) { b.on = 0; b.g.visible = false; b.lit = 0; } for (const a of S.arcs) { a.t = -1; a.l.material.opacity = 0; }
  for (const e of S.embers) { e.on = 0; e.m.visible = false; } for (const l of S.lost) { l.on = 0; l.g.visible = false; l.lit = 0; } S.skyL.visible = false; S.ice.count = 0; S.clouds.forEach(c => c.material.opacity = 0); S.aurM.uniforms.a.value = .25;
  W.ice = []; for (let i = 0; i < 40; i++) W.ice.push({ on: 0 });
  W.wh = { t: -1, next: 1e9, n: 0 }; W.birdT = 1e9; W.shT = 2.5; W.sh = null; W.dustN = 0;
  for (const d of S.wlD) d.z = 1e9; for (const d of S.rlD) d.z = 1e9; for (const m of S.mist) m.userData.z = 1e9; for (const m of S.motes) { m.on = 0; m.m.visible = false; } for (const b of S.birds) { b.on = 0; b.m.visible = false; } S.whale.visible = false; S.whGlow.material.opacity = 0; S.shoot.visible = false;
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, wy0 = f => (S.H * f - E.H / 2) / E.k;
  const popAt = (x, y, z, s, c, big) => { const [px, py] = S.project(x, y, z); E.pop(s, (px - E.W / 2) / E.k, (py - E.H / 2) / E.k - 40, c, big); };
  const note = (deg, v = .7, oct = 12) => { if (!A.ac || !A.on) return; deg = ((deg % 10) + 10) % 10; kit.glock(A, ROOT + oct + PEN[deg % 5] + Math.floor(deg / 5) * 12, sfx(), v); };

  const splash = (x, z) => { S.burst(x, -1.6, z, 0xbfe8ff, 150, 7, { life: 1.6, size: .24, white: 1, grav: -7, up: 1, lift: 4 }); S.burst(x, -1.4, z, 0x5aa8ff, 60, 3, { life: 2.2, size: .5, grav: -1, up: 1 }); if (A.ac && A.on) { A.noise(1.4, .1, 900, .5); kit.tom(A, sfx(), 55, .5); } };
  const dust = z => { let k = 0; const x0 = midX(z); for (const m of S.motes) { if (m.on || k >= 6) continue; Object.assign(m, { on: 1, x: x0 + Math.sin(k * 1.3 + z) * 3, y: 3 + k * .9, z: z + 6 - k * 6 }); m.m.visible = true; k++; } if (W.dustN === 0 && W.wh.n === 1) C.say('It left stardust in the air. Fly through it!', 3); };
  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger/); } };
  G.pmove = (x, y, d) => { if (!d || !G.live()) return; W.px = x; W.py = y; };
  G.pup = () => { W.down = 0; };
  G.key = (k, on) => { W.keys[k] = on; if (on && !W.firstMove && G.live() && /Arrow|^[wasd]$/.test(k)) W.firstMove = E.t; };
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear();
    if (n === 0) { W.wh.next = E.t + 5.5; W.birdT = E.t + 15; }
    if (n === 1) { W.bcnZ = W.z - 40; }
    if (n === 2) { W.sqT = 0; W.flame = 1; W.iceT = 1.5; W.embT = 2; }
    if (n === 3) { W.lostSpawn = 0; W.lostZ = W.z - 30; }
    if (E.mode !== 'play') return;
    C.say(['Your lantern follows your finger. Fly it through the rings of warm air.', 'Beacons wait on the cliffs. Brush past each one to light it.', 'A squall! Dodge the falling ice. Catch embers to feed your flame.', 'Lost lanterns drift in the clouds. Touch each to relight it, then lead them up.'][n], 6, 1, 2.2);
    E.hint(['Fly through the glowing rings.', 'Light nine beacons on the cliffs.', 'Keep your flame alive through the squall.', 'Relight twelve lost lanterns and rise above the clouds.'][n]);
  };

  /* music: a slow 6/8 in A minor that opens into C major above the clouds */
  G.music = (n, dt, spb) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; if (E.mode === 'reveal') { revealMusic(n, t, spb); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const beat = n % 3, bar = Math.floor(n / 6), act = W.act, prog = act === 2 ? CHS : act === 3 && W.broke ? CHU : CH, [cr, mi] = prog[bar % 4], root = ROOT + cr, tri = [root, root + (mi ? 3 : 4), root + 7], b6 = n % 6;
    try {
      if (b6 === 0) { kit.bass(A, root - 24, t, spb * 5.5, act >= 2 ? 1 : .7); kit.organ(A, tri.map(m => m - 12), t, spb * 6, act === 0 ? .5 : .7); }
      const arp = [tri[0], tri[1], tri[2], tri[0] + 12, tri[2], tri[1]]; kit.glock(A, arp[b6] + 12 + (act === 3 && W.broke ? 12 : 0), t, act === 0 ? .35 : .45);
      if (act >= 1 && b6 === 3) kit.sleigh(A, t, .6);
      if (act === 2) { if (b6 === 0 || b6 === 3) kit.tom(A, t, b6 ? 96 : 72, .75); if (b6 === 5) kit.snare(A, t, .18); if (bar % 2 === 0 && b6 === 0) kit.choir(A, tri, t, spb * 11, .5); }
      if (act === 3) { if (b6 === 0 && bar % 2 === 0) kit.choir(A, tri.map(m => m + 12), t, spb * 11, W.broke ? 1 : .5); if (W.broke && b6 === 0) kit.kick(A, t, .5); if (W.broke && b6 === 3) kit.snare(A, t, .25); }
      if (W.outro > 0 && b6 === 0) kit.crash(A, t, .5);
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spb) { if (rv0 < 0) { rv0 = n; kit.choir(A, [60, 64, 67, 72], t, spb * 9, .8); } const r = n - rv0, mel = [24, 19, 16, 19, 12, 16, 14, 7]; if (r % 2 === 0 && r < 48) kit.glock(A, 60 + mel[(r / 2) % 8], t, .55); if (r % 6 === 0 && r < 48) kit.organ(A, [48, 55, 64], t, spb * 6, .55); }

  function bot() {
    if (!window.__lanBot) return; let tg = null;
    if (W.act === 0) { for (const r of S.rings) if (r.on && r.z < W.z + 1 && (!tg || r.z > tg[2])) tg = [r.x, r.y, r.z]; }
    if (W.act === 1) { for (const b of S.beacons) if (b.on && !b.lit && b.z < W.z + 1 && (!tg || b.z > tg[2])) tg = [b.x - Math.sign(b.x - midX(b.z)) * 1.8, b.y + 2, b.z]; }
    if (W.act === 2) { let best = null; for (const e of S.embers) if (e.on && e.z < W.z + 1 && (!best || e.z > best[2])) best = [e.x, e.y, e.z]; tg = best || [midX(W.z - 10), 5, 0]; for (const c of W.ice) if (c.on && c.z < W.z + 2 && c.z > W.z - 12 && Math.abs(c.x - tg[0]) < 1.6) tg[0] += 2.5; }
    if (W.act === 3) { let best = null; for (const l of S.lost) if (l.on && !l.lit && (!best || Math.abs(l.y - W.y) < Math.abs(best[1] - W.y))) best = [l.x, l.y, l.z]; tg = best || [midX(W.z), W.y + 6, 0]; }
    if (tg) { W.botT = tg; W.down = 1; if (!W.firstMove) W.firstMove = E.t; } else W.down = 0;
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = dt0 * scale(), t = E.t, act = W.act; bot();
    /* forward flight */
    W.fwd = lerp(W.fwd, act === 3 ? 3.2 : SPD + (act === 2 ? 1 : 0), dt * .8); W.z -= W.fwd * dt;
    const mx = midX(W.z), hw = halfW(W.z) - 1.6;
    /* steering: the lantern seeks your finger */
    let tx = null, ty = null;
    if (W.botT) { tx = W.botT[0]; ty = W.botT[1]; }
    else if (W.down && W.px != null) { const a = S.aimAt(W.px, W.py, W.z); if (a) { tx = a.x; ty = a.y; } }
    const kx = (W.keys.ArrowRight || W.keys.d ? 1 : 0) - (W.keys.ArrowLeft || W.keys.a ? 1 : 0), ky = (W.keys.ArrowUp || W.keys.w ? 1 : 0) - (W.keys.ArrowDown || W.keys.s ? 1 : 0);
    if (kx || ky) { tx = W.x + kx * 4; ty = W.y + ky * 4; }
    const yMax = act === 3 ? (W.lostN >= FLOCK || W.broke ? TOP + 6 : CLOUD - 2.5) : 15, yMin = act === 3 ? Math.max(1, W.top - 8) : .8;
    if (tx != null) { W.idle = 0; tx = cl(tx, mx - hw, mx + hw); ty = cl(ty, yMin, yMax); W.vx = lerp(W.vx, (tx - W.x) * 2.6, dt * 5); W.vy = lerp(W.vy, (ty - W.y) * 2.2, dt * 5); W.heat = lerp(W.heat, ty > W.y ? 1 : .35, dt * 3); }
    else { W.idle += dt; W.vx = lerp(W.vx, (mx - W.x) * .3, dt * 2); W.vy = lerp(W.vy, -.6, dt * 1.5); W.heat = lerp(W.heat, .3, dt * 2); }
    if (act === 2) { W.gustT -= dt; if (W.gustT <= 0) { W.gustT = rnd(3, 5); W.gustDir = W.r() < .5 ? -1 : 1; if (A.ac && A.on) A.noise(1.6, .08, 600, .6); } W.gust = lerp(W.gust, (W.gustT > 1.6 ? 1 : 0) * W.gustDir, dt * 2); W.vx += W.gust * 4 * dt; }
    W.x = cl(W.x + W.vx * dt, mx - hw - .3, mx + hw + .3); W.y = cl(W.y + W.vy * dt, act === 3 ? 1 : .6, yMax);
    W.pathT += dt; if (W.pathT > .5) { W.pathT = 0; W.path.push([Math.round((W.x - midX(W.z)) * 10) / 10, Math.round(W.y * 10) / 10, act]); }
    /* act I: rings */
    if (act === 0) {
      W.ringT -= dt; if (W.ringT <= 0) { W.ringT = rnd(2.6, 3.4); const r = S.rings.find(q => !q.on); if (r) { const z = W.z - 55, m = midX(z), h = halfW(z) - 3; Object.assign(r, { on: 1, z, x: m + rnd(-h, h) * .8, y: rnd(2, 10) }); r.g.position.set(r.x, r.y, r.z); r.g.visible = true; r.t.material.opacity = .9; } }
      for (const r of S.rings) { if (!r.on) continue; if (W.z < r.z + .4 && W.z > r.z - 1.2 && !r.hit) { if (Math.hypot(W.x - r.x, W.y - r.y) < 1.7) { r.hit = 1; W.ringsHit++; E.hit(150); note(W.ringsHit + 1, .8); note(W.ringsHit + 3, .4); S.burst(r.x, r.y, r.z, 0xffc070, 50, 3, { life: .9, size: .16, white: 1, grav: -1 }); popAt(r.x, r.y + 1, r.z, W.ringsHit >= RING_GOAL ? 'Every wish is warm!' : '\u201c' + WISHL[(W.ringsHit + (E.seed >>> 3)) % WISHL.length] + '\u201d', '#ffd9a0'); if (W.ringsHit === 1) C.say('Each ring carries someone\'s wish up with you.', 3); W.vy += 2.5; E.set(cl(W.ringsHit / RING_GOAL)); if (W.ringsHit === 3) C.say('Rings lift you. Line up early: the wind carries you forward.', 3); } }
        if (W.z < r.z - 2) { if (!r.hit) { W.ringsMissed++; if (W.ringsMissed === 2 && W.ringsHit < 3) C.say('Drag toward the next ring before it reaches you.', 3); } r.on = 0; r.hit = 0; r.g.visible = false; } }
    }
    /* act II: beacons */
    if (act === 1) {
      if (W.bcnZ > W.z - 50) { const b = S.beacons.find(q => !q.on); if (b) { W.bcnSide = -W.bcnSide; const z = W.bcnZ - 6, m = midX(z), side = W.bcnSide, x = m + side * (halfW(z) - .6), y = rnd(1.5, 9); Object.assign(b, { on: 1, lit: 0, z, x, y, side }); b.g.position.set(x, y, z); b.g.visible = true; b.fire.material.opacity = 0; b.glow.material.opacity = 0; W.bOffered++; } W.bcnZ -= rnd(26, 34); }
      for (const b of S.beacons) { if (!b.on) continue; const d = Math.hypot(W.x - b.x, W.y - (b.y + 1.6), (W.z - b.z) * .7);
        if (!b.lit && d < 3.4) { b.lit = 1; b.litAt = t; W.litN++; const prev = W.lit[W.lit.length - 1]; W.lit.push([b.x, b.y + 2, b.z]); E.hit(300); if (A.ac && A.on) { kit.bell(A, ROOT + 12 + PEN[W.litN % 5] + (W.litN > 4 ? 12 : 0), sfx(), .9); kit.tom(A, sfx(), 70, .5); A.noise(.8, .06, 900, .7); }
          S.burst(b.x, b.y + 2.3, b.z, 0xffa040, 90, 4, { life: 1.2, size: .2, white: 1, grav: -2, up: 1, lift: 2 }); popAt(b.x, b.y + 3, b.z, W.litN >= BEACONS ? 'Nine beacons burning!' : 'Beacon ' + W.litN + ' of ' + BEACONS, '#ffc070', W.litN >= BEACONS);
          if (prev) { const a = S.arcs.find(q => q.t < 0) || S.arcs[0]; a.t = 0; a.from = prev; a.to = [b.x, b.y + 2, b.z]; }
          E.set(cl(W.litN / BEACONS)); if (W.litN === 1) C.say('The fire leaps to the next beacon you light. Make a chain up the fjord.', 3.4); }
        if (W.z < b.z - 25) { b.on = 0; b.g.visible = false; if (!b.lit) E.miss(); } }
    }
    /* act III: ice and embers */
    if (act === 2) {
      W.sqT += dt; W.iceT -= dt; W.embT -= dt;
      if (W.iceT <= 0) { W.iceT = Math.max(.35, .9 - W.sqT * .01); const c = W.ice.find(q => !q.on); if (c) { const z = W.z - rnd(14, 26), m = midX(z); Object.assign(c, { on: 1, x: lerp(W.x, m + rnd(-7, 7), .6), y: 16, z, vy: -rnd(5, 8), rx: rnd(0, TAU), hit: 0 }); } }
      if (W.embT <= 0) { W.embT = rnd(1.4, 2.2); const e = S.embers.find(q => !q.on); if (e) { const z = W.z - 40, m = midX(z); Object.assign(e, { on: 1, x: m + rnd(-6, 6), y: rnd(2, 11), z }); e.m.visible = true; } }
      for (const c of W.ice) { if (!c.on) continue; c.y += c.vy * dt; c.rx += dt * 3; if (!c.hit && Math.hypot(c.x - W.x, c.y - W.y, c.z - W.z) < 1.1) { c.hit = 1; c.on = 0; W.flame = Math.max(0, W.flame - .22); W.iceHits++; E.miss(); W.shk = .35; if (A.ac && A.on) { kit.thunk(A, sfx()); A.noise(.3, .08, 3200, 2); } S.burst(c.x, c.y, c.z, 0xcfe8ff, 40, 3, { life: .7, size: .12 }); popAt(W.x, W.y + 1, W.z, 'Ice!', '#bfe0ff'); if (W.iceHits === 1) C.say('Ice dims your flame. Embers bring it back.', 3); }
        if (c.y < -3 || c.z > W.z + 6) c.on = 0; }
      for (const e of S.embers) { if (!e.on) continue; e.m.position.set(e.x + Math.sin(t * 2 + e.z) * .3, e.y + Math.sin(t * 3 + e.x) * .2, e.z); e.m.scale.setScalar(1.1 + .2 * Math.sin(t * 9 + e.x));
        if (Math.hypot(e.x - W.x, e.y - W.y, (e.z - W.z) * .8) < 1.8) { e.on = 0; e.m.visible = false; W.flame = Math.min(1, W.flame + .2); W.embersGot++; E.hit(120); note(W.embersGot + 2, .7, 24); S.burst(e.x, e.y, e.z, 0xffa040, 40, 2.4, { life: .8, size: .14 }); }
        else if (e.z > W.z + 4) { e.on = 0; e.m.visible = false; } }
      W.flame = Math.max(0, W.flame - dt * .012); E.score += Math.round(W.flame * dt * 40);
      if (W.flame <= 0 && !W.relight) { W.relight = t; C.say('Your flame went out. The wind will relight it.', 2.4); } if (W.relight && t - W.relight > 2) { W.relight = 0; W.flame = .4; }
      E.set(cl(W.sqT / SQUALL)); if (W.sqT >= SQUALL) E.pop(W.iceHits === 0 ? 'Untouched by the squall!' : 'Through the squall', 0, wy0(.4), '#ffd9a0', true);
    } else W.flame = lerp(W.flame, 1, dt * .5);
    /* act IV: lost lanterns and the climb */
    if (act === 3) {
      W.top = Math.max(W.top, W.y);
      if ((W.lostN + S.lost.filter(l => l.on && !l.lit).length) < FLOCK + 2) { const l = S.lost.find(q => !q.on); if (l) { const y = cl(W.y + rnd(-1, 6), 3, CLOUD - 3), z = W.z - rnd(14, 24), m = midX(z); Object.assign(l, { on: 1, lit: 0, x: m + rnd(-6, 6), y, z, ph: rnd(0, TAU) }); l.g.visible = true; l.b.material.emissiveIntensity = 0; l.h.material.opacity = 0; W.lostSpawn++; } }
      for (const l of S.lost) { if (!l.on) continue;
        if (!l.lit) { l.z -= W.fwd * dt * .4; l.y += Math.sin(t + l.ph) * .2 * dt; l.g.position.set(l.x + Math.sin(t * .7 + l.ph) * .4, l.y, l.z); l.call.material.opacity = .5 + .4 * Math.sin(t * 5 + l.ph); l.call.scale.setScalar(2.4 + .4 * Math.sin(t * 5 + l.ph));
          if (Math.hypot(l.x - W.x, l.y - W.y, (l.z - W.z) * .8) < 2) { l.lit = 1; l.call.material.opacity = 0; W.lostN++; W.flock.push(l); l.slot = W.flock.length; E.hit(250); if (A.ac && A.on) { kit.bell(A, ROOT + 24 + PEN[W.lostN % 5], sfx(), .7); kit.glock(A, ROOT + 31 + PEN[W.lostN % 5], sfx() + .06, .5); } S.burst(l.x, l.y, l.z, 0xffb060, 60, 2.6, { life: 1, size: .15, white: 1, grav: -1 });
            popAt(l.x, l.y + 1, l.z, W.lostN >= FLOCK ? 'Your flock is whole. Rise!' : W.lostN + ' of ' + FLOCK + ' relit', '#ffd9a0', W.lostN >= FLOCK); if (W.lostN === 1) C.say('It follows you now. Relight the others and climb.', 3); if (W.lostN === FLOCK) C.say('Now rise. Hold your finger high and climb through the clouds.', 4, 1); }
          if (l.z > W.z + 8) { l.z = W.z - rnd(14, 24); l.x = midX(l.z) + rnd(-6, 6); l.y = cl(W.y + rnd(-2, 5), 3, CLOUD - 3); } }
        else { l.b.material.emissiveIntensity = lerp(l.b.material.emissiveIntensity, .75, dt * 3); l.h.material.opacity = lerp(l.h.material.opacity, .28, dt * 3); const a = l.slot * 2.4 + t * .4, r = 2.2 + l.slot * .22; l.x = lerp(l.x, W.x + Math.cos(a) * r, dt * 2.2); l.y = lerp(l.y, W.y + .4 + Math.sin(a * 1.3) * 1.2, dt * 2.2); l.z = lerp(l.z, W.z - 2.5 - l.slot * .45 - Math.abs(Math.sin(a)) * 1.5, dt * 3); l.g.position.set(l.x, l.y, l.z); } }
      if (W.y > CLOUD + 1.5 && !W.broke) { W.broke = t; S.skyL.visible = true; E.flash = .8; E.banner('Above the Clouds', 'the whole harbor is rising with you', 3); if (A.ac && A.on) { kit.crash(A, sfx(), 1); kit.great(A, sfx(), ROOT - 12, .8); kit.choir(A, [60, 64, 67, 72], sfx(), 6, 1); } E.score += 1000; }
      const climb = cl((W.top - 4) / (TOP - 4)); E.set(cl(W.lostN / FLOCK * .6 + (W.lostN >= FLOCK ? climb * .4 : Math.min(climb, .2) * .4)) * .985);
      if (W.lostN >= FLOCK && W.top >= TOP - .5 && W.outro < 0) { W.outro = t; C.clear(); if (A.ac && A.on) kit.riser(A, sfx(), 2, .8); }
      if (!W.broke && W.lostN < FLOCK && W.y > CLOUD - 3) W.y = lerp(W.y, CLOUD - 3, dt * 2);
    }
    if (W.outro > 0) { const u = t - W.outro; if (u > .5 && Math.random() < dt * 3) S.firework(W.x + rnd(-14, 14), W.y + rnd(6, 14), W.z - rnd(18, 30), [0xffc070, 0xff8fb4, 0xbfe8ff, 0xffffff][Math.random() * 4 | 0], W.y - 6); if (u > 5) E.set(1); }

    /* the fjord is alive: the star whale breaches, birds of light pass, stardust to catch */
    { const wh = W.wh;
      if (act <= 2 && wh.t < 0 && t > wh.next) { const z0 = W.z - 52; Object.assign(wh, { t: 0, x: midX(z0) + (W.r() < .5 ? -1 : 1) * rnd(1, 3), z0, dir: W.r() < .5 ? -1 : 1, sp0: 0, sp1: 0 }); wh.n++;
        if (A.ac && A.on) { kit.choir(A, [ROOT - 12, ROOT - 5, ROOT, ROOT + 7], sfx(), 5, .75); kit.bell(A, ROOT - 12, sfx() + .4, .9); kit.glock(A, ROOT + 31, sfx() + 1.1, .4); }
        if (wh.n === 1) C.say('Look ahead! A whale made of starlight lives in this fjord.', 3.6, 1); }
      if (wh.t >= 0 && !W.broke) { wh.t += dt; const u = wh.t / 5;
        if (u >= 1) { wh.t = -1; wh.next = t + rnd(17, 24); }
        else { if (u > .11 && !wh.sp0) { wh.sp0 = 1; splash(wh.x, wh.z0 - 2); } if (u > .89 && !wh.sp1) { wh.sp1 = 1; const ez = wh.z0 - 16; splash(wh.x, ez); dust(ez); } } } }
    for (const m of S.motes) { if (!m.on) continue; m.m.position.set(m.x + Math.sin(t * 2 + m.z) * .25, m.y + Math.sin(t * 3 + m.x) * .25, m.z); m.m.scale.setScalar(1 + .25 * Math.sin(t * 8 + m.z));
      if (Math.hypot(m.x - W.x, m.y - W.y, (m.z - W.z) * .8) < 2) { m.on = 0; m.m.visible = false; W.dustN++; E.score += 80; note(W.dustN + 4, .6, 24); S.burst(m.x, m.y, m.z, 0x9fd8ff, 36, 2.6, { life: .9, size: .14, white: 1, grav: -1 }); popAt(m.x, m.y + .8, m.z, 'Stardust', '#bfe6ff'); }
      else if (m.z > W.z + 5) { m.on = 0; m.m.visible = false; } }
    if (act <= 2 && t > W.birdT) { W.birdT = t + rnd(15, 21); const y0 = cl(W.y + rnd(2, 5), 3, 14), sx = W.r() < .5 ? -1 : 1; S.birds.forEach((b, i) => { const k = Math.ceil(i / 2); Object.assign(b, { on: 1, t: -i * .03, x: W.x + sx * 2 + (i % 2 ? 1 : -1) * k * .9, y: y0 + rnd(-.3, .3) - k * .12, z: W.z + 12 + k * 1.2, v: W.fwd + 6.5, ph: rnd(0, TAU) }); b.m.visible = true; });
      if (A.ac && A.on) for (let k = 0; k < 5; k++) kit.glock(A, ROOT + 24 + PEN[k] + (k > 2 ? 12 : 0), sfx() + k * .08, .28); }
    for (const b of S.birds) { if (!b.on) continue; b.t += dt; b.z -= b.v * dt; b.x += Math.sin(t * .8 + b.ph) * .4 * dt; b.y += .35 * dt; b.m.position.set(b.x, b.y, b.z); const fl = .3 + .7 * Math.abs(Math.sin(t * 8 + b.ph)); b.m.scale.set(1.2, .6 * fl, 1); b.m.material.opacity = sm(0, .6, b.t) * (1 - sm(5.5, 7.5, b.t)); if (b.t > 7.5) { b.on = 0; b.m.visible = false; } }
    /* coaching */
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the screen. The lantern follows it.' : 'Press and drag, or use the arrow keys.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play') return; const t = E.t, k = E.k, toW = (px, py) => [(px - E.W / 2) / k, (py - E.H / 2) / k];
    if (W.act === 0 && !W.firstMove && t - W.actT0 > 2.4) { const r = S.rings.find(q => q.on); if (r) { const [px, py] = S.project(r.x, r.y, r.z); drawFinger(g, E, px, py, 1, t, 'DRAG'); } }
    if (W.act === 1) for (const b of S.beacons) if (b.on && !b.lit && b.z < W.z) { const [px, py, pz] = S.project(b.x, b.y + 2.4, b.z); if (pz > 1) continue; const [x, y] = toW(px, py); g.fillStyle = hexA('#ffc070', .7 + .3 * Math.sin(t * 6)); g.beginPath(); g.moveTo(x, y + 14); g.lineTo(x - 11, y - 4); g.lineTo(x + 11, y - 4); g.fill(); }
    if (W.act === 2) { const R = 34, [cx, cy] = toW(S.W - 70, S.H * .2); g.save(); g.translate(cx, cy); g.fillStyle = 'rgba(6,8,22,.65)'; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill(); g.strokeStyle = W.flame < .3 ? hexA('#ff7050', .6 + .4 * Math.sin(t * 10)) : '#ffc070'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, R - 6, -Math.PI / 2, -Math.PI / 2 + TAU * W.flame); g.stroke(); g.font = '600 14px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,217,160,.9)'; g.fillText('FLAME', 0, R + 22); g.font = '600 13px Cinzel,serif'; g.fillText(Math.max(0, Math.ceil(SQUALL - W.sqT)) + 's', 0, 5); g.restore(); }
    if (W.act === 3) { for (const l of S.lost) if (l.on && !l.lit) { const [px, py, pz] = S.project(l.x, l.y, l.z); if (pz > 1) continue; const [x, y] = toW(px, py); g.strokeStyle = hexA('#ffe2a8', .4 + .3 * Math.sin(t * 5 + l.ph)); g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 30, 0, TAU); g.stroke(); }
      const [cx, cy] = toW(S.W - 44, S.H * .5), hgt = S.H * .36 / k; g.fillStyle = 'rgba(6,8,22,.55)'; g.fillRect(cx - 7, cy - hgt / 2, 14, hgt); const u = cl(W.y / TOP), uc = CLOUD / TOP; g.fillStyle = 'rgba(200,210,240,.5)'; g.fillRect(cx - 12, cy + hgt / 2 - uc * hgt - 2, 24, 4); g.fillStyle = '#ffc070'; g.beginPath(); g.arc(cx, cy + hgt / 2 - u * hgt, 9, 0, TAU); g.fill(); g.font = '600 12px Cinzel,serif'; g.textAlign = 'right'; g.fillStyle = 'rgba(255,217,160,.8)'; g.fillText(W.lostN + '/' + FLOCK, cx - 16, cy - hgt / 2 + 4); }
    C.draw(g, .22);
  };

  G.rec = () => {
    const P = W.path.length > 20 ? W.path : demoPath(E.seed), step = Math.max(1, Math.floor(P.length / 220)), pp = []; for (let i = 0; i < P.length; i += step) pp.push(P[i]);
    const b9 = []; for (let i = 0; i < BEACONS; i++) b9.push(i < W.litN ? 1 : 0);
    const r = { v: 3, p: pp.map(q => Math.round(q[0] * 30)), q: pp.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '), b: b9, s: W.lostN, rings: W.ringsHit, ice: W.iceHits, emb: W.embersGot, flame: Math.round(W.flame * 100), top: Math.round(W.top) };
    W.live = r; return r;
  };
  function demoPath(seed) { const r = rng(seed), o = []; let x = 0, y = 4; for (let i = 0; i < 400; i++) { x = cl(x + rnd(-.8, .8), -6, 6); y = cl(y + rnd(-.6, .7), 1, i > 300 ? 46 : 12); if (i > 300) y += .3; o.push([x, y, Math.min(3, i / 100 | 0)]); } return o; }

  /* the living card: your path as a ribbon of light down a moonlit fjord, beacons burning, your flock above */
  let cardSet = null;
  function buildCard(rec) {
    const pts = (rec.q || '').split(' ').filter(Boolean).map(s => s.split(',').map(Number)); if (pts.length < 2) return;
    const Lz = 175, out = [], K = 90, sm2 = []; for (let i = 0; i < K; i++) { let ax = 0, ay = 0, n = 0; const c0 = i / (K - 1) * (pts.length - 1); for (let j = Math.max(0, Math.floor(c0 - 4)); j <= Math.min(pts.length - 1, Math.ceil(c0 + 4)); j++) { ax += pts[j][0]; ay += pts[j][1]; n++; } sm2.push([ax / n, ay / n]); }
    sm2.forEach((p, i) => { const u = i / (K - 1), z = 16 - u * Lz; out.push(new THREE.Vector3(p[0] * .7 * (1 - u * .4), .8 + Math.pow(u, 1.6) * 6 + p[1] * (.2 + Math.pow(u, 2) * .8), z)); });
    const curve = new THREE.CatmullRomCurve3(out), geo = new THREE.TubeGeometry(curve, 360, .16, 6, false);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.2, .45), toneMapped: false, transparent: true, opacity: .95, fog: false }));
    const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, 360, .7, 6, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(.8, .4, .12), transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const grp = new THREE.Group(); grp.add(mesh, glow); S.scene.add(grp);
    const nb = (rec.b || []).filter(Boolean).length; for (let i = 0; i < Math.min(6, nb); i++) { const b = S.beacons[i], z = -18 - i * 18, side = i % 2 ? 1 : -1; b.on = 1; b.lit = 1; b.g.visible = true; b.g.position.set(side * (6.6 + i * .25), rnd(2, 5), z); b.fire.material.opacity = 1; b.glow.material.opacity = .5; }
    for (let i = 0; i < S.lost.length; i++) { const l = S.lost[i]; l.g.visible = i < (rec.s || 0); const a = i * 2.4; l.g.position.set(out[out.length - 1].x + Math.cos(a) * (2.4 + i * .35), out[out.length - 1].y - 1.5 + Math.sin(a * 1.3) * 2, out[out.length - 1].z + 4 + Math.sin(a) * 2.5); l.b.material.emissiveIntensity = .9; l.h.material.opacity = .35; l.call.material.opacity = 0; }
    cardSet = { grp, end: out[out.length - 1], rec };
  }
  G.card = (c, w, h, rec, t, meta) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (!cardSet || cardSet.rec !== rec) { if (cardSet) S.scene.remove(cardSet.grp); buildCard(rec); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    if (!W.cardSegs) { W.cardSegs = 1; for (const sg of S.segs) sg.z0 = 1e9; } ensureSegs(20, true);
    const cam = S.cam; cam.fov = 52; cam.aspect = .75; const sw = Math.sin(t * .25) * 1.6; cam.position.set(sw, 8, 44); cam.lookAt(0, 17, -60); cam.updateProjectionMatrix();
    S.lan.visible = !!cardSet; if (cardSet) { S.lan.position.copy(cardSet.end); S.lan.position.y += Math.sin(t * 1.5) * .3; } S.lanL.intensity = 30; S.trail.visible = false; S.sea.position.z = -100; S.seaM.uniforms.t.value = S.U.time.value; S.seaM.uniforms.L.value.copy(S.lan.position);
    S.snow.visible = false; S.ice.count = 0; S.scene.fog.density = .0075; S.mist.forEach(m => m.visible = false); S.motes.forEach(m => m.m.visible = false); S.birds.forEach(b => b.m.visible = false); S.shoot.visible = false; S.rlPts.visible = false;
    if (!W.cardWL) { W.cardWL = 1; S.wlD.forEach((d, i) => { d.z = 1e9; S.wlP.set([rnd(-6.5, 6.5) * (1 + i / S.wlD.length * .3), -1.32, rnd(-170, 22)], i * 3); }); S.wlG.attributes.position.needsUpdate = true; }
    if (cardSet) { const e = cardSet.end; S.whale.visible = true; S.whale.position.set(e.x - 9 + Math.sin(t * .3) * 1.5, e.y + 7 + Math.sin(t * .5), e.z - 12); S.whale.rotation.set(.15 + Math.sin(t * .5) * .08, -1.15, .12); S.whM.uniforms.a.value = .85; S.whGlow.position.copy(S.whale.position); S.whGlow.material.opacity = .2; } S.moon.material.opacity = .35; S.lan.scale.setScalar(2.2); S.sky.position.set(0, 0, 0); S.aur.position.set(0, 86, -230); if (S.stars) S.stars.position.set(0, 0, 0); S.moon.position.set(-150, 120, -340); S.skyL.visible = true; animSky(dt, -175, 24); S.aurM.uniforms.a.value = .3; S.clouds.forEach(m => m.material.opacity = 0);
    S.beacons.forEach(b => { if (b.lit) { b.fire.scale.set(2 + Math.sin(t * 13 + b.g.position.z) * .2, 2.8 + Math.sin(t * 11) * .3, 1); } });
    S.comp.render(dt); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  function ensureSegs(zc, card) { /* keep cliff segments covering the stretch around zc */
    const need = []; const base = Math.floor(zc / SEG) * SEG; for (let i = -1; i < NSEG - 1; i++) need.push(base - i * SEG);
    if (card) { need.length = 0; for (let i = 0; i < NSEG; i++) need.push(60 - i * SEG); }
    for (const z0 of need) for (const side of [-1, 1]) { if (S.segs.some(s => s.side === side && Math.abs(s.z0 - z0) < .1)) continue; const free = S.segs.filter(s => s.side === side && !need.some(n => Math.abs(s.z0 - n) < .1)).sort((a, b) => b.z0 - a.z0)[0]; if (free) { if (card) { shapeCard(free, z0); free.z0 = z0; } else S.shape(free, z0); } }
  }
  function shapeCard(sg, z0) { /* the card straightens the fjord into a centred corridor that opens toward the sky */ S.shape(sg, z0 - 40); const P = sg.g.attributes.position; for (let i = 0; i < P.count; i++) { const z = P.getZ(i), u = cl((40 - (z + 40)) / 220); P.setX(i, (P.getX(i) - midX(z)) * (1 + u * .5)); P.setZ(i, z + 40); P.setY(i, P.getY(i) * (1 - u * .25)); } P.needsUpdate = true; sg.g.computeVertexNormals(); sg.g.computeBoundingSphere(); }
  function animFar(dt, zc, xc, t) { const P = S.rlP; for (let i = 0; i < S.rlD.length; i++) { const d = S.rlD[i]; if (d.z === 1e9 || d.y > 80 || d.z > zc - 70) { const fresh = d.z === 1e9 || d.z > zc - 70; d.z = zc - rnd(90, 260); d.x = xc + rnd(-45, 45); d.y = fresh ? rnd(-2, 75) : rnd(-4, 0); } d.y += d.v * dt; P[i * 3] = d.x + Math.sin(t * .3 + d.ph) * .6; P[i * 3 + 1] = d.y; P[i * 3 + 2] = d.z; } S.rlG.attributes.position.needsUpdate = true; }
  function animSky(dt, zc, yc) { const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), t = S.U.time.value; S.skyD.forEach((d, i) => { d.y += d.v * dt; if (d.y > 40) d.y = -30; S.skyL.setMatrixAt(i, mm.compose(p.set(d.x + Math.sin(t * .4 + d.ph) * .5, yc + d.y, zc + d.z), q, sc)); }); S.skyL.instanceMatrix.needsUpdate = true; }

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); W.cardSegs = 0; W.cardWL = 0; for (const d of S.wlD) d.z = 1e9; for (const sg of S.segs) sg.z0 = 1e9; if (cardSet) { S.scene.remove(cardSet.grp); cardSet = null; } S.sea.position.z = 0; S.snow.visible = true; S.scene.fog.density = .016; S.moon.material.opacity = 1; S.lan.scale.setScalar(1); }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play';
    ensureSegs(W.z, false); S.sea.position.z = W.z - 120; S.sea.position.x = midX(W.z);
    /* lantern */
    S.lan.visible = true; S.lan.position.set(W.x, W.y, W.z); S.lan.rotation.z = -W.vx * .05 + Math.sin(t * 1.3) * .05; S.lan.rotation.x = Math.sin(t * .9) * .05;
    const fl = (.75 + .25 * W.heat) * (.4 + .6 * W.flame); S.paperM.emissiveIntensity = .42 * fl + .1 * Math.sin(t * 17) * fl; S.flame.scale.set(.4 + .2 * W.heat, .55 + .35 * W.heat + Math.sin(t * 23) * .05, 1); S.halo.material.opacity = .16 + .2 * fl; S.lanL.intensity = 14 + 22 * fl;
    S.seaM.uniforms.t.value = t; S.seaM.uniforms.L.value.set(W.x, W.y, W.z);
    /* trail */
    W.trail.unshift([W.x, W.y - .5, W.z]); if (W.trail.length > S.TRN) W.trail.pop(); S.trail.visible = true;
    for (let i = 0; i < S.TRN; i++) { const p0 = W.trail[Math.min(i, W.trail.length - 1)] || [W.x, W.y, W.z], p = [p0[0], p0[1], Math.min(p0[2], W.z + 2.2)], w = .12 * (1 - i / S.TRN), a = (1 - i / S.TRN) * (W.trail.length > 2 ? 1 : 0) * cl((W.z + 2.2 - p0[2]) / 1.6); S.trP.set([p[0] - w, p[1], p[2], p[0] + w, p[1], p[2]], i * 6); const pn = W.trail[Math.min(i + 1, W.trail.length - 1)] || p0, jump = Math.hypot(pn[0] - p0[0], pn[1] - p0[1]) > 1.2 ? 0 : 1; S.trA[i * 2] = S.trA[i * 2 + 1] = a * a * fl * jump; }
    S.trG.attributes.position.needsUpdate = S.trG.attributes.a.needsUpdate = true;
    /* rings, beacons, arcs */
    for (const r of S.rings) if (r.on) { r.g.rotation.z = t * .5; r.g.rotation.y = Math.sin(t + r.z) * .2; const near = cl(1 - (r.z - W.z) / -40); r.t.material.opacity = .4 + .5 * near + (r.hit ? .5 : 0); r.g.scale.setScalar(1 + (r.hit ? .3 : 0) + .05 * Math.sin(t * 4)); }
    for (const b of S.beacons) if (b.on) { const k = b.lit ? cl((t - b.litAt) * 2) : 0; b.fire.material.opacity = k; b.fire.scale.set(2 + Math.sin(t * 13 + b.z) * .2, 2.8 + Math.sin(t * 11 + b.x) * .3, 1); b.glow.material.opacity = k * .55; b.call.material.opacity = b.lit ? 0 : .14 + .1 * Math.sin(t * 4); b.call.rotation.x = Math.PI / 2; b.call.scale.setScalar(1 + .1 * Math.sin(t * 5)); }
    for (const a of S.arcs) { if (a.t < 0) continue; a.t += dt; const P = a.l.geometry.attributes.position, k = cl(a.t / .7); for (let i = 0; i < 24; i++) { const u = i / 23 * k; P.setXYZ(i, lerp(a.from[0], a.to[0], u), lerp(a.from[1], a.to[1], u) + Math.sin(u * Math.PI) * 4, lerp(a.from[2], a.to[2], u)); } P.needsUpdate = true; a.l.material.opacity = a.t < 4 ? .9 : Math.max(0, .9 - (a.t - 4) * .3); if (a.l.material.opacity <= 0) a.t = -1; }
    /* ice */
    { const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1.6, 1), p = new THREE.Vector3(); let n = 0; for (const c of W.ice) { if (!c.on) continue; e.set(c.rx, c.rx * .7, 0); S.ice.setMatrixAt(n++, mm.compose(p.set(c.x, c.y, c.z), q.setFromEuler(e), sc)); } S.ice.count = n; S.ice.instanceMatrix.needsUpdate = true; }
    /* clouds and the lantern sky */
    const cloudA = play && W.act === 3 ? 1 : 0; S.clouds.forEach(m => { const u = m.userData; m.position.set(midX(W.z) + u.x, u.y, W.z + u.dz); if (u.dz + W.z > W.z + 30) u.dz -= 100; m.material.opacity = lerp(m.material.opacity, cloudA * (.32 - cl(Math.abs(W.y - u.y) / 30) * .2), dt * 1.5); });
    S.clouds.forEach(m => { if (m.position.z > W.z + 30) m.userData.dz -= 100; if (m.position.z < W.z - 70) m.userData.dz += 100; });
    if (S.skyL.visible) animSky(dt * (play ? scale() : 1), W.z - 20, W.top - 10);
    S.aurM.uniforms.a.value = lerp(S.aurM.uniforms.a.value, W.broke ? 1 : .55, dt * .5); S.aurM.uniforms.t = S.U.time; S.skyU.glow.value = W.broke ? .5 : 0;
    /* snow around the camera */
    { const P = S.snP, gx = W.act === 2 ? W.gust * 5 : 0; for (let i = 0; i < S.SN; i++) { P[i * 3 + 1] -= dt * (W.act === 2 ? 3 : .8); P[i * 3] += gx * dt; P[i * 3 + 2] += W.fwd * dt * .4; if (P[i * 3 + 1] < -6) P[i * 3 + 1] = 14; if (P[i * 3 + 2] > 6) P[i * 3 + 2] -= 36; if (P[i * 3] > 14) P[i * 3] -= 28; if (P[i * 3] < -14) P[i * 3] += 28; } S.snow.geometry.attributes.position.needsUpdate = true; S.snow.position.set(W.x, W.y, W.z); }

    /* water lanterns, the harbor's lanterns far ahead, mist */
    for (let i = 0; i < S.wlD.length; i++) { const d = S.wlD[i]; if (d.z === 1e9 || d.z > W.z + 10) { const fresh = d.z === 1e9; d.z = W.z - (fresh ? rnd(-6, 170) : rnd(150, 175)); const hw = halfW(d.z) - 1.2; d.x = midX(d.z) + rnd(-hw, hw); } d.z += d.v * dt; S.wlP[i * 3] = d.x + Math.sin(t * .4 + d.ph) * .2; S.wlP[i * 3 + 1] = -1.32 + Math.sin(t * 1.3 + d.ph) * .05; S.wlP[i * 3 + 2] = d.z; }
    S.wlG.attributes.position.needsUpdate = true; S.wlHalo.visible = S.wlCore.visible = true;
    animFar(dt, W.z, midX(W.z - 150), t); S.rlPts.visible = !W.broke;
    for (const m of S.mist) { const u = m.userData; if (u.z === 1e9 || u.z > W.z + 12) { u.z = W.z - (u.z === 1e9 ? rnd(-10, 120) : rnd(110, 130)); } u.z += u.v * dt; m.visible = true; m.position.set(midX(u.z) + u.x * (halfW(u.z) - 3), u.y, u.z); }
    /* the star whale */
    { const wh = W.wh; let vis = 0;
      if (W.broke) { vis = 1; W.whA = lerp(W.whA || 0, .9, dt * .6); const an = t * .22, x = W.x + Math.cos(an) * 15, z = W.z - 26 + Math.sin(an) * 9, y = W.y + 5 + Math.sin(t * .5) * 2.5; S.whale.position.set(x, y, z); S.whale.rotation.set(Math.sin(t * .5) * .15, Math.atan2(Math.sin(an), -Math.cos(an)), Math.sin(t * .4) * .2); }
      else if (wh.t >= 0) { vis = 1; const u = wh.t / 5; W.whA = 1; S.whale.position.set(wh.x + Math.sin(u * 3) * wh.dir * 1.5, -7 + Math.sin(u * Math.PI) * 15, wh.z0 - u * 16); S.whale.rotation.set(Math.cos(u * Math.PI) * 1.05, wh.dir * .25, Math.sin(u * Math.PI) * .35 * wh.dir); if (Math.random() < .6) { const p = S.whale.position; S.burst(p.x + rnd(-1, 1), p.y + rnd(-1, 1), p.z + rnd(0, 4), 0x9fd8ff, 2, .8, { life: 1.2, size: .16, grav: 1 }); } }
      S.whale.visible = !!vis; S.whM.uniforms.a.value = vis ? W.whA || 1 : 0; S.whGlow.position.copy(S.whale.position); S.whGlow.material.opacity = vis ? .22 * (W.whA || 1) : 0; }
    /* shooting stars */
    W.shT -= dt; if (W.shT <= 0) { W.shT = rnd(3.5, 7); const c = S.cam.position, dx = (Math.random() < .5 ? -1 : 1) * rnd(.6, 1); W.sh = { p: [c.x + rnd(-60, 60), c.y + rnd(55, 85), c.z - rnd(140, 200)], d: [dx, -rnd(.25, .5), 0], t: 0 }; }
    if (W.sh) { const h = W.sh; h.t += dt; const L = Math.hypot(h.d[0], h.d[1]), dx = h.d[0] / L, dy = h.d[1] / L, hx = h.p[0] + dx * h.t * 120, hy = h.p[1] + dy * h.t * 120, tl = 22 * Math.min(1, h.t * 5), P = S.shG.attributes.position, C2 = S.shG.attributes.color, f = 1 - sm(.4, .8, h.t);
      P.setXYZ(0, hx, hy, h.p[2]); P.setXYZ(1, hx - dx * tl, hy - dy * tl, h.p[2]); C2.setXYZ(0, 3 * f, 3 * f, 3.4 * f); P.needsUpdate = C2.needsUpdate = true; S.shoot.visible = h.t < .8; if (h.t > .8) W.sh = null; }
    /* camera: chase from behind, pull back for the finale */
    const cam = S.cam, port = S.W / S.H < .8, fin = W.outro > 0 ? t - W.outro : -1, intro = E.mode !== 'play' ? 1 : 0;
    const back = (port ? 10 : 8) + intro * 6 + (fin > 0 ? fin * 3 : 0) + (W.act === 3 ? 2 : 0), up = (port ? 2.6 : 2) + intro * 3 + (fin > 0 ? fin * 1.2 : 0);
    W.camY = lerp(W.camY, W.y + up, dt * 2.5); W.shk *= Math.pow(.03, dt);
    cam.position.set(lerp(cam.position.x || W.x, W.x, dt * 6) + rnd(-W.shk, W.shk), W.camY + rnd(-W.shk, W.shk), W.z + back);
    cam.lookAt(W.x, W.y + (W.act === 3 ? 1.5 : .3) + (fin > 0 ? fin * .8 : 0), W.z - 10);
    S.sky.position.set(cam.position.x, 0, cam.position.z); S.aur.position.set(cam.position.x, 80, cam.position.z - 240); S.moon.position.set(cam.position.x - 150, 120, cam.position.z - 340); if (S.stars) S.stars.position.set(cam.position.x, 0, cam.position.z); S.moonL.position.set(W.x + 10, W.y + 30, W.z - 20); S.moonL.target.position.set(W.x, W.y, W.z);
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const WISHL = ['snow by morning', 'that Papa makes it home', 'one more Christmas with Gran', 'a warm coat for my brother', 'that the ferry finds us', 'to be brave this year', 'for the sea to stay kind', 'a dog named Biscuit', 'to see the northern lights', 'that she says yes', 'a seat for everyone at the table', 'that Mama sings again'];
const WISH = ['Wish', 'Ascent', 'Ember', 'Vigil', 'Passage', 'Kindling', 'Lantern Psalm', 'Updraft'];
const PLACE = ['the Reach', 'the Ice Fjord', 'the Northern Cliffs', 'Beacon Water', 'the Long Sound', 'the Harbor Lights'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 7) ^ 0x51ed27) >>> 0), pick = a => a[Math.floor(r() * a.length)], b = (rec.b || []).filter(Boolean).length, s = rec.s || 0;
  const T = [() => pick(WISH) + ' over ' + NUMW[b] + (b === 1 ? ' Beacon' : ' Beacons'), () => 'The ' + pick(WISH) + ' of ' + pick(PLACE), () => NUMW[s] + ' Lanterns Home', () => 'Above the Clouds at ' + pick(PLACE)];
  if (b >= 9 && s >= 12) T.push(() => 'The Lamplit ' + pick(['Ascent', 'Passage', 'Psalm']) + ', Unbroken');
  if (rec.ice === 0) T.push(() => 'Through the Squall Untouched');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[3] = { ok: webgl(), make, nameOf };

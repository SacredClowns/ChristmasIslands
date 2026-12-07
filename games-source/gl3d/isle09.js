/* ================= IX · THE FROZEN LAKE · skate =================
   A lake of black ice in a ring of snowy pines, a village on the north shore with lanterns raised.
   The skater follows your finger, and every line the blades cut glows from under the ice and stays.
   I   Glide           skate through each lantern set out on the ice
   II  Figures         trace an eight, then a spiral, mark by mark; the figure is cut into the lake
   III Tricks          skate a full circle to spin, tap at speed to leap; the shore cheers
   IV  The Free Skate  a waltz; each mark lights on its beat, meet it in time
   Finale: a light runs the whole length of everything you carved, and the village lets its lanterns go.
   The piece is the lake from above, your whole skate written into it in light. */
import { THREE, TAU, cl, lerp, ease, sm, rnd, rng, fbm, hexA, touch, radialTex, ringTex, makeStage, runLoop, makeCoach, drawFinger, wirePointer, webgl } from './kit.js';
import { kit } from '../bell3d/band.js';

const IDX = 8, ROOT = 64, RX = 34, RZ = 24, MAXV = 9, LANTERNS = 12, FIGN = 14, TRICKS = 8, FREE = 24, BPB = 3, MAXS = 9000;
const CH = [[0, 0], [9, 1], [5, 0], [7, 0]];
let S = null, W = null, CUR = null;

const ell = (x, z) => (x / RX) ** 2 + (z / RZ) ** 2;

/* a glowing ribbon on the ice, grown one segment at a time */
function ribbon(scene, width, core, edge, op) {
  const pos = new Float32Array(MAXS * 18), dat = new Float32Array(MAXS * 18), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aD', new THREE.BufferAttribute(dat, 3)); geo.setDrawRange(0, 0);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
    uniforms: { t: S.U.time, glow: { value: 0 }, ign: { value: -1 }, tot: { value: 1 }, cC: { value: new THREE.Color(...core) }, eC: { value: new THREE.Color(...edge) }, op: { value: op } },
    vertexShader: 'attribute vec3 aD;varying vec3 vD;void main(){vD=aD;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float t,glow,ign,tot,op;uniform vec3 cC,eC;varying vec3 vD;void main(){float e=1.-abs(vD.x*2.-1.);float core=pow(e,5.),soft=e*e;float fresh=exp(-max(0.,t-vD.y)*.7);float hd=ign*tot;float ig=ign<0.?0.:smoothstep(hd-60.,hd,vD.z)*(1.-smoothstep(hd,hd+3.,vD.z));vec3 c=eC*soft*(.35+glow*.8+ig*1.5)+cC*core*(.36+fresh*.6+glow+ig*3.);gl_FragColor=vec4(c*op,1.);}' });
  const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; mesh.renderOrder = 3; scene.add(mesh);
  let n = 0, last = null;
  const R = { mesh, m, get n() { return n; },
    reset() { n = 0; last = null; geo.setDrawRange(0, 0); },
    add(ax, az, bx, bz, ta, tb, ia) {
      if (n >= MAXS) return; const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1, nx = -dz / L * width / 2, nz = dx / L * width / 2, y = .012 + width * .001;
      const cont = last && last.i === ia - 1 && Math.abs(last.x - ax) < 1e-4 && Math.abs(last.z - az) < 1e-4, A0 = cont ? last.L : [ax + nx, az + nz], A1 = cont ? last.R : [ax - nx, az - nz], B0 = [bx + nx, bz + nz], B1 = [bx - nx, bz - nz];
      if (cont) { /* bend the previous end to the mean normal so joints close without wedges */ const mx = (last.nx + nx) / 2, mz = (last.nz + nz) / 2, ml = Math.hypot(mx, mz) || 1, s = width / 2 / ml; A0[0] = ax + mx * s; A0[1] = az + mz * s; A1[0] = ax - mx * s; A1[1] = az - mz * s; const o = ((n - 1) * 6) * 3; pos[o + 6] = A0[0]; pos[o + 8] = A0[1]; pos[o + 15] = A0[0]; pos[o + 17] = A0[1]; pos[o + 12] = A1[0]; pos[o + 14] = A1[1]; }
      last = { i: ia, x: bx, z: bz, L: B0, R: B1, nx, nz };
      const V = [[A0[0], A0[1], 0, ta], [A1[0], A1[1], 1, ta], [B0[0], B0[1], 0, tb], [A1[0], A1[1], 1, ta], [B1[0], B1[1], 1, tb], [B0[0], B0[1], 0, tb]];
      for (let k = 0; k < 6; k++) { const o = (n * 6 + k) * 3, v = V[k]; pos[o] = v[0]; pos[o + 1] = y; pos[o + 2] = v[1]; dat[o] = v[2]; dat[o + 1] = v[3]; dat[o + 2] = ia + (k === 2 || k >= 4 ? 1 : 0); }
      const a = geo.attributes; a.position.needsUpdate = a.aD.needsUpdate = true; n++; geo.setDrawRange(0, n * 6);
    } };
  return R;
}

function build() {
  S = makeStage({ fog: 0x050b18, fogD: .0055, exposure: 1.25, bloom: .7, bloomR: .5, bloomT: .9, hemi: .2, hemiSky: 0x6a86c8, hemiGround: 0x0a0e1a, moonI: .55, moonGlow: .3, moon: [-140, 95, -320], skyHor: 0x0c1a34, skyMid: 0x050c1e, skyTop: 0x01030a, stars: 3200 });
  const { scene, glowT } = S;
  /* the ice: black glass with cracks, bubbles and frost at the rim */
  const tc = document.createElement('canvas'); tc.width = tc.height = 1024; { const g = tc.getContext('2d'), r = rng(9), gr = g.createRadialGradient(512, 512, 40, 512, 512, 512); gr.addColorStop(0, '#0e223a'); gr.addColorStop(.6, '#071322'); gr.addColorStop(.9, '#06101c'); gr.addColorStop(1, '#3a4c66'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 900; i++) { const x = r() * 1024, y = r() * 1024, s = r() * 2.4 + .4; g.fillStyle = 'rgba(200,225,255,' + (r() * .14) + ')'; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
    g.lineCap = 'round'; for (let i = 0; i < 46; i++) { let x = r() * 1024, y = r() * 1024, a = r() * TAU; g.strokeStyle = 'rgba(190,220,255,' + (.04 + r() * .1) + ')'; g.lineWidth = .6 + r() * 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { a += (r() - .5) * 1.4; x += Math.cos(a) * (20 + r() * 50); y += Math.sin(a) * (20 + r() * 50); g.lineTo(x, y); if (r() < .3) { g.moveTo(x, y); } } g.stroke(); }
    for (let i = 0; i < 260; i++) { const a = r() * TAU, rr = 440 + r() * 80; g.fillStyle = 'rgba(220,235,255,' + (r() * .25) + ')'; g.beginPath(); g.arc(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr, r() * 14 + 2, 0, TAU); g.fill(); } }
  const iceT = new THREE.CanvasTexture(tc); iceT.colorSpace = THREE.SRGBColorSpace; iceT.anisotropy = 4;
  const ice = new THREE.Mesh(new THREE.CircleGeometry(1, 160), new THREE.MeshPhysicalMaterial({ map: iceT, emissiveMap: iceT, emissive: 0x7090c8, emissiveIntensity: 1.7, color: 0xffffff, roughness: .3, metalness: 0, clearcoat: .6, clearcoatRoughness: .12, envMapIntensity: 0 }));
  ice.rotation.x = -Math.PI / 2; ice.scale.set(RX * 1.06, RZ * 1.06, 1); scene.add(ice);
  /* snowbanks, hills and pines around the lake */
  const TG = new THREE.PlaneGeometry(300, 300, 150, 150); TG.rotateX(-Math.PI / 2); const hAt = (x, z) => { const e = Math.sqrt(ell(x, z)); if (e < 1.05) return -.4; return sm(1.05, 1.15, e) * (.9 + fbm(x * .12, z * .12) * .8) + Math.max(0, e - 1.35) * (2.5 + fbm(x * .04, z * .04) * 7); };
  { const P = TG.attributes.position, col = []; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), h = hAt(x, z); P.setY(i, h); const v = .62 + fbm(x * .3, z * .3) * .16; col.push(v * .88, v * .94, v); } TG.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); TG.computeVertexNormals(); }
  scene.add(new THREE.Mesh(TG, new THREE.MeshStandardMaterial({ color: 0xdde8ff, vertexColors: true, roughness: .92, envMapIntensity: .22 })));
  { const NT = 220, tG = new THREE.ConeGeometry(1, 2.6, 7), sG = new THREE.ConeGeometry(.62, 1.1, 7), tr = new THREE.InstancedMesh(tG, new THREE.MeshStandardMaterial({ color: 0x0e2a22, roughness: .9, envMapIntensity: .15 }), NT * 3), sn = new THREE.InstancedMesh(sG, new THREE.MeshStandardMaterial({ color: 0xe8f0ff, roughness: .85, envMapIntensity: .3 }), NT * 3);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), r = rng(21); let k = 0;
    for (let i = 0; i < NT; i++) { const a = r() * TAU, e = 1.28 + r() * r() * 1.6, x = Math.cos(a) * RX * e, z = Math.sin(a) * RZ * e; if (z < -RZ * 1.2 && Math.abs(x) < 16) continue; const s = .9 + r() * 1.5, y = hAt(x, z);
      for (let l = 0; l < 3; l++) { const ss = s * (1 - l * .26); m.compose(new THREE.Vector3(x, y + s * (1 + l * 1.15), z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6), new THREE.Vector3(ss * 1.3, ss, ss * 1.3)); tr.setMatrixAt(k, m); m.compose(new THREE.Vector3(x, y + s * (1.55 + l * 1.15), z), q, new THREE.Vector3(ss * 1.3, ss, ss * 1.3)); sn.setMatrixAt(k, m); k++; } }
    tr.count = sn.count = k; scene.add(tr, sn); }
  /* the village on the north shore, windows lit */
  const winM = new THREE.MeshBasicMaterial({ color: 0xffb060, fog: false }), wallM = new THREE.MeshStandardMaterial({ color: 0x3a2a24, roughness: .9 }), roofM = new THREE.MeshStandardMaterial({ color: 0xe0eaff, roughness: .8, envMapIntensity: .3 });
  for (let i = 0; i < 9; i++) { const x = -15 + i * 3.8 + Math.sin(i * 7) * 1.2, z = -RZ * 1.32 - (i % 3) * 2.6, y = hAt(x, z), s = .9 + (i * 37 % 10) / 20; const h = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 2), wallM); b.position.y = .9; h.add(b);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(2.05, 1.3, 4), roofM); rf.position.y = 2.45; rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, .75); h.add(rf); for (const wx of [-.55, .55]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.42, .5), winM); w.position.set(wx, 1, 1.01); h.add(w); }
    const wg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff9a40, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .5, fog: false })); wg.scale.setScalar(3.2); wg.position.set(0, 1, 1.2); h.add(wg);
    h.position.set(x, y - .1, z); h.scale.setScalar(s); h.rotation.y = Math.sin(i) * .25; scene.add(h); }
  /* the crowd on the shore, each with a lantern on a pole */
  const crowd = [], cM = new THREE.MeshStandardMaterial({ color: 0x1a1e2a, roughness: .9 }), scM = [0x8a1a2a, 0x1a4a3a, 0x7a5a1a, 0x2a3a7a].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .8 }));
  for (let i = 0; i < 18; i++) { const a = lerp(-2.75, -.39, i / 17) + Math.sin(i * 5.1) * .04, e = 1.1 + (i % 2) * .05, x = Math.cos(a) * RX * e, z = Math.sin(a) * RZ * e, g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.18, .34, 1.15, 8), cM); b.position.y = .58; g.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), cM); hd.position.y = 1.32; g.add(hd); const sc = new THREE.Mesh(new THREE.TorusGeometry(.17, .06, 6, 12), scM[i % 4]); sc.rotation.x = Math.PI / 2; sc.position.y = 1.12; g.add(sc);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1.1, 4), cM); pole.position.set(.28, 1.25, 0); g.add(pole); const ln = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9, fog: false })); ln.scale.setScalar(1.3); ln.position.set(.28, 1.85, 0); g.add(ln);
    const lc = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd090 })); lc.position.copy(ln.position); g.add(lc);
    g.position.set(x, hAt(x, z), z); g.lookAt(0, g.position.y, 0); scene.add(g); crowd.push({ g, ln, lc, ph: i * 1.7, y0: g.position.y }); }
  /* sky lanterns for the finale */
  const SL = 70, slP = new Float32Array(SL * 3), slG = new THREE.BufferGeometry(); slG.setAttribute('position', new THREE.BufferAttribute(slP, 3));
  const sky = new THREE.Points(slG, new THREE.PointsMaterial({ size: 3.4, map: glowT, color: 0xffb468, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sky.frustumCulled = false; sky.visible = false; scene.add(sky);
  const slS = []; { const r = rng(5); for (let i = 0; i < SL; i++) { const a = lerp(-2.9, -.25, r()), e = 1.1 + r() * .5; slS.push({ x: Math.cos(a) * RX * e, z: Math.sin(a) * RZ * e, d: r() * 5, v: 1.2 + r() * 1.6, ph: r() * 6 }); } }
  /* the skater */
  const sk = new THREE.Group(), body = new THREE.Group(); sk.add(body); const coatM = new THREE.MeshStandardMaterial({ color: 0x1c2a4a, roughness: .7 }), redM = new THREE.MeshStandardMaterial({ color: 0xb01c2c, roughness: .7 }), skinM = new THREE.MeshStandardMaterial({ color: 0xe8c4a8, roughness: .7 }), bladeM = new THREE.MeshStandardMaterial({ color: 0xdfe6f0, roughness: .2, metalness: .9 });
  const coat = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.34, 0], [.3, .25], [.22, .7], [.2, .86], [0, .9]].map(p => new THREE.Vector2(p[0], p[1])), 14), coatM); coat.position.y = .8; body.add(coat);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), skinM); head.position.y = 1.86; body.add(head); const hat = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8, 0, TAU, 0, Math.PI / 2), redM); hat.position.y = 1.9; body.add(hat); const pom = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff })); pom.position.y = 2.07; body.add(pom);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(.16, .055, 6, 14), redM); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.68; body.add(scarf); const tail = new THREE.Mesh(new THREE.BoxGeometry(.1, .05, .5), redM); tail.position.set(.06, 1.66, .3); body.add(tail);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .2, 1.6, 0); const m = new THREE.Mesh(new THREE.CylinderGeometry(.05, .045, .62, 6), coatM); m.position.y = -.3; a.add(m); body.add(a); return a; });
  const legs = [-1, 1].map(s => { const l = new THREE.Group(); l.position.set(s * .1, .82, 0); const m = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .78, 6), new THREE.MeshStandardMaterial({ color: 0x14141c, roughness: .8 })); m.position.y = -.39; l.add(m); const bt = new THREE.Mesh(new THREE.BoxGeometry(.12, .14, .3), new THREE.MeshStandardMaterial({ color: 0xf0ece4, roughness: .6 })); bt.position.set(0, -.78, .04); l.add(bt); const bl = new THREE.Mesh(new THREE.BoxGeometry(.015, .05, .42), bladeM); bl.position.set(0, -.87, .04); l.add(bl); body.add(l); return l; });
  const skGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: glowT, color: 0x6fb0ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .35, fog: false })); skGlow.rotation.x = -Math.PI / 2; skGlow.position.y = .03; sk.add(skGlow);
  scene.add(sk);
  /* the carving: a bright cut and a wide glow beneath the ice */
  const cut = ribbon(scene, .34, [.9, 1.15, 1.5], [.3, .6, 1.2], 1), under = ribbon(scene, 2.4, [.1, .35, .9], [.06, .2, .7], .28);
  /* lanterns for act I */
  const lantern = () => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.3, .26, .6, 12), new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xff9a40, emissiveIntensity: 1.3, roughness: .6 })); p.position.y = .5; g.add(p);
    for (const y of [.18, .82]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .06, 12), new THREE.MeshStandardMaterial({ color: 0x2a1a10 })); c.position.y = y; g.add(c); }
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffa050, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9, fog: false })); gl.scale.setScalar(3.4); gl.position.y = .55; g.add(gl);
    const rg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: ringTex('rgba(255,200,130,1)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); rg.rotation.x = -Math.PI / 2; rg.position.y = .03; g.add(rg);
    g.visible = false; scene.add(g); return { g, gl, rg }; };
  const lans = [lantern(), lantern()];
  /* marks for acts II and IV, each with an approach ring */
  const mkT = ringTex('rgba(200,235,255,1)'), marks = [];
  for (let i = 0; i < 6; i++) { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: mkT, color: 0xbfe6ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.rotation.x = -Math.PI / 2; g.add(m);
    const ap = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: mkT, color: 0xffe0a0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0 })); ap.rotation.x = -Math.PI / 2; ap.position.y = .01; g.add(ap);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0x9fd8ff, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .6, fog: false })); gl.scale.setScalar(2); gl.position.y = .3; g.add(gl);
    g.position.y = .02; g.visible = false; scene.add(g); marks.push({ g, m, ap, gl }); }
  const GN = 400, gP = new Float32Array(GN * 3), gG = new THREE.BufferGeometry(); gG.setAttribute('position', new THREE.BufferAttribute(gP, 3)); gG.setDrawRange(0, 0);
  const guide = new THREE.Points(gG, new THREE.PointsMaterial({ size: .35, map: glowT, color: 0x7fb8ff, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); guide.frustumCulled = false; scene.add(guide);
  const glint = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(210,225,255,.55)'], [.35, 'rgba(160,190,240,.18)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); glint.rotation.x = -Math.PI / 2; glint.position.y = .006; glint.renderOrder = 2; scene.add(glint);
  Object.assign(S, { ice, glint, crowd, sky, slP, slS, SL, sk, body, arms, legs, skGlow, cut, under, lans, marks, guide, gP, GN, hAt });
  S.onResize = (w, h) => { const a = w / h; S.cam.fov = a < .6 ? 64 : a < .9 ? 56 : 46; S.cam.updateProjectionMatrix(); };
  S.resize(true);
  S.boom = () => { const A = window.CI && window.CI.A; if (A && A.ac && A.on) kit.kick(A, A.ac.currentTime + .05, .2); };
  runLoop(IDX, S, () => CUR);
  wirePointer(document.querySelector('#c'), { down: (x, y) => CUR && CUR.pdown(x, y), move: (x, y, d) => CUR && CUR.pmove(x, y, d), up: (x, y) => CUR && CUR.pup(x, y) });
  window.__lakS = S;
}

/* the two figures of act II, centred where the skater is */
function figure(k, cx, cz) {
  const o = []; const sx = Math.min(13, RX * .9 - Math.abs(cx)), sz = Math.min(8.5, RZ * .85 - Math.abs(cz));
  for (let i = 0; i < FIGN; i++) { const u = i / FIGN; if (k === 0) { const a = u * TAU; o.push([cx + Math.sin(a) * sx, cz + Math.sin(2 * a) * sz * .9]); } else { const a = u * TAU * 1.75, r = 1 - u * .78; o.push([cx + Math.cos(a) * sx * r, cz + Math.sin(a) * sz * r]); } }
  return o;
}
/* the free skate: a waltzing loop round the lake */
function freeAt(k) { const a = k * .62, r = 1 + .3 * Math.sin(a * 1.5); return [Math.cos(a) * RX * .52 * r, Math.sin(a) * RZ * .55 * r]; }

function make(E, X) {
  if (!S) build();
  const A = X.A, C = makeCoach(E), tch = touch(), G = { is3d: true };
  CUR = G; window.__lakG = G; S.setCard(false);
  W = { act: 0, actT0: 0, down: 0, tx: 0, tz: 0, px: null, py: null, x: 0, z: RZ * .45, vx: 0, vz: -1, head: Math.PI, spd: 0, air: 0, airD: .8, path: [], segI: 0, lastP: null, gap: 0,
    lan: 0, lanP: null, lanN: null, fig: 0, figK: 0, figP: null, figT: 0, figHit: 0, figMiss: 0, tricks: 0, spins: 0, leaps: 0, acc: 0, accT: 0, prevH: Math.PI, spinVis: 0, cheer: 0,
    free: 0, freeHit: 0, freePerf: 0, freeK: 0, freeB0: 0, outro: -1, firstMove: 0, bt: 0, mb: null, skateT: 0, strideT: 0, cx: 0, cz: RZ * .45, botMode: 0, botT: 0, botC: null, tapT0: 0, tapX: 0, tapY: 0, ign: -1, slT: -1, live: null };
  S.cut.reset(); S.under.reset();
  window.__lakDbg = () => JSON.stringify({ x: +W.x.toFixed(1), z: +W.z.toFixed(1), spd: +W.spd.toFixed(1), air: +W.air.toFixed(2), acc: +W.acc.toFixed(2), bm: W.botMode, bc: W.botC, tk: W.tricks, sp: W.spins, lp: W.leaps });
  const sfx = () => A.ac && A.on ? A.ac.currentTime : 0, scale = () => +window.__i3dScale || 1, toE = (px, py) => [(px - E.W / 2) / E.k, (py - E.H / 2) / E.k];
  const spb = () => 60 / 96;
  const beatPh = () => { if (A.ac && A.on && W.mb && !window.__lakBot) return W.mb.n + (A.ac.currentTime - W.mb.at) / W.mb.spb; return W.bt / spb(); };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const ground = (px, py) => { ndc.set(px / S.W * 2 - 1, -(py / S.H * 2 - 1)); ray.setFromCamera(ndc, S.cam); const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -.02) return null; const t = -o.y / d.y; return [o.x + d.x * t, o.z + d.z * t]; };
  const popAt = (x, z, s, col = '#cfe8ff', big = false) => { const [px, py] = S.project(x, 1.6, z); const [ex, ey] = toE(px, py); E.pop(s, ex, ey, col, big); };

  G.pdown = (x, y) => { if (!G.live()) return; W.down = 1; W.px = x; W.py = y; W.tapT0 = performance.now(); W.tapX = x; W.tapY = y; if (!W.firstMove) { W.firstMove = E.t; C.clear(/finger|Press/i); } };
  G.pmove = (x, y) => { if (!G.live()) return; W.px = x; W.py = y; };
  G.pup = (x, y) => { W.down = 0; if (G.live() && performance.now() - W.tapT0 < 240 && Math.hypot(x - W.tapX, y - W.tapY) < 16) G.tap(); };
  G.key = () => {};
  G.live = () => CUR === G && E.mode === 'play' && (E.G === G || E.G === G.proxy);
  G.tap = () => {
    if (W.act !== 2 || W.outro > 0) return;
    if (W.air > 0) return; if (W.spd < 4.2) { C.say('Build up speed first, then tap to leap.', 2.4); return; }
    W.air = .001; W.airD = .75 + W.spd * .02; if (A.ac && A.on) { kit.hat(A, sfx(), .5, 1); kit.bell(A, ROOT + 19, sfx(), .2); }
  };

  /* targets */
  const placeLantern = () => { const r = Math.random; for (let k = 0; k < 40; k++) { const a = r() * TAU, e = .2 + r() * .55, x = Math.cos(a) * RX * Math.sqrt(e), z = Math.sin(a) * RZ * Math.sqrt(e); if (Math.hypot(x - W.x, z - W.z) > 11 && Math.hypot(x - W.x, z - W.z) < 26) return [x, z]; } return [-W.x * .5, -W.z * .5]; };
  const setFigure = k => { W.figK = k; W.fig = 0; W.figT = E.t; const cx = cl(W.x * .3, -6, 6), cz = cl(W.z * .3, -4, 4); W.figP = figure(k, cx, cz); const P = S.gP; let n = 0; const N = Math.min(S.GN, FIGN * 12);
    for (let i = 0; i < N; i++) { const u = i / N * FIGN, a = Math.floor(u), f = u - a, p0 = W.figP[a % FIGN], p1 = W.figP[(a + 1) % FIGN]; if (k === 1 && a >= FIGN - 1) break; P[n * 3] = lerp(p0[0], p1[0], f); P[n * 3 + 1] = .05; P[n * 3 + 2] = lerp(p0[1], p1[1], f); n++; }
    S.guide.geometry.setDrawRange(0, n); S.guide.geometry.attributes.position.needsUpdate = true; };

  G.act = n => {
    W.act = n; W.actT0 = E.t; C.clear(); S.lans.forEach(l => l.g.visible = false); S.marks.forEach(m => m.g.visible = false); S.guide.geometry.setDrawRange(0, 0);
    if (n === 0) { W.lan = 0; W.lanP = placeLantern(); W.lanN = null; }
    if (n === 1) setFigure(0);
    if (n === 3) { W.freeK = 0; W.free = 0; W.freeB0 = Math.ceil(beatPh() / BPB) * BPB + BPB * 2; const s = freeAt(0); W.freeOff = [0, 0]; void s; }
    if (E.mode !== 'play') return;
    C.say(['The skater follows your finger. Glide through each lantern on the ice.', 'Trace the figure, mark by mark. Whatever you cut into the ice stays.', 'Skate a full circle to spin. At speed, tap to leap. The shore is watching.', 'The waltz. Each mark lights on its beat. Meet it in time.'][n], 6, 1, 2.2);
    E.hint(['Glide through the lanterns.', 'Skate the figure mark by mark.', 'Circle to spin, tap at speed to leap.', 'Meet each mark on its beat.'][n]);
  };

  /* music: a waltz in E, three to a bar */
  G.music = (n, dt, spbv) => {
    if (!A.ac) return; const t = A.ac.currentTime + dt; W.mb = { n, at: t, spb: spbv }; if (E.mode === 'reveal') { revealMusic(n, t, spbv); return; } if (E.mode !== 'play' && E.mode !== 'intro') return;
    const b3 = n % 3, bar = Math.floor(n / 3), act = W.act, [cr, mi] = CH[bar % 4], root = ROOT + cr, tri = [root, root + (mi ? 3 : 4), root + 7], mv = cl(W.spd / MAXV);
    try {
      if (b3 === 0) { kit.bass(A, root - 24, t, spbv * 2.8, .65); kit.choir(A, tri.map(m => m - 12), t, spbv * 2.9, .2 + .25 * mv); }
      else kit.organ(A, tri, t, spbv * .8, .22 + .1 * mv);
      if (act >= 1) { const mel = [12, 16, 19, 16, 14, 11, 12, 7][(bar * 3 + b3) % 8]; if (b3 !== 2 || act === 3) kit.glock(A, root + mel, t, .18 + .2 * mv); }
      if (act === 2) { if (b3 === 0) kit.kick(A, t, .3); kit.sleigh(A, t, .5); }
      if (act === 3) { if (b3 === 0) { kit.kick(A, t, .45); if (bar % 4 === 0) kit.crash(A, t, .2); } else kit.hat(A, t, .3); kit.bell(A, tri[b3] + 12, t, .14); }
    } catch (e) { if (!G.merr) { G.merr = 1; console.error(e); } }
  };
  let rv0 = -1; function revealMusic(n, t, spbv) { if (rv0 < 0) { rv0 = n; kit.choir(A, [64, 68, 71, 76], t, spbv * 6, .8); } const r = n - rv0, mel = [12, 16, 19, 24, 23, 19, 16, 14, 12]; if (r < 54) { kit.glock(A, 64 + mel[r % 9], t, .4); if (r % 3 === 0) kit.organ(A, [52, 59, 64], t, spbv * 3, .45); } }

  /* bot: where it wants to go */
  function botTarget(t) {
    const act = W.act;
    if (act === 0 && W.lanP) return W.lanP;
    if (act === 1 && W.figP) return W.figP[Math.min(W.fig, FIGN - 1)];
    if (act === 2) {
      if (W.botMode === 0) { if (!W.botC) { const nx = Math.cos(W.head), nz = -Math.sin(W.head); W.botC = [cl(W.x + nx * 4.5, -RX * .6, RX * .6), cl(W.z + nz * 4.5, -RZ * .55, RZ * .55)]; } const a = Math.atan2(W.z - W.botC[1], W.x - W.botC[0]) + .9; return [W.botC[0] + Math.cos(a) * 4.5, W.botC[1] + Math.sin(a) * 4.5]; }
      if (!W.botDir) { const dl = Math.hypot(W.x, W.z); W.botDir = dl > 3 ? [-W.x / dl, -W.z / dl] : [Math.sin(W.head), Math.cos(W.head)]; } const a = Math.atan2(W.botDir[1], W.botDir[0]); if (W.spd > 6 && t - W.botT > .8 && W.air === 0) { G.tap(); W.botT = t + 99; } return [W.x + Math.cos(a) * 10, W.z + Math.sin(a) * 10];
    }
    if (act === 3) { const p = freeAt(W.freeK); return p; }
    return [0, 0];
  }

  G.update = dt0 => {
    if (E.mode !== 'play') return; const dt = Math.min(.1, dt0 * scale()), t = E.t, act = W.act; W.bt += dt;
    const bot = !!window.__lakBot;
    /* steering */
    let tgt = null, want = null;
    if (bot) { tgt = botTarget(t); W.down = 1; if (!W.firstMove) W.firstMove = t; if (act === 3) { const due = (W.freeB0 + W.freeK * BPB - beatPh()) * spb(), d = Math.hypot(tgt[0] - W.x, tgt[1] - W.z); want = cl(d / Math.max(.25, due), 2, MAXV); } }
    else if (W.down && W.px != null) tgt = ground(W.px, W.py);
    if (W.outro > 0) tgt = null;
    if (tgt && W.down) { const dx = tgt[0] - W.x, dz = tgt[1] - W.z, d = Math.hypot(dx, dz); if (d > .6) { const sp = want || Math.min(MAXV, d * 1.5 + 2.5), k = Math.min(1, dt * (W.air > 0 ? .4 : 2.4)); W.vx += (dx / d * sp - W.vx) * k; W.vz += (dz / d * sp - W.vz) * k; } }
    else { const f = Math.max(0, 1 - dt * (W.outro > 0 ? .9 : .28)); W.vx *= f; W.vz *= f; }
    W.x += W.vx * dt; W.z += W.vz * dt; const e = ell(W.x, W.z);
    if (e > .9) { const nx = W.x / (RX * RX), nz = W.z / (RZ * RZ), nl = Math.hypot(nx, nz), ux = nx / nl, uz = nz / nl, vn = W.vx * ux + W.vz * uz; if (vn > 0) { W.vx -= vn * ux * 1.6; W.vz -= vn * uz * 1.6; if (vn > 3) S.burst(W.x, .2, W.z, 0xdff0ff, 20, 3, { life: .6, size: .3, up: 1 }); } const s = Math.sqrt(.9 / e); W.x *= s; W.z *= s; }
    W.spd = Math.hypot(W.vx, W.vz); if (W.spd > .4) { const h = Math.atan2(W.vx, W.vz); let dh = h - W.prevH; while (dh > Math.PI) dh -= TAU; while (dh < -Math.PI) dh += TAU; W.prevH = h; W.head = h; W.turn = dh / Math.max(dt, 1e-3);
      if (act === 2 && W.air === 0 && W.spd > 2.5) { if (Math.sign(dh) !== Math.sign(W.acc) && Math.abs(W.acc) > 1.2) W.acc = 0; if (W.acc === 0) W.accT = t; W.acc += dh; if (t - W.accT > 5.5) { W.acc = dh; W.accT = t; }
        if (Math.abs(W.acc) >= TAU) { W.acc = 0; W.spins++; W.tricks++; W.spinVis = 1; W.cheer = 1; E.hit(300); popAt(W.x, W.z, W.tricks >= TRICKS ? 'Spin! The shore roars' : 'Spin!', '#cfe8ff', true); S.burst(W.x, .6, W.z, 0xbfe6ff, 60, 4, { life: .9, size: .4, white: 1 }); if (A.ac && A.on) kit.great(A, sfx(), ROOT - 12 + [0, 4, 7, 12][W.spins % 4], .45); if (bot) { W.botMode = 1; W.botT = t; W.botDir = null; } } } }
    /* the leap */
    if (W.air > 0) { W.air += dt; if (W.air >= W.airD) { W.air = 0; W.gap = 1; W.leaps++; W.tricks++; W.cheer = 1; E.hit(260); popAt(W.x, W.z, 'Leap!', '#ffe7b0', true); S.burst(W.x, .15, W.z, 0xe8f4ff, 50, 4, { life: .7, size: .32, up: 1 }); if (A.ac && A.on) { kit.snare(A, sfx(), .25); kit.great(A, sfx(), ROOT - 5, .4); } if (bot) { W.botMode = 0; W.botC = null; } } }
    /* carving */
    if (W.air === 0) { if (!W.lastP) W.lastP = [W.x, W.z, t]; const lp = W.lastP, d = Math.hypot(W.x - lp[0], W.z - lp[1]); if (d > .35) { if (!W.gap) { S.cut.add(lp[0], lp[1], W.x, W.z, lp[2], t, W.segI); S.under.add(lp[0], lp[1], W.x, W.z, lp[2], t, W.segI); W.segI++; } W.path.push([W.x, W.z, W.gap ? 1 : 0]); W.gap = 0; W.lastP = [W.x, W.z, t]; } }
    else W.lastP = null;
    /* small steady rewards for skating well */
    if (W.spd > 3.5 && W.outro < 0) { W.skateT += dt; if (W.skateT > 1.8) { W.skateT = 0; E.hit(20); } }
    W.strideT += dt * (1 + W.spd * .5); if (W.spd > 2 && W.air === 0 && Math.floor(W.strideT / 2.2) !== W.lastStride) { W.lastStride = Math.floor(W.strideT / 2.2); if (A.ac && A.on) kit.hat(A, sfx(), .12 + W.spd * .02, 1); }
    if (Math.abs(W.turn || 0) * W.spd > 14 && W.air === 0 && Math.random() < dt * 20) S.burst(W.x, .1, W.z, 0xe8f4ff, 3, 2.2, { life: .5, size: .22, up: 1 });
    /* act I: lanterns */
    if (act === 0 && W.lanP) { if (Math.hypot(W.x - W.lanP[0], W.z - W.lanP[1]) < 1.7) { W.lan++; E.hit(150); popAt(W.lanP[0], W.lanP[1], W.lan >= LANTERNS ? 'Every lantern!' : W.lan + ' / ' + LANTERNS, '#ffd9a0', W.lan >= LANTERNS); S.burst(W.lanP[0], .8, W.lanP[1], 0xffb060, 40, 3.5, { life: .9, size: .4, up: 1 }); if (A.ac && A.on) kit.bell(A, ROOT + 12 + [0, 4, 7, 11, 12, 16][W.lan % 6], sfx(), .35);
        E.set(cl(W.lan / LANTERNS)); W.lanP = W.lan < LANTERNS ? placeLantern() : null; } }
    /* act II: figures */
    if (act === 1 && W.figP) { const m = W.figP[W.fig]; if (Math.hypot(W.x - m[0], W.z - m[1]) < 1.8) { W.figHit++; E.hit(110); S.burst(m[0], .3, m[1], 0xbfe6ff, 24, 2.5, { life: .6, size: .32 }); if (A.ac && A.on) kit.glock(A, ROOT + 12 + [0, 2, 4, 7, 9, 12, 14][W.fig % 7], sfx(), .35); W.fig++; W.figT = t; }
      else if (t - W.figT > 9) { W.figMiss++; E.miss(); W.fig++; W.figT = t; }
      if (W.fig >= FIGN) { if (W.figK === 0) { popAt(W.x, W.z, 'A figure of eight', '#cfe8ff', true); setFigure(1); } else { popAt(W.x, W.z, 'The spiral', '#cfe8ff', true); W.figP = null; S.guide.geometry.setDrawRange(0, 0); } }
      E.set(cl((W.figK * FIGN + (W.figP ? W.fig : FIGN)) / (FIGN * 2))); }
    /* act III: tricks */
    if (act === 2) { E.set(cl(W.tricks / TRICKS)); if (t - W.actT0 > 14 && W.tricks === 0 && t - (W.nag || 0) > 9) { W.nag = t; C.say('Hold your finger to one side of the skater and keep it there: a tight circle makes a spin.', 4); } }
    /* act IV: the free skate */
    if (act === 3 && W.outro < 0) { const ph = beatPh(), due = W.freeB0 + W.freeK * BPB, dtb = (ph - due) * spb(), p = freeAt(W.freeK), d = Math.hypot(W.x - p[0], W.z - p[1]);
      if (d < 2 && dtb > -1.0) { const pf = Math.abs(dtb) < .3; W.freeHit++; if (pf) W.freePerf++; E.hit(pf ? 260 : 140); popAt(p[0], p[1], pf ? 'Perfect' : dtb < 0 ? 'Early' : 'Late', pf ? '#ffe7b0' : '#cfe8ff', pf); S.burst(p[0], .4, p[1], pf ? 0xffd890 : 0xbfe6ff, pf ? 50 : 26, 3, { life: .8, size: .36, up: 1 }); if (A.ac && A.on) kit.bell(A, ROOT + 12 + [0, 4, 7, 12, 11, 7][W.freeK % 6], sfx(), .35); W.freeK++; }
      else if (dtb > .55) { E.miss(); popAt(p[0], p[1], 'Missed the beat', '#9fb0c8'); W.freeK++; }
      W.free = W.freeK; E.set(cl(W.free / FREE) * .85);
      if (W.free >= FREE) { W.outro = t; W.ign = 0; C.clear(); E.flash = .5; S.guide.geometry.setDrawRange(0, 0); if (A.ac && A.on) { kit.crash(A, sfx(), 1); kit.choir(A, [64, 68, 71, 76, 80], sfx(), 8, 1); kit.riser(A, sfx(), 2.5, .6); } E.banner('Written in the Ice', 'everything you skated, lit from beneath', 3.8); } }
    if (W.outro > 0) { const v = t - W.outro; W.ign = cl(v / 5); E.set(.85 + .15 * cl(v / 8)); if (v > 3 && W.slT < 0) W.slT = t; if (v > 2.5 && Math.random() < dt * 1.2) S.firework(rnd(-30, 30), rnd(24, 40), -rnd(30, 60), [0xbfe6ff, 0xffd890, 0xffffff, 0xff9ab0][Math.random() * 4 | 0], 4); }
    if (!W.firstMove && t - W.actT0 > 4 && C.n === 0 && act === 0) C.say(tch ? 'Put your finger on the ice where you want to go.' : 'Press on the ice where you want to go.', 3);
  };

  /* 2D overlay */
  G.draw = g => {
    if (E.mode !== 'play' || W.outro > 0) { C.draw(g, .2); return; } const t = E.t;
    let fp = null; if (W.act === 0 && W.lanP) fp = W.lanP; if (W.act === 1 && W.figP) fp = W.figP[W.fig]; if (W.act === 3) fp = freeAt(W.freeK);
    if (fp && (!W.firstMove || (!W.down && t - W.actT0 < 9 && W.act < 2))) { const [px, py] = S.project(fp[0], 0, fp[1]); drawFinger(g, E, px, py, 1, t, W.act === 0 ? 'SKATE HERE' : 'NEXT MARK'); }
    if (W.act === 2) { g.font = '600 26px Cinzel,serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(207,232,255,.9)'; g.fillText('TRICKS ' + W.tricks + ' / ' + TRICKS + '   ·   SPINS ' + W.spins + '   LEAPS ' + W.leaps, 0, (S.H * .8 - E.H / 2) / E.k);
      if (Math.abs(W.acc) > .5) { const [px, py] = S.project(W.x, 2.6, W.z), [ex, ey] = toE(px, py); g.strokeStyle = 'rgba(207,232,255,.8)'; g.lineWidth = 5; g.beginPath(); g.arc(ex, ey, 34, -Math.PI / 2, -Math.PI / 2 + TAU * cl(Math.abs(W.acc) / TAU)); g.stroke(); } }
    if (W.act === 2 && W.spd > 4.2 && W.air === 0 && W.leaps < 2 && t - W.actT0 > 6) { const [px, py] = S.project(W.x, 3, W.z), [ex, ey] = toE(px, py); g.font = '700 18px Cinzel,serif'; g.fillStyle = hexA('#ffe7b0', .6 + .4 * Math.sin(t * 8)); g.textAlign = 'center'; g.fillText('TAP TO LEAP', ex, ey - 30); }
    C.draw(g, .62);
  };

  G.rec = () => { const P = W.path, step = Math.max(1, Math.ceil(P.length / 520)), p = []; for (let i = 0; i < P.length; i += step) { let gp = 0; for (let j = i; j < Math.min(P.length, i + step); j++) gp |= P[j][2]; p.push(gp ? [Math.round(P[i][0] * 10), Math.round(P[i][1] * 10), 1] : [Math.round(P[i][0] * 10), Math.round(P[i][1] * 10)]); }
    if (p.length < 20) { for (let i = 0; i < 300; i++) { const u = i / 300 * TAU * 2; p.push([Math.round(Math.sin(u) * 200), Math.round(Math.sin(2 * u) * 120)]); } }
    const r = { v: 3, p, ln: W.lan, fg: W.figHit, tk: W.tricks, sp: W.spins, lp: W.leaps, fr: W.freeHit, pf: W.freePerf, seed: E.seed }; W.live = r; return r; };

  /* rebuild the carving from a record, smoothed */
  function setPath(rec) {
    S.cut.reset(); S.under.reset(); const P = rec.p || []; let runs = [], cur = [];
    for (const q of P) { if (q[2] && cur.length) { runs.push(cur); cur = []; } cur.push([q[0] / 10, q[1] / 10]); } if (cur.length) runs.push(cur);
    let idx = 0; for (const r of runs) { if (r.length < 2) continue; let prev = null; for (let i = 0; i < r.length - 1; i++) { const p0 = r[Math.max(0, i - 1)], p1 = r[i], p2 = r[i + 1], p3 = r[Math.min(r.length - 1, i + 2)];
      for (let s = 0; s < 4; s++) { const u = s / 4, u2 = u * u, u3 = u2 * u, f = (a, b, c, d) => .5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3), x = f(p0[0], p1[0], p2[0], p3[0]), z = f(p0[1], p1[1], p2[1], p3[1]);
        if (prev) { S.cut.add(prev[0], prev[1], x, z, -99, -99, idx); S.under.add(prev[0], prev[1], x, z, -99, -99, idx); idx++; } prev = [x, z]; } } }
    return idx;
  }
  let cardRec = null;
  G.card = (c, w, h, rec, t) => {
    if (E.mode !== 'reveal' || !S) return false;
    S.setCard(true, 600, 800); if (cardRec !== rec) { cardRec = rec; W.cardN = setPath(rec); }
    const dt = Math.min(.05, Math.max(.001, (performance.now() - (W.cardLast || performance.now())) / 1000)); W.cardLast = performance.now(); S.tick(dt);
    const ig = (t * .12) % 1.4; [S.cut, S.under].forEach(r => { r.m.uniforms.glow.value = .55 + .15 * Math.sin(t * 1.3); r.m.uniforms.tot.value = W.cardN; r.m.uniforms.ign.value = ig < 1 ? ig : -1; });
    S.lans.forEach(l => l.g.visible = false); S.marks.forEach(m => m.g.visible = false); S.guide.visible = false; S.sky.visible = false; S.glint.visible = false;
    S.sk.position.set(0, 0, RZ * .3); S.body.rotation.set(0, Math.sin(t * .5) * .4, 0); S.skGlow.material.opacity = .5;
    S.crowd.forEach(q => { q.g.position.y = q.y0 + Math.abs(Math.sin(t * 2 + q.ph)) * .05; });
    const cam = S.cam; cam.fov = 52; cam.aspect = .75; cam.up.set(0, 0, -1); cam.position.set(Math.sin(t * .1) * 3, 64, 30); cam.lookAt(0, 0, 1.5); cam.updateProjectionMatrix();
    S.comp.render(dt); cam.up.set(0, 1, 0); c.drawImage(S.cv, 0, 0, 600, 800, 0, 0, w, w * 800 / 600); return true;
  };
  G.gl = () => !(E.mode === 'reveal' && S.card);

  /* ---------- per-frame 3D ---------- */
  let last = performance.now();
  G.render = () => {
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S.card) { S.setCard(false); cardRec = null; S.guide.visible = true; S.glint.visible = true; S.cut.reset(); S.under.reset(); }
    S.resize(false); S.perf(dt); S.tick(dt); const t = S.U.time.value, play = E.mode === 'play', act = W.act;
    /* camera: high and behind, following the skater; in the finale it rises over the lake */
    const cam = S.cam, intro = E.mode !== 'play' ? 1 : 0, fin = W.outro > 0 ? ease(cl((E.t - W.outro) / 4)) : 0;
    W.cx = lerp(W.cx, W.x * .8, Math.min(1, dt * 2)); W.cz = lerp(W.cz, W.z * .8, Math.min(1, dt * 2));
    if (intro) { const a = t * .08; cam.position.set(Math.sin(a) * 30, 22, 30 + Math.cos(a) * 6); cam.lookAt(0, 0, -2); }
    else { const zm = W.spinVis * 2; cam.position.set(lerp(W.cx, 0, fin), lerp(15 - zm, 58, fin), lerp(W.cz + 13 - zm, 26, fin)); cam.lookAt(lerp(W.cx, 0, fin), 0, lerp(W.cz - 2.5, 0, fin)); }
    cam.updateMatrixWorld();
    { const mx = -140, mz = -320, cx = cam.position.x, cz = cam.position.z, dl = Math.hypot(mx - cx, mz - cz), ux = (mx - cx) / dl, uz = (mz - cz) / dl, D = cam.position.y * 1.6; S.glint.position.set(cx + ux * D, .006, cz + uz * D); S.glint.rotation.z = -Math.atan2(ux, -uz); S.glint.scale.set(5, cam.position.y * 2.2, 1); }
    /* skater */
    const ay = W.air > 0 ? Math.sin(Math.PI * W.air / W.airD) * 1.5 : 0; S.sk.position.set(W.x, ay, W.z); S.sk.rotation.y = W.head;
    W.spinVis = Math.max(0, W.spinVis - dt * .9); const lean = cl(-(W.turn || 0) * W.spd * .02, -.5, .5); S.body.rotation.z = lerp(S.body.rotation.z, lean, dt * 5); S.body.rotation.x = lerp(S.body.rotation.x, .12 + W.spd * .02, dt * 4); S.body.rotation.y = W.spinVis > 0 ? (1 - W.spinVis) * TAU * 2 : 0;
    const st = Math.sin(W.strideT * 2.6) * cl(W.spd / 5) * (W.air > 0 ? 0 : 1); S.legs[0].rotation.z = st * .35 - (W.air > 0 ? .3 : 0); S.legs[1].rotation.z = st * .35 + (W.air > 0 ? .3 : 0); S.legs[0].rotation.x = W.air > 0 ? -.6 : 0; S.legs[1].rotation.x = W.air > 0 ? -.3 : 0;
    S.arms[0].rotation.z = -.9 - st * .2 - W.spinVis * .5; S.arms[1].rotation.z = .9 - st * .2 + W.spinVis * .5; S.skGlow.material.opacity = .25 + .25 * cl(W.spd / MAXV);
    /* the carving */
    const ig = W.ign; [S.cut, S.under].forEach(r => { r.m.uniforms.glow.value = W.outro > 0 ? ease(ig) * 1.1 : 0; r.m.uniforms.tot.value = Math.max(1, W.segI); r.m.uniforms.ign.value = W.outro > 0 && ig < 1 ? ig : -1; });
    /* lanterns */
    S.lans[0].g.visible = play && act === 0 && !!W.lanP; if (W.lanP) { S.lans[0].g.position.set(W.lanP[0], Math.sin(t * 2) * .05, W.lanP[1]); S.lans[0].rg.scale.setScalar(1 + .15 * Math.sin(t * 4)); S.lans[0].rg.material.opacity = .6 + .3 * Math.sin(t * 4); }
    S.lans[1].g.visible = false;
    /* marks */
    S.marks.forEach(m => m.g.visible = false);
    if (play && act === 1 && W.figP) for (let i = 0; i < 3 && W.fig + i < FIGN; i++) { const m = S.marks[i], p = W.figP[W.fig + i]; m.g.visible = true; m.g.position.set(p[0], .02, p[1]); const a = i === 0 ? 1 : .35 / i; m.m.material.opacity = a * (.75 + .25 * Math.sin(t * 5)); m.gl.material.opacity = a * .7; m.ap.material.opacity = 0; m.g.scale.setScalar(i === 0 ? 1 + .1 * Math.sin(t * 5) : .75); }
    if (play && act === 3 && W.outro < 0) { const ph = beatPh(); for (let i = 0; i < 3 && W.freeK + i < FREE; i++) { const m = S.marks[i], p = freeAt(W.freeK + i), due = W.freeB0 + (W.freeK + i) * BPB, lead = (due - ph) * spb(); m.g.visible = true; m.g.position.set(p[0], .02, p[1]); m.g.scale.setScalar(1);
      const lit = lead < 1; m.m.material.color.setHex(lit ? 0xffe6b0 : 0x9fc8ff); m.m.material.opacity = (i === 0 ? 1 : .4) * (lit ? 1 : .6); m.gl.material.opacity = lit ? .9 : .3; m.ap.material.opacity = lead < 3 && lead > -.5 ? cl(1 - lead / 3) * .9 : 0; m.ap.scale.setScalar(1 + Math.max(0, lead) * 1.1); } }
    /* the shore: cheers, then lanterns let go */
    W.cheer = Math.max(0, W.cheer - dt * .8); S.crowd.forEach((q, i) => { const j = W.cheer > 0 ? Math.abs(Math.sin(t * 9 + q.ph)) * .25 * W.cheer : Math.sin(t * 1.5 + q.ph) * .02; q.g.position.y = q.y0 + j; const gone = W.slT > 0; q.ln.visible = q.lc.visible = !gone; q.ln.material.opacity = .7 + .3 * Math.sin(t * 3 + i); });
    if (W.slT > 0) { S.sky.visible = true; const v = E.t - W.slT, P = S.slP; S.slS.forEach((q, i) => { const u = Math.max(0, v - q.d * .6); P[i * 3] = q.x + Math.sin(u * .7 + q.ph) * u * .25; P[i * 3 + 1] = S.hAt(q.x, q.z) + 1.8 + u * q.v; P[i * 3 + 2] = q.z - u * .4; }); S.sky.geometry.attributes.position.needsUpdate = true; } else S.sky.visible = false;
    S.comp.render(dt);
  };
  G.title = rec => nameOf(rec, E.seed);
  return G;
}

const NOUN = ['Lines', 'Figures', 'Script', 'Waltz', 'Hand', 'Signature'];
export function nameOf(rec, seed) {
  const r = rng(((seed || rec.seed || 9) ^ 0x1ce) >>> 0), pick = a => a[Math.floor(r() * a.length)];
  const T = [() => 'The ' + pick(NOUN) + ' Under the Frozen Lake', () => 'A Waltz Cut Into Black Ice', () => 'What the Blades Wrote, ' + (rec.fr || 0) + ' Beats'];
  if ((rec.lp || 0) >= 4) T.push(() => 'The Leaping Skater\'s ' + pick(NOUN));
  if ((rec.sp || 0) >= 5) T.push(() => 'Spirals Under the Ice');
  if ((rec.pf || 0) >= 16) T.push(() => 'The Perfect Waltz of the Frozen Lake');
  if ((rec.fg || 0) >= 26) T.push(() => 'The Figure of Eight, Lit From Beneath');
  return pick(T)();
}

window.I3D = window.I3D || {}; window.I3D[9] = { ok: webgl(), make, nameOf };

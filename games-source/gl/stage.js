/* Christmas Islands · shared 3D stage. Bundled with three.js into src/gl.bundle.js (see package.json "bundle"). */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
function soft() { const s = document.createElement('canvas'); s.width = s.height = 64; const x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(s); t.colorSpace = THREE.SRGBColorSpace; return t; }
let okCache = null;
window.CI3 = {
  THREE,
  ok() { if (okCache == null) { try { const c = document.createElement('canvas'); okCache = !!(c.getContext('webgl2')); } catch (e) { okCache = false; } } return okCache; },
  /* o: { sky:[top,mid,low], moon:[x,y,z], bloom, exposure, snow } */
  stage(o = {}) {
    const sky = o.sky || ['#02040e', '#0a1640', '#27468c'], cv = document.createElement('canvas'); cv.id = 'gl'; document.body.insertBefore(cv, document.body.firstChild);
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = o.exposure || 1.34;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, 1, 1, 4000), tex = soft(), low = new THREE.Color(sky[2]);
    scene.fog = new THREE.FogExp2(low.clone().multiplyScalar(.45), .0017);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2400, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(sky[0]) }, b: { value: new THREE.Color(sky[1]) }, c: { value: low } },
      vertexShader: 'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform vec3 a,b,c;varying float y;void main(){float t=clamp(y,0.,1.);vec3 col=mix(c,b,smoothstep(0.,.25,t));col=mix(col,a,smoothstep(.18,.75,t));gl_FragColor=vec4(col,1.);}' })); const skyG = new THREE.Group(); scene.add(skyG); skyG.add(dome);
    const sp = []; for (let i = 0; i < 1500; i++) { const u = Math.random() * Math.PI * 2, v = Math.acos(Math.random() * .97 + .02); sp.push(Math.sin(v) * Math.cos(u) * 2200, Math.cos(v) * 2200, Math.sin(v) * Math.sin(u) * 2200); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); skyG.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.1, sizeAttenuation: false, fog: false, transparent: true, opacity: .9, depthWrite: false })));
    const L = new THREE.Vector3(...(o.moon || [-.5, .15, -.75])).normalize(), mc = new THREE.Color(o.moonc || '#fff1cf');
    const halo = (col, sc, op = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(sc); return s; };
    const m1 = halo(mc, 260, 1), m2 = halo(mc, 900, .3); m1.position.copy(L).multiplyScalar(2000); m2.position.copy(m1.position); skyG.add(m1, m2);
    /* low mist on the water and the odd shooting star */
    const mistG = new THREE.Group(); scene.add(mistG); const mistC = low.clone().lerp(new THREE.Color(0xffffff), .25); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + Math.random(), d = 380 + Math.random() * 380, s = halo(mistC, 220 + Math.random() * 160, .05 + Math.random() * .04); s.position.set(Math.cos(a) * d, 12 + Math.random() * 18, Math.sin(a) * d); s.userData.a = a; s.userData.d = d; mistG.add(s); }
    const shoot = halo(0xffffff, 1, 0); shoot.scale.set(150, 2.6, 1); skyG.add(shoot); let shT = 5 + Math.random() * 6, shL = 0; const shV = new THREE.Vector3();
    /* the moon is split in two: half of it casts shadows from a little higher, half is plain fill, so shadows never go black */
    const LI = o.lightI || 2.6, Ls = new THREE.Vector3(L.x, Math.max(L.y, .46), L.z).normalize(), dl = new THREE.DirectionalLight(o.light || 0xc4d4ff, LI * .6), dl2 = new THREE.DirectionalLight(o.light || 0xc4d4ff, LI * .55); dl.position.copy(Ls).multiplyScalar(300); dl2.position.copy(L).multiplyScalar(300); scene.add(dl2);
    /* moon shadows */
    const sAt = new THREE.Vector3(0, 0, 0), sr = o.shadowR || 105; R.shadowMap.enabled = !o.noShadow; R.shadowMap.type = THREE.PCFSoftShadowMap; dl.castShadow = !o.noShadow; Object.assign(dl.shadow.camera, { left: -sr, right: sr, top: sr, bottom: -sr, near: 1, far: 760 }); dl.shadow.mapSize.set(2048, 2048); dl.shadow.bias = -.0006; dl.shadow.normalBias = .9; scene.add(dl.target); const hemi = new THREE.HemisphereLight(o.hemi || 0x5068c8, 0x10142c, o.hemiI || 2.7); scene.add(dl, hemi);
    const seaU = { uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uL: { value: L }, uDeep: { value: new THREE.Color(o.deep || '#04091c') }, uSky: { value: low.clone().multiplyScalar(.8) }, uGl: { value: mc }, uTint: { value: new THREE.Color(0, 0, 0) } };
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShaderMaterial({ uniforms: seaU, fog: false,
      vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `uniform float uT;uniform vec3 uCam,uL,uDeep,uSky,uGl,uTint;varying vec3 vW;
        float h(vec2 p){return sin(dot(p,vec2(.10,.045))+uT*.9)*.5+sin(dot(p,vec2(-.052,.125))-uT*.7)*.5+sin(dot(p,vec2(.23,.21))+uT*1.6)*.25+sin(dot(p,vec2(-.27,.09))+uT*1.2)*.2+sin(dot(p,vec2(.41,-.34))-uT*2.1)*.12+sin(dot(p,vec2(1.1,.72))+uT*3.)*.05;}
        void main(){vec2 p=vW.xz;float e=.7;vec3 n=normalize(vec3(h(p-vec2(e,0.))-h(p+vec2(e,0.)),1.5,h(p-vec2(0.,e))-h(p+vec2(0.,e))));vec3 V=normalize(uCam-vW);float d=length(uCam-vW);n=normalize(mix(vec3(0.,1.,0.),n,exp(-d*.0045)*.9+.1));
        float fr=pow(clamp(1.-dot(n,V),0.,1.),4.);vec3 col=mix(uDeep,uSky,fr*.9);float s=pow(max(dot(reflect(-uL,n),V),0.),110.);col+=uGl*s*1.25;col+=uTint*(fr*.9+.05);
        col=mix(col,uSky*.6,clamp(1.-exp(-d*.0013),0.,1.));gl_FragColor=vec4(col,1.);}` })); sea.rotation.x = -Math.PI / 2; scene.add(sea);
    const NS = o.snow || 2600, pos = new Float32Array(NS * 3), vel = new Float32Array(NS * 3); for (let i = 0; i < NS; i++) pos[i * 3 + 1] = -999;
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: tex, color: 0xffffff, size: 1.7, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); pts.frustumCulled = false; scene.add(pts); let sn = 0;
    const NK = 1100, kp = new Float32Array(NK * 3), kc = new Float32Array(NK * 3), kv = new Float32Array(NK * 3), kb = new Float32Array(NK * 3), kl = new Float32Array(NK), km = new Float32Array(NK), kg = new Float32Array(NK); for (let i = 0; i < NK; i++) kp[i * 3 + 1] = -999;
    const kgeo = new THREE.BufferGeometry(); kgeo.setAttribute('position', new THREE.BufferAttribute(kp, 3)); kgeo.setAttribute('color', new THREE.BufferAttribute(kc, 3));
    const kpts = new THREE.Points(kgeo, new THREE.PointsMaterial({ map: tex, vertexColors: true, size: o.spark || 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); kpts.frustumCulled = false; scene.add(kpts); let kn = 0; const ccache = {}, cc = c => ccache[c] || (ccache[c] = new THREE.Color(c));
    const DESK = !/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && (navigator.maxTouchPoints || 0) < 2; const comp = new EffectComposer(R, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: DESK ? 4 : 0 })); comp.addPass(new RenderPass(scene, cam)); const bp = new UnrealBloomPass(new THREE.Vector2(256, 256), o.bloom || .7, .8, o.thresh || .86); comp.addPass(bp); comp.addPass(new OutputPass());
    /* the grade: lens fringe, vignette, cool shadows and warm lights, grain */
    const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D tDiffuse;uniform float t;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 u=vUv,c=u-.5;float r2=dot(c,c);vec3 col=vec3(texture2D(tDiffuse,u+c*r2*.004).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*r2*.004).b);col*=1.-r2*.8;float l=dot(col,vec3(.299,.587,.114));col=mix(col,col*vec3(1.07,1.,.93),smoothstep(.45,1.,l)*.6);col=mix(col,col*vec3(.93,.98,1.09),(1.-smoothstep(0.,.4,l))*.5);col=mix(vec3(l),col,1.12);col+=(hh(u*vec2(1920.,1080.)+fract(t)*7.)-.5)*.028;gl_FragColor=vec4(max(col,0.),1.);}' }); comp.addPass(grade);
    let ql = 0, fa = 0, fn = 0, warm = 0, lastNow = 0, mark = 0, avgMs = 16, ups = 0;
    /* four steps: full (shadows, edge smoothing), medium, low, lowest. A slow device walks down within a second or two and never back up. */
    const bps = bp.setSize.bind(bp); bp.setSize = (w, h) => bps(w * (ql >= 2 ? .4 : .5), h * (ql >= 2 ? .4 : .5));
    const shadowsOn = on => { on = on && !o.noShadow; if (R.shadowMap.enabled === on) return; R.shadowMap.enabled = on; dl.castShadow = on; scene.traverse(x => { if (x.material && x.material.isMeshStandardMaterial) x.material.needsUpdate = true; }); };
    const quality = () => { const dpr = devicePixelRatio || 1, pr = [Math.min(dpr, 1.5), Math.min(dpr, 1.1), Math.min(dpr, .85), Math.min(dpr, .66)][ql], sm = ql === 0 && DESK ? 4 : 0; if (comp.renderTarget1.samples !== sm) for (const rt of [comp.renderTarget1, comp.renderTarget2]) { rt.samples = sm; rt.dispose(); } R.setPixelRatio(pr); R.setSize(innerWidth, innerHeight, false); comp.setPixelRatio(pr); comp.setSize(innerWidth, innerHeight); mistG.visible = ql === 0; bp.enabled = ql < 3; shadowsOn(ql === 0); };
    const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3();
    const S = { THREE, scene, cam, renderer: R, canvas: cv, L, halo, floor: () => 0, wind: new THREE.Vector3(), sea: seaU, seaMesh: sea, moonLight: dl, hemi, tex, bloom: null,
      sky(a, b, c) { const u = dome.material.uniforms; u.a.value.set(a); u.b.value.set(b); u.c.value.set(c); seaU.uSky.value.set(c).multiplyScalar(.8); scene.fog.color.set(c).multiplyScalar(.45); },
      /* a coloured spark: gravity g pulls it down, it fades over life seconds */
      spark(x, y, z, vx, vy, vz, col, life, g) { const i = kn++ % NK, k = i * 3, c = cc(col); kp[k] = x; kp[k + 1] = y; kp[k + 2] = z; kv[k] = vx; kv[k + 1] = vy; kv[k + 2] = vz; kb[k] = c.r; kb[k + 1] = c.g; kb[k + 2] = c.b; kl[i] = km[i] = life || 1; kg[i] = g == null ? 20 : g; },
      burst(p, n, col, sp, life, g) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = Math.random() * 2 - 1, q = Math.sqrt(1 - e * e), v = (sp || 20) * (.4 + Math.random() * .6); S.spark(p.x, p.y, p.z, Math.cos(a) * q * v, e * v, Math.sin(a) * q * v, col, (life || 1) * (.6 + Math.random() * .6), g); } },
      /* where the pointer ray meets the plane axis = val ('x' | 'y' | 'z') */
      plane(nx, ny, axis, val) { v2.set(nx, ny); rc.setFromCamera(v2, cam); const o2 = rc.ray.origin, d = rc.ray.direction, dn = d[axis]; if (Math.abs(dn) < 1e-4) return null; const t = (val - o2[axis]) / dn; if (t < 0) return null; return new THREE.Vector3(o2.x + d.x * t, o2.y + d.y * t, o2.z + d.z * t); },
      flake(x, y, z, vx, vy, vz) { const i = (sn++ % NS) * 3; pos[i] = x; pos[i + 1] = y; pos[i + 2] = z; vel[i] = vx; vel[i + 1] = vy; vel[i + 2] = vz; },
      shadowAt(x, y, z) { sAt.set(x, y, z); }, quality: () => ql, perf: () => { const gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return { ms: avgMs, q: ql, pr: R.getPixelRatio(), gpu: String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) }; },
      size() { const w = innerWidth, h = innerHeight; quality(); cam.aspect = w / h; cam.fov = w < h ? 62 : 44; cam.updateProjectionMatrix(); },
      /* nx, ny in -1..1 screen space, y up */
      ray(nx, ny) { v2.set(nx, ny); rc.setFromCamera(v2, cam); return rc; },
      to2(p) { v3.copy(p).project(cam); return [v3.x, v3.y, v3.z < 1]; },
      render(t, dt) { seaU.uT.value = t; seaU.uCam.value.copy(cam.position); const w = S.wind, cp = cam.position; grade.uniforms.t.value = t;
        skyG.position.copy(cp); sea.position.set(cp.x, 0, cp.z); mistG.position.set(cp.x, 0, cp.z); for (const m of mistG.children) { const a = m.userData.a + t * .004; m.position.x = Math.cos(a) * m.userData.d; m.position.z = Math.sin(a) * m.userData.d; }
        dl.target.position.copy(sAt); dl.position.copy(Ls).multiplyScalar(300).add(sAt);
        if (++mark % 45 === 1 && R.shadowMap.enabled) scene.traverse(x => { if (x.isMesh && !x.userData.sh) { x.userData.sh = 1; const mt = x.material; if (mt && mt.isMeshStandardMaterial && !mt.transparent) { x.castShadow = true; x.receiveShadow = true; } } });
        shT -= dt; if (shT <= 0 && shL <= 0) { shT = 7 + Math.random() * 11; shL = .9; const a = Math.random() * 6.283, e = .35 + Math.random() * .5; shoot.position.set(Math.cos(a) * Math.cos(e) * 2100, Math.sin(e) * 2100, Math.sin(a) * Math.cos(e) * 2100); const d = Math.random() < .5 ? 1 : -1; shV.set(-Math.sin(a) * d * 900, -260, Math.cos(a) * d * 900); shoot.material.rotation = d > 0 ? -.28 : .28; }
        if (shL > 0) { shL -= dt; shoot.position.addScaledVector(shV, dt); shoot.material.opacity = Math.max(0, Math.sin(Math.min(1, shL / .9) * Math.PI)) * .9; }
        const now = performance.now(), fd = now - lastNow; lastNow = now; if (fd < 400) avgMs += (fd - avgMs) * .05; /* step down when it is slow, and back up (twice at most) when it is clearly fast. Long gaps mean the tab was hidden or throttled, so they do not count. */
        if (fd > 120 || document.hidden) { fa = fn = 0; warm = 20; } else if (++warm > 40 && window.CI_Q == null) { fa += fd; if (++fn >= 40) { const avg = fa / fn; if (avg > 23 && ql < 3) { ql++; quality(); warm = 10; } else if (avg < 11.5 && ql > 0 && ups < 2) { ql--; ups++; quality(); warm = -40; } fa = fn = 0; } }
        for (let i = 0; i < NS; i++) { const k = i * 3; if (pos[k + 1] < -900) continue; vel[k] += (w.x - vel[k]) * dt * 1.5; vel[k + 2] += (w.z - vel[k + 2]) * dt * 1.5; pos[k] += vel[k] * dt + Math.sin(t * 2 + i) * dt * 1.2; pos[k + 1] += vel[k + 1] * dt; pos[k + 2] += vel[k + 2] * dt; if (pos[k + 1] < S.floor(pos[k], pos[k + 2])) pos[k + 1] = -999; }
        pg.attributes.position.needsUpdate = true;
        for (let i = 0; i < NK; i++) { if (kl[i] <= 0) continue; const k = i * 3; kl[i] -= dt; if (kl[i] <= 0) { kp[k + 1] = -999; kc[k] = kc[k + 1] = kc[k + 2] = 0; continue; } kv[k + 1] -= kg[i] * dt; kp[k] += kv[k] * dt; kp[k + 1] += kv[k + 1] * dt; kp[k + 2] += kv[k + 2] * dt; const f = Math.min(1, kl[i] / km[i] * 1.6); kc[k] = kb[k] * f; kc[k + 1] = kb[k + 1] * f; kc[k + 2] = kb[k + 2] * f; }
        kgeo.attributes.position.needsUpdate = kgeo.attributes.color.needsUpdate = true; comp.render(dt); },
      dispose() { try { scene.traverse(x => { x.geometry && x.geometry.dispose(); const m = x.material; m && (Array.isArray(m) ? m : [m]).forEach(q => q.dispose && q.dispose()); }); comp.dispose && comp.dispose(); R.dispose(); R.forceContextLoss(); } catch (e) { } cv.remove(); } };
    S.bloom = bp; S.size(); return S;
  }
};

/* Christmas Islands · shared 3D stage. Bundled with three.js into src/gl.bundle.js (see package.json "bundle"). */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
function soft() { const s = document.createElement('canvas'); s.width = s.height = 64; const x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(s); t.colorSpace = THREE.SRGBColorSpace; return t; }
let okCache = null;
window.CI3 = {
  THREE,
  ok() { if (okCache == null) { try { const c = document.createElement('canvas'); okCache = !!(c.getContext('webgl2')); } catch (e) { okCache = false; } } return okCache; },
  /* o: { sky:[top,mid,low], moon:[x,y,z], bloom, exposure, snow } */
  stage(o = {}) {
    const sky = o.sky || ['#02040e', '#0a1640', '#27468c'], cv = document.createElement('canvas'); cv.id = 'gl'; document.body.insertBefore(cv, document.body.firstChild);
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = o.exposure || 1.2;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, 1, 1, 4000), tex = soft(), low = new THREE.Color(sky[2]);
    scene.fog = new THREE.FogExp2(low.clone().multiplyScalar(.45), .0017);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2400, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(sky[0]) }, b: { value: new THREE.Color(sky[1]) }, c: { value: low } },
      vertexShader: 'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform vec3 a,b,c;varying float y;void main(){float t=clamp(y,0.,1.);vec3 col=mix(c,b,smoothstep(0.,.25,t));col=mix(col,a,smoothstep(.18,.75,t));gl_FragColor=vec4(col,1.);}' })); scene.add(dome);
    const sp = []; for (let i = 0; i < 1500; i++) { const u = Math.random() * Math.PI * 2, v = Math.acos(Math.random() * .97 + .02); sp.push(Math.sin(v) * Math.cos(u) * 2200, Math.cos(v) * 2200, Math.sin(v) * Math.sin(u) * 2200); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.1, sizeAttenuation: false, fog: false, transparent: true, opacity: .9, depthWrite: false })));
    const L = new THREE.Vector3(...(o.moon || [-.5, .15, -.75])).normalize(), mc = new THREE.Color(o.moonc || '#fff1cf');
    const halo = (col, sc, op = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(sc); return s; };
    const m1 = halo(mc, 260, 1), m2 = halo(mc, 900, .3); m1.position.copy(L).multiplyScalar(2000); m2.position.copy(m1.position); scene.add(m1, m2);
    const dl = new THREE.DirectionalLight(0xc4d4ff, 2.6); dl.position.copy(L).multiplyScalar(200); scene.add(dl, new THREE.HemisphereLight(0x5068c8, 0x0a0c1c, 1.9));
    const seaU = { uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uL: { value: L }, uDeep: { value: new THREE.Color(o.deep || '#04091c') }, uSky: { value: low.clone().multiplyScalar(.8) }, uGl: { value: mc } };
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShaderMaterial({ uniforms: seaU, fog: false,
      vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `uniform float uT;uniform vec3 uCam,uL,uDeep,uSky,uGl;varying vec3 vW;
        float h(vec2 p){return sin(p.x*.11+uT*.9)*.5+sin(p.y*.13-uT*.7)*.5+sin((p.x+p.y)*.31+uT*1.6)*.25+sin((p.x-p.y)*.53-uT*2.1)*.12+sin(p.x*1.3+p.y*.7+uT*3.)*.05;}
        void main(){vec2 p=vW.xz;float e=.7;vec3 n=normalize(vec3(h(p-vec2(e,0.))-h(p+vec2(e,0.)),1.5,h(p-vec2(0.,e))-h(p+vec2(0.,e))));vec3 V=normalize(uCam-vW);float d=length(uCam-vW);n=normalize(mix(vec3(0.,1.,0.),n,exp(-d*.0045)*.9+.1));
        float fr=pow(1.-max(dot(n,V),0.),4.);vec3 col=mix(uDeep,uSky,fr*.9);float s=pow(max(dot(reflect(-uL,n),V),0.),110.);col+=uGl*s*1.25;
        col=mix(col,uSky*.6,clamp(1.-exp(-d*.0013),0.,1.));gl_FragColor=vec4(col,1.);}` })); sea.rotation.x = -Math.PI / 2; scene.add(sea);
    const NS = o.snow || 2600, pos = new Float32Array(NS * 3), vel = new Float32Array(NS * 3); for (let i = 0; i < NS; i++) pos[i * 3 + 1] = -999;
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: tex, color: 0xffffff, size: 1.7, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); pts.frustumCulled = false; scene.add(pts); let sn = 0;
    const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), o.bloom || .7, .8, .86)); comp.addPass(new OutputPass());
    const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3();
    const S = { THREE, scene, cam, renderer: R, canvas: cv, L, halo, floor: () => 0, wind: new THREE.Vector3(),
      flake(x, y, z, vx, vy, vz) { const i = (sn++ % NS) * 3; pos[i] = x; pos[i + 1] = y; pos[i + 2] = z; vel[i] = vx; vel[i + 1] = vy; vel[i + 2] = vz; },
      size() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, 1.5); R.setPixelRatio(pr); R.setSize(w, h, false); comp.setPixelRatio(pr); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 62 : 44; cam.updateProjectionMatrix(); },
      /* nx, ny in -1..1 screen space, y up */
      ray(nx, ny) { v2.set(nx, ny); rc.setFromCamera(v2, cam); return rc; },
      to2(p) { v3.copy(p).project(cam); return [v3.x, v3.y, v3.z < 1]; },
      render(t, dt) { seaU.uT.value = t; seaU.uCam.value.copy(cam.position); const w = S.wind;
        for (let i = 0; i < NS; i++) { const k = i * 3; if (pos[k + 1] < -900) continue; vel[k] += (w.x - vel[k]) * dt * 1.5; vel[k + 2] += (w.z - vel[k + 2]) * dt * 1.5; pos[k] += vel[k] * dt + Math.sin(t * 2 + i) * dt * 1.2; pos[k + 1] += vel[k + 1] * dt; pos[k + 2] += vel[k + 2] * dt; if (pos[k + 1] < S.floor(pos[k], pos[k + 2])) pos[k + 1] = -999; }
        pg.attributes.position.needsUpdate = true; comp.render(dt); },
      dispose() { try { scene.traverse(x => { x.geometry && x.geometry.dispose(); const m = x.material; m && (Array.isArray(m) ? m : [m]).forEach(q => q.dispose && q.dispose()); }); comp.dispose && comp.dispose(); R.dispose(); R.forceContextLoss(); } catch (e) { } cv.remove(); } };
    S.size(); return S;
  }
};

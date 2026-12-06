/* ================= shared 3D kit · wraps CI3.stage with what every island needs ================= */
function K3(E,o){const T=CI3.THREE,S=CI3.stage(o||{}),sc=S.scene;S.T=T;E.S3=S;
  S.P2=p=>{const q=S.to2(p);return[q[0]*E.hw,-q[1]*E.hh,q[2]]};
  S.nx=()=>cl(P.x/E.hw,-1,1);S.ny=()=>cl(-P.y/E.hh,-1,1);
  /* pointer on the plane axis=val */
  S.hit=(axis,val)=>S.plane(S.nx(),S.ny(),axis,val);
  /* nearest of a list of Vector3 to the pointer, in screen units */
  S.near=(pts,rad)=>{let b=-1,bd=rad;for(let i=0;i<pts.length;i++){const p=pts[i];if(!p)continue;const q=S.P2(p),d=Math.hypot(q[0]-P.x,q[1]-P.y);if(q[2]&&d<bd){bd=d;b=i}}return b};
  S.mat=(c,e,ei,rough)=>new T.MeshStandardMaterial({color:c,flatShading:true,roughness:rough==null?.85:rough,emissive:e||'#000000',emissiveIntensity:ei==null?1:ei});
  S.lit=c=>new T.MeshBasicMaterial({color:c});
  S.add=(geo,mat,x,y,z,par)=>{const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);(par||sc).add(m);return m};
  /* low-poly land from a height function, snow above the line */
  S.land=(H,q)=>{q=q||{};const size=q.size||170,seg=q.seg||64,geo=new T.PlaneGeometry(size,q.depth||size,seg,seg);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position,n=pa.count,col=new Float32Array(n*3),rock=new T.Color(q.rock||'#39447c'),snow=new T.Color(q.snow||'#eef4ff'),shore=new T.Color(q.shore||'#141a3c'),c=new T.Color(),line=q.line==null?3:q.line;
    for(let i=0;i<n;i++){const x=pa.getX(i),z=pa.getZ(i),h=H(x,z);pa.setY(i,h);const s=cl((h-line+3*(nz2(x*.09+3,z*.09+7)-.5))/2.2);c.copy(h<1?shore:rock).lerp(snow,s);if(h<1.6&&h>=1)c.lerp(shore,.5);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
    geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.92}));m.position.set(q.x||0,0,q.z||0);sc.add(m);if(!q.keepFloor)S.floor=(x,z)=>Math.max(0,H(x-(q.x||0),z-(q.z||0)));return m};
  const pineM=S.mat('#0e3a32'),pineS=S.mat('#e4eefc'),barkM=S.mat('#2a1c22'),coneG=[0,1,2].map(j=>new T.ConeGeometry(1-j*.25,1,6));
  S.pine=(x,y,z,h,par)=>{const g=new T.Group();g.position.set(x,y-.3,z);for(let j=0;j<3;j++){const m=new T.Mesh(coneG[j],j===2?pineS:pineM);m.scale.set(h*.42,h*.5,h*.42);m.position.y=h*(.32+j*.27);g.add(m)}const tr=new T.Mesh(new T.CylinderGeometry(h*.05,h*.07,h*.3,5),barkM);tr.position.y=h*.1;g.add(tr);(par||sc).add(g);return g};
  S.forest=(H,n,r,q)=>{q=q||{};for(let k=0;k<n;k++){const a=r()*TAU,dd=(q.r0||8)+r()*((q.r1||44)-(q.r0||8)),x=Math.cos(a)*dd+(q.x||0),z=Math.sin(a)*dd*(q.sq||.9)+(q.z||0),y=H(x,z);if(y<(q.min||1.4)||(q.skip&&q.skip(x,z)))continue;S.pine(x,y,z,(q.h||5)+r()*(q.dh||6))}};
  const wallM=S.mat('#2b2348'),roofM=S.mat('#dfe8fb'),winG=new T.PlaneGeometry(1.5,1.7);
  /* a cottage: windows glow when lit (0..1) */
  S.cot=(x,y,z,ry,k,q)=>{q=q||{};k=k||1;const g=new T.Group();g.position.set(x,y-.5,z);g.rotation.y=ry||0;g.scale.setScalar(k);const wm=new T.MeshBasicMaterial({color:'#12152e'}),wl=q.wall?S.mat(q.wall):wallM;
    S.add(new T.BoxGeometry(5.2,4.4,4.6),wl,0,2.2,0,g);const rf=S.add(new T.ConeGeometry(4.7,3.3,4),q.roof?S.mat(q.roof):roofM,0,6,0,g);rf.rotation.y=Math.PI/4;S.add(new T.BoxGeometry(.9,2.6,.9),wl,1.3,6.3,.6,g);
    [[0,2.32,0],[2.62,0,Math.PI/2],[0,-2.32,Math.PI],[-2.62,0,-Math.PI/2]].forEach(w=>{const m=S.add(winG,wm,w[0],2.3,w[1],g);m.rotation.y=w[2]});
    const halo=S.halo(q.glow||'#ffb45a',24,0);halo.position.y=3.4;g.add(halo);sc.add(g);const c={g,x,y,z,wm,halo,lit:0,top:new T.Vector3(x+1.3*k,y+8.2*k,z+.6*k),mid:new T.Vector3(x,y+3*k,z),
      set(v){c.lit=v;if(v>=1){wm.color.setRGB(3.4,2.3,1);halo.material.opacity=.8}else if(v>0){wm.color.setRGB(1.3,.8,.35);halo.material.opacity=.25}else{wm.color.set('#12152e');halo.material.opacity=0}}};return c};
  /* a glowing orb: bright core for the bloom + soft halo */
  S.orb=(col,r,x,y,z,par)=>{const g=new T.Group(),c=new T.Color(col).multiplyScalar(2.2);g.add(new T.Mesh(new T.SphereGeometry(r,10,8),new T.MeshBasicMaterial({color:c})));const h=S.halo(col,r*9,.7);g.add(h);g.halo=h;g.position.set(x||0,y||0,z||0);(par||sc).add(g);return g};
  /* a strip of light drawn along points (trails, ribbons, links) */
  S.line=(col,max)=>{const geo=new T.BufferGeometry(),arr=new Float32Array((max||600)*3);geo.setAttribute('position',new T.BufferAttribute(arr,3));geo.setDrawRange(0,0);const l=new T.Line(geo,new T.LineBasicMaterial({color:new T.Color(col).multiplyScalar(1.8),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));l.frustumCulled=false;sc.add(l);let n=0;
    return{l,n:()=>n,push(x,y,z){if(n>=(max||600))return;arr[n*3]=x;arr[n*3+1]=y;arr[n*3+2]=z;n++;geo.setDrawRange(0,n);geo.attributes.position.needsUpdate=true},clear(){n=0;geo.setDrawRange(0,0)},brk(){}}};
  /* a flat satin ribbon laid along a path */
  S.ribbon=(col,max,wd,basic)=>{max=max||500;const geo=new T.BufferGeometry(),arr=new Float32Array(max*6),idx=[];for(let i=0;i<max-1;i++)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);geo.setAttribute('position',new T.BufferAttribute(arr,3));geo.setIndex(idx);geo.setDrawRange(0,0);
    const m=new T.Mesh(geo,basic?new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(basic),side:T.DoubleSide,fog:false}):new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.55,roughness:.35,side:T.DoubleSide}));m.frustumCulled=false;sc.add(m);let n=0,lx=0,lz=0;
    return{m,n:()=>n,push(x,y,z){let dx=x-lx,dz=z-lz,d=Math.hypot(dx,dz)||1;if(n===0){dx=1;dz=0;d=1}const px=-dz/d*(wd||1.1),pz=dx/d*(wd||1.1),k=n*6;if(n>=max)return;arr[k]=x+px;arr[k+1]=y;arr[k+2]=z+pz;arr[k+3]=x-px;arr[k+4]=y;arr[k+5]=z-pz;if(n===1){arr[0]=lx+px;arr[2]=lz+pz;arr[3]=lx-px;arr[5]=lz-pz}lx=x;lz=z;n++;geo.setDrawRange(0,Math.max(0,(n-1)*6));geo.attributes.position.needsUpdate=true;if(!basic)geo.computeVertexNormals()},clear(){n=0;geo.setDrawRange(0,0)}}};
  let cr=o&&o.r0||250,chh=o&&o.h0||70;
  /* easing orbit camera; steps back on a portrait phone */
  S.orbit=(an,r,h,ty,dt,tx,tz)=>{const k=E.W<E.H?(o&&o.port||1.5):1;cr=lerp(cr,r*k,Math.min(1,dt*.8));chh=lerp(chh,h*k,Math.min(1,dt*.8));tx=tx||0;tz=tz||0;S.cam.position.set(tx+Math.sin(an)*cr,chh,tz+Math.cos(an)*cr);S.cam.lookAt(tx,ty,tz)};
  /* expanding call ring in the 2D overlay at a 3D point */
  S.call=(g,p,col,rad,ph)=>{const q=S.P2(p);if(!q[2])return q;const u=(((E.t*1.1+(ph||0))%1)+1)%1;g.strokeStyle=col;g.globalAlpha=1-u;g.lineWidth=3;g.beginPath();g.arc(q[0],q[1],(rad||26)+u*50,0,TAU);g.stroke();g.globalAlpha=1;glow(g,q[0],q[1],(rad||26)*2.4,col,.4);return q};
  S.fall=(n,sp)=>{for(let k=0;k<(n||2);k++)S.flake((Math.random()-.5)*(sp||220),75,(Math.random()-.5)*(sp||220),0,-9-Math.random()*6,0)};
  /* shake, hit punch and intro push on the 3D camera; fireworks over the island at the end */
  const r0=S.render,FW=['#fff3c8','#ffd27a','#ff8fa8','#9fe8ff','#b8ffd0'],fd=new T.Vector3(),fr=new T.Vector3(),fp=new T.Vector3(),fk=(o&&o.spark||2.6)/2.6;let lastHits=0,punch=0,fwT=.2;
  S.render=(t,dt)=>{const c=S.cam;if(E.hits>lastHits)punch=Math.min(1,punch+.45);lastHits=E.hits;punch=Math.max(0,punch-dt*3.2);
    if(E.shk>.2){c.position.x+=(Math.random()-.5)*E.shk*.07;c.position.y+=(Math.random()-.5)*E.shk*.07;c.rotation.z+=(Math.random()-.5)*E.shk*.0018}
    c.fov=(E.W<E.H?62:44)-punch*1-(E.zoom>1?Math.min(6,(E.zoom-1)*32):0);c.updateProjectionMatrix();
    if((E.mode==='play'&&E.ending)||(E.mode==='reveal'&&E.rv&&E.t-E.rv.t0<8)){fwT-=dt;if(fwT<=0){const big=E.act===3||E.mode==='reveal';fwT=big?.2+Math.random()*.3:.5;c.getWorldDirection(fd);fr.crossVectors(fd,c.up).normalize();fp.copy(c.position).addScaledVector(fd,150*fk).addScaledVector(fr,(Math.random()-.5)*190*fk).addScaledVector(c.up,(8+Math.random()*52)*fk);S.burst(fp,big?46:26,Math.random()<.4&&E.isle?E.isle.c:FW[Math.floor(Math.random()*FW.length)],38*fk,1.5,13*fk)}}
    r0(t,dt)};
  return S}

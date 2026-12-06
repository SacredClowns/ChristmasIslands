/* ================= I · THE ISLE OF FIRST SNOW · pour ================= */
(()=>{
const N=120,X0=-440,X1=440,colX=i=>lerp(X0,X1,i/(N-1)),colI=x=>cl(Math.round((x-X0)/(X1-X0)*(N-1)),0,N-1);
function land(seed){const r=RNG(seed),a=r()*9,b=r()*9,gy=x=>170-150*Math.exp(-Math.pow(x/300,2))+16*Math.sin(x/70+a)*Math.exp(-Math.pow(x/420,2))+7*Math.sin(x/31+b)+Math.pow(Math.abs(x)/440,6)*70;
  const cots=[];for(let k=0;k<6;k++){const x=-330+k*132+(r()-.5)*40;cots.push({x,w:52+r()*18,h:34+r()*14,tall:r()>.7})}
  const trees=[];for(let k=0;k<13;k++){const x=-410+r()*820;if(cots.some(c=>Math.abs(c.x-x)<46))continue;trees.push({x,h:50+r()*64,w:17+r()*12})}
  return{gy,cots,trees}}
/* the village, shared by the game and the piece. d = snow depth per column, lit = 0..1 per cottage */
function scene(c,L,d,lit,t){const sd=i=>(d[Math.max(0,i-2)]+2*d[Math.max(0,i-1)]+3*d[i]+2*d[Math.min(N-1,i+1)]+d[Math.min(N-1,i+2)])/9;
  let gr=c.createLinearGradient(0,0,0,300);gr.addColorStop(0,'#1a2246');gr.addColorStop(1,'#04060f');c.fillStyle=gr;c.beginPath();c.moveTo(X0,L.gy(X0));for(let i=0;i<N;i++)c.lineTo(colX(i),L.gy(colX(i)));c.lineTo(X1,238);c.lineTo(X0,238);c.closePath();c.fill();c.globalAlpha=.5;c.fillStyle='#050816';c.beginPath();c.moveTo(X0,238);c.lineTo(X1,238);c.lineTo(X1-90,300);c.lineTo(X0+90,300);c.fill();c.globalAlpha=1;
  for(const tr of L.trees){const i=colI(tr.x),by=L.gy(tr.x)-d[i]*.6,cov=cl(d[i]/30);c.fillStyle='#070b1c';for(let k=0;k<3;k++){const u=k/3,w=tr.w*(1-u*.55),y=by-tr.h*u*.8;c.beginPath();c.moveTo(tr.x-w,y);c.lineTo(tr.x,y-tr.h*.52);c.lineTo(tr.x+w,y);c.fill()}
    if(cov>.05){c.fillStyle='rgba(232,241,255,'+(.75*cov)+')';for(let k=0;k<3;k++){const u=k/3,w=tr.w*(1-u*.55)*.6,y=by-tr.h*u*.8-tr.h*.2;c.beginPath();c.moveTo(tr.x-w,y);c.lineTo(tr.x,y-tr.h*.32);c.lineTo(tr.x+w,y);c.fill()}}}
  L.cots.forEach((ct,k)=>{const by=L.gy(ct.x)+4,h=ct.h*(ct.tall?1.35:1),l=lit[k]||0;c.fillStyle='#0c1024';c.fillRect(ct.x-ct.w/2,by-h,ct.w,h);c.fillStyle='#141a36';c.beginPath();c.moveTo(ct.x-ct.w/2-6,by-h);c.lineTo(ct.x,by-h-ct.w*.42);c.lineTo(ct.x+ct.w/2+6,by-h);c.fill();
    c.fillStyle='#0c1024';c.fillRect(ct.x+ct.w*.2,by-h-ct.w*.44,8,ct.w*.3);
    const cov=cl(d[colI(ct.x)]/26);if(cov>.05){c.fillStyle='rgba(236,244,255,'+(.9*cov)+')';c.beginPath();c.moveTo(ct.x-ct.w/2-7,by-h+1);c.lineTo(ct.x,by-h-ct.w*.42-3);c.lineTo(ct.x+ct.w/2+7,by-h+1);c.lineTo(ct.x+ct.w/2-2,by-h-5);c.lineTo(ct.x,by-h-ct.w*.42+7);c.lineTo(ct.x-ct.w/2+2,by-h-5);c.fill()}
    for(let wn=0;wn<2;wn++){const on=l>=1||(l>0&&wn===0),wx=ct.x-ct.w*.26+wn*ct.w*.36,wy=by-h+h*.3;c.fillStyle=on?'#ffd98a':'#1b2244';c.fillRect(wx,wy,ct.w*.17,h*.3);if(on){const fl=.75+.25*Math.sin(t*5+k*3+wn);glow(c,wx+ct.w*.08,wy+h*.15,34,'#ffb85a',.55*fl)}}
    if(l>=1){glow(c,ct.x,by-6,90,'#ffb85a',.22);if(ct.tall){c.fillStyle='#ffe9b0';c.fillRect(ct.x-3,by-h+h*.68,6,h*.2)}}});
  gr=c.createLinearGradient(0,0,0,260);gr.addColorStop(0,'#f6faff');gr.addColorStop(.55,'#c5d6f2');gr.addColorStop(1,'#7f97c4');c.fillStyle=gr;c.beginPath();c.moveTo(X0,L.gy(X0)+3);for(let i=0;i<N;i++)c.lineTo(colX(i),L.gy(colX(i))-sd(i));for(let i=N-1;i>=0;i--)c.lineTo(colX(i),Math.min(238,L.gy(colX(i))+3));c.closePath();c.fill();
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.4;c.beginPath();for(let i=0;i<N;i++){const y=L.gy(colX(i))-sd(i);if(d[i]<1.5){c.moveTo(colX(i),y);continue}i?c.lineTo(colX(i),y):c.moveTo(colX(i),y)}c.stroke();
  L.cots.forEach((ct,k)=>{if(lit[k]>=1)glow(c,ct.x,L.gy(ct.x)-d[colI(ct.x)],70,'#ffcf7a',.3)})}
const demoD=sd=>{const o=[];for(let i=0;i<60;i++)o.push(Math.round(26+22*nz(i*.22+sd)+10*nz(i*.6+sd*2)));return o};


/* ---- the 3D island: same four acts, played on a low-poly isle in a real sea ---- */
function make3(E){const T=CI3.THREE,S=K3(E,{sky:['#02040e','#0a1640','#27468c']}),sc=S.scene,GN=72,SZ=150,sd=E.seed%977,r=RNG(E.seed);
  const H=(x,z)=>{const q=Math.hypot(x,z*1.12);return 17*Math.exp(-Math.pow(q/40,2))+6*(nz2(x*.06+sd,z*.06+sd)-.5)*Math.exp(-Math.pow(q/58,2))-1.7};
  const geo=new T.PlaneGeometry(SZ,SZ,GN,GN);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position,NV=pa.count,base=new Float32Array(NV),sn=new Float32Array(NV),land=[],col=new Float32Array(NV*3),rock=new T.Color('#39447c'),white=new T.Color('#f2f7ff');
  for(let i=0;i<NV;i++){const h=H(pa.getX(i),pa.getZ(i));base[i]=h;pa.setY(i,h);if(h>.2)land.push(i);col[i*3]=rock.r;col[i*3+1]=rock.g;col[i*3+2]=rock.b}
  geo.setAttribute('color',new T.BufferAttribute(col,3));const isle=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.9}));sc.add(isle);S.floor=(x,z)=>Math.max(0,H(x,z));
  const paint=()=>{for(const i of land){const v=Math.min(1,sn[i]);col[i*3]=lerp(rock.r,white.r,v);col[i*3+1]=lerp(rock.g,white.g,v);col[i*3+2]=lerp(rock.b,white.b,v);pa.setY(i,base[i]+Math.min(2.4,sn[i])*1.4)}geo.attributes.color.needsUpdate=pa.needsUpdate=true};
  const wallM=new T.MeshStandardMaterial({color:'#2b2348',flatShading:true,roughness:.9}),roofM=new T.MeshStandardMaterial({color:'#dfe8fb',flatShading:true,roughness:.8}),pineM=new T.MeshStandardMaterial({color:'#0f3a34',flatShading:true,roughness:.9}),cots=[];
  for(let k=0;k<6;k++){const a=k/6*TAU+r()*.5,dd=11+r()*19,x=Math.cos(a)*dd,z=Math.sin(a)*dd*.85,y=H(x,z),g=new T.Group();g.position.set(x,y-.5,z);g.rotation.y=r()*6;
    const body=new T.Mesh(new T.BoxGeometry(5.2,4.4,4.6),wallM);body.position.y=2.2;const roof=new T.Mesh(new T.ConeGeometry(4.7,3.3,4),roofM);roof.position.y=6;roof.rotation.y=Math.PI/4;
    const wm=new T.MeshBasicMaterial({color:'#12152e'}),ch=new T.Mesh(new T.BoxGeometry(.9,2.6,.9),wallM);ch.position.set(1.3,6.3,.6);g.add(body,roof,ch);
    [[0,2.32,0],[2.62,0,Math.PI/2],[0,-2.32,Math.PI],[-2.62,0,-Math.PI/2]].forEach(q=>{const w=new T.Mesh(new T.PlaneGeometry(1.5,1.7),wm);w.position.set(q[0],2.3,q[1]);w.rotation.y=q[2];g.add(w)});
    const li=new T.PointLight('#ffb45a',0,42,1.5);li.position.y=3;const halo=S.halo('#ffb45a',24,0);halo.position.y=3.4;g.add(li,halo);sc.add(g);cots.push({x,y,z,wm,li,halo,lit:0,top:new T.Vector3(x,y+8.5,z),mid:new T.Vector3(x,y+3,z)})}
  for(let k=0;k<60;k++){const a=r()*TAU,dd=7+r()*36,x=Math.cos(a)*dd,z=Math.sin(a)*dd*.88,y=H(x,z);if(y<1.2||cots.some(c=>Math.hypot(c.x-x,c.z-z)<6.5))continue;const hg=5+r()*6,g=new T.Group();g.position.set(x,y-.3,z);for(let j=0;j<3;j++){const m=new T.Mesh(new T.ConeGeometry(2.4-j*.6,hg*.52,6),j===2?roofM:pineM);m.position.y=hg*(.3+j*.27);g.add(m)}sc.add(g)}
  const domeU={o:{value:0}},dome=new T.Mesh(new T.SphereGeometry(54,48,32),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:domeU,vertexShader:'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float o;varying vec3 n,v;void main(){float f=pow(clamp(1.-abs(dot(normalize(n),normalize(v))),0.,1.),2.4);gl_FragColor=vec4(vec3(.65,.82,1.)*f*o,1.);}'}));dome.position.y=3;dome.scale.setScalar(.01);sc.add(dome);
  const wi=[];let wx=0,wdir=1,windT=0,order=[],cur=0,c0=0,c1=1,wishes=0,spT=.5,pulse=0,dirty=true,step=0,hitP=null,ca=E.seed%6,cr=240,chh=70,glass=0;
  const setLit=(c,v)=>{c.lit=v;if(v>=1){c.wm.color.setRGB(3.4,2.3,1);c.li.intensity=80;c.halo.material.opacity=.85}else if(v>0){c.wm.color.setRGB(1.3,.8,.35);c.li.intensity=16;c.halo.material.opacity=.25}else{c.wm.color.set('#12152e');c.li.intensity=0;c.halo.material.opacity=0}},
    cover=m=>{let t=0;for(const i of land)t+=Math.min(sn[i],m);return t/(land.length*m)},P2=p=>{const q=S.to2(p);return[q[0]*E.hw,-q[1]*E.hh,q[2]]},
    aim=()=>{const rc=S.ray(cl(P.x/E.hw,-1,1),cl(-P.y/E.hh,-1,1)),h=rc.intersectObject(isle)[0];if(h&&h.point.y>.1)return h.point;const o=rc.ray.origin,dv=rc.ray.direction;if(dv.y>-.02)return null;const t=(6-o.y)/dv.y,p=new T.Vector3(o.x+dv.x*t,6,o.z+dv.z*t),q=Math.hypot(p.x,p.z);if(q>60){p.x*=60/q;p.z*=60/q}return p};
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    more(n){if(n===0){for(const i of land)sn[i]*=.4;dirty=true;step=Math.floor(cover(1)*14);E.pop('the wind takes some · pour again',0,-E.hh*.3)}if(n===3){cots.forEach(c=>setLit(c,.5));order=[0,1,2,3,4,5].sort(()=>E.rnd()-.5);cur=0;pulse=0;glass=0}},
    act(n){if(n===1)spT=.4;if(n===2){c0=cover(2);c1=Math.min(.97,c0+.28);windT=0}if(n===3){order=[0,1,2,3,4,5].sort(()=>E.rnd()-.5);cur=0;pulse=0}},
    update(dt){const a=E.act,t=E.t;
      if(a===2){windT-=dt;if(windT<=0){windT=5+Math.random()*3;wdir=-wdir;A.noise(2.6,.1,480,.5)}wx=lerp(wx,wdir*28,dt*1.3);for(const i of land)sn[i]=Math.max(0,sn[i]-dt*.034);dirty=true;for(let k=0;k<5;k++)S.flake(-wdir*110,4+Math.random()*60,(Math.random()-.5)*200,wdir*46,-5,0)}else wx=lerp(wx,Math.sin(t*.3)*3,dt);S.wind.set(wx,0,wx*.3);
      hitP=P.down?aim():null;if(hitP){const px=hitP.x+wx*.5,pz=hitP.z+wx*.15;for(let k=0;k<7;k++)S.flake(hitP.x+(Math.random()-.5)*14,hitP.y+24+Math.random()*14,hitP.z+(Math.random()-.5)*14,wx*.3,-17-Math.random()*8,0);
        for(const i of land){const dx=pa.getX(i)-px,dz=pa.getZ(i)-pz,d2=dx*dx+dz*dz;if(d2<210)sn[i]=Math.min(2.6,sn[i]+dt*1.5*Math.exp(-d2/46))}dirty=true}
      for(let k=0;k<2;k++)S.flake((Math.random()-.5)*200,72,(Math.random()-.5)*200,0,-9-Math.random()*6,0);if(dirty){paint();dirty=false}
      if(a===0){const c=cover(1),st=Math.floor(c*14);if(st>step){step=st;E.hit(70);A.note(st,.4)}E.set(c/.9)}
      if(a===1){spT-=dt;if(spT<=0){spT=.95;const k=Math.floor(Math.random()*6),sp=S.halo('#ffd98a',7,1);sp.position.copy(cots[k].top);sc.add(sp);wi.push({s:sp,k,ph:Math.random()*9})}}
      for(let i=wi.length-1;i>=0;i--){const w=wi[i];w.s.position.y+=7*dt;w.s.position.x+=Math.sin(t*2+w.ph)*3*dt;const q=P2(w.s.position);
        if(q[2]&&Math.hypot(q[0]-P.x,q[1]-P.y)<62){sc.remove(w.s);wi.splice(i,1);wishes++;const c=cots[w.k];if(c.lit<.5)setLit(c,.5);E.hit(150,q[0],q[1]);E.puff(q[0],q[1],14,'#ffd98a',{sp:160});A.note(wishes%10,.5);E.gain(1/12)}
        else if(w.s.position.y>78){sc.remove(w.s);wi.splice(i,1);if(a===1)E.miss(q[0],-E.hh+160,'a wish got away')}}
      if(a===2)E.set((cover(2)-c0)/Math.max(.05,c1-c0));
      if(a===3){pulse-=dt;const k=order[cur];if(k!=null&&pulse<=0){pulse=1.3;A.note(k,.35)}
        if(P.hit){let hk=-1,bd=80;cots.forEach((c,j)=>{const q=P2(c.mid),dd=Math.hypot(q[0]-P.x,q[1]-P.y);if(q[2]&&dd<bd){bd=dd;hk=j}});
          if(hk>=0&&hk===k){setLit(cots[k],1);cur++;const q=P2(cots[k].mid);E.hit(300,q[0],q[1]-60,'lit');E.puff(q[0],q[1],26,'#ffd98a',{sp:220,life:1.2});A.note(cur+4,.7);A.note(cur+6,.5,.12);E.gain(1/6);pulse=.5}else if(hk>=0&&cots[hk].lit<1)E.miss(P.x,P.y-40,'not yet')}
        if(cur>=6)glass=Math.min(1,glass+dt*.7)}
      domeU.o.value=glass*.9;dome.scale.setScalar(.01+glass*.99)},
    draw(g){const dt=E.dt,sh=[[128,31],[102,25],[138,35],[106,23]],tg=E.mode==='play'?sh[E.act]:[150,30],k=E.W<E.H?1.55:1;cr=lerp(cr,tg[0]*k,dt*.7);chh=lerp(chh,tg[1]*k,dt*.7);const an=.59+Math.sin(E.t*.045+ca)*.4+(E.par||0)*.05;S.cam.position.set(Math.sin(an)*cr,chh,Math.cos(an)*cr);S.cam.lookAt(0,12,0);S.render(E.t,dt);
      if(E.mode!=='play')return;if(hitP){const q=P2(hitP);glow(g,q[0],q[1],60,'#dff0ff',.35);g.strokeStyle='rgba(223,240,255,.6)';g.lineWidth=2;g.beginPath();g.ellipse(q[0],q[1],46,20,0,0,TAU);g.stroke()}
      if(E.act===2){g.strokeStyle='rgba(220,235,255,.3)';g.lineWidth=1.5;for(let i=0;i<24;i++){const y=-E.hh+hsh(i)*E.hh*1.6,x=(((hsh(i+7)+E.t*.9*Math.sign(wx||1)*(.6+hsh(i)))%1+1)%1*2-1)*E.hw;g.beginPath();g.moveTo(x,y);g.lineTo(x-wx*2.4,y+8);g.stroke()}}
      if(E.act===3&&order[cur]!=null){const q=P2(cots[order[cur]].mid),u=(E.t*1.1)%1;g.strokeStyle='rgba(255,217,138,'+(1-u)+')';g.lineWidth=3;g.beginPath();g.arc(q[0],q[1],26+u*54,0,TAU);g.stroke();glow(g,q[0],q[1],64,'#ffd98a',.45)}},
    rec(){const bins=[],cnt=[];for(let i=0;i<60;i++){bins.push(0);cnt.push(0)}for(const i of land){const b=cl(Math.round((pa.getX(i)+55)/110*59),0,59);bins[b]+=Math.min(2.2,sn[i]);cnt[b]++}const ok=cover(1)>.5;
      return{d:ok?bins.map((v,i)=>Math.round(8+(cnt[i]?v/cnt[i]:1)*22)):demoD(E.seed%97),lit:cots.map(c=>c.lit>=1?1:ok?c.lit:1),w:wishes}}}}
ISLES.push({n:'The Isle of First Snow',c:'#bfe6ff',verb:'Pour',lede:'Where the first snowflake of the season lands. The village is waiting for weather, and the weather is in your hand.',keep:'Your village, sealed in a snow globe.',
  acts:[{t:'First Flakes',h:'Press and drag across the sky to pour snow. Cover the whole isle.'},{t:'Chimney Wishes',h:'Wishes rise from the chimneys. Touch each one before it drifts away.'},{t:'The Blizzard',h:'The wind takes your snow. Pour upwind and bury the isle deep.'},{t:'Light the Windows',h:'Tap each cottage as it calls. Drag along the drifts to shape them.'}],
  pal:{sky:['#02040e','#0a1640','#1d3a7a'],sea:['#0c2048','#03060f'],hz:232,moon:[-290,-330,34],far:'#0a1230',shim:'#9fc8ff'},mu:{root:62,bpm:92},
  make(E){return window.CI3&&CI3.ok()?make3(E):this.make2(E)},
  make2(E){const L=land(E.seed),d=new Float32Array(N),lit=[0,0,0,0,0,0],fl=[],wi=[],full=new Uint8Array(N);let wind=0,wdir=1,windT=0,glass=0,order=[],cur=0,c0=0,c1=1,wishes=0,spT=0,pulse=0;
    const surf=i=>L.gy(colX(i))-d[i],cover=m=>{let s=0;for(let i=0;i<N;i++)s+=Math.min(d[i],m);return s/(N*m)},chim=k=>{const ct=L.cots[k],h=ct.h*(ct.tall?1.35:1);return[ct.x+ct.w*.2+4,L.gy(ct.x)-h-ct.w*.44]};
    return{act(n){if(n===1){spT=.4}if(n===2){c0=cover(44);c1=Math.min(.96,c0+.3);windT=0}if(n===3){order=[0,1,2,3,4,5].sort(()=>E.rnd()-.5);cur=0;pulse=0;for(let k=0;k<6;k++)if(lit[k]>=1)lit[k]=.5}},
      update(dt){const a=E.act;
        if(a===2){windT-=dt;if(windT<=0){windT=5+Math.random()*3;wdir=-wdir;A.noise(2.6,.1,480,.5)}wind=lerp(wind,wdir*300,dt*1.3);for(let i=0;i<N;i++){if(d[i]>3){const mv=Math.min(d[i],dt*2.4),j=cl(i+wdir,0,N-1);d[i]-=mv+dt*.4;d[j]+=mv}}}else wind=lerp(wind,Math.sin(E.t*.3)*36,dt);
        if(P.down&&P.y<surf(colI(P.x))-6){const n=Math.max(1,Math.round(270*dt));for(let k=0;k<n&&fl.length<540;k++)fl.push({x:P.x+(Math.random()-.5)*50,y:P.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*30+P.vx*.12,vy:60+Math.random()*80,s:1.4+Math.random()*2.2})}
        if(Math.random()<dt*16&&fl.length<540)fl.push({x:(Math.random()*2-1)*E.hw,y:-E.hh-10,vx:0,vy:50+Math.random()*60,s:1+Math.random()*2,amb:1});
        for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.vx+=(wind-f.vx)*dt*1.7+(Math.random()-.5)*70*dt;f.vy=Math.min(240,f.vy+240*dt);f.x+=f.vx*dt;f.y+=f.vy*dt;let dead=f.y>E.hh+20||Math.abs(f.x)>E.hw+80;
          if(!dead&&f.x>X0&&f.x<X1){const ci=colI(f.x);if(f.y>=surf(ci)){const add=f.amb?.16:.6;d[ci]=Math.min(66,d[ci]+add*.5);if(ci>0)d[ci-1]=Math.min(66,d[ci-1]+add*.25);if(ci<N-1)d[ci+1]=Math.min(66,d[ci+1]+add*.25);dead=true}}
          if(dead){fl[i]=fl[fl.length-1];fl.pop()}}
        for(let i=1;i<N-1;i++){const s=surf(i);for(const j of[i-1,i+1]){const df=surf(j)-s;if(df>8){const mv=Math.min(d[i],(df-8)*.22);d[i]-=mv;d[j]+=mv}}}
        if(a===0){for(let i=0;i<N;i+=3)if(!full[i]&&d[i]>=24){full[i]=1;E.hit(40)}E.set(cover(24)/.96)}
        if(a===1){spT-=dt;if(spT<=0){spT=.95;const k=Math.floor(Math.random()*6),[x,y]=chim(k);wi.push({x,y,k,ph:Math.random()*9})}}
        for(let i=wi.length-1;i>=0;i--){const w=wi[i];w.y-=88*dt;w.x+=Math.sin(E.t*2+w.ph)*34*dt+wind*.08*dt;if(Math.hypot(w.x-P.x,w.y-P.y)<56){wi.splice(i,1);wishes++;lit[w.k]=Math.max(lit[w.k],.5);E.hit(150,w.x,w.y);E.puff(w.x,w.y,14,'#ffd98a',{sp:160});A.note(wishes%10,.5);E.gain(1/12)}else if(w.y<-E.hh-20){wi.splice(i,1);if(a===1)E.miss(w.x,-E.hh+150,'a wish got away')}}
        if(a===2)E.set((cover(44)-c0)/Math.max(.05,c1-c0));
        if(a===3){pulse-=dt;const k=order[cur];if(k!=null&&pulse<=0){pulse=1.3;A.note(k,.35)}
          if(P.hit){let hitK=-1;L.cots.forEach((ct,j)=>{if(Math.abs(P.x-ct.x)<ct.w*.75&&Math.abs(P.y-(L.gy(ct.x)-ct.h*.7))<ct.h*1.4)hitK=j});
            if(hitK>=0&&hitK===k){lit[k]=1;cur++;E.hit(300,L.cots[k].x,L.gy(L.cots[k].x)-90);E.puff(L.cots[k].x,L.gy(L.cots[k].x)-40,26,'#ffd98a',{sp:220,life:1.2});A.note(cur+4,.7);A.note(cur+6,.5,.12);E.gain(1/6);pulse=.5}else if(hitK>=0&&lit[hitK]<1)E.miss(P.x,P.y-40,'not yet')}
          if(P.down&&P.sp>40){const i=colI(P.x);if(Math.abs(P.y-surf(i))<60){const mv=Math.min(d[i],70*dt),j=cl(i+(P.vx>0?5:-5),0,N-1);d[i]-=mv;d[j]=Math.min(66,d[j]+mv)}}
          if(cur>=6)glass=Math.min(1,glass+dt*.8)}},
      draw(g){scene(g,L,d,lit,E.t);g.fillStyle='#fff';for(const f of fl){g.globalAlpha=f.amb?.55:.95;g.fillRect(f.x,f.y,f.s,f.s)}g.globalAlpha=1;
        for(const w of wi){glow(g,w.x,w.y,40,'#ffd98a',.9);g.fillStyle='#fff6d8';star5(g,w.x,w.y,7,E.t*2+w.ph,4,.35);g.fill()}
        if(E.act===2&&E.mode==='play'){g.strokeStyle='rgba(220,235,255,.35)';g.lineWidth=1.5;for(let i=0;i<26;i++){const y=-E.hh+hsh(i)*E.hh*1.5,x=(((hsh(i+7)+E.t*.9*Math.sign(wind||1)*(.6+hsh(i)))%1+1)%1*2-1)*E.hw;g.beginPath();g.moveTo(x,y);g.lineTo(x-wind*.22,y+8);g.stroke()}}
        if(P.down&&E.mode==='play')glow(g,P.x,P.y,70,'#dff0ff',.5);
        if(E.act===3&&E.mode==='play'&&order[cur]!=null){const ct=L.cots[order[cur]],u=(E.t*1.1)%1;g.strokeStyle='rgba(255,217,138,'+(1-u)+')';g.lineWidth=3;g.beginPath();g.arc(ct.x,L.gy(ct.x)-ct.h*.6,30+u*50,0,TAU);g.stroke();glow(g,ct.x,L.gy(ct.x)-ct.h*.6,60,'#ffd98a',.5)}
        if(glass>0){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=5;g.beginPath();g.arc(0,-20,472,Math.PI,Math.PI+Math.PI*glass);g.stroke();glow(g,Math.cos(Math.PI+Math.PI*glass)*472,-20+Math.sin(Math.PI+Math.PI*glass)*472,60,'#ffffff',.9)}},
      rec(){const ok=cover(24)>.5;return{d:ok?resamp(Array.from(d),60).map(Math.round):demoD(E.seed%97),lit:lit.map(v=>v>=1?1:ok?v:1),w:wishes}}}},
  demo(r){const s=(r()*1e9)|0;return{seed:s,d:demoD(s%97),lit:[1,1,1,1,1,1],w:9}},
  title(rec,r){return pick(r,['Hushed','Drifted','Lamplit','Glass-Kept','Deep Midwinter','Snowbound'])+' '+pick(r,['Village','Hollow','Parish','Harbour'])+', '+words(rec.w)+(rec.w===1?' Wish':' Wishes')},
  piece(c,w,h,rec,t,meta){const R=292,cx=w/2,cy=392;let gr=c.createRadialGradient(cx,cy,60,cx,cy,620);gr.addColorStop(0,'#101a44');gr.addColorStop(1,'#03040b');c.fillStyle=gr;c.fillRect(0,0,w,h);
    c.save();c.beginPath();c.arc(cx,cy,R,0,TAU);c.clip();pSky(c,w,cy+R,this.pal,rec.seed,t,cy+R*.52,{moon:[cx-120,cy-170,22]});curtain(c,cx-R,cx+R,cy-70,170,'#6dffc7',t,rec.seed%7,.42,38);curtain(c,cx-R,cx+R,cy-110,130,'#9f8cff',t*.8,rec.seed%5+2,.25,30);
    c.translate(cx,cy+16);c.scale(R/470,R/470);scene(c,land(rec.seed),resamp(rec.d,N),rec.lit,t);E.snow(110,.35,.85,c,470,470,t);c.restore();
    gr=c.createRadialGradient(cx-90,cy-110,20,cx,cy,R);gr.addColorStop(0,'rgba(255,255,255,.13)');gr.addColorStop(.6,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(200,225,255,.22)');c.fillStyle=gr;c.beginPath();c.arc(cx,cy,R,0,TAU);c.fill();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.beginPath();c.arc(cx,cy,R,0,TAU);c.stroke();c.lineCap='round';c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=9;c.beginPath();c.arc(cx,cy,R-22,-2.5,-1.75);c.stroke();c.lineWidth=4;c.beginPath();c.arc(cx,cy,R-18,.5,.95);c.stroke();
    const gilt=meta.rank==='Gilded';gr=c.createLinearGradient(cx-230,0,cx+230,0);gr.addColorStop(0,gilt?'#5a4414':'#3a4254');gr.addColorStop(.5,gilt?'#f6e3a6':'#dfe8f5');gr.addColorStop(1,gilt?'#5a4414':'#3a4254');c.fillStyle=gr;c.beginPath();c.ellipse(cx,cy+R+6,214,44,0,0,TAU);c.fill();c.fillRect(cx-214,cy+R+6,428,36);c.beginPath();c.ellipse(cx,cy+R+42,214,44,0,0,TAU);c.fill();
    c.fillStyle='rgba(20,14,4,.75)';c.beginPath();c.ellipse(cx,cy+R+4,176,26,0,0,TAU);c.fill();glow(c,cx,cy+R,260,'#bfe6ff',.16)}});
})();

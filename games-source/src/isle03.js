/* ================= III · LANTERN REACH · steer ================= */
(()=>{
function fjord(seed){const s=seed%991*.37,mid=y=>(nz(y/420+s)-.5)*230,wid=y=>235+80*nz(y/300+s*2)-40*nz(y/90+s*3);return{L:y=>mid(y)-wid(y),R:y=>mid(y)+wid(y),mid}}
function lantern(c,x,y,s,heat,t){const fl=.85+.15*Math.sin(t*11)+.1*Math.sin(t*23);glow(c,x,y,s*(3.4+heat*3)*fl,'#ff9a4a',.5+heat*.3);glow(c,x,y,s*1.7,'#ffe6b0',.75);
  const gr=c.createLinearGradient(0,y-s,0,y+s);gr.addColorStop(0,'#fff0b8');gr.addColorStop(.55,'#ffb04a');gr.addColorStop(1,'#e0602a');c.fillStyle=gr;c.beginPath();c.moveTo(x-s*.42,y-s*.78);c.bezierCurveTo(x-s*.98,y-s*.3,x-s*.98,y+s*.4,x-s*.34,y+s*.78);c.lineTo(x+s*.34,y+s*.78);c.bezierCurveTo(x+s*.98,y+s*.4,x+s*.98,y-s*.3,x+s*.42,y-s*.78);c.closePath();c.fill();
  c.strokeStyle='rgba(120,40,10,.35)';c.lineWidth=1.2;for(const k of[-.45,0,.45]){c.beginPath();c.moveTo(x+k*s*.6,y-s*.78);c.quadraticCurveTo(x+k*s*1.7,y,x+k*s*.5,y+s*.78);c.stroke()}
  c.fillStyle='#3a1a08';c.fillRect(x-s*.44,y-s*.86,s*.88,s*.12);c.fillRect(x-s*.36,y+s*.74,s*.72,s*.1);glow(c,x,y+s*.2,s*.7,'#ffffff',.8*fl)}
const demoP=sd=>{const F=fjord(sd),o=[];for(let i=0;i<200;i++){const y=i*70;o.push(Math.round(F.mid(y)+Math.sin(i*.21+sd)*70))}return o};

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[.06,.22,-1],bloom:.7,snow:2200}),T=S.T,sc=S.scene,sd=E.seed%613,CH=120,NCH=4,NZ=14,NY=12;let open=0;
  const G=y=>30+6*Math.sin(y*.021+sd),wx=(s,y,z)=>s*(G(y)+9*nz2(y*.045+s*7+sd,z*.05+3)+z*.12-4.5),rock=new T.Color('#2c2a5c'),rock2=new T.Color('#45428a'),snow=new T.Color('#e6eeff'),c=new T.Color(),walls=[];
  const fill=w=>{const pa=w.geo.attributes.position,ca=w.geo.attributes.color;let i=0;for(let iy=0;iy<=NY;iy++)for(let iz=0;iz<=NZ;iz++,i++){const z=-160+iz/NZ*200,y=w.y0+iy/NY*CH,x=wx(w.s,y,z);pa.setXYZ(i,x,y,z);const sn=cl((Math.sin(y*.42+nz2(z*.08,y*.02+w.s)*5)-.5)*3);c.copy(rock).lerp(rock2,nz2(y*.03,z*.03+w.s*9)).lerp(snow,sn);ca.setXYZ(i,c.r,c.g,c.b)}pa.needsUpdate=ca.needsUpdate=true};
  for(const s of[-1,1])for(let k=0;k<NCH;k++){const geo=new T.BufferGeometry(),n=(NZ+1)*(NY+1),idx=[];geo.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));
    for(let iy=0;iy<NY;iy++)for(let iz=0;iz<NZ;iz++){const a=iy*(NZ+1)+iz,b=a+1,d=a+NZ+1,e=d+1;idx.push(a,b,d,b,e,d)}geo.setIndex(idx);const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,side:T.DoubleSide}));m.frustumCulled=false;sc.add(m);const w={geo,m,s,y0:-CH*.5+k*CH};fill(w);walls.push(w)}
  /* the paper lantern */
  const lan=new T.Group();sc.add(lan);const pm=new T.MeshBasicMaterial({color:new T.Color(2.2,1.1,.35),side:T.DoubleSide}),cap=S.mat('#3a1c14');S.add(new T.CylinderGeometry(1.7,1.3,3.8,8,1,true),pm,0,0,0,lan);S.add(new T.CylinderGeometry(1.8,1.8,.25,8),cap,0,1.95,0,lan);S.add(new T.CylinderGeometry(1.35,1.35,.25,8),cap,0,-1.95,0,lan);
  const lh=S.halo('#ff9f5a',36,.8);lan.add(lh);const ll=new T.PointLight('#ff9a4a',260,110,1.5);lan.add(ll);
  const clouds=[];for(let k=0;k<34;k++){const h=S.halo('#8fa4e0',150+Math.random()*120,0);h.material.blending=T.NormalBlending;h.position.set((Math.random()-.5)*520,-200,(Math.random()-.5)*300-60);sc.add(h);clouds.push({h,dx:(Math.random()-.5)*4,oy:Math.random()*14})}
  const iceG=new T.OctahedronGeometry(1,0),iceM=new T.MeshStandardMaterial({color:'#dff0ff',emissive:'#8fc4ff',emissiveIntensity:.9,flatShading:true,roughness:.2}),brk=S.mat('#3b3a78');
  let lx=0,ly=8,vx=0,flame=1,lastY=8,spT=1,wind=0,stars=0,got=0,side=1,hurt=0;const path=[],em=[],bc=[],ice=[],sr=[];
  S.floor=()=>Math.max(0,ly-75);const kill=(a,i)=>{sc.remove(a[i].o);a.splice(i,1)};
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    act(n){spT=.8},
    update(dt){const a=E.act,t=E.t,hold=P.down,lim=G(ly)-6+open*.4,tp=S.hit('z',0);
      wind=a===2?Math.sin(t*.7)*13+Math.sin(t*1.9)*6:lerp(wind,0,dt);if(tp)vx+=(cl(tp.x,-lim,lim)-lx)*dt*9;vx+=wind*dt*1.3;vx*=Math.exp(-dt*3.2);lx=cl(lx+vx*dt,-lim,lim);
      flame=cl(flame+(hold?.22:.05)*dt,.15,1);hurt=Math.max(0,hurt-dt);ly+=((a===3?3.6:4.4)+(hold?4.8:0))*(.45+.55*flame)*dt;while(ly-lastY>4){lastY+=4;if(path.length<200)path.push(Math.round(lx*9))}
      S.wind.set(wind*2.4,0,0);for(let k=0;k<(a===2?7:2);k++)S.flake(lx+(Math.random()-.5)*150-wind*3,ly+52+Math.random()*10,(Math.random()-.5)*110-10,wind*2,-11-Math.random()*8,0);
      if(a===3)open=lerp(open,170,dt*.22);for(const w of walls){w.m.position.x=w.s*open;if(w.y0+CH<ly-85){w.y0+=NCH*CH;fill(w)}}
      for(const cdl of clouds){const h=cdl.h;h.material.opacity=lerp(h.material.opacity,a===3?.11:0,dt*.5);h.position.y=a===3?lerp(h.position.y,ly-30+cdl.oy,dt*1.2):ly-200;h.position.x+=cdl.dx*dt}
      spT-=dt;if(spT<=0){const rx=()=>(E.rnd()*2-1)*(lim-5);
        if(a===0||(a===2&&E.rnd()<.3)){spT=a===0?.7:.5;em.push({o:S.orb('#ffb060',.5,rx(),ly+48,0),ph:E.rnd()*9})}
        else if(a===1){spT=3;side=-side;const y=ly+50,x=side*(Math.abs(wx(side,y,0))-2.5);S.add(new T.BoxGeometry(5,1,4),brk,x+side*1.5,y-1.4,0);const o=S.orb('#ffd27a',.9,x,y,0);o.halo.material.opacity=.15;bc.push({o,x,y,on:0,gone:0})}
        else if(a===2){spT=.5;const m=S.add(iceG,iceM,rx(),ly+62,0);m.scale.set(.7,2.6,.7);ice.push({o:m,vy:-24-E.rnd()*10})}
        else if(a===3){spT=.65;sr.push({o:S.orb('#fff1c8',.6,(E.rnd()*2-1)*34,ly+50,0),ph:E.rnd()*9})}}
      for(let i=em.length-1;i>=0;i--){const p=em[i].o.position;p.x+=Math.sin(t*1.6+em[i].ph)*3*dt;p.y+=1.5*dt;if(Math.hypot(p.x-lx,p.y-ly)<5.8){const q=S.P2(p);S.burst(p,10,'#ffb060',10,.8,4);kill(em,i);got++;flame=Math.min(1,flame+.18);E.hit(90,q[0],q[1]);A.note(got%9,.4);if(a===0)E.gain(1/12)}else if(p.y<ly-45)kill(em,i)}
      for(const b of bc){if(!b.on&&Math.hypot(b.x-lx,b.y-ly)<12){b.on=1;b.o.scale.setScalar(2.2);b.o.halo.material.opacity=.95;const q=S.P2(b.o.position);S.burst(b.o.position,30,'#ffd27a',22,1.3,8);E.hit(300,q[0],q[1]-40,'beacon lit');A.note(bc.length+3,.7);A.note(bc.length+5,.5,.12);E.gain(1/7)}
        if(!b.on&&!b.gone&&b.y<ly-30){b.gone=1;E.miss(lx*8,E.hh-220,'a beacon stays dark')}}
      for(let i=ice.length-1;i>=0;i--){const m=ice[i].o,p=m.position;p.y+=ice[i].vy*dt;p.x+=wind*dt*.5;m.rotation.y+=dt*2;if(Math.hypot(p.x-lx,p.y-ly)<3.6){const q=S.P2(p);S.burst(p,18,'#cfe6ff',18,.7,30);kill(ice,i);flame=Math.max(.15,flame-.36);hurt=.6;E.miss(q[0],q[1]-40,'ice');A.noise(.3,.2,2600,.8)}else if(p.y<ly-45)kill(ice,i)}
      if(a===2)E.gain(dt/24*(flame>.35?1:.35));
      for(let i=sr.length-1;i>=0;i--){const p=sr[i].o.position;p.x+=Math.sin(t+sr[i].ph)*2*dt;if(Math.hypot(p.x-lx,p.y-ly)<7.5){const q=S.P2(p);S.burst(p,22,'#fff1c8',20,1.2,2);kill(sr,i);stars++;E.hit(160,q[0],q[1],stars%4===0?'star':'');A.note(stars%10+4,.5);E.gain(1/13)}else if(p.y<ly-45)kill(sr,i)}},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play',k=E.W<E.H?1.4:1,fk=flame*(.86+.1*Math.sin(t*17)+.04*Math.sin(t*31));
      lan.position.set(lx,ly,0);lan.rotation.z=cl(-vx*.03,-.5,.5);pm.color.setRGB(2.2*fk+.25,1.1*fk+.08,.35*fk);lh.material.opacity=.22+.4*fk;lh.scale.setScalar(13+8*fk);ll.intensity=260*fk;
      S.shadowAt(0,ly,0);S.cam.position.set(lx*.35,ly+(play?3:12),(play?92:128)*k);S.cam.lookAt(lx*.35,ly+(play?11:5),0);S.render(t,dt);if(!play)return;const q=S.P2(lan.position);
      if(E.act===2){g.lineWidth=5;g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(q[0],q[1],58,0,TAU);g.stroke();g.strokeStyle=flame>.35?'rgba(255,190,110,.9)':'rgba(255,90,90,.95)';g.beginPath();g.arc(q[0],q[1],58,-Math.PI/2,-Math.PI/2+TAU*flame);g.stroke();
        g.strokeStyle='rgba(220,235,255,.3)';g.lineWidth=1.5;for(let i=0;i<22;i++){const y=-E.hh+hsh(i)*E.hh*1.7,x=(((hsh(i+7)+t*.8*Math.sign(wind||1)*(.6+hsh(i)))%1+1)%1*2-1)*E.hw;g.beginPath();g.moveTo(x,y);g.lineTo(x-wind*5,y+8);g.stroke()}}
      if(hurt>0)glow(g,q[0],q[1],160,'#bfe0ff',hurt*.6);for(const b of bc)if(!b.on&&!b.gone)S.call(g,b.o.position,'#ffd27a',22)},
    rec(){const b=bc.slice(0,9).map(x=>x.on?1:0);while(b.length<9)b.push(bc.length?(b.length%3?1:0):1);return{p:path.length>40?path.slice():demoP(E.seed),b,s:stars}}}}
ISLES.push({n:'Lantern Reach',c:'#ff9f5a',verb:'Steer',lede:'Paper lanterns climb the cliffs, each one carrying a passenger\'s wish. This one is yours.',keep:'Your flight as a ribbon of light over the cliffs.',
  acts:[{t:'Drift',h:'Move to steer. Hold to burn hotter and rise. Gather embers for oil.'},{t:'The Beacons',h:'Fly close to each beacon on the cliffs to light it.'},{t:'The Squall',h:'Ice is falling and the wind is up. Keep your flame.'},{t:'Above the Clouds',h:'The cliffs fall away. Gather the stars.'}],
  pal:{sky:['#01020a','#0a1030','#2a1e48'],sea:['#0a1030','#03050f'],hz:null,stars:300,moon:[310,-360,26]},mu:{root:57,bpm:88,minor:true},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){const F=fjord(E.seed),path=[];let lx=0,alt=0,oil=.8,heat=0,a0=0,goal=3400,em=[],bc=[],ice=[],st=[],hurt=0,wind=0,open=0,nextEm=300,nextIce=0,lit=0,lastS=0,stars=0,vy=95;const LY=190,sy=wy=>LY-(wy-alt);
    return{act(n){a0=alt;if(n===0)goal=3300;if(n===1){bc=[];for(let i=0;i<9;i++){const wy=alt+700+i*430,left=i%2===0;bc.push({wy,left,on:0,done:0})}}if(n===2){goal=3600;ice=[]}if(n===3){st=[];for(let i=0;i<16;i++)st.push({wy:alt+800+i*250,x:Math.sin(i*.9+E.seed%7)*300,done:0})}},
      update(dt){const a=E.act;hurt=Math.max(0,hurt-dt);open=lerp(open,a===3?1:0,dt*.6);
        const burn=P.down&&oil>0;heat=lerp(heat,burn?1:0,dt*4);oil=cl(oil-(burn?.085:0)*dt+.012*dt);vy=lerp(vy,burn?215:105,dt*2.5);alt+=vy*dt;
        wind=a===2?Math.sin(E.t*.7)*150+Math.sin(E.t*2.3)*60:Math.sin(E.t*.4)*20;lx+=cl((P.x-lx)*4.5,-460,460)*dt+wind*dt;
        const wl=F.L(alt)-open*900+26,wr=F.R(alt)+open*900-26;if(lx<wl||lx>wr){lx=cl(lx,wl,wr);if(hurt<=0&&open<.3){hurt=1.1;oil=Math.max(0,oil-.12);E.miss(lx,LY-70,'scraped the cliff');E.puff(lx,LY,16,'#ffb86a',{sp:200});A.thump(.5)}}
        if(alt-lastS>70){lastS=alt;path.push(Math.round(lx));if(path.length>260)path.splice(0,1)}
        if(alt>nextEm){nextEm=alt+150+Math.random()*130;const wy=alt+700;em.push({wy,x:F.mid(wy)+(Math.random()-.5)*((F.R(wy)-F.L(wy))*.6+open*400)})}
        for(let i=em.length-1;i>=0;i--){const e=em[i],y=sy(e.wy);if(Math.hypot(e.x-lx,y-LY)<50){em.splice(i,1);oil=cl(oil+.14);E.hit(60,e.x,y-30);A.note((lit++)%10,.3);E.puff(e.x,y,8,'#ffc070',{sp:120})}else if(y>E.hh+40)em.splice(i,1)}
        if(a===0||a===2)E.set((alt-a0)/goal);
        for(const b of bc){if(b.done)continue;const bx=b.left?F.L(b.wy)+14:F.R(b.wy)-14,y=sy(b.wy);if(Math.hypot(bx-lx,y-LY)<135){b.done=1;b.on=1;E.hit(220,bx,y-40,'lit');E.puff(bx,y,26,'#ffd27a',{sp:240,life:1.2});A.bell(A.root+12,.7);A.bell(A.root+19,.5,.1);E.gain(1/9)}else if(y>E.hh+30){b.done=1;if(a===1){E.miss(bx,E.hh-170,'dark');E.gain(1/9)}}}
        if(a===2){nextIce-=dt;if(nextIce<=0){nextIce=.42;const wy=alt+E.hh+LY+60;ice.push({x:F.mid(wy)+(Math.random()-.5)*(F.R(wy)-F.L(wy))*.8,y:-E.hh-40,v:230+Math.random()*160,r:Math.random()*9,s:10+Math.random()*12})}}
        for(let i=ice.length-1;i>=0;i--){const c=ice[i];c.y+=c.v*dt;c.x+=wind*.5*dt;c.r+=dt*3;if(Math.hypot(c.x-lx,c.y-LY)<c.s+24&&hurt<=0){hurt=1.1;oil=Math.max(0,oil-.2);E.miss(lx,LY-70,'ice!');E.puff(lx,LY,20,'#bfe6ff',{sp:260});A.noise(.3,.25,2600,2);ice.splice(i,1)}else if(c.y>E.hh+40){ice.splice(i,1);if(a===2&&Math.random()<.35)E.hit(30)}}
        for(const s of st){if(s.done)continue;const y=sy(s.wy);if(Math.hypot(s.x-lx,y-LY)<70){s.done=1;stars++;E.hit(250,s.x,y-40);E.puff(s.x,y,30,'#fff6d8',{sp:300,life:1.3});A.note(stars+3,.7);A.note(stars+5,.4,.1);E.gain(1/16)}else if(y>E.hh+30){s.done=1;if(a===3){E.miss(s.x,E.hh-170,'passed');E.gain(1/16)}}}},
      draw(g){const hw=E.hw,hh=E.hh,top=alt+(hh+LY),bot=alt-(hh-LY);
        if(open>.02){for(let i=0;i<9;i++){const y=((hsh(i)*2400+alt*.5+i*300)%(hh*2+500))-hh-250,x=(hsh(i+4)*2-1)*hw;g.globalAlpha=open*.5;glow(g,x,y,260+hsh(i)*200,'#5a4a8a',.5);glow(g,x+90,y+20,220,'#8a7ab0',.3)}g.globalAlpha=1}
        for(const side of[-1,1]){const fn=side<0?F.L:F.R,off=side*open*900,gr=g.createLinearGradient(side*hw,0,0,0);gr.addColorStop(0,'#05060f');gr.addColorStop(1,'#111a3c');g.fillStyle=gr;g.beginPath();g.moveTo(side*(hw+20),hh+20);for(let wy=bot-20;wy<=top+20;wy+=22)g.lineTo(fn(wy)+off,sy(wy));g.lineTo(side*(hw+20),-hh-20);g.closePath();g.fill();
          g.strokeStyle='rgba(150,190,255,.38)';g.lineWidth=2.5;g.beginPath();for(let wy=bot-20;wy<=top+20;wy+=22){const x=fn(wy)+off,y=sy(wy);wy===bot-20?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
          g.strokeStyle='rgba(120,150,220,.1)';g.lineWidth=1.5;for(let k=Math.floor(bot/130);k<top/130;k++){const wy=k*130+hsh(k)*60,x=fn(wy)+off,y=sy(wy);g.beginPath();g.moveTo(x,y);g.lineTo(x+side*(60+hsh(k+3)*180),y+hsh(k)*30-15);g.stroke()}}
        for(const b of bc){const bx=b.left?F.L(b.wy)+14:F.R(b.wy)-14,y=sy(b.wy);if(y<-hh-60||y>hh+60)continue;g.fillStyle='#1c1408';g.fillRect(bx-5,y-8,10,34);g.fillStyle=b.on?'#ffd27a':'#3a3050';g.beginPath();g.arc(bx,y-14,11,0,TAU);g.fill();if(b.on){glow(g,bx,y-14,150,'#ffb85a',.65);glow(g,bx,y-14,40,'#fff0c8',.9)}else{const u=(E.t*1.2)%1;g.strokeStyle='rgba(255,210,122,'+(.8-u*.8)+')';g.lineWidth=2;g.beginPath();g.arc(bx,y-14,20+u*110,0,TAU);g.stroke()}}
        for(const e of em){const y=sy(e.wy);glow(g,e.x,y,26,'#ffb060',.9);glow(g,e.x,y,8,'#fff4d0',1)}
        g.fillStyle='#dff0ff';for(const c of ice){g.save();g.translate(c.x,c.y);g.rotate(c.r);g.globalAlpha=.9;g.beginPath();g.moveTo(0,-c.s);g.lineTo(c.s*.45,0);g.lineTo(0,c.s);g.lineTo(-c.s*.45,0);g.fill();g.restore();glow(g,c.x,c.y,c.s*2,'#9fd0ff',.5)}
        for(const s of st){if(s.done)continue;const y=sy(s.wy);glow(g,s.x,y,70,'#fff0c0',.8);g.fillStyle='#fffbe8';star5(g,s.x,y,16,E.t,4,.3);g.fill()}
        g.strokeStyle='rgba(255,180,100,.5)';g.lineWidth=3;g.beginPath();for(let i=0;i<path.length;i++){const y=sy(lastS-(path.length-1-i)*70);if(y>hh+50)continue;g.lineTo(path[i],y)}g.lineTo(lx,LY);g.stroke();
        if(hurt>0&&Math.sin(E.t*40)>0)g.globalAlpha=.5;lantern(g,lx,LY,30,heat,E.t);g.globalAlpha=1;
        g.fillStyle='rgba(6,9,24,.6)';rr(g,-hw+22,-70,12,240,6);g.fill();g.fillStyle=oil>.25?'#ffb04a':'#ff5a4a';rr(g,-hw+24,-68+236*(1-oil),8,Math.max(2,236*oil),4);g.fill();g.font='600 12px Cinzel,serif';g.textAlign='left';g.fillStyle='rgba(243,220,154,.8)';g.fillText('OIL',-hw+18,188);
        if(E.act===2)E.snow(120,wind/60,.8)},
      rec(){return{p:path.length>40?path.slice():demoP(E.seed),b:bc.length?bc.map(b=>b.on):[1,1,1,0,1,1,1,1,0],s:stars}}}},
  demo(r){const s=(r()*1e9)|0;return{seed:s,p:demoP(s),b:[1,1,1,1,0,1,1,1,1],s:13}},
  title(rec,r){const b=rec.b.filter(Boolean).length;return pick(r,['Wish','Ascent','Ember','Vigil','Passage'])+' over '+words(b)+(b===1?' Beacon':' Beacons')},
  piece(c,w,h,rec,t,meta){pSky(c,w,h,this.pal,rec.seed,t,h,{stars:230,moon:[560,120,20]});const F=fjord(rec.seed),p=rec.p,n=p.length,Y=i=>830-i/(n-1)*700,X=x=>w/2+x*.52,wy=i=>i*70*(200/n);
    for(let i=0;i<5;i++)glow(c,w*hsh(i+rec.seed%13),150+hsh(i+3)*90,200,'#4a3a7a',.35);
    for(const side of[-1,1]){const fn=side<0?F.L:F.R,gr=c.createLinearGradient(side<0?0:w,0,w/2,0);gr.addColorStop(0,'#04050d');gr.addColorStop(1,'#141d44');c.fillStyle=gr;c.beginPath();c.moveTo(side<0?0:w,h);for(let i=0;i<n;i++){const k=Math.max(0,1-i/(n*.86));c.lineTo(X(fn(wy(i))*(1+.2*(1-k)))+side*(1-k)*380,Y(i))}c.lineTo(side<0?0:w,0);c.closePath();c.fill();
      c.strokeStyle='rgba(150,190,255,.4)';c.lineWidth=1.6;c.beginPath();for(let i=0;i<n*.86;i++){const k=Math.max(0,1-i/(n*.86)),x=X(fn(wy(i))*(1+.2*(1-k)))+side*(1-k)*380;i?c.lineTo(x,Y(i)):c.moveTo(x,Y(i))}c.stroke()}
    rec.b.forEach((on,i)=>{const k=Math.round((.18+i/9*.5)*(n-1)),left=i%2===0,x=X((left?F.L:F.R)(wy(k)))+(left?8:-8),y=Y(k);c.fillStyle=on?'#ffd27a':'#3a3050';c.beginPath();c.arc(x,y,4,0,TAU);c.fill();if(on)glow(c,x,y,46+6*Math.sin(t*2+i),'#ffb85a',.7)});
    const head=(t*.06)%1;for(let pass=0;pass<2;pass++){c.strokeStyle=pass?'#fff2cc':'rgba(255,150,70,.55)';c.lineWidth=pass?2:9;c.lineJoin='round';c.lineCap='round';c.beginPath();for(let i=0;i<n;i++){const x=X(p[i]),y=Y(i);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
    for(let i=0;i<n;i+=3){const u=i/n,d=((head-u)%1+1)%1;glow(c,X(p[i]),Y(i),10+Math.exp(-d*9)*34,'#ffb060',.35+Math.exp(-d*9)*.6)}
    for(let i=0;i<Math.min(16,rec.s);i++){const a=i*2.4,rr2=30+i*9;glow(c,X(p[n-1])+Math.cos(a)*rr2,Y(n-1)-20+Math.sin(a)*rr2*.5,12,'#fff6d8',.8)}
    const hi=Math.min(n-1,Math.floor(head*n));lantern(c,X(p[hi]),Y(hi),meta.rank==='Gilded'?17:14,.6,t);glow(c,w/2,860,300,'#ff9f5a',.18)}});
})();

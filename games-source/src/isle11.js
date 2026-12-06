/* ================= XI · CHIMNEY ROW · deliver ================= */
(()=>{
const GY=330,WALL=['#141a3a','#1a1636','#101c34','#1c1430','#0e1830'],GC=['#e0364a','#2fbf7f','#3f8fff','#f3dc9a'];
/* one house. hs = [w,h,chimneyOffset,delivered,style,chimneyWidth] ; x = left edge */
function house(c,x,hs,t,smoke=0,gold=0){const[w,h,co,del,sty,cw]=hs,top=GY-h,rf=sty%2?w*.34:w*.2,cx=x+w/2+co,ct=top-rf*.55-26;
  c.fillStyle=gold?'#6b5119':'#241a22';c.fillRect(cx-cw/2,ct,cw,rf+34);c.fillStyle=gold?'#f3dc9a':'#eef4ff';c.fillRect(cx-cw/2-4,ct-6,cw+8,8);c.fillStyle='#05060c';c.fillRect(cx-cw/2+4,ct-4,cw-8,5);
  c.fillStyle=WALL[sty%5];c.fillRect(x,top,w,h);c.fillStyle='#0a0c1c';c.beginPath();c.moveTo(x-8,top+2);c.lineTo(x+w/2,top-rf);c.lineTo(x+w+8,top+2);c.fill();c.fillStyle='#e6eefc';c.beginPath();c.moveTo(x-10,top+2);c.lineTo(x+w/2,top-rf-4);c.lineTo(x+w+10,top+2);c.lineTo(x+w-4,top-6);c.lineTo(x+w/2,top-rf+8);c.lineTo(x+4,top-6);c.fill();
  const cols=w>120?3:2,rows=Math.max(1,Math.floor((h-40)/52));for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const wx=x+w*(k+.5)/cols-9,wy=top+18+r*52,on=del&&hsh(sty*7+r*3+k)>.25;c.fillStyle=on?'#ffd98a':'#0a0e22';c.fillRect(wx,wy,18,24);if(on)glow(c,wx+9,wy+12,40*(.8+.2*Math.sin(t*4+k+r)),'#ffb85a',.5)}
  c.fillStyle='#07080f';c.fillRect(x+w/2-9,GY-34,18,34);if(del){glow(c,cx,ct-8,50,'#ffd27a',.5);c.fillStyle=GC[sty%4];c.fillRect(x+w/2+16,GY-16,14,14)}
  if(smoke>0)for(let i=0;i<5;i++){const u=(t*.6+i/5)%1;c.fillStyle='rgba(200,205,225,'+(.5*smoke*(1-u))+')';c.beginPath();c.arc(cx+Math.sin(u*5+i)*10+u*26,ct-10-u*90,8+u*18,0,TAU);c.fill()}
  return[cx,ct,cw]}
function skiff(c,x,y,t,sc=1){c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(Math.sin(t*2)*.04);glow(c,46,-30,90,'#ffd27a',.6);c.strokeStyle='#d4af5a';c.lineWidth=3;c.beginPath();c.moveTo(-50,26);c.quadraticCurveTo(0,34,56,24);c.quadraticCurveTo(66,22,64,12);c.stroke();c.beginPath();c.moveTo(-30,14);c.lineTo(-30,27);c.moveTo(30,14);c.lineTo(30,27);c.stroke();
  c.fillStyle='#7a1a26';c.beginPath();c.moveTo(-56,-8);c.quadraticCurveTo(-48,18,-20,16);c.lineTo(40,16);c.quadraticCurveTo(62,12,66,-12);c.lineTo(40,-4);c.lineTo(-40,-4);c.closePath();c.fill();c.strokeStyle='#f3dc9a';c.lineWidth=2;c.beginPath();c.moveTo(-56,-8);c.lineTo(-40,-4);c.lineTo(40,-4);c.lineTo(66,-12);c.stroke();
  c.fillStyle='#3a2a18';c.beginPath();c.arc(-24,-14,18,0,TAU);c.fill();c.fillStyle='#10142c';c.beginPath();c.ellipse(12,-16,10,14,0,0,TAU);c.fill();c.fillStyle='#f0d8b8';c.beginPath();c.arc(14,-34,7,0,TAU);c.fill();c.strokeStyle='#e0364a';c.lineWidth=4;c.beginPath();c.moveTo(10,-28);c.quadraticCurveTo(-8,-26+Math.sin(t*8)*4,-22,-32+Math.sin(t*6)*5);c.stroke();
  c.strokeStyle='#d4af5a';c.lineWidth=2;c.beginPath();c.moveTo(46,-4);c.lineTo(46,-28);c.stroke();c.fillStyle='#fff0c0';c.beginPath();c.arc(46,-32,6,0,TAU);c.fill();c.restore()}
const mk=(r,act)=>[Math.round(92+r()*70),Math.round(110+r()*(act>0?170:110)),Math.round((r()-.5)*40),0,Math.floor(r()*10),Math.round(act===0?50:act===3?36+r()*10:40+r()*10)];
const demoH=r=>{const o=[];for(let i=0;i<12;i++){const h=mk(r,1);h[3]=r()<.8?1:0;o.push(h)}return o};

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[.32,.2,-.93],moonc:'#fff0d8',bloom:.85,hemiI:3.3,hemi:0x6a78d8}),T=S.T,sc=S.scene,r=RNG(E.seed),V=new T.Vector3(),SP=24,GR=46,HD=13;
  const snowM=S.mat('#e6edfb'),chimM=S.mat('#3a2030'),goldM=S.mat('#c89a3a','#ffb040',.7),wood=S.mat('#4a2c2c'),W3=['#3a2c5a','#4a2c50','#2c3a62','#50304a','#2c4660'].map(c=>S.mat(c)),far=S.mat('#1c1c44'),boxG=new T.BoxGeometry(1,1,1),roofG=new T.ConeGeometry(.75,1,4),winG=new T.PlaneGeometry(1.5,2.1);roofG.rotateY(Math.PI/4);
  S.add(new T.BoxGeometry(8000,3,74),snowM,3600,0,-18.5);S.floor=(x,z)=>z<18?1.5:0;
  const hs=[],done=[],par=[],GM=GC.map(c=>S.mat(c,c,.5));let sx=-10,sy=46,hk=0,speed=13,wind=0,cd=0,vy=0,pi=0;
  const mkH=()=>{hk++;const spec=mk(E.rnd,E.act),x=hk*SP,w=spec[0]*.13,h=spec[1]*.1,cw=spec[5]*.085,off=spec[2]*.1,gold=E.act===3&&hk%4===0,g=new T.Group();g.position.set(x,1.5,0);
    const b=new T.Mesh(boxG,W3[spec[4]%5]);b.scale.set(w,h,HD);b.position.y=h/2;g.add(b);const rf=new T.Mesh(roofG,snowM);rf.scale.set(w*1.04,6,HD*1.04);rf.position.y=h+3;g.add(rf);const ch=new T.Mesh(boxG,gold?goldM:chimM);ch.scale.set(cw,6.5,cw);ch.position.set(off,h+5,0);g.add(ch);const cap=new T.Mesh(boxG,snowM);cap.scale.set(cw+.5,.5,cw+.5);cap.position.set(off,h+8.4,0);g.add(cap);
    const wm=new T.MeshBasicMaterial({color:'#12152e'}),nc=Math.max(2,Math.floor(w/4.2)),nr=Math.max(1,Math.floor(h/6));for(let i=0;i<nc;i++)for(let j=0;j<nr;j++){const m=new T.Mesh(winG,wm);m.position.set((i-(nc-1)/2)*(w/nc),3.4+j*5.6,HD/2+.02);g.add(m)}
    const dr=new T.Mesh(boxG,wood);dr.scale.set(1.8,3,.2);dr.position.set(w*.3,1.5,HD/2);g.add(dr);const halo=S.halo('#ffb45a',44,0);halo.position.set(0,h*.5,HD/2+2);g.add(halo);
    const fb=new T.Mesh(boxG,far);fb.scale.set(15+r()*8,16+r()*26,12);fb.position.set(11+r()*4,fb.scale.y/2,-34);g.add(fb);const fr=new T.Mesh(roofG,snowM);fr.scale.set(fb.scale.x*1.04,6,12.5);fr.position.set(fb.position.x,fb.scale.y+3,-34);g.add(fr);if(r()<.6){const m=new T.Mesh(winG,S.lit(new T.Color(2.4,1.6,.7)));m.position.set(fb.position.x+(r()-.5)*8,fb.scale.y*.6,-27.9);g.add(m)}
    const lp=new T.Mesh(boxG,wood);lp.scale.set(.35,7,.35);lp.position.set(12,3.5,15.5);g.add(lp);const lo=S.orb('#ffcf8a',.45,12,7.4,15.5,g);lo.halo.material.opacity=.5;sc.add(g);
    hs.push({g,x,w,h,cx:x+off,cw,top:1.5+h+8.4,wm,halo,gold,lit:0,spec,ph:r()})},
    roofY=(h,x)=>{const dx=Math.abs(x-h.x);return dx<h.w/2?1.5+h.h+6*(1-dx/(h.w/2))*.85:1.5},smoking=(h,t)=>E.act===2&&((t*.42+h.ph)%1)<.42;
  /* the skiff */
  const sk=new T.Group();sc.add(sk);S.add(new T.BoxGeometry(7.5,1.3,2.8),wood,0,0,0,sk);const bow=S.add(new T.ConeGeometry(1.5,3,4),wood,5,0,0,sk);bow.rotation.z=-Math.PI/2;bow.scale.set(.62,1,1.3);S.add(new T.BoxGeometry(.2,4,.2),wood,-1,2.4,0,sk);S.orb('#ffcf8a',.4,-1,4.6,0,sk);GC.forEach((c,i)=>S.add(boxG,GM[i],-2.4+i*1.3,1.2,(i%2-.5)*.8,sk));const rn=S.add(new T.BoxGeometry(8.5,.2,.3),S.lit(new T.Color(2.6,1.9,.8)),0,-.9,0,sk);const sh2=S.halo('#ffc8d8',26,.35);sh2.position.y=-1;sk.add(sh2);
  const deliver=(h,p)=>{const top=V.set(h.cx,h.top,0),q=S.P2(top);sc.remove(p.o);p.gone=1;if(h.lit){E.hit(40,q[0],q[1]-50,'again');return}h.lit=1;h.spec[3]=1;h.wm.color.setRGB(3.2,2.2,1);h.halo.material.opacity=.7;S.burst(top,h.gold?44:24,h.gold?'#ffd27a':'#ffc8d8',16,1.2,10);E.hit(h.gold?400:200,q[0],q[1]-60,h.gold?'gold':'');A.note(E.hits%9+(h.gold?4:0),.6);if(h.gold)A.note(E.hits%9+7,.5,.1);E.gain((h.gold?2:1)/(E.act===3?10:8))};
  for(let i=0;i<8;i++)mkH();
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    act(n){},
    update(dt){const a=E.act,t=E.t;speed=lerp(speed,[13,14,14,19][a],dt);sx+=speed*dt;const tp=S.hit('z',0),ny=tp?cl(tp.y,42,60):sy;vy=(lerp(sy,ny,Math.min(1,dt*5))-sy)/Math.max(dt,.001);sy+=vy*dt;wind=a===1?Math.sin(t*.6)*15:a===3?Math.sin(t*.5)*7:0;S.wind.set(wind*2,0,0);
      for(let k=0;k<3;k++)S.flake(sx+20+(Math.random()-.5)*190,74,(Math.random()-.5)*90,wind,-10-Math.random()*7,0);while(hk*SP<sx+190)mkH();while(hs.length&&hs[0].x<sx-80){const h=hs.shift();done.push(h.spec.slice());if(done.length>12)done.shift();sc.remove(h.g)}
      cd-=dt;if(P.hit&&cd<=0){cd=.26;const g2=new T.Group();g2.add(new T.Mesh(boxG,GM[pi++%4]));const rb=new T.Mesh(boxG,snowM);rb.scale.set(1.04,1.04,.25);g2.add(rb);g2.scale.setScalar(1.7);g2.position.set(sx+1,sy-1.8,0);sc.add(g2);par.push({o:g2,x:sx+1,y:sy-1.8,vx:speed,vy:-2,dead:0});A.pluck(A.deg(pi%5)+12,.35)}
      for(let i=par.length-1;i>=0;i--){const p=par[i],py=p.y;p.vx+=wind*dt;p.vy-=GR*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.o.position.set(p.x,p.y,0);p.o.rotation.z+=dt*3;p.o.rotation.x+=dt*2;const h=hs.find(q=>Math.abs(p.x-q.x)<SP/2);
        if(h&&!p.dead){if(py>h.top&&p.y<=h.top&&Math.abs(p.x-h.cx)<h.cw/2+1.25){if(smoking(h,t)){p.vy=26;p.vx=speed+(Math.random()-.5)*16;p.dead=1;const q=S.P2(p.o.position);E.miss(q[0],q[1]-50,'spat back');A.noise(.25,.2,500,.6)}else deliver(h,p)}
          else if(p.y<roofY(h,p.x)){p.dead=1;p.vy=13;p.vx=speed*.4;if(roofY(h,p.x)>4){const q=S.P2(p.o.position);E.miss(q[0],q[1]-40,'on the roof');A.thump(.3,140)}}}
        if(p.gone||p.y<1||p.x<sx-70){if(!p.gone)sc.remove(p.o);par.splice(i,1)}}
      if(a===2)for(const h of hs)if(smoking(h,t)&&Math.abs(h.x-sx)<110&&Math.random()<.5)S.spark(h.cx+(Math.random()-.5),h.top+.5,0,(Math.random()-.5)*3,9+Math.random()*5,0,'#8a8fb0',1.2,-2)},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play',a=E.act,k=E.W<E.H?1.5:1;sk.position.set(sx,sy+Math.sin(t*2)*.4,0);sk.rotation.z=cl(vy*.012,-.3,.3);rn.material.color.setRGB(2.6+Math.sin(t*5),1.9,.8);
      S.shadowAt(sx+20,10,0);S.cam.position.set(sx+(play?16:26),play?37:30,(play?96:118)*k);S.cam.lookAt(sx+(play?18:26),play?27:22,0);S.render(t,dt);if(!play)return;
      if(a<3){let x=sx+1,y=sy-1.8,vx2=speed,vy2=-2;g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<22;i++){vx2+=wind*.06;vy2-=GR*.06;x+=vx2*.06;y+=vy2*.06;const h=hs.find(q=>Math.abs(x-q.x)<SP/2);if(y<(h?Math.max(roofY(h,x),Math.abs(x-h.cx)<h.cw/2+1?h.top:0):1.5))break;if(i%2===0){const q=S.P2(V.set(x,y,0));g.beginPath();g.arc(q[0],q[1],3,0,TAU);g.fill()}}}
      for(const h of hs){if(h.lit||h.x<sx-8||h.x>sx+70)continue;const q=S.P2(V.set(h.cx,h.top+.5,0));if(!q[2])continue;if(smoking(h,t)){g.strokeStyle='rgba(255,110,110,.9)';g.lineWidth=3;g.beginPath();g.moveTo(q[0]-14,q[1]-34);g.lineTo(q[0]+14,q[1]-6);g.moveTo(q[0]+14,q[1]-34);g.lineTo(q[0]-14,q[1]-6);g.stroke()}else glow(g,q[0],q[1]-14,h.gold?44:26,h.gold?'#ffd27a':'#ffc8d8',h.gold?.9:.6)}
      if(a===1||a===3){const d=Math.sign(wind)||1,m=Math.abs(wind)/15;g.strokeStyle='rgba(220,235,255,.8)';g.lineWidth=3;g.lineCap='round';const x0=0,y0=-E.hh+150;g.beginPath();g.moveTo(x0-d*50*m,y0);g.lineTo(x0+d*50*m,y0);g.lineTo(x0+d*50*m-d*14,y0-10);g.moveTo(x0+d*50*m,y0);g.lineTo(x0+d*50*m-d*14,y0+10);g.stroke()}},
    rec(){const all=done.concat(hs.filter(h=>h.x<sx+40).map(h=>h.spec.slice())).slice(-12);return{hs:all.length>=8&&all.some(h=>h[3])?all:demoH(RNG(E.seed)),n:E.hits}}}}
ISLES.push({n:'Chimney Row',c:'#ff8fa8',verb:'Deliver',lede:'One street, one night, and a skiff full of parcels. Every chimney is asleep and waiting.',keep:'The street at midnight, lit wherever you delivered.',
  acts:[{t:'First Deliveries',h:'Move up and down to fly. Tap to drop a parcel so it falls into the chimney.'},{t:'Crosswind',h:'The wind carries your parcels. Watch the dotted line and lead the drop.'},{t:'Chimney Smoke',h:'A smoking chimney spits the parcel back. Wait for the gap.'},{t:'The Long Street',h:'Faster now. Gold chimneys count double. No more dotted line.'}],
  pal:{sky:['#02030c','#101440','#3a2858'],sea:['#141440','#05060f'],hz:300,moon:[250,-320,54],moonc:'#fff0d8',far:'#0a0c28',shim:'#ffc8d8'},mu:{root:67,bpm:116},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){const SX=-250,hs=[],gifts=[],done=[];let sy=-240,nx=0,v=190,wind=0,windT=0,cool=0,del=0,need=8,flash=0;
    const add=()=>{const h=mk(E.rnd,E.act);h.x=nx;h.sm=E.act===2&&E.rnd()<.6?1.8+E.rnd()*1.4:0;h.ph=E.rnd()*6;h.gold=E.act===3&&E.rnd()<.28;nx+=h[0]+26+E.rnd()*50;hs.push(h)};
    nx=-E.hw-40;for(let i=0;i<14;i++)add();
    const vxOf=()=>-v*.25+wind,chim=h=>{const rf=h[4]%2?h[0]*.34:h[0]*.2;return[h.x+h[0]/2+h[2],GY-h[1]-rf*.55-26,h[5]]};
    return{act(n){need=[8,9,9,12][n];del=0;v=n===3?265:n===2?200:190;wind=0;windT=1;hs.forEach(h=>{if(h.x>E.hw){h.sm=n===2&&E.rnd()<.6?1.8+E.rnd()*1.4:0;h.gold=n===3&&E.rnd()<.28}})},
      update(dt){const a=E.act,t=E.t;cool=Math.max(0,cool-dt);flash=Math.max(0,flash-dt*3);sy=lerp(sy,cl(P.y,-390,-110),dt*7);
        if(a>=1){windT-=dt;if(windT<=0){windT=3+Math.random()*2.5;wind=(Math.random()<.5?-1:1)*(70+Math.random()*(a===3?120:100))}}
        for(const h of hs)h.x-=v*dt;while(hs.length&&hs[0].x+hs[0][0]<-E.hw-80){const h=hs.shift();nx=hs.length?nx:nx;done.push([h[0],h[1],h[2],h[3],h[4],h[5]]);if(done.length>12)done.shift()}nx-=v*dt;while(nx<E.hw+260)add();
        if(P.hit&&cool<=0&&E.mode==='play'){cool=.3;gifts.push({x:SX+8,y:sy+22,vx:vxOf(),vy:60,c:Math.floor(Math.random()*4),r:0});A.pluck(A.deg(3)+12,.4)}
        for(let i=gifts.length-1;i>=0;i--){const q=gifts[i],py=q.y;q.vx=lerp(q.vx,vxOf(),dt*1.5);q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=dt*5;let gone=false;
          for(const h of hs){if(q.x<h.x-12||q.x>h.x+h[0]+12)continue;const[cx,ct,cw]=chim(h),top=GY-h[1];
            if(py<=ct&&q.y>=ct-4&&Math.abs(q.x-cx)<cw/2+5){const smoking=h.sm&&((t+h.ph)%h.sm)<h.sm*.5;if(smoking){q.vy=-380;q.vx=(q.x<cx?-1:1)*140;q.y=ct-8;E.miss(cx,ct-60,'smoke');A.noise(.25,.15,900,1)}
              else if(!h[3]){h[3]=1;del++;gone=true;flash=1;E.hit(h.gold?400:h[5]<44?260:200,cx,ct-60,h.gold?'gold':null);A.note(del,.6);A.note(del+2,.35,.09);E.puff(cx,ct,22,h.gold?'#f3dc9a':'#ffd27a',{sp:220,up:120});E.gain(1/need)}else gone=true;break}
            if(q.y>top-20&&q.vy>0&&!q.b){q.b=1;q.vy=-q.vy*.35;q.vx-=v*.5;E.miss(q.x,q.y-40,'on the roof');A.thump(.3,200)}}
          if(gone||q.y>GY+40||q.x<-E.hw-60){gifts.splice(i,1)}}},
      draw(g){const t=E.t,hw=E.hw,a=E.act;g.fillStyle='#e9f0fc';g.fillRect(-hw,GY-4,hw*2,E.hh);let gr=g.createLinearGradient(0,GY,0,GY+300);gr.addColorStop(0,'rgba(120,140,200,0)');gr.addColorStop(1,'rgba(8,11,32,.96)');g.fillStyle=gr;g.fillRect(-hw,GY-4,hw*2,E.hh);
        for(const h of hs){if(h.x>hw+40)continue;const sm=h.sm&&((t+h.ph)%h.sm)<h.sm*.5?1:0;house(g,h.x,h,t,sm,h.gold);if(h.sm&&!sm&&!h[3]){const[cx,ct]=chim(h);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.arc(cx,ct-22,9,-Math.PI/2,-Math.PI/2+TAU*(1-((t+h.ph)%h.sm-h.sm*.5)/(h.sm*.5)));g.stroke()}}
        if(E.mode==='play'&&a<3){let x=SX+8,y=sy+22,vx=vxOf(),vy=60;g.fillStyle='rgba(255,236,200,'+(a===2?.35:.6)+')';for(let i=0;i<34;i++){vy+=900*.035;vx=lerp(vx,vxOf(),.035*1.5);x+=vx*.035;y+=vy*.035;if(y>GY)break;if(i%2===0){g.beginPath();g.arc(x+v*.035*i*0,y,2.6,0,TAU);g.fill()}}}
        for(const q of gifts){g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=GC[q.c];g.fillRect(-9,-9,18,18);g.fillStyle='#fff6d8';g.fillRect(-2,-9,4,18);g.fillRect(-9,-2,18,4);g.restore();glow(g,q.x,q.y,26,'#ffd27a',.5)}
        for(let i=0;i<10;i++)glow(g,SX-60-i*26,sy+10+Math.sin(t*5+i)*6,10-i*.7,'#ffe0a0',.6-i*.05);skiff(g,SX,sy,t);
        if(a>=1&&E.mode==='play'){const wx=0,wy=-E.hh+150;g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(wx-wind*.3,wy);g.lineTo(wx+wind*.3,wy);g.stroke();g.beginPath();g.moveTo(wx+wind*.3,wy);g.lineTo(wx+wind*.3-Math.sign(wind)*12,wy-8);g.moveTo(wx+wind*.3,wy);g.lineTo(wx+wind*.3-Math.sign(wind)*12,wy+8);g.stroke();g.font='600 12px Cinzel,serif';g.textAlign='center';g.fillStyle='rgba(243,220,154,.8)';g.fillText('WIND',wx,wy-16)}
        g.font='600 18px Cinzel,serif';g.textAlign='left';g.fillStyle='rgba(243,220,154,.9)';g.fillText(del+' / '+need,-hw+26,-E.hh+150);E.snow(60,wind/60,.6)},
      rec(){const all=done.concat(hs.filter(h=>h.x<E.hw).map(h=>[h[0],h[1],h[2],h[3],h[4],h[5]])).slice(-12);return{hs:all.length>=8&&all.some(h=>h[3])?all:demoH(RNG(E.seed)),n:E.hits}}}},
  demo(r){const s=(r()*1e9)|0;return{seed:s,hs:demoH(RNG(s)),n:30}},
  title(rec,r){const d=rec.hs.filter(h=>h[3]).length;return pick(r,['Midnight Round','Silent Run','Rooftop Round','Snowbound Run'])+', '+words(d)+' of '+words(rec.hs.length)+' Lit'},
  piece(c,w,h,rec,t,meta){pSky(c,w,h,this.pal,rec.seed,t,h,{stars:200,moon:[520,170,56]});const n=rec.hs.length,back=rec.hs.slice(0,Math.ceil(n/2)),front=rec.hs.slice(Math.ceil(n/2));
    const u=(t*.035)%1,fx=-80+u*900,fy=250-Math.sin(u*Math.PI)*90;for(let i=0;i<14;i++)glow(c,fx-30-i*16,fy+8+Math.sin(t*5+i)*4,8-i*.4,'#ffe0a0',.6-i*.04);skiff(c,fx,fy,t,.62);
    for(const[row,y0,sc]of[[back,620,.58],[front,790,.78]]){let tw=0;row.forEach(q=>tw+=q[0]+14);c.save();c.translate(w/2-tw*sc/2,y0);c.scale(sc,sc);c.translate(0,-GY);c.fillStyle='#e9f0fc';c.fillRect(-300,GY-4,tw+600,60);let x=0;row.forEach((q,i)=>{const[cx,ct]=house(c,x,q,t,q[3]?.6:0,meta.rank==='Gilded'&&i%3===0);if(q[3]){c.strokeStyle='rgba(243,220,154,.35)';c.lineWidth=1.5/sc;c.setLineDash([4/sc,6/sc]);c.beginPath();c.moveTo(cx,ct-8);c.quadraticCurveTo(cx-40,ct-120,cx-110,ct-190);c.stroke();c.setLineDash([])}x+=q[0]+14});c.restore();
      const gr=c.createLinearGradient(0,y0-4,0,y0+60);gr.addColorStop(0,'rgba(233,240,252,.0)');gr.addColorStop(1,'rgba(10,14,40,.85)');c.fillStyle=gr;c.fillRect(0,y0-4,w,70)}
    E.snow(100,.4,.8,c,360,480,t+50);c.save();c.translate(w/2,h/2);E.snow(90,.4,.8,c,360,480,t);c.restore()}});
})();

/* ================= II · BELL TOWER ISLE · ring ================= */
(()=>{
const NOTE=['D','E','F♯','A','B'],COL=['#ffb86a','#ffd27a','#fff0b8','#ffe08a','#fff8e0'];
function bellShape(c,x,y,s,ang,lit,col){c.save();c.translate(x,y);c.rotate(ang);const gr=c.createLinearGradient(-s,0,s,0);gr.addColorStop(0,'#4a300a');gr.addColorStop(.3,'#d9b45a');gr.addColorStop(.47,'#fff4c4');gr.addColorStop(.7,'#c89b3c');gr.addColorStop(1,'#3e2808');c.fillStyle=gr;
  c.beginPath();c.moveTo(-s*.2,s*.1);c.bezierCurveTo(-s*.56,s*.2,-s*.5,s,-s*.98,s*1.5);c.lineTo(s*.98,s*1.5);c.bezierCurveTo(s*.5,s,s*.56,s*.2,s*.2,s*.1);c.closePath();c.fill();rr(c,-s*1.04,s*1.46,s*2.08,s*.16,s*.08);c.fill();
  c.fillStyle='#2a1c06';c.fillRect(-s*.09,-s*.02,s*.18,s*.16);c.fillStyle='#e9c56a';c.beginPath();c.arc(0,s*1.74,s*.13,0,TAU);c.fill();if(lit>0)glow(c,0,s*.9,s*2.7,col||'#ffd27a',lit);c.restore()}
function chart(act,r){const o=[];let b=2;const st=()=>(b=cl(b+pick(r,[-2,-1,-1,1,1,2]),0,4));
  if(act===0)for(let bar=0;bar<20;bar++){o.push({b:st(),t:bar*3});if(bar%4===3||r()<.28)o.push({b:st(),t:bar*3+2})}
  if(act===1)for(let bar=0;bar<16;bar++){const x=st();o.push({b:x,t:bar*3});if(bar%2){o.push({b:cl(x+(x<4?1:-1),0,4),t:bar*3+1});o.push({b:st(),t:bar*3+2})}else{o.push({b:cl(x+(x<4?1:-1),0,4),t:bar*3+.5});if(r()<.5)o.push({b:st(),t:bar*3+2})}}
  if(act===2)for(let bar=0;bar<16;bar++){o.push({b:st(),t:bar*3});if(r()<.7)o.push({b:st(),t:bar*3+1});if(r()<.55)o.push({b:st(),t:bar*3+2})}
  return o}
const demoH=r=>{const o=[];let b=2;for(let i=0;i<64;i++){b=cl(b+pick(r,[-2,-1,-1,1,1,2]),0,4);o.push([b,Math.round((r()-.5)*40)/100,r()<.08?1:0])}return o};

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[.22,.2,-.95],moonc:'#fff0c8',bloom:.85,port:2.1}),T=S.T,sc=S.scene,r=RNG(E.seed),sd=E.seed%911,bt=60/104,LEAD=1.5,V=new T.Vector3();
  const H=(x,z)=>{const q=Math.hypot(x,z*1.2);return 12*Math.exp(-Math.pow(q/46,2))+5*(nz2(x*.07+sd,z*.07+sd)-.5)*Math.exp(-Math.pow(q/62,2))-1.6};
  S.land(H,{rock:'#3c3a7c',line:6});
  const stone=S.mat('#4d4a8e'),snowM=S.mat('#e8effc'),wood=S.mat('#3a2636'),gold=c=>new T.MeshStandardMaterial({color:c,roughness:.35,metalness:.25,emissive:c,emissiveIntensity:.12});
  const bellG=new T.LatheGeometry([[.02,1],[.22,1],[.36,.86],[.46,.5],[.56,.18],[.8,-.02],[1,-.18],[1,-.24],[.86,-.2]].map(p=>new T.Vector2(p[0],p[1])),14);
  /* the tower and its great bell */
  const tw=new T.Group();tw.position.set(0,H(0,-16)-1,-16);sc.add(tw);S.add(new T.CylinderGeometry(5.4,7.2,34,8),stone,0,17,0,tw);S.add(new T.CylinderGeometry(7,7,1.4,8),stone,0,34.6,0,tw);
  for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4;S.add(new T.BoxGeometry(1.4,9,1.4),stone,Math.cos(a)*5.6,39.6,Math.sin(a)*5.6,tw)}
  S.add(new T.CylinderGeometry(7,7,1.2,8),stone,0,44.6,0,tw);S.add(new T.ConeGeometry(8,12,8),snowM,0,51,0,tw);
  const gm=gold('#ffcf7a'),great=S.add(bellG,gm,0,38.4,0,tw);great.scale.set(3.6,4.2,3.6);const gh=S.halo('#ffcf7a',50,0);gh.position.y=39;tw.add(gh);
  [[-.45,9],[.15,17],[.5,25]].forEach(w=>{const rad=7.25-1.8*w[1]/34,m=S.add(new T.PlaneGeometry(1.1,2.4),S.lit(new T.Color(2.6,1.7,.7)),Math.sin(w[0])*rad,w[1],Math.cos(w[0])*rad,tw);m.rotation.y=w[0]});
  /* five bells on their gallows */
  const bells=[],bp=[];for(let i=0;i<5;i++){const x=(i-2)*15.5,z=27-Math.abs(i-2)*3.5,top=20.5-Math.abs(i-2)*.8,sz=4.3-i*.36,pv=new T.Group();pv.position.set(x,top,z);sc.add(pv);
    S.add(new T.CylinderGeometry(.12,.12,2.4,4),wood,0,-1.2,0,pv);const m=gold(COL[i]),b=S.add(bellG,m,0,-2.4-sz,0,pv);b.scale.setScalar(sz);const h=S.halo(COL[i],sz*10,0);h.position.y=-2.4-sz*.6;pv.add(h);
    for(const s of[-1,1]){const px=x+s*5.2,py=H(px,z)-1,hg=top+.6-py;S.add(new T.CylinderGeometry(.45,.6,hg,5),wood,px,py+hg/2,z)}
    S.add(new T.BoxGeometry(11.8,.9,.9),wood,x,top+.3,z);S.add(new T.BoxGeometry(11.8,.35,1.1),snowM,x,top+.9,z);bells.push({pv,m,h,sz,L:2.4+sz*.6,a:0,v:0,gl:0});bp.push(new T.Vector3())}
  const place=()=>bells.forEach((b,i)=>bp[i].set(b.pv.position.x+Math.sin(b.a)*b.L,b.pv.position.y-Math.cos(b.a)*b.L,b.pv.position.z));place();
  /* the harbour answers: buoy bells out on the water */
  const buoys=[];for(let k=0;k<22;k++){const a=r()*TAU,d=78+r()*150,o=S.orb(COL[k%5],.7,Math.cos(a)*d,1.2,Math.sin(a)*d);o.halo.material.opacity=.12;buoys.push({o,d,f:0,q:-1,ph:r()*9})}
  S.forest(H,26,r,{r0:30,r1:52,min:1.6,skip:(x,z)=>z>12&&Math.abs(x)<44});
  const cues=[],hits=[];let nextT=0,need=12,tint=0,ca=E.seed%7,seq=[],ph='',si=0,idx=0,round=0,tm=0,gg=0;
  const ring=(k,s)=>{const b=bells[k];b.v+=2.6*s*(Math.random()<.5?-1:1);b.gl=1;tint=Math.min(1,tint+.5*s);A.bell(A.deg(k)+12,.75*s);S.burst(bp[k],Math.round(16*s),COL[k],16,1.1,14);for(const u of buoys)if(u.q<0)u.q=u.d/170},
    toll=()=>{gg=1;A.bell(A.root-12,.7);A.thump(.3,70);tint=1},newRound=()=>{const n=3+Math.min(round,3);seq=[];for(let i=0;i<n;i++){let k;do k=Math.floor(E.rnd()*5);while(i&&k===seq[i-1]);seq.push(k)}ph='play';si=0;idx=0;tm=1.1;toll()};
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    act(n){cues.length=0;nextT=E.t+1.2;need=n===0?12:14;if(n===3){round=0;newRound()}},
    update(dt){const a=E.act,t=E.t;S.fall(2);
      if(a<3&&t>=nextT){const k=Math.floor(E.rnd()*5);cues.push({b:k,t:t+LEAD});if(a===1){cues.push({b:(k+1+Math.floor(E.rnd()*4))%5,t:t+LEAD+bt});nextT=t+bt*4}else nextT=t+bt*(a===2?2:2)}
      for(let i=cues.length-1;i>=0;i--)if(cues[i].t<t-.3){const q=S.P2(bp[cues[i].b]);E.miss(q[0],q[1]-70,'late');hits.push([cues[i].b,0,1]);cues.splice(i,1)}
      if(P.hit){const k=S.near(bp,105);if(k>=0){const q=S.P2(bp[k]);
        if(a<3){let ci=-1,bd=.3;cues.forEach((c,i)=>{if(c.b===k&&Math.abs(c.t-t)<bd){bd=Math.abs(c.t-t);ci=i}});
          if(ci>=0){const off=t-cues[ci].t;cues.splice(ci,1);ring(k,1);E.hit(Math.abs(off)<.1?220:130,q[0],q[1]-70,Math.abs(off)<.1?'true':off<0?'early':'late');hits.push([k,Math.round(off*100)/100,0]);E.gain(1/need)}else ring(k,.45)}
        else if(ph==='answer'){if(k===seq[idx]){ring(k,1);idx++;hits.push([k,0,0]);E.hit(250,q[0],q[1]-70,idx===seq.length?'answered':'');E.gain(1/12);if(idx>=seq.length){round++;ph='rest';tm=1.4}}else{ring(k,.4);E.miss(q[0],q[1]-70,'listen again');ph='play';si=0;idx=0;tm=1}}
        else ring(k,.35)}}
      if(a===3){tm-=dt;if(ph==='play'&&tm<=0){if(si<seq.length){ring(seq[si],.8);si++;tm=.62}else{ph='answer';idx=0}}if(ph==='rest'&&tm<=0)newRound()}},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play';
      bells.forEach((b,i)=>{const tg=play&&E.act===2?Math.sin(t*1.2+i*.8)*.42:0;b.v+=((tg-b.a)*14-b.v*2.2)*dt;b.a+=b.v*dt;b.pv.rotation.z=b.a;b.gl=Math.max(0,b.gl-dt*1.6);b.m.emissiveIntensity=.12+b.gl*2.6;b.h.material.opacity=b.gl*.85});place();
      gg=Math.max(0,gg-dt*.9);gm.emissiveIntensity=.2+gg*3;gh.material.opacity=.15+gg*.8;great.rotation.z=Math.sin(t*5)*gg*.16;tint=Math.max(0,tint-dt*.8);S.sea.uTint.value.setRGB(.9*tint,.6*tint,.22*tint);
      for(const u of buoys){if(u.q>=0){u.q-=dt;if(u.q<0)u.f=1}u.f=Math.max(0,u.f-dt*1.3);u.o.position.y=1.2+Math.sin(t*1.3+u.ph)*.5;u.o.halo.material.opacity=.12+u.f*.8;u.o.halo.scale.setScalar(7+u.f*16)}
      S.orbit(Math.sin(t*.08+ca)*.17+(E.par||0)*.04,play?[90,90,94,108][E.act]:132,play?[20,20,21,27][E.act]:32,play&&E.act===3?19:14.5,dt,0,4);S.render(t,dt);if(!play)return;
      for(const c of cues){const b=bells[c.b],q=S.P2(bp[c.b]),q2=S.P2(V.copy(bp[c.b]).setX(bp[c.b].x+b.sz)),rim=Math.abs(q2[0]-q[0])+10,u=cl((c.t-t)/LEAD,0,1);if(!q[2])continue;
        g.lineWidth=2;g.strokeStyle='rgba(255,226,160,.55)';g.beginPath();g.arc(q[0],q[1],rim,0,TAU);g.stroke();g.lineWidth=4;g.strokeStyle='rgba(255,255,255,'+(1-u*.65)+')';g.beginPath();g.arc(q[0],q[1],rim+u*120,0,TAU);g.stroke()}
      if(E.act===3){const n=seq.length,y=E.hh-190;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*30,on=ph==='answer'?i<idx:ph==='play'?i<si:true;glow(g,x,y,on?22:10,on?'#ffd27a':'#8088c0',on?.9:.5);g.fillStyle=on?'#fff3c8':'#59608f';g.beginPath();g.arc(x,y,5,0,TAU);g.fill()}
        g.font='italic 22px Georgia,serif';g.textAlign='center';g.fillStyle='rgba(255,240,200,.85)';g.fillText(ph==='answer'?'answer the tower':ph==='play'?'listen':'',0,y-26)}},
    rec(){return{h:hits.length>=10?hits.slice(0,150):demoH(RNG(E.seed))}}}}
ISLES.push({n:'Bell Tower Isle',c:'#ffd27a',verb:'Ring',lede:'A harbor of a thousand bells. Ring them true and the whole sea answers.',keep:'A carillon of the song you played.',
  acts:[{t:'Single Bells',h:'Tap a bell as its ring closes on the rim. The waltz keeps the count.'},{t:'Pairs',h:'Two bells in quick succession. Stay with the beat.'},{t:'The Wind',h:'The wind swings the bells. Lead them.'},{t:'The Great Bell',h:'Listen to the tower, then answer it bell for bell.'}],
  pal:{sky:['#03040e','#141a48','#3a3470'],sea:['#141c4a','#04060f'],hz:300,moon:[0,-60,58],moonc:'#fff0c8',far:'#0b0f2c',shim:'#ffd9a0',stars:260},mu:{root:62,bpm:104},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){const spb=60/104,bells=[0,1,2,3,4].map(i=>({x:-336+i*168,y:-176,s:68-i*5,ang:0,v:0,lit:0}));bells.push({x:0,y:40,s:112,ang:0,v:0,lit:0,great:1,show:0});
    let T0=0,notes=[],total=1,hits=[],ph=null,wind=0;const ctr=b=>{const L=b.s*.9;return[b.x-Math.sin(b.ang)*L,b.y+Math.cos(b.ang)*L]},pitch=k=>k===5?A.root-12:A.deg(k)+12,
      ring=(k,v=.6)=>{const b=bells[k];b.v+=(Math.random()<.5?-1:1)*2.6;b.lit=1;k===5?(A.bell(pitch(5),1),A.bell(pitch(5)+7,.5),A.thump(.5,70)):A.bell(pitch(k),v)},
      at=(x,y)=>{let k=-1,bd=1e9;bells.forEach((b,i)=>{if(b.great&&b.show<.5)return;const[cx,cy]=ctr(b),d=Math.hypot(x-cx,y-cy);if(d<b.s*1.3&&d<bd){bd=d;k=i}});return k};
    return{act(n){T0=E.now()+2.2;A.sync(2.2);wind=n===2?1:0;if(n<3){notes=chart(n,E.rnd);total=notes.length;ph=null}else{notes=[];total=16;ph={mode:'listen',len:3,seq:[],i:0,t:1.6}}},
      update(dt){const nb=(E.now()-T0)/spb,a=E.act;
        bells.forEach((b,i)=>{const tgt=wind&&!b.great?Math.sin(E.t*1.5+i*1.3)*.42:0;b.v+=(-(b.ang-tgt)*26-b.v*3.2)*dt;b.ang+=b.v*dt;b.lit=Math.max(0,b.lit-dt*2.2);if(b.great)b.show=lerp(b.show,a===3?1:0,dt*3)});
        for(const n of notes){if(!n.done&&nb>n.t+.42){n.done=2;const[x,y]=ctr(bells[n.b]);E.miss(x,y-90,'late');hits.push([n.b>4?2:n.b,1,1]);E.gain(1/total)}}
        if(ph){ph.t-=dt;if(ph.mode==='listen'){if(!ph.seq.length){let b=Math.floor(E.rnd()*5);for(let i=0;i<ph.len;i++){b=(b+1+Math.floor(E.rnd()*4))%5;ph.seq.push(b)}ph.i=0}
            if(ph.t<=0){if(ph.i<ph.seq.length){ring(ph.seq[ph.i++],.7);ph.t=.62}else{ph.mode='echo';ph.i=0;E.hint('Your turn. Answer the tower, bell for bell.')}}}
          else if(ph.mode==='next'&&ph.t<=0){if(ph.len<5){ph.len++;ph.seq=[];ph.mode='listen';ph.t=.5;E.hint('Listen.')}else{ph.mode='great';E.hint('Ring the great bell on the downbeat.');E.banner('The Great Bell','ring it home',1.8);const d0=Math.ceil(((E.now()+1.6-T0)/spb)/3)*3;notes=[0,1,2,3].map(i=>({b:5,t:d0+i*3}))}}}
        if(P.hit){const k=at(P.x,P.y);if(k>=0){const[x,y]=ctr(bells[k]);ring(k);
            if(ph&&ph.mode==='echo'){if(k===ph.seq[ph.i]){ph.i++;E.hit(160,x,y-80,NOTE[k]);hits.push([k,0,0]);E.gain(1/16);E.puff(x,y,10,COL[k],{sp:150});if(ph.i>=ph.seq.length){ph.mode='next';ph.t=.9;A.fanfare(ph.len-3)}}else if(k<5)E.miss(x,y-80,'not that one')}
            else{let best=null;for(const n of notes)if(!n.done&&n.b===k&&Math.abs(n.t-nb)<.42&&(!best||Math.abs(n.t-nb)<Math.abs(best.t-nb)))best=n;
              if(best){const e=best.t-nb,pf=Math.abs(e)<.18;best.done=1;E.hit(pf?200:100,x,y-90,pf?'True':'Good');hits.push([k>4?2:k,Math.round(e*100)/100,0]);E.gain(1/total);E.puff(x,y,pf?18:8,k>4?'#fff0c8':COL[k],{sp:pf?260:140,life:1})}}}}},
      draw(g){const nb=(E.now()-T0)/spb,hw=E.hw,hh=E.hh;
        g.fillStyle='#070919';for(let i=-9;i<=9;i++){const x=i*52;g.fillRect(x-7,330,14,80);g.beginPath();g.arc(x,360,13,0,TAU);g.fill()}g.fillRect(-hw,318,hw*2,16);g.fillRect(-hw,404,hw*2,hh);
        g.strokeStyle='#0a0c20';g.lineWidth=96;g.lineJoin='round';g.beginPath();g.moveTo(-492,hh+60);g.lineTo(-492,-190);g.quadraticCurveTo(-492,-470,0,-470);g.quadraticCurveTo(492,-470,492,-190);g.lineTo(492,hh+60);g.stroke();
        g.fillStyle='#0a0c20';g.fillRect(-hw-10,-hh-10,hw*2+20,hh-460);g.fillRect(-hw-10,-hh,hw-530,hh*2);g.fillRect(540,-hh,hw-530,hh*2);
        g.strokeStyle='rgba(243,220,154,.22)';g.lineWidth=2;g.beginPath();g.moveTo(-444,hh);g.lineTo(-444,-190);g.quadraticCurveTo(-444,-422,0,-422);g.quadraticCurveTo(444,-422,444,-190);g.lineTo(444,hh);g.stroke();
        g.fillStyle='#1c1408';g.fillRect(-440,-196,880,20);g.fillStyle='rgba(243,220,154,.25)';g.fillRect(-440,-196,880,2);
        bells.forEach((b,i)=>{if(b.great&&b.show<.02)return;g.globalAlpha=b.great?b.show:1;const[cx,cy]=ctr(b);if(b.great){g.strokeStyle='#1c1408';g.lineWidth=6;g.beginPath();g.moveTo(0,-176);g.lineTo(0,b.y);g.stroke()}
          bellShape(g,b.x,b.y,b.s,b.ang,b.lit,b.great?'#fff0c8':COL[i]);g.strokeStyle='rgba(243,220,154,.28)';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,b.s*1.12,0,TAU);g.stroke();g.globalAlpha=1});
        for(const n of notes){if(n.done)continue;const d=n.t-nb;if(d>2.6)continue;const b=bells[n.b],[cx,cy]=ctr(b),r=b.s*1.12+Math.max(0,d)*86,al=cl(1-d/2.6);g.strokeStyle='rgba(255,236,170,'+al+')';g.lineWidth=d<.25?5:3;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();if(d<.25)glow(g,cx,cy,b.s*2.4,'#ffe9a8',.35)}
        if(ph&&ph.mode==='echo'){const k=ph.seq[ph.i];if(k!=null&&E.actT%1.2<.1&&false)bells[k].lit=.3;g.font='600 20px Cinzel,serif';g.textAlign='center';g.fillStyle='rgba(243,220,154,.85)';g.fillText(ph.i+' / '+ph.seq.length,0,-250)}
        E.snow(40,.5,.5)},
      rec(){return{h:hits.length>=10?hits.slice(0,150):demoH(RNG(E.seed))}}}},
  demo(r){return{seed:(r()*1e9)|0,h:demoH(r)}},
  title(rec,r){const f=rec.h.filter(x=>!x[2]).slice(0,4).map(x=>NOTE[x[0]]).join(' ');return pick(r,['Carol','Peal','Round','Canticle','Vesper'])+' in '+f},
  piece(c,w,h,rec,t,meta){const cx=w/2,cy=402,H=rec.h,n=H.length;pSky(c,w,h,this.pal,rec.seed,t,h,{stars:120});let gr=c.createRadialGradient(cx,cy,30,cx,cy,430);gr.addColorStop(0,'rgba(255,214,130,.2)');gr.addColorStop(1,'rgba(255,214,130,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);
    c.strokeStyle='#0a0c20';c.lineWidth=70;c.beginPath();c.moveTo(20,h+40);c.lineTo(20,300);c.quadraticCurveTo(20,20,cx,20);c.quadraticCurveTo(w-20,20,w-20,300);c.lineTo(w-20,h+40);c.stroke();
    const R=k=>122+k*40,play=(t*.07)%1;for(let k=0;k<5;k++){c.strokeStyle='rgba(243,220,154,'+(.13+.04*k)+')';c.lineWidth=1.2;c.beginPath();c.arc(cx,cy,R(k),0,TAU);c.stroke()}
    for(let i=0;i<36;i++){const a=i/36*TAU;c.strokeStyle='rgba(243,220,154,.3)';c.lineWidth=i%3?1:2;c.beginPath();c.moveTo(cx+Math.cos(a)*(R(4)+14),cy+Math.sin(a)*(R(4)+14));c.lineTo(cx+Math.cos(a)*(R(4)+(i%3?20:28)),cy+Math.sin(a)*(R(4)+(i%3?20:28)));c.stroke()}
    let prev=null;H.forEach((q,i)=>{const u=i/n,a=-Math.PI/2+u*TAU,r=R(q[0]),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,d=((play-u)%1+1)%1,pu=Math.exp(-d*16);
      if(q[2]){c.strokeStyle='rgba(180,200,255,.4)';c.lineWidth=1;c.beginPath();c.arc(x,y,4,0,TAU);c.stroke();return}
      if(prev){c.strokeStyle='rgba(255,226,150,'+(.2+pu*.6)+')';c.lineWidth=1.1+pu*2;c.beginPath();c.moveTo(prev[0],prev[1]);c.quadraticCurveTo(lerp((prev[0]+x)/2,cx,.38),lerp((prev[1]+y)/2,cy,.38),x,y);c.stroke()}
      const pf=1-Math.min(1,Math.abs(q[1])/.4);glow(c,x,y,9+pf*11+pu*30,COL[q[0]],.75+pu);c.fillStyle='#fffbe8';c.beginPath();c.arc(x,y,2+pf*2,0,TAU);c.fill();if(pu>.2){c.strokeStyle='rgba(255,240,190,'+pu+')';c.lineWidth=1.5;c.beginPath();c.arc(x,y,10+(1-pu)*46,0,TAU);c.stroke()}prev=[x,y]});
    const pa=-Math.PI/2+play*TAU;c.strokeStyle='rgba(255,246,216,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(cx+Math.cos(pa)*92,cy+Math.sin(pa)*92);c.lineTo(cx+Math.cos(pa)*(R(4)+22),cy+Math.sin(pa)*(R(4)+22));c.stroke();
    if(meta.rank==='Gilded'){c.strokeStyle='#f3dc9a';c.lineWidth=3;c.beginPath();c.arc(cx,cy,R(4)+38,0,TAU);c.stroke()}
    glow(c,cx,cy,120,'#ffd27a',.35);bellShape(c,cx,cy-62,40,Math.sin(t*1.6)*.14,.25,'#ffd27a')}});
})();

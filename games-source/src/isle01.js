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

ISLES.push({n:'The Isle of First Snow',c:'#bfe6ff',verb:'Pour',lede:'Where the first snowflake of the season lands. The village is waiting for weather, and the weather is in your hand.',keep:'Your village, sealed in a glass snow globe that keeps turning on the card.',
  acts:[{t:'First Flakes',h:'Press and drag over the isle to pour snow. Bury the roofs to wake the windows.'},{t:'Chimney Wishes',h:'Wishes rise from the chimneys. Sweep your cloud through them.'},{t:'The Blizzard',h:'The wind strips the roofs. Pour upwind and keep every window lit.'},{t:'The Lamplighter',h:'The shore lamps call one by one. Hold your cloud on each until it lights.'}],
  pal:{sky:['#02040e','#0a1640','#1d3a7a'],sea:['#0c2048','#03060f'],hz:232,moon:[-290,-330,34],far:'#0a1230',shim:'#9fc8ff'},mu:{root:62,bpm:92},
  make(E){const L=land(E.seed),d=new Float32Array(N),lit=[0,0,0,0,0,0],fl=[],wi=[],full=new Uint8Array(N);let wind=0,wdir=1,windT=0,glass=0,order=[],cur=0,c0=0,c1=1,wishes=0,spT=0,pulse=0;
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
    const gilt=/Gilded|Starlit/.test(meta.rank);gr=c.createLinearGradient(cx-230,0,cx+230,0);gr.addColorStop(0,gilt?'#5a4414':'#3a4254');gr.addColorStop(.5,gilt?'#f6e3a6':'#dfe8f5');gr.addColorStop(1,gilt?'#5a4414':'#3a4254');c.fillStyle=gr;c.beginPath();c.ellipse(cx,cy+R+6,214,44,0,0,TAU);c.fill();c.fillRect(cx-214,cy+R+6,428,36);c.beginPath();c.ellipse(cx,cy+R+42,214,44,0,0,TAU);c.fill();
    c.fillStyle='rgba(20,14,4,.75)';c.beginPath();c.ellipse(cx,cy+R+4,176,26,0,0,TAU);c.fill();glow(c,cx,cy+R,260,'#bfe6ff',.16)}});
gl3d(ISLES[ISLES.length-1],1);
})();

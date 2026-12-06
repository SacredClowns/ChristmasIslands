'use strict';
/* ================= CHRISTMAS ISLANDS · ISLAND ENGINE =================
   One engine, twelve islands. World units: origin at screen centre, the short side of the screen is 1000 units.
   An island registers with ISLES.push({ n, c, verb, lede, keep, acts[4], pal, mu, make(E) -> {act(n), update(dt), draw(g), rec()}, demo(rnd), piece(c,w,h,rec,t,meta), title(rec,rnd) }) */
const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,
  sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},
  RNG=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
  hsh=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},
  nz=x=>{const i=Math.floor(x),f=x-i;return lerp(hsh(i),hsh(i+1),f*f*(3-2*f))},
  nz2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,u=f*f*(3-2*f),v=h*h*(3-2*h);return lerp(lerp(hsh(i+j*57),hsh(i+1+j*57),u),lerp(hsh(i+(j+1)*57),hsh(i+1+(j+1)*57),u),v)},
  $=s=>document.querySelector(s),pick=(r,a)=>a[Math.floor(r()*a.length)%a.length],
  q2=a=>a.map(v=>Math.round(v*100)/100),
  ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const ISLES=[];
const E={W:0,H:0,k:1,hw:500,hh:500,t:0,dt:.016,act:0,actT:0,prog:0,score:0,combo:0,maxCombo:0,hits:0,misses:0,mode:'chart',isle:null,G:null,seed:1,rnd:Math.random,preview:true,skipped:false,ending:false,run:0,
  zoom:1,shk:0,ox:0,oy:0,flash:0,P:{x:0,y:0,down:false,hit:false,up:false,vx:0,vy:0,sp:0,mx:0,my:0},now:()=>performance.now()/1000};
const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const P=E.P;

/* ---------- canvas ---------- */
const cv=$('#c'),g=cv.getContext('2d'),bl=document.createElement('canvas'),bg=bl.getContext('2d'),bl2=document.createElement('canvas'),bg2=bl2.getContext('2d');
let DPR=1,back=null;
function resize(){E.W=Math.max(200,innerWidth);E.H=Math.max(200,innerHeight);DPR=Math.min(2,devicePixelRatio||1);while(E.W*E.H*DPR*DPR>3.4e6&&DPR>1)DPR-=.25;
  cv.width=E.W*DPR|0;cv.height=E.H*DPR|0;E.k=Math.min(E.W,E.H)/1000;E.hw=E.W/E.k/2;E.hh=E.H/E.k/2;
  bl.width=Math.max(8,cv.width>>2);bl.height=Math.max(8,cv.height>>2);bl2.width=Math.max(4,cv.width>>4);bl2.height=Math.max(4,cv.height>>4);back=null;if(E.G&&E.G.resize)E.G.resize()}
const world=(c=g)=>{const m=c===g,z=m?E.zoom:1;c.setTransform(DPR*E.k*z,0,0,DPR*E.k*z,cv.width/2+(m?E.ox:0),cv.height/2+(m?E.oy:0))};

/* ---------- light ---------- */
const SPR={};
function spr(c){if(SPR[c])return SPR[c];const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.6)');r.addColorStop(.45,'rgba(255,255,255,.17)');r.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=r;x.fillRect(0,0,64,64);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,64,64);return SPR[c]=s}
function glow(c,x,y,r,col,a=1){if(a<=0||r<=0)return;c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a);c.drawImage(spr(col),x-r,y-r,r*2,r*2);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
E.glow=(x,y,r,col,a)=>glow(g,x,y,r,col,a);
const GRAIN=(()=>{const s=document.createElement('canvas');s.width=s.height=256;const x=s.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return s})();
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function star5(c,x,y,r,rot=0,n=5,inner=.45){c.beginPath();for(let i=0;i<n*2;i++){const a=rot-Math.PI/2+i*Math.PI/n,q=i%2?r*inner:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}

/* ---------- backdrop: painted once per island and size, then lit live ---------- */
const CHART={seed:3,pal:{sky:['#02030c','#0a1238','#1c2c66'],sea:['#0b1a40','#03050f'],hz:150,moon:[260,-250,40],far:'#070b22'},c:'#f3dc9a'};
function paintBack(){const is=E.isle||CHART,p=is.pal,c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');world(x);
  const hw=E.hw,hh=E.hh,hz=p.hz==null?hh:p.hz;let gr=x.createLinearGradient(0,-hh,0,hz);gr.addColorStop(0,p.sky[0]);gr.addColorStop(.55,p.sky[1]);gr.addColorStop(1,p.sky[2]);x.fillStyle=gr;x.fillRect(-hw,-hh,hw*2,hh+hz+2);
  const r=RNG((is.seed||7)*131);x.fillStyle='#fff';const ns=p.stars==null?240:p.stars;for(let i=0;i<ns;i++){const sx=(r()*2-1)*hw,sy=-hh+r()*(hh+hz)*.94,ss=r();x.globalAlpha=.2+ss*.75;x.beginPath();x.arc(sx,sy,.7+ss*ss*1.7,0,TAU);x.fill()}x.globalAlpha=1;
  if(p.moon){const[mx,my,mr]=p.moon,mc=p.moonc||'#fff3cf';glow(x,mx,my,mr*6,mc,.45);glow(x,mx,my,mr*2.4,mc,.6);x.fillStyle=mc;x.beginPath();x.arc(mx,my,mr,0,TAU);x.fill()}
  if(p.hz!=null){const sd=(is.seed||7)*3.1;x.fillStyle=p.far||'#0a1028';x.beginPath();x.moveTo(-hw,hz+1);for(let i=0;i<=90;i++){const u=i/90,xx=-hw+u*hw*2;x.lineTo(xx,hz-Math.max(0,nz(u*7+sd)-.5)*210-Math.max(0,nz(u*21+sd)-.55)*60)}x.lineTo(hw,hz+1);x.fill();
    gr=x.createLinearGradient(0,hz,0,hh);gr.addColorStop(0,p.sea[0]);gr.addColorStop(1,p.sea[1]);x.fillStyle=gr;x.fillRect(-hw,hz,hw*2,hh-hz+2);
    if(p.moon){const[mx]=p.moon,mc=p.moonc||'#fff3cf';x.fillStyle=mc;for(let i=0;i<46;i++){const u=i/46,yy=hz+4+u*u*(hh-hz),ww=(8+r()*60)*(1+u*3);x.globalAlpha=.34*(1-u);x.fillRect(mx-ww/2+(r()-.5)*40*(1+u*4),yy,ww,1.6+u*3)}x.globalAlpha=1}}
  return c}
function drawBack(){if(!back)back=paintBack();E.par=lerp(E.par||0,E.mode==='play'?cl(P.x/E.hw,-1,1):Math.sin(E.t*.2),E.dt*2);g.setTransform(1.04,0,0,1,-cv.width*.02-E.par*cv.width*.012,0);g.drawImage(back,0,0);world();const is=E.isle||CHART,p=is.pal,hz=p.hz==null?E.hh:p.hz;
  for(let i=0;i<22;i++){const a=.5+.5*Math.sin(E.t*(1+hsh(i)*2)+i*2.1);glow(g,(hsh(i+40)*2-1)*E.hw,-E.hh+hsh(i+80)*(E.hh+hz)*.85,5+hsh(i)*7,'#dfe8ff',a*.5)}
  if(p.hz!=null){g.strokeStyle=p.shim||'#9fb8ff';g.lineWidth=1.6;for(let i=0;i<16;i++){const u=(i+.5)/16,y=hz+u*u*(E.hh-hz),x=Math.sin(E.t*.35+i*1.9)*E.hw*.8,w=40+hsh(i)*110*(1+u*2);g.globalAlpha=.07+.05*Math.sin(E.t+i);g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y);g.stroke()}g.globalAlpha=1}}
/* stateless drifting snow, for any island that wants weather */
E.snow=(n=80,wind=0,a=.7,c=g,hw=E.hw,hh=E.hh,t=E.t)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){const sp=.035+hsh(i)*.07,u=(hsh(i+9)+t*sp)%1,x=((hsh(i+31)+wind*t*sp*.4+Math.sin(t*.7+i)*.01)%1+1)%1,s=1+hsh(i+5)*2.6;c.globalAlpha=a*(.25+hsh(i+2)*.75);c.beginPath();c.arc((x*2-1)*hw,(u*2-1)*hh,s,0,TAU);c.fill()}c.globalAlpha=1};

/* ---------- particles, floating words, game-time timers ---------- */
const PT=[],POP=[],TM=[];
E.puff=(x,y,n,c,o={})=>{const{sp=140,life=.9,sz=8,grav=0,spread=TAU,dir=0,up=0}=o;for(let i=0;i<n&&PT.length<650;i++){const a=dir+(Math.random()-.5)*spread,v=sp*(.25+Math.random()*.85);PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,l:life*(.6+Math.random()*.6),m:life*1.2,sz:sz*(.5+Math.random()),c,grav})}};
E.pop=(s,x,y,c='#fff3c8',big=false)=>{POP.push({s,x,y:cl(y,-E.hh+120,E.hh-140),c,l:1.15,big});if(POP.length>14)POP.shift()};
E.after=(t,f)=>TM.push({t,f,run:E.run});
function fx(dt){for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.l-=dt;if(p.l<=0){PT[i]=PT[PT.length-1];PT.pop();continue}p.vy+=p.grav*dt;p.vx*=1-1.4*dt;p.vy*=1-1.4*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;glow(g,p.x,p.y,p.sz*(.5+p.l/p.m),p.c,p.l/p.m*1.5)}
  g.textAlign='center';for(let i=POP.length-1;i>=0;i--){const p=POP[i];p.l-=dt;if(p.l<=0){POP.splice(i,1);continue}p.y-=46*dt;g.globalAlpha=cl(p.l*2.2);g.font=(p.big?"700 36px 'Cinzel Decorative',Cinzel,serif":'600 23px Cinzel,serif');g.fillStyle='rgba(0,0,0,.6)';g.fillText(p.s,p.x+1.5,p.y+2);g.fillStyle=p.c;g.fillText(p.s,p.x,p.y)}g.globalAlpha=1}
const RG=[],TR=[],SS=[];let ssT=3;
E.ring=(x,y,c='#fff3c8',s=1)=>{RG.push({x,y,c,l:1,s});if(RG.length>10)RG.shift()};
E.kick=a=>{E.shk=Math.max(E.shk,a)};
function skyLife(dt){const is=E.isle||CHART,p=is.pal,hz=p.hz==null?E.hh:p.hz;ssT-=dt;if(ssT<=0){ssT=4+Math.random()*7;const d=Math.random()<.5?-1:1;SS.push({x:(Math.random()*2-1)*E.hw,y:-E.hh+Math.random()*(E.hh+hz)*.45,vx:d*(650+Math.random()*500),vy:240+Math.random()*220,l:.75})}
  for(let i=SS.length-1;i>=0;i--){const s=SS[i];s.l-=dt;if(s.l<=0){SS.splice(i,1);continue}s.x+=s.vx*dt;s.y+=s.vy*dt;for(let k=0;k<9;k++)glow(g,s.x-s.vx*k*.011,s.y-s.vy*k*.011,11-k,'#ffffff',s.l*(1-k/9))}
  if(p.hz!=null){g.globalCompositeOperation='lighter';const sp=spr(p.shim||'#9fb8ff');for(let i=0;i<5;i++){const x=((hsh(i+60)+E.t*.005*(1+hsh(i)))%1*2-1)*E.hw*1.3,w=440+hsh(i+3)*380;g.globalAlpha=.06+.03*Math.sin(E.t*.3+i);g.drawImage(sp,x-w/2,hz-52-hsh(i)*30,w,96)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(p.moon){glow(g,p.moon[0],p.moon[1],p.moon[2]*(9+Math.sin(E.t*.5)),p.moonc||'#fff3cf',.1);g.globalCompositeOperation='lighter';const sp=spr(p.moonc||'#fff3cf');for(let i=0;i<7;i++){g.save();g.translate(p.moon[0],p.moon[1]);g.rotate(.5+i*.36+Math.sin(E.t*.13+i)*.06);g.globalAlpha=.03+.015*Math.sin(E.t*.4+i*2);g.drawImage(sp,0,-46,E.hh*1.7,92);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  reflect();mood(dt)}
function reflect(){const p=(E.isle||CHART).pal;if(p.hz==null)return;const hzp=cv.height/2+p.hz*E.k*DPR;if(hzp<8||hzp>cv.height-8)return;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.55;const n=22,sh=(cv.height-hzp)/n,q=bl.height/cv.height;
  for(let i=0;i<n;i++){const sy=(hzp-(i+1)*sh*1.3)*q;if(sy<0)break;g.drawImage(bl,0,sy,bl.width,Math.max(1,sh*1.3*q),Math.sin(E.t*1.7+i*.8)*(1.5+i*.8)*DPR,hzp+i*sh,cv.width,sh+1)}g.globalAlpha=1;g.globalCompositeOperation='source-over';world()}
/* n = calm, s = storm (dark, lightning, thunder), g = glory (gold shafts, rising sparks). One letter per act. */
const MOOD=['nnsg','nnsg','nnsg','nnsg','nnng','nnsg','nnng','nnsg','nnng','nnsg','nsng','nnng'];let ltT=4,tierT=-9;
function mood(dt){if(!E.isle||E.mode!=='play')return;const m=MOOD[E.isle.i][E.act],hw=E.hw,hh=E.hh;
  if(m==='s'){g.fillStyle='rgba(3,5,14,.2)';g.fillRect(-hw,-hh,hw*2,hh*2);ltT-=dt;if(ltT<=0){ltT=4+Math.random()*6;E.flash=Math.max(E.flash,.45);E.kick(4);A.noise(1.8,.13,90,.4,.25);A.noise(.25,.1,2400,.6)}}
  if(m==='g'){g.globalCompositeOperation='lighter';const sp=spr('#ffd98a');for(let i=0;i<6;i++){const x=(hsh(i+70)*2-1)*hw*.9+Math.sin(E.t*.2+i)*40;g.globalAlpha=(.05+.03*Math.sin(E.t*.6+i*1.7))*(.5+E.prog*.8);g.drawImage(sp,x-90,-hh-60,180,hh*1.9)}g.globalAlpha=1;g.globalCompositeOperation='source-over';if(Math.random()<dt*10)E.puff((Math.random()*2-1)*hw,hh*.6*Math.random(),1,'#ffe9b0',{sp:30,life:2.2,sz:5,grav:-40})}}
function tier(s){if(E.t-tierT<.9)return;tierT=E.t;const el=$('#tier');el.textContent=s;el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
const TUT=['dmdt','tttt','hmmm','ddcc','chsd','htsd','tsdd','mmhd','mmcm','dsmd','tttt','mdth'];
function tutor(){if(E.mode!=='play'||E.actT>3.6||E.ending)return;const k=TUT[E.isle.i][E.act],t=E.actT,a=cl(Math.min(t*2,(3.6-t)*2))*.85,u=(t*.75)%1;let x=0,y=120,press=1;
  if(k==='d'){x=-150+300*u;y=120+Math.sin(u*TAU)*44}if(k==='m'){x=Math.sin(t*2.2)*160;press=0}if(k==='c'){x=Math.cos(t*4)*84;y=120+Math.sin(t*4)*84}if(k==='s'){x=-180+360*Math.min(1,u*2.4);press=u<.42?1:0}if(k==='t')press=u<.28?1:0;
  g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();if(k==='d')for(let i=0;i<=20;i++){const v=i/20;g.lineTo(-150+300*v,120+Math.sin(v*TAU)*44)}if(k==='s'||k==='m'){g.moveTo(-180,120);g.lineTo(180,120)}if(k==='c')g.arc(0,120,84,0,TAU);g.stroke();g.setLineDash([]);
  g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,press?19:27,0,TAU);g.stroke();if(press){g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,10,0,TAU);g.fill();glow(g,x,y,64,'#ffffff',.5*a)}
  if(k==='t'){g.globalAlpha=a*(1-u);g.beginPath();g.arc(x,y,22+u*64,0,TAU);g.stroke()}if(k==='h'){g.strokeStyle=E.isle.c;g.lineWidth=5;g.beginPath();g.arc(x,y,36,-Math.PI/2,-Math.PI/2+u*TAU);g.stroke()}g.globalAlpha=1}
function juice(dt){for(let i=0;i<12;i++){const sp=.02+hsh(i+200)*.03,u=(hsh(i+210)+E.t*sp)%1,x=(((hsh(i+220)+E.t*sp*.5)%1)*2-1)*E.hw-(E.par||0)*70;glow(g,x,(u*2-1)*E.hh,22+hsh(i+230)*34,'#ffffff',.05+hsh(i)*.05)}if(E.mode==='play'){TR.push([P.x,P.y]);if(TR.length>14)TR.shift();const a=cl(P.sp/500+(P.down?.35:0))*.4;if(a>.02)for(let i=0;i<TR.length;i++)glow(g,TR[i][0],TR[i][1],6+i*1.6,E.isle.c,a*i/TR.length)}else TR.length=0;
  for(let i=RG.length-1;i>=0;i--){const r=RG[i];r.l-=dt*1.5;if(r.l<=0){RG.splice(i,1);continue}g.strokeStyle=r.c;g.globalAlpha=r.l;g.lineWidth=2+r.l*5;g.beginPath();g.arc(r.x,r.y,(1-r.l*r.l)*280*r.s+10,0,TAU);g.stroke()}g.globalAlpha=1;
  if(E.flash>0){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,232,180,'+Math.min(.6,E.flash*.55)+')';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';E.flash-=dt*1.5;world()}}
function bloom(){bg.globalCompositeOperation='copy';bg.drawImage(cv,0,0,bl.width,bl.height);bg.globalCompositeOperation='multiply';bg.drawImage(bl,0,0);bg2.globalCompositeOperation='copy';bg2.drawImage(bl,0,0,bl2.width,bl2.height);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';const ba=(E.mode==='play'?E.act*.04:.06)+A.pulse()*.07;g.globalAlpha=.3+ba;g.drawImage(bl,0,0,cv.width,cv.height);g.globalAlpha=.5+ba;g.drawImage(bl2,0,0,cv.width,cv.height);g.globalAlpha=1;g.globalCompositeOperation='source-over'}

/* ---------- score: every island is a waltz that gains a layer each act; no audio files ---------- */
const A={ac:null,on:true,m:null,rv:null,nzb:null,root:60,dia:[0,2,4,5,7,9,11],pen:[0,2,4,7,9],bpm:96,lay:0,seq:0,t0:0,nb:0,chords:[0,5,3,4,0,2,3,4],
  init(){if(A.ac){if(A.ac.state==='suspended')A.ac.resume();return}try{const C=window.AudioContext||window.webkitAudioContext,ac=A.ac=new C();A.m=ac.createGain();A.m.gain.value=A.on?.85:0;const cp=ac.createDynamicsCompressor();A.m.connect(cp);cp.connect(ac.destination);
      const L=ac.sampleRate*2.8|0,b=ac.createBuffer(2,L,ac.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.8)}A.rv=ac.createConvolver();A.rv.buffer=b;const rg=ac.createGain();rg.gain.value=.55;A.rv.connect(rg);rg.connect(A.m);
      const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;A.nzb=nb}catch(e){A.ac=null}},
  hz:m=>440*Math.pow(2,(m-69)/12),
  tone(f,o={}){const ac=A.ac;if(!ac||!A.on)return;const{type='sine',a=.006,d=1,v=.2,dt=0,rev=.35,slide=0,lp=0}=o,t=ac.currentTime+Math.max(0,dt),os=ac.createOscillator(),gn=ac.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+d);
    gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+d);if(lp){const bq=ac.createBiquadFilter();bq.type='lowpass';bq.frequency.value=lp;os.connect(bq);bq.connect(gn)}else os.connect(gn);gn.connect(A.m);if(rev){const s=ac.createGain();s.gain.value=rev;gn.connect(s);s.connect(A.rv)}os.start(t);os.stop(t+d+.05)},
  bell(m,v=.5,dt=0){const f=A.hz(m);A.tone(f,{d:2.6,v:.2*v,dt});A.tone(f*2.005,{d:1.7,v:.09*v,dt});A.tone(f*3.01,{d:1,v:.045*v,dt});A.tone(f*4.2,{d:.5,v:.028*v,dt})},
  pluck(m,v=.5,dt=0){A.tone(A.hz(m),{type:'triangle',d:.55,v:.2*v,dt,rev:.2})},
  deg(i,sc=A.pen){const n=sc.length;return A.root+sc[((i%n)+n)%n]+12*Math.floor(i/n)},
  note(i,v=.5,dt=0){A.bell(A.deg(i)+12,v,dt)},
  thump(v=.5,f=110){A.tone(f,{d:.28,v:.5*v,slide:.4,rev:.1})},
  noise(d=.4,v=.2,f=1200,q=.8,dt=0){const ac=A.ac;if(!ac||!A.on)return;const t=ac.currentTime+dt,s=ac.createBufferSource(),bq=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=A.nzb;s.loop=true;bq.type='bandpass';bq.frequency.value=f;bq.Q.value=q;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+d*.25);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bq);bq.connect(gn);gn.connect(A.m);s.start(t,Math.random()*.5);s.stop(t+d+.05)},
  fanfare(n=0){for(let i=0;i<5;i++)A.note(i+n,.55,i*.09);A.note(5+n,.7,.5)},
  play(o){Object.assign(A,o);clearInterval(A.seq);A.seq=0;const r=RNG(o.root*131+o.bpm);A.motif=[];let cur=4;for(let bar=0;bar<8;bar++){const ch=A.chords[bar];for(let b=0;b<3;b++){if(b===0){cur=[ch,ch+2,ch+4,ch+7].sort((x,y)=>Math.abs(x-cur)-Math.abs(y-cur))[r()<.7?0:1];A.motif.push(cur)}else if(r()<(b===1?.5:.7)){cur=cl(cur+(r()<.5?1:-1),1,11);A.motif.push(cur)}else A.motif.push(null)}}if(!A.ac)return;A.t0=A.ac.currentTime+.12;A.nb=0;A.seq=setInterval(A.tick,50)},
  stop(){clearInterval(A.seq);A.seq=0},layers(n){A.lay=n},sync(lead){if(A.ac){A.t0=A.ac.currentTime+lead;A.nb=0}},pulse(){const ac=A.ac;if(!ac||!A.seq||!A.on)return 0;const b=((ac.currentTime-A.t0)/(60/A.bpm))%3;return b>=0?Math.exp(-b*2.4):0},
  tick(){const ac=A.ac;if(!ac)return;const spb=60/A.bpm;if(A.t0+A.nb*spb<ac.currentTime-.5)A.nb=Math.ceil((ac.currentTime-A.t0)/spb);while(A.t0+A.nb*spb<ac.currentTime+.2){A.sched(A.nb,A.t0+A.nb*spb-ac.currentTime,spb);A.nb++}if(A.ab&&A.ab.kind==='fire'&&Math.random()<.45)A.noise(.03+Math.random()*.05,.04+Math.random()*.07,2400+Math.random()*3200,4,Math.random()*.05)},
  amb(kind){A.ambOff();const ac=A.ac;if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=A.nzb;s.loop=true;f.type=kind==='wind'?'bandpass':'lowpass';f.frequency.value=kind==='wind'?520:kind==='fire'?240:360;f.Q.value=kind==='wind'?.6:.2;gn.gain.value=0;gn.gain.setTargetAtTime(kind==='fire'?.1:.07,ac.currentTime,1.5);l.frequency.value=kind==='sea'?.11:.07;lg.gain.value=kind==='wind'?240:kind==='sea'?190:60;l.connect(lg);lg.connect(f.frequency);s.connect(f);f.connect(gn);gn.connect(A.m);s.start();l.start();A.ab={s,l,gn,kind}},
  ambOff(){const b=A.ab;if(!b||!A.ac)return;A.ab=null;b.gn.gain.setTargetAtTime(0,A.ac.currentTime,.4);try{b.s.stop(A.ac.currentTime+2.5);b.l.stop(A.ac.currentTime+2.5)}catch(e){}},
  sched(n,dt,spb){if(!A.on)return;const beat=n%3,bar=Math.floor(n/3),ch=A.chords[bar%8],D=A.dia,dg=k=>A.root+D[((k%7)+7)%7]+12*Math.floor(k/7),tn=k=>dg(ch+k),L=A.lay;
    if(L>=1){if(beat===0){A.tone(A.hz(tn(0)-24),{type:'triangle',d:spb*1.7,v:.17,dt,rev:.15});A.tone(A.hz(tn(0)-12),{d:spb*1.2,v:.05,dt})}else{A.pluck(tn(2)-12,.3,dt);A.pluck(tn(4)-12,.26,dt)}}
    if(L>=2){const m=A.motif&&A.motif[(bar%8)*3+beat];if(m!=null)A.bell(dg(m)+12,.27,dt)}
    if(L>=3){for(let k=0;k<2;k++)A.tone(A.hz(tn([0,2,4,7,4,2][(beat*2+k)%6])+(bar%2?12:0)),{type:'triangle',d:.5,v:.05,dt:dt+k*spb/2,rev:.5});if(beat===0&&bar%4===0)A.bell(tn(4)+24,.18,dt)}
    if(L>=4&&beat===0)for(const k of[0,2,4]){A.tone(A.hz(tn(k)),{type:'sawtooth',a:spb*.8,d:spb*3.2,v:.03,dt,rev:.6,lp:1100});A.tone(A.hz(tn(k))*1.006,{type:'sawtooth',a:spb*.8,d:spb*3.2,v:.022,dt,rev:.6,lp:900})}},
  toggle(){A.on=!A.on;A.init();if(A.m)A.m.gain.value=A.on?.85:0;const s=A.on?'Sound on':'Sound off';$('#snd-chart').textContent=s;$('#snd-hud').textContent=A.on?'♪':'♪ off'}};

/* ---------- input: one pointer does everything ---------- */
function ptr(e){const r=cv.getBoundingClientRect();const k=E.k*E.zoom;return[(e.clientX-r.left-E.W/2)/k,(e.clientY-r.top-E.H/2)/k]}
cv.addEventListener('pointerdown',e=>{A.init();const[x,y]=ptr(e);P.x=x;P.y=y;P.mx=P.my=0;P.down=true;P.hit=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{const[x,y]=ptr(e);P.mx+=x-P.x;P.my+=y-P.y;P.x=x;P.y=y});
const pup=()=>{if(P.down){P.down=false;P.up=true}};cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
addEventListener('keydown',e=>{if(e.key===' '&&E.mode==='play'){P.hit=true;P.down=true;e.preventDefault()}});addEventListener('keyup',e=>{if(e.key===' ')pup()});

/* ---------- hud ---------- */
const show=(s,on=true)=>$(s).classList.toggle('on',on);
let shown=0;function hud(){$('#h-combo').innerHTML=E.combo>=3?'Run × '+E.combo:'&nbsp;'}
E.hint=s=>{$('#h-hint').textContent=s};
let bnT=0;function banner(k,t,d=2.4){$('#bn-k').textContent=k;$('#bn-t').textContent=t;show('#banner');clearTimeout(bnT);bnT=setTimeout(()=>show('#banner',false),d*1000)}
E.banner=banner;
let tsT=0;function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tsT);tsT=setTimeout(()=>t.classList.remove('on'),4600)}
E.hit=(pts=100,x,y,s)=>{if(E.enc)pts*=2;E.combo++;E.hits++;E.maxCombo=Math.max(E.maxCombo,E.combo);const m=1+Math.min(3,Math.floor(E.combo/5)*.5),v=Math.round(pts*m);E.score+=v;if(x!=null)E.pop(s||'+'+v,x,y);if(pts>=200)tier(s&&s.length<15?s:'Perfect');if(E.combo%10===0){E.pop('Run × '+E.combo,0,-E.hh+200,'#7fd0ff',true);E.ring(P.x,P.y,'#7fd0ff',1.5);A.bell(A.deg(4)+24,.35);A.bell(A.deg(7)+24,.28,.07)}vib(6);hud()};
E.miss=(x,y,s)=>{E.combo=0;E.misses++;E.kick(7);vib(22);if(x!=null)E.pop(s||'missed',x,y,'#b9c8ff');hud()};
E.gain=v=>{if(E.mode==='play')E.prog=Math.min(1,E.prog+v)};
E.set=v=>{if(E.mode==='play')E.prog=cl(Math.max(E.prog,v))};

/* ---------- the midnight law: one clock for everything ---------- */
const nowMs=()=>window.CI_NOW||Date.now(),opensAt=i=>Date.UTC(CFG.year,11,CFG.first+i,5,0,0),
  stateOf=i=>{const o=opensAt(i),t=nowMs();return t<o?'sealed':t<o+864e5?'open':'sailed'},
  whenOf=i=>{const s=stateOf(i);return s==='open'?'Open tonight · mint window is live':s==='sailed'?'Sailed · open to visit':'Opens December '+(CFG.first+i)+' · midnight ET'},
  fmt=ms=>{const s=Math.max(0,ms/1000|0),d=s/86400|0,p=n=>String(n).padStart(2,'0');return(d?d+'d ':'')+p(s%86400/3600|0)+':'+p(s%3600/60|0)+':'+p(s%60)};

/* ---------- what you keep ---------- */
const ST={get(){try{return JSON.parse(localStorage.getItem('ci_isles_v1')||'{}')||{}}catch(e){return{}}},put(i,o){try{const s=ST.get();s[i]=o;localStorage.setItem('ci_isles_v1',JSON.stringify(s))}catch(e){}}};
E.held=()=>Object.keys(ST.get()).map(Number).filter(i=>i>=0&&i<12);
function renderPiece(c,is,rec,t,meta){const w=720,h=960;c.save();c.fillStyle='#04060f';c.fillRect(0,0,w,h);c.save();c.beginPath();c.rect(22,22,w-44,h-44);c.clip();
  try{is.piece(c,w,h,rec,t,meta)}catch(e){if(!renderPiece.err){renderPiece.err=1;console.error('piece',is.n,e)}}
  c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const v=c.createRadialGradient(w/2,h*.45,w*.32,w/2,h*.5,w*.9);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.62)');c.fillStyle=v;c.fillRect(22,22,w-44,h-44);
  const pg=c.createLinearGradient(0,h-210,0,h-22);pg.addColorStop(0,'rgba(3,4,12,0)');pg.addColorStop(.55,'rgba(3,4,12,.8)');pg.addColorStop(1,'rgba(3,4,12,.96)');c.fillStyle=pg;c.fillRect(22,h-210,w-44,188);
  c.globalAlpha=.08;c.globalCompositeOperation='overlay';c.drawImage(GRAIN,0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const gilt=meta.rank==='Gilded',fg=c.createLinearGradient(0,0,w,h);fg.addColorStop(0,gilt?'#6b5119':'#59606e');fg.addColorStop(.3,gilt?'#f3dc9a':meta.rank==='Silver'?'#e6ecf5':'#bfe6ff');fg.addColorStop(.5,'#fffaf0');fg.addColorStop(.7,gilt?'#d4af5a':meta.rank==='Silver'?'#aeb8c8':'#8fc6e8');fg.addColorStop(1,gilt?'#6b5119':'#59606e');
  c.strokeStyle=fg;c.lineWidth=10;c.strokeRect(17,17,w-34,h-34);c.lineWidth=1.5;c.strokeStyle='rgba(243,220,154,.75)';c.strokeRect(32,32,w-64,h-64);
  c.textAlign='center';c.fillStyle='#fff3cc';c.font="italic 500 42px 'Cormorant Garamond',Georgia,serif";c.fillText(meta.name,w/2,h-98,w-110);
  c.font='600 13px Cinzel,Georgia,serif';c.fillStyle='rgba(243,220,154,.92)';try{c.letterSpacing='3px'}catch(e){}
  c.fillText('CHRISTMAS ISLANDS  ·  '+ROM[is.i]+'  ·  '+is.n.toUpperCase(),w/2,h-66,w-100);c.fillStyle='rgba(239,230,207,.7)';
  c.fillText(meta.no+'  ·  '+meta.rank.toUpperCase()+'  ·  SEED '+((rec.seed||0)>>>0).toString(16).toUpperCase().padStart(8,'0'),w/2,h-44,w-100);try{c.letterSpacing='0px'}catch(e){}c.restore()}

/* ---------- the chart ---------- */
function buildChart(){const gr=$('#grid'),held=ST.get();gr.innerHTML='';
  ISLES.forEach((is,i)=>{const b=document.createElement('button');b.className='isl';b.style.setProperty('--c',is.c);b.style.setProperty('--i',i);const k=held[i];
    b.innerHTML='<canvas width="192" height="256"></canvas><span class="tx"><span class="no">'+ROM[i]+'</span><h3></h3><span class="verb"></span>'+(k?'<span class="kept">'+((k.meta&&k.meta.rank)||'Frost')+' · piece kept</span>':'')+'<span class="when"></span></span>';
    b.querySelector('h3').textContent=is.n;b.querySelector('.verb').textContent=is.verb+'. '+is.keep;b.querySelector('.when').textContent=whenOf(i);b.setAttribute('aria-label','Island '+ROM[i]+', '+is.n);
    b.onclick=()=>{A.init();arrive(i)};gr.appendChild(b);
    const x=b.querySelector('canvas').getContext('2d');x.setTransform(192/720,0,0,256/960,0,0);const rec=k?k.rec:is.demo(RNG(i*7919+13)),meta=k?k.meta:{name:is.n,rank:'Frost',no:'UNPLAYED'};renderPiece(x,is,rec,2.5,meta)});
  $('#st-kept').textContent=Object.keys(held).length+' / 12';$('#st-score').textContent=Object.values(held).reduce((a,k)=>a+((k.meta&&k.meta.score)||0),0).toLocaleString('en-US');chartClock();
  $('#ch-foot').textContent='Islands open one per night at midnight ET, December '+CFG.first+' to '+(CFG.first+11)+', each for 24 hours. Before its night, an island plays in preview: every act is open and the piece is yours to look at, but it cannot be minted. 111 pieces per island, one per Ferry Ticket.'}
function chartClock(){let nx=-1,to='Harbor Day';for(let i=0;i<12;i++){const s=stateOf(i);if(s==='open')to=ROM[i]+' · '+ISLES[i].n;if(s==='sealed'&&nx<0)nx=i}$('#st-night').textContent=to;$('#st-next').textContent=nx<0?'All twelve have sailed':fmt(opensAt(nx)-nowMs())}
setInterval(()=>{if(E.mode==='chart')chartClock()},1000);

/* ---------- island flow ---------- */
function reset(){if(E.G&&E.G.dispose){try{E.G.dispose()}catch(e){}}E.run++;TM.length=0;PT.length=0;POP.length=0;E.rv=null;E.ending=false;show('#banner',false)}
function arrive(i){HEIR.stop();gate(false);show('#coll',false);reset();const is=E.isle=ISLES[i];E.mode='intro';E.seed=(Math.random()*2147483647)|0;E.rnd=RNG(E.seed);back=null;E.preview=stateOf(i)!=='open';document.documentElement.style.setProperty('--c',is.c);
  E.act=0;E.prog=0;E.actT=0;E.G=is.make(E);E.G.act(0);const held=ST.get()[i];
  $('#cd-no').textContent='Island '+ROM[i]+' · December '+(CFG.first+i);$('#cd-name').textContent=is.n;$('#cd-lede').textContent=is.lede;$('#cd-verb').textContent='You will '+is.verb.toLowerCase();
  $('#cd-acts').innerHTML=is.acts.map((a,n)=>'<li><b>'+ROM[n]+'</b><span><em></em> · <i></i></span></li>').join('');document.querySelectorAll('#cd-acts li').forEach((li,n)=>{li.querySelector('em').textContent=is.acts[n].t;li.querySelector('i').textContent=is.acts[n].h});
  $('#cd-keep').innerHTML='<b>What you keep:</b> ';$('#cd-keep').append(is.keep);$('#cd-go').textContent=E.preview?'Preview the island':'Go ashore';$('#cd-when').textContent=whenOf(i)+' · about four minutes · 111 pieces';$('#cd-piece').hidden=!held;
  show('#chart',false);show('#rev',false);show('#hud',false);show('#card');try{if(!CFG.island)location.hash='isle-'+(i+1)}catch(e){}}
function begin(){HEIR.stop();reset();const is=E.isle;E.seed=(Math.random()*2147483647)|0;E.rnd=RNG(E.seed);E.G=is.make(E);E.mode='play';E.score=E.combo=E.maxCombo=E.hits=E.misses=0;E.skipped=false;E.skipAll=false;E.enc=false;E.force=false;
  $('#h-isle').textContent='Island '+ROM[is.i]+' · '+is.n;show('#card',false);show('#rev',false);A.init();A.play({root:is.mu.root,dia:is.mu.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],pen:is.mu.minor?[0,3,5,7,10]:[0,2,4,7,9],bpm:is.mu.bpm});A.layers(1);A.amb(AMB[is.i]);
  shown=0;$('#h-score').textContent='0';E.mode='intro';E.G.act(0);E.zoom=1.16;document.body.classList.add('cine');banner('Island '+ROM[is.i],is.n,2.5);A.bell(is.mu.root,.8);A.bell(is.mu.root+7,.5,.15);A.bell(is.mu.root+12,.4,.3);
  const run=E.run;E.after(2.6,()=>{if(run!==E.run)return;document.body.classList.remove('cine');E.mode='play';show('#hud');startAct(0)})}
const AMB=['wind','sea','wind','sea','fire','wind','fire','wind','wind','fire','wind','sea'];
function encore(){E.enc=true;E.encS=-1;$('#hud').classList.add('enc');banner('Encore','Every touch counts double',2.2);A.fanfare(1);E.flash=.35;try{E.G.more&&E.G.more(E.act)}catch(e){console.error('more',E.isle.n,'act',E.act,e)}}
function startAct(n){E.act=n;E.actT=0;E.prog=0;E.ending=false;E.enc=false;E.force=false;$('#hud').classList.remove('enc');const a=E.isle.acts[n];$('#h-act').textContent='Act '+ROM[n]+' · '+a.t;E.hint(a.h);banner('Act '+ROM[n],a.t);A.layers(n+1);E.G.act(n);hud()}
function endAct(){E.ending=true;E.score+=500;hud();A.fanfare(E.act);A.bell(A.root-12,.7);E.puff(0,-80,60,E.isle.c,{sp:560,life:1.6,sz:13});E.puff(0,-80,30,'#fff3c8',{sp:300,life:1.2,sz:8});E.flash=.45;E.zoom=1.035;E.ring(0,-40,E.isle.c,2.4);E.ring(0,-40,'#fff3c8',1.6);E.pop(E.act<3?'Act '+ROM[E.act]+' complete':'The island is yours',0,-150,'#fff3c8',true);vib(40);const run=E.run;E.after(1.7,()=>{if(run!==E.run||E.mode!=='play')return;E.act<3&&!E.skipAll?startAct(E.act+1):finale()})}
function finale(){const is=E.isle,rec=E.G.rec();rec.seed=E.seed;const acc=E.hits/Math.max(1,E.hits+E.misses),rank=E.skipped?'Frost':acc>=.9?'Gilded':acc>=.72?'Silver':'Frost';
  const meta={name:is.title(rec,RNG(E.seed)),rank,score:E.score,combo:E.maxCombo,no:E.preview?'PREVIEW':'№ — OF '+CFG.supply,at:Date.now()};ST.put(is.i,{rec,meta});try{const L=JSON.parse(localStorage.getItem('ci-log')||'{}');L.isl=L.isl||{};L.isl[is.i+1]=true;localStorage.setItem('ci-log',JSON.stringify(L))}catch(e){}A.layers(4);A.fanfare(3);A.bell(A.root-12,.9,.2);A.bell(A.root,.7,.5);A.bell(A.root+16,.5,.8);E.flash=.7;E.zoom=1.07;banner('Island '+ROM[is.i]+' complete',is.n,2.6);const cols=[is.c,'#fff3c8','#ff8fa8','#7fd0ff','#f3dc9a'];for(let i=0;i<9;i++)E.after(i*.27,()=>{const x=(Math.random()*2-1)*E.hw*.7,y=-E.hh*.75+Math.random()*E.hh*.6,c=cols[i%5];E.puff(x,y,46,c,{sp:420,life:1.6,sz:9,grav:140});E.puff(x,y,14,'#ffffff',{sp:200,life:1,sz:6,grav:140});E.ring(x,y,c,1.3);E.flash=Math.max(E.flash,.22);A.noise(.5,.12,160+Math.random()*120,.7);A.bell(A.deg(i)+12,.5);vib(12)});E.after(2.7,()=>reveal(is,rec,meta,true))}
function reveal(is,rec,meta,fresh){E.mode='reveal';E.rv={is,rec,meta,t0:E.t,fresh,rt:performance.now()};document.body.classList.remove('cine');$('#pc').classList.remove('live');const i=is.i,st=stateOf(i);show('#hud',false);show('#card',false);
  $('#rv-k').textContent='Island '+ROM[i]+' · '+is.n+(fresh?' · complete':' · your piece');$('#rv-name').textContent=meta.name;$('#rv-score').textContent=(meta.score||0).toLocaleString('en-US');$('#rv-rank').textContent=meta.rank;$('#rv-combo').textContent='× '+(meta.combo||0);
  $('#rv-text').textContent=is.keep+' It is drawn from what you did here, so no two are alike, and it keeps moving after the reveal.';
  const m=$('#rv-mint'),can=st==='open'&&!E.skipped&&meta.no!=='PREVIEW';m.disabled=!can;m.textContent=st==='sealed'?'Mint opens Dec '+(CFG.first+i)+' · midnight ET':st==='sailed'?'Mint window has closed':can?'Mint with your Ferry Ticket':'Play it through to mint';
  $('#rv-note').textContent=st==='sealed'?'This is a preview piece. On its night the same island mints what you play, one per Ferry Ticket, 111 in all.':'Finish: Frost, Silver or Gilded, set by how cleanly you played. Gilded pieces carry gold leaf.';
  $('#rv-next').hidden=i>=11||!!CFG.island;const hv=HEIR.show($('#pc'),i,String(meta.rank||'Frost').toLowerCase(),(rec&&rec.seed)||E.seed||7);$('#piece').style.visibility=hv?'hidden':'';$('#rv-wind').hidden=!hv;
  if(hv){$('#rv-text').textContent=is.keep+' This is your heirloom. Drag to turn it, tap it to play it, and wind the key to hear its song.';$('#pc').style.setProperty('--rx','0deg');$('#pc').style.setProperty('--ry','0deg')}show('#rev')}
function leave(){HEIR.stop();reset();A.stop();A.ambOff();document.body.classList.remove('cine');E.zoom=1;E.G=null;E.isle=null;E.mode='chart';back=null;document.documentElement.style.setProperty('--c','#f3dc9a');show('#hud',false);show('#card',false);show('#rev',false);
  if(CFG.embed){try{parent.postMessage('ci-close','*')}catch(e){}buildChart();show('#chart');return}
  if(CFG.island&&CFG.chartHref){location.href=CFG.chartHref;return}buildChart();show('#chart');try{location.hash='chart'}catch(e){}}

/* ---------- heirlooms: the playable piece at the reveal and in the collection; one viewer, one canvas, moved to where it is needed ---------- */
const HEIR={v:null,cv:null,ok:()=>!!(window.Heirlooms&&window.CI3&&CI3.ok()),on:()=>!!(HEIR.cv&&HEIR.cv.isConnected&&HEIR.v),
  show(host,i,finish,seed){if(!HEIR.ok())return null;if(!HEIR.cv){HEIR.cv=document.createElement('canvas');HEIR.cv.id='heir';HEIR.cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:6px;touch-action:none;z-index:3'}host.appendChild(HEIR.cv);
    try{if(!HEIR.v)HEIR.v=Heirlooms.create(HEIR.cv,{n:i,finish,seed});else{HEIR.v.pause(false);HEIR.v.resize();HEIR.v.show(i,finish,seed)}HEIR.v.mute(!A.on)}catch(e){console.error('heirloom',e);HEIR.cv.remove();return null}return HEIR.v},
  wind(){if(!HEIR.v)return;HEIR.v.mute(!A.on);if(A.m&&A.ac&&A.on){const t=A.ac.currentTime,gn=A.m.gain;gn.cancelScheduledValues(t);gn.setTargetAtTime(.1,t,.12);gn.setTargetAtTime(.85,t+4.5,.5)}HEIR.v.wind()},
  stop(){if(HEIR.v)HEIR.v.pause(true);if(HEIR.cv)HEIR.cv.remove()}};
/* the collection: all twelve heirlooms in one place; the ones you hold wear the finish you earned */
const COLL={i:0,fin:'gilded',open(i){COLL.i=i==null?COLL.i:i;if(!HEIR.ok()){toast('This device cannot show the heirlooms in 3D.');return}gate(false);show('#chart',false);show('#coll');COLL.sel(COLL.i)},close(){HEIR.stop();show('#coll',false);show('#chart')},
  sel(i){COLL.i=i;const held=ST.get()[i],fin=held&&held.meta&&held.meta.rank?held.meta.rank.toLowerCase():COLL.fin,L=Heirlooms.LIST[i];HEIR.show($('#co-mat'),i,fin,(held&&held.rec&&held.rec.seed)||7+i*13);
    $('#co-nm').textContent=L[0];$('#co-ln').textContent='Heirloom '+ROM[i]+' · '+ISLES[i].n+' · '+(held?held.meta.rank+' · yours':'not yet earned · sample');$('#co-fin').hidden=!!held;
    [].forEach.call($('#co-isl').children,(b,k)=>{b.className='chip'+(k===i?' on':'')+(ST.get()[k]?' held':'')});[].forEach.call($('#co-fin').children,b=>{b.className='chip'+(b.dataset.f===COLL.fin?' on':'')})}};
function gate(on){const el=$('#gate');if(!el)return;el.classList.toggle('on',!!on)}

/* ---------- frame ---------- */
let last=0,tiltT=-9;const pcx=$('#piece').getContext('2d');
$('#rev').addEventListener('pointermove',e=>{if(HEIR.on())return;const pc=$('#pc'),r=pc.getBoundingClientRect(),x=cl((e.clientX-r.left)/r.width,-.6,1.6),y=cl((e.clientY-r.top)/r.height,-.4,1.4);tiltT=E.t;pc.style.setProperty('--ry',((x-.5)*22).toFixed(2)+'deg');pc.style.setProperty('--rx',((.5-y)*16).toFixed(2)+'deg');pc.style.setProperty('--hx',(x*100).toFixed(1)+'%');pc.style.setProperty('--hy',(y*100).toFixed(1)+'%');pc.style.setProperty('--gx',(x*100).toFixed(1)+'%');pc.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
function loop(ts){requestAnimationFrame(loop);const _c0=performance.now();Promise.resolve().then(()=>{E.cpu=(E.cpu||4)*.94+(performance.now()-_c0)*.06});const now=ts/1000;E.dt=cl(now-last,.001,.05);last=now;E.t+=E.dt;const dt=E.dt;
  P.vx=P.mx/dt;P.vy=P.my/dt;P.mx=P.my=0;P.sp=Math.hypot(P.vx,P.vy);
  for(let i=TM.length-1;i>=0;i--){const m=TM[i];m.t-=dt;if(m.t<=0){TM.splice(i,1);if(m.run===E.run)m.f()}}
  E.zoom=lerp(E.zoom,1,dt*1.5);E.shk*=Math.pow(.015,dt);E.ox=(Math.random()-.5)*E.shk*DPR*2;E.oy=(Math.random()-.5)*E.shk*DPR*2;
  if(E.G&&E.G.gl){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);world();mood(dt)}else{drawBack();skyLife(dt);if(E.isle&&E.mode==='play')glow(g,0,-E.hh*.25,E.hh*1.7,E.isle.c,.03+.03*E.act)}
  if(E.G&&E.mode!=='reveal'){if(E.mode==='play'){E.actT+=dt;try{E.G.update(dt)}catch(e){if(!loop.err){loop.err=1;console.error('update',E.isle.n,'act',E.act,e)}}
      if(!E.ending){if(E.actT>CFG.min+45)E.gain(dt*.05);if(E.prog>=1){if(E.force||E.actT>=CFG.min)endAct();else{if(!E.enc)encore();const left=Math.ceil(CFG.min-E.actT);if(left!==E.encS){E.encS=left;E.hint('Encore · every touch counts double · '+left+'s')}}}}}
    g.save();try{E.G.draw(g)}catch(e){if(!loop.err2){loop.err2=1;console.error('draw',E.isle.n,'act',E.act,e)}}g.restore();world();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  else{if(E.G&&E.G.gl){if(!E.G.dead){if(E.rv&&HEIR.on()&&performance.now()-E.rv.rt>2400){try{E.G.dispose()}catch(e){}E.G.dead=true}else{try{E.G.draw(g)}catch(e){}}}world()}else E.snow(70,.4,.5);if(E.rv){const c0=E.rv.is.c,u=E.t-E.rv.t0;g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){g.save();g.rotate(i/12*TAU+E.t*.1);g.globalAlpha=.07+.03*Math.sin(E.t+i);g.drawImage(spr(i%2?c0:'#fff3c8'),0,-70,E.hh*2,140);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over';if(E.rv.fresh&&u<4&&Math.random()<.6)E.puff((Math.random()*2-1)*E.hw,-E.hh-10,1,Math.random()<.5?'#f3dc9a':c0,{sp:60,life:3,sz:7,grav:160,dir:Math.PI/2,spread:.6})}}
  tutor();juice(dt);fx(dt);if(!(E.G&&E.G.gl))bloom();
  if(shown!==E.score){shown+=Math.ceil((E.score-shown)*.2);$('#h-score').textContent=shown.toLocaleString('en-US')}
  if(E.mode==='play')$('#h-bar').style.width=(E.prog*100).toFixed(1)+'%';
  if(E.rv){if(!HEIR.on())renderPiece(pcx,E.rv.is,E.rv.rec,E.t-E.rv.t0+2.5,E.rv.meta);const u=E.t-E.rv.t0,pc=$('#pc');if(u<1.7){const v=sm(0,1.5,u);$('#rv-score').textContent=Math.round((E.rv.meta.score||0)*v).toLocaleString('en-US')}else if(!pc.classList.contains('live'))pc.classList.add('live');if(E.t-tiltT>2.5&&!HEIR.on()){pc.style.setProperty('--ry',(Math.sin(E.t*.6)*7).toFixed(2)+'deg');pc.style.setProperty('--rx',(Math.cos(E.t*.45)*3).toFixed(2)+'deg');pc.style.setProperty('--hx',(50+Math.sin(E.t*.6)*40).toFixed(1)+'%');pc.style.setProperty('--gx',(40+Math.sin(E.t*.6)*30).toFixed(1)+'%')}}
  P.hit=P.up=false}

/* ---------- shared painting helpers for islands and their pieces ---------- */
const WORDS=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'],words=n=>WORDS[n]||String(n);
function pSky(c,w,h,p,seed,t,hz=h,o={}){let gr=c.createLinearGradient(0,0,0,hz);gr.addColorStop(0,p.sky[0]);gr.addColorStop(.55,p.sky[1]);gr.addColorStop(1,p.sky[2]);c.fillStyle=gr;c.fillRect(0,0,w,hz+1);
  const r=RNG((seed|0)||5),n=o.stars==null?150:o.stars;c.fillStyle='#fff';for(let i=0;i<n;i++){const x=r()*w,y=r()*hz*.95,s=r();c.globalAlpha=(.25+s*.7)*(.62+.38*Math.sin(t*(1+s*2)+i));c.beginPath();c.arc(x,y,.6+s*s*1.9,0,TAU);c.fill()}c.globalAlpha=1;
  if(o.moon){const[mx,my,mr]=o.moon;glow(c,mx,my,mr*5,'#fff3cf',.5);c.fillStyle='#fff6dc';c.beginPath();c.arc(mx,my,mr,0,TAU);c.fill()}
  if(hz<h){gr=c.createLinearGradient(0,hz,0,h);gr.addColorStop(0,p.sea[0]);gr.addColorStop(1,p.sea[1]);c.fillStyle=gr;c.fillRect(0,hz,w,h-hz)}}
/* an aurora curtain between x0 and x1 hanging above yb; en = optional per-column energy 0..1 */
function curtain(c,x0,x1,yb,ht,col,t,sd=0,a=.5,n=44,en=null){const w=(x1-x0)/n*3.4;for(let i=0;i<n;i++){const u=i/(n-1),e=en?en[Math.min(en.length-1,u*en.length|0)]:1,hh=ht*(.55+.45*Math.sin(u*9+t*.7+sd*3))*e;if(hh<3)continue;
    const x=lerp(x0,x1,u),y=yb+Math.sin(u*5+t*.4+sd)*ht*.12+Math.sin(u*13-t*.3+sd*2)*ht*.05;c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a*(.55+.45*Math.sin(u*21+t*1.3+sd))*Math.min(1,e));c.drawImage(spr(col),x-w/2,y-hh,w,hh*1.25)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* resample an array to n values */
const resamp=(a,n)=>{const o=new Array(n);for(let i=0;i<n;i++){const u=i/(n-1)*(a.length-1),j=Math.floor(u),f=u-j;o[i]=lerp(a[j],a[Math.min(a.length-1,j+1)],f)}return o};

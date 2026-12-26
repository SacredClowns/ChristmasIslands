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
  bl.width=Math.max(8,cv.width>>2);bl.height=Math.max(8,cv.height>>2);bl2.width=Math.max(4,cv.width>>4);bl2.height=Math.max(4,cv.height>>4);back=null}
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
function drawBack(){if(!back)back=paintBack();g.setTransform(1,0,0,1,0,0);g.drawImage(back,0,0);world();const is=E.isle||CHART,p=is.pal,hz=p.hz==null?E.hh:p.hz;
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
  if(p.moon)glow(g,p.moon[0],p.moon[1],p.moon[2]*(9+Math.sin(E.t*.5)),p.moonc||'#fff3cf',.1)}
const TUT=['dmdt','tttt','hmmm','ddcc','chsd','htsd','tsdd','mmhd','mmcm','dsmd','tttt','mdth'];
function tutor(){if(E.mode!=='play'||E.actT>3.6||E.ending||(E.isle.gl&&E.isle.gl()))return;const k=TUT[E.isle.i][E.act],t=E.actT,a=cl(Math.min(t*2,(3.6-t)*2))*.85,u=(t*.75)%1;let x=0,y=120,press=1;
  if(k==='d'){x=-150+300*u;y=120+Math.sin(u*TAU)*44}if(k==='m'){x=Math.sin(t*2.2)*160;press=0}if(k==='c'){x=Math.cos(t*4)*84;y=120+Math.sin(t*4)*84}if(k==='s'){x=-180+360*Math.min(1,u*2.4);press=u<.42?1:0}if(k==='t')press=u<.28?1:0;
  g.globalAlpha=a;g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();if(k==='d')for(let i=0;i<=20;i++){const v=i/20;g.lineTo(-150+300*v,120+Math.sin(v*TAU)*44)}if(k==='s'||k==='m'){g.moveTo(-180,120);g.lineTo(180,120)}if(k==='c')g.arc(0,120,84,0,TAU);g.stroke();g.setLineDash([]);
  g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,press?19:27,0,TAU);g.stroke();if(press){g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,10,0,TAU);g.fill();glow(g,x,y,64,'#ffffff',.5*a)}
  if(k==='t'){g.globalAlpha=a*(1-u);g.beginPath();g.arc(x,y,22+u*64,0,TAU);g.stroke()}if(k==='h'){g.strokeStyle=E.isle.c;g.lineWidth=5;g.beginPath();g.arc(x,y,36,-Math.PI/2,-Math.PI/2+u*TAU);g.stroke()}g.globalAlpha=1}
function juice(dt){if(E.mode==='play'){TR.push([P.x,P.y]);if(TR.length>14)TR.shift();const a=cl(P.sp/500+(P.down?.35:0))*.4;if(a>.02)for(let i=0;i<TR.length;i++)glow(g,TR[i][0],TR[i][1],6+i*1.6,E.isle.c,a*i/TR.length)}else TR.length=0;
  for(let i=RG.length-1;i>=0;i--){const r=RG[i];r.l-=dt*1.5;if(r.l<=0){RG.splice(i,1);continue}g.strokeStyle=r.c;g.globalAlpha=r.l;g.lineWidth=2+r.l*5;g.beginPath();g.arc(r.x,r.y,(1-r.l*r.l)*280*r.s+10,0,TAU);g.stroke()}g.globalAlpha=1;
  if(E.flash>0){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,232,180,'+Math.min(.6,E.flash*.55)+')';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';E.flash-=dt*1.5;world()}}
function bloom(){bg.globalCompositeOperation='copy';bg.drawImage(cv,0,0,bl.width,bl.height);bg.globalCompositeOperation='multiply';bg.drawImage(bl,0,0);bg2.globalCompositeOperation='copy';bg2.drawImage(bl,0,0,bl2.width,bl2.height);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';const ba=E.mode==='play'?E.act*.04:.06;g.globalAlpha=.3+ba;g.drawImage(bl,0,0,cv.width,cv.height);g.globalAlpha=.5+ba;g.drawImage(bl2,0,0,cv.width,cv.height);g.globalAlpha=1;g.globalCompositeOperation='source-over'}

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
  stop(){clearInterval(A.seq);A.seq=0},layers(n){A.lay=n},sync(lead){if(A.ac){A.t0=A.ac.currentTime+lead;A.nb=0}},
  tick(){const ac=A.ac;if(!ac)return;const spb=60/A.bpm;if(A.t0+A.nb*spb<ac.currentTime-.5)A.nb=Math.ceil((ac.currentTime-A.t0)/spb);while(A.t0+A.nb*spb<ac.currentTime+.2){A.sched(A.nb,A.t0+A.nb*spb-ac.currentTime,spb);A.nb++}if(A.ab&&A.ab.kind==='fire'&&Math.random()<.45)A.noise(.03+Math.random()*.05,.04+Math.random()*.07,2400+Math.random()*3200,4,Math.random()*.05)},
  amb(kind){A.ambOff();const ac=A.ac;if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=A.nzb;s.loop=true;f.type=kind==='wind'?'bandpass':'lowpass';f.frequency.value=kind==='wind'?520:kind==='fire'?240:360;f.Q.value=kind==='wind'?.6:.2;gn.gain.value=0;gn.gain.setTargetAtTime(kind==='fire'?.1:.07,ac.currentTime,1.5);l.frequency.value=kind==='sea'?.11:.07;lg.gain.value=kind==='wind'?240:kind==='sea'?190:60;l.connect(lg);lg.connect(f.frequency);s.connect(f);f.connect(gn);gn.connect(A.m);s.start();l.start();A.ab={s,l,gn,kind}},
  ambOff(){const b=A.ab;if(!b||!A.ac)return;A.ab=null;b.gn.gain.setTargetAtTime(0,A.ac.currentTime,.4);try{b.s.stop(A.ac.currentTime+2.5);b.l.stop(A.ac.currentTime+2.5)}catch(e){}},
  sched(n,dt,spb){if(!A.on)return;if(E.isle&&E.isle.mu.own&&E.G&&E.G.is3d&&E.G.music){E.G.music(n,dt,spb);return}const beat=n%3,bar=Math.floor(n/3),ch=A.chords[bar%8],D=A.dia,dg=k=>A.root+D[((k%7)+7)%7]+12*Math.floor(k/7),tn=k=>dg(ch+k),L=A.lay;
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
E.hit=(pts=100,x,y,s)=>{E.combo++;E.hits++;E.maxCombo=Math.max(E.maxCombo,E.combo);const m=1+Math.min(3,Math.floor(E.combo/5)*.5),v=Math.round(pts*m);E.score+=v;if(x!=null)E.pop(s||'+'+v,x,y);if(E.combo%10===0){E.pop('Run × '+E.combo,0,-E.hh+200,'#7fd0ff',true);E.ring(P.x,P.y,'#7fd0ff',1.5);A.bell(A.deg(4)+24,.35);A.bell(A.deg(7)+24,.28,.07)}vib(6);hud()};
E.miss=(x,y,s)=>{E.combo=0;E.misses++;E.kick(7);vib(22);if(x!=null)E.pop(s||'missed',x,y,'#b9c8ff');hud()};
E.gain=v=>{if(E.mode==='play')E.prog=Math.min(1,E.prog+v)};
E.set=v=>{if(E.mode==='play')E.prog=cl(Math.max(E.prog,v))};

/* ---------- the midnight law: one clock for everything ---------- */
/* CFG.whole: the whole island opens at one moment (CFG.opens, or already open when that is empty) and stays open until CFG.closes if one is set.
   Without CFG.whole the old law holds: one island a night from December CFG.first, each for 24 hours. */
const nowMs=()=>window.CI_NOW||Date.now(),WH=!!CFG.whole,T0=WH&&CFG.opens?Date.parse(CFG.opens):0,T1=WH&&CFG.closes?Date.parse(CFG.closes):Infinity,
  dayOf=ms=>new Date(ms).toLocaleString('en-US',{timeZone:'America/New_York',month:'long',day:'numeric'}),
  opensAt=i=>WH?T0:Date.UTC(CFG.year,11,CFG.first+i,5,0,0),
  stateOf=i=>{const o=opensAt(i),t=nowMs();return t<o?'sealed':t<(WH?T1:o+864e5)?'open':'sailed'},
  whenOf=i=>{const s=stateOf(i);return WH?(s==='open'?'Open now · the whole island is ashore':s==='sailed'?'Sailed · open to visit':'Opens with the whole island · '+dayOf(T0)):s==='open'?'Open tonight · mint window is live':s==='sailed'?'Sailed · open to visit':'Opens December '+(CFG.first+i)+' · midnight ET'},
  fmt=ms=>{const s=Math.max(0,ms/1000|0),d=s/86400|0,p=n=>String(n).padStart(2,'0');return(d?d+'d ':'')+p(s%86400/3600|0)+':'+p(s%3600/60|0)+':'+p(s%60)};

/* ---------- what you keep ---------- */
const ST={get(){try{return JSON.parse(localStorage.getItem('ci_isles_v1')||'{}')||{}}catch(e){return{}}},put(i,o){try{const s=ST.get();s[i]=o;localStorage.setItem('ci_isles_v1',JSON.stringify(s))}catch(e){}}};
E.held=()=>Object.keys(ST.get()).map(Number).filter(i=>i>=0&&i<12);
function renderPiece(c,is,rec,t,meta){const w=720,h=960,ps=c.canvas.width/w,X=40,Y=40,PW=w-80,PH=772;c.save();c.setTransform(ps,0,0,ps,0,0);c.fillStyle='#060814';c.fillRect(0,0,w,h);
  /* the picture, in its own window: nothing is laid over it but the faintest falloff at the corners */
  c.save();c.beginPath();c.rect(X,Y,PW,PH);c.clip();
  try{is.piece(c,w,h,rec,t,meta)}catch(e){if(!renderPiece.err){renderPiece.err=1;console.error('piece',is.n,e)}}
  c.restore();c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const v=c.createRadialGradient(w/2,Y+PH*.48,w*.38,w/2,Y+PH*.5,w*.86);v.addColorStop(0,'rgba(4,5,14,0)');v.addColorStop(1,'rgba(4,5,14,.3)');c.fillStyle=v;c.fillRect(X,Y,PW,PH);
  /* the plate under it */
  const pg=c.createLinearGradient(0,Y+PH,0,h-28);pg.addColorStop(0,'#0b0f20');pg.addColorStop(1,'#05070f');c.fillStyle=pg;c.fillRect(28,Y+PH,w-56,h-28-Y-PH);
  const star=meta.rank==='Starlit',gilt=meta.rank==='Gilded'||star,fg=c.createLinearGradient(0,0,w,h);fg.addColorStop(0,gilt?'#6b5119':'#59606e');fg.addColorStop(.3,gilt?'#f3dc9a':meta.rank==='Silver'?'#e6ecf5':'#bfe6ff');fg.addColorStop(.5,'#fffaf0');fg.addColorStop(.7,gilt?'#d4af5a':meta.rank==='Silver'?'#aeb8c8':'#8fc6e8');fg.addColorStop(1,gilt?'#6b5119':'#59606e');
  c.strokeStyle=fg;c.lineWidth=10;c.strokeRect(17,17,w-34,h-34);if(star){c.save();const R=RNG((rec.seed||7)>>>0);for(let k=0;k<70;k++){const e=R()*4|0,u=R(),x=e<2?u*w:(e===2?17:w-17),y=e<2?(e?h-17:17):u*h,tw=.55+.45*Math.sin(t*2.2+k*1.7);c.globalAlpha=tw;c.fillStyle=k%5?'#fff6dc':'#bfe6ff';c.beginPath();c.arc(x+(R()-.5)*8,y+(R()-.5)*8,.8+R()*1.8,0,7);c.fill()}for(const[x,y]of[[17,17],[w-17,17],[17,h-17],[w-17,h-17]]){const a=.6+.4*Math.sin(t*1.6+x);c.globalAlpha=a;c.strokeStyle='#fffaf0';c.lineWidth=1.6;c.beginPath();c.moveTo(x-16,y);c.lineTo(x+16,y);c.moveTo(x,y-16);c.lineTo(x,y+16);c.stroke()}c.restore()}
  /* a bevelled window: dark on the lit side, a gold hairline, then light on the far side, the way a cut mount catches the room */
  c.lineWidth=1;c.strokeStyle='rgba(0,0,0,.7)';c.strokeRect(X-.5,Y-.5,PW+1,PH+1);c.strokeStyle=gilt?'rgba(243,220,154,.85)':'rgba(214,226,240,.7)';c.strokeRect(X-3.5,Y-3.5,PW+7,PH+7);
  c.textAlign='center';c.fillStyle='#fff3cc';c.font="italic 500 40px 'Cormorant Garamond',Georgia,serif";c.fillText(meta.name,w/2,Y+PH+52,w-110);
  c.fillStyle='rgba(243,220,154,.5)';c.fillRect(w/2-36,Y+PH+68,72,1);
  c.font='600 12.5px Cinzel,Georgia,serif';c.fillStyle='rgba(243,220,154,.92)';try{c.letterSpacing='3px'}catch(e){}
  c.fillText('CHRISTMAS ISLANDS  ·  '+ROM[is.i]+'  ·  '+is.n.toUpperCase(),w/2,Y+PH+90,w-100);c.fillStyle='rgba(239,230,207,.7)';
  c.fillText(meta.no+'  ·  '+meta.rank.toUpperCase()+'  ·  SEED '+((rec.seed||0)>>>0).toString(16).toUpperCase().padStart(8,'0'),w/2,Y+PH+111,w-100);try{c.letterSpacing='0px'}catch(e){}c.restore()}

/* ---------- the chart ---------- */
function buildChart(){const gr=$('#grid'),held=ST.get();gr.innerHTML='';
  ISLES.forEach((is,i)=>{const b=document.createElement('button');b.className='isl';b.style.setProperty('--c',is.c);b.style.setProperty('--i',i);const k=held[i];
    b.innerHTML='<canvas width="384" height="512"></canvas><span class="tx"><span class="no">'+ROM[i]+'</span><h3></h3><span class="verb"></span>'+(k?'<span class="kept">Piece kept</span>':'')+'<span class="when"></span></span>';
    b.querySelector('h3').textContent=is.n;b.querySelector('.verb').textContent=is.verb+'. '+is.keep;b.querySelector('.when').textContent=whenOf(i);b.setAttribute('aria-label','Island '+ROM[i]+', '+is.n);
    b.onclick=()=>{A.init();arrive(i)};gr.appendChild(b);
    const x=b.querySelector('canvas').getContext('2d');x.setTransform(384/720,0,0,512/960,0,0);const rec=k?k.rec:is.demo(RNG(i*7919+13)),meta=k?k.meta:{name:is.n,rank:'Frost',no:'UNPLAYED'};renderPiece(x,is,rec,2.5,meta);
    /* an island you have not played shows the art behind it: its heirloom */
    if(!k){const im=new Image();im.onload=()=>{if(!b.isConnected)return;x.setTransform(1,0,0,1,0,0);x.drawImage(im,0,0,384,512)};im.src=ART_SRC+'heirloom-'+(i+1)+'.jpg'}});
  $('#st-kept').textContent=Object.keys(held).length+' / 12';$('#st-score').textContent=Object.values(held).reduce((a,k)=>a+((k.meta&&k.meta.score)||0),0).toLocaleString('en-US');chartClock();
  $('#ch-foot').textContent=WH?(stateOf(0)==='sealed'?'The whole island opens at once: all twelve, '+dayOf(T0)+', midnight ET. Until then every island plays in preview: every act is open and the piece is yours to look at, but it cannot be minted. 111 pieces per island, one per Robin Rabbit.':'The whole island is open: all twelve, in any order, as often as you like. Play an island through and the piece you make is yours to keep. 111 pieces per island, one per Robin Rabbit.'):'Islands open one per night at midnight ET, December '+CFG.first+' to '+(CFG.first+11)+', each for 24 hours. Before its night, an island plays in preview: every act is open and the piece is yours to look at, but it cannot be minted. 111 pieces per island, one per Robin Rabbit.'}
function chartClock(){if(WH){const s=stateOf(0);$('#st-night').previousElementSibling.textContent='The island';$('#st-next').previousElementSibling.textContent=s==='sealed'?'The whole island opens in':s==='open'&&T1<Infinity?'Open for':'Mint window';$('#st-night').textContent=s==='sealed'?'Harbor Day':s==='open'?'All twelve open':'All twelve have sailed';$('#st-next').textContent=s==='sealed'?fmt(T0-nowMs()):s==='open'&&T1<Infinity?fmt(T1-nowMs()):'Open now';return}let nx=-1,to='Harbor Day';for(let i=0;i<12;i++){const s=stateOf(i);if(s==='open')to=ROM[i]+' · '+ISLES[i].n;if(s==='sealed'&&nx<0)nx=i}$('#st-night').textContent=to;$('#st-next').textContent=nx<0?'All twelve have sailed':fmt(opensAt(nx)-nowMs())}
setInterval(()=>{if(E.mode==='chart')chartClock()},1000);

/* ---------- island flow ---------- */
function reset(){E.run++;TM.length=0;PT.length=0;POP.length=0;E.rv=null;E.ending=false;show('#banner',false)}
function arrive(i){HEIR.stop();$('#pc').classList.remove('heir');$('#piece').style.visibility='';reset();const is=E.isle=ISLES[i];E.mode='intro';E.seed=(Math.random()*2147483647)|0;E.rnd=RNG(E.seed);back=null;E.preview=stateOf(i)!=='open';document.documentElement.style.setProperty('--c',is.c);
  E.act=0;E.prog=0;E.actT=0;E.G=is.make(E);E.G.act(0);const held=ST.get()[i];
  $('#cd-no').textContent=WH?'Island '+ROM[i]+' of XII':'Island '+ROM[i]+' · December '+(CFG.first+i);$('#cd-name').textContent=is.n;$('#cd-lede').textContent=is.lede;$('#cd-verb').textContent='You will '+is.verb.toLowerCase();
  $('#cd-acts').innerHTML=is.acts.map((a,n)=>'<li><b>'+ROM[n]+'</b><span><em></em> · <i></i></span></li>').join('');document.querySelectorAll('#cd-acts li').forEach((li,n)=>{li.querySelector('em').textContent=is.acts[n].t;li.querySelector('i').textContent=is.acts[n].h});
  $('#cd-keep').innerHTML='<b>What you keep:</b> ';$('#cd-keep').append(is.keep);$('#cd-go').textContent=E.preview?'Preview the island':'Go ashore';$('#cd-when').textContent=whenOf(i)+' · about four minutes · 111 pieces';$('#cd-piece').hidden=!held;
  show('#chart',false);show('#rev',false);show('#hud',false);show('#card');try{if(!CFG.island)location.hash='isle-'+(i+1)}catch(e){}}
function begin(){HEIR.stop();$('#pc').classList.remove('heir');$('#piece').style.visibility='';reset();const is=E.isle;E.seed=(Math.random()*2147483647)|0;E.rnd=RNG(E.seed);E.G=is.make(E);E.mode='play';E.score=E.combo=E.maxCombo=E.hits=E.misses=0;E.skipped=false;
  $('#h-isle').textContent='Island '+ROM[is.i]+' · '+is.n;$('#h-skip').hidden=false;show('#card',false);show('#rev',false);A.init();A.play({root:is.mu.root,dia:is.mu.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],pen:is.mu.minor?[0,3,5,7,10]:[0,2,4,7,9],bpm:is.mu.bpm});A.layers(1);A.amb(AMB[is.i]);
  shown=0;$('#h-score').textContent='0';E.mode='intro';E.G.act(0);E.zoom=1.16;document.body.classList.add('cine');banner('Island '+ROM[is.i],is.n,2.5);A.bell(is.mu.root,.8);A.bell(is.mu.root+7,.5,.15);A.bell(is.mu.root+12,.4,.3);
  const run=E.run;E.after(2.6,()=>{if(run!==E.run)return;document.body.classList.remove('cine');E.mode='play';show('#hud');startAct(0)})}
const AMB=['wind','sea','wind','sea','fire','wind','fire','wind','wind','fire','wind','sea'];
function startAct(n){E.act=n;E.actT=0;E.prog=0;E.ending=false;const a=E.isle.acts[n];$('#h-act').textContent='Act '+ROM[n]+' · '+a.t;E.hint(a.h);banner('Act '+ROM[n],a.t);A.layers(n+1);E.G.act(n);hud()}
function endAct(){E.ending=true;E.score+=500;hud();A.fanfare(E.act);A.bell(A.root-12,.7);E.puff(0,-80,60,E.isle.c,{sp:560,life:1.6,sz:13});E.puff(0,-80,30,'#fff3c8',{sp:300,life:1.2,sz:8});E.flash=.8;E.zoom=1.035;E.ring(0,-40,E.isle.c,2.4);E.ring(0,-40,'#fff3c8',1.6);E.pop(E.act<3?'Act '+ROM[E.act]+' complete':'The island is yours',0,-150,'#fff3c8',true);vib(40);const run=E.run;E.after(1.7,()=>{if(run!==E.run||E.mode!=='play')return;E.act<3?startAct(E.act+1):finale()})}
/* ---------- lore: every piece rolls its traits from how it was played (schema: lore/traits.json, CI_LORE) ---------- */
const LORE_ADAPT=[
  r=>{const h=r.h||[],lit=h.filter(Boolean).length,d=r.d||[],cov=d.length?(d.reduce((a,b)=>a+b,0)/d.length-10)/50:0;return[[0,5,9,12][lv(lit/Math.max(1,h.length))],null,cov]},
  r=>{const s=r.s||{},q=r.q||'',a=[0,0,0,0],n=[0,0,0,0];for(const ch of q){const v=ch.charCodeAt(0)-256,k=(v>>5)&3;n[k]++;if(((v>>1)&3)<3)a[k]++}let b=0,bv=-1;for(let k=0;k<4;k++){const f=n[k]?a[k]/n[k]:-1;if(f>bv){bv=f;b=k}}return[s.streak||0,b]},
  r=>{const b=(r.b||[]).filter(Boolean).length;return[b,null,(r.top||0)/46]},
  r=>{const f=((r.r||0)/17+(r.k||0)/8)/2;return[[0,30,55,85][lv(f)],[0,3,2,1][r.tone|0]]},
  r=>[(r.m||0)/100,[3,1,0,2][r.kind|0]],
  r=>{const b=r.b||[],lit=b.filter(x=>x[3]).length,f=b.length?lit/b.length*.8+(r.star?.2:0):0;return[[0,30,60,90][lv(f)],r.star?2:r.lost?0:1]},
  r=>{const n=[0,0,0];(r.d||[]).forEach(x=>n[x[0]|0]=(n[x[0]|0]||0)+1);const top=n.indexOf(Math.max.apply(0,n)),f=Math.min(1,(r.f||0)/12)*.7+Math.min(1,(r.c||0)/12)*.3;return[[0,14,20,24][lv(f)],[1,0,3][top]||0]},
  r=>{const sm=a=>(a||[]).reduce((x,y)=>x+y,0),g=sm(r.g),v=sm(r.vi),f=Math.min(1,(r.bh||0)/30)*.6+Math.min(1,(r.sw||0)/12)*.4;return[[0,30,50,66][lv(f)],Math.abs(g-v)<.18*Math.max(g,v,1)?2:g>v?0:1]},
  r=>{const sc=[(r.ln||0)/12,(r.fg||0)/14,(r.lp||0)/4,(r.fr||0)/24,(r.sp||0)/4],f=Math.min(1,sc[0])*.3+Math.min(1,sc[1])*.3+Math.min(1,(r.tk||0)/8)*.2+Math.min(1,sc[3])*.2;return[[0,40,70,100][lv(f)],sc.indexOf(Math.max.apply(0,sc))]},
  r=>{const g=(r.bl||0)/Math.max(1,(r.bl||0)+(r.gm||0)),f=Math.min(1,(r.st||0)/8)*.3+g*.3+Math.min(1,(r.co||0)/18)*.25+Math.min(1,(r.fd||0)/6)*.15;return[[0,.4,.62,.8][lv(f)],[1,3,2,0][r.tone|0]]},
  r=>{const d=r.d||0,m=r.m||0;return[d/Math.max(44,d+m),d>=44&&!m?4:(r.g||0)>=8?2:!m?1:(r.pf||0)>=4?3:0]},
  r=>{const l=r.l||[],deg={};l.forEach(e=>{deg[e[0]]=(deg[e[0]]||0)+1;deg[e[1]]=(deg[e[1]]||0)+1});const md=Math.max(0,...Object.values(deg));return[l.length+(r.k||0)*2,md>=4?0:md<=2?1:2]}];
function lv(f){return f>=.97?3:f>=.8?2:f>=.5?1:0}
function loreRoll(i,rec,acc){const L=window.CI_LORE;if(!L||!LORE_ADAPT[i])return null;const[ev,si,sv]=LORE_ADAPT[i](rec||{});return L.roll(i,{acc,skipped:!!E.skipped,earnedValue:ev,styleIndex:si,styleValue:sv})}
function lorePaint(meta){let el=$('#rv-traits');if(!el){const at=$('#rv-rank');const st=at&&at.closest('.stat');if(!st)return;el=document.createElement('div');el.id='rv-traits';st.after(el)}
  const T=(meta.traits||[]).filter(t=>t.trait_type!=='Finish'),TC=['rgba(239,230,207,.75)','#bfe6ff','#f3dc9a','#ffd27a','#fffaf0'];el.innerHTML='';el.hidden=!T.length;
  T.forEach(t=>{const d=document.createElement('span');d.className='tr t'+(t.tier|0);d.innerHTML='<small></small><b></b>';d.firstChild.textContent=t.trait_type;d.lastChild.textContent=t.value;d.style.setProperty('--tc',TC[t.tier|0]);el.appendChild(d)})}
function finale(){const is=E.isle,rec=E.G.rec();rec.seed=E.seed;const acc=E.hits/Math.max(1,E.hits+E.misses),rank=E.skipped?'Frost':acc>=.97?'Starlit':acc>=.9?'Gilded':acc>=.72?'Silver':'Frost';
  const meta={name:is.title(rec,RNG(E.seed)),rank,score:E.score,combo:E.maxCombo,no:E.preview?'PREVIEW':'№ — OF '+CFG.supply,at:Date.now()};try{const L=loreRoll(is.i,rec,acc);if(L){meta.traits=L.traits;meta.tier=L.tierName;meta.genes=L.genes}}catch(e){console.error('lore',e)}ST.put(is.i,{rec,meta});try{const L=JSON.parse(localStorage.getItem('ci-log')||'{}');L.isl=L.isl||{};L.isl[is.i+1]=true;localStorage.setItem('ci-log',JSON.stringify(L))}catch(e){}A.layers(4);A.fanfare(3);A.bell(A.root-12,.9,.2);A.bell(A.root,.7,.5);A.bell(A.root+16,.5,.8);E.flash=1;reveal(is,rec,meta,true)}
function reveal(is,rec,meta,fresh){E.mode='reveal';E.rv={is,rec,meta,t0:E.t,fresh};heirSide(false);{const hb=$('#rv-heir');if(hb){hb.hidden=!HEIR.can();hb.disabled=false}}if(HEIR.can())HEIR.load();document.body.classList.remove('cine');$('#pc').classList.remove('live');const i=is.i,st=stateOf(i);show('#hud',false);show('#card',false);
  $('#rv-k').textContent='Island '+ROM[i]+' · '+is.n+(fresh?' · complete':' · your piece');$('#rv-name').textContent=meta.name;$('#rv-score').textContent=(meta.score||0).toLocaleString('en-US');$('#rv-rank').textContent=meta.rank;$('#rv-combo').textContent='× '+(meta.combo||0);
  lorePaint(meta);$('#rv-text').textContent=is.keep+' It is drawn from what you did here, so no two are alike, and it keeps moving after the reveal.';
  const m=$('#rv-mint'),can=st==='open'&&!E.skipped&&meta.no!=='PREVIEW';m.disabled=!can;m.textContent=st==='sealed'?(WH?'Mint opens with the whole island · '+dayOf(T0):'Mint opens Dec '+(CFG.first+i)+' · midnight ET'):st==='sailed'?'Mint window has closed':can?'Mint with your Robin Rabbit':'Play it through to mint';
  $('#rv-note').textContent=st==='sealed'?(WH?'This is a preview piece. When the whole island opens, the same island mints what you play, one per Robin Rabbit, 111 in all.':'This is a preview piece. On its night the same island mints what you play, one per Robin Rabbit, 111 in all.'):'Finish: Frost, Silver, Gilded or Starlit, set by how cleanly you played. Gilded pieces carry gold leaf; Starlit, the rarest, is lit by the stars themselves.';
  $('#rv-next').hidden=i>=11||!!CFG.island;show('#rev')}
function leave(){HEIR.stop();$('#pc').classList.remove('heir');$('#piece').style.visibility='';reset();A.stop();A.ambOff();document.body.classList.remove('cine');E.zoom=1;E.G=null;E.isle=null;E.mode='chart';back=null;document.documentElement.style.setProperty('--c','#f3dc9a');show('#hud',false);show('#card',false);show('#rev',false);
  if(CFG.embed){try{parent.postMessage('ci-close','*')}catch(e){}buildChart();show('#chart');return}
  if(CFG.island&&CFG.chartHref){location.href=CFG.chartHref;return}buildChart();show('#chart');try{location.hash='chart'}catch(e){}}


/* ---------- heirlooms: the art behind each island. One playable jeweller's object per island, in the finish you earned.
   One viewer and one canvas, moved to wherever it is shown (the reveal, the collection). Its bundle is fetched only when first needed. ---------- */
const ART_SRC=(/\/islands\/\d+(\/|\/index\.html)?$/.test(location.pathname)?'../':/\/islands\//.test(location.pathname)?'':'islands/')+'art/';
const HEIR_SRC=(/\/islands\/\d+(\/|\/index\.html)?$/.test(location.pathname)?'../':/\/islands\//.test(location.pathname)?'':'islands/')+'heirlooms.js?v=@@HEIRV@@';
const HEIR={v:null,cv:null,p:null,gl:null,
  can(){if(HEIR.gl==null){try{const c=document.createElement('canvas');HEIR.gl=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){HEIR.gl=false}}return HEIR.gl},
  load(){if(HEIR.p)return HEIR.p;return HEIR.p=new Promise(res=>{if(window.Heirlooms)return res(true);const s=document.createElement('script');s.src=HEIR_SRC;s.async=true;s.onload=()=>res(!!window.Heirlooms);s.onerror=()=>{HEIR.p=null;res(false)};document.head.appendChild(s)})},
  on:()=>!!(HEIR.cv&&HEIR.cv.isConnected&&HEIR.v),
  fin:r=>{r=String(r||'frost').toLowerCase();return r==='starlit'||r==='gilded'||r==='silver'?r:'frost'},
  show(host,i,finish,seed){if(!window.Heirlooms)return null;if(!HEIR.cv){HEIR.cv=document.createElement('canvas');HEIR.cv.id='heir';HEIR.cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:6px;touch-action:none;z-index:3'}host.appendChild(HEIR.cv);
    try{if(!HEIR.v)HEIR.v=Heirlooms.create(HEIR.cv,{n:i,finish,seed});else{HEIR.v.pause(false);HEIR.v.resize();HEIR.v.show(i,finish,seed)}HEIR.v.mute(!A.on)}catch(e){console.error('heirloom',e);HEIR.cv.remove();return null}return HEIR.v},
  wind(){if(!HEIR.v)return;HEIR.v.mute(!A.on);try{if(A.m&&A.ac&&A.on){const t=A.ac.currentTime,gn=A.m.gain;gn.cancelScheduledValues(t);gn.setTargetAtTime(.1,t,.12);gn.setTargetAtTime(.85,t+4.5,.5)}}catch(e){}HEIR.v.wind()},
  stop(){if(HEIR.v)HEIR.v.pause(true);if(HEIR.cv)HEIR.cv.remove()}};
/* at the reveal: the card is the piece you made; the heirloom is what the island gives you for it. One button turns the card over. */
function heirSide(on){const rv=E.rv,b=$('#rv-heir'),pc=$('#pc');if(!rv||!b)return;
  if(!on){HEIR.stop();pc.classList.remove('heir');$('#piece').style.visibility='';$('#rv-wind').hidden=true;b.textContent='See its heirloom ›';return}
  b.textContent='The heirloom is being brought up…';b.disabled=true;const run=E.run,is=rv.is;
  HEIR.load().then(ok=>{b.disabled=false;if(run!==E.run||E.rv!==rv)return;const v=ok&&HEIR.show(pc,is.i,HEIR.fin(rv.meta.rank),(rv.rec&&rv.rec.seed)||E.seed||7);
    if(!v){b.textContent='See its heirloom ›';toast('This device could not show the heirloom in 3D.');return}
    pc.classList.add('heir');pc.style.setProperty('--rx','0deg');pc.style.setProperty('--ry','0deg');$('#piece').style.visibility='hidden';$('#rv-wind').hidden=false;b.textContent='‹ Back to your piece';
    $('#rv-text').textContent=window.Heirlooms.LIST[is.i][0]+', the heirloom of '+is.n+', in the '+rv.meta.rank+' finish you earned. Drag to turn it, tap it to play it, and wind the key to hear its song.'})}
/* the collection: all twelve heirlooms in one room; the ones you hold wear the finish you earned */
const COLL={i:0,fin:'gilded',open(i){COLL.i=i==null?COLL.i:i;if(!HEIR.can()){toast('This device cannot show the heirlooms in 3D.');return}show('#chart',false);show('#coll');E.mode='coll';$('#co-nm').textContent='The heirlooms are being brought up…';$('#co-ln').textContent='';
    HEIR.load().then(ok=>{if(E.mode!=='coll')return;if(!ok){toast('The heirlooms could not be loaded. Check the connection and try again.');COLL.close();return}COLL.sel(COLL.i)})},
  close(){HEIR.stop();show('#coll',false);E.mode='chart';buildChart();show('#chart')},
  sel(i){COLL.i=i;const held=ST.get()[i],fin=held&&held.meta&&held.meta.rank?HEIR.fin(held.meta.rank):COLL.fin,L=Heirlooms.LIST[i];HEIR.show($('#co-mat'),i,fin,(held&&held.rec&&held.rec.seed)||7+i*13);
    $('#co-nm').textContent=L[0];$('#co-ln').textContent='Heirloom '+ROM[i]+' · '+ISLES[i].n+' · '+(held?held.meta.rank+' · yours':'not yet earned · sample');$('#co-fin').hidden=!!held;
    [].forEach.call($('#co-isl').children,(b,k)=>{b.className='chip'+(k===i?' on':'')+(ST.get()[k]?' held':'')});[].forEach.call($('#co-fin').children,b=>{b.className='chip'+(b.dataset.f===COLL.fin?' on':'')})}};

/* ---------- frame ---------- */
let last=0,tiltT=-9;{const pv=$('#piece'),ps=Math.min(2,Math.max(1,Math.round((devicePixelRatio||1)*.75*4)/4));pv.width=720*ps;pv.height=960*ps}const pcx=$('#piece').getContext('2d');
$('#rev').addEventListener('pointermove',e=>{if(HEIR.on())return;const pc=$('#pc'),r=pc.getBoundingClientRect(),x=cl((e.clientX-r.left)/r.width,-.6,1.6),y=cl((e.clientY-r.top)/r.height,-.4,1.4);tiltT=E.t;pc.style.setProperty('--ry',((x-.5)*22).toFixed(2)+'deg');pc.style.setProperty('--rx',((.5-y)*16).toFixed(2)+'deg');pc.style.setProperty('--hx',(x*100).toFixed(1)+'%');pc.style.setProperty('--hy',(y*100).toFixed(1)+'%');pc.style.setProperty('--gx',(x*100).toFixed(1)+'%');pc.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
function loop(ts){requestAnimationFrame(loop);const now=ts/1000;E.dt=cl(now-last,.001,.05);last=now;E.t+=E.dt;const dt=E.dt;
  P.vx=P.mx/dt;P.vy=P.my/dt;P.mx=P.my=0;P.sp=Math.hypot(P.vx,P.vy);
  for(let i=TM.length-1;i>=0;i--){const m=TM[i];m.t-=dt;if(m.t<=0){TM.splice(i,1);if(m.run===E.run)m.f()}}
  E.zoom=lerp(E.zoom,1,dt*1.5);E.shk*=Math.pow(.015,dt);E.ox=(Math.random()-.5)*E.shk*DPR*2;E.oy=(Math.random()-.5)*E.shk*DPR*2;
  const GL=E.isle&&E.isle.gl&&E.isle.gl();if(GL){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);world()}else{drawBack();skyLife(dt);if(E.isle&&E.mode==='play')glow(g,0,-E.hh*.25,E.hh*1.7,E.isle.c,.03+.03*E.act)}
  if(E.G&&E.mode!=='reveal'){if(E.mode==='play'){E.actT+=dt;try{E.G.update(dt)}catch(e){if(!loop.err){loop.err=1;console.error('update',E.isle.n,'act',E.act,e)}}
      if(!E.ending){if(E.actT>80)E.gain(dt*.05);if(E.prog>=1)endAct()}}
    g.save();try{E.G.draw(g)}catch(e){if(!loop.err2){loop.err2=1;console.error('draw',E.isle.n,'act',E.act,e)}}g.restore();world();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  else{E.snow(70,.4,.5);if(E.rv){const c0=E.rv.is.c,u=E.t-E.rv.t0;g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){g.save();g.rotate(i/12*TAU+E.t*.1);g.globalAlpha=.07+.03*Math.sin(E.t+i);g.drawImage(spr(i%2?c0:'#fff3c8'),0,-70,E.hh*2,140);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over';if(E.rv.fresh&&u<4&&Math.random()<.6)E.puff((Math.random()*2-1)*E.hw,-E.hh-10,1,Math.random()<.5?'#f3dc9a':c0,{sp:60,life:3,sz:7,grav:160,dir:Math.PI/2,spread:.6})}}
  tutor();juice(dt);fx(dt);bloom();
  if(shown!==E.score){shown+=Math.ceil((E.score-shown)*.2);$('#h-score').textContent=shown.toLocaleString('en-US')}
  if(E.mode==='play')$('#h-bar').style.width=(E.prog*100).toFixed(1)+'%';
  if(E.rv){const hv=HEIR.on();if(!hv)renderPiece(pcx,E.rv.is,E.rv.rec,E.t-E.rv.t0+2.5,E.rv.meta);const u=E.t-E.rv.t0,pc=$('#pc');if(u<1.7){const v=sm(0,1.5,u);$('#rv-score').textContent=Math.round((E.rv.meta.score||0)*v).toLocaleString('en-US')}else if(!pc.classList.contains('live'))pc.classList.add('live');if(!hv&&E.t-tiltT>2.5){pc.style.setProperty('--ry',(Math.sin(E.t*.6)*7).toFixed(2)+'deg');pc.style.setProperty('--rx',(Math.cos(E.t*.45)*3).toFixed(2)+'deg');pc.style.setProperty('--hx',(50+Math.sin(E.t*.6)*40).toFixed(1)+'%');pc.style.setProperty('--gx',(40+Math.sin(E.t*.6)*30).toFixed(1)+'%')}}
  P.hit=P.up=false}

/* ---------- 3D islands: each ships its own bundle next to the pages, fetched only on that island ---------- */
const I3DV=/*@@I3DV@@*/{};
function i3dSrc(n){const f='i3d-'+String(n).padStart(2,'0')+'.js?v='+(I3DV[n]||0);return /\/islands\/\d+(\/|\/index\.html)?$/.test(location.pathname)?'../'+f:/\/islands\//.test(location.pathname)?f:'islands/'+f}
const i3dP={};function i3dLoad(n){if(i3dP[n])return i3dP[n];return i3dP[n]=new Promise(res=>{if(window.I3D&&window.I3D[n])return res();const s=document.createElement('script');s.src=i3dSrc(n);s.async=true;s.onload=()=>res();s.onerror=()=>res();document.head.appendChild(s)})}
/* wraps an island so it plays in 3D when it can and falls back to its 2D game when it cannot */
function gl3d(is,n){const make2d=is.make.bind(is),piece2d=is.piece.bind(is),title2d=is.title.bind(is);
  if(+window.CI_ISLAND===n||location.hash==='#isle-'+n)i3dLoad(n);
  is.mu.own=1;is.gl=()=>!!(E.G&&E.G.is3d&&E.G.inner&&(!E.G.inner.gl||E.G.inner.gl()));
  is.make=function(E){const P={is3d:false,inner:null,pend:null};
    const use=()=>{if(P.inner)return;const M=window.I3D&&window.I3D[n];if(M&&M.ok){try{P.inner=M.make(E,{A,cv,hud,glow:E.glow});P.inner.proxy=P;P.is3d=true}catch(e){console.error('i3d',n,e);P.inner=null}}
      if(!P.inner){P.inner=make2d(E);P.is3d=false}if(P.pend!=null)P.inner.act(P.pend)};
    if(window.I3D&&window.I3D[n])use();else{i3dLoad(n).then(()=>{if(E.G===P)use()});setTimeout(()=>{if(!P.inner&&E.G===P)use()},9000)}
    P.act=k=>{if(P.inner)P.inner.act(k);else P.pend=k};P.update=dt=>{if(P.inner)P.inner.update(dt)};
    P.draw=g=>{if(P.inner)return P.inner.draw(g);g.font="italic 500 34px 'Cormorant Garamond',Georgia,serif";g.textAlign='center';g.fillStyle='rgba(255,243,200,'+(.5+.4*Math.sin(E.t*3))+')';g.fillText('The island is rising out of the sea…',0,0)};
    P.rec=()=>P.inner?P.inner.rec():is.demo(RNG(E.seed));P.music=(k,dt,spb)=>{if(P.inner&&P.inner.music)P.inner.music(k,dt,spb)};return P};
  const TK='ci_thumb_'+n,thumb={img:null,src:null};
  is.piece=function(c,w,h,rec,t,meta){const G=E.G&&E.G.inner;if(G&&G.card&&E.isle===is&&G.card(c,w,h,rec,t,meta)){if(t>2&&!thumb.saved){thumb.saved=1;try{const k=document.createElement('canvas'),ps=c.canvas.width/720;k.width=320;k.height=386;k.getContext('2d').drawImage(c.canvas,40*ps,40*ps,640*ps,772*ps,0,0,320,386);localStorage.setItem(TK,k.toDataURL('image/jpeg',.8));thumb.src=null}catch(e){}}return}
    if(rec&&rec.v===3){let u=null;try{u=localStorage.getItem(TK)}catch(e){}if(u){if(thumb.src!==u){thumb.src=u;thumb.img=new Image();thumb.img.src=u}if(thumb.img.complete&&thumb.img.naturalWidth){c.drawImage(thumb.img,40,40,640,772);return}}try{return piece2d(c,w,h,is.demo(RNG((rec.seed||7)>>>0)),t,meta)}catch(e){return}}
    piece2d(c,w,h,rec,t,meta)};
  is.title=(rec,r)=>rec&&rec.v===3&&window.I3D&&window.I3D[n]&&window.I3D[n].nameOf?window.I3D[n].nameOf(rec,rec.seed):title2d(rec,r);
  return is}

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

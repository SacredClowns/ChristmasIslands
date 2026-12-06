/* ================= VI · THE EVERGREEN · grow ================= */
(()=>{
const BASE=335,FULL=520,LCOL=['#ff4a5a','#ffd27a','#5ab0ff','#7dff9a','#fff6e0'];
/* T = {ht, lean, br:[{s,h,len,load,L:[c,c,c]}], star} */
const trunkAt=(T,h)=>[T.lean*h*h*90,BASE-T.ht*h];
function tipOf(T,b,f=1){const[tx,ty]=trunkAt(T,b.h),an=.3+b.load*.1+(1-b.h)*.12;return[tx+b.s*Math.cos(an)*b.len*f,ty+Math.sin(an)*b.len*f+8*f]}
function tree(c,T,t,sway=0){const[topx,topy]=trunkAt(T,1);c.fillStyle='#1a1108';c.beginPath();c.moveTo(-12,BASE);for(let i=0;i<=10;i++){const[x,y]=trunkAt(T,i/10);c.lineTo(x-12*(1-i/10)-2,y)}for(let i=10;i>=0;i--){const[x,y]=trunkAt(T,i/10);c.lineTo(x+12*(1-i/10)+2,y)}c.lineTo(12,BASE);c.fill();
  const br=T.br.slice().sort((a,b)=>a.h-b.h);for(const b of br){if(b.len<4)continue;const[tx,ty]=trunkAt(T,b.h),sw=Math.sin(t*1.3+b.h*5)*sway*b.len*.06,[ex0,ey]=tipOf(T,b),ex=ex0+sw,th=14+b.len*.16;
    let gr=c.createLinearGradient(tx,ty,ex,ey);gr.addColorStop(0,'#0b3024');gr.addColorStop(1,'#145238');c.fillStyle=gr;c.beginPath();c.moveTo(tx,ty-th*.5);c.quadraticCurveTo((tx+ex)/2,(ty+ey)/2-th*.9,ex,ey);c.quadraticCurveTo((tx+ex)/2,(ty+ey)/2+th*1.5,tx,ty+th);c.closePath();c.fill();
    c.strokeStyle='rgba(60,170,110,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(tx,ty-th*.5);c.quadraticCurveTo((tx+ex)/2,(ty+ey)/2-th*.9,ex,ey);c.stroke();
    c.strokeStyle='#0b3024';c.lineWidth=2;for(let i=1;i<=6;i++){const f=i/7,x=lerp(tx,ex,f),y=lerp(ty,ey,f)+th*(.9-f*.5);c.beginPath();c.moveTo(x,y-6);c.lineTo(x+b.s*5,y+9);c.stroke()}
    if(b.load>0){c.fillStyle='rgba(240,247,255,.95)';for(let i=0;i<b.load;i++){c.beginPath();c.arc(ex-b.s*i*13,ey-5-i*2,10+b.load*2,0,TAU);c.fill()}}
    if(T.snow){c.strokeStyle='rgba(240,247,255,'+T.snow+')';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(lerp(tx,ex,.25),lerp(ty,ey,.25)-th*.55);c.quadraticCurveTo((tx+ex)/2,(ty+ey)/2-th*.85,lerp(tx,ex,.92),lerp(ty,ey,.92)-2);c.stroke()}
    if(b.L)b.L.forEach((ci,j)=>{if(ci<0)return;const[lx,ly]=tipOf(T,b,[.42,.72,1][j]),tw=.6+.4*Math.sin(t*(2+hsh(j+b.h*31)*3)+b.h*40+j*2);glow(c,lx+sw*[.42,.72,1][j],ly+6,26*tw+8,LCOL[ci],.9);c.fillStyle='#fff';c.beginPath();c.arc(lx+sw*[.42,.72,1][j],ly+6,2.6,0,TAU);c.fill()})}
  if(T.ht>40){c.fillStyle='#145238';c.beginPath();c.moveTo(topx-16,topy+34);c.lineTo(topx,topy-22);c.lineTo(topx+16,topy+34);c.fill()}
  if(T.star){glow(c,topx,topy-30,90+10*Math.sin(t*3),'#fff0b0',.9);c.fillStyle='#fff6d0';star5(c,topx,topy-30,24*T.star,Math.sin(t)*.1);c.fill()}}
function ground(c,hw){let gr=c.createLinearGradient(0,BASE-20,0,BASE+200);gr.addColorStop(0,'#e8f1ff');gr.addColorStop(.3,'#9fb4dc');gr.addColorStop(1,'#1a2444');c.fillStyle=gr;c.beginPath();c.moveTo(-hw,BASE+40);for(let x=-hw;x<=hw+30;x+=30)c.lineTo(x,BASE+8-26*Math.exp(-x*x/90000)+6*Math.sin(x/70));c.lineTo(hw,BASE+700);c.lineTo(-hw,BASE+700);c.fill()}
const demoT=r=>{const br=[];for(let i=0;i<10;i++)for(const s of[-1,1]){if(r()<.12)continue;const h=.14+i*.082+(s>0?.03:0);br.push({s,h:Math.round(h*100)/100,len:Math.round((60+(1-h)*215)*(.8+r()*.3)),load:0,L:[0,1,2].map(()=>r()<.85?Math.floor(r()*5):-1)})}return{ht:FULL,lean:Math.round((r()-.5)*20)/100,br,star:1,snow:.7}};

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[-.45,.2,-.85],bloom:.85,hemiI:3.1}),T=S.T,sc=S.scene,r=RNG(E.seed),sd=E.seed%389,TH=46,LS=.062,V=new T.Vector3();
  const H=(x,z)=>{const q=Math.hypot(x,z);return 6*Math.exp(-Math.pow(q/48,2))+3*(nz2(x*.07+sd,z*.07)-.5)*Math.exp(-Math.pow(q/60,2))-1.4};
  S.land(H,{rock:'#1c4a52',shore:'#0a2630',line:2.2});S.forest(H,50,r,{r0:27,r1:54,min:1.2,h:3,dh:3.5});
  for(let k=0;k<3;k++){const a=2.2+k*.9,x=Math.cos(a)*33,z=Math.sin(a)*33;S.cot(x,H(x,z),z,r()*6,.85).set(1)}
  const y0=H(0,0)-.3,TR={ht:34,star:0,br:[]},bark=S.mat('#2a1c22'),leaf=S.mat('#12563e','#12563e',.4),leaf2=S.mat('#187048','#187048',.4),white=S.mat('#eef5ff');
  const tg=new T.CylinderGeometry(.3,1.9,1,8);tg.translate(0,.5,0);const trunk=S.add(tg,bark,0,y0,0),core=[];for(let k=0;k<5;k++){const g2=new T.ConeGeometry(1,1,7);g2.translate(0,.5,0);core.push(S.add(g2,k%2?leaf2:leaf,0,y0,0))}
  const bg=new T.ConeGeometry(1,1,5);bg.rotateZ(-Math.PI/2);bg.translate(.5,0,0);
  const star=new T.Group();star.visible=false;sc.add(star);S.add(new T.OctahedronGeometry(1.6,0),S.lit(new T.Color(3.4,2.8,1.2)),0,0,0,star).scale.set(1,1.5,.5);const sh=S.halo('#fff0b0',44,.9);star.add(sh);const sl=new T.PointLight('#ffe9a0',0,120,1.5);star.add(sl);
  const hw=()=>TR.ht/FULL*TH,buds=[];let an=0,wind=0,budT=.5,loadT=1,cyc=0,lit=0,grown=0,land=null,ca=E.seed%5,wet=0;
  const addB=(s,h,len,az,cur)=>{const g=new T.Group(),b={s,h,len,cur:cur==null?0:cur,az,load:0,heavy:0,L:[-1,-1,-1],g,orbs:[null,null,null]};for(const o of[[0,1],[.5,.72],[-.5,.72]]){const m=new T.Mesh(bg,o[0]?leaf:leaf2);m.rotation.y=o[0];m.userData.k=o[1];g.add(m)}
      b.sn=new T.Mesh(bg,white);b.sn.position.y=.25;g.add(b.sn);b.blob=S.add(new T.SphereGeometry(1,8,6),white,0,0,0);b.blob.visible=false;sc.add(g);TR.br.push(b);return b},
    tip=(b,f)=>{const L=b.cur*LS*f;return new T.Vector3(Math.cos(b.az)*L*.97,y0+b.h*hw()-L*.22,Math.sin(b.az)*L*.97)},camAz=()=>Math.PI/2-an;
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    act(n){if(n>=1)TR.ht=FULL;if(n>=2&&TR.br.length<8)demoT(RNG(E.seed)).br.forEach(b=>addB(b.s,b.h,b.len,(b.s>0?0:Math.PI)+(r()-.5)*2.4,b.len));if(n>=2)TR.br.forEach(b=>{b.cur=b.len});buds.forEach(b=>sc.remove(b.o));buds.length=0;TR.br.forEach(b=>{b.load=0;b.heavy=0});if(n===3)lit=0},
    update(dt){const a=E.act,t=E.t;wind=a===2?Math.sin(t*.6)*30:a===0?Math.sin(t*.5+1)*9:lerp(wind,0,dt);S.wind.set(wind,0,wind*.2);for(let k=0;k<(a===2?9:2);k++)S.flake((Math.random()-.5)*200-wind*2,70,(Math.random()-.5)*200,wind,-10-Math.random()*8,0);land=null;
      if(a===0){if(P.down){const p=S.hit('z',0);if(p&&p.y>y0+5){const life=(p.y-y0)/36,lx=p.x+wind*life;land=lx;for(let k=0;k<4;k++)S.spark(p.x+(Math.random()-.5)*6,p.y+Math.random()*3,(Math.random()-.5)*6,wind,-36,0,'#8fd0ff',life,0);
            if(Math.abs(lx)<6){if(TR.ht>=FULL){wet+=dt;if(wet>.9){wet=0;const q=S.P2(V.set(0,y0+hw()*.6,0));E.hit(60,q[0],q[1]-40,'it drinks');A.note(Math.floor(E.t)%8,.35)}}TR.ht=Math.min(FULL,TR.ht+dt*FULL/13);const st=Math.floor(TR.ht/FULL*10);if(st>grown){grown=st;const q=S.P2(V.set(0,y0+hw(),0));E.hit(80,q[0],q[1]-40);A.note(st,.45)}}}}E.set((TR.ht-34)/(FULL-34))}
      if(a===1){budT-=dt;if(budT<=0&&buds.length<5){budT=.8;const h=.14+E.rnd()*.74,az=camAz()+(E.rnd()-.5)*2.7,o=S.orb('#9dffb4',.45,Math.cos(az)*1.6,y0+h*hw(),Math.sin(az)*1.6);buds.push({o,h,az,life:5.5})}
        for(let i=buds.length-1;i>=0;i--){const b=buds[i];b.life-=dt;b.o.halo.scale.setScalar(4+Math.sin(t*5+i)*.8);if(b.life<=0){sc.remove(b.o);buds.splice(i,1)}}
        if(P.hit){const k=S.near(buds.map(b=>b.o.position),80);if(k>=0){const b=buds[k],q=S.P2(b.o.position);addB(Math.cos(b.az-camAz())>=0?1:-1,Math.round(b.h*100)/100,Math.round((60+(1-b.h)*215)*(.8+E.rnd()*.3)),b.az);S.burst(b.o.position,14,'#9dffb4',10,.9,4);sc.remove(b.o);buds.splice(k,1);E.hit(150,q[0],q[1]-40,'bough');A.note(TR.br.length%9,.5);E.gain(1/12)}}}
      for(const b of TR.br)if(b.cur<b.len)b.cur=Math.min(b.len,b.cur+b.len*dt/1.1);
      if(a===2){loadT-=dt;if(loadT<=0&&TR.br.length){loadT=.7;const b=TR.br[Math.floor(E.rnd()*TR.br.length)];if(b.load<3)b.load++}
        for(const b of TR.br){if(b.load>=3){b.heavy+=dt;if(b.heavy>3.4){b.len=Math.max(40,b.len*.62);b.cur=b.len;b.load=0;b.heavy=0;const q=S.P2(tip(b,1));E.miss(q[0],q[1]-30,'a bough broke');A.noise(.25,.25,300,.6);S.burst(tip(b,1),20,'#ffffff',14,.9,30)}}}
        if(P.down&&P.sp>220){const ld=TR.br.filter(b=>b.load>0),k=S.near(ld.map(b=>tip(b,1)),85);if(k>=0){const b=ld[k],p=tip(b,1),q=S.P2(p);S.burst(p,10+b.load*8,'#ffffff',12,1,26);E.hit(60+b.load*40,q[0],q[1]-30,b.load>=3?'saved':'');A.noise(.2,.1,1400,.6);b.load=0;b.heavy=0;E.gain(1/13)}}E.gain(dt/45)}
      if(a===3){const tot=TR.br.length*3;if(P.down)for(const b of TR.br)for(let j=0;j<3;j++){const p=tip(b,[.42,.72,1][j]),q=S.P2(p),nr=q[2]&&Math.hypot(q[0]-P.x,q[1]-P.y)<52;if(!nr)continue;if(b.L[j]>=0){if(TR.star&&E.t-(b.orbs[j].userData.t||0)>.8){sc.remove(b.orbs[j]);const ci=cyc++%5;b.L[j]=ci;b.orbs[j]=S.orb(LCOL[ci],.42,p.x,p.y-.5,p.z);b.orbs[j].userData.t=E.t;E.hit(20,q[0],q[1]-20);A.note(cyc%10,.25)}continue}const ci=cyc++%5;b.L[j]=ci;b.orbs[j]=S.orb(LCOL[ci],.42,p.x,p.y-.5,p.z);b.orbs[j].userData.t=E.t;lit++;E.hit(40,q[0],q[1]-20);A.note(lit%10,.3)}
        E.set(Math.min(.9,lit/Math.max(1,tot*.7)*.9));if(E.prog>=.9&&!TR.star&&P.hit){const q=S.P2(V.set(0,y0+hw()+2,0));if(Math.hypot(q[0]-P.x,q[1]-P.y)<110){TR.star=1;star.visible=true;S.burst(V,50,'#fff0b0',26,1.6,6);E.hit(500,q[0],q[1]-50,'crowned');A.fanfare(3);E.set(1)}}}},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play',a=E.act,hh=hw();an=play&&a===0?lerp(an,Math.sin(t*.1+ca)*.22,dt):an+dt*.06;trunk.scale.set(.5+hh/TH*.7,hh,.5+hh/TH*.7);
      core.forEach((m,k)=>{const f=hh/TH;m.position.y=y0+hh*(.16+k*.165);m.scale.set((8.6-k*1.5)*f,hh*.3,(8.6-k*1.5)*f)});
      for(const b of TR.br){const L=Math.max(.01,b.cur*LS),th=1.5+L*.3,sw=Math.sin(t*1.3+b.h*5)*(play&&a===2?.09:.02);b.g.position.set(0,y0+b.h*hh,0);b.g.rotation.set(0,-b.az,-.22+sw);b.g.children.forEach(m=>{const k=m.userData.k||.82;m.scale.set(L*k,th*.42,th*(m===b.sn?.7:1))});b.sn.visible=a>=2||!play;
        b.blob.visible=b.load>0;if(b.load>0){b.blob.position.copy(tip(b,.92));b.blob.position.y+=.6;b.blob.scale.setScalar(.9+b.load*.7)}b.orbs.forEach((o,j)=>{if(o){const p=tip(b,[.42,.72,1][j]);o.position.set(p.x,p.y-.5,p.z);o.halo.material.opacity=.5+.35*Math.sin(t*(2+j)+b.h*40)}})}
      star.position.set(0,y0+hh+2.2,0);star.rotation.y=t*.9;sl.intensity=TR.star?900:0;sh.scale.setScalar(44+6*Math.sin(t*3));
      S.orbit(an+(E.par||0)*.04,play?[62+hh*.9,104,108,100][a]:118,play?[14+hh*.45,30,32,30][a]:36,y0+hh*.52,dt);S.render(t,dt);if(!play)return;
      if(a===0){const q=S.P2(V.set(0,y0+1,0));g.strokeStyle='rgba(143,208,255,.55)';g.lineWidth=2;g.beginPath();g.ellipse(q[0],q[1],64,20,0,0,TAU);g.stroke();if(land!=null){const q2=S.P2(V.set(land,y0+1,0));glow(g,q2[0],q2[1],50,Math.abs(land)<6?'#9dffb4':'#8fd0ff',.7)}}
      if(a===1)for(const b of buds)S.call(g,b.o.position,'#9dffb4',14,b.h*7);
      if(a===2)for(const b of TR.br)if(b.load>=2){const q=S.P2(tip(b,1));g.strokeStyle=b.load>=3?'rgba(255,120,120,.9)':'rgba(255,255,255,.6)';g.lineWidth=3;g.beginPath();g.arc(q[0],q[1],30+Math.sin(t*8)*4,0,TAU);g.stroke()}
      if(a===3&&E.prog>=.9&&!TR.star)S.call(g,V.set(0,y0+hh+2,0),'#fff0b0',30)},
    rec(){if(TR.br.length<5)return demoT(RNG(E.seed));return{ht:Math.round(TR.ht),lean:Math.round((hsh(E.seed%97)-.5)*20)/100,star:TR.star||1,snow:.7,br:TR.br.map(b=>({s:b.s,h:b.h,len:Math.round(b.len),load:0,L:b.L.slice()}))}}}}
ISLES.push({n:'The Evergreen',c:'#7dff9a',verb:'Grow',lede:'The tallest tree in the world starts as a seed in the snow. It grows the way you choose.',keep:'The tree you grew, dressed and lit.',
  acts:[{t:'Plant and Water',h:'Hold above the sapling to rain on it. The wind carries the rain, so lead it.'},{t:'Choose the Branches',h:'Buds open along the trunk. Tap the ones you want to grow.'},{t:'The Storm',h:'Snow piles on the boughs. Swipe across a loaded tip to shake it off before it breaks.'},{t:'Dress the Tree',h:'Drag along the boughs to string the lights. Then crown it.'}],
  pal:{sky:['#02040c','#0a2030','#1a4a48'],sea:['#0e2a38','#03070c'],hz:300,moon:[-320,-340,30],far:'#06141c',shim:'#7dff9a'},mu:{root:67,bpm:96},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){const T={ht:0,lean:0,br:[],star:0,snow:0},drops=[],buds=[];let wind=0,budT=0,snowT=0,cleared=0,slots=0,lit=0,gust=0,lastG=0;
    const free=()=>{const o=[];for(let i=0;i<10;i++)for(const s of[-1,1]){const h=Math.round((.14+i*.082+(s>0?.03:0))*100)/100;if(!T.br.some(b=>b.h===h&&b.s===s)&&!buds.some(b=>b.h===h&&b.s===s))o.push({s,h})}return o};
    return{act(n){buds.length=0;drops.length=0;if(n>=1)T.ht=FULL;if(n===1){budT=.3}if(n>=2&&T.br.length<7){const d=demoT(RNG(E.seed));d.br.forEach(b=>{if(T.br.length<13&&!T.br.some(q=>q.h===b.h&&q.s===b.s))T.br.push({s:b.s,h:b.h,len:b.len,load:0,L:[-1,-1,-1]})})}if(n===2){snowT=1;cleared=0}if(n===3){T.br.forEach(b=>{b.load=0;b.L=[-1,-1,-1]});slots=T.br.length*3;lit=0;T.snow=.6}},
      update(dt){const a=E.act;wind=Math.sin(E.t*.5)*90+Math.sin(E.t*1.7)*40;gust=lerp(gust,a===2?1:.15,dt);
        if(a===0){if(P.down&&P.y<BASE-T.ht-30)for(let i=0;i<3;i++)drops.push({x:P.x+(Math.random()-.5)*80,y:P.y+Math.random()*20,v:300+Math.random()*120});
          for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.y+=d.v*dt;d.x+=wind*dt*1.5;if(d.y>BASE-T.ht*.5){if(Math.abs(d.x)<64){T.ht=Math.min(FULL,T.ht+1.15);if(Math.random()<.06)E.puff(d.x,d.y,2,'#7dff9a',{sp:60})}drops.splice(i,1)}}
          const pr=T.ht/FULL;if(Math.floor(pr*14)>Math.floor(E.prog*14)){E.hit(80,0,BASE-T.ht-40);A.note(Math.floor(pr*14),.5)}E.set(pr)}
        if(a===1){budT-=dt;if(budT<=0&&buds.length<3){budT=.75;const f=free();if(f.length){const q=f[Math.floor(Math.random()*f.length)];buds.push({s:q.s,h:q.h,l:3.6})}}
          for(let i=buds.length-1;i>=0;i--){const b=buds[i];b.l-=dt;const[x,y]=trunkAt(T,b.h),bx=x+b.s*34,by=y;if(P.hit&&Math.hypot(P.x-bx,P.y-by)<46){buds.splice(i,1);T.br.push({s:b.s,h:b.h,len:4,tl:(60+(1-b.h)*215)*(.85+Math.random()*.25),load:0,L:[-1,-1,-1]});E.hit(150,bx,by-30);A.note(T.br.length,.6);E.puff(bx,by,12,'#7dff9a',{sp:160});E.gain(1/13)}else if(b.l<=0)buds.splice(i,1)}
          let l=0,r=0;T.br.forEach(b=>b.s<0?l+=b.tl||b.len:r+=b.tl||b.len);T.lean=lerp(T.lean,cl((r-l)/2200,-.22,.22),dt)}
        T.br.forEach(b=>{if(b.tl&&b.len<b.tl)b.len=Math.min(b.tl,b.len+dt*150)});
        if(a===2){snowT-=dt;if(snowT<=0&&T.br.length){snowT=.8;const b=T.br[Math.floor(Math.random()*T.br.length)];b.load++;if(b.load>=4){b.load=0;b.len*=.72;b.tl=b.len;const[x,y]=tipOf(T,b);E.miss(x,y-30,'a bough broke');A.thump(.6);A.noise(.3,.2,1800,1);E.puff(x,y,24,'#ffffff',{sp:200,grav:300});E.gain(1/16)}}
          if(P.down&&P.sp>260)for(const b of T.br){if(!b.load)continue;const[x,y]=tipOf(T,b);if(Math.hypot(P.x-x,P.y-y)<62){E.hit(60+b.load*50,x,y-30);E.puff(x,y,10+b.load*6,'#ffffff',{sp:220,grav:400});A.noise(.2,.12,2400,1.5);A.note(cleared%9,.35);b.load=0;cleared++;E.gain(1/16)}}
          T.snow=Math.min(.6,T.snow+dt*.03)}
        if(a===3){if(P.down)for(const b of T.br)b.L.forEach((ci,j)=>{if(ci>=0)return;const[x,y]=tipOf(T,b,[.42,.72,1][j]);if(Math.hypot(P.x-x,P.y-y)<40){b.L[j]=Math.floor(E.t*1.3)%5;lit++;E.hit(50);A.note((lit*2)%11,.35);E.puff(x,y,6,LCOL[b.L[j]],{sp:90})}});
          const need=Math.max(1,Math.ceil(slots*.85));E.set(Math.min(.84,lit/need*.84));const[tx,ty]=trunkAt(T,1);if(lit>=need&&!T.star){if(E.t-lastG>2){lastG=E.t;E.hint('Now crown it. Tap the top of the tree.')}if(P.hit&&Math.hypot(P.x-tx,P.y-(ty-30))<80){T.star=1;E.hit(600,tx,ty-90,'crowned');A.fanfare(3);E.puff(tx,ty-30,60,'#fff0b0',{sp:460,life:1.6,sz:12});E.set(1)}}}},
      draw(g){ground(g,E.hw);if(T.ht<6&&E.act===0){glow(g,0,BASE-6,40,'#7dff9a',.6+.3*Math.sin(E.t*4))}tree(g,T,E.t,gust);
        g.strokeStyle='rgba(170,220,255,.8)';g.lineWidth=2;for(const d of drops){g.beginPath();g.moveTo(d.x,d.y);g.lineTo(d.x-wind*.03,d.y-12);g.stroke()}
        if(E.act===0&&P.down){glow(g,P.x,P.y-10,90,'#9fc8ff',.35);g.fillStyle='rgba(200,220,255,.5)';for(let i=0;i<4;i++){g.beginPath();g.arc(P.x-40+i*27,P.y-14-(i%2)*10,26,0,TAU);g.fill()}}
        for(const b of buds){const[x,y]=trunkAt(T,b.h),bx=x+b.s*34,u=(E.t*1.6)%1;glow(g,bx,y,46,'#7dff9a',.5+.4*Math.min(1,b.l));g.fillStyle='#d8ffe0';g.beginPath();g.arc(bx,y,8,0,TAU);g.fill();g.strokeStyle='rgba(125,255,154,'+(1-u)+')';g.lineWidth=2;g.beginPath();g.arc(bx,y,12+u*30,0,TAU);g.stroke()}
        if(E.act===3&&!T.star&&lit>=Math.ceil(slots*.85)){const[tx,ty]=trunkAt(T,1),u=(E.t*1.4)%1;g.strokeStyle='rgba(255,240,176,'+(1-u)+')';g.lineWidth=3;g.beginPath();g.arc(tx,ty-30,20+u*60,0,TAU);g.stroke()}
        E.snow(E.act===2?150:50,wind/50,.8)},
      rec(){if(T.br.length<5)return demoT(RNG(E.seed));return{ht:Math.round(T.ht),lean:Math.round(T.lean*100)/100,star:T.star||1,snow:.7,br:T.br.map(b=>({s:b.s,h:b.h,len:Math.round(b.len),load:0,L:b.L.slice()}))}}}},
  demo(r){const s=(r()*1e9)|0;return Object.assign(demoT(RNG(s)),{seed:s})},
  title(rec,r){const l=rec.br.filter(b=>b.s<0).length,rt=rec.br.length-l,lights=rec.br.reduce((a,b)=>a+b.L.filter(x=>x>=0).length,0);return pick(r,Math.abs(l-rt)>2?['Windward','Leaning','Sea-Bent']:['Steadfast','Crowned','Midwinter'])+' Fir, '+lights+' Lights'},
  piece(c,w,h,rec,t,meta){pSky(c,w,h,this.pal,rec.seed,t,690,{stars:170,moon:[130,130,24]});curtain(c,0,w,330,200,'#6dffc7',t*.6,rec.seed%11,.2,28);c.save();c.translate(w/2,470);c.scale(.92,.92);ground(c,420);glow(c,0,60,420,'#ffd27a',.14);tree(c,rec,t,.15);
    if(meta.rank==='Gilded'){const[tx,ty]=trunkAt(rec,1);glow(c,tx,ty-30,160,'#f3dc9a',.5)}E.snow(90,.3,.8,c,400,520,t);c.restore()}});
})();

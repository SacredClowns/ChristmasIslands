/* ================= IV · RIBBON STRAND · draw ================= */
(()=>{
/* satin ribbon through pts [[x,y],...]: width and sheen follow the direction of travel, like a broad pen */
function ribbon(c,pts,wd,t=0,tone=0){const n=pts.length;if(n<2)return;const L=[['#5a0c18','#c0283a','#ff8fa0'],['#6b5119','#d4af5a','#fff0c0'],['#16402c','#2f8f5f','#9fe8bf'],['#4a4a66','#c8cde6','#ffffff']][tone%4];let px=0,py=0,ph=0,s=0;
  for(let i=0;i<n-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx),tw=Math.abs(Math.sin(ang-.7+s*.004)),hw=wd*(.28+.72*tw),nx=-dy/len*hw,ny=dx/len*hw;s+=len;
    if(i>0){const sh=.5+.5*Math.sin(ang*2+s*.02-t*2);c.fillStyle=sh>.82?L[2]:sh>.3?L[1]:L[0];c.beginPath();c.moveTo(a[0]+px,a[1]+py);c.lineTo(b[0]+nx,b[1]+ny);c.lineTo(b[0]-nx,b[1]-ny);c.lineTo(a[0]-px,a[1]-py);c.closePath();c.fill()}px=nx;py=ny;ph=hw}
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
const thin=(a,m)=>{if(a.length<=m)return a.map(p=>[Math.round(p[0]),Math.round(p[1])]);const o=[];for(let i=0;i<m;i++){const p=a[Math.round(i/(m-1)*(a.length-1))];o.push([Math.round(p[0]),Math.round(p[1])])}return o};
const demoS=r=>{const o=[];for(let k=0;k<4;k++){const a=1+Math.floor(r()*3),b=a+1+Math.floor(r()*2),A1=180+r()*170,B=140+r()*150,ph=r()*6,s=[];for(let i=0;i<=160;i++){const u=i/160*TAU;s.push([Math.round(A1*Math.sin(a*u+ph)),Math.round(B*Math.sin(b*u))])}o.push(s)}return o};
function gift(c,x,y,s,col,rib){c.fillStyle=col;c.fillRect(x-s,y-s,s*2,s*2);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-s,y+s*.2,s*2,s*.8);c.fillStyle=rib;c.fillRect(x-s*.18,y-s,s*.36,s*2);c.fillRect(x-s,y-s*.18,s*2,s*.36)}

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[-.3,.24,-.92],moonc:'#ffe4ec',bloom:.8,hemiI:2.7,port:1.9}),T=S.T,sc=S.scene,r=RNG(E.seed),sd=E.seed%523,ss=v=>{v=cl(v);return v*v*(3-2*v)},GY=1.7;
  const H=(x,z)=>{const m=ss((1-Math.pow(Math.pow(Math.abs(x)/92,3)+Math.pow(Math.abs(z+14)/60,3),1/3))*4.4+(nz2(x*.04+sd,z*.04)-.5)*1.2);return m*(1.3+15*ss((-14-z)/26)*(.55+.9*nz2(x*.045+sd,z*.05+sd)))-(1-m)*2.2};
  S.land(H,{size:190,seg:72,rock:'#6a4a86',shore:'#3a2a66',line:5});const HH=H;
  S.forest(HH,34,r,{r0:20,r1:70,z:-46,sq:.3,min:5,h:4,dh:5});
  const postM=S.mat('#3a2636'),goldM=new T.MeshStandardMaterial({color:'#ffd27a',emissive:'#ffb040',emissiveIntensity:.25,roughness:.4}),litM=S.lit(new T.Color(3,2.1,.8)),ringG=new T.TorusGeometry(2.4,.32,6,18),postG=new T.CylinderGeometry(.3,.4,3.2,6);
  /* tide sheet and foam line */
  const tideM=new T.MeshBasicMaterial({color:'#3a4a9c',transparent:true,opacity:.42,depthWrite:false}),tide=S.add(new T.PlaneGeometry(150,60),tideM,0,1.75,0);tide.rotation.x=-Math.PI/2;const foam=S.add(new T.PlaneGeometry(150,1.2),new T.MeshBasicMaterial({color:new T.Color(1.6,1.7,2),transparent:true,opacity:.85}),0,1.8,0);foam.rotation.x=-Math.PI/2;
  const lamps=[];for(let k=0;k<16;k++){const x=-56+k*7.4+(r()-.5)*4,z=-30-r()*24,o=S.orb(k%2?'#ff5a7a':'#ffd27a',.55,x,HH(x,z)+7+r()*4,z);o.visible=false;lamps.push(o)}let lampN=0;const lamp=()=>{if(lampN<lamps.length){const o=lamps[lampN++];o.visible=true;S.burst(o.position,12,'#ffd27a',10,1,4)}};
  const rings=[],posts=[],rib=[],strokes=[];let cur=null,ci=0,next=0,zs=60,last=null,angA=0,la=null,kn=0,fray=0,step=0,pull=null,bowT=0,ca=E.seed%5,busy=0;
  for(let k=0;k<12;k++)rib.push(S.ribbon(k%3===1?'#ffd27a':'#ff3a5c',320,1.05));
  const clearObjs=a=>{a.forEach(o=>sc.remove(o.g));a.length=0},mkRing=(x,z)=>{const g=new T.Group();g.position.set(x,GY-.4,z);S.add(postG,postM,0,1.6,0,g);const m=S.add(ringG,goldM,0,5,0,g);g.rotation.y=r()*3;sc.add(g);const o={g,m,x,z,on:0,p:new T.Vector3(x,GY+5,z),bob:r()*6};rings.push(o);return o},
    mkPost=(x,z,col)=>{const g=new T.Group();g.position.set(x,GY-.4,z);S.add(new T.CylinderGeometry(.55,.7,5,7),postM,0,2.5,0,g);const o2=S.orb(col||'#ff5a7a',.5,0,5.4,0,g);o2.halo.material.opacity=.3;sc.add(g);const o={g,orb:o2,x,z,on:0,p:new T.Vector3(x,GY+3,z)};posts.push(o);return o};
  const bow=new T.Group();bow.visible=false;sc.add(bow);{const bm=new T.MeshStandardMaterial({color:'#ff3a5c',emissive:'#ff2a50',emissiveIntensity:.9,roughness:.35});for(const s of[-1,1]){const l=S.add(new T.TorusGeometry(6,1.3,8,20),bm,s*6.5,0,0,bow);l.scale.set(1,.62,1);l.rotation.z=s*.35;const tl=S.add(new T.BoxGeometry(2.2,10,.6),bm,s*3,-8,0,bow);tl.rotation.z=s*.32}S.add(new T.SphereGeometry(2.2,10,8),bm,0,0,0,bow);const h=S.halo('#ff5a7a',70,.6);bow.add(h)}
  const start=()=>{cur=rib[ci++%rib.length];cur.clear();strokes.push([]);if(strokes.length>8)strokes.shift();last=null;la=null},
    endStroke=()=>{cur=null;la=null;pull=null},win=(p,pts,s)=>{const q=S.P2(p);E.hit(pts,q[0],q[1]-50,s);S.burst(p,24,'#ff8fa8',16,1.1,10);A.note(lampN%9+2,.6);lamp()};
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    more(n){this.act(n)},
    act(n){clearObjs(rings);clearObjs(posts);next=0;endStroke();
      if(n===0)for(let k=0;k<6;k++)mkRing(-42+k*16.5+(r()-.5)*5,k%2?17+r()*5:-3+r()*5);
      if(n===1)for(let k=0;k<6;k++)mkRing(-42+k*16.5+(r()-.5)*5,20+r()*9);
      if(n===2){kn=0;fray=11;for(let k=0;k<5;k++)mkPost(-38+k*19+(r()-.5)*4,k%2?14:-1)}
      if(n===3){step=0;mkPost(-15,6,'#ffd27a');mkPost(15,6,'#ffd27a')}},
    update(dt){const a=E.act,t=E.t;S.fall(2);busy=Math.max(0,busy-dt);zs=a===1?27+9*Math.sin(t*.55):lerp(zs,44,dt);
      for(const o of rings){o.g.position.y=GY-.4+(a===1?Math.sin(t*1.3+o.bob)*.5:0);o.m.material=o.on?litM:goldM}
      if(P.hit)start();if(P.up&&cur){if(a===3&&step===2&&pull&&pull.ok){step=3;bow.visible=true;bowT=0;win(bow.position.set(0,GY+16,6),500,'the bow');E.gain(.34);A.fanfare(2)}endStroke()}
      const p=P.down&&cur?S.hit('y',GY):null;if(p&&Math.abs(p.x)<75&&p.z>-40&&p.z<70){
        if(!last||Math.hypot(p.x-last.x,p.z-last.z)>1.1){cur.push(p.x,GY+.25+Math.max(0,HH(p.x,p.z)-1.3),p.z);last=p;const st=strokes[strokes.length-1];if(st&&st.length<400)st.push([P.x,P.y])}
        if(a===1&&p.z>zs){const q=S.P2(p);E.miss(q[0],q[1]-40,'the surf took it');cur.clear();endStroke();A.noise(.5,.2,700,.5)}
        else if(a<2){const o=rings[next];if(o&&Math.hypot(p.x-o.x,p.z-o.z)<4.6){o.on=1;next++;win(o.p,200,next===6?'threaded':'');E.gain(1/6)}}
        else if(a===2||(a===3&&step<2)){const o=a===2?posts[kn]:posts[step];if(o){const d=Math.hypot(p.x-o.x,p.z-o.z),an=Math.atan2(p.z-o.z,p.x-o.x);if(la!=null&&d>2&&d<19){let da=an-la;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;angA+=da}la=an;
            if(Math.abs(angA)>TAU*.94){angA=0;la=null;o.on=1;o.orb.scale.setScalar(2.4);o.orb.halo.material.opacity=.9;win(o.p,300,a===2?'tied':'looped');if(a===2){kn++;fray=11;E.gain(1/5)}else{step++;E.gain(.33)}}}}
        else if(a===3&&step===2){if(!pull){if(p.z<3&&Math.abs(p.x)<8)pull={ok:0}}else if(Math.abs(p.x)>10)pull=null;else if(p.z>19)pull.ok=1}}
      else if(!P.down)angA*=Math.exp(-dt*2);
      if(a===2&&posts[kn]){fray-=dt;if(fray<=0){fray=11;angA=0;const q=S.P2(posts[kn].p);E.miss(q[0],q[1]-40,'frayed')}}},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play';tide.position.z=zs+30;foam.position.z=zs+Math.sin(t*2.1)*.4;foam.material.opacity=.6+.25*Math.sin(t*3);
      if(bow.visible){bowT+=dt;bow.position.y=GY+6+12*ss(bowT/1.6);bow.rotation.y=Math.sin(t*.8)*.3;bow.scale.setScalar(.3+.7*ss(bowT/1.2))}
      S.orbit(Math.sin(t*.06+ca)*.09+(E.par||0)*.03,play?[90,90,84,78][E.act]:124,play?[52,52,50,46][E.act]:40,2,dt,0,6);S.render(t,dt);if(!play)return;const a=E.act;
      if(a<2&&rings[next]){const q=S.call(g,rings[next].p,'#ffd27a',24);g.font='600 20px Georgia,serif';g.textAlign='center';g.fillStyle='rgba(255,236,200,.9)';if(q[2])g.fillText(ROM[next],q[0],q[1]-52)}
      if(a===2&&posts[kn]){const q=S.call(g,posts[kn].p,'#ff8fa8',22),u=Math.abs(angA)/TAU;g.lineWidth=5;g.strokeStyle='rgba(255,143,168,.95)';g.beginPath();g.arc(q[0],q[1],46,-Math.PI/2,-Math.PI/2+TAU*u);g.stroke();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;g.beginPath();g.arc(q[0],q[1],56,-Math.PI/2,-Math.PI/2+TAU*cl(fray/11));g.stroke()}
      if(a===3){if(step<2&&posts[step]){const q=S.call(g,posts[step].p,'#ffd27a',22),u=Math.abs(angA)/TAU;g.lineWidth=5;g.strokeStyle='rgba(255,210,122,.95)';g.beginPath();g.arc(q[0],q[1],46,-Math.PI/2,-Math.PI/2+TAU*u);g.stroke()}
        if(step===2){const q0=S.P2(new T.Vector3(0,GY,1)),q1=S.P2(new T.Vector3(0,GY,21)),u=(t*.9)%1;g.setLineDash([8,10]);g.strokeStyle='rgba(255,210,122,.8)';g.lineWidth=3;g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke();g.setLineDash([]);glow(g,lerp(q0[0],q1[0],u),lerp(q0[1],q1[1],u),40,'#ffd27a',.8)}}},
    rec(){const s=strokes.filter(x=>x.length>12).slice(-4).map(x=>thin(x,160));return{s:s.length>=2?s:demoS(RNG(E.seed))}}}}
ISLES.push({n:'Ribbon Strand',c:'#ff5a7a',verb:'Draw',lede:'A shore where ribbons wash in with the tide. Tie them and the island wraps itself.',keep:'The knot and bow you tied.',
  acts:[{t:'Thread the Rings',h:'Press on the post and draw one ribbon through every ring, in order.'},{t:'The Tide',h:'The rings ride the tide now. Keep the ribbon out of the surf.'},{t:'Knots',h:'Circle a post once, all the way round, to tie it off before it frays.'},{t:'The Bow',h:'Loop the left peg, loop the right peg, then pull straight down through the middle.'}],
  pal:{sky:['#03040e','#1a1440','#4a2a5a'],sea:['#2a2458','#0a0c24'],hz:-250,moon:[-250,-390,30],moonc:'#ffe4ec',far:'#0d0b26',shim:'#ffb0c8'},mu:{root:65,bpm:100},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){let pts=[],drawing=false,rings=[],posts=[],pegs=[],cur=0,tide=0,step=0,wave=0,lastA=null,strokes=[],start=[-400,385],pull=0;const gifts=[];for(let i=0;i<7;i++)gifts.push([(E.rnd()*2-1)*430,60+E.rnd()*340,13+E.rnd()*12,pick(E.rnd,['#274a7a','#7a2742','#2f6a4a','#6a5a2a']),pick(E.rnd,['#f3dc9a','#ff8fa0','#e6ecf5'])]);
    const end=()=>pts.length?pts[pts.length-1]:start,shore=x=>-70+tide+14*Math.sin(x/90+E.t*.8)+8*Math.sin(x/37-E.t*1.1),
      fresh=()=>{if(pts.length>4)strokes.push(thin(pts,170));pts=[];drawing=false;lastA=null},
      cut=k=>{pts.length=Math.max(0,k);drawing=false;lastA=null};
    return{act(n){fresh();cur=0;step=0;tide=0;if(n<2){rings=[];for(let i=0;i<7;i++){const col=i%2?1:-1;rings.push({x:(-330+i*110)+(E.rnd()-.5)*40,y:(col>0?40:270)+E.rnd()*110,x0:0,ph:E.rnd()*6,at:-1})}rings.forEach(r=>r.x0=r.x)}
        if(n===2){posts=[];for(let i=0;i<5;i++)posts.push({x:-340+i*170+(E.rnd()-.5)*50,y:70+((i*2)%3)*120+E.rnd()*50,ang:0,done:0,fray:1})}
        if(n===3){pegs=[{x:-110,y:120,ang:0,done:0},{x:110,y:120,ang:0,done:0}];start=[0,300];pull=0}else start=[-400,385]},
      update(dt){const a=E.act,e=end();
        if(a===1){wave=(E.t*.16)%1;tide=Math.max(0,Math.sin(wave*TAU))*250;rings.forEach(r=>{r.x=r.x0+Math.sin(E.t*.9+r.ph)*80})}else tide=lerp(tide,0,dt*2);
        if(P.hit&&Math.hypot(P.x-e[0],P.y-e[1])<90){drawing=true;if(!pts.length)pts.push(start.slice());lastA=null}
        if(P.up)drawing=false;
        if(drawing&&P.down){const q=end();if(Math.hypot(P.x-q[0],P.y-q[1])>8){pts.push([P.x,P.y]);if(pts.length>760){const k=cur>0&&rings[cur-1]?Math.min(rings[cur-1].at,300):300;pts=pts.filter((p,i)=>i>k||i%2===0);rings.forEach(r=>{if(r.at>0)r.at=Math.ceil(r.at/2)})}}
          if(a<2){const r=rings[cur];if(r&&Math.hypot(P.x-r.x,P.y-r.y)<40&&(a===0||r.y>shore(r.x)+10)){r.at=pts.length;cur++;E.hit(180,r.x,r.y-50);E.puff(r.x,r.y,16,'#f3dc9a',{sp:180});A.note(cur,.6);E.gain(1/7)}
            if(a===1&&P.y<shore(P.x)-4&&pts.length>3){const k=cur>0?rings[cur-1].at:1;cut(k);E.miss(P.x,P.y+50,'the tide took it');A.noise(.6,.2,700,.6)}}
          if(a===2)for(const p of posts){if(p.done)continue;const d=Math.hypot(P.x-p.x,P.y-p.y);if(d>24&&d<170){const an=Math.atan2(P.y-p.y,P.x-p.x);if(p.la!=null){let da=an-p.la;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;p.ang+=da}p.la=an;if(Math.abs(p.ang)>=TAU*.96){p.done=1;E.hit(260,p.x,p.y-60,'tied');E.puff(p.x,p.y,24,'#ff8fa0',{sp:220,life:1.1});A.note(posts.filter(x=>x.done).length+2,.7);E.gain(1/5)}}else{p.la=null;p.ang*=Math.pow(.2,dt)}}
          if(a===3){const pg=pegs[step];if(pg){const d=Math.hypot(P.x-pg.x,P.y-pg.y);if(d>18&&d<210){const an=Math.atan2(P.y-pg.y,P.x-pg.x);if(pg.la!=null){let da=an-pg.la;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;pg.ang+=da}pg.la=an;if(Math.abs(pg.ang)>=TAU*.94){pg.done=1;step++;E.hit(300,pg.x,pg.y-70,step===1?'one loop':'two loops');A.note(step*2+3,.7);E.puff(pg.x,pg.y,24,'#ff8fa0',{sp:220});E.gain(1/3)}}else pg.la=null}
            else if(step===2){if(Math.abs(P.x)<70&&P.y>150&&P.vy>60)pull+=P.vy*dt;else if(P.y<140)pull=0;if(pull>170){step=3;E.hit(500,0,200,'pulled through',);A.fanfare(2);E.puff(0,120,50,'#f3dc9a',{sp:420,life:1.5,sz:12});E.gain(1/3)}}}}
        if(a===2)for(const p of posts){if(p.done)continue;p.fray-=dt/11;if(p.fray<=0){p.fray=1;p.ang=0;E.miss(p.x,p.y-60,'frayed')}}},
      draw(g){const hw=E.hw,hh=E.hh;let gr=g.createLinearGradient(0,-80,0,hh);gr.addColorStop(0,'#3a2f4a');gr.addColorStop(.4,'#2a2238');gr.addColorStop(1,'#0e0b18');g.fillStyle=gr;g.beginPath();g.moveTo(-hw,hh);for(let x=-hw;x<=hw+20;x+=24)g.lineTo(x,shore(x));g.lineTo(hw,hh);g.closePath();g.fill();
        g.strokeStyle='rgba(255,236,244,.7)';g.lineWidth=3;g.beginPath();for(let x=-hw;x<=hw+20;x+=24)x===-hw?g.moveTo(x,shore(x)):g.lineTo(x,shore(x));g.stroke();g.strokeStyle='rgba(255,220,235,.2)';g.lineWidth=8;g.stroke();
        for(let i=0;i<70;i++){const x=(hsh(i)*2-1)*hw,y=-40+hsh(i+50)*(hh+40);if(y>shore(x)+8){g.fillStyle='rgba(255,230,240,'+(.05+hsh(i+9)*.1)+')';g.fillRect(x,y,2,2)}}
        for(const q of gifts)if(q[1]>shore(q[0])+20)gift(g,q[0],q[1],q[2],q[3],q[4]);
        const a=E.act;if(a<2)rings.forEach((r,i)=>{const done=i<cur,nx=i===cur,sub=a===1&&r.y<shore(r.x)+10;g.strokeStyle='#2a1c06';g.lineWidth=5;g.beginPath();g.moveTo(r.x,r.y+26);g.lineTo(r.x,r.y+54);g.stroke();g.strokeStyle=done?'#fff3c0':sub?'#6a6a8a':'#d4af5a';g.lineWidth=done?7:5;g.beginPath();g.ellipse(r.x,r.y,26,30,0,0,TAU);g.stroke();
          if(nx&&!sub){const u=(E.t*1.2)%1;glow(g,r.x,r.y,70,'#f3dc9a',.6);g.strokeStyle='rgba(243,220,154,'+(1-u)+')';g.lineWidth=2;g.beginPath();g.arc(r.x,r.y,30+u*40,0,TAU);g.stroke()}if(done)glow(g,r.x,r.y,50,'#f3dc9a',.35);
          g.font='600 15px Cinzel,serif';g.textAlign='center';g.fillStyle=done?'#fff3c0':'rgba(243,220,154,.8)';g.fillText(ROM[i],r.x,r.y+76)});
        if(a===2)for(const p of posts){g.fillStyle='#1c1408';g.fillRect(p.x-9,p.y-30,18,60);g.fillStyle='#3a2a10';g.beginPath();g.ellipse(p.x,p.y-30,9,5,0,0,TAU);g.fill();if(p.done){ribbon(g,[[p.x-16,p.y-4],[p.x+16,p.y+4],[p.x-16,p.y+12],[p.x+16,p.y+18]],8,E.t);glow(g,p.x,p.y,60,'#ff8fa0',.4)}else{const pr=Math.abs(p.ang)/TAU;g.strokeStyle='rgba(243,220,154,.25)';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,62,0,TAU);g.stroke();g.strokeStyle='#ff8fa0';g.lineWidth=5;g.beginPath();g.arc(p.x,p.y,62,-Math.PI/2,-Math.PI/2+pr*TAU);g.stroke();g.strokeStyle='rgba(255,255,255,'+(.25+.5*(1-p.fray))+')';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,74,-Math.PI/2,-Math.PI/2+p.fray*TAU);g.stroke()}}
        if(a===3){pegs.forEach((p,i)=>{g.fillStyle='#d4af5a';g.beginPath();g.arc(p.x,p.y,13,0,TAU);g.fill();const pr=Math.abs(p.ang)/TAU;g.strokeStyle='rgba(243,220,154,.3)';g.lineWidth=2;g.setLineDash([8,10]);g.beginPath();g.ellipse(p.x+(i?40:-40),p.y,130,84,0,0,TAU);g.stroke();g.setLineDash([]);if(i===step){glow(g,p.x,p.y,80,'#f3dc9a',.6);g.strokeStyle='#ff8fa0';g.lineWidth=5;g.beginPath();g.arc(p.x,p.y,30,-Math.PI/2,-Math.PI/2+pr*TAU);g.stroke()}if(p.done)glow(g,p.x,p.y,60,'#ff8fa0',.5)});
          if(step===2){const u=(E.t*.9)%1;g.strokeStyle='rgba(243,220,154,.8)';g.lineWidth=3;g.beginPath();g.moveTo(0,150+u*140);g.lineTo(-14,130+u*140);g.moveTo(0,150+u*140);g.lineTo(14,130+u*140);g.moveTo(0,150+u*140);g.lineTo(0,90+u*140);g.stroke()}}
        strokes.forEach((s,i)=>{g.globalAlpha=.3;ribbon(g,s,9,E.t,0);g.globalAlpha=1});ribbon(g,pts,15,E.t,0);
        const e=end();g.fillStyle='#1c1408';g.fillRect(start[0]-8,start[1]-24,16,50);if(!drawing&&E.mode==='play'){const u=(E.t*1.3)%1;glow(g,e[0],e[1],56,'#ff8fa0',.7);g.strokeStyle='rgba(255,143,160,'+(1-u)+')';g.lineWidth=2.5;g.beginPath();g.arc(e[0],e[1],18+u*50,0,TAU);g.stroke()}else glow(g,e[0],e[1],40,'#fff0f4',.8)},
      rec(){fresh();const s=strokes.filter(x=>x.length>12).slice(-4);return{s:s.length>=2?s:demoS(RNG(E.seed))}}}},
  demo(r){const s=(r()*1e9)|0;return{seed:s,s:demoS(RNG(s))}},
  title(rec,r){let len=0;rec.s.forEach(s=>{for(let i=1;i<s.length;i++)len+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1])});return pick(r,['Bow','Knot','Lover\'s Knot','Tide Knot','Wrapping'])+' of '+Math.round(len/100)+' Spans'},
  piece(c,w,h,rec,t,meta){pSky(c,w,h,this.pal,rec.seed,t,300,{stars:110,moon:[150,120,22]});let gr=c.createLinearGradient(0,330,0,h);gr.addColorStop(0,'#3a2f4a');gr.addColorStop(.5,'#241c32');gr.addColorStop(1,'#0c0914');c.fillStyle=gr;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=20)c.lineTo(x,330+10*Math.sin(x/60+t*.6));c.lineTo(w,h);c.fill();
    c.strokeStyle='rgba(255,236,244,.55)';c.lineWidth=2;c.beginPath();for(let x=0;x<=w;x+=20)x?c.lineTo(x,330+10*Math.sin(x/60+t*.6)):c.moveTo(x,330);c.stroke();
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;rec.s.forEach(s=>s.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}));const sc=Math.min(590/Math.max(60,x1-x0),560/Math.max(60,y1-y0)),ox=w/2-(x0+x1)/2*sc,oy=450-(y0+y1)/2*sc;
    glow(c,w/2,450,430,'#ff5a7a',.22);const tones=meta.rank==='Gilded'?[3,2,1,0]:[3,2,0,0],k0=4-rec.s.length;rec.s.forEach((s,i)=>{const q=s.map(p=>[ox+p[0]*sc,oy+p[1]*sc]),lastOne=i===rec.s.length-1;c.globalAlpha=lastOne?1:.5+.12*i;ribbon(c,q,lastOne?17:10+i*2,t,tones[i+k0]);c.globalAlpha=1});
    const L=rec.s[rec.s.length-1],e=L[L.length-1],ex=ox+e[0]*sc,ey=oy+e[1]*sc;glow(c,ex,ey,40+6*Math.sin(t*3),'#fff0f4',.8);for(let i=0;i<6;i++){const s=rec.s[i%rec.s.length],p=s[Math.floor((hsh(i)+t*.03)%1*(s.length-1))];glow(c,ox+p[0]*sc,oy+p[1]*sc,22,'#ffd0dc',.7)}}});
})();

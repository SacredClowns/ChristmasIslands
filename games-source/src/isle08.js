/* ================= VIII · AURORA POINT · conduct ================= */
(()=>{
const NC=48,GRN='#5dffb0',VIO='#b08cff',PNK='#ff7ae0';
function point(c,t,hz,sc=1){c.fillStyle='#04060c';c.beginPath();c.moveTo(-2400,hz+900);c.lineTo(-2400,hz+60);for(let i=0;i<=40;i++){const u=i/40,x=(-520+u*1040)*sc;c.lineTo(x,hz+60-Math.exp(-Math.pow((u-.5)/.22,2))*92*sc-nz(u*9)*14*sc)}c.lineTo(2400,hz+60);c.lineTo(2400,hz+900);c.fill();
  const lx=120*sc,ly=hz-30*sc;c.fillStyle='#0a0d18';c.beginPath();c.moveTo(lx-10*sc,ly);c.lineTo(lx-6*sc,ly-76*sc);c.lineTo(lx+6*sc,ly-76*sc);c.lineTo(lx+10*sc,ly);c.fill();c.fillRect(lx-9*sc,ly-88*sc,18*sc,12*sc);const an=t*.8;c.save();c.translate(lx,ly-82*sc);c.rotate(Math.sin(an)*.9-.2);const gr=c.createLinearGradient(0,0,-420*sc,0);gr.addColorStop(0,'rgba(255,240,190,.5)');gr.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.lineTo(-420*sc,-34*sc);c.lineTo(-420*sc,34*sc);c.fill();c.restore();glow(c,lx,ly-82*sc,30*sc,'#fff0c0',1)}
const demoA=sd=>{const a=[],b=[];for(let i=0;i<NC;i++){a.push(Math.round(cl(.25+nz(i*.21+sd)*.9)*100)/100);b.push(Math.round(cl(nz(i*.17+sd*2+9)*1.2-.2)*100)/100)}const p=[];for(let i=0;i<70;i++)p.push([Math.round(380*Math.sin(i*.19+sd)),Math.round(-190+120*Math.sin(i*.31+sd*2))]);return{a,b,p}};

function make3(E,I){const S=K3(E,{sky:I.pal.sky,moon:[-.75,.2,-.62],moonc:'#dffcf0',bloom:1,thresh:.8}),T=S.T,sc=S.scene,r=RNG(E.seed),sd=E.seed%347,ZC=-900,WC=1700,V=new T.Vector3(),tg=new T.Vector3(0,300,ZC);
  const H=(x,z)=>6.5*Math.exp(-(x*x/3200+(z-58)*(z-58)/520))+2*(nz2(x*.07+sd,z*.07)-.5)*Math.exp(-(x*x/5000+(z-58)*(z-58)/900))-1.5;
  S.land(H,{size:220,seg:70,rock:'#0e2a34',shore:'#06161c',line:3});for(let k=0;k<16;k++){const x=(r()-.5)*120,z=44+r()*26,y=H(x,z);if(y>1.5&&Math.abs(x)>9)S.pine(x,y,z,4+r()*5)}
  const dark=new T.MeshBasicMaterial({color:'#04121a',fog:false});for(let k=0;k<7;k++){const m=S.add(new T.ConeGeometry(130+r()*120,50+r()*70,5+Math.floor(r()*3)),dark,-760+k*250+(r()-.5)*90,18,-690-r()*120);m.rotation.y=r()*3}
  /* the conductor on the point */
  const fig=new T.Group();fig.position.set(0,H(0,56)-.2,56);sc.add(fig);S.add(new T.ConeGeometry(1.2,3.6,7),S.mat('#1c3a4a'),0,1.8,0,fig);S.add(new T.SphereGeometry(.62,8,6),S.mat('#f0cfae'),0,4,0,fig);const arm=S.add(new T.CylinderGeometry(.14,.14,2.4,5),S.mat('#1c3a4a'),.9,3.6,0,fig);const wand=S.orb('#bfffe8',.14,0,0,0,fig);
  /* the aurora: two curtains fed by one energy texture */
  const en=[new Float32Array(NC),new Float32Array(NC)],data=new Uint8Array(NC*4),tex=new T.DataTexture(data,NC,1,T.RGBAFormat);tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  const mk=(off,z,sc2)=>{const u={en:{value:tex},t:{value:0},off:{value:off},boost:{value:0},ca:{value:new T.Color(GRN)},cb:{value:new T.Color(VIO)},cc:{value:new T.Color(PNK)}},m=new T.Mesh(new T.PlaneGeometry(WC,470,96,1),new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,
      vertexShader:'uniform float t,off;varying vec2 u;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*.006+t*.21+off)*130.+sin(p.x*.017-t*.13)*40.;p.y+=sin(p.x*.011+t*.3+off)*26.*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader:'uniform sampler2D en;uniform float t,off,boost;uniform vec3 ca,cb,cc;varying vec2 u;void main(){float x=u.x+sin(u.y*5.+t*.7+off)*.006;vec4 e=texture2D(en,vec2(clamp(x+off*.013,0.,1.),.5));float ray=.55+.45*sin(x*140.+sin(x*23.+t*.5)*4.+off*9.);ray*=.75+.25*sin(x*410.+t*1.3);float w=clamp(1.-u.y,0.,1.);float v=pow(w,1.5)*smoothstep(0.,.05,u.y);float ed=smoothstep(0.,.06,u.x)*smoothstep(1.,.94,u.x);vec3 col=ca*e.r*(v+.3*pow(w,6.))+cb*e.g*pow(w,.8)*smoothstep(0.,.25,u.y)*.9+cc*boost*v;gl_FragColor=vec4(col*ray*ed*1.5,1.);}'}));m.position.set(0,345,z);m.scale.setScalar(sc2);m.frustumCulled=false;sc.add(m);return u},cur=[mk(0,ZC,1),mk(1.7,ZC-260,1.25)];
  const path=[];let ph=r()*6,acc=0,pT=0,barT=1.5,dir=1,sw=null,crest=0,th=0,sway=E.seed%5,inR=false;
  const mn=a=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i];return s/a.length},raise=(k,c,v)=>{for(let j=-3;j<=3;j++){const i=c+j;if(i>=0&&i<NC)en[k][i]=Math.min(1,en[k][i]+v*Math.exp(-j*j/4))}};
  return{gl:true,resize(){S.size()},dispose(){S.dispose()},
    act(n){acc=0;if(n===3){barT=1.2;sw=null}},
    update(dt){const a=E.act,t=E.t,hp=S.hit('z',ZC),c=hp?cl(Math.round((hp.x+WC/2)/WC*(NC-1)),0,NC-1):-1;S.fall(1);pT-=dt;if(P.down&&pT<=0){pT=.14;path.push([Math.round(P.x),Math.round(P.y)]);if(path.length>200)path.shift()}inR=false;
      if(a<2){tg.set(Math.sin(t*.5+ph)*540,290+Math.sin(t*.83+ph)*105,ZC);const q=S.P2(tg);inR=P.down&&Math.hypot(q[0]-P.x,q[1]-P.y)<150;if(inR&&c>=0){raise(a,c,dt*1.6);E.gain(dt/13);acc+=dt;if(acc>.75){acc=0;E.hit(70,q[0],q[1]-60);A.note(c%9+(a?3:0),.35)}}}
      if(a===2){tg.set(Math.sin(t*.23+ph)*300,310+Math.sin(t*.31)*60,ZC);const q=S.P2(tg);inR=P.down&&Math.hypot(q[0]-P.x,q[1]-P.y)<125;th-=dt;if(th<=0){th=1.6+Math.random()*2;E.kick(9);A.noise(1.6,.16,90,.4);crest=.5}
        for(let i=0;i<NC;i++){if(inR){en[0][i]=Math.min(1,en[0][i]+dt*.16*(.5+nz(i*.3+t)));en[1][i]=Math.min(1,en[1][i]+dt*.14*(.5+nz(i*.23+t*.7+9)))}else{en[0][i]*=Math.exp(-dt*.07);en[1][i]*=Math.exp(-dt*.07)}}
        if(inR){E.gain(dt/15);acc+=dt;if(acc>1){acc=0;E.hit(90,q[0],q[1]-60,'steady');A.note(Math.floor(t)%7,.4)}}}
      if(a===3){barT-=dt;if(barT<=0){barT=2;dir=-dir;sw={dir,x0:null,done:0}}if(sw){if(P.hit)sw.x0=P.x;if(P.up)sw.x0=null;if(P.down&&sw.x0!=null&&!sw.done&&(P.x-sw.x0)*sw.dir>E.hw*.95){sw.done=1;crest=1;E.hit(260,0,-120,'sweep');for(let i=0;i<5;i++)A.note(i*2+(dir>0?0:1),.5,i*.07);E.gain(1/8);for(let i=0;i<NC;i++){en[0][i]=Math.min(1,en[0][i]+.2);en[1][i]=Math.min(1,en[1][i]+.2)}}}}},
    draw(g){const dt=E.dt,t=E.t,play=E.mode==='play',a=E.act,k=E.W<E.H?1.25:1;crest=Math.max(0,crest-dt*.7);const idle=play?.16:.35;
      for(let i=0;i<NC;i++){data[i*4]=cl(en[0][i]+idle*nz(i*.21+t*.1))*255;data[i*4+1]=cl(en[1][i]+idle*.7*nz(i*.17+9+t*.08))*255;data[i*4+3]=255}tex.needsUpdate=true;cur.forEach(u=>{u.t.value=t;u.boost.value=crest});
      const m0=mn(en[0])+idle*.4,m1=mn(en[1])+idle*.3;S.sea.uTint.value.setRGB(.1*m0+.3*m1+.5*crest,.75*m0+.2*m1+.2*crest,.5*m0+.6*m1+.45*crest);arm.rotation.z=-.9+Math.sin(t*2)*.25*(P.down?1:.3);wand.position.set(1.9,4.7+Math.sin(t*2)*.3,0);
      S.cam.position.set(Math.sin(t*.09+sway)*7+(E.par||0)*3,13,82*k);S.cam.lookAt(0,168,ZC);S.render(t,dt);if(!play)return;const q=S.P2(tg);
      if(a<2){const c=a?VIO:GRN;g.strokeStyle=c;g.lineWidth=3;g.globalAlpha=inR?.95:.5;g.beginPath();g.arc(q[0],q[1],150,0,TAU);g.stroke();g.globalAlpha=1;glow(g,q[0],q[1],inR?130:80,c,inR?.8:.5);if(P.down)glow(g,P.x,P.y,60,'#ffffff',.5)}
      if(a===2){g.strokeStyle=inR?'#bfffe8':'#ffffff';g.lineWidth=inR?5:3;g.beginPath();g.arc(q[0]+(Math.random()-.5)*6,q[1]+(Math.random()-.5)*6,125,0,TAU);g.stroke();glow(g,q[0],q[1],110,inR?GRN:'#ffffff',inR?.5:.2)}
      if(a===3&&sw){const u=sw.x0!=null&&P.down?cl((P.x-sw.x0)*sw.dir/(E.hw*.95)):0,x0=-sw.dir*E.hw*.7,x1=sw.dir*E.hw*.7,y=-E.hh*.3;g.lineCap='round';g.lineWidth=6;g.strokeStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();
        g.strokeStyle=sw.done?GRN:PNK;g.beginPath();g.moveTo(x0,y);g.lineTo(lerp(x0,x1,sw.done?1:u),y);g.stroke();g.beginPath();g.moveTo(x1,y);g.lineTo(x1-sw.dir*34,y-22);g.moveTo(x1,y);g.lineTo(x1-sw.dir*34,y+22);g.stroke();if(!sw.done)glow(g,lerp(x0,x1,(2-barT)/2),y,46,PNK,.7)}},
    rec(){const ok=mn(en[0])+mn(en[1])>.3,d=demoA(E.seed%89),f=a=>Array.from(a).map(v=>Math.round(v*100)/100);return{a:ok?f(en[0]):d.a,b:ok?f(en[1]):d.b,p:path.length>12?path.slice(-70):d.p}}}}
ISLES.push({n:'Aurora Point',c:'#7affd2',verb:'Conduct',lede:'Where the northern lights come down to touch the water. Tonight they follow your hand.',keep:'A living aurora, shaped by your hands.',
  acts:[{t:'The First Curtain',h:'Follow the light across the sky. Where you conduct, the aurora rises.'},{t:'A Second Colour',h:'The light changes colour. Stay with it to raise the violet.'},{t:'The Storm',h:'Hold your hand steady inside the ring while the sky shakes.'},{t:'Crescendo',h:'Great sweeps, one to a bar. Give it everything.'}],
  pal:{sky:['#010208','#04101c','#0a2a34'],sea:['#082028','#02060a'],hz:300,stars:320,far:'#030a10',shim:'#7affd2'},mu:{root:59,bpm:90,minor:true},
  make(E){return window.CI3&&CI3.ok()?make3(E,this):this.make2(E)},
  make2(E){const en=[new Float32Array(NC),new Float32Array(NC)],path=[],trail=[];let inT=0,outT=0,tick=0,steady=0,phr=0,knock=2,gx=0,gy=-170,gc=0,shake=0,lastP=0,beat0=E.now(),lastBar=-1;const spb=60/90,mean=a=>{let s=0;for(let i=0;i<NC;i++)s+=a[i];return s/NC};
    return{act(n){inT=outT=0;if(n===3){beat0=E.now()+1.5;A.sync(1.5);lastBar=-1}},
      update(dt){const a=E.act,t=E.t,hw=Math.min(E.hw*.9,520);shake=Math.max(0,shake-dt*2);
        if(a===0){gx=hw*.8*Math.sin(t*.5);gy=-170+110*Math.sin(t*.83+1);gc=0}
        if(a===1){gx=hw*.84*Math.sin(t*.62+1);gy=-180+130*Math.sin(t*1.07);gc=Math.floor(t/3.6)%2?0:1}
        if(a===2){gx=170*Math.sin(t*.31)+(nz(t*1.3)-.5)*150;gy=-150+70*Math.sin(t*.23)+(nz(t*1.1+50)-.5)*120;gc=Math.floor(t/5)%2;knock-=dt;if(knock<=0){knock=2.2+Math.random()*1.5;shake=1;A.noise(1.2,.16,300,.5);const c0=Math.floor(Math.random()*NC);for(let i=0;i<NC;i++){const f=.3*Math.exp(-Math.pow((i-c0)/8,2));en[0][i]=Math.max(0,en[0][i]-f);en[1][i]=Math.max(0,en[1][i]-f)}}}
        if(a===3){const b=(E.now()-beat0)/spb,bar=Math.floor(b/3);gx=hw*.9*Math.sin(b*Math.PI/3);gy=-210-90*Math.cos(b*Math.PI*2/3)+60;gc=((bar%2)+2)%2;if(bar!==lastBar&&b>0){lastBar=bar;if(inT>.2){E.hit(160,P.x,P.y-50,'flare');E.puff(P.x,P.y,30,gc?VIO:GRN,{sp:340,life:1.3});A.bell(A.deg(bar%7)+12,.6)}}}
        const d=Math.hypot(P.x-gx,P.y-gy),R=a===2?84:100,ins=d<R&&(a!==2||P.sp<420);
        if(ins){inT+=dt;outT=0;tick+=dt;const ci=(P.x/(Math.min(E.hw*.95,560))*.5+.5)*(NC-1),e=en[gc];for(let i=0;i<NC;i++)e[i]=Math.min(1,e[i]+dt*(a===3?1.6:1.25)*Math.exp(-Math.pow((i-ci)/3.4,2)));if(a===3){const e2=en[1-gc];for(let i=0;i<NC;i++)e2[i]=Math.min(1,e2[i]+dt*.5*Math.exp(-Math.pow((i-ci)/5,2)))}
          if(tick>.55){tick=0;E.hit(40);A.note(Math.round(cl(1-(P.y+420)/500)*9),.3)}if(a===2)steady+=dt;if(a===3)phr+=dt}
        else{inT=0;outT+=dt;if(outT>2.2){outT=0;E.miss(gx,gy-110,a===2?'unsteady':'lost the phrase')}}
        const dec=a===2&&!ins?.05:.011;for(const e of en)for(let i=0;i<NC;i++)e[i]=Math.max(0,e[i]-dt*dec);
        if(a===0)E.set(mean(en[0])/.5);if(a===1)E.set(mean(en[1])/.45);if(a===2)E.set(steady/19);if(a===3)E.set(phr/22);
        if(P.sp>20||P.down){trail.push([P.x,P.y,1]);if(trail.length>40)trail.shift()}for(const q of trail)q[2]-=dt*1.2;
        if(t-lastP>.9&&ins){lastP=t;path.push([Math.round(P.x),Math.round(P.y)]);if(path.length>90)path.splice(0,1)}},
      draw(g){const hw=E.hw,t=E.t,x0=-Math.min(hw*.95,560),x1=-x0,sx=shake?(Math.random()-.5)*14*shake:0;g.save();g.translate(sx,0);
        curtain(g,x0,x1,-10,300,GRN,t,1,.1,40);curtain(g,x0,x1,-10,470,GRN,t,1,.75,NC,en[0]);curtain(g,x0,x1,-70,420,VIO,t*.9,4,.7,NC,en[1]);
        g.save();g.translate(0,600);g.scale(1,-1);g.beginPath();g.rect(-hw,-E.hh,hw*2,E.hh+300);g.clip();curtain(g,x0,x1,-10,470,GRN,t,1,.22,NC,en[0]);curtain(g,x0,x1,-70,420,VIO,t*.9,4,.2,NC,en[1]);g.restore();g.restore();
        point(g,t,300);g.strokeStyle='#04060c';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-40,246);g.lineTo(-40,216);g.moveTo(-40,224);g.lineTo(-40+cl(P.x+40,-160,160)*.12,224+cl(P.y-224,-200,0)*.1);g.stroke();g.fillStyle='#04060c';g.beginPath();g.arc(-40,208,7,0,TAU);g.fill();
        const col=gc?VIO:GRN,R=E.act===2?84:100,ins=Math.hypot(P.x-gx,P.y-gy)<R;if(E.mode==='play'){glow(g,gx,gy,R*1.5,col,.45);glow(g,gx,gy,22,'#ffffff',.9);g.strokeStyle=ins?'#ffffff':col;g.globalAlpha=ins?.9:.55;g.lineWidth=ins?3:2;g.setLineDash(E.act===2?[]:[8,10]);g.lineDashOffset=-t*30;g.beginPath();g.arc(gx,gy,R,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1}
        for(const q of trail)if(q[2]>0)glow(g,q[0],q[1],16*q[2]+4,col,q[2]*.7);glow(g,P.x,P.y,ins?46:28,'#fff6d8',.9);
        if(E.act===2){g.fillStyle='rgba(6,9,24,.6)';rr(g,-130,-330,260,10,5);g.fill();g.fillStyle='#7affd2';rr(g,-128,-328,256*cl(steady/19),6,3);g.fill()}},
      rec(){const ok=mean(en[0])+mean(en[1])>.3,d=demoA(E.seed%89);return{a:ok?q2(Array.from(en[0])):d.a,b:ok?q2(Array.from(en[1])):d.b,p:path.length>12?path.slice(-70):d.p}}}},
  demo(r){const s=(r()*1e9)|0;return Object.assign(demoA(s%89),{seed:s})},
  title(rec,r){const m=a=>a.reduce((x,y)=>x+y,0)/a.length,g2=m(rec.a),v=m(rec.b);return pick(r,['Nocturne','Hymn','Overture','Vespers','Reverie'])+' in '+(v>g2*1.15?'Violet':g2>v*1.6?'Green':'Green and Violet')+', '+rec.p.length+' Measures'},
  piece(c,w,h,rec,t,meta){const hz=640;pSky(c,w,h,this.pal,rec.seed,t,hz,{stars:240});curtain(c,10,w-10,430,470,GRN,t,1,.8,NC,rec.a);curtain(c,10,w-10,370,420,VIO,t*.9,4,.75,NC,rec.b);if(meta.rank==='Gilded')curtain(c,10,w-10,300,300,PNK,t*1.1,7,.35,NC,rec.b);
    c.save();c.translate(0,hz*2);c.scale(1,-1);c.beginPath();c.rect(0,hz,w,400);c.clip();curtain(c,10,w-10,430,470,GRN,t,1,.25,NC,rec.a);curtain(c,10,w-10,370,420,VIO,t*.9,4,.22,NC,rec.b);c.restore();
    c.strokeStyle='rgba(243,220,154,.5)';c.lineWidth=1.2;c.beginPath();rec.p.forEach((q,i)=>{const x=w/2+q[0]*.56,y=330+q[1]*.6;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();rec.p.forEach((q,i)=>{if(i%4===0)glow(c,w/2+q[0]*.56,330+q[1]*.6,9+4*Math.sin(t*2+i),'#fff0c0',.8)});
    c.save();c.translate(w/2,0);point(c,t,hz,.72);c.restore()}});
})();

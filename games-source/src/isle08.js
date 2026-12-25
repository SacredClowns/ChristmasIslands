/* ================= VIII · AURORA POINT · conduct ================= */
(()=>{
const NC=48,GRN='#5dffb0',VIO='#b08cff',PNK='#ff7ae0';
function point(c,t,hz,sc=1){c.fillStyle='#04060c';c.beginPath();c.moveTo(-2400,hz+900);c.lineTo(-2400,hz+60);for(let i=0;i<=40;i++){const u=i/40,x=(-520+u*1040)*sc;c.lineTo(x,hz+60-Math.exp(-Math.pow((u-.5)/.22,2))*92*sc-nz(u*9)*14*sc)}c.lineTo(2400,hz+60);c.lineTo(2400,hz+900);c.fill();
  const lx=120*sc,ly=hz-30*sc;c.fillStyle='#0a0d18';c.beginPath();c.moveTo(lx-10*sc,ly);c.lineTo(lx-6*sc,ly-76*sc);c.lineTo(lx+6*sc,ly-76*sc);c.lineTo(lx+10*sc,ly);c.fill();c.fillRect(lx-9*sc,ly-88*sc,18*sc,12*sc);const an=t*.8;c.save();c.translate(lx,ly-82*sc);c.rotate(Math.sin(an)*.9-.2);const gr=c.createLinearGradient(0,0,-420*sc,0);gr.addColorStop(0,'rgba(255,240,190,.5)');gr.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.lineTo(-420*sc,-34*sc);c.lineTo(-420*sc,34*sc);c.fill();c.restore();glow(c,lx,ly-82*sc,30*sc,'#fff0c0',1)}
const demoA=sd=>{const a=[],b=[];for(let i=0;i<NC;i++){a.push(Math.round(cl(.25+nz(i*.21+sd)*.9)*100)/100);b.push(Math.round(cl(nz(i*.17+sd*2+9)*1.2-.2)*100)/100)}const p=[];for(let i=0;i<70;i++)p.push([Math.round(380*Math.sin(i*.19+sd)),Math.round(-190+120*Math.sin(i*.31+sd*2))]);return{a,b,p}};

ISLES.push({n:'Aurora Point',c:'#7affd2',verb:'Conduct',lede:'Where the northern lights come down to touch the water. Tonight they follow your hand.',keep:'Your living aurora, the curtains exactly as you raised them, mirrored in the black water.',
  acts:[{t:'The First Curtain',h:'Follow the light across the sky. Where you conduct, the aurora rises.'},{t:'A Second Colour',h:'The star walks a triangle in time with the music. Land on each beat to raise the violet.'},{t:'The Storm',h:'The star shudders in the storm. Keep your finger inside the ring and the rose curtain holds.'},{t:'Crescendo',h:'Great sweeps, one to a bar. Give it everything.'}],
  pal:{sky:['#010208','#04101c','#0a2a34'],sea:['#082028','#02060a'],hz:300,stars:320,far:'#030a10',shim:'#7affd2'},mu:{root:59,bpm:90,minor:true},
  make(E){const en=[new Float32Array(NC),new Float32Array(NC)],path=[],trail=[];let inT=0,outT=0,tick=0,steady=0,phr=0,knock=2,gx=0,gy=-170,gc=0,shake=0,lastP=0,beat0=E.now(),lastBar=-1;const spb=60/90,mean=a=>{let s=0;for(let i=0;i<NC;i++)s+=a[i];return s/NC};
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
  piece(c,w,h,rec,t,meta){const hz=640;pSky(c,w,h,this.pal,rec.seed,t,hz,{stars:240});curtain(c,10,w-10,430,470,GRN,t,1,.8,NC,rec.a);curtain(c,10,w-10,370,420,VIO,t*.9,4,.75,NC,rec.b);if(/Gilded|Starlit/.test(meta.rank))curtain(c,10,w-10,300,300,PNK,t*1.1,7,.35,NC,rec.b);
    c.save();c.translate(0,hz*2);c.scale(1,-1);c.beginPath();c.rect(0,hz,w,400);c.clip();curtain(c,10,w-10,430,470,GRN,t,1,.25,NC,rec.a);curtain(c,10,w-10,370,420,VIO,t*.9,4,.22,NC,rec.b);c.restore();
    c.strokeStyle='rgba(243,220,154,.5)';c.lineWidth=1.2;c.beginPath();rec.p.forEach((q,i)=>{const x=w/2+q[0]*.56,y=330+q[1]*.6;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();rec.p.forEach((q,i)=>{if(i%4===0)glow(c,w/2+q[0]*.56,330+q[1]*.6,9+4*Math.sin(t*2+i),'#fff0c0',.8)});
    c.save();c.translate(w/2,0);point(c,t,hz,.72);c.restore()}});
gl3d(ISLES[ISLES.length-1],8);
})();

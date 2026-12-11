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

ISLES.push({n:'The Evergreen',c:'#7dff9a',verb:'Grow',lede:'The tallest tree in the world starts as a seed in the snow. It grows the way you choose.',keep:'The tree you grew, its boughs where you chose them, dressed and lit on the hill.',
  acts:[{t:'Plant and Water',h:'Hold above the sapling to rain on it. The wind carries the rain, so lead it.'},{t:'Choose the Branches',h:'Buds open along the trunk. Tap the ones you want to grow.'},{t:'The Storm',h:'Snow piles on the boughs. Swipe across a heavy bough to shake it off before it breaks.'},{t:'Dress the Tree',h:'Drag along each bough to string the lights. Then tap the top to crown it.'}],
  pal:{sky:['#02040c','#0a2030','#1a4a48'],sea:['#0e2a38','#03070c'],hz:300,moon:[-320,-340,30],far:'#06141c',shim:'#7dff9a'},mu:{root:67,bpm:96},
  make(E){const T={ht:0,lean:0,br:[],star:0,snow:0},drops=[],buds=[];let wind=0,budT=0,snowT=0,cleared=0,slots=0,lit=0,gust=0,lastG=0;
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
    if(/Gilded|Starlit/.test(meta.rank)){const[tx,ty]=trunkAt(rec,1);glow(c,tx,ty-30,160,'#f3dc9a',.5)}E.snow(90,.3,.8,c,400,520,t);c.restore()}});
gl3d(ISLES[ISLES.length-1],6);
})();

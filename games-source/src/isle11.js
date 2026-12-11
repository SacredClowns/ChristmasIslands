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

ISLES.push({n:'Chimney Row',c:'#ff8fa8',verb:'Deliver',lede:'One street, one night, and a skiff full of parcels. Every chimney is asleep and waiting.',keep:'The street at midnight, every window lit where your parcels landed, coloured smoke rising from each chimney.',
  acts:[{t:'First Deliveries',h:'Hold and slide up or down to fly. Let go to drop a parcel into a glowing chimney.'},{t:'Crosswind',h:'The wind carries your parcels. Watch the dotted line and lead the drop.'},{t:'Chimney Smoke',h:'A smoking chimney spits the parcel back. Wait for the gap.'},{t:'The Long Street',h:'Faster now. Gold chimneys count double. No more dotted line.'}],
  pal:{sky:['#02030c','#101440','#3a2858'],sea:['#141440','#05060f'],hz:300,moon:[250,-320,54],moonc:'#fff0d8',far:'#0a0c28',shim:'#ffc8d8'},mu:{root:67,bpm:116},
  make(E){const SX=-250,hs=[],gifts=[],done=[];let sy=-240,nx=0,v=190,wind=0,windT=0,cool=0,del=0,need=8,flash=0;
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
    for(const[row,y0,sc]of[[back,620,.58],[front,790,.78]]){let tw=0;row.forEach(q=>tw+=q[0]+14);c.save();c.translate(w/2-tw*sc/2,y0);c.scale(sc,sc);c.translate(0,-GY);c.fillStyle='#e9f0fc';c.fillRect(-300,GY-4,tw+600,60);let x=0;row.forEach((q,i)=>{const[cx,ct]=house(c,x,q,t,q[3]?.6:0,/Gilded|Starlit/.test(meta.rank)&&i%3===0);if(q[3]){c.strokeStyle='rgba(243,220,154,.35)';c.lineWidth=1.5/sc;c.setLineDash([4/sc,6/sc]);c.beginPath();c.moveTo(cx,ct-8);c.quadraticCurveTo(cx-40,ct-120,cx-110,ct-190);c.stroke();c.setLineDash([])}x+=q[0]+14});c.restore();
      const gr=c.createLinearGradient(0,y0-4,0,y0+60);gr.addColorStop(0,'rgba(233,240,252,.0)');gr.addColorStop(1,'rgba(10,14,40,.85)');c.fillStyle=gr;c.fillRect(0,y0-4,w,70)}
    E.snow(100,.4,.8,c,360,480,t+50);c.save();c.translate(w/2,h/2);E.snow(90,.4,.8,c,360,480,t);c.restore()}});
gl3d(ISLES[ISLES.length-1],11);
})();

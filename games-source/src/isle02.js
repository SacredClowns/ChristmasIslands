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

/* the 3D stage ships as its own file next to the island pages, fetched only when this island is visited */
const BELL_SRC=/\/islands\/\d+(\/|\/index\.html)?$/.test(location.pathname)?'../bell3d.js':/\/islands\//.test(location.pathname)?'bell3d.js':'islands/bell3d.js';
let bellP=null;function loadBell(){if(bellP)return bellP;bellP=new Promise(res=>{if(window.BELL3D)return res();const s=document.createElement('script');s.src=BELL_SRC+'?v=@@BELLV@@';s.async=true;s.onload=()=>res();s.onerror=()=>res();document.head.appendChild(s)});return bellP}
if(+window.CI_ISLAND===2||location.hash==='#isle-2')loadBell();
function make2d(E){const spb=60/104,bells=[0,1,2,3,4].map(i=>({x:-336+i*168,y:-176,s:68-i*5,ang:0,v:0,lit:0}));bells.push({x:0,y:40,s:112,ang:0,v:0,lit:0,great:1,show:0});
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
      rec(){return{h:hits.length>=10?hits.slice(0,150):demoH(RNG(E.seed))}}}}
ISLES.push({n:'Bell Tower Isle',c:'#ffd27a',verb:'Play',lede:'Tonight the bell tower is a stage and the whole harbor is the crowd. Four carols, four lanes, one Great Bell.',keep:'A gold record pressed from the set you played.',
  acts:[{t:'Soundcheck',h:'Jingle Bells. Tap each lane as its bell lands in the ring.'},{t:'Deck the Belfry',h:'Deck the Halls, loud. Silver runs charge Starlight. Chords need two thumbs.'},{t:'Hark',h:'Carol of the Bells. Hold the long bells. Ring the Great Bell for Starlight.'},{t:'The Encore',h:'Joy to the World. The whole harbor sings. Bring it home.'}],
  pal:{sky:['#03040e','#141a48','#3a3470'],sea:['#141c4a','#04060f'],hz:300,moon:[0,-60,58],moonc:'#fff0c8',far:'#0b0f2c',shim:'#ffd9a0',stars:260},mu:{root:62,bpm:104,own:1},
  gl:()=>!!(E.G&&E.G.is3d),
  make(E){const P={is3d:false,inner:null,pend:null};
    const use=()=>{if(P.inner)return;if(window.BELL3D&&window.BELL3D.ok){try{P.inner=window.BELL3D.make(E,{A,cv,hud,glow:E.glow});P.inner.proxy=P;P.is3d=true}catch(e){console.error('bell3d',e);P.inner=null}}
      if(!P.inner){P.inner=make2d(E);P.is3d=false}if(P.pend!=null)P.inner.act(P.pend)};
    if(window.BELL3D)use();else{loadBell().then(()=>{if(E.G===P)use()});setTimeout(()=>{if(!P.inner&&E.G===P)use()},9000)}
    P.act=n=>{if(P.inner)P.inner.act(n);else P.pend=n};P.update=dt=>{if(P.inner)P.inner.update(dt)};
    P.draw=g=>{if(P.inner)return P.inner.draw(g);g.font="italic 500 34px 'Cormorant Garamond',Georgia,serif";g.textAlign='center';g.fillStyle='rgba(255,243,200,'+(.5+.4*Math.sin(E.t*3))+')';g.fillText('Tuning the bells…',0,0)};
    P.rec=()=>P.inner?P.inner.rec():{h:demoH(RNG(E.seed))};P.music=(n,dt,spb)=>{if(P.inner&&P.inner.music)P.inner.music(n,dt,spb)};
    return P},
  demo(r){return bellDemo(r)},
  title(rec,r){const R=bellRec(rec),s=R.s,A1=['Midnight','Lantern','Gilded','Starlit','Harbor','Belfry','Snowfall','Candlelit','Northern','Silver','Ember','Winterlight'],B1=['Encore','Peal','Carillon','Sessions','Revival','Anthem','Overture','Serenade','Vigil','Chorus'];
    const a=pick(r,A1),b=pick(r,B1),k=Math.floor(r()*5);if(s.acc>=.97&&s.streak>=120)return'The '+a+' '+b+', Unbroken';
    return k===0?'The '+a+' '+b:k===1?a+' '+b+', Live':k===2?b+' for the '+pick(r,['Harbor','Tower','Lanterns','North Star','Whole Sea']):k===3?'Live at the '+a+' Belfry':'Four Carols Loud · '+a},
  piece(c,w,h,rec,t,meta){const R=bellRec(rec),s=R.s,cx=w/2,cy=404,RR=262,rank=meta.rank,gold=rank==='Gilded'||rank==='Starlit',silver=rank==='Silver',spin=t*.32,LC=['#ff4d6a','#ffc94a','#46e08a','#5cc8ff'];
    pSky(c,w,h,this.pal,rec.seed,t,h,{stars:130});
    c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=w*(.1+i*.2),a=.05+.03*Math.sin(t*.7+i*1.7);const gr=c.createLinearGradient(x,0,cx,cy);gr.addColorStop(0,'rgba(255,220,150,'+a+')');gr.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=gr;c.beginPath();c.moveTo(x-30,0);c.lineTo(x+30,0);c.lineTo(cx+90,cy);c.lineTo(cx-90,cy);c.fill()}c.globalCompositeOperation='source-over';
    c.strokeStyle='#0a0c20';c.lineWidth=60;c.beginPath();c.moveTo(14,h+40);c.lineTo(14,300);c.quadraticCurveTo(14,14,cx,14);c.quadraticCurveTo(w-14,14,w-14,300);c.lineTo(w-14,h+40);c.stroke();
    c.strokeStyle='rgba(243,220,154,.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(52,h);c.lineTo(52,300);c.quadraticCurveTo(52,52,cx,52);c.quadraticCurveTo(w-52,52,w-52,300);c.lineTo(w-52,h);c.stroke();
    c.textAlign='center';c.font='600 12px Cinzel,Georgia,serif';c.fillStyle='rgba(243,220,154,.85)';try{c.letterSpacing='4px'}catch(e){}c.fillText('LIVE AT THE BELL TOWER · THE SETLIST',cx,96);try{c.letterSpacing='0px'}catch(e){}
    c.font="italic 500 19px 'Cormorant Garamond',Georgia,serif";c.fillStyle='rgba(255,246,222,.92)';c.fillText('I Jingle Bells  ·  II Deck the Halls  ·  III Carol of the Bells  ·  IV Joy to the World',cx,120,w-130);
    // the disc
    glow(c,cx,cy,RR*1.5,gold?'#ffcf70':silver?'#cfe0ff':'#5aa8ff',.32);c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(cx+10,cy+16,RR,RR*.98,0,0,TAU);c.fill();
    let gr=c.createRadialGradient(cx-RR*.3,cy-RR*.35,10,cx,cy,RR);if(gold){gr.addColorStop(0,'#fff1c0');gr.addColorStop(.45,'#d9a948');gr.addColorStop(1,'#6e4d14')}else if(silver){gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,'#aeb9cc');gr.addColorStop(1,'#4a5266')}else{gr.addColorStop(0,'#2a3150');gr.addColorStop(.5,'#10142a');gr.addColorStop(1,'#05060e')}
    c.fillStyle=gr;c.beginPath();c.arc(cx,cy,RR,0,TAU);c.fill();
    for(let r=100;r<RR-4;r+=2.3){c.strokeStyle=gold||silver?'rgba(40,24,0,'+(.07+.06*((r*7|0)%3===0))+')':'rgba(160,200,255,'+(.04+.04*((r*7|0)%3===0))+')';c.lineWidth=1;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke()}
    const acts=[[],[],[],[]];R.q.forEach(x=>acts[x[0]&3].push(x));
    for(let a=0;a<4;a++){const ro=RR-12-a*40,ri=ro-32;c.strokeStyle=gold||silver?'rgba(255,250,230,.22)':'rgba(140,190,255,.14)';c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,ri-4,0,TAU);c.stroke();
      const L=acts[a],n=L.length||1,needle=-Math.PI*.22;L.forEach((x,i)=>{const ang=-Math.PI/2+i/n*TAU+spin,rr=ri+(x[1]+.5)/4*(ro-ri),px=cx+Math.cos(ang)*rr,py=cy+Math.sin(ang)*rr,dd=Math.abs(((ang-needle)%TAU+TAU*1.5)%TAU-Math.PI),pu=Math.exp(-Math.max(0,Math.PI-dd)*0)*0+Math.exp(-(Math.PI-dd)*12);
        if(x[2]===3){c.fillStyle=gold||silver?'rgba(40,30,20,.5)':'rgba(120,140,190,.35)';c.beginPath();c.arc(px,py,1.6,0,TAU);c.fill();return}
        const col=x[3]?'#dff4ff':LC[x[1]],sz=x[2]===0?3.2:x[2]===1?2.5:2;glow(c,px,py,sz*4+pu*16,col,(gold||silver?.55:.8)+pu);c.fillStyle=x[3]?'#ffffff':'#fffbe8';c.beginPath();c.arc(px,py,sz*.7,0,TAU);c.fill();
        if(x[3]&&i%3===0){c.strokeStyle='rgba(220,244,255,.8)';c.lineWidth=1;c.beginPath();c.moveTo(px-6,py);c.lineTo(px+6,py);c.moveTo(px,py-6);c.lineTo(px,py+6);c.stroke()}})}
    if(c.createConicGradient){const cg=c.createConicGradient(-.6,cx,cy);cg.addColorStop(0,'rgba(255,255,255,0)');cg.addColorStop(.07,'rgba(255,255,255,'+(gold||silver?.32:.14)+')');cg.addColorStop(.15,'rgba(255,255,255,0)');cg.addColorStop(.5,'rgba(255,255,255,0)');cg.addColorStop(.57,'rgba(255,255,255,'+(gold||silver?.22:.1)+')');cg.addColorStop(.65,'rgba(255,255,255,0)');cg.addColorStop(1,'rgba(255,255,255,0)');c.globalCompositeOperation='lighter';c.fillStyle=cg;c.beginPath();c.arc(cx,cy,RR,0,TAU);c.arc(cx,cy,96,0,TAU,true);c.fill();c.globalCompositeOperation='source-over'}
    c.strokeStyle=gold?'#fff0c0':silver?'#f4f8ff':'#6f8fd0';c.lineWidth=2;c.beginPath();c.arc(cx,cy,RR,0,TAU);c.stroke();
    // label
    c.save();c.translate(cx,cy);c.rotate(spin);gr=c.createRadialGradient(0,0,10,0,0,92);if(gold){gr.addColorStop(0,'#a3182e');gr.addColorStop(1,'#5a0a18')}else if(silver){gr.addColorStop(0,'#24345e');gr.addColorStop(1,'#101a36')}else{gr.addColorStop(0,'#e4f2ff');gr.addColorStop(1,'#9cc4ec')}
    c.fillStyle=gr;c.beginPath();c.arc(0,0,92,0,TAU);c.fill();c.strokeStyle=gold?'#f3dc9a':silver?'#cfd8ea':'#264a7a';c.lineWidth=1.5;c.beginPath();c.arc(0,0,86,0,TAU);c.stroke();
    const ink=gold?'#f3dc9a':silver?'#e8eef8':'#13284a';c.fillStyle=ink;c.textAlign='center';c.font='700 13px Cinzel,Georgia,serif';try{c.letterSpacing='3px'}catch(e){}c.fillText('BELL TOWER ISLE',0,-50);c.font='600 10px Cinzel,Georgia,serif';c.fillText('LIVE · 33⅓',0,66);try{c.letterSpacing='0px'}catch(e){}
    bellShape(c,0,-34,26,0,0,'#ffd27a');c.fillStyle='#04060f';c.beginPath();c.arc(0,0,6,0,TAU);c.fill();c.fillStyle=ink;c.font="italic 500 14px 'Cormorant Garamond',Georgia,serif";c.fillText(gold?'Gilded pressing':silver?'Silver pressing':'Frost pressing',0,40);c.restore();
    // tonearm
    const ax=w-96,ay=168,na=-Math.PI*.22,nr=RR-18-((t*4)%(RR-130)),nx=cx+Math.cos(na)*nr,ny=cy+Math.sin(na)*nr;c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=9;c.beginPath();c.moveTo(ax+6,ay+8);c.lineTo(nx+6,ny+8);c.stroke();
    const ag=c.createLinearGradient(ax,ay,nx,ny);ag.addColorStop(0,'#fff1c0');ag.addColorStop(.5,'#c8963a');ag.addColorStop(1,'#f8e3a0');c.strokeStyle=ag;c.lineWidth=6;c.beginPath();c.moveTo(ax,ay);c.lineTo(nx,ny);c.stroke();
    c.save();c.translate(nx,ny);c.rotate(Math.atan2(ny-ay,nx-ax));c.fillStyle='#e9c56a';c.fillRect(-4,-9,22,18);c.restore();glow(c,nx,ny,22,'#fff3c8',.5+.3*Math.sin(t*6));
    gr=c.createRadialGradient(ax-6,ay-6,2,ax,ay,26);gr.addColorStop(0,'#fff6d6');gr.addColorStop(1,'#8a6a2a');c.fillStyle=gr;c.beginPath();c.arc(ax,ay,24,0,TAU);c.fill();
    // stats
    c.font='600 12px Cinzel,Georgia,serif';c.fillStyle='rgba(239,230,207,.85)';try{c.letterSpacing='3px'}catch(e){}c.fillText('STREAK '+s.streak+'  ·  '+Math.round(s.acc*100)+'% CLEAN  ·  '+s.stars+' STARLIGHT'+(s.stars===1?'':'S')+'  ·  '+s.n+' BELLS',cx,706,w-110);try{c.letterSpacing='0px'}catch(e){}
    if(gold)for(let i=0;i<26;i++){const a=hsh(i)*TAU+t*.2,r=110+hsh(i+9)*(RR-120);glow(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,6+3*Math.sin(t*3+i),'#fff3c8',.35+.3*Math.sin(t*2.3+i*1.7))}}});
/* a piece record from any version: v2 packs each judged bell as one character */
function bellRec(rec){if(rec&&rec.q&&rec.s){const q=[];for(let i=0;i<rec.q.length;i++){const v=rec.q.charCodeAt(i)-256;q.push([v>>5&3,v>>3&3,v>>1&3,v&1])}return{q,s:rec.s}}const d=bellDemo(RNG((rec&&rec.seed)||7));return bellRec(d)}
function bellDemo(r){const N=[98,163,160,213],q=[];let ok=0,st=0,best=0,pf=0;for(let a=0;a<4;a++)for(let i=0;i<N[a];i++){const l=Math.floor(r()*4),m=r()<.06,qq=m?3:r()<.6?0:r()<.7?1:2;q.push(String.fromCharCode(256+a*32+l*8+qq*2+(r()<.12?1:0)));if(!m){ok++;st++;best=Math.max(best,st);if(!qq)pf++}else st=0}
  const n=q.length;return{seed:(r()*1e9)|0,v:2,q:q.join(''),s:{n,ok,acc:ok/n,perf:pf,streak:best,stars:1+Math.floor(r()*4),score:0}}}
})();

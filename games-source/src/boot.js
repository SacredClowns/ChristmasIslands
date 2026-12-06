/* ---------- boot ---------- */
ISLES.forEach((is,i)=>{is.i=i;is.seed=i+11});
resize();addEventListener('resize',resize);
$('#snd-chart').onclick=$('#snd-hud').onclick=()=>A.toggle();
$('#cd-go').onclick=()=>begin();$('#cd-back').onclick=$('#h-chart').onclick=$('#rv-chart').onclick=()=>leave();
$('#cd-piece').onclick=()=>{const k=ST.get()[E.isle.i];if(k)reveal(E.isle,k.rec,k.meta,false)};
$('#rv-wind').onclick=()=>HEIR.wind();$('#open-coll').onclick=()=>COLL.open();$('#co-back').onclick=()=>COLL.close();$('#co-wind').onclick=()=>HEIR.wind();
ROM.forEach((r,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=r;b.onclick=()=>COLL.sel(i);$('#co-isl').appendChild(b)});[['gilded','Gilded'],['silver','Silver'],['frost','Frost']].forEach(f=>{const b=document.createElement('button');b.className='chip';b.dataset.f=f[0];b.textContent=f[1];b.onclick=()=>{COLL.fin=f[0];COLL.sel(COLL.i)};$('#co-fin').appendChild(b)});
$('#gt-go').onclick=()=>{A.init();gate(false)};$('#gt-mute').onclick=()=>{if(A.on)A.toggle();gate(false)};if(!CFG.embed&&!CFG.island&&!/isle-/.test(location.hash))gate(true);
$('#h-skip').onclick=()=>{if(E.mode==='play'&&!E.ending){E.skipped=true;E.force=true;E.prog=1}};
/* press F, or tap the score three times, for a frame-rate readout */
let fpsTap=0,fpsT=0;$('#h-score').style.pointerEvents='auto';$('#h-score').addEventListener('click',()=>{const n=performance.now();fpsTap=n-fpsT<600?fpsTap+1:1;fpsT=n;if(fpsTap>=3){fpsTap=0;dispatchEvent(new KeyboardEvent('keydown',{key:'f'}))}});
addEventListener('keydown',e=>{if(e.key!=='f'&&e.key!=='F')return;let el=$('#fps');if(!el){el=document.createElement('div');el.id='fps';el.style.cssText='position:fixed;right:12px;bottom:56px;z-index:50;font:600 12px ui-monospace,monospace;color:#f3dc9a;background:rgba(4,6,15,.8);padding:5px 9px;border-radius:8px;pointer-events:none;max-width:80vw;text-align:right';document.body.appendChild(el);setInterval(()=>{if(el.hidden)return;const p=E.G&&E.G.gl&&E.S3?E.S3.perf():null;el.textContent=p?Math.round(1000/p.ms)+' fps · quality '+['full','medium','low','lowest'][p.q]+' · '+p.pr.toFixed(2)+'x · script '+(E.cpu||0).toFixed(1)+'ms · '+innerWidth+'x'+innerHeight+' · '+p.gpu.slice(0,70):'2D island'},400)}else el.hidden=!el.hidden});
$('#h-skipall').onclick=()=>{if(E.mode!=='play')return;E.skipped=true;E.skipAll=true;if(!E.ending){E.force=true;E.prog=1}};
$('#rv-again').onclick=()=>begin();$('#rv-next').onclick=()=>arrive(Math.min(11,E.isle.i+1));
$('#rv-mint').onclick=()=>toast('Pre-chain build. Your piece is kept on this device; the mint call lands here when the Islands contract is live.');
function route(){const m=/^#isle-(\d+)$/.exec(location.hash||'');if(m){const i=+m[1]-1;if(i>=0&&i<ISLES.length&&(!E.isle||E.isle.i!==i))arrive(i)}else if(location.hash==='#chart'&&E.mode!=='chart')leave()}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button')){A.init();A.pluck(A.root+12,.22)}});
if(CFG.embed||CFG.island){for(const s of['#h-chart','#cd-back','#rv-chart'])$(s).textContent=CFG.embed?'‹ The ferry':'‹ The harbor'}
buildChart();if(CFG.island)arrive(Math.min(ISLES.length,CFG.island)-1);else route();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(E.mode==='chart')buildChart()});
window.CI={E,A,ISLES,arrive,begin,leave,P};
requestAnimationFrame(loop);

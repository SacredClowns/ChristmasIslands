/* ---------- boot ---------- */
ISLES.forEach((is,i)=>{is.i=i;is.seed=i+11});
resize();addEventListener('resize',resize);
$('#snd-chart').onclick=$('#snd-hud').onclick=()=>A.toggle();
$('#cd-go').onclick=()=>begin();$('#cd-back').onclick=$('#h-chart').onclick=$('#rv-chart').onclick=()=>leave();
$('#cd-piece').onclick=()=>{const k=ST.get()[E.isle.i];if(k)reveal(E.isle,k.rec,k.meta,false)};
$('#h-skip').onclick=()=>{if(E.mode==='play'&&!E.ending){E.skipped=true;E.prog=1}};
$('#rv-heir').onclick=()=>heirSide(!HEIR.on());$('#rv-wind').onclick=()=>HEIR.wind();$('#open-coll').onclick=()=>{A.init();COLL.open()};$('#co-back').onclick=()=>COLL.close();$('#co-wind').onclick=()=>HEIR.wind();
ROM.forEach((r,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=r;b.setAttribute('aria-label','Heirloom '+r);b.onclick=()=>COLL.sel(i);$('#co-isl').appendChild(b)});[['starlit','Starlit'],['gilded','Gilded'],['silver','Silver'],['frost','Frost']].forEach(f=>{const b=document.createElement('button');b.className='chip';b.dataset.f=f[0];b.textContent=f[1];b.onclick=()=>{COLL.fin=f[0];COLL.sel(COLL.i)};$('#co-fin').appendChild(b)});
$('#rv-again').onclick=()=>begin();$('#rv-next').onclick=()=>arrive(Math.min(11,E.isle.i+1));
$('#rv-mint').onclick=()=>window.CIChain?CIChain.mint(E.rv):toast('Your piece is kept on this device. Minting is loading, try again in a moment.');
/* islands/mint.js: wallet mint + on-chain piece viewer (?piece=ID); it is served as-is beside the bundles */
(()=>{const s=document.createElement('script');s.src=HEIR_SRC.replace(/heirlooms\.js.*$/,'mint.js?v=@@MINTV@@');s.async=true;document.head.appendChild(s)})();
function route(){const m=/^#isle-(\d+)$/.exec(location.hash||'');if(m){const i=+m[1]-1;if(i>=0&&i<ISLES.length&&(!E.isle||E.isle.i!==i))arrive(i)}else if(location.hash==='#chart'&&E.mode!=='chart')leave()}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button')){A.init();A.pluck(A.root+12,.22)}});
if(CFG.embed||CFG.island){for(const s of['#h-chart','#cd-back','#rv-chart'])$(s).textContent=CFG.embed?'‹ The ferry':'‹ The harbor'}
buildChart();if(CFG.island)arrive(Math.min(ISLES.length,CFG.island)-1);else route();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(E.mode==='chart')buildChart()});
window.CI={E,A,ISLES,arrive,begin,leave,P,HEIR,COLL,reveal,ST};
requestAnimationFrame(loop);

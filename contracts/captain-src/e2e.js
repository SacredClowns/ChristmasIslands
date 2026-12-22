const ganache=require('ganache'),{chromium}=require(process.env.PLAYWRIGHT||'playwright'),fs=require('fs'),path=require('path'),http=require('http'),{execSync}=require('child_process');
const SITE='/tmp/site',REPO=path.resolve(__dirname,'../..');execSync(`rm -rf ${SITE} && mkdir -p ${SITE} && cd ${REPO} && tar --exclude=.git --exclude=node_modules --exclude=games-source -cf - . | tar -xf - -C ${SITE}`);
const OPEN=1798002000; // the whole island opens: Dec 23 2026 00:00 ET
const server=ganache.server({logging:{quiet:true},chain:{chainId:4663,hardfork:'merge',vmErrorsOnRPCResponse:true},wallet:{totalAccounts:4,defaultBalance:1000}});
const gReq=async(method,params=[])=>{const r=await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});return (await r.json()).result};
const writeCfg=c=>fs.writeFileSync(SITE+'/config.json',JSON.stringify(c));
writeCfg({chainId:4663,chainName:'Robinhood Chain',rpc:'http://127.0.0.1:8545',explorer:'https://robinhoodchain.blockscout.com',ticket:null,fromBlock:0});
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const web=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(SITE,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{
await new Promise(r=>server.listen(8545,r));await new Promise(r=>web.listen(8080,r));
const accts=await gReq('eth_accounts');const OWNER=accts[0],PLAYER=accts[1];
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio']}:{});
let lastCtx=null;const mk=async(acct,time)=>{if(lastCtx){await lastCtx.close().catch(()=>{})}const ctx=lastCtx=await browser.newContext({viewport:{width:430,height:900}});
 await ctx.route('https://api.coinbase.com/**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({data:{amount:'3000'}})}));
 await ctx.addInitScript(([acct])=>{const rpc=async(method,params)=>{const r=await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});const j=await r.json();if(j.error){const e=new Error(j.error.message);e.code=j.error.code;e.data=j.error.data;throw e}return j.result};
  window.ethereum={isMetaMask:true,request:async({method,params})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return[acct];if(method==='wallet_switchEthereumChain'||method==='wallet_addEthereumChain')return null;if(method==='eth_sendTransaction'){params[0].from=acct}return rpc(method,params||[])},on(){},removeListener(){}};},[acct]);
 const page=await ctx.newPage();page.setDefaultNavigationTimeout(150000);if(time)await page.clock.install({time:time*1000});page.on('pageerror',e=>console.log('PAGEERR',e.message));page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,200))});return page};
// 1. captain launch
let pg=await mk(OWNER);await pg.goto('http://127.0.0.1:8080/captain/');await pg.waitForTimeout(800);
await pg.click('#connect');await pg.waitForTimeout(1500);console.log('who:',await pg.textContent('#who'));
await pg.click('#launch');await pg.waitForFunction(()=>/Launch complete|Stopped/.test(document.querySelector('#log').textContent),null,{timeout:60000});
console.log('captain log:\n'+(await pg.$$eval('#log div',d=>d.map(x=>x.textContent).reverse().join('\n'))));
await pg.waitForTimeout(1500);console.log(await pg.textContent('#stat'));
const out=(await pg.textContent('#out')).replace(/^.*config\.json\n/,'');const cfg=JSON.parse(out);console.log('config',cfg);
cfg.rpc='http://127.0.0.1:8545';writeCfg(cfg);
await pg.screenshot({path:'/tmp/captain.png',fullPage:true});
// 2. booth before open
pg=await mk(PLAYER);await pg.goto('http://127.0.0.1:8080/');await pg.waitForTimeout(4000);
console.log('booth before open:',await pg.evaluate(()=>document.querySelector('#buy')&&document.querySelector('#buy').textContent));
// 3. warp chain + browser to one hour after the opening
await gReq('evm_mine',[{timestamp:OPEN+3600}]);
pg=await mk(PLAYER,OPEN+3600);await pg.goto('http://127.0.0.1:8080/');await pg.waitForTimeout(4000);
console.log('booth after open:',await pg.evaluate(()=>document.querySelector('#buy').textContent));
await pg.evaluate(()=>{const b=document.querySelector('#buy');b.scrollIntoView();b.click()});
await pg.waitForTimeout(6000);
if(/^Buy/.test(await pg.evaluate(()=>document.querySelector('#buy').textContent))){await pg.evaluate(()=>document.querySelector('#buy').click());await pg.waitForTimeout(9000)} // first press connects, second buys
console.log('booth after buy:',await pg.evaluate(()=>[document.querySelector('#buy').textContent,(document.querySelector('#booth-note')||{}).textContent]));
await pg.screenshot({path:'/tmp/booth.png'});
// 4. island I: play through (no skip flag), mint
pg=await mk(PLAYER,OPEN+3700);await pg.goto('http://127.0.0.1:8080/islands/1/');await pg.waitForTimeout(2500);
await pg.evaluate(()=>CI.begin());
for(let i=0;i<400;i++){const m=await pg.evaluate(()=>{if(CI.E.mode==='play'&&!CI.E.ending){CI.E.hits+=5;CI.E.prog=1}return CI.E.mode});if(m==='reveal')break;await pg.waitForTimeout(700)}
console.log('reveal:',await pg.evaluate(()=>[CI.E.rv.meta,document.querySelector('#rv-mint').textContent,document.querySelector('#rv-mint').disabled]));
await pg.click('#rv-mint');await pg.waitForFunction(()=>/Minted|Already|Mint with/.test(document.querySelector('#rv-mint').textContent)&&!document.querySelector('#rv-mint').textContent.includes('…'),null,{timeout:60000}).catch(()=>{});
for(let i=0;i<10;i++){console.log(' t',i,await pg.evaluate(()=>document.querySelector('#rv-mint').textContent+' | '+document.querySelector('#toast').textContent));await pg.waitForTimeout(1000)}
console.log('after mint:',await pg.evaluate(()=>[document.querySelector('#rv-mint').textContent,document.querySelector('#rv-note').textContent,document.querySelector('#toast').textContent]));
await pg.screenshot({path:'/tmp/minted.png'});
// 5. second mint with same ticket should be refused (one ticket bought)
await pg.evaluate(()=>CI.begin());for(let i=0;i<400;i++){const m=await pg.evaluate(()=>{if(CI.E.mode==='play'&&!CI.E.ending){CI.E.prog=1}return CI.E.mode});if(m==='reveal')break;await pg.waitForTimeout(700)}
await pg.click('#rv-mint');await pg.waitForTimeout(4000);console.log('second mint:',await pg.evaluate(()=>[document.querySelector('#rv-mint').textContent,document.querySelector('#rv-note').textContent]));
// 5b. island XII in the same hour with the same ticket: allowed, because the whole island is open
pg=await mk(PLAYER,OPEN+3750);await pg.goto('http://127.0.0.1:8080/islands/12/');await pg.waitForTimeout(2500);await pg.evaluate(()=>CI.begin());
for(let i=0;i<400;i++){const m=await pg.evaluate(()=>{if(CI.E.mode==='play'&&!CI.E.ending){CI.E.prog=1}return CI.E.mode});if(m==='reveal')break;await pg.waitForTimeout(700)}
await pg.click('#rv-mint');await pg.waitForFunction(()=>/Minted|Already/.test(document.querySelector('#rv-mint').textContent),null,{timeout:90000}).catch(()=>{});console.log('island XII mint:',await pg.evaluate(()=>[CI.E.rv.meta.rank,document.querySelector('#rv-mint').textContent,document.querySelector('#rv-note').textContent]));
// 6. owner has no ticket
pg=await mk(OWNER,OPEN+3800);await pg.goto('http://127.0.0.1:8080/islands/1/');await pg.waitForTimeout(2000);await pg.evaluate(()=>CI.begin());
for(let i=0;i<400;i++){const m=await pg.evaluate(()=>{if(CI.E.mode==='play'&&!CI.E.ending){CI.E.prog=1}return CI.E.mode});if(m==='reveal')break;await pg.waitForTimeout(700)}
await pg.click('#rv-mint');await pg.waitForTimeout(4000);console.log('no ticket:',await pg.evaluate(()=>[document.querySelector('#rv-mint').textContent,document.querySelector('#rv-note').textContent]));
// 7. viewer
pg=await mk(OWNER,OPEN+3900);await pg.goto('http://127.0.0.1:8080/islands/1/?piece=1');await pg.waitForTimeout(5000);
console.log('viewer toast:',await pg.evaluate(()=>document.querySelector('#toast').textContent));console.log('viewer:',await pg.evaluate(()=>[CI.E.mode,document.querySelector('#rv-name').textContent,document.querySelector('#rv-k').textContent,document.querySelector('#rv-mint').textContent,document.querySelector('#rv-rank').textContent,document.querySelector('#rv-score').textContent]));
await pg.screenshot({path:'/tmp/viewer.png'});
// tokenURI
const sel='0xc87b56dd'+(1).toString(16).padStart(64,'0');const r=await gReq('eth_call',[{to:cfg.rites,data:sel},'latest']);
const h=Buffer.from(r.slice(2),'hex');const len=Number(BigInt('0x'+h.slice(32,64).toString('hex')));const uri=h.slice(64,64+len).toString();console.log('tokenURI json:',Buffer.from(uri.split(',')[1],'base64').toString());
await browser.close();server.close();web.close();process.exit(0);
})().catch(e=>{console.error('FAIL',e);process.exit(1)});

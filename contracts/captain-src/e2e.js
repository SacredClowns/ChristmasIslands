const ganache=require('ganache'),{chromium}=require(process.env.PLAYWRIGHT||'playwright'),fs=require('fs'),path=require('path'),http=require('http'),{execSync}=require('child_process');
const SITE='/tmp/site',REPO=path.resolve(__dirname,'../..');execSync(`rm -rf ${SITE} && mkdir -p ${SITE} && cd ${REPO} && tar --exclude=.git --exclude=node_modules --exclude=games-source -cf - . | tar -xf - -C ${SITE}`);
const server=ganache.server({logging:{quiet:true},chain:{chainId:4663,hardfork:'merge',vmErrorsOnRPCResponse:true},wallet:{totalAccounts:4,defaultBalance:1000}});
const gReq=async(method,params=[])=>{const r=await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});return (await r.json()).result};
const writeCfg=c=>fs.writeFileSync(SITE+'/config.json',JSON.stringify(c));
writeCfg({chainId:4663,chainName:'Robinhood Chain',rpc:'http://127.0.0.1:8545',explorer:'https://robinhoodchain.blockscout.com',ticket:null,fromBlock:0});
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const web=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(SITE,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{
await new Promise(r=>server.listen(8545,r));await new Promise(r=>web.listen(8080,r));
const accts=await gReq('eth_accounts');const OWNER=accts[0],PLAYER=accts[1],LISTER=accts[2];
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio']}:{});
let lastCtx=null;const mk=async(acct,time)=>{if(lastCtx){await lastCtx.close().catch(()=>{})}const ctx=lastCtx=await browser.newContext({viewport:{width:430,height:900}});
 await ctx.route('https://api.coinbase.com/**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({data:{amount:'3000'}})}));
 await ctx.addInitScript(([acct])=>{const rpc=async(method,params)=>{const r=await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});const j=await r.json();if(j.error){const e=new Error(j.error.message);e.code=j.error.code;e.data=j.error.data;throw e}return j.result};
  window.ethereum={isMetaMask:true,request:async({method,params})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return[acct];if(method==='wallet_switchEthereumChain'||method==='wallet_addEthereumChain')return null;if(method==='eth_sendTransaction'){params[0].from=acct}return rpc(method,params||[])},on(){},removeListener(){}};},[acct]);
 const page=await ctx.newPage();page.setDefaultNavigationTimeout(150000);if(time)await page.clock.install({time:time*1000});page.on('pageerror',e=>console.log('PAGEERR',e.message));page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,200))});return page};
const say=(k,v)=>console.log(k,typeof v==='string'?v:JSON.stringify(v));
// 0. practice rabbits on the local chain: PLAYER holds #1 and #2; LISTER holds #3 and has approved a marketplace for all
const {ethers}=require('ethers'),TR=require('../TestRabbits.json'),prov=new ethers.JsonRpcProvider('http://127.0.0.1:8545');
const own=await prov.getSigner(OWNER),rb=await (await new ethers.ContractFactory(TR.abi,TR.bytecode,own).deploy()).waitForDeployment(),market=await (await new ethers.ContractFactory(TR.abi,TR.bytecode,own).deploy()).waitForDeployment();
const RB=await rb.getAddress(),MARKET=await market.getAddress();
await (await rb.mint(PLAYER,2)).wait();await (await rb.mint(LISTER,1)).wait();await (await rb.connect(await prov.getSigner(LISTER)).setApprovalForAll(MARKET,true)).wait();
// 1. captain launch
let pg=await mk(OWNER);await pg.goto('http://127.0.0.1:8080/captain/');await pg.waitForTimeout(800);
await pg.click('#connect');await pg.waitForTimeout(1500);say('who:',await pg.textContent('#who'));
await pg.fill('#rabbits',RB);await pg.fill('#markets',MARKET);await pg.check('#islandnow');
await pg.click('#launch');await pg.waitForFunction(()=>/Launch complete|Stopped/.test(document.querySelector('#log').textContent),null,{timeout:60000});
say('captain log:\n',(await pg.$$eval('#log div',d=>d.map(x=>x.textContent).reverse().join('\n'))));
await pg.waitForTimeout(2000);say('status:\n',await pg.textContent('#stat'));
const cfg=JSON.parse((await pg.textContent('#out')).replace(/^.*config\.json\n/,''));say('config',cfg);cfg.rpc='http://127.0.0.1:8545';writeCfg(cfg);
const play=async p=>{await p.evaluate(()=>CI.begin());for(let i=0;i<500;i++){const m=await p.evaluate(()=>{if(CI.E.mode==='play'&&!CI.E.ending){CI.E.prog=1}return CI.E.mode});if(m==='reveal')break;await p.waitForTimeout(700)}await p.waitForTimeout(1500)};
const press=async(p,re)=>{await p.click('#rv-mint');await p.waitForFunction(r=>new RegExp(r).test(document.querySelector('#rv-mint').textContent+' '+document.querySelector('#rv-note').textContent),re,{timeout:120000}).catch(()=>{});await p.waitForTimeout(800);return p.evaluate(()=>[document.querySelector('#rv-mint').textContent,document.querySelector('#rv-note').textContent])};
// 2. island I: play through and mint with a rabbit
pg=await mk(PLAYER);await pg.goto('http://127.0.0.1:8080/islands/1/');await pg.waitForTimeout(2500);await play(pg);
say('reveal:',await pg.evaluate(()=>[CI.E.rv.meta.rank,document.querySelector('#rv-mint').textContent,document.querySelector('#rv-mint').disabled]));
say('mint:',await press(pg,'Minted|Already|holds no|listed'));
if(!process.env.QUICK){
// 3. play it again: the same wallet updates its piece instead of minting a second one
await play(pg);await pg.waitForTimeout(1200);say('second run button:',await pg.evaluate(()=>document.querySelector('#rv-mint').textContent));
say('update:',await press(pg,'Updated|failed|would not'));
// 4. a listed rabbit is refused
pg=await mk(LISTER);await pg.goto('http://127.0.0.1:8080/islands/1/');await pg.waitForTimeout(2500);await play(pg);say('listed rabbit:',await press(pg,'approved for sale|Minted'));
// 5. a wallet with no rabbit is refused
pg=await mk(OWNER);await pg.goto('http://127.0.0.1:8080/islands/1/');await pg.waitForTimeout(2500);await play(pg);say('no rabbit:',await press(pg,'holds no Robin Rabbit|Minted'));
}
// 6. the on-chain record, and the viewer marketplaces open
const sel='0xc87b56dd'+(1).toString(16).padStart(64,'0');const r=await gReq('eth_call',[{to:cfg.rites,data:sel},'latest']);
const h=Buffer.from(r.slice(2),'hex');const len=Number(BigInt('0x'+h.slice(32,64).toString('hex')));const uri=h.slice(64,64+len).toString();say('tokenURI json:',Buffer.from(uri.split(',')[1],'base64').toString().slice(0,700));
pg=await mk(OWNER);await pg.goto('http://127.0.0.1:8080/islands/1/?piece=1');await pg.waitForTimeout(40000);await pg.screenshot({path:'/tmp/viewer.png'});
say('viewer:',await pg.evaluate(()=>[CI.E.mode,document.querySelector('#rv-name').textContent,document.querySelector('#rv-k').textContent,document.querySelector('#rv-mint').textContent,document.querySelector('#toast').textContent]));
await browser.close();server.close();web.close();process.exit(0);
})().catch(e=>{console.error('FAIL',e);process.exit(1)});

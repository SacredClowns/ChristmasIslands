const ganache=require('ganache'),{ethers}=require('ethers'),assert=require('assert');
const dir=process.argv[2],F=require(dir+'/FerryTicket.json'),R=require(dir+'/IslandRites.json');
const OPEN=Math.floor(Date.now()/1000)+3600; // an hour from now, so "before opening" can be tested on any day
(async()=>{
const g=ganache.provider({logging:{quiet:true},chain:{hardfork:'merge',vmErrorsOnRPCResponse:true},miner:{timestampIncrement:'clock'}, wallet:{totalAccounts:5}});
const p=new ethers.BrowserProvider(g);
const [o,a,b,c]=await Promise.all([0,1,2,3].map(i=>p.getSigner(i)));const A=await a.getAddress(),B=await b.getAddress();
const warp=async t=>{await g.request({method:'evm_mine',params:[{timestamp:t}]})};
const rev=async(fn,name)=>{try{await fn();assert.fail('expected revert '+name)}catch(e){if(e.code==='ERR_ASSERTION')throw e;const m=(e.revert&&e.revert.name)||e.shortMessage||e.message;assert(String(m).includes(name)||JSON.stringify(e).includes(name),'wanted '+name+' got '+m);}};
const price=ethers.parseEther('0.005');
const ft=await (await new ethers.ContractFactory(F.abi,F.bytecode,o).deploy(price,'https://christmasislands.co/meta/',await o.getAddress(),OPEN)).waitForDeployment();
assert.equal(await ft.paused(),true,'paused before open');
await rev(()=>ft.connect(a).board.staticCall(1,{value:price}),'Paused');
await (await ft.gift(B,2)).wait(); console.log('gift before open ok, supply',await ft.totalSupply());
const rt=await (await new ethers.ContractFactory(R.abi,R.bytecode,o).deploy(await ft.getAddress(),OPEN,await o.getAddress(),'https://christmasislands.co/')).waitForDeployment();
await (await ft.addExperience(await rt.getAddress(),'The Twelve Islands · 2026')).wait();
const rc=rt.connect(b),rec=ethers.toUtf8Bytes('{"h":[1,2,3]}');
await rev(()=>rc.mint.staticCall(0,1,'Snow on the Sill',2,12345,rec),'IslandClosed');
await warp(OPEN+10);
assert.equal(await ft.paused(),false);
await (await ft.connect(a).board(3,{value:price*3n})).wait();
assert.equal(await ft.ownerOf(3),A); assert.equal(await ft.totalSupply(),5n);
await rev(()=>ft.connect(a).board.staticCall(1,{value:1n}),'WrongPrice');
await rev(()=>ft.connect(a).board.staticCall(11,{value:price*11n}),'BadQuantity');
console.log('boarding ok, tokenURI',await ft.tokenURI(3));
// island mint
const tx=await (await rc.mint(0,1,"Snow on the Sill, Lit Twice",2,12345,rec)).wait();
const ev=tx.logs.map(l=>{try{return rt.interface.parseLog(l)}catch(e){return null}}).filter(Boolean);
console.log('events',ev.map(e=>e.name).join(','),'tokenId',ev[0].args.tokenId);
assert.equal(await rt.ownerOf(1),B);
await rev(()=>rc.mint.staticCall(0,1,'Again',0,1,rec),'TicketAlreadyUsed');
await rev(()=>rt.connect(a).mint.staticCall(0,1,'Not mine',0,1,rec),'NotTicketHolder');
await rev(()=>rt.connect(a).mint.staticCall(0,3,'Bad "quote"',0,1,rec),'BadTitle');
await rev(()=>rt.connect(a).mint.staticCall(0,3,'ok',4,1,rec),'BadFinish');
await rev(()=>rt.connect(a).mint.staticCall(0,3,'ok',0,1,'0x'),'BadData');
// the whole island is open at once: island II mints in the same minute, in the Starlit finish
await (await rt.connect(a).mint(1,3,'Second Isle Same Night',3,7,rec)).wait(); assert.equal(await rt.ownerOf(100001),A);
{const js=JSON.parse(Buffer.from((await rt.tokenURI(100001)).split(',')[1],'base64').toString()); assert.equal(js.attributes[1].value,'Starlit'); assert.equal(js.attributes[2].max_value,111); assert.equal(js.image,'https://christmasislands.co/islands/art/heirloom-2.jpg'); assert(js.name.endsWith('No. 001'),js.name);}
await rev(()=>rt.connect(a).mint.staticCall(12,3,'nope',0,1,rec),'BadIsland');
await (await rt.connect(a).mint(0,3,'Ünïcode — fine',1,99,rec)).wait();
const uri=await rt.tokenURI(2); const j=JSON.parse(Buffer.from(uri.split(',')[1],'base64').toString());
console.log(JSON.stringify(j,null,1));
const j1=JSON.parse(Buffer.from((await rt.tokenURI(1)).split(',')[1],'base64').toString()); assert.equal(j1.attributes[1].value,'Gilded');
// data retrievable from logs
const logs=await rt.queryFilter(rt.filters.PieceData(1n)); assert.equal(ethers.toUtf8String(logs[0].args.data),'{"h":[1,2,3]}');
// island XII, then an optional closing time
await (await rc.mint(11,1,'Star',0,1,rec)).wait(); assert.equal(await rt.ownerOf(1100001),B);
await (await rt.setWindow(OPEN,OPEN+86400)).wait(); await warp(OPEN+86400+5); await rev(()=>rc.mint.staticCall(11,2,'Late',0,1,rec),'IslandClosed'); assert.equal(await rt.isOpen(0),false);
await rev(()=>rt.connect(a).setWindow.staticCall(1,0),'OwnableUnauthorizedAccount');
// transferred ticket: the new holder cannot re-mint an island already used by that ticket, but can mint fresh islands
await (await rt.setWindow(OPEN,0)).wait(); assert.equal(await rt.isOpen(11),true); // no closing time again
await (await ft.connect(b).transferFrom(B,A,1)).wait();
await rev(()=>rt.connect(a).mint.staticCall(0,1,'x',0,1,rec),'TicketAlreadyUsed');
// price
await (await rt.setPrice(5n)).wait(); await rev(()=>rt.connect(a).mint.staticCall(0,4,'z',0,1,rec),'WrongPrice'); await (await rt.connect(a).mint(0,4,'z',0,1,rec,{value:5n})).wait();
// max size data
await (await rt.setPrice(0n)).wait();
const big=new Uint8Array(12000).fill(65); const gr=await (await rt.connect(a).mint(0,5,'big',0,1,big)).wait(); console.log('gas for 12KB data mint',gr.gasUsed.toString(), 'small mint', tx.gasUsed.toString());
// fill an island to 111
await (await ft.gift(A,100)).wait(); // more tickets
for(let id=6; id<=105; id++){ await (await rt.connect(a).mint(0,id,'f',0,1,rec)).wait(); }
console.log('island I minted',await rt.minted(0));
// sell out tickets
let s=Number(await ft.totalSupply()); while(s<333){const q=Math.min(10,333-s);await (await ft.connect(c).board(q,{value:price*BigInt(q)})).wait();s+=q}
await rev(()=>ft.connect(c).board.staticCall(1,{value:price}),'SoldOut');
for(let id=106; id<=112; id++){ await (await rt.connect(c).mint(0,id,'f',0,1,rec)).wait(); }
console.log('island I minted',await rt.minted(0));
await rev(()=>rt.connect(c).mint.staticCall(0,113,'f',0,1,rec),'IslandFull');
// the cap can be raised at any time, by the owner only, and never below what is minted
assert.equal(await rt.minted(0),111n);
await rev(()=>rt.connect(a).setCap.staticCall(0,222),'OwnableUnauthorizedAccount');
await rev(()=>rt.setCap.staticCall(0,110),'CapBelowMinted');
await (await rt.setCap(0,112)).wait(); await (await rt.connect(c).mint(0,113,'one more',0,1,rec)).wait(); assert.equal(await rt.ownerOf(112),await c.getAddress());
await rev(()=>rt.connect(c).mint.staticCall(0,114,'f',0,1,rec),'IslandFull');
await (await rt.setCapAll(222)).wait(); const cps=await rt.caps(); assert.equal(cps.length,12); assert(cps.every(x=>x===222n)); await (await rt.connect(c).mint(0,114,'after the raise',0,1,rec)).wait();
{const js=JSON.parse(Buffer.from((await rt.tokenURI(113)).split(',')[1],'base64').toString()); assert.equal(js.attributes[2].max_value,222);}
console.log('cap raise ok: island I minted',await rt.minted(0),'cap',await rt.cap(0));
console.log('contract bal',await p.getBalance(await ft.getAddress()));const bal=await p.getBalance(await o.getAddress()); const wr=await (await ft.withdraw(await o.getAddress())).wait();console.log('wd',wr.status,wr.blockNumber,await p.getBlockNumber()); assert.equal(await p.getBalance(await ft.getAddress(),wr.blockNumber),0n);
await (await ft.setPaused(true)).wait(); assert.equal(await ft.paused(),true);
console.log('royalty',await rt.royaltyInfo(1,10000), 'experience',await ft.experience(0));
console.log('ALL TESTS PASSED');
})().catch(e=>{console.error('FAIL',e);process.exit(1)});

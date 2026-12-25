// Contract tests on a local chain: node test.js <contracts dir>
const ganache=require('ganache'),{ethers}=require('ethers'),assert=require('assert');
const dir=process.argv[2],R=require(dir+'/IslandRites.json'),G=require(dir+'/RabbitGate.json'),H=require(dir+'/HolderGate.json'),T=require(dir+'/TestRabbits.json'),F=require(dir+'/FerryTicket.json');
const OPEN=Math.floor(Date.now()/1000)+3600; // an hour from now, so "before opening" can be tested on any day
(async()=>{
const g=ganache.provider({logging:{quiet:true},chain:{hardfork:'merge',vmErrorsOnRPCResponse:true},miner:{timestampIncrement:'clock'},wallet:{totalAccounts:6}});
const p=new ethers.BrowserProvider(g);
const [o,a,b,c,m]=await Promise.all([0,1,2,3,4].map(i=>p.getSigner(i)));const [O,A,B,C,MARKET]=await Promise.all([o,a,b,c,m].map(s=>s.getAddress()));
const warp=async t=>{await g.request({method:'evm_mine',params:[{timestamp:t}]})};
const rev=async(fn,name)=>{try{await fn();assert.fail('expected revert '+name)}catch(e){if(e.code==='ERR_ASSERTION')throw e;const s=(e.revert&&e.revert.name)||e.shortMessage||e.message;assert(String(s).includes(name)||JSON.stringify(e).includes(name),'wanted '+name+' got '+s);}};
const dep=async(J,...args)=>(await new ethers.ContractFactory(J.abi,J.bytecode,o).deploy(...args)).waitForDeployment();
const json=async(rt,id)=>JSON.parse(Buffer.from((await rt.tokenURI(id)).split(',')[1],'base64').toString());
const rec=ethers.toUtf8Bytes('{"h":[1,2,3]}'),rec2=ethers.toUtf8Bytes('{"h":[9,9,9]}'),NO='0x';

// rabbits: A holds 1,2,3 · B holds 4,5 · C holds 6
const rb=await dep(T);await (await rb.mint(A,3)).wait();await (await rb.mint(B,2)).wait();await (await rb.mint(C,1)).wait();
const gate=await dep(G,await rb.getAddress(),[MARKET]);
const rt=await dep(R,await gate.getAddress(),OPEN,O,'https://christmasislands.co/');
const ra=rt.connect(a),rB=rt.connect(b),rC=rt.connect(c);
assert.equal(await rt.walletLimit(),1n);assert.equal(await rt.resealOpen(),true);assert.equal(await gate.keyName(),'Robin Rabbit');

// closed before the opening
await rev(()=>ra.mint.staticCall(0,1,'Early',0,1,rec,NO),'IslandClosed');
await warp(OPEN+10);

// a rabbit holder mints; the rabbit is the key
const tx=await (await ra.mint(0,1,'Snow on the Sill, Lit Twice',2,12345,rec,NO)).wait();
assert.equal(await rt.ownerOf(1),A);
const j1=await json(rt,1);assert.equal(j1.attributes[1].value,'Gilded');assert.equal(j1.attributes[4].trait_type,'Robin Rabbit');assert.equal(j1.attributes[4].value,'#1');assert.equal(j1.attributes[2].max_value,111);assert(j1.description.includes('minted with Robin Rabbit #1'));
// no repeats: the same rabbit cannot mint the same island again, by anyone
await rev(()=>ra.mint.staticCall(0,1,'Again',0,1,rec,NO),'KeyAlreadyUsed');
await (await rb.connect(a).transferFrom(A,C,1)).wait();
await rev(()=>rC.mint.staticCall(0,1,'Passed along',0,1,rec,NO),'KeyAlreadyUsed');
// ...but that rabbit can still play a different island for its new holder
await (await rC.mint(1,1,'New Hands',3,7,rec,NO)).wait();assert.equal(await rt.ownerOf(100001),C);assert.equal((await json(rt,100001)).attributes[1].value,'Starlit');
// one rabbit per wallet per island (walletLimit = 1): A already minted island I, so rabbit 2 is refused there
await rev(()=>ra.mint.staticCall(0,2,'Second rabbit',0,1,rec,NO),'WalletLimit');
await (await ra.mint(2,2,'Other island is fine',1,5,rec,NO)).wait();
// not the holder
await rev(()=>ra.mint.staticCall(3,4,'Not mine',0,1,rec,NO),'NotAllowed');
await rev(()=>ra.mint.staticCall(3,999,'No such rabbit',0,1,rec,NO),'NotAllowed');
// listed = approved for sale: a single-token approval, or the holder approved the marketplace
await (await rb.connect(b).approve(MARKET,4)).wait();assert.equal(await gate.why(B,4,NO),2n);
await rev(()=>rB.mint.staticCall(0,4,'Approved rabbit',0,1,rec,NO),'NotAllowed');
await (await rb.connect(b).approve(ethers.ZeroAddress,4)).wait();assert.equal(await gate.why(B,4,NO),0n);
await (await rb.connect(b).setApprovalForAll(MARKET,true)).wait();assert.equal(await gate.why(B,5,NO),3n);
await rev(()=>rB.mint.staticCall(0,5,'Marketplace approved',0,1,rec,NO),'NotAllowed');
await (await rb.connect(b).setApprovalForAll(MARKET,false)).wait();
await (await rB.mint(0,5,'Unlisted again',0,1,rec,NO)).wait();assert.equal(await rt.ownerOf(2),B);
// the owner can change the marketplace list later
await rev(()=>gate.connect(a).setMarkets.staticCall([]),'OwnableUnauthorizedAccount');
await (await gate.setMarkets([MARKET,O])).wait();assert.equal(await gate.marketCount(),2n);
// optional snapshot of unlisted rabbits (Merkle root): only rabbits 4 and 6 are on it
const leaf=id=>ethers.keccak256(ethers.concat([ethers.keccak256(ethers.AbiCoder.defaultAbiCoder().encode(['uint256'],[id]))]));
const l4=leaf(4),l6=leaf(6),pair=(x,y)=>ethers.keccak256(ethers.concat(BigInt(x)<BigInt(y)?[x,y]:[y,x])),root=pair(l4,l6),proofOf=sib=>ethers.AbiCoder.defaultAbiCoder().encode(['bytes32[]'],[[sib]]);
await (await gate.setRoot(root)).wait();
await rev(()=>rC.mint.staticCall(0,6,'No proof',0,1,rec,NO),'NotAllowed');
await rev(()=>ra.mint.staticCall(3,3,'Not on the snapshot',0,1,rec,proofOf(l4)),'NotAllowed');
await (await rC.mint(0,6,'On the snapshot',0,1,rec,proofOf(l4))).wait();
await (await gate.setRoot(ethers.ZeroHash)).wait();

// bad input
await rev(()=>ra.mint.staticCall(3,3,'Bad "quote"',0,1,rec,NO),'BadTitle');
await rev(()=>ra.mint.staticCall(3,3,'ok',4,1,rec,NO),'BadFinish');
await rev(()=>ra.mint.staticCall(3,3,'ok',0,1,'0x',NO),'BadData');
await rev(()=>ra.mint.staticCall(12,3,'ok',0,1,rec,NO),'BadIsland');

// dynamic pieces: the holder replays and reseals; outsiders cannot
const sealTx=await (await ra.reseal(200001,'Better Run',3,99999,rec2)).wait();
const names=sealTx.logs.map(l=>{try{return rt.interface.parseLog(l).name}catch(e){return null}});assert.deepEqual(names,['PieceData','Resealed','MetadataUpdate']);
const j2=await json(rt,200001);assert.equal(j2.attributes[1].value,'Starlit');assert.equal(j2.attributes[3].value,99999);assert(j2.name.startsWith('Better Run'));
const logs=await rt.queryFilter(rt.filters.PieceData(200001n));assert.equal(logs.length,2);assert.equal(ethers.toUtf8String(logs[logs.length-1].args.data),'{"h":[9,9,9]}');
await rev(()=>rB.reseal.staticCall(200001,'Not mine',0,1,rec),'NotPieceOwner');
await (await rt.setResealOpen(false)).wait();await rev(()=>ra.reseal.staticCall(200001,'Closed',0,1,rec),'ResealClosed');await (await rt.setResealOpen(true)).wait();

// open metadata: per-token override, then a root for everything, then a renderer contract; each can be undone
assert.equal(await rt.supportsInterface('0x49064906'),true);
await rev(()=>ra.setTokenURI.staticCall(1,'x'),'OwnableUnauthorizedAccount');
await (await rt.setTokenURI(1,'ipfs://one/1.json')).wait();assert.equal(await rt.tokenURI(1),'ipfs://one/1.json');
await (await rt.setTokenURI(1,'')).wait();assert((await rt.tokenURI(1)).startsWith('data:application/json'));
await (await rt.setMetadataRoot('https://christmasislands.co/meta/islands/')).wait();assert.equal(await rt.tokenURI(100001),'https://christmasislands.co/meta/islands/100001.json');
await (await rt.setMetadataRoot('')).wait();
await (await rt.setContractURI('https://christmasislands.co/meta/islands.json')).wait();assert.equal(await rt.contractURI(),'https://christmasislands.co/meta/islands.json');

// 111 per island, and the cap can be raised at any time (never below what is minted)
assert.equal(await rt.cap(0),111n);
await (await rt.setCap(0,3)).wait(); // islands I has 3 pieces minted: shrink the cap to its count to test "full" cheaply
await (await rt.setWalletLimit(0)).wait();
await rev(()=>ra.mint.staticCall(0,3,'Full',0,1,rec,NO),'IslandFull');
await rev(()=>rt.setCap.staticCall(0,2),'CapBelowMinted');
await rev(()=>ra.setCap.staticCall(0,500),'OwnableUnauthorizedAccount');
await (await rt.setCap(0,111)).wait();await (await ra.mint(0,3,'After the raise',0,1,rec,NO)).wait();
await (await rt.setCapAll(222)).wait();const cps=await rt.caps();assert(cps.every(x=>x===222n));assert.equal((await json(rt,4)).attributes[2].max_value,222);
// with no wallet limit, A's other rabbit can now mint island I too (rabbit 2), but never rabbit 3 again
await (await ra.mint(0,2,'Second rabbit now allowed',0,1,rec,NO)).wait();
await rev(()=>ra.mint.staticCall(0,3,'Repeat',0,1,rec,NO),'KeyAlreadyUsed');

// window, price, pause
await (await rt.setWindow(OPEN,OPEN+86400)).wait();await warp(OPEN+86400+5);await rev(()=>rB.mint.staticCall(4,4,'Late',0,1,rec,NO),'IslandClosed');
await (await rt.setWindow(OPEN,0)).wait();
await (await rt.setPrice(5n)).wait();await rev(()=>rB.mint.staticCall(4,4,'z',0,1,rec,NO),'WrongPrice');await (await rB.mint(4,4,'z',0,1,rec,NO,{value:5n})).wait();await (await rt.setPrice(0n)).wait();
await (await rt.setPaused(true)).wait();await rev(()=>rB.mint.staticCall(5,4,'p',0,1,rec,NO),'Paused');await (await rt.setPaused(false)).wait();

// open to change: swap the gate (here to "any Ferry Ticket holder"); keys are tracked per gate
const ft=await dep(F,ethers.parseEther('0.005'),'https://christmasislands.co/meta/',O,OPEN);await (await ft.gift(C,1)).wait();
const hg=await dep(H,await ft.getAddress(),'Ferry Ticket');
const HG=await hg.getAddress();await rev(()=>ra.setGate.staticCall(HG),'OwnableUnauthorizedAccount');
await (await rt.setGate(HG)).wait();
await rev(()=>ra.mint.staticCall(6,1,'Rabbits no longer the key',0,1,rec,NO),'NotAllowed');
await (await rC.mint(6,1,'Ticket holder',0,1,rec,NO)).wait();assert.equal((await json(rt,600001)).attributes[4].trait_type,'Ferry Ticket');
assert.equal((await json(rt,1)).attributes[4].trait_type,'Robin Rabbit'); // older pieces keep the key they were minted with
await (await rt.setGate(await gate.getAddress())).wait();

// two-step ownership
await (await rt.transferOwnership(A)).wait();assert.equal(await rt.owner(),O);await (await ra.acceptOwnership()).wait();assert.equal(await rt.owner(),A);
// big play record
const big=new Uint8Array(12000).fill(65);const gr=await (await rB.mint(7,4,'big',0,1,big,NO)).wait();
console.log('ALL CONTRACT TESTS PASSED · gas: small mint',tx.gasUsed.toString(),'· reseal',sealTx.gasUsed.toString(),'· 12KB mint',gr.gasUsed.toString(),'· total minted',(await rt.totalMinted()).toString());
process.exit(0);
})().catch(e=>{console.error('FAIL',e.shortMessage||e.message,e.stack&&e.stack.split('\n')[1]);process.exit(1)});

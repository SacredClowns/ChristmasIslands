const solc=require('solc'),fs=require('fs'),path=require('path');
const dir=process.argv[2], out={};
const local=p=>{const f=path.join(dir,path.basename(p));return p.startsWith('@')||!fs.existsSync(f)?null:fs.readFileSync(f,'utf8')};
for(const [file,n] of [['FerryTicket','FerryTicket'],['IslandRites','IslandRites'],['IslandGates','RabbitGate'],['IslandGates','HolderGate'],['TestRabbits','TestRabbits']]){
 const input={language:'Solidity',sources:{[file+'.sol']:{content:fs.readFileSync(path.join(dir,file+'.sol'),'utf8')}},settings:{viaIR:true,optimizer:{enabled:true,runs:200},evmVersion:'paris',outputSelection:{'*':{'*':['abi','evm.bytecode.object','evm.deployedBytecode.object']}}}};
 const r=JSON.parse(solc.compile(JSON.stringify(input),{import:p=>{const l=local(p);if(l!=null)return{contents:l};try{return{contents:fs.readFileSync(path.join(__dirname,'node_modules',p),'utf8')}}catch(e){return{error:'nf '+p}}}}));
 (r.errors||[]).forEach(e=>console.log(e.severity,e.formattedMessage));
 const c=r.contracts[file+'.sol'][n];
 fs.writeFileSync(path.join(dir,n+'.json'),JSON.stringify({compiler:'solc 0.8.26, viaIR, optimizer 200, evm paris',abi:c.abi,bytecode:'0x'+c.evm.bytecode.object}));
 console.log(n,'deployed bytes',c.evm.deployedBytecode.object.length/2);
}

const fs=require('fs');
const RPC='https://rpc.mainnet.chain.robinhood.com',EXP='0xfd00bb04e370dda273c7a3da7f9d465565a4383c';
const w=n=>BigInt(n).toString(16).padStart(64,'0');
async function batch(calls){const r=await fetch(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(calls.map((c,i)=>({jsonrpc:'2.0',id:i,method:'eth_call',params:[{to:EXP,data:c},'latest']})))});const j=await r.json();if(!Array.isArray(j))throw new Error(JSON.stringify(j).slice(0,200));j.sort((a,b)=>a.id-b.id);return j.map(x=>x.error?null:x.result)}
(async()=>{
 const head=await (await fetch(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_blockNumber',params:[]})})).json();
 const owners={};
 for(let s=0;s<=3400;s+=40){const ids=[...Array(40)].map((_,i)=>s+i);let res;for(let t=0;t<8;t++){try{res=await batch(ids.map(i=>'0x6352211e'+w(i)));break}catch(e){if(t==7)throw e;await new Promise(r=>setTimeout(r,1500*(t+1)))}}await new Promise(r=>setTimeout(r,350));
  ids.forEach((id,i)=>{if(res[i]&&res[i].length>=66&&!/^0x0+$/.test(res[i]))owners[id]='0x'+res[i].slice(-40)});}
 const ids=Object.keys(owners).map(Number);console.log('block',parseInt(head.result,16),'existing',ids.length,'min',Math.min(...ids),'max',Math.max(...ids));
 const meta={};let done=0,err=[];
 async function one(id){for(let t=0;t<4;t++){try{const r=await fetch('https://fringe.zone/3333/meta/'+id);if(!r.ok)throw new Error('http '+r.status);const j=await r.json();meta[id]={name:j.name,image:j.image,anim:j.animation_url||'',a:Object.fromEntries((j.attributes||[]).map(x=>[x.trait_type,x.value]))};return}catch(e){if(t==3){err.push([id,e.message])}else await new Promise(r=>setTimeout(r,500*(t+1)))}}}
 const q=ids.slice();await Promise.all([...Array(6)].map(async()=>{while(q.length){await one(q.shift());if(++done%400==0)console.log(done)}}));
 fs.writeFileSync('snap.json',JSON.stringify({block:parseInt(head.result,16),at:new Date().toISOString(),owners,meta}));
 console.log('meta',Object.keys(meta).length,'errors',err.length,err.slice(0,5));
})().catch(e=>console.log('FAIL',e.message));

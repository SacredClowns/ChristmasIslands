// Entrance -> collection -> an island skipped to its reveal with the heirloom. Phone and desktop sizes.
const { chromium } = require('/opt/npm-tools/node_modules/playwright');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const [W,H]=process.argv[2]==='phone'?[390,844]:[900,640],tag=process.argv[2]==='phone'?'phone':'desk',isl=+(process.argv[3]||3);
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:tag==='phone',isMobile:tag==='phone'});const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,240))});p.on('pageerror',e=>errs.push('PAGE '+e.message.slice(0,240)));
await p.goto('file://'+path.join(__dirname,'..','dist','index.html'));await p.waitForTimeout(1200);await p.screenshot({path:path.join(__dirname,'shots',`hk_${tag}_1gate.png`)});
const gateOn=await p.evaluate(()=>document.querySelector('#gate').classList.contains('on'));await p.click('#gt-mute');await p.waitForTimeout(1200);
await p.click('#open-coll');await p.waitForTimeout(5000);await p.locator('#co-isl button').nth(4).click();await p.waitForTimeout(3500);await p.screenshot({path:path.join(__dirname,'shots',`hk_${tag}_2coll.png`)});
await p.locator('#co-fin button').nth(1).click();await p.waitForTimeout(1500);await p.click('#co-wind');await p.waitForTimeout(600);await p.click('#co-back');await p.waitForTimeout(900);
await p.evaluate(i=>CI.arrive(i),isl-1);await p.waitForTimeout(700);await p.click('#cd-go');await p.waitForFunction(()=>CI.E.mode==='play'&&!CI.E.ending,null,{timeout:90000});await p.waitForTimeout(1500);await p.click('#h-skipall');
await p.waitForFunction(()=>CI.E.mode==='reveal',null,{timeout:120000});await p.waitForTimeout(7000);await p.screenshot({path:path.join(__dirname,'shots',`hk_${tag}_3rev.png`)});
const st=await p.evaluate(()=>({heir:!!document.querySelector('#pc #heir'),dead:!!(CI.E.G&&CI.E.G.dead),gl:document.querySelectorAll('#gl').length,wind:!document.querySelector('#rv-wind').hidden}));
await p.click('#rv-wind');await p.waitForTimeout(500);await p.click('#rv-again');await p.waitForFunction(()=>CI.E.mode==='play'&&!CI.E.ending,null,{timeout:90000});await p.waitForTimeout(1200);const st2=await p.evaluate(()=>({heir:!!document.querySelector('#pc #heir'),gl:document.querySelectorAll('#gl').length}));
console.log(tag,'gate',gateOn,JSON.stringify(st),'again',JSON.stringify(st2),errs.filter(e=>!/GPU stall|GL Driver/.test(e)).slice(0,4).join(' | ')||'clean');await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});

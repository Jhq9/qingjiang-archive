// Run with Playwright installed: node tests/sign.cjs http://host:1999/
// Defaults to local files, Chrome/Edge via PW_CHANNEL or bundled Chromium.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const root=process.argv[2]||pathToFileURL(path.resolve('episode/index.html')).href;
async function test(browser,mode){
 const mobile=mode==='phone';
 const p=await browser.newPage({isMobile:mobile,hasTouch:mobile,viewport:mobile?{width:390,height:844}:{width:1366,height:768}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.setDefaultTimeout(root.startsWith('http')?20000:6500);
 async function play(actions){
   for(const id of actions.split(' ')){
     const sel=id==='desk'?'[data-case-launch]':id.startsWith('@')?'[data-cd="'+id.slice(1)+'"]':id.startsWith('#')?'[data-card="'+id.slice(1)+'"]':'[data-q="'+id+'"]';
     try{const b=p.locator(sel).last();if(mobile)await b.tap();else await b.click()}
     catch(e){console.log(mode,id,(await p.innerText('body')).slice(-460));throw e}
   }
 }
 async function shot(n){if(process.env.SHOTS){await p.waitForTimeout(480);await p.screenshot({path:path.join(process.env.SHOTS,'seven'+n+mode+'.jpg')})}}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qj.episode7.v1')));
 async function slide(id,value){await p.locator('#'+id).evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},value)}
 await p.goto(root);
 if(mobile){
   await p.evaluate(()=>[{answer:'direct'},{receipt:true,plan:'both'},{private:true,detail:'admit'},{result:'full'},{closedSwap:true,closedTrail:true},{closed:{photo:true,warn:true,early:true,writer:true,hidden:true}}].forEach((o,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify({done:true,...o}))));
   await p.click('[data-do=missing]');await play('end next7');
 }else await p.click('[data-do=sign]');
 await p.waitForURL('**/sign.html');await shot('title');
 if(mode==='paper'){
   await play('free call records files doc:soup back files doc:picture back desk #soup #picture @connect @exit fetch release back bind head:1 leaf:2 bindCheck back ledger book:1 lookup:clerk back report finding:1 proof:page report:1 finding:1 proof:clerk report:2 finding:0 sign');
   assert.equal((await state()).closed.clerk,true);assert.ok(!(await state()).told);assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');return;
 }
 if(mobile)await play('mute');
 await play('start last call crossing');await shot('site');
 if(mobile){const g=await state();assert.ok(g.picture&&g.overlay&&g.clocks&&g.slip&&g.machine&&g.echo&&g.soup&&g.cabinet)}
 if(!mobile){
   await play('travel records files chain stub:2 stub:3 stub:1 confirmChain');
   assert.ok(!(await state()).index);
   await play('stub:3 stub:1 stub:0 stub:4 cabinet');await shot('chain');
   await play('confirmChain back travel crossing');
   assert.ok((await state()).index);
 }
 await play('shard back witness back notes back clock railIn cue:0 cue:3 sync');
 assert.ok(!(await state()).time);
 const shown=await p.locator('[data-q="cue:0"]').innerText();
 await slide('adjust',53-Number(shown.slice(3,5)));await shot('clock');
 await play('sync back travel sedan car zone:0 zone:1 zone:2');await shot('car');
 await play('check test turn:3 test road segment:0:0 segment:1:1 join');
 assert.ok(!(await state()).route);
 await play('segment:0:1 segment:1:0');await shot('road');
 await play('join entrance name:book name:gao boot back travel records fetch');
 if(mobile)await play('release');
 else await play('source:0:1 source:1:2 source:2:1 request');
 await play('light capture');await slide('angle',-53);await play('capture');await slide('angle',56);await play('capture reverse');await shot('lamp');
 await play('bind head:1 leaf:2');await shot('bind');await play('bindCheck ledger book:1 lookup:stamp issuer:wu issuer:gao visit');await shot('ward');
 await play('interview accuse allow present:page write ward');
 assert.ok((await state()).told);
 await p.reload();await play('back report finding:1 proof:page report:1 finding:2 proof:order proof:told report:2 finding:2 proof:match sign');
 assert.ok(!(await state()).done);
 await play('proof:driver compareBags bags:motive');assert.match(await p.innerText('#clue'),/没有证据/);
 await play('bags:returned bags:copy report:2 sign');
 assert.match(await p.innerText('#clue'),/中途换人/);
 await play('proof:time proof:route sign');await shot('end');
 const g=await state();assert.equal(g.closed.car,2);assert.ok(g.closed.copies&&g.closed.bag&&g.closed.order&&g.closed.told&&g.closed.retracted);assert.equal(g.closed.index,!mobile);
 await p.reload();await play('end finale');await p.click('[data-op=open]');
 if(!mobile){
   await p.evaluate(()=>{const key='qj.finale.v1',run=JSON.parse(localStorage.getItem(key));run.files=run.files.slice(0,6);localStorage.setItem(key,JSON.stringify(run))});
   await p.reload();assert.match(await p.innerText('body'),/第七集的结案卷有变动/);
   p.on('dialog',d=>d.accept());await p.click('[data-op=update]');
 }
 assert.match(await p.innerText('[data-op="case-1"]'),/可以质证/);
 assert.match(await p.innerText('body'),/第七集/);
 await p.click('[data-op=draft]');await p.click('[data-op=seal]');assert.match(await p.innerText('body'),/路口车祸另立案卷/);assert.match(await p.innerText('body'),/原件安全/);
 assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');
}
(async()=>{const b=await chromium.launch({channel:process.env.PW_CHANNEL||undefined,headless:true});try{await Promise.all(['paper','solo','phone'].map(m=>test(b,m)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

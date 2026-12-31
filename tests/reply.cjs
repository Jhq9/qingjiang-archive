// Run with Playwright installed: node tests/reply.cjs http://host:1999/
// Defaults to local files, Chrome/Edge via PW_CHANNEL or bundled Chromium.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const root=process.argv[2]||pathToFileURL(path.resolve('episode/index.html')).href;
async function test(browser,mode){
 const mobile=mode==='dispatch'||mode==='authors';
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:768}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.setDefaultTimeout(4200);
 async function play(actions){
   for(const id of actions.split(' ')){
     const sel=id==='desk'?'[data-case-launch]':id.startsWith('@')?'[data-cd="'+id.slice(1)+'"]':id.startsWith('#')?'[data-card="'+id.slice(1)+'"]':'[data-q="'+id+'"]';
     try{await p.locator(sel).last().click()}
     catch(e){console.log(mode,id,(await p.innerText('body')).slice(-460));throw e}
   }
 }
 async function shot(n){if(process.env.SHOTS){await p.waitForTimeout(480);await p.screenshot({path:path.join(process.env.SHOTS,'four'+n+mode+'.jpg')})}}
 await p.goto(root);
 if(mode==='legacy'){
   await p.evaluate(()=>{
     const old=[{done:true,ext:true,lead17:true,sync:true,trial:true},{done:true,plan:'both',receipt:true},{done:true,private:true,admit:true,detail:'admit',bowl:true,code:true}];
     old.forEach((s,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify(s)));
   });
   await p.click('[data-do=door]');await p.click('[data-act=end]');await p.click('[data-act=reply]');
 }else await p.click('[data-do=reply]');
 await p.waitForURL('**/reply.html');await shot('title');
 if(mobile){
   await play('start ring accounts printer carbon keys keycopy atlas overlay use:carbon use:keyTag site:2 send');
   assert.match(await p.innerText('#clue'),/不符/);
   await play('site:1');await shot('atlas');
   await play('send cellar bag signal knock listen knock knock knock listen signal people @who:girl @ask:0 @ask:0 @exit report finish:full');
   assert.match(await p.innerText('#clue'),/终端|打印/);
   await play('finish:rescue end');assert.match(await p.innerText('#stage'),/救援报告/);
 }else{
   await play('start callKai forum');await p.fill('#query','网兜');await p.press('#query','Enter');
   await play('post:kit photo pipe grid');await shot('photo');
   await play('atlas use:pipe send');assert.match(await p.innerText('#clue'),/还有/);
   await play('use:grid overlay site:1');await shot('atlas');await play('send cellar closet listenTape back signal catTalk rescue accounts');
   await p.reload();await play('resume clock printer clock');await p.fill('#offset','6');await play('origin:32:0 origin:34:1');await shot('clock');
   await play('verify people @who:night @ask:0 @who:girl @ask:0 @ask:0 @exit');
   if(mode==='authors'){
     await play('desk #witness #clocks @connect @exit report finish:authors author:32:2 author:34:0 sign end');
     assert.match(await p.innerText('#stage'),/回帖人确认/);
   }else{
   if(mode!=='legacy')await play('travel office files file:steel accounts');
   await play('ledger bank row:1 seal');assert.match(await p.innerText('#clue'),/不符/);
   await play('row:1 row:0 row:2 row:4 row:5 row:7 row:8 seal wall #invoice '+(mode==='legacy'?'#metal':'#oldJob')+' @rel:矛盾 @connect');
   assert.match(await p.innerText('.dcNotice'),/8614/);
   await play('#oldCam #invoice @rel:待查 @connect @exit report finish:full author:32:0 author:34:2 attach:0 sign');
   assert.match(await p.innerText('#clue'),/隔墙/);
   await play('attach:1 sign');assert.match(await p.innerText('#clue'),/网名/);
   await play('author:32:2 author:34:0 sign end');await shot('end');
   assert.match(await p.innerText('#stage'),/180 万/);
   }
 }
 await p.reload();await play('end');assert.match(await p.innerText('#stage'),/35 楼/);
 assert.deepEqual(errors,[]);console.log(mode,'OK');await p.close();
}
(async()=>{
 const browser=await chromium.launch({channel:process.env.PW_CHANNEL||undefined});
 try{await Promise.all(['solo','legacy','dispatch','authors'].map(mode=>test(browser,mode)))}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

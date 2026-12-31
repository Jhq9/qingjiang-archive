// Run with Playwright installed: node tests/missing.cjs http://host:1999/
// Defaults to local files, Chrome/Edge via PW_CHANNEL or bundled Chromium.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const root=process.argv[2]||pathToFileURL(path.resolve('episode/index.html')).href;
async function test(browser,mode){
 const mobile=mode==='phone';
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
 async function shot(n){if(process.env.SHOTS){await p.waitForTimeout(480);await p.screenshot({path:path.join(process.env.SHOTS,'six'+n+mode+'.jpg')})}}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qj.episode6.v1')));
 await p.goto(root);
 if(mobile){
  await p.evaluate(()=>[{sync:true},{receipt:true},{echo:true},{authors:true,result:'authors'},{done:true,public:true,closedSwap:true,result:'both'}].forEach((v,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify(v))));
  await p.click('[data-do=pump]');await play('end missing');
 }else await p.click('[data-do=missing]');
 await p.waitForURL('**/missing.html');await shot('title');
 if(mobile)await play('mute');
 if(mode==='independent'){
   await play('independent open log back travel cafe billing seats seat:17 back monitor frame:1 tag frame:2 tag flip check identify:gray');
   assert.ok(!(await state()).face);
   await play('identify:white back desk @tab:people @who:zhou @ask:1 @exit');
   assert.equal((await state()).writer,true);
   await play('travel press audio record back desk @tab:people @who:port @ask:2 @exit dispatch target:1 attach:soundlog attach:horn send probe sample:0 sample:1 sample:2 sample:3 sample:4 sample:5');
   const found=Object.entries((await state()).samples).filter(([,v])=>v==='三声清晰').map(([i])=>+i);
   await play('unlock cell:'+(found[0]*3+found[1]-3)+' rescued press menu guidance report note:0:2 note:1:2 sign');
   assert.equal((await state()).result,'author');assert.equal((await state()).independent,false);
   assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');return;
 }
 if(mode==='early'){
   await play('start editor press audio listen record dispatch back travel yard horn dispatch');
 }else{
   await play('start open');await shot('blog');
   await play(mobile?'hide':'copy hide');assert.equal(!!(await state()).copy,!mobile);
   assert.equal((await state()).hidden,true);
   if(mobile)assert.ok((await state()).sent&&(await state()).swap);
   await play('albums album:1 compare:trip');await shot('album');
   await play('compare:pic log billing seats seat:9 seat:17 monitor frame:1 tag frame:2 tag check');
   assert.ok(!(await state()).face);await play('flip');await shot('monitor');
   await play('check people @who:zhou @ask:1 @exit');
   assert.ok((await state()).writer);
   await play('travel cafe');await shot('cafe');await play('travel press');
   if(mobile){
     await play('faxes job:2 job:1 leak:0 leak:2 contact:office contact:personal back');
     assert.ok((await state()).early);
   }
   await play('pager cargo bill:0 bill:2 fileBills');
   assert.equal(!!(await state()).freight,mobile);
   await play('bill:1 fileBills phone call:1 number:2 number:1 dispatch');
 }
 if(mode==='early')await play('target:2 attach:soundlog attach:horn send');
 else await play('target:2 attach:line attach:freight send');
 assert.ok(!(await state()).located);
 await play('target:1 send probe sample:0 sample:1 sample:2 sample:3 sample:4 sample:5');await shot('probe');
 const samples=Object.entries((await state()).samples).filter(([,v])=>v==='三声清晰').map(([i])=>+i);
 assert.equal(samples.length,2);
 const goal=samples[0]*3+samples[1]-3;
 await p.reload();await play('back');await shot('dock');
 await play('unlock cell:'+((goal+1)%9)+' cell:'+goal+' rescued press report note:0:0 note:1:0 sign');
 assert.ok(!(await state()).done);
 if(mode==='early'){
  await play('note:0:1 note:1:2 sign');assert.equal((await state()).result,'rescue');
 }else{
  await play('back photo');await shot('photo');
  if(mobile)await play('detail:0 detail:1 detail:2');
  else{
    const r=await p.locator('#print').boundingBox();
    for(const [x,y] of [[.27,.55],[.49,.79],[.84,.61]])await p.mouse.click(r.x+x*r.width,r.y+y*r.height);
  }
  await play('develop people @who:xu @ask:0 @who:wu @ask:1 @who:lin @ask:1 @exit report note:0:2 note:1:1 sign');
  assert.equal((await state()).result,'protect');assert.equal(!!(await state()).closed.early,mobile);await shot('end');
 }
 await p.reload();await play('end');assert.match(await p.innerText('body'),/第四天/);
 assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');
}
(async()=>{const b=await chromium.launch({channel:process.env.PW_CHANNEL||undefined,headless:true});try{await Promise.all(['independent','early','solo','phone'].map(m=>test(b,m)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

// Run with Playwright installed: node tests/pump.cjs http://host:1999/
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
 async function shot(n){if(process.env.SHOTS){await p.waitForTimeout(480);await p.screenshot({path:path.join(process.env.SHOTS,'five'+n+mode+'.jpg')})}}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qj.episode5.v1')));
 async function slider(id,value){
   await p.locator('#'+id).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},value);
 }
 await p.goto(root);
 if(mobile){
   await p.evaluate(()=>[{done:true,ticket:true},{done:true,receipt:true,plan:'both'},{done:true,private:true},{done:true,result:'full'}].forEach((s,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify(s))));
   await p.click('[data-do=reply]');await play('end pump');
 }else await p.click('[data-do=pump]');
 await p.waitForURL('**/pump.html');await shot('title');
 if(mode==='records'){
   await play('start pump dry back paper part:1');await slider('offset',-4);
   await play('seal back travel yard gate back road back desk #road #gate @connect #dry #order @rel:矛盾 @connect @exit');
   await play('beeper trace:0 trace:1 extension:old extension:outer back map node:b node:t node:p drive cross claim:0 show:0:order claim:0 cross claim:1 show:1:route cross claim:2 show:2:pager report finish:private');
   const result=await state();assert.equal(result.basis,'pager');assert.ok(!result.voice&&!result.taps&&result.done);
   assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');return;
 }
 if(mobile)await play('mute');
 await play('start opening yard map node:w node:p drive');
 assert.match(await p.innerText('#clue'),/封桥/);
 await play('clear gate map node:r node:t node:p drive');
 await play('people @ask:0 @ask:1 @ask:2 @exit');
 await play('map drive');
 assert.match(await p.innerText('#clue'),/门岗/);
 await play('clear node:b node:t node:p');await shot('map');
 await play('drive back cross claim:2 show:2:voice');
 assert.ok(!(await state()).admit);
 await play('back travel pump');await shot('site');
 await play('dry back paper part:1 seal');
 assert.ok(!(await state()).order);
 await slider('offset',-4);await shot('paper');await play('seal back');
 await p.reload();await play('back cross claim:1 show:1:route cross claim:0 show:0:order claim:0 cross claim:2 show:2:voice report finish:private');
 assert.equal((await state()).result,'case');
 await play('back travel lab');await shot('lab');
 await play('cam back mix listen extract');assert.ok(!(await state()).track);
 await slider('balance',97);
 await p.waitForFunction(()=>deck.every(a=>a.currentTime>0&&a.error===null),null,{timeout:4000});
 assert.equal(await p.evaluate(()=>deck.every(a=>a.muted)),mobile);
 assert.equal(await p.evaluate(()=>deck[1].volume),.97);
 await shot('mix');await play('extract back');assert.ok(await p.evaluate(()=>deck.every(a=>a.paused)));
 if(mobile){
   assert.ok((await state()).machine&&(await state()).meal&&(await state()).road);
   await play('desk #track #meal @connect @exit');
 }else await play('desk @tab:people @who:radio @ask:0 @who:wife @ask:0 @exit');
 await play('light');await slider('overlay',-6);await play('verify:yes verify:check back travel office proof review');
 assert.ok(!(await state()).ready);
 await play('cut:0 cut:1 cut:2 cut:4 review');assert.ok(!(await state()).ready);
 await play('cut:4 review');await shot('news');
 await play('back desk #cam #press @connect @exit files doc:machine back cross claim:3 show:3:machine report finish:press');
 assert.equal((await state()).result,'both');assert.equal((await state()).public,true);
 await shot('end');await p.reload();await play('end');
 assert.match(await p.innerText('body'),/匿名稿/);
 assert.deepEqual(errors,[]);await p.close();console.log(mode,'OK');
}
(async()=>{const b=await chromium.launch({channel:process.env.PW_CHANNEL,headless:true});try{await Promise.all(['records','solo','phone'].map(m=>test(b,m)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

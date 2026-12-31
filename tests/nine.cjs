const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=process.argv[2]||pathToFileURL(require('node:path').resolve('episode/index.html')).href;
async function run(browser,carry){
 const p=await browser.newPage({viewport:carry?{width:360,height:800}:{width:1366,height:768}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(2800);
 const click=id=>p.locator('[data-cd="'+id+'"]').click();
 const pick=id=>click('nine:'+id);
 const q=id=>p.locator('[data-q="'+id+'"]').last().click();
 const content=()=>p.innerText('.nmBook');
 async function enter(i){
   const url=new URL(['index','night','door','reply','pump'][i-1]+'.html',root).href;
   await p.goto(url);
   await p.evaluate(i=>localStorage.setItem('qj.episode'+i+'.v1',JSON.stringify({
     started:true,room:i===2?'ride':'hall',place:i===5?'pump':'office',visits:[],admit:true,selected:[],receipts:[],search:''
   })),i);
   await p.reload();
   await p.getByText('继续调查',{exact:true}).click();
   await p.locator('[data-case-launch]').click();
   await click('tab:nine');
   assert.ok(await p.locator('.dcTop').evaluate(el=>el.scrollWidth<=el.clientWidth));
 }
 if(carry){
   await enter(1);await pick(1);assert.match(await content(),/红蜻蜓/);
   await enter(2);await pick(0);assert.match(await content(),/应当/);
   await p.locator('.nmDial input').evaluate(el=>{el.value=-4;el.dispatchEvent(new Event('input'))});
   await pick(-4);assert.match(await content(),/灯箱/);
   await enter(3);await pick(0);
   await enter(4);await p.locator('.nmLamp button').click();assert.match(await content(),/3.5 kW/);
   await pick(0);await pick(1);
 }
 await enter(5);
 await pick('open');assert.match(await content(),/空着的那一行/);await pick('retry');
 if(!carry){
   await pick('lamp');assert.match(await content(),/没凑齐/);
   await pick('meter');await pick('light');
 }
 await pick('lamp');assert.match(await content(),/六分钟的灯/);
 await pick('retry');await pick('consent');
 if(!carry){await pick('name');assert.match(await content(),/还得去找/);await pick('slip')}
 await pick('name');
 const title=carry?'灯亮的时候':'阿芹的名字';
 assert.match(await content(),new RegExp('后记　·　'+title));
 await click('exit');await q('report');await q('nine');assert.ok((await content()).includes(title));
 await click('exit');await q('report');await q('finish:private');await p.reload();await q('end');
 assert.ok((await p.innerText('#stage')).includes(title));
 assert.deepEqual(errors,[]);console.log(title,'OK');
}
(async()=>{const browser=await chromium.launch({headless:true});try{await Promise.all([run(browser,true),run(browser,false)])}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});

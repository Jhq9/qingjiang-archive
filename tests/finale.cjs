const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.argv[2]||require('node:url').pathToFileURL(require('node:path').resolve('episode/index.html')).href;
const good=[
 {answer:'direct',lead17:true,backup:true},{plan:'both',receipt:true},{detail:'move',private:true},
 {result:'full'},{closedTrail:true,closedSwap:true,closedBasis:'pager',public:true},
 {closed:{warn:true,writer:true,hidden:true,photo:true,early:true}},{closed:{page:true,order:true,car:1,clerk:true}}
];
async function test(browser,mobile){
 const p=await browser.newPage({viewport:mobile?{width:360,height:760}:{width:1366,height:768}});
 p.setDefaultTimeout(3500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.on('dialog',d=>d.accept());
 const click=async ids=>{for(const id of ids.split(' '))await p.click('[data-op="'+id+'"]')};
 const body=()=>p.innerText('body');
 const state=i=>p.evaluate(i=>JSON.parse(localStorage.getItem('qj.episode'+i+'.v1')),i);
 const seed=files=>p.evaluate(arr=>arr.forEach((f,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify({done:true,...f}))),files);
 const go=name=>p.goto(new URL(name+'.html',root).href);
 await p.goto(root);
 if(mobile){
   await seed(good);
   await p.click('[data-do=missing]');await p.click('[data-q=end]');await p.click('[data-q=finale]');
 }else await p.click('[data-do=finale]');
 await click('open');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 if(mobile){
   for(const [i,j] of [0,2,1,1].entries()){
     await click('case-'+i+' answer-'+i+'-'+((j+1)%3));
     assert.ok(await p.innerText('#notice'));
     await click('answer-'+i+'-'+j+' desk');
   }
   await click('draft confront wrong join radio record');
   assert.doesNotMatch(await body(),/收音机里传出小满/);
   await click('desk draft ask approve radio record');
   await p.reload();
   assert.match(await body(),/实际受益人身份/);
   assert.match(await body(),/我是自己喊到人的/);
   await click('desk draft seal');assert.match(await body(),/内部移交/);
   await seed([{answer:'gentle'},{plan:'seal'},{detail:'scrap'},{result:'rescue'},{public:false},{closed:{}},{closed:{page:true,clerk:true,car:0}}]);
   await p.reload();assert.match(await body(),/实际受益人身份/);assert.match(await body(),/结案卷有变动/);
   await click('desk case-1 defer-1 draft seal');assert.doesNotMatch(await body(),/实际受益人身份/);assert.match(await body(),/按原申请拨出/);
   await click('restart case-0');assert.equal(await p.locator('[data-op^="fetch-"]').count(),2);
 }else{
   await click('case-1 fetch-1-0 fetch-1-1 answer-1-2 desk case-0 fetch-0-0 desk');
   await p.reload();await click('case-2');assert.match(await body(),/外勤已全部/);
   await click('desk draft seal');assert.match(await body(),/九点差一分/);assert.match(await body(),/暂停拨付/);
   await click('restart draft seal');assert.match(await body(),/按原申请拨出/);
 }
 assert.deepEqual(errors,[]);
 console.log(mobile?'full archive OK':'standalone OK');
 await p.close();
}
async function endings(browser){
 const p=await browser.newPage({reducedMotion:'reduce'});
 p.setDefaultTimeout(4500);
 p.on('dialog',d=>d.accept());
 await p.goto(root);
 await p.evaluate(files=>files.forEach((v,i)=>localStorage.setItem('qj.episode'+(i+1)+'.v1',JSON.stringify({...v,done:true}))),good);
 await p.click('[data-do=finale]');
 const click=id=>p.click('[data-op="'+id+'"]');
 const routes=[
  ['',false,false,'明天再来'],['0',false,false,'栏杆之外'],['1',false,false,'九点差一分'],
  ['2',false,false,'旧机器的新发票'],['3',false,false,'请别替我报平安'],
  ['01',false,false,'水塔下的第二页'],['12',false,false,'两张不同的回单'],
  ['12',true,false,'藏在登记人背后的人'],['0123',false,true,'他们自己的声音'],
  ['0123',false,false,'封存的四份原件'],['0123',true,false,'只录给你听'],['0123',true,true,'请把这一页翻过来']
 ];
 for(const [ids,joined,radio,title] of routes){
   await click(ids?'restart':'open');
   for(const i of ids){
     await click('case-'+i);await click('answer-'+i+'-'+[0,2,1,1][i]);await click('desk');
   }
   await click('draft');
   if(joined){await click('confront');await click('join')}
   if(radio){await click('radio');await click('record')}else await click('seal');
   assert.equal(await p.innerText('h1'),title);
   if(title==='只录给你听')assert.match(await p.innerText('main'),/拔掉通往总控室的线/);
   const text=await p.innerText('main');
   assert.equal(text.includes('暂停拨付'),ids.includes('1'));
   assert.equal(text.includes('已付的 180 万元启动追缴'),ids.includes('2'));
   assert.equal(text.includes('实际受益人身份'),joined);
 }
 console.log(routes.length,'ending titles OK');await p.close();
}
async function links(browser){
 const p=await browser.newPage();p.setDefaultTimeout(2800);
 await p.goto(root);
 async function start(i,prior){
   await p.evaluate(n=>localStorage.removeItem('qj.episode'+n+'.v1'),i+1);
   await p.evaluate(([i,v])=>localStorage.setItem('qj.episode'+i+'.v1',JSON.stringify({done:true,...v})),[i,prior]);
   await p.goto(new URL(['','night','door','reply','pump','missing'][i]+'.html',root).href);
   await p.locator('button.primary').first().click();
   return p.evaluate(n=>JSON.parse(localStorage.getItem('qj.episode'+n+'.v1')),i+1);
 }
 assert.ok((await start(1,{answer:'direct',handover:{answer:'gentle'}})).fuel);
 assert.equal((await start(2,{plan:'seal'})).prior,'seal');
 for(const [detail,k] of [['admit','keyTag'],['scrap','print'],['move','west']]){
   const s=await start(3,{detail,admit:true,scrap:true});assert.ok(s[k]);assert.equal([s.keyTag,s.print,s.west].filter(Boolean).length,1);
 }
 const rescue=await start(4,{result:'rescue',duplicate:true,transfer:true});assert.ok(!rescue.machine&&!rescue.authorReport);
 assert.ok((await start(4,{result:'full'})).machine);
 assert.ok((await start(5,{public:false,closedTrail:true})).line);
 assert.ok((await start(5,{public:true})).freight);
 console.log('handover OK');
}
(async()=>{const b=await chromium.launch();try{await Promise.all([links(b),test(b,true),test(b,false),endings(b)])}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

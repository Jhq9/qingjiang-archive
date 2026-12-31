const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=process.argv[2]||require('node:url').pathToFileURL(path.resolve('episode/index.html')).href;
async function play(browser,mobile){
 const page=await browser.newPage({viewport:mobile?{width:375,height:820}:{width:1440,height:900},reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 page.on('dialog',d=>d.accept());
 page.setDefaultTimeout(3500);
 const click=async ids=>{
   for(const id of ids.split(' ')){
     await page.locator(id.startsWith('@')?'[data-op="'+id.slice(1)+'"]':'[data-e="'+id+'"]').first().click();
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id);
   }
 };
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('qj.finale.v1')));
 const body=()=>page.innerText('body');
 const shot=async name=>{if(!process.env.SHOTS)return;
    await page.evaluate(async()=>{const img=new Image();img.src=document.body.dataset.scene+'.jpg';await img.decode()});
    await page.screenshot({path:path.join(process.env.SHOTS,'eight'+name+(mobile?'mobile':'')+'.jpg')})};
 const slide=async(id,key)=>page.locator('#'+id).press(key);
 await page.goto(new URL('finale.html',root).href);
 await shot('title');
 await click('@begin family hub');
 await shot('hub');
 await click('mode memo');
 await page.fill('#personal','把单子给我？');
 await page.reload();
 assert.equal((await state()).eight.notes,'把单子给我？');
 await click('mode @desk @case-0');
 assert.equal(await page.locator('[data-op^="answer"]').count(),0);
 await click('film frame:1 pin:10 frame:2 pin:20');
 await shot('film');
 await click('frame:3 pin:30 sight limit:1 secure');
 assert.match(await body(),/磁带没有中断/);
 await slide('walk8','End');
 await shot('sight');
 await click('secure cross show:bluff show:gate show:undo show:tool show:face show:tool show:blind echo');
 await click('listen');
 await page.waitForFunction(()=>document.querySelector('#seek8').valueAsNumber>0.15);
 await click('listen back2');
 await shot('echo');
 await slide('shift8','Home');
 for(let i=0;i<3;i++)await slide('shift8','ArrowRight');
 await click('ask8:1 echoCheck');
 assert.equal((await state()).eight.echo,true);
 await click('hub timeline track:3 track:1 track:5 track:0 track:4 track:2 sync');
 assert.ok((await state()).eight.line);
 await click('@desk @case-0 @answer-0-0 @draft @seal');
 assert.equal(await page.innerText('h1'),'最后那张交验联');
 await click('@desk @case-0 @defer-0 hub phone call:qin phone call:lu dial:lu cross show:lu');
 assert.ok((await state()).eight.motive);
 await shot('gao');
 await click('hub fund put:1 put:2 put:3 verify hub posts put:3 put:2 put:0 put:1 verify @desk');
 assert.equal((await state()).eight.post,true);
 await click('@case-0 @answer-0-0 @desk @case-1 @fetch-1-0 @fetch-1-1 @answer-1-2 @desk @case-2 @fetch-2-1 @answer-2-1 @desk @case-3 @answer-3-1 @draft @confront @join @radio');
 await shot('mic');
 await click('@record');
 await page.reload();
 assert.match(await body(),/没有剪掉的五秒/);
 assert.match(await body(),/白跑一趟/);
 await click('@desk @draft @radio air:radio @record');
 assert.match(await body(),/作废带上的签名/);
 await click('@desk @draft @radio air:page @record');
 assert.match(await body(),/淡一点/);
 await click('@desk hub phone');
 assert.equal(await page.locator('[data-e^="call:"]').count(),0);
 await click('@desk @draft @seal');
 assert.match(await body(),/只录给你听/);
 await click('@restart hub phone call:qin dial:qin timeline track:3 track:1 track:5 track:0 track:4 track:2 sync @desk @draft @seal');
 assert.match(await body(),/有人替他开了灯/);
 await click('@restart hub phone call:zhou dial:zhou posts put:3 put:2 put:0 put:1 verify @case-3 @answer-3-1 @draft @seal');
 assert.match(await body(),/孙德明被传唤/);
 await page.evaluate(()=>{
    localStorage.setItem('qj.finale.v1',JSON.stringify({
      files:[null,null,{private:true},{result:'authors'},null,{hidden:true,writer:true},{car:2,order:true,copies:true,page:true}],
      calls:[],findings:[0,1,3],done:true,public:false
    }));
 });
 await page.reload();
 await click('@expand hub @desk @draft @question @questionReceipt @ask @approve @radio air:girl @record');
 assert.match(await body(),/二十七秒的留白/);
 assert.deepEqual((await state()).findings,[1,3]);
 assert.equal((await state()).questioned,true);
 assert.deepEqual(errors,[]);
 console.log(mobile?'mobile OK':'desktop OK');
 await page.close();
}
(async()=>{
 const b=await chromium.launch({channel:process.env.PW_CHANNEL});
 try{for(const m of [false,true])await play(b,m)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

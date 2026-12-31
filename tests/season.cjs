// No preloaded cases. All progress, including the finale, comes from visible controls.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.argv[2]||require('node:url').pathToFileURL(require('node:path').resolve('episode/index.html')).href;
async function play(browser,full){
 const p=await browser.newPage({isMobile:!full,hasTouch:!full,viewport:full?{width:1366,height:768}:{width:390,height:844},reducedMotion:'reduce'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.setDefaultTimeout(root.startsWith('http')?20000:5000);
 let attr='do',step;
 const title=async()=>console.log(full?'archive':'urgent',p.url().split('/').pop(),(await p.innerText('#stage')).slice(0,24));
 async function use(sequence){
   for(step of sequence.split(' ')){
     if(step.includes('=')){
       const [id,value]=step.split('=');
       const box=p.locator('#'+id);
       if(await box.getAttribute('type')==='range'){
         await box.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},value);
       }else{
         await box.fill(value);if(id!=='offset')await box.press('Enter');
       }
       continue;
     }
     const selector=step==='desk'&&attr!=='op'?'[data-case-launch]':step.startsWith('@')?'[data-cd="'+step.slice(1)+'"]':step.startsWith('#')?'[data-card="'+step.slice(1)+'"]':'[data-'+attr+'="'+step+'"]';
     const control=p.locator(attr==='e'?selector+':visible':selector).last();
     if(full)await control.click();else await control.tap();
   }
 }
 async function next(action,file,field){
   await title();await use(action);await p.waitForURL('**/'+file+'.html');attr=field;
 }
 try{
 if(root.startsWith('http')){
   await p.goto(new URL('../',root).href);
   const link=p.locator('a[href="episode/index.html"]');
   if(await link.count()){
     if(full)await link.click();else await link.tap();
     await p.waitForURL('**/episode/index.html');
   }else await p.goto(root);
 }else await p.goto(root);
 await use('start resume phone close phone guard close file bag flip close phone listener close tape seek=16 mark close studio duty close window sync delta=-40 verify close log video face counter match1 close trial lu ask showpair admit office');
 await use('board pick-guard pick-death check board pick-sync pick-trial check board pick-log pick-video check board cut-1 cut-2 cut-3 wife '+(full?'gentle':'direct')+' soup bland fileCase');
 await next('night','night','id');
 await use('start page ride tickets trip-1 ask map long minute=22 visit shift witness lathe plate ledger sheet-0 sheet-4 compare close');
 if(full)await use('desk #oil #plate @connect @exit');
 await use('tower ladder trace angle angle angle request code=C17 phone explain confirm code=8614 draft report decision '+(full?'both':'protect')+' end');
 await next('door','door','act');
 await use('start knock message resume audio shift=-1200 align close eye hall desk #echo #eye @connect @exit fuse switch-1 inspect close bed repair close bowl close desk #repair #fuse @rel:矛盾 @connect @tab:people');
 if(full)await use('@who:kai @ask:0 @ask:0');
 await use('@who:li @ask:0');
 if(full)await use('@ask:1');
 await use('@exit forum ip line close report give-telecom '+(full?'give-scrap':'give-move')+' send');
 await next('reply','reply','q');
 if(full){
   await use('start ring accounts printer carbon keys keycopy atlas overlay use:carbon use:keyTag site:1 send cellar closet listenTape back signal knock knock knock listen accounts clock offset=6 origin:32:0 origin:34:1 verify people @who:night @ask:0 @who:girl @ask:0 @ask:0 @exit');
   await use('ledger bank row:0 row:2 row:4 row:5 row:7 row:8 seal wall #invoice #metal @rel:矛盾 @connect @exit report finish:full author:32:2 author:34:0 attach:1 sign end');
 }else{
   await use('start callKai forum query=网兜 post:kit photo pipe grid atlas use:pipe use:grid overlay site:1 send cellar bag signal knock listen knock knock knock listen signal people @who:girl @ask:0 @ask:0 @exit report finish:rescue end');
 }
 await next('pump','pump','q');
 await use('start pump dry back paper part:1 offset=-4 seal back travel yard gate back road back desk #road #gate @connect #dry #order @rel:矛盾 @connect @exit');
 if(full)await use('desk @tab:people @who:wu @ask:0 @exit');
 else await use('beeper trace:0 trace:1 extension:outer back');
 await use('map node:b node:t node:p drive cross claim:0 show:0:order claim:0 cross claim:1 show:1:route cross claim:2 show:2:pager');
 if(full)await use('back travel lab cam back mix balance=97 extract back desk #track #meal @connect @exit light overlay=-6 verify:check back travel office proof cut:0 cut:1 cut:2 review back desk #cam #press @connect @exit files doc:machine back cross claim:3 show:3:machine report finish:press');
 else await use('report finish:private');
 await next('missing','missing','q');
 if(full)await use('start open copy hide albums album:1 compare:trip compare:pic log billing seats seat:17 monitor frame:1 tag frame:2 tag flip check people @who:zhou @ask:1 @exit travel press faxes job:1 leak:2 contact:personal back pager phone call:1 number:1 dispatch target:1 attach:line attach:freight send');
 else await use('start editor press audio listen record dispatch back travel yard horn dispatch target:1 attach:soundlog attach:horn send');
 await use('probe sample:0 sample:1 sample:2 sample:3 sample:4 sample:5');
 const signals=await p.locator('[data-q^="sample:"]').allInnerTexts();
 const [a,b]=signals.flatMap((v,i)=>v.includes('三声清晰')?[i]:[]);
 assert.ok(b>=3);
 await use('unlock cell:'+(a*3+b-3)+' rescued press');
 if(full)await use('photo detail:0 detail:1 detail:2 develop people @who:xu @ask:0 @who:wu @ask:1 @who:lin @ask:1 @exit report note:0:2 note:1:1 sign');
 else await use('report note:0:1 note:1:2 sign');
 await next('next7','sign','q');
 if(full){
   await use('start last call crossing shard back witness back notes back clock railIn cue:0 cue:3');
   const raw=await p.innerText('[data-q="cue:0"]');
   await use('adjust='+(53-Number(raw.slice(3,5)))+' sync back travel sedan car zone:0 zone:1 zone:2 check turn:3 test road segment:0:1 segment:1:0 join entrance name:gao boot back travel records fetch release light angle=-53 capture angle=56 capture reverse bind head:1 leaf:2 bindCheck ledger book:1 lookup:stamp issuer:gao visit interview present:page write ward');
   await use('travel records files chain stub:2 stub:0 stub:4 confirmChain back report finding:1 proof:page report:1 finding:2 proof:order proof:told report:2 finding:2 proof:match proof:driver proof:time proof:route compareBags bags:copy report:2 sign');
 }else{
   await use('free call records files doc:soup back files doc:picture back desk #soup #picture @connect @exit fetch release back bind head:1 leaf:2 bindCheck back ledger book:1 lookup:clerk back report finding:1 proof:page report:1 finding:1 proof:clerk report:2 finding:0 sign');
 }
 await next('finale','finale','op');
 if(full){
   await use('begin');attr='e';
   await use('family film frame:1 pin:10 frame:2 pin:20 frame:3 pin:30 sight walk8=95 limit:1 secure cross show:face show:tool show:blind echo shift8=-7 ask8:1 echoCheck hub');
   await use('timeline track:3 track:1 track:5 track:0 track:4 track:2 sync phone call:lu dial:lu cross show:lu');
   attr='op';await use('desk');
 }else await use('open');
 assert.equal(await p.locator('.row').count(),7);
 assert.doesNotMatch(await p.innerText('main'),/没有结案卷/);
 if(full){
   await use('case-0 answer-0-0 desk case-1 answer-1-2 desk case-2 answer-2-1 desk case-3 answer-3-1 draft question questionCar questionPaper questionReceipt confront join ask approve radio');
   attr='e';await use('air:girl');attr='op';await use('record');
 }
 else await use('case-1 fetch-1-1 answer-1-2 draft seal');
 await p.reload();
 const end=await p.innerText('main');console.log('通关',await p.innerText('h1'));
 assert.equal(end.includes('收音机里传出小满'),full);
 if(full)assert.match(end,/一通原本要落空的预言/);
 assert.equal(end.includes('原件安全'),full);
 assert.equal(end.includes('送达联夹在'),full);
 assert.match(end,full?/驾驶人已经查实/:/路口案仍在调查/);
 assert.equal(end.includes('已付的 180 万元启动追缴'),full);
 assert.match(end,/1280 万元在出账前暂停拨付/);
 assert.match(end,full?/实际受益人身份/:/九点差一分/);
 assert.deepEqual(errors,[]);
 }catch(e){console.error(step,errors,(await p.innerText('body')).slice(-470));throw e}
 finally{await p.close()}
}
(async()=>{const b=await chromium.launch();try{const result=await Promise.allSettled(process.env.ONE?[play(b,true)]:[play(b,true),play(b,false)]);for(const x of result)if(x.reason)throw x.reason}finally{await b.close()}})().catch(e=>{console.error(e.message);process.exitCode=1});

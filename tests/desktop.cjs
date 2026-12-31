const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.argv[2]||require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href;
async function check(browser,width,height){
 const mobile=width<1000;
 const p=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(12000);
 const click=el=>mobile?el.tap():el.click();
 await p.goto(root);
 assert.equal(await p.locator('.case-card').count(),5);
 const link=await p.locator('.story-entry').boundingBox();
 assert.ok(link.y>=0&&link.y+link.height<=height);
 await click(p.locator('#chk-boot-rain'));await click(p.locator('#btn-enter-desktop'));
 for(const k of ['files','search','bbs','notebook','decrypt','deduction']){
   await click(p.locator('.desktop-icon[data-open="'+k+'"]'));
   const win=p.locator('#win-'+k);
   const box=await win.boundingBox();
   assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width&&box.y+box.height<=height,JSON.stringify([k,box]));
   if(k==='files'&&await p.locator('.file-item').count())await click(p.locator('.file-item').first());
   if(k==='notebook')await p.fill('#free-notes','清江试记');
   await click(win.locator('[data-close]'));
   assert.ok(await win.isHidden());
 }
 assert.deepEqual(errors,[]);
 console.log(width,height,'OK');await p.close();
}
(async()=>{const b=await chromium.launch();try{await Promise.all([[1366,768],[390,844],[360,740],[844,390]].map(size=>check(b,...size)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

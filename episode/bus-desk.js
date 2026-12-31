'use strict';
const station=createDesk({
 state:()=>run,save,stop,notify:toast,muted:()=>muted,refresh:resume,
 cards:r=>({
   ...Object.fromEntries(Object.entries(evidence).filter(([k])=>r[k])),
   ...(before.ticket?{meal:['旧案 · 饭票','宋明远的饭票背面，铅笔写着西仓二号机。']}:{}),
   ...(before.lead17?{stub:['旧案 · 检修梯存根','保安提供，红签 C-17。']}:{}),
   ...(r.fuel?{oil:['领油单','车队保留的副本上，8614 号每周领一次油。']}:{}),
   ...(r.live?{scrap:['拆解批文','厂里回复，六月后这台车床再也没有开过。']}:{}),
   ...(r.copyOil?{backupOil:['调派回执','车队愿意协助保住设备。']}:{}),
 }),
 events:[
   ['family',r=>r.family==='gentle','陈素芬 · 转交','保安送来一张领油单','“你给我看了他那晚跑出去的时间，我就去道了谢。他说老宋领油那天，他也在。”领油单已上墙，可以对照机器铭牌。'],
   ['review',r=>r.family==='direct','陈素芬 · 复核','初检单夹着一封信','“你说最晚十点三十五。我把老宋那天干的活挨个问了一遍。厂里说早停了，可车队还在送油。”可直接找余兰查厂外凭据。'],
   ['a',r=>r.shift,'余兰 · 传呼','有人在打听夜班','别把我爸的名字转给厂里。你要查机床，我可以帮你问问车队。'],
   ['b',r=>r.live,'档案室留话','西仓单据明早清走','抓紧联系余兰。用注销批文和生产凭证查领油记录，有机会调车协助。'],
   ['c',r=>r.hung,'长途台','来电者要求换接线员','上次提到厂办后他挂断了。先向他解释材料怎么保管，再核对出厂号。'],
   ['d',r=>r.copyOil,'夜班调度','派车申请获批','车队按领油单找到了机器，另一组可以看守车间。现在能同时保住人证与实物。'],
   ['e',r=>r.receipt&&before.lead17,'档案室 · 小吴','和保安的旧存根相符','C-17 在入架前被改列过一次。两张凭据已并卷。']
 ],
 link(r,has,a,b,rel){
   const match=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
   if(rel==='矛盾'&&match('scrap','live')){
     r.audit=true;return '两张厂内单据相冲突。问余兰，有没有第三方保存的记录？';
   }
   if(rel==='印证'&&(match('oil','plate')||match('oil','live'))){
     r.copyOil=true;return '领油单的出厂号一致，车队同意派人旁证。结案时能多一项选择。';
   }
   if(match('route','air'))return '广播和到站相吻合，但售票员没有查过乘客身份。';
   if(match('meal','plate'))return '饭票的二号机与喷漆相符。厂里是否还有别的二号设备？';
 },
 people(r){
   const list=[{id:'yu',name:'余兰',caption:'公交车队　/　乙班',
     greeting:r.promised?'“你答应过我，不把我爸的名字交给厂里。”':r.shift?'“你想找我爸干什么？”':'“那天的票根还在吗？”',
     choices:[
       ...(r.shift&&!r.promised?[['承诺把证人姓名单独封存','你别把我爸的名字报给厂里。我替你想办法，找个不用签字的东西。',65,{promised:true}]]:[]),
       ...(r.audit?[r.promised?['请她查厂外的凭据','车队留着一张派工单。你去看看，谁替那台车床领过油。',67,{fuel:true}]:['追问父亲签名','“你先说清楚，这张单子会交给谁？”',0,{worried:true}]]:[]),
       ['问那晚谁送宵夜',r.route?lines[35]:'“先帮我想起来是哪趟，最近总加班。”',r.route?35:0,{}]
     ]}];
   if(r.shift)list.push({id:'shen',name:'沈默',caption:'长途台　/　留言转交',
     greeting:r.hung&&!r.trust?'“我没忘记你说过要转交厂办。”':r.trust?'“好。这回我只跟你核对编号。”':'“再有人拿信去问厂里，谁敢说实话？”',
     choices:[
       ['确认不向厂方透露原信来源','“行，那就用机号对一遍。”',0,{trust:true}],
       ['询问他为何不直接回来','“我那晚在车窗里看见自己的脸，嘴没动，声音却还在说。”',0,{}]
     ]});
   return list;
 }
});

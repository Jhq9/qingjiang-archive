'use strict';
const station=createDesk({
 state:()=>s,save,stop:hush,notify:toast,muted:()=>muted,refresh:()=>room(scene),
 cards:r=>({
   ...Object.fromEntries(Object.entries(facts).filter(([k])=>r[k])),
   ...(r.call?{claim:['初查 · 主播在场','按节目表，沈默应在 23:30 下班。']} :{}),
   ...(r.luLead?{mail:['陆建军 · 挂号信','据称接到厂里一封挂号信，没见过寄件人。']}:{}),
   ...(r.backup?{copy:['台内留底','监听原带已封存，末尾有人询问能不能去掉火车声。']}:{}),
   ...(r.ext?{extension:['内线 302','22:41 来电，由厂办接入电台。来电者知道试音的内容。']}:{}),
   ...(r.lead17?{code17:['检修梯 · 存根','那一盘送到西仓去了，红签 C-17。']}:{}),
 }),
 events:[
   ['a',r=>r.mark,'台内传呼','监听带明早要复用','值机员问这盘带子还留不留。可回访听众，请她转接编辑，先留副本。陆建军交接班后就会清柜。'],
   ['b',r=>r.backup,'晚班编辑','原带已转存','带尾多出一通厂办来电，回访陆建军核实。'],
   ['c',r=>r.admit&&!r.backup,'台内传呼','机房已经清柜','备用监听带被覆盖。播出带和试音带仍在。听众家里也许还留着没剪的尾段。'],
   ['d',r=>r.ext,'门房','内线登记已补传','厂里 302 在 22:41 问过火车声。西仓的岗亭也归这部内线转接，不能据此认定来电人。'],
   ['e',r=>r.lead17,'保卫科','水塔脚下有一只空机柜','登记卡上是 C-17，下一集可直接用这张存根追查。']
 ],
 link(r,has,a,b,rel){
   if(rel==='矛盾'&&[a,b].includes('claim')&&[a,b].includes('duty')){
     r.conflict=true;return '下班时间出自节目表，签退有本人笔迹。可据此重新询问陆建军。';
   }
   if(rel==='印证'&&[a,b].includes('extension')&&[a,b].includes('ticket')){
     r.lead17=true;return '请保安从西仓这一头查了内线。他找到一张检修梯录像存根。';
   }
   if(rel==='印证'&&links.some(l=>l[1].includes(a)&&l[1].includes(b)))return '已标为相互印证。对应的推演会带入这组原件。';
   if([a,b].includes('death')&&[a,b].includes('duty'))return '签退只记录离开的时刻，不能证明沈默之前一直在播音室。';
 },
 people(r){
   const direct=r.pressFirst&&!r.repaired;
   return [
     {id:'listener',name:'听众 · 王姐',caption:'江南路　/　8351',
      greeting:r.backup?'“你托我的事办妥了，原带交给晚班编辑了。”':r.admit?'“编辑说磁带已经洗过了。我家还有一面没寄出去。”':'“我家这边可听不见火车。要不要我找当晚的编辑？”',
      choices:[
        ...(!r.mark?[['那晚家附近有火车吗？',calls.listener[2],7,{listener:true}]]:[]),
        ...(r.mark&&!r.backup&&!r.homeTape?[r.admit?['请她寄来另一面','“尾段有人问能不能去掉火车声。原带没了，听不清来电号码。”',0,{homeTape:true}]:
          ['请编辑先把当夜监听带转存','“行，趁他还没交班。”',0,{backup:true}]]:[]),
        ['问她听到节目后做了什么','“我拨了热线。响到第三声，断了。再拨，就一直占线。”',0,{rang:true}]
      ]},
     {id:'lu',name:'陆建军',caption:'电台　/　谈话记录',
      greeting:r.ext?'“你记清楚，我只听见那边报了个分机号。”':direct?'“你又要拿录像压我？”':r.luLead?'“挂号信的事，我上回跟你提过。”':'“你想了解哪段节目？”',
      choices:[
        ...(direct?[['说明只核对播出，不给他扣杀人罪名','“那你就把我说的每一个字都写下来。”',0,{repaired:true}]]:[]),
        ...(!r.luLead?[['先问最近一次收信', '“小沈拿着挂号信找过我。”',0,{luLead:true}]]:[]),
        ...(r.conflict?[['出示节目表与签退冲突','“好，我承认是我叫他先走的。挂号信的登记在厂办。”',0,{luLead:true,repaired:true}]]:[]),
        ...(r.backup||r.homeTape?[direct?['追问监听带','你一进门就拿录像问我。我还以为，是厂里派你来的。',64,{}]:
          ['请他辨认被截掉的通话',r.backup?'原来你把带子先拷下来了。好，我说。开播以前，有个人打内线问过我，能不能把那声火车洗掉。':'“声音听不清。去查厂办三零二的通话登记，晚上十点四十左右。”',r.backup?63:0,{ext:true}]]:[]),
        ['问他认不认识宋明远','“本人没见过。他的名字，在信上看过。”',0,{luLead:true}]
      ]}
   ];
 }
});

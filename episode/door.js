'use strict';
// Peaks of the two 9-second recordings at 20 ms per sample.
const peaks=[[6,5,6,7,6,5,91,70,52,36,23,19,10,9,8,7,5,5,5,5,5,5,88,69,54,37,23,19,10,9,7,6,6,5,7,5,5,84,60,42,31,23,14,11,8,6,5,5,5,5,5,5,5,5,6,6,6,6,6,5,5,5,6,6,6,6,8,10,11,17,16,69,100,100,100,100,100,100,100,75,28,29,39,100,100,100,96,85,79,76,59,40,21,14,7,6,5,5,6,6,6,5,5,5,5,6,5,5,6,5,5,7,4,5,5,5,5,8,31,24,28,34,78,100,100,100,98,65,30,20,21,35,53,59,50,48,49,47,44,29,25,21,13,12,8,6,5,5,5,5,5,5,6,5,5,5,5,5,5,5,5,6,5,6,5,5,5,5,5,5,6,5,6,5,5,6,6,5,5,5,5,6,5,5,5,5,5,5,6,5,5,5,5,5,14,24,56,100,100,100,100,100,100,100,100,100,91,59,28,16,62,100,100,100,100,100,68,50,38,16,12,12,88,100,100,100,100,94,64,37,30,20,29,65,94,100,100,100,100,75,42,26,36,32,26,27,25,20,37,36,31,29,30,33,53,61,59,44,36,21,10,7,5,5,6,5,5,5,6,7,6,5,6,5,5,5,6,5,6,5,5,5,5,5,5,5,6,5,6,5,6,5,6,5,5,6,5,6,6,5,5,5,5,5,5,5,5,5,5,5,35,31,21,14,10,7,6,5,34,25,17,12,8,7,6,6,5,5,5,6,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,5,5,5,5,6,6,5,5,5,5,5,5,6,5,6,5,5,6,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,5,6,5,6,5,5,6,5,6,6,5,5,5,6,5,5,6,5,5,5,6,5,5,5,6,5,5,5,5,6,6,6,6,5,5,5,5,5,5,5,5,5,5,5,5,5,6,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,5,6],[6,6,6,5,6,5,5,5,5,5,6,4,5,5,5,5,5,6,6,5,5,5,5,6,5,5,6,6,5,5,5,5,5,5,5,5,5,4,5,6,6,5,5,5,7,5,5,5,5,6,6,5,5,5,5,5,6,6,5,7,5,7,5,5,5,6,90,74,53,39,23,19,10,9,8,6,5,5,5,5,5,5,88,73,53,38,23,19,10,9,8,7,5,6,5,6,6,87,62,44,31,21,14,10,8,6,6,6,5,6,5,5,5,5,5,5,6,6,5,6,5,5,5,5,5,6,8,9,11,16,16,69,100,100,100,100,100,100,100,75,28,28,39,100,100,100,95,86,78,78,59,41,21,15,7,6,4,5,5,5,6,6,5,5,5,5,5,5,6,6,6,6,5,5,6,5,5,6,31,23,28,34,78,100,100,100,98,64,29,21,21,34,52,59,50,49,49,47,45,29,25,21,12,11,8,6,5,5,6,5,6,5,6,5,5,6,5,5,5,6,6,6,5,5,5,5,5,5,5,6,6,5,5,5,5,6,5,5,5,5,5,5,5,5,6,5,5,5,5,5,5,5,5,5,14,24,56,100,100,100,100,100,100,100,100,100,91,59,28,17,62,100,100,100,100,100,69,49,37,16,12,14,88,100,100,100,100,95,64,37,29,21,28,66,95,100,100,100,100,76,42,26,37,32,26,27,25,21,36,36,31,28,30,32,53,62,59,44,36,22,11,6,6,5,5,5,5,5,5,5,5,5,5,5,5,4,4,5,5,5,5,5,6,5,5,5,5,5,5,5,6,6,5,5,5,5,5,6,5,5,6,6,5,5,6,5,5,5,6,5,34,31,20,15,10,8,7,6,35,25,18,13,9,7,7,6,5,5,5,5,5,5,5,6,5,5,5,5,5,6,6,5,5,5,5,18,16,14,19,21,22,24,18,17,14,17,20,21,20,22,16,14,15,19,21,20,23,17,15,14,19,21,22,22,20,5,4,6,5,5,5,5,5,5,5,5,6,6,5,5]];

const $=id=>document.getElementById(id), stage=$('stage'), layer=$('layer');
const key='qj.episode3.v1';
function load(name){try{return JSON.parse(localStorage.getItem(name))||{}}catch{return {}}}
let game=load(key),prev=load('qj.episode2.v1'),mute=false,voice,other,timer,audio,screen;
try{mute=localStorage.getItem('qj.mute')==='yes'}catch{}
const rain=new Audio('rain.mp3'),score=new Audio('score.mp3');
rain.loop=true;rain.volume=.64;score.volume=.45;
const button=(v,id,c='tile')=>'<button data-act="'+id+'" class="'+c+'">'+v+'</button>';
const speech={
  51:'小满，开门。妈忘带钥匙了。',
  52:'今天是七月十五号。第二回了。我把录音笔贴在了门上。你听。',
  53:'阿凯，要是我明天没来，把这两段声音交给警察。别跟我爸说，他又得骂我胆子大了。',
  54:'你们是来问四零二的？下午我买菜回来，看见有人在搬电脑。那孩子跟在后面。我喊她，她也没回头。',
  55:'我都说过了，我就去换了个保险丝。那孩子要去哪儿，我怎么知道？',
  56:'你刚才进门就问我是不是拐了孩子。现在又要我帮你找人？',
  57:'喊她那两声，是我叫的。可我跟谁借的带子，我不能说。',
  58:'她没上车前，往我菜篮子里塞了一张纸。我还以为是张废票。你等会儿，我去给你找。',
  60:'我每天来喂团子。今天碗里还有粮，猫也在。到底是谁在用她的号？',
  61:'她爸还专门嘱咐过，座机响三声，挂断，再听见敲门才开。',
  62:'楼道的灯修好了。可那两天，根本就没人打电话报修。',
  69:'我替她留着呢。可你得先告诉我，你们会不会把她在网上写的话登在报纸上？',
  70:'团子，把门让一让。再过一会儿，我妈就该回来了。'
};
function toast(t){
  clearTimeout(timer);$('tip').textContent=t;$('tip').className='show';
  timer=setTimeout(()=>$('tip').className='',2800);
}
function save(){try{localStorage.setItem(key,JSON.stringify(game))}catch{toast('本机无法存档，请保留页面。')}}
function stop(){for(const a of [voice,other])if(a){a.onended=null;a.pause()}voice=other=null}
function play(id,next){
  stop();const clip=voice=new Audio(id+'.mp3');
  clip.muted=mute;clip.onended=next||null;
  clip.play().catch(()=>{if(voice===clip)toast('音频未载入，可使用字幕和波形')});return clip;
}
function tap(hz=220,d=.08,wait=0){
  if(mute||!audio)return;
  const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+wait;
  osc.frequency.value=hz;osc.frequency.exponentialRampToValueAtTime(hz*.56,t+d);
  gain.gain.setValueAtTime(.055,t);gain.gain.exponentialRampToValueAtTime(.0001,t+d);
  osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+d);
}
const records={
  forum:['夏夜听风 · 主帖','14 日、15 日夜里十一点左右，门外同一句话。她说自己两次都没有开门。'],
  echo:['两晚录音','敲击、说话和金属尾音重合，第二晚多了一个人的咳嗽。很可能重复播放。'],
  code:['回家暗号','父母约定，先拨座机，响三声挂断，再敲门。'],
  wire:['座机详单','14、15 日夜里没有来电。16 日 16:15 拨物业，16:26 后线路中断。'],
  fuse:['封签勘验','楼道灯与 402 分属不同支路。两枚封签都有二次粘贴的痕迹，保险丝完好。'],
  repair:['赵大勇 · 工单','16 日 16:20 到户，填报更换保险丝。材料领用栏空白。'],
  eye:['门镜笔记','第二晚门外的人站在门轴那侧，手里有个带银色按键的黑盒。'],
  bowl:['团子还在家','16 日晚十点半，你在 402 床上看见橘猫。猫碗旁边有一只旧网兜。'],
  move:['邻居 · 目击','16:30 左右，穿灰工服的人搬走电脑，小满背着书包跟着。'],
  scrap:['从菜篮里找到的纸','“我爸的盘还在主机里。要是我说没事，别信。小满。”'],
  cache:['存档 · 19 楼','邻居发帖称看见赵大勇搬电脑，称呼小满时她没有应声。'],
  voiceProof:['被复用的声音','门外有人使用了同一段录音。只听声音无法确认母亲在场。'],
  outage:['一次蹊跷的报修','屋里和走廊分别停电，并非同一次线路故障。工单中的零件与实物不符。'],
  admit:['电工 · 补充口供','承认在门外放过录音，带子是借的。'],
  peace:['32 楼 · 报平安','17 日 00:18，“是我妈回来了”。发帖线路 218.75.88.19。'],
  telecom:['线路归属','218.75.88.19 供红梅厂财务科 302 和隔间共用。402 是住宅拨号段。'],
  alert:['外勤已出发','报平安的说法不能消除风险。已通知同事核实厂区，来源仍需确认。']
};
function collect(ids){
  let last;
  for(const id of ids)if(!game[id]){game[id]=true;last=id}
  if(last)toast('已记录 · '+records[last][0]);
  board.pulse();save();
}
const board=createDesk({
 state:()=>game,save,notify:toast,muted:()=>mute,stop,refresh:()=>room(game.room),
 cards:g=>Object.fromEntries(Object.entries(records).filter(([id])=>g[id])),
 events:[
   ['dispatch',g=>g.started,'7 月 16 日　22:10','林小满，17 岁，放学后失联','父母 14 日去了省城。邻居发现门虚掩，阿凯把录音笔送到了值班室。你负责查清她怎么离开了家。'],
   ['legacy',g=>g.started&&g.prior,'旧案回音　/　红梅厂','四年前留下的联络人','旧案联系簿里还有人肯接电话。进回访页，可以提前查这家厂的专线。'],
   ['notice',g=>g.repair,'物业值班室　22:46','电工打来电话','赵大勇说修完就走。可到回访页听他自己讲。'],
   ['deleted',g=>g.fuse&&g.repair,'清江热线　23:06','19 楼已被作者删除','邻居老李怕惹麻烦。已抄存的帖子还可以看。没赶上，就找阿凯要引用，或回访老李。'],
   ['lead',g=>g.voiceProof,'录音鉴听　23:21','有人在屋外重放同一段声音','第二夜多出的咳嗽没有重复。拿这处差别问赵大勇。'],
   ['proof',g=>g.outage,'物业库管　23:40','没有一根保险丝出库','当班领料册和原件已取回。赵大勇说他想改口。'],
   ['return',g=>g.voiceProof&&g.outage&&g.move,'清江热线　00:18','夏夜听风又上线了','刷新主帖，读她的新回复。留意帖子从哪里发出。'],
   ['late',g=>g.peace&&g.telecom,'清江热线　00:22','32 楼被折叠了','管理员应发帖人要求隐藏了 32 楼。主帖还开着，游客仍能回复。我留了一份原文。问问阿凯，她平时会这样写吗？']
 ],
 link(g,has,a,b,rel){
   const is=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
   if((is('echo','eye')||is('echo','forum')||is('echo','wire'))&&rel==='印证'){
     g.voiceProof=true;return '两晚对照已入卷。门外有人重放录音，母亲是否到场仍不能确定。';
   }
   if(is('repair','fuse')&&rel==='矛盾'){
     g.outage=true;return '两枚封签都动过，可实物没有换过。已请物业调取领料簿。';
   }
   if(is('peace','telecom')&&rel==='印证')return '数据只能定位到共用线路，还要核实发帖的人。';
   if(is('peace','scrap')&&rel==='矛盾')return '纸条预告有人会借她的账号报平安。请把这张原件交给外勤。';
   if(is('code','wire'))return '没有那三声铃。她第一晚不开门，是因为记得约定。';
   if(is('move','cache'))return '两条记录都出自老李，不能算两个独立目击者。';
   if(is('repair','fuse'))return '对照“换了什么”和“原件有没有动过”。两份记录真的一致吗？';
 },
 people(g){
   const angry=g.accused&&!g.amends;
   const list=[
     {id:'kai',name:'阿凯',caption:'同班同学　/　电话',
      greeting:g.private?'“你答应过不把她的帖子登出去。我就信你这一回。”':'“小满的录音笔是我交的。能不能别让记者过来？”',
      choices:[
        ...(!g.private?[['承诺只用于调查，不公开她的日记','“我存着她爸的留言。他们一家有个暗号。”',0,{private:true}]]:[]),
        ['她为什么不开门？',g.private?speech[61]:speech[69],g.private?61:69,g.private?{code:true}:{}],
        ...(g.fuse&&g.repair&&!g.cache?[['找他要 19 楼的引用',g.private?'“我的回帖里还引用着，写的是赵大勇。”':speech[69],g.private?0:69,g.private?{cache:true}:{}]]:[]),
        ...(g.peace?[['她有地方上网吗？','“家里的电脑下午就搬走了。她不管多急，叫的都是老妈。”',0,{style:true}]]:[])
      ]},
     {id:'li',name:'401 老李',caption:'对门邻居',
      greeting:g.scrap?'“纸条给你了，别再把我的全名贴到网上。”':g.move?'“都问第二遍了，你们找到人没有？”':'“谁呀？我晚上没出过门。”',
      choices:[
        ['只问下午见过什么',speech[54],54,{move:true}],
        ...(g.move?[['问他那袋菜有没有异常',speech[58],58,{scrap:true}]]:[]),
        ...(g.fuse&&g.repair?[['问起消失的帖子','“写完赵师傅的名字，厂里就有人打电话。我怕啊。”',0,{move:true}]]:[])
      ]}
   ];
   if(g.repair)list.push({id:'zhao',name:'赵大勇',caption:'物业电工　/　电话',
     greeting:g.admit?'“我已经说了，带子是别人给的。”':angry?speech[56]:g.asked?'“那张工单你不是看过了吗？”':'“我还在值夜班。有什么事？”',
     choices:[
       ...(!g.asked?[['先问他换过什么',speech[55],55,{asked:true}]]:[]),
       ...(!g.accused&&!g.admit?[['质问他把人带到了哪里','“你凭什么说她是我带走的？”',0,{accused:true}]]:[]),
       ...(angry?[['撤回指控，重新核对维修事实','“你只记我说过的话。保险丝是我填的，别的没写。”',0,{amends:true,asked:true}]]:[]),
       ...(g.voiceProof&&g.outage&&!g.admit?[['出示两晚录音和未更换的保险丝',angry?speech[56]:speech[57],angry?56:57,angry?{}:{admit:true}]]:[])
     ]});
   if(g.prior)list.push({id:'old',name:g.prior==='seal'?'设备科':'余师傅',caption:'1999　/　旧案联系簿',
      greeting:g.prior==='seal'?'“还记得那台封存的车床吗？当年的设备调拨表上有分机对照。”':'“四年前你把我的名字封起来了，我记得。旧表我给你找。”',
      choices:[
        ...(['seal','both'].includes(g.prior)?[['按设备科的领料编号追查维修单','“赵大勇填了更换保险丝。领料簿上没他的名字。”',0,{repair:true}]]:[]),
        ...(['protect','both'].includes(g.prior)?[['请余师傅私下找老李核实搬家时间','“老李在我旁边，让他自己说。四点半，我买菜回来，看见小满跟着搬电脑的人下了楼。”',0,{move:true}]]:[]),
        ['核对厂里 302 专线','“302 和隔间共用一条专线。是财务科，隔间也有人值班。”',0,{telecom:true}]]});
   return list;
 }
});
function resetPanel(){stop();stage.inert=false;layer.replaceChildren()}
function controls(){
  for(const a of [voice,other,rain,score])if(a)a.muted=mute;
  $('tools').innerHTML=button(mute?'开启声音':'声音 · 开','mute','')+button('全屏','full','')+(screen==='room'?button('菜单','menu',''):'');
}
function show(name,img,content){
  resetPanel();screen=name;controls();$('set').dataset.image=img;
  $('set').style.backgroundImage='url('+img+'.jpg)';
  stage.className=name==='room'?'location':'';
  stage.innerHTML=content;
  if(name!=='end')score.pause();
  if(name==='cover')rain.pause();else rain.play().catch(()=>{});
}
function panel(title,html,tag='红梅家属院　/　3 栋 2 单元'){
  resetPanel();stage.inert=true;
  layer.innerHTML='<section class="panel"><div class="row spread top"><div><div class="tag">'+tag+'</div><h2>'+title+'</h2></div>'+
    button('收起 ×','close','mini')+'</div>'+html+'<div id="clue" role="status"></div></section>';
}
function tell(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function cover(){
  show('cover','hall','<div class="cover"><div><div class="tag">卷宗 02　 /　 第三集</div><h1>门外是妈妈</h1>'+
    '<p>2003 年 7 月，清江。<br>昨晚十一点，妈妈来敲门。<br>今晚，她又忘了一次带钥匙。</p><nav>'+
    button(game.done?'重看片尾':game.started?'继续调查':'戴上耳机，按下播放键',game.done?'end':game.started?'resume':'start','primary')+
    (game.started?button('重新开始','restart'):'')+'</nav><a class="mini" href="./index.html">第一集</a>　<a href="./night.html" class="mini">第二集</a>　<a href="./reply.html" class="mini">第四集</a>　<a class="mini" href="pump.html">第五集</a>　<a class="mini" href="missing.html">第六集</a>　<a class="mini" href="sign.html">第七集 →</a><small>含声音线索，提供文字及波形　·　本机独立存档</small></div></div>');
}
function start(){
  game={started:true,room:'hall',prior:prev.done?(prev.handover||prev).plan:null};
  board.pulse();save();intro(52);
}
function intro(n){
  const action=n===52?['贴近门听','knock']:n===51?['听完留言','message']:['次日晚 · 前往 402','resume'];
  show('intro',n===51?'eye':n===52?'bed':'hall','<div class="desk"><div class="tag">7 月 15 日　23:02　/　'+(n===51?'门外':'小满的录音笔')+'</div><p class="lead">'+speech[n]+'</p>'+
    '<nav>'+button(...action,'primary')+button('重听','again-'+n)+'</nav></div>');
  if(n===51){play('d15');return}
  play(n);
}
function goal(){
  if(!game.echo)return ['两晚的声音，有什么一样？','在楼道打开录音笔，移动第二条波形，使三下敲门声同时响起。也可以看文字记录。'];
  if(!game.voiceProof)return ['门外是谁在说话？','查看猫眼笔记或论坛主帖，在调查台用“印证”连接其中一份和两晚录音。'];
  if(!game.fuse)return ['为什么一直看不清门外？','检查楼道电箱，单独切断能让楼道变暗、又保留房内电脑供电的那一路。'];
  if(!game.repair||!game.outage)return ['电工更换了什么？','在 402 书桌翻出工单，再到调查台把工单和封签连成“矛盾”。'];
  if(!game.move)return ['下午谁见过小满？','打开调查台，在回访里问对门老李下午见过什么。'];
  if(!game.peace)return ['夏夜听风有新回复','刷新清江热线，翻到 32 楼。'];
  if(!game.telecom)return ['她从哪里回的帖？','在 32 楼核对来源，从地址表选出与发帖记录相符的线路。'];
  return ['该不该撤回寻人通知？','去桌前选择交给外勤的材料。定位账号需要线路记录；核实人的去向需要独立目击或小满本人留下的纸条。'];
}
const spots={
 hall:[[72,39,'猫眼笔记','eye'],[42,33,'楼道电箱','fuse'],[18,66,'两晚录音','audio'],[62,76,'敲 401','li']],
 bed:[[10,62,'座机','wire'],[40,49,'书桌','repair'],[79,58,'团子','bowl'],[48,73,'联系外勤','report']]
};
function room(n){
  game.room=n;save();const hall=n==='hall';
  const links=spots[n].map(([x,y,l,id])=>'<button class="pin" data-act="'+id+'" style="left:'+x+'%;top:'+y+'%"><span>'+l+'</span></button>').join('');
  show('room',n,'<header><strong class="serif">'+(hall?'四楼 · 楼道':'402 · 小满的房间')+'</strong><small>'+
    (game.voiceProof&&game.outage&&game.move?'7 月 17 日　00:18':'7 月 16 日　夜')+'</small></header>'+
    '<div class="interact">'+links+'</div><footer><span>'+goal()[0]+'</span><nav>'+
    button(hall?'进 402':'回楼道',hall?'bed':'hall','')+button('清江热线'+(game.voiceProof&&game.outage&&game.move&&!game.peace?' ●':''),'forum','')+
    board.launch()+button('提示','hint','')+'</nav></footer>');
  if(game.voiceProof&&game.outage&&game.move&&!game.peace){tap(690,.3);tap(920,.35,.16)}
}


function audioPanel(){
  panel('同一句话，隔了一天','<div class="scope"><canvas id="waves" width="990" height="190" aria-label="两晚录音的实际音量波形"></canvas>'+
    '<div class="row spread">'+button('14 日 ▶','d14')+button('15 日 ▶','d15')+button('叠听','mix')+button('暂停','pause')+'</div>'+
    '<input id="shift" aria-label="第二段相对位移" type="range" min="-2000" max="2000" step="100" value="'+(game.echo?-1200:0)+'">'+
    '<div class="row spread">'+button('← 0.1 秒','minus')+'<time id="ms"></time>'+button('0.1 秒 →','plus')+'</div></div>'+
    '<p>移动下方录音，让两晚的敲门声重合。听听说完话后还剩什么。</p>'+
    '<details><summary>文字监听记录</summary>14 日　0.13 秒敲门，1.19 秒喊话，6.21 秒金属响。<br>15 日　1.33 秒敲门，2.39 秒喊话，7.41 秒金属响，末尾另有咳声。<br>两晚均为“小满，开门。妈忘带钥匙了。”</details>'+
    '<p>'+button('核对声纹位置','align','primary')+'</p>','阿凯送交　/　林小满的录音笔');
  $('shift').oninput=drawWaves;drawWaves();
}
function drawWaves(){
  stop();const offset=+$('shift').value;
  $('ms').textContent=(offset>0?'+':'')+(offset/1000).toFixed(1)+' 秒';
  const ctx=$('waves').getContext('2d');
  ctx.clearRect(0,0,990,190);
  for(let i=0;i<11;i++){ctx.fillStyle='#334648';ctx.fillRect(96+i*90,0,1,190)}
  peaks.forEach((series,i)=>{
    ctx.fillStyle=i?'#f4b864':'#89d2bc';
    ctx.font='23px monospace';ctx.fillText(i?'15日':'14日',6,52+94*i);
    series.forEach((v,j)=>{
      const x=96+j*1.8+(i?offset*.09:0);
      if(x>70)ctx.fillRect(x,47+94*i-v*.43,1.7,Math.max(v*.86,1));
    });
  });
}
function mix(){
  stop();const offset=+$('shift').value/1000;
  voice=new Audio('d14.mp3');other=new Audio('d15.mp3');
  voice.currentTime=Math.max(0,offset);other.currentTime=Math.max(0,-offset);
  for(const a of [voice,other]){a.muted=mute;a.volume=.6;a.play().catch(()=>{})}
}
function breaker(){
  panel('两次停电','<div class="paper">7 月 14 日　楼道灯灭，小满还能在家发帖。<br>7 月 16 日　屋里停电，邻居家的冰箱还在响。</div>'+
    '<small>根据接线图复原第一晚。点按开关改变状态，找出单独断开的支路。</small><div class="circuit">'+
    ['整层','声控灯','402 室'].map((v,i)=>button('<i></i>'+v+'<small>接通</small>','switch-'+i)).join('')+
    '</div><p id="power"></p>'+button('核对封签痕迹','inspect','primary'),'物业档案　/　接线模拟');
  power();
}
function power(){
  const [main,lamp,home]=[...layer.querySelectorAll('.circuit button')].map(b=>!b.classList.contains('chosen'));
  $('power').textContent='楼道灯 '+(main&&lamp?'亮':'灭')+'　402 电脑 '+(main&&home?'开':'关')+'　401 冰箱 '+(main?'开':'关');
  return main&&!lamp&&home;
}
function forum(){
  const fresh=game.voiceProof&&game.outage&&game.move;
  collect(fresh?['forum','peace']:['forum']);
  const removed=game.fuse&&game.repair;
  panel('清江热线','<div class="bbs"><h3>本地闲聊　›　门外又有人敲门，在线等！</h3>'+
    '<div class="post"><b>1 楼　夏夜听风</b>　<small>07-14 23:15　218.75.14.102</small><br>我爸和我老妈早上去省城了。十一点听见我老妈在外头喊我，平时一跺脚就亮的灯，今晚怎么都不亮。座机也没响。我没敢开门。</div>'+
    '<div class="post"><b>15 楼　夏夜听风</b>　<small>07-15 23:08　218.75.14.118</small><br>今天十一点零二分又来了！一模一样的声音，连话说完那两下杂音都一样。我还是没开门。明天得问物业了 orz</div>'+
    '<div class="post"><b>19 楼　401 老李</b><br>'+(removed&&!game.cache?'<em>原帖已删除。有人引用过这条回复。</em>':'下午四点半买菜回来，碰到赵电工搬台式机下楼，小林家闺女背着书包跟在后头。我叫她也没反应。<br>'+button(game.cache?'已抄存':'抄存这条','cache'))+'</div>'+
    (fresh?'<div class="post"><b>32 楼　夏夜听风</b>　<small>07-17 00:18　218.75.88.19</small><br>门开了，没事了，是我妈提前回来了。电脑拿去修了，我在亲戚家玩几天，散了吧。<br>'+button('核对发帖来源','ip')+'</div>':'')+'</div>'+
    '<small>'+(game.telecom?'32 楼为留存副本，原楼已隐藏。主帖仍可回复。':'阿凯给你的主题地址。进展更新后可再来查看。')+'</small>', '清江热线 BBS　/　2003');
}
function ip(){
  panel('32 楼是从哪里发的？','<div class="paper">日志　00:18　218.75.88.19<br>住宅拨号　218.75.14.1—254<br>财务科与隔间　218.75.88.19<br>电工班　218.75.88.14</div>'+
    '<div class="options">'+button('和前两晚同一住宅线路','wrong-ip')+button('财务科共用专线，个人身份未定','line')+button('已经确认是财务科长本人','wrong-name')+'</div>');
}
let marked=[];
function report(){
  if(!game.peace||!game.telecom)return panel('外勤等你的消息','<p>'+goal()[0]+'</p>'+button('看看调查方向','hint'));
  const options=['telecom','bowl','admit','move','scrap','wire','eye'].filter(k=>game[k]);
  panel('00:25　联络外勤','<blockquote>“论坛说人没事了。咱们还去不去厂里？你手上有什么？”</blockquote>'+
    '<small>带上两件材料，一件说明地点，另一件决定外勤先查备份盘、钥匙还是搬运路线。</small><div class="cols">'+options.map(k=>button(records[k][0],'give-'+k,marked.includes(k)?'chosen':'tile')).join('')+'</div>'+
    '<p>'+button('派人去厂区核实','send','primary')+button('先撤销寻人','withdraw')+'</p>');
}
function send(){
  if(!marked.includes('telecom'))return tell('同事需要知道先去哪儿，调出发帖线路。');
  if(!marked.some(k=>['scrap','move','admit'].includes(k)))return tell('要说明人身风险，请核对下午的目击、纸条或门外放音者的供述。');
  game.detail=marked.find(k=>k!=='telecom');game.handover={detail:game.detail,private:!!game.private,admit:!!game.admit,echo:!!game.echo,bowl:!!game.bowl,code:!!game.code};collect(['alert']);
  ending();
}
function ending(){
  game.done=true;save();
  const proof=game.detail==='scrap'?'老李在菜篮里找到的纸条，被送到了外勤手上。':game.detail==='admit'?'赵大勇第一次承认门外放过录音，带子却没找到。':'老李的目击被写进了出勤记录。';
  show('end','bed','<div class="cover"><div><div class="tag">第三集　/　完</div><h2>门外是妈妈</h2><p>'+proof+
    '<br>两名同事赶往财务科。小满还没找到。</p><div class="tag">00:26　 ·　 清江热线　34 楼　游客</div>'+
    '<p class="lead">“阿凯，别去我家喂团子了。<br>我把他送回捡他的地方了。记得带长把的网兜。”</p>'+
    '<p>'+(game.bowl?'你回头望向床。团子翻了个身，肚皮朝上。':'屋里传来一声猫叫。')+'</p>'+
    '<small>下集　/　第 34 楼</small><nav>'+button('继续第四集 →','reply','primary')+button('返回片名','home')+button('重回现场','resume')+'</nav></div></div>');
  play(70);score.currentTime=0;score.play().catch(()=>{});
}
const ops={
  reply:()=>location.href='reply.html',start,home:cover,end:ending,knock:()=>intro(51),message:()=>intro(53),
  restart:()=>{if(confirm('重新开始第三集？前两集存档不变。')){marked=[];start()}},
  menu:()=>panel('调查菜单','<div class="options">'+button('继续','close')+button('回片名','home')+button('重新开始','restart')+'</div>'),
  full:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>toast('可使用浏览器全屏键')),
  mute:()=>{mute=!mute;controls();try{localStorage.setItem('qj.mute',mute?'yes':'no')}catch{}},
  resume:()=>room(game.room),close:()=>room(game.room),hall:()=>room('hall'),bed:()=>room('bed'),
  audio:audioPanel,mix,pause:stop,d14:()=>play('d14'),d15:()=>play('d15'),
  plus:()=>{$('shift').stepUp();drawWaves()},minus:()=>{$('shift').stepDown();drawWaves()},
  align:()=>{
    if(Math.abs(+$('shift').value+1200)>50)return tell('三下敲击还没对齐。把下方录音开头的三个尖峰对准上方。');
    collect(['echo']);tell('重合处连两声金属响都相同，第二晚的咳嗽却在外头。到调查台找另一件材料印证它。');
  },
  eye:()=>{
    collect(['eye']);show('note','eye','<div class="desk"><div class="tag">小满的笔记　/　根据描述复原</div><div class="lead">“门轴那边有个银色的小方块，一按就缩进去。她每次说完忘带钥匙，它就弹出来。”</div>'+button('离开门镜','hall')+'</div>');
  },
  fuse:breaker,
  inspect:()=>{
    if(!power())return tell('第一晚只有楼道暗了，402 还能发帖。');
    collect(['fuse']);tell('楼道灯和 402 各有一枚封签被揭过。两根保险丝都还在，原厂的蓝漆一点没破。');
  },
  li:()=>{collect(['move']);panel('401 老李','<blockquote>'+speech[54]+'</blockquote><small>在调查台可以继续回访。</small>');play(54)},
  wire:()=>{collect(['wire']);panel('座机记录','<div class="paper">14、15 日晚均无来电。<hr>16 日 16:15 呼出　物业维修室　42 秒<br>16:26 线路中断</div><p>话机底下贴着一张画了三只铃铛的便签。</p>')},
  bowl:()=>{collect(['bowl']);panel('床上的橘猫','<p>猫牌上写着“团子”。床底下伸出一根竹竿，竿头缠着破网。碗里的猫粮还没吃完。</p>'+button('播放录音笔里最早的一段','cat'))},
  cat:()=>{play(70);tell(speech[70])},
  repair:()=>{collect(['repair']);panel('压在鼠标下的复写联','<div class="paper">红梅物业维修单　WX-0716<br>报修　16:15　402 全屋跳闸<br>到户　16:20　赵大勇<br>处理　更换保险丝　16:40 完工<hr>领料编号　________<br>住户签收　________</div><small>机箱和显示器都不在，电源线散在地上。</small>')},
  forum,cache:()=>{collect(['cache']);forum()},ip,
  'wrong-ip':()=>tell('住宅拨号的第三段是 14。'),
  'wrong-name':()=>tell('两台电脑共用专线，谁敲的键盘还需要别的材料。'),
  line:()=>{collect(['telecom']);tell('值夜的同事来电。有人建议撤回寻人通知，请回 402 联系外勤。')},
  report,send,withdraw:()=>tell('同事追问：“谁确认她安全了？我先保留通知，等你核实。”'),
  hint:()=>panel('调查方向','<h3>'+goal()[0]+'</h3>'+button('给我一条提示','more')),
  more:()=>tell(goal()[1])
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');if(!b)return;
  if(!audio&&window.AudioContext)audio=new AudioContext();
  tap();const id=b.dataset.act;
  if(id.startsWith('again-'))return intro(+id.slice(6));
  if(id.startsWith('switch-')){
    const off=b.classList.toggle('chosen');b.querySelector('small').textContent=off?'断开':'接通';power();return;
  }
  if(id.startsWith('give-')){
    const k=id.slice(5);
    marked=marked.includes(k)?marked.filter(v=>v!==k):marked.slice(-1).concat(k);report();return;
  }
  if(Object.hasOwn(ops,id))ops[id]();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)room(game.room)});
cover();

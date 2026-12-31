'use strict';
const $=id=>document.getElementById(id),stage=$('stage'),layer=$('layer');
const key='qj.episode6.v1';
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const prior=[1,2,3,4,5].map(n=>load('qj.episode'+n+'.v1'));
let s=load(key),muted=false,ac,voice,timer,screen;
try{muted=localStorage.getItem('qj.mute')==='yes'}catch{}
const rain=new Audio('rain.mp3'),score=new Audio('score.mp3');
rain.loop=true;rain.volume=.66;score.volume=.45;
const btn=(t,id,cl='tile')=>'<button data-q="'+id+'" class="'+cl+'">'+t+'</button>';
const esc=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function toast(t){
  clearTimeout(timer);$('tip').textContent=t;$('tip').className='show';
  timer=setTimeout(()=>$('tip').className='',3000);
}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{toast('浏览器无法保存进度，请保留页面。')}}
function hush(){stopFx();if(voice){voice.pause();voice=null}}
function read(n){
  hush();const clip=voice=new Audio(n+'.mp3');clip.muted=muted;
  clip.play().catch(()=>{if(voice===clip)toast('可继续阅读文字记录')});
}
function sound(hz=390,len=.08,delay=0,gain=.035){
  if(muted||!ac)return;
  const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
  o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.48,t+len);
  g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len);
}
function tools(){
  [voice,score,rain].forEach(a=>{if(a)a.muted=muted});
  $('tools').innerHTML=btn(muted?'开启声音':'声音 · 开','mute','')+btn('全屏','full','')+(screen==='loc'?btn('菜单','menu',''):'');
}
function clearPanel(){hush();stage.inert=false;layer.replaceChildren()}
function show(type,img,html){
  clearPanel();screen=type;tools();
  $('set').dataset.image=img;$('set').style.backgroundImage='url('+img+'.jpg)';
  stage.className=type==='loc'?'location':'';stage.innerHTML=html;
  if(type==='cover')rain.pause();else rain.play().catch(()=>{});
  if(type!=='end')score.pause();
}
function panel(title,content,sub='清江　/　10 月 14 日'){
  clearPanel();stage.inert=true;
  layer.innerHTML='<section class="panel"><div class="row spread top"><div><div class="tag">'+sub+'</div><h2>'+title+'</h2></div>'+btn('收起 ×','back','mini')+'</div>'+content+'<div id="clue" role="status"></div></section>';
}
function tell(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function talk(img,label,n,actions,aside=''){
  show('story',img,'<div class="desk"><div class="tag">'+label+'</div><p class="lead">'+lines[n]+'</p>'+aside+'<nav>'+actions+btn('重听','read:'+n,'mini')+'</nav></div>');
  read(n);
}
const lines={
  "126": "他说过，用我的话之前，会先给我看。可今天，他把我的帖子整个贴上去了。连我家的门牌都没删。",
  "127": "许明没来拿工资。桌上还有半个梨，已经黑了。他去云南，连相机都没带吗？",
  "128": "十月十四号。今天是我在云南的第三天。湖上有两条船。清江的事，就到这里吧。",
  "129": "麻烦你们先把它撤下来。今天有人往我家打电话，学我妈说话。",
  "130": "我可以先把页面封起来。要是急着撤，后台还有一张值班联。",
  "131": "谢谢。去年他改过三次稿子，最后一次，他连团子的名字都划掉了。",
  "132": "我这儿换机器不用重新买卡。卡跟人走，座位可说不准。",
  "133": "我们装探头那天，画面是反的。你看墙上那扇窗，就知道了。",
  "134": "药在北门。还是送到上回冻鱼那栋？他喘得厉害，你们倒是回个话呀。",
  "135": "许明有哮喘。他最后给我打了个电话，没说完。你把后面那几秒也听听。",
  "136": "小方，别把底片寄回厂里。听见没有？他们来了。",
  "137": "渡口收班，先两短，再一长。铁路桥那边，过货车只拉一声。",
  "138": "上回给他们送冻鱼是九月底。我记得，送了两车。司机手里那张才有收货章。",
  "139": "两间库房的值班电话都接在北门。查分机，别拿总机的号码当地址。",
  "140": "我上过网吧，怎么了？那张卡我借给人家用了。你们总不能审一张卡吧。",
  "141": "是我发的。有人给了我三百块，让我每天贴一篇。他说这样，报社就不会去找他。",
  "142": "这里是搜救一组。库里有三排隔间。压缩机一开，什么也听不清。把拾音器给我。",
  "143": "有人吗？我是许明。我的药，在外套里。",
  "144": "人接出来了，能说话。刚才一直攥着胶卷盒。松开以后，手上还有个圆印子。",
  "145": "我以为把名字挡住就行了。传真发出去，我才想起来，页脚还有她手写的分机。",
  "146": "那年我把宋师傅的举报信拿去找人核实。我以为我在保护他。后来，谁还敢把信交给我？",
  "147": "这些名字，我一个都没替他们写。你要问，就问我那晚收了几张纸。",
  "148": "他们一人一碗汤，排着队。第一张纸被汤浸透了，我拿去晾。第二张，一直在我手里。",
  "149": "你跟那个小姑娘说一声。我没登她的帖子。我犯的错，是另一件事。",
  "150": "我想自己告诉他，帖子已经撤了。还有，谢谢他记得，团子不吃鱼罐头。",
  "151": "明早有人来调卷。我要是没到，就请你打开那只写着试餐的牛皮纸袋。"
};

let effects=[];
function stopFx(){for(const o of effects)o.stop();effects=[]}
function signal(hz,delay,duration,volume=.08){
  if(!ac||muted)return;
  const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
  o.type='triangle';o.frequency.value=hz;g.gain.value=0;
  g.gain.linearRampToValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.025);
  g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+duration);effects.push(o);
}
const info={
  promise:['回电 · 小满','许明答应过不公开原帖。今天的旅行日志却贴出了 402 门牌和网名。'],
  page:['清江热线 · 个人主页','10 月 14 日 21:16 发布第三篇云南日记。照片自称今早拍摄。'],
  copy:['主页保全件','日志和原图已留存于案卷。原帖单独封存，公开页面可撤。'],
  hidden:['撤下原帖','编辑已撤掉公开的隐私附件，保留匿名旅行正文。'],
  lake:['旧刊 · 湖面','去年九月的旅游版用过同一张照片。只证明照片旧，不能证明人没去云南。'],
  log:['热线 · 发稿联','21:16 今日唯一发稿。清江星河网吧，计费卡 64。不是实名卡。'],
  moved:['换座记录','卡 64 从 09 号换到另一台。21:14 重开，21:19 退卡。'],
  seat:['发稿机位','计费卡 64 在 21:16 使用 17 号机。持卡人不一定是操作者。'],
  face:['监控双帧','登记照与柜台录像一致。周磊穿白袖夹克，入座后到发稿为止未换人，座位已对照窗户校正。'],
  writer:['周磊 · 补录','承认收钱代发三篇旅行日记，目的是让报社暂缓寻找许明。委托人身份仍待查。'],
  pagecall:['寻呼 · 21:22','药留在北门。对方问是否仍送上回冻鱼那栋，提到有人喘得厉害。'],
  freight:['签收联 · 9 月 29 日','北门上回两批冻鱼分别送到江堤乙库与铁路丙库。均可从北门领取药物。'],
  line:['回拨联 · 21:24','从北门 43 分机回拨药房。10 月更号后，43 已改在江堤乙库。'],
  soundlog:['许明最后的电话','录音末尾有两短一长，背景有压缩机低鸣。话里提到了底片。'],
  horn:['当日航务通告','渡船收班两短一长。只有江堤库区听得到，铁路路口为一长声。'],
  drug:['方编辑 · 病史','许明有哮喘。外套落在办公桌上，内袋里有喷雾剂。'],
  radio:['01 · 电台的汽笛','K302 暴露了节目用的是旧录音。沈默曾把宋明远的举报信带去找人核实。'],
  reel:['02 · 空盒 C-17','水塔录像转入事故卷之后下落不明。许明跟着清运工追查箱子，没说过找到录像。'],
  mom:['03 · 两晚的门外声','同一段“开门”录音放过两遍。听见声音不代表本人在场。'],
  reply:['04 · 两台电脑','同一条专线，32 楼与 34 楼由不同的人在两台机器上发出。'],
  swap:['05 · 签名复印件','处置草案的签名页与试菜表重合。宋明远留下的“淡一点”还在。纸本去向未知。'],
  rescued:['搜救记录','许明从江堤乙库的隔间获救。随身胶卷已交给技术员。'],
  soup:['食堂底片 · 12 格','工人端着热汤等候。宋明远俯身书写。吴桂兰在右侧收纸。无法读出纸上条款。'],
  fax:['传真底联 · 10 月 11 日','许明把签名页传回厂办，请对方确认。遮掉了姓名，却留下了吴桂兰的手写分机。'],
  trace:['传真机 · 反查','11 日 17:40，处置草案的签名页以“厂史核实”发送。回执显示收件方是厂办，落款只遮住姓名。'],
  early:['提前转存','吴桂兰从家里接到提醒，把装有留底的纸袋提前交给独立保管人。内容须另行调取。'],
  warn:['吴桂兰 · 回电','已安排独立接卷。吴桂兰确认两页曾分开存放，答应明早带来留存的纸袋。']
};
function mark(...ids){ids.forEach(id=>s[id]=true);desk.pulse();save()}
const desk=createDesk({
  state:()=>s,save,notify:toast,muted:()=>muted,stop:hush,refresh:()=>room(s.place),
  cards:g=>Object.fromEntries(Object.entries(info).filter(([k])=>g[k])),
  events:[
    ['freight5',g=>g.sent,'清运工','冻鱼的两处去向','许记者拿着匿名稿来找过我。上回冻鱼运单的底联我还留着。再查北门回拨，才能分清是哪栋库。'],
    ['line5',g=>g.line&&!g.sent&&g.reel,'寄存处 · 内部移交','旧目录上的电话换号了','你们单独移交的清运单让我找到了北门。已附回拨联，还缺同一批冻货的运单。'],
    ['case',g=>g.started,'值班室　22:05','最后见到许明是三天前','他在调查红梅厂，此后每天有旅行日志。先查报社或直接去北门。搜救不必等发帖人落网。'],
    ['hold',g=>g.hidden,'小满　/　留言','电话终于不响了','别把我那一楼再给别人看了。许记者说，照片后边会写拍摄日期。'],
    ['net',g=>g.log,'网管','一人一张临时卡','换座不用换卡。去网吧按发稿时刻查哪台机器还在计费。'],
    ['proof',g=>g.face&&g.seat,'外勤','周磊说他借出了卡','在调查台回访。只有座号不够，把监控也带上。'],
    ['delivery',g=>g.freight,'药房','药还没人取','北门来过电话，问这药一天能用几回。看 21:22 之后的回拨。'],
    ['safe',g=>g.early,'吴桂兰　/　家庭电话','信封已经交出','有人打来找我，说核实签名只要一分钟。我照你说的，没有带东西回办公室。'],
    ['return',g=>g.rescued,'方编辑','他一直在问那张底片','去报社的相机旁冲洗。你也可以先问许明，最后一份传真发给了谁。'],
    ['danger',g=>g.fax&&!g.warn,'小周','传真上还有个号码','有张旧照片能帮我们认出写字的人。先找到可能暴露的证人，别再打给厂办。']
  ],
  link(g,has,a,b,rel){
    const match=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
    if(match('lake','page')&&rel==='矛盾'){g.log=true;return '方编辑向热线调出发稿联。今天的文章从清江星河网吧发出。'}
    if(match('log','reply')){g.moved=true;return '上回同一条线有两台电脑。这次一张卡也能换机，调到一份换座记录。'}
    if(match('soundlog','radio')||match('soundlog','mom')){g.horn=true;return '沿旧案的环境声查法，调到今天的渡船鸣号表。'}
    if(match('seat','face')&&rel==='印证'){g.ready=true;return '监控里白袖的人一直没离开。周磊愿意回电。'}
    if(match('soup','swap'))return '照片拍到了收纸的人。谁见过这张纸，得去问许明传真发到了哪儿。';
    if(match('fax','radio'))return '沈默和许明都曾拿材料找被举报的一方核实。优先保护提供材料的人。';
    if(match('line','freight')||match('soundlog','horn'))return '两份记录可以放在搜救台上核对，选出你认为最可能的地点。';
  },
  people(g){
    const q=(l,n,flags={})=>[l,lines[n],n,flags];
    return [
      {id:'fang',name:'方编辑',caption:'清江晚报 · 同事',greeting:g.sent?'“他收到你们给的匿名稿，找到了清运工。”':'“他没拿到那份匿名稿，自己去翻了旧目录。”',choices:[
        q('他最后一次联系你是什么时候？',135,{drug:true}),q('能留存主页的值班联吗？',130,{log:true})]},
      {id:'lin',name:'小满',caption:'家属陪同 · 私人电话',greeting:g.hidden?'“已经看不见门牌了。”':lines[129],choices:[g.hidden?q('问上次他怎么处理稿件',131):q('听她的请求',129),...(g.rescued&&g.hidden?[q('转告她许明平安了',150,{thanks:true})]:[])]},
      {id:'clerk',name:'网管',caption:'星河网吧 · 前台',greeting:'“探头能看见窗边的一整排。”',choices:[q('临时卡能换座吗？',132,{moved:true}),q('监控的画面方向对吗？',133,{mirror:true})]},
      {id:'port',name:'北门值班员',caption:'南线寄存处',greeting:'“有事快问，药店又打电话了。”',choices:[q('冻鱼上次什么时候送？',138,{date:true}),q('问值班电话',139),q('问夜里的汽笛',137,{horn:true})]},
      ...(g.seat||g.face?[{id:'zhou',name:'周磊',caption:'网吧常客 · 问询',greeting:lines[140],choices:[q('用临时卡追问',140),...(g.face&&g.seat?[q('逐帧复述换座经过，问是谁付的钱',141,{writer:true})]:[])]}]:[]),
      ...(g.rescued?[{id:'xu',name:'许明',caption:'医院 · 经医生同意',greeting:lines[149],choices:[q('问照片传给了谁',145,{fax:true}),q('问小满的原帖',149)]},
        {id:'shen',name:'沈默',caption:'电台 · 旧案证人',greeting:'“你说，有人拿着举报信去核实了？”',choices:[q('当年那封信发生了什么？',146,{radio:true})]}]:[]),
      ...(g.soup?[{id:'wu',name:'吴桂兰',caption:'档案员 · 私下联络',greeting:lines[147],choices:[q('问照片上是谁签的名',147),...(g.fax?[q('提醒她分机外泄，只请她回忆那晚收了几张纸',148,{warn:true})]:[])]}]:[])
    ];
  }
});
function cover(){
  show('cover','press','<div class="cover"><div><div class="tag">卷宗 03　 /　 第六集</div><h1>他在云南的<br>第三天</h1>'+
    '<p>2004 年 10 月 14 日　22:05<br>许明失踪了七十二小时。<br>四十九分钟前，他又更新了旅行日记。</p><nav>'+
    btn(s.done?'重看片尾':s.started?'继续调查':'接听来电',s.done?'end':s.started?'back':'start','primary')+
    (s.started?btn('重开本集','reset'):btn('独立调查 · 少提示','independent'))+'</nav><div class="previous">'+
    ['index','night','door','reply','pump','sign'].map((u,i)=>'<a class="mini" href="'+u+'.html">第'+'一二三四五七'[i]+'集</a>').join('')+
    '</div><small>独立存档　·　'+(prior.some(v=>v.done)?'检测到前集卷宗':'可在刑侦科补调前情')+'</small></div></div>');
}
function start(independent=false){
  const [a,b,c,d,e]=prior.map(v=>v.done?{...v,...v.handover}:{});
  s={started:true,independent,place:'press',visits:[],promise:true,sent:!!(e.done&&e.public),radio:!!a.sync,reel:!!(b.receipt||e.closedTrail),
    mom:!!(c.echo||c.admit),reply:['authors','full'].includes(d.result),freight:!!e.public,line:!!(e.done&&!e.public&&e.closedTrail),swap:!!e.closedSwap,notes:[],picks:[],pins:[],shots:[],marks:[],fail:[],frame:0,tab:0};
  mark();
  talk('bed','林小满　 /　家中来电',126,btn('打开许明的主页','open','primary')+btn('先去报社','editor'),
    '<small>'+(s.sent?'去年，你把一份匿名稿给了许明。没有姓名，没有校徽。':'去年，你把林家的材料留在案卷里。许明答应过另行征求小满同意。')+'</small>');
}
const places={
  press:['清江晚报',[[17,48,'电话答录','audio'],[31,31,'传真底联','faxes'],[42,66,'采访本','pager'],[60,55,'胶卷盒','photo'],[82,40,'个人主页','blog']]],
  cafe:['星河网吧',[[13,42,'监控回放','monitor'],[58,53,'机位图','seats'],[81,72,'计费流水','billing']]],
  yard:['货场北门',[[19,45,'药房回电','phone'],[48,60,'冻货运单','cargo'],[77,36,'航务通告','horn']]],
  office:['刑侦科',[[14,64,'回访','people'],[37,63,'旧案柜','files'],[65,56,'发稿联','log'],[83,41,'搜救台','dispatch']]],
  dock:['江堤乙库',[[18,47,'渡口','horn'],[53,52,'分路拾音','probe'],[84,47,'开隔间','unlock']]]
};
function room(k){
  if(!places[k]||k==='dock'&&!s.located)k='press';
  s.place=k;save();
  const [title,points]=places[k];
  const goal=s.rescued?'人已找到。谁发了日志，谁看过底片？':s.located?'压缩机下面，有人敲铁管。':'许明最后一通电话是从哪儿打的？';
  show('loc',k,'<header><strong class="serif">'+title+'</strong><small>10 月 14 日　夜</small></header><div class="interact">'+
    points.map(([x,y,l,a])=>'<button data-q="'+a+'" class="pin '+(s.visits.includes(a)?'seen':'')+'" style="left:'+x+'%;top:'+y+'%"><span>'+l+'</span></button>').join('')+
    '</div><footer><span>'+(s.independent?'独立调查　/　菜单可恢复提示':goal)+'</span><nav>'+btn('去往…','travel','')+btn('主页','blog','')+desk.launch()+btn('案情','brief','')+btn(s.rescued?'结案':'搜救',s.rescued?'report':'dispatch','primary')+'</nav></footer>');
}
function travel(){
  const desc=['主页、传真、采访本、答录与冲印','查换座、计费与监控','冻货、电话与鸣号','旧案、发稿联与联络','听声定位、搜救'];
  panel('下一站','<div class="options">'+Object.keys(places).map((k,i)=>k==='dock'&&!s.located?'':btn(places[k][0]+'　/　'+desc[i],k)).join('')+'</div><p>搜救与查发帖人可分开进行。阅读、回访和试验不消耗时间。</p>');
}
function files(){
  panel('跨年旧卷','<small>原进度带入的线索可在调查台直接使用，缺卷可调阅留底。</small><div class="options">'+
    ['radio','reel','mom','reply','swap'].map(k=>btn(info[k][0]+'　'+(s[k]?'已附卷':''),'doc:'+k)).join('')+'</div>');
}
function doc(k){
  mark(k);
  const next={log:btn('调计费流水','billing'),pagecall:btn('调运单','cargo')+btn('查药房回电','phone'),horn:btn('听答录','audio')+btn('搜救台','dispatch'),freight:btn('查回拨','phone'),line:btn('搜救台','dispatch'),seat:btn('看录像','monitor'),face:btn('回访','people'),lake:btn('查发稿联','log')};
  panel(info[k][0],'<div class="paper">'+info[k][1]+'</div><nav>'+(s.independent?btn('去往…','travel'):next[k]||btn('旧案柜','files'))+btn('回现场','back')+'</nav>');
}


function blog(){
  mark('page');
  const texts=['出发前整理旧稿，忽然想去南方。火车已经开了。','到湖边住下了。这里没有传真机，听不到编辑催我交稿。',lines[128]+' 这张照片是我今早刚拍的。'];
  const i=s.day??2;
  panel('许明的主页','<div class="web"><strong>清江热线　/　个人主页　 ·　明天见</strong><nav>'+
    [0,1,2].map(j=>btn('10 月 '+(12+j)+' 日','day:'+j,i===j?'active':'')).join('')+'</nav>'+
    '<div class="post">'+(i===2?'<button class="lake" aria-label="比对旅行照" data-q="albums"></button>':'')+
    '<b>'+['在车上','湖边','第三天'][i]+'</b>　'+['19:52','20:11','21:16'][i]+'<p>'+texts[i]+'</p>'+
    (i===2?'<small>'+(s.hidden?'附件已撤下 · 应当事人要求':'附件　去年求救原帖全文，含门牌〔阅卷时已遮蔽〕')+'</small>':'')+'</div></div>'+
    '<nav>'+btn('核对照片','albums')+btn('调发稿联','log')+(s.copy||s.hidden?'':btn('保全这一页','copy'))+(s.hidden?'':btn('请编辑撤附件','hide','primary'))+'</nav>'+
    '<p>'+(s.copy?'保全件已封存。':s.hidden?'原附件未留存，可依值班联查发稿人。':'可先保全页面，也可立即撤下附件。')+'</p>');
}
function albums(){
  panel('资料室　/　找出同一张底片','<small>'+(s.independent?'':'比一比云边、两只飞鸟和红船缆绳。')+'旧照片能证明到哪一步？</small><div class="compare"><div><div class="lake"></div>今晨　/　日志</div><div><div class="lake old old'+s.tab+'"></div>'+['2002 · 江堤','2003 · 滇西','2004 · 清江'][s.tab]+'</div></div>'+
    '<nav>'+[0,1,2].map(i=>btn('底片 '+(i+1),'album:'+i,s.tab===i?'chosen':'tile')).join('')+'</nav><div class="options">'+
    btn('据此断定许明没有离开清江','compare:trip')+btn('可以证明这张照片早已见刊','compare:pic')+'</div>');
}
function billing(){
  panel('临时卡　/　换机流水','<div class="paper receipt">星河　|　10 月 14 日　|　已对时<hr>20:40　卡 31　开机　19　　21:33 结<br>20:52　卡 46　开机　16　　21:25 结<br>21:02　卡 64　开机　09　　21:14 转<br>21:14　卡 64　续机　窗排　21:19 结<br>21:15　卡 84　开机　18　　21:37 结<br>21:20　卡 22　开机　17　　22:00 结<hr>当班　窗排四台，换机无需退卡。</div>'+
    '<p>'+(s.log?info.log[1]:'还没有发稿联。可以请热线调取。')+'</p><nav>'+btn('收录流水，查机位','seats','primary')+btn('调发稿联','log')+'</nav>');
  mark('moved');
}
function seats(){
  const nums=[6,7,8,9,16,17,18,19];
  panel('21:16　谁还在计费？','<small>两排机位，窗排只有四台。点选发稿机位，可随时回看流水。</small>'+
    '<div class="floor"><span>吧台　/　入口</span>'+nums.map(n=>btn('▣　'+String(n).padStart(2,'0'),'seat:'+n,s.seat&&n===17?'chosen':'tile')).join('')+'<span>临　街　窗　户</span></div>'+
    '<p>'+(s.log?info.log[1]:'发稿联待调。')+(s.moved&&!s.independent?'　21:16 时，16 号用卡 46，18 号用卡 84，19 号用卡 31，卡 64 已换到窗排。':'')+'</p><nav>'+btn('流水','billing')+btn('发稿联','log')+btn('监控','monitor')+'</nav>');
}
const minutes=['21:11','21:14','21:16','21:20'];
function monitor(){
  const i=s.frame;
  const rows=[['灰','空','空','黑'],['灰','白','空','黑'],['灰','白','蓝','黑'],['灰','棕','蓝','黑']];
  const desc=['柜台正面　周磊登记照核对无误，白袖，手腕缠纱布。卡 64 还在过道一排。','白袖从过道换到临窗排，手腕露出一圈纱布。','蓝袖刚落座。白袖在键盘前，能看到右手腕上的纱布。','白袖已从前门离开，棕衣顾客坐下。'];
  if(s.independent){
    desc[1]='顾客从过道换至窗前。袖口外露出一圈纱布。';
    desc[2]='镜头里的人都没有离座。';
  }
  panel('监控复核　/　标记两帧','<small>找出他从过道换座、以及发稿当刻的画面。两帧之间有连续录像。</small>'+
    '<div class="cctv"><div>● CAM 02　　'+minutes[i]+'　　连续录像 · 人物位置复绘</div><div class="row spread">'+(s.flip?rows[i]:rows[i].slice().reverse()).map((t,j)=>'<div class="person"><i style="--coat:'+({灰:'#818b8a',空:'transparent',黑:'#16191b',白:'#f6ead1',蓝:'#6d8fa1',棕:'#907356'})[t]+'"></i>'+t+(t==='空'?'座':'袖')+'　'+(s.flip?16+j:'？')+'</div>').join('')+'</div><small>'+(s.flip?'左端 · 收银台　/　窗排已校准':'右端 · 收银台　/　原带')+'</small></div>'+
    '<p>'+desc[i]+'</p><nav>'+minutes.map((t,j)=>btn((s.shots.includes(j)?'◆ ':'')+t,'frame:'+j,i===j?'chosen':'mini')).join('')+'</nav>'+
    '<p><small>现场面对窗排时，收银台在左，机号从左到右递增。柜台照已留档。</small></p><nav>'+btn('左右校正','flip')+btn(s.shots.includes(i)?'移除标记':'标记此帧','tag')+btn('核验连续录像','check','primary')+(!s.seat?btn('去查机位','billing'):'')+'</nav>');
}
function check(){
  if(!s.flip)return tell('收银台在错误的一端。比对现场，先还原朝向。');
  if(!s.shots.includes(1)||!s.shots.includes(2))return tell('需要从换座开始，到文章发出那一刻为止。发稿时间在值班联上。');
  if(!s.seat)return tell('还要确认热线用的是哪一台，去计费流水查卡号。');
  if(s.independent){
    return panel('哪位顾客实际操作了发稿机？','<p>登记表只记了借卡人。用柜台入场照与发稿时的录像比对。</p><div class="options">'+
      btn('灰袖 · 周钢','identify:gray')+btn('蓝袖 · 黄维','identify:blue')+btn('白袖 · 周磊','identify:white')+btn('黑袖 · 钱英','identify:black')+'</div><p>'+btn('再看录像','monitor')+'</p>');
  }
  doc('face');
}
function identify(k){
  if(k!=='white')return tell('这个人的衣着和当时的机位对不上。试着回看换机前的柜台照。');
  doc('face');
}
function audio(){
  mark('drug');
  panel('方编辑　/　最后一通电话','<p>'+lines[135]+'</p><div class="tape6"><div>10.11　22:05　　答录机 · 02</div><p>'+lines[136]+'</p><div class="pulses">'+[1,1,3].map(n=>'<i style="width:'+n*12+'%"></i>').join('')+'</div>尾声　短　短　长　/　压缩机低鸣</div><nav>'+btn('▶ 播放原话','read:136')+btn('单听尾声','listen')+btn('记下声音','record','primary')+'</nav>');
}
function listen(){
  hush();[0,.47,1].forEach((t,i)=>{signal(231,t,i===2?1.9:.43,.19);signal(346,t,i===2?1.9:.4,.1)});
}
function pager(){
  mark('pagecall');
  panel('采访本　/　北门药房','<div class="paper">10.11　南线寄存处，找当年运箱子的人。<br>药房代收转呼　尾号 6051<hr>10.14　21:22　药房发往 6051 的话务留音<br>“'+lines[134]+'”</div><nav>'+btn('重听','read:134')+btn('查冻货运单','cargo')+btn('核对回电','phone')+'</nav>');
  read(134);
}
const freight=[
 ['09.29','冻鱼','北站甲','退车'],['09.29','冻鱼','江堤乙','签收'],['09.29','冻鱼','铁路丙','签收'],['10.03','干冰','北站甲','签收'],['08.11','冻鱼','南线丁','签收']
];
function toggle(list,item,max=2){
  const i=list.indexOf(item);
  if(i>=0)list.splice(i,1);else{if(list.length>=max)list.shift();list.push(item)}
  save();
}
function cargo(){
  panel('货运底单　/　两车冻鱼','<small>'+lines[138]+' 点选两张有效的回单。</small><div class="options waybills">'+
    freight.map(([d,t,k,n],i)=>btn('<span>'+d+'</span><span>'+t+'</span><span>'+k+'</span><b>'+n+'</b>','bill:'+i,s.picks.includes(i)?'chosen':'tile')).join('')+
    '</div><nav>'+btn('核实收货库','fileBills','primary')+btn('问送货人','read:138')+'</nav>');
}
function phone(){
  panel('药房　/　回拨记录','<small>找出送药询问之后，北门首次回电的分机。10 月 1 日起启用右栏。</small>'+
    '<div class="paper receipt">库区　　　　旧号　　　新号<hr>北站甲　　　 41　　　 42<br>江堤乙　　　 47　　　 43<br>铁路丙　　　 43　　　 47<br>南线丁　　　 42　　　 41</div><nav>'+
    ['21:18　43','21:24　43','21:42　47'].map((t,i)=>btn(t,'call:'+i,s.call===i?'chosen':'tile')).join('')+
    '<p>'+(s.pagecall?info.pagecall[1]:'去报社采访本查药房何时询问。')+'</p><nav>'+['北站甲','江堤乙','铁路丙','南线丁'].map((t,i)=>btn(t,'number:'+i)).join('')+'</nav>');
}
const sites=['北站甲库','江堤乙库','铁路丙库','南线丁库'];
function dispatch(){
  if(s.located)return room('dock');
  const ids=['pagecall','freight','line','soundlog','horn','drug','lake','reel'].filter(k=>s[k]);
  panel('搜救台　/　确定优先地点','<small>选一个地点，附上两份能相互印证的材料。'+(s.independent?'':'运单可配回拨联，录音也可以找环境旁证。')+'</small>'+
    '<div class="sites6">'+sites.map((t,i)=>btn('<b>'+t+'</b><br><small>'+['北门药房对街','渡口 · 冷机房','货运铁路桥下','寄存处旧址'][i]+'</small>','target:'+i,s.target===i?'chosen':'tile')).join('')+'</div>'+
    '<div class="chips">'+(ids.map(k=>btn(info[k][0],'attach:'+k,s.pins.includes(k)?'chosen':'tile')).join('')||'还没有现场材料。可以先去报社听答录，或翻采访本。')+'</div>'+
    '<p>'+s.pins.map(k=>info[k][1]).join('<br>')+'</p><nav>'+btn('派出搜救组','send','primary')+btn('去往…','travel')+btn('案情','brief')+'</nav>');
}
function send(){
  const pair=(a,b)=>s.pins.includes(a)&&s.pins.includes(b);
  if(s.target==null||s.pins.length!==2)return tell('需要一个地点和两份材料。');
  if(!pair('line','freight')&&!pair('soundlog','horn')&&!pair('line','soundlog'))return tell('还缺能区分库房的依据。药放在北门不等于人在北门。');
  if(s.target!==1)return tell(s.independent?'外勤没有在这里找到许明。请重新核实两条记录。':['甲库那车退了。药房对面没有冷机。','','铁路口只有一声长鸣，旧 43 分机也已改号。','南线丁库八月后已经停用。'][s.target]);
  s.method=s.pins.includes('line')?'phone':'sound';mark('located');s.place='dock';save();
  talk('dock','江堤乙库　/　搜救一组',142,btn('接入拾音器','probe','primary')+btn('看看现场','dock'));
}


const rows=['甲','乙','丙'],cols=['1','2','3'];
function cell(n){return rows[Math.floor(n/3)]+cols[n%3]}
function probe(){
  if(s.rescued)return rescued();
  if(s.secret==null){s.secret=Math.floor(Math.random()*9);s.samples={};save()}
  const labels=['甲排','乙排','丙排','1 号管','2 号管','3 号管'];
  panel('分路拾音　/　九间隔间','<small>墙上三条横梁与三根竖管各有一个拾音点。选择通道发出呼叫，找出同一组回应通过哪两条线传得最清楚。连成一片的嗡鸣是机器。</small>'+
    '<div class="probes">'+labels.map((name,i)=>btn('<b>'+name+'</b>　'+(s.samples[i]||'未听'),'sample:'+i,i===s.listening?'chosen':'tile')).join('')+'</div>'+
    '<div class="trace" id="trace"></div><nav>'+btn('在平面图上定位','unlock','primary')+btn('回到月台','dock')+'</nav>');
  if(s.listening!=null)trace();
}
function trace(){
  const value=s.samples[s.listening];
  const echo=value==='三声清晰';
  $('trace').innerHTML=Array.from({length:66},(_,i)=>{
    const peak=[8,18,40].some(k=>i>=k&&i<k+4);
    const h=value==='持续嗡鸣'?32+9*Math.sin(i):peak?(echo?82:22):5+5*Math.abs(Math.sin(i));
    return '<i style="height:'+h+'%"></i>';
  }).join('');
}
function sample(i){
  const match=i<3?Math.floor(s.secret/3)===i:s.secret%3===i-3;
  const val=match?'三声清晰':(i%2?'持续嗡鸣':'微弱回声');
  s.samples[i]=val;s.listening=i;save();probe();
  if(val==='持续嗡鸣')signal(82,.1,2,.12);
  else [0,.28,.95].forEach(t=>signal(440,t+.12,.23,match?.32:.025));
}
function unlock(){
  if(s.rescued)return rescued();
  if(s.secret==null)return probe();
  panel('滑门　/　选择隔间','<small>横向按甲、乙、丙，纵向按管号。两处清晰回应的交点最值得查。</small><div class="grid6">'+
    Array.from({length:9},(_,i)=>btn(cell(i)+(s.fail.includes(i)?'　空':''),'cell:'+i)).join('')+'</div><p>'+
    Object.entries(s.samples).map(([i,t])=>(i<3?rows[i]+'排':(i-2)+'号管')+' · '+t).join('　')+'</p>'+btn('回到拾音器','probe'));
}
function openCell(i){
  if(Object.values(s.samples).filter(v=>v==='三声清晰').length<2)return tell('队员举手示意停下。先听完两个方向的回应，以免惊动邻间。');
  if(i!==s.secret){
    if(!s.fail.includes(i))s.fail.push(i);save();unlock();return tell('只有一地碎冰。关上门，再听一遍。');
  }
  mark('rescued');
  talk('dock','门后传来咳嗽声　 /　'+cell(i)+' 隔间',143,btn('让急救员接手','rescued','primary'),'<small>呼吸声被风机盖住了。你听见他又敲了两下，歇一会儿，第三下。</small>');
}
function rescued(){
  talk('dock','现场急救　/　方编辑',144,btn('去报社看胶卷','press','primary')+btn('回访许明','people')+btn('继续现场调查','back'));
}
function photo(){
  if(!s.rescued)return panel('相机背盖敞开着','<p>里面没有胶卷。桌上有只空药盒，采访本压在旁边。镜头盖背面还贴着冲印店的便签。</p><div class="paper">10 月 11 日　翻拍厂报旧照一卷，许明本人取走。<br>原底编号　08·12　夜班</div>'+btn('翻采访本','pager'));
  panel('第 12 格　/　夜班','<small>移动鼠标或手指放大。点取三处能还原活动的细节，再核对人物。也可用下方定位键。</small>'+
    '<div class="loupe" id="print"><img draggable="false" src="soup.jpg" alt="工人端碗排队，宋明远在桌前书写，右边有人在收纸"><div id="zoom"></div></div>'+
    '<nav>'+['人群','桌面','右席'].map((t,i)=>btn((s.marks.includes(i)?'✓ ':'')+t,'detail:'+i)).join('')+btn('核对底片','develop','primary')+'</nav>'+
    '<p id="findings"></p>');
  details();
}
function details(){
  $('findings').innerHTML=s.marks.map(i=>['排队的人端着碗，碗沿还冒着热气。','陈素芬认出丈夫的眼镜。他右手写字，身边有碗汤。','吴桂兰左腕戴表，手里攥着一叠纸。'][i]).join('<br>');
}
function detail(i){
  if(!s.marks.includes(i))s.marks.push(i);
  save();details();
}
function zoom(e,select){
  const r=$('print').getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const z=$('zoom'),w=z.offsetWidth;
  z.style.cssText='opacity:1;left:'+x*100+'%;top:'+y*100+'%;background-size:'+r.width*2.25+'px '+r.height*2.25+'px;background-position:'+(w/2-x*r.width*2.25)+'px '+(w/2-y*r.height*2.25)+'px';
  if(select){
    if(x<.36&&y>.23)detail(0);
    else if(x>.36&&x<.66&&y>.65)detail(1);
    else if(x>.67&&y>.24)detail(2);
    else tell('这一小块看不清活动内容。再看看手边。');
  }
}
function develop(){
  if(s.marks.length<3)return tell('试着让端碗的人、动笔的人和收纸的人都入卷。');
  mark('soup');
  panel('底片背面的日期','<div class="paper">红梅厂工会　1999.08.12　夜班试餐<br>摄影　工会宣传组<hr>'+info.soup[1]+'</div><p>'+
    (s.swap?'还记得“淡一点”吗？那张签字页后来出现在一份处置草案里。':'可以到刑侦科调出那张签名复印件。')+'</p><nav>'+btn('回访当事人','people','primary')+btn('旧案柜','files')+'</nav>');
}
const jobs=[
  ['17:05','厂史核实','02','6104','完整'],
  ['17:40','厂史核实','01','6310','完整'],
  ['17:47','厂史核实','01','6809','取消'],
  ['18:12','广告催款','01','6310','完整']
];
function faxes(){
  panel('传真底联　/　十月十一日','<div class="paper receipt">许明 · 采访预约<br>“查 C-17 时翻出西仓那页。别传整份，只把有笔迹的那一张传真求证。对外登记照旧写厂史核实。”<hr>电话簿　6104 保卫科　6310 厂办　6809 公证处</div>'+
    '<small>选出实际送达签名页的那一笔。底联从左至右为时刻、事由、页数、号码和状态。</small>'+
    '<div class="options faxList">'+jobs.map((job,i)=>btn(job.map(t=>'<span>'+t+'</span>').join(''),'job:'+i)).join('')+'</div>'+
    '<p>'+(s.reel?info.reel[1]:'可在旧案柜补查 C-17。')+'</p>'+btn('调阅旧案','files'));
}
function faxPage(){
  panel('一页传真　/　谁会被认出来？','<p>根据发送联复原。点出能让厂办直接找到材料提供者的细节。</p>'+
    '<div class="paper faxPaper">红梅厂　西仓处置意见书　·　草案　附页 2<hr>'+btn('同意人　宋明远','leak:0')+btn('边注　淡一点','leak:1')+
    '<hr>提供人　■■■　　'+btn('手写　档案室转 216','leak:2')+'</div>'+
    '<p>'+(s.swap?info.swap[1]:'这张纸上的签名是否真为处置西仓而写？旧案柜有复印件。')+'</p>');
}
function protect(){
  panel('转接哪一条线？','<p>人事通讯录　档案室 216　吴桂兰。传真里只有姓名被挡住。</p>'+
    '<div class="options">'+btn('请厂办代为通知她送来原件','contact:office')+btn('走家属留的私人号码，请她先把留底交独立保管人','contact:personal')+btn('在晚报登出分机寻找知情者','contact:public')+'</div>'+
    '<p>'+(s.radio?info.radio[1]:'当年电台也有人把材料送去找被举报的一方求证。')+'</p>');
}
function contact(choice){
  if(choice!=='personal')return tell(choice==='office'?'厂办已经收到传真。再让他们先拿到原件，谁来保护交卷人？':'这会把提供者的联系方式公开。');
  if(!s.rescued)mark('early');
  mark('warn');
  talk('office','吴桂兰　/　私人回电',148,btn('返回现场','back','primary')+btn('查旧案','files'),
    '<small>'+(s.early?info.early[1]:info.warn[1])+'</small>');
}
function brief(){
  const list=[['hidden','保护小满的隐私'],['lake','核对旅行照的来历'],['writer','确认日志的操作者'],['rescued','找到失联记者'],['soup','复原食堂里的场景'],['warn','查清传真去向，保护证人']];
  panel('失联七十二小时','<p>许明最后一次来电是 11 日夜里。12 日起，他的个人主页每天更新。今天的文章里有林家的原帖。案发前，他用报社的传真机给外面传过一页纸。</p>'+
    list.map(([k,t])=>'<div class="boardline">'+(s[k]?'✓　':'○　')+t+'</div>').join('')+
    '<nav>'+btn('去往…','travel')+btn('提示','help')+btn(s.rescued?'写报告':'搜救台',s.rescued?'report':'dispatch','primary')+'</nav>');
}
function help(){
  const notes=[
    ['找人 · 录音','报社答录机记下尾声，北门找航务通告。在搜救台把这两份材料一起附上。'],
    ['找人 · 运单','采访本给出寻呼时间。货运看九月二十九日签收的两车；药房看首次回拨与新分机号。'],
    ['隔间','横梁和竖管各有一路三声清晰。记下排与号，再打开滑门。每次重开位置可能不同。'],
    ['网吧','查发稿联与流水，卡 64 用的是窗排的 17 号。回放时让收银台回到左侧，标记换座与发稿两帧。回访周磊。'],
    ['保护证人','搜救前可从报社传真底联查那份单页厂史稿。救人后也可去报社查胶卷。回访许明问传真，再问吴桂兰。别忘记主页上的隐私附件。']
  ];
  panel('同事的笔记',notes.map(([t,p])=>'<details class="boardline"><summary>'+t+'</summary><p>'+p+'</p></details>').join(''));
}
const claims=[
  ['许明本人在云南','照片不能定位人','周磊替他发稿'],
  ['收纸者伪造签名','只有收纸动作得到证实','签名用途待查']
];
function report(){
  panel('夜班报告　/　证据能说到哪一步？','<p>许明获救。请区分已经查明的事实与暂时无法下结论的部分。可先做搜救交接，稍后继续补查。</p>'+
    claims.map((group,i)=>'<h3>'+['旅行日志','签名页'][i]+'</h3><div class="chips">'+group.map((l,j)=>btn(l,'note:'+i+':'+j,s.notes[i]===j?'chosen':'tile')).join('')+'</div>').join('')+
    '<p>'+(s.hidden?'公开附件已撤。':'主页仍公开着小满的隐私。')+(s.fax&&!s.warn?'传真上有可辨认的分机，尚未提醒证人。':'')+(s.soup&&s.notes[1]===2?'你选了待查。底片仍会保存，终章需要另行核实收纸过程。':'')+'</p><nav>'+
    btn('签署笔录','sign','primary')+btn('继续查','back')+btn('查看案情','brief')+'</nav>');
}
function sign(){
  const [a,b]=s.notes;
  if(a==null||b==null)return tell('两件事都需要写一条意见。');
  if(!a)return tell('发布地点、照片地点与本人所在，能当作同一件事吗？');
  if(a===2&&!s.writer)return tell('还不能指认周磊，核实机位与录像后请他补录。');
  if(!b)return tell('收过纸不等于替人签名。缺少能证明这一点的材料。');
  if(b===1&&!s.soup)return tell('先查看食堂底片，或者只记录待查事项。');
  s.done=true;
  s.closed={early:!!s.early,pageFiled:b===1,writer:a===2,photo:!!s.soup,warn:!!s.warn,hidden:!!s.hidden,copy:!!s.copy,method:s.method,lake:!!s.lake,fax:!!s.fax,thanks:!!s.thanks};
  s.result=s.warn&&a===2&&s.hidden?'protect':a===2?'author':s.warn?'witness':'rescue';
  save();ending();
}
function ending(){
  const c=s.closed;
  show('end',c.photo?'soup':'dock','<div class="cover epilogue"><div class="closing"><div class="tag">第六集　/　完　　'+
    ({protect:'留下原件的人',author:'代笔人',witness:'一张旧底片',rescue:'第三夜'})[s.result]+'</div><h2>第四天，主页没有更新。</h2>'+
    '<p>'+(c.method==='phone'?'回拨单上那两个数字，把搜救组带到江边。':'你从电话尾声里认出的渡船，还在江面上。')+
    (c.writer?'周磊承认收钱代发。给他钱的人还没找到。':'许明在病房里醒了。谁替他写下三篇日记，笔录上暂时空着。')+'</p><p>'+
    (c.hidden?(c.copy?'公开的原帖已撤，副本单独封存。':'编辑撤下了原帖，没有另存隐私附件。')+(c.thanks?'小满托人送来一张团子的照片。':'小满家的电话终于安静了。'):'清早，小满的母亲拔了电话线。原帖还挂在网上。')+'</p>'+
    (c.photo?'<p>照片里，汤还冒着气。那一叠纸在吴桂兰手里。'+(c.pageFiled===false?'你只写了“用途待查”，没有把收纸动作作为本次结论。':'你把收纸的那一格编进了笔录。')+(c.fax?'许明低声说，“是我把那一页传回去的。”':'')+'</p>':'')+
    '<div class="tag">次日清晨　 /　 '+(c.warn?'吴桂兰的留言':'档案室来电')+'</div><p>'+(c.early?'“那个纸袋已经交出去了。有人来问，我说我手里什么也没了。这回我没撒谎。”':c.warn?lines[151]:'“有人拿着一张传真来找吴桂兰。她今天还没到。”')+'</p><nav>'+btn('继续第七集 · 签字的人 →','next7','primary')+btn('直接进入第八集 · 终章','finale')+btn('重返现场','back')+btn('回到片名','home')+'</nav></div></div>');
  score.currentTime=0;score.play().catch(()=>{});if(c.warn&&!c.early)read(151);
}


function act(id){
  const [action,k,v]=id.split(':');
  if(Object.hasOwn(places,action))return room(action);
  if(screen==='loc'&&places[s.place][1].some(p=>p[3]===action)&&!s.visits.includes(action)){s.visits.push(action);save()}
  switch(action){
    case 'start':return start();
    case 'independent':return start(true);
    case 'guidance':s.independent=!s.independent;return room(s.place);
    case 'identify':return identify(k);
    case 'back':return room(s.place);
    case 'home':return cover();
    case 'reset':if(confirm('只重开第六集，保留前五集存档。继续吗？'))start(!!s.independent);return;
    case 'mute':muted=!muted;if(muted)stopFx();tools();try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}return;
    case 'full':return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>toast('请使用浏览器全屏键'));
    case 'menu':return panel('调查菜单','<div class="options">'+btn('继续','back')+btn(s.independent?'恢复常规提示':'切换为独立调查 · 少提示','guidance')+btn('回片名','home')+btn('重开本集','reset')+'</div>');
    case 'read':return read(+k);
    case 'editor':return talk('press','清江晚报　 /　方编辑',127,btn('看他的桌面','press','primary'));
    case 'open':room('press');return blog();
    case 'faxes':return faxes();
    case 'job':
      if(k!=='1')return tell(['预约上只传一页。','','拨号后取消，没有收到回执。','这是广告部的单子。'][+k]);
      mark('trace');return faxPage();
    case 'leak':
      if(k!=='2')return tell('这能辨认签字人。我们要找的是交出材料的人。');
      mark('fax');return protect();
    case 'contact':return contact(k);
    case 'blog':return blog();
    case 'day':s.day=+k;save();return blog();
    case 'copy':mark('copy');return blog();
    case 'hide':mark('hidden');blog();read(131);return tell(lines[131]);
    case 'albums':return albums();
    case 'album':s.tab=+k;save();return albums();
    case 'compare':
      if(s.tab!==1)return tell('水面、云层和山脊轮廓都对不上。');
      if(k==='trip')return tell('用旧照片的人也可能正在云南。');
      return doc('lake');
    case 'billing':return billing();
    case 'seats':return seats();
    case 'seat':
      if(!s.log||!s.moved)return tell('缺少发稿卡号或换机流水。');
      if(k!=='17')return tell(s.independent?'这台机器的计费时段与发稿卡不符。':+k<16?'发稿前这张卡已经换到窗排。':'这台机还在用另一张卡计费。');
      return doc('seat');
    case 'monitor':return monitor();
    case 'flip':s.flip=!s.flip;save();return monitor();
    case 'frame':s.frame=+k;save();return monitor();
    case 'tag':toggle(s.shots,s.frame);return monitor();
    case 'check':return check();
    case 'audio':return audio();
    case 'listen':return listen();
    case 'record':mark('soundlog');return panel('答录笔记','<div class="paper">'+info.soundlog[1]+'</div>'+btn('查北门航务通告','horn')+btn('去搜救台','dispatch'));
    case 'pager':return pager();
    case 'cargo':return cargo();
    case 'bill':toggle(s.picks,+k);return cargo();
    case 'fileBills':if(s.picks.includes(1)&&s.picks.includes(2))return doc('freight');return tell('九月底，冻鱼，签收。退车的底单不能算。');
    case 'phone':return phone();
    case 'call':s.call=+k;save();return phone();
    case 'number':
      if(!s.pagecall)return tell('先从报社采访本核对询问时间。');
      if(s.call!==1)return tell('看 21:22 以后，最早的那一条。');
      if(k!=='1')return tell('分机已经更号，核对十月右栏。');
      return doc('line');
    case 'dispatch':return dispatch();
    case 'attach':toggle(s.pins,k);return dispatch();
    case 'target':s.target=+k;save();return dispatch();
    case 'send':return send();
    case 'probe':return probe();
    case 'sample':return sample(+k);
    case 'unlock':return unlock();
    case 'cell':return openCell(+k);
    case 'rescued':return rescued();
    case 'photo':return photo();
    case 'detail':return detail(+k);
    case 'develop':return develop();
    case 'doc':return doc(k);
    case 'log':case 'horn':return doc(action);
    case 'travel':return travel();
    case 'people':clearPanel();return desk.open('people');
    case 'files':return files();
    case 'help':return help();
    case 'brief':return brief();
    case 'report':return report();
    case 'note':s.notes[+k]=+v;save();return report();
    case 'sign':return sign();
    case 'next7':location.href='sign.html';return;
    case 'finale':location.href='finale.html';break;
    case 'end':return ending();
  }
}
document.addEventListener('pointermove',e=>{if(e.target.closest('#print'))zoom(e,false)});
document.addEventListener('click',e=>{
  if(e.target.closest('#print'))return zoom(e,true);
  const b=e.target.closest('[data-q]');if(!b)return;
  if(!ac&&window.AudioContext)ac=new AudioContext();
  sound();$('tip').className='';act(b.dataset.q);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)room(s.place)});
cover();

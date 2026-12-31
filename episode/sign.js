'use strict';
const $=id=>document.getElementById(id),stage=$('stage'),layer=$('layer');
const key='qj.episode7.v1';
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const prior=[1,2,3,4,5,6].map(n=>load('qj.episode'+n+'.v1'));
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
function hush(){if(voice){voice.pause();voice=null}}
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
function panel(title,content,sub='清江　/　3 月 18 日'){
  clearPanel();stage.inert=true;
  layer.innerHTML='<section class="panel"><div class="row spread top"><div><div class="tag">'+sub+'</div><h2>'+title+'</h2></div>'+btn('收起 ×','back','mini')+'</div>'+content+'<div id="clue" role="status"></div></section>';
}
function tell(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function talk(img,label,n,actions,aside=''){
  show('story',img,'<div class="desk"><div class="tag">'+label+'</div><p class="lead">'+lines[n]+'</p>'+aside+'<nav>'+actions+btn('重听','read:'+n,'mini')+'</nav></div>');
  read(n);
}
const lines={
  "152": "我又看了一遍。四十三个名字，一个都没错。错的是，头一张。",
  "153": "报亭打来的。人送医院了，捡回来的是几张散纸。装纸的牛皮袋，没了。",
  "154": "他把自行车扶起来，靠在路边。我还以为他要救人。他捡了那个袋子，走了。",
  "155": "我在清江饭店，十一点半签的到。大堂里那么多人，总不会都替我说谎吧？",
  "156": "你先替我把那只搪瓷杯挪开吧。一看见它，我就想起那锅汤。",
  "157": "老宋嫌咸。我们都笑他。有个工人写错了名字，划了一道，又在边上重写。",
  "158": "你们也觉得，那四十三个字是我仿的？那就让他们一个一个来认。",
  "159": "我不怕你问。我就怕我一张嘴，他们连自己签过什么，都不敢说了。",
  "160": "收的时候，头一张上面都是汤。我拿去晾，下面那张就留在桌上。",
  "161": "装订机是我按的。高主任递给我一张新封面，说补完这道手续，明天就能发工资。",
  "162": "我知道两张纸上写的不是一回事。我还是按了。你把这句也写进去。",
  "163": "我包里是复印件。真东西我留了两份。拿走我的包，没用。",
  "164": "听见闷雷的时候，天早就亮过一下了。你要对表，得看那一下光。",
  "165": "那晚有货车过道口。红灯先闪，等栏杆落到底，还隔着一会儿。",
  "166": "二号机还在干活的那一年，说西仓是空的，谁肯签这个字？",
  "167": "你们没把我那张帖子再登出来。这次，你们也会先问问她吧？",
  "168": "传真的事是我害了她。她把那张照片翻过来，在背面写了两个字，伙食。",
  "169": "这几个字我见过。他在家里也这么写。淡一点。连那个点，都落得那么远。",
  "170": "来的是两辆绿车。前一辆开着双闪，后一辆转弯的时候，只有一边是亮的。",
  "171": "纸袋在备胎下面。夹层里还有张复印店的小票，钢针把两张纸都扎透了。",
  "172": "我没把那张纸销掉。我怕有一天，厂子把这事算在他们四十三个人头上。",
  "173": "我想自己写。那天我替别人换了第一页。今天这第一页，我自己写。",
  "174": "我从南线回来，带回一张柜号卡。东西还封着。要开那个柜子，得把移交目录带上。",
  "175": "我把试餐的底联和签收册，缝在两个袋子里。怕水，蓝线缝了两遍。",
  "176": "饭店门前的录像从坡道一直拍到车门打开。你慢点看，先下车的是谁？",
  "177": "别把一张通知，和那天桌上实际摆的纸，混在一块儿。",
  "178": "打完这通电话，我就去交材料。要是我没赶上，别让他们替我签收。"
};

const info={
  copies:['两份保管记录','3 月 17 日送审的复印件编号 0716。异地试餐留底此前已经入库，开封时双缝完整。车里的袋子不含试餐原件，不能据此认定撞车的动机。'],
  summons:['调卷单 · 3 月 17 日','西仓用地处置卷限次日上午送审。吴桂兰夜间骑车离开，途中被撞。'],
  claim:['饭店签到簿','23:30 高振海在清江饭店签字。他据此否认曾去厂门口。'],
  soup:['01 · 试餐券','1999.08.12 宋明远的夜班试餐券。陈素芬记得，他折回去在纸上写了“淡一点”。'],
  machine:['02 · 交验联','试餐当天西仓 8614 号车床仍在交货。“闲置”二字值得核实。'],
  echo:['03 · 门外的录音','两晚同一段敲门。对声音的记忆容易错，优先看原来留下的痕迹。'],
  clocks:['04 · 两台电脑','两台钟各自走时。要把记录摆到同一时间轴，先找共同发生的事。'],
  overlay:['05 · 草案叠印件','处置草案与试餐复写联有同样的墨点。扫描图看不见装订孔背面的毛边。'],
  picture:['06 · 许明的底片','吴桂兰收纸，宋明远在写字，旁边有人端汤。照片背注“伙食”。'],
  slip:['蓝线袋 · 异地存根','食品类归总务，按活动日登记。蓝线封存号末尾为 B。调卷人签名不可代填。'],
  bag:['报亭目击','一人捡起牛皮纸袋回到绿车驾驶位。脸被雨伞挡住。'],
  shard:['现场 · 琥珀灯片','灯片有三角形缺口和两处断棱。车把外缘的薄荷绿漆缺了一块。'],
  notes:['路面散页','处置决议复印件。背面有双孔订痕和一串复印机计数 0716。'],
  flash:['气象台 · 闪电','22:53:00 厂门上方闪光。报亭的录音晚几秒才收到雷声。'],
  rail:['道口 · 自动记录','22:58:00 红灯初亮，22:59:00 栏杆到底。记录设备和气象台都用标准时。'],
  time:['碰撞时刻 · 22:56','闪光和道口红灯两次校验，录像里绿车撞到自行车的时刻是 22:56，后窗有斜贴条。'],
  mark:['后窗 · 胶布','一条浅色斜胶布。厂队有两辆车的后窗贴过胶布。'],
  paint:['前轮上沿 · 擦痕','车身沾有薄荷绿漆。涂层顺序与吴桂兰自行车相同。'],
  lens:['转向灯 · 缺口','灯罩碎裂，保留的棱线与现场灯片可以做断口比对。'],
  match:['物检 · 断面吻合','现场碎片与饭店地库尾号 71 车辆的转向灯严密拼合，车身另有自行车漆。'],
  route:['沿途录像 · 尾号 71','沿厂门、涵洞和饭店坡道，单车道两段连续录像交接。中途无人换位。'],
  driver:['饭店 · 驾驶位','坡道连续画面至停车。尾号 71 左前门打开，高振海从方向盘后下车，手里有纸袋。'],
  recovered:['备胎下的纸袋','计数 0716、散页针孔与袋中复印件吻合。袋里没有签名原件。'],
  original:['试餐卷 · 取件回执','总务异地留底，蓝线双缝封签完整。试餐封面和第二页一同取出。'],
  indent:['下垫纸 · 压痕','斜光下现出“夜班试餐”“淡一点”和工号 314。背面穿孔向外翻。'],
  page:['原始用途 · 双页核对','试餐表旧孔、跨页污迹和 314 号改写吻合。决议附页另有一组较新的订孔。'],
  order:['46 号 · 签批原件','厂办 46 号正本由高振海签批，要求撤试餐标题，把第二页改作处置名单。用印登记吻合，送达联由陈志强于 3 月 9 日签收。'],
  clerk:['装订登记 · 经手人','装订机领用回单和复核人签收都记着吴桂兰的工号，注明换装西仓附件。'],
  told:['吴桂兰 · 口述','承认亲手换掉封面。当时厂里欠薪，有人说办完手续就能发工资。'],
  cabinet:['许明 · 柜号卡','从旧照片追到南线，柜号 6，封签末尾 B。箱子和带子必须分开核查。'],
  index:['移交目录 · C-17','吴桂兰留下的事故卷号与许明在南线查到的柜号相符。封签未开。']
};
function mark(...ids){ids.forEach(id=>s[id]=true);desk.pulse();save()}
const desk=createDesk({
  state:()=>s,save,notify:toast,muted:()=>muted,stop:hush,refresh:()=>room(s.place),
  cards:g=>Object.fromEntries(Object.entries(info).filter(([k])=>g[k])),
  events:[
    ['duty',g=>g.started,'小周　00:12','病人醒了，医生同意短访','她问了两次，纸袋有没有捡回来。档案馆夜班员也在，凭原始活动信息可以调卷。'],
    ['copies',g=>g.recovered&&g.original,'物证组','两只纸袋，哪一只丢过？','请到案情页核对两张保管记录。吴桂兰想知道，四十三个人的名字还在不在。'],
    ['prior',g=>g.slip,'保管人','去年的留底还在','蓝线袋有独立交接号，带上存根可以直接调取。'],
    ['chain',g=>g.cabinet||g.page,'许明','南线柜号可以交叉复核','档案室的往年旧卷里有一页移交目录。交接时常常把箱和带分开登记。'],
    ['sedan',g=>g.shard,'车队','清江饭店地库封存一辆车','驾驶人尚未确认。车灯旁的破口、擦痕和后窗值得一看。'],
    ['director',g=>g.time,'高振海','我有签到簿','他说自己十一点半在饭店。别只管查他在场的那一分钟。'],
    ['archive',g=>g.page,'档案馆','复核员记得这件事','去收发簿查附件调换。复核员只肯在看到领用回单后签名。'],
    ['disclose',g=>g.told,'吴桂兰','我只签我自己说过的话','口供和批示分开放。她愿意把剩下的话写下来。']
  ],
  link(g,has,a,b,rel){
    const pair=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
    if(pair('shard','lens')&&rel==='印证'){g.match=true;g.paint=true;return '断口在显微镜下闭合。物检员又在车轮上方采到了同层绿漆。'}
    if(pair('picture','soup')&&rel==='印证'){g.slip=true;return '食堂代账员认出当天班次，从备用册补开了蓝线存根。'}
    if(pair('machine','overlay')&&rel==='矛盾'){g.catalog=true;return '为什么仍在生产的西仓会写成闲置？调出会计的旁注，换装单跟在 45 号工资单后面。'}
    if(pair('time','claim'))return '两份记录相隔 34 分钟，可以同时成立。继续看车辆有没有中途停靠。';
    if(pair('echo','clocks')){g.flash=true;g.rail=true;return '小周补取了两处独立时标，送到报亭录像旁。'}
    if(pair('notes','bag')&&rel==='印证'){g.search=true;return '目击者补录，司机把纸袋塞进后备厢。封存车辆现在可以查验夹层。'}
  },
  people(g){
    const q=(t,n,change={})=>[t,lines[n],n,change];
    return [
      {id:'news',name:'报亭老板',caption:'就地询问',greeting:'“我为什么没有追？我得给她叫救护车呀。”',choices:[q('问那人拿走了什么',154,{bag:true}),q('问打雷的先后',164,{flash:true})]},
      {id:'gate',name:'道口员',caption:'铁路工区',greeting:'“夜里只有一趟货车。”',choices:[q('调取限行记录',165,{rail:true}),q('问车过去时的灯',170)]},
      {id:'hotel',name:'门童',caption:'清江饭店',greeting:'“登记人和开车的人，你要查哪一个？”',choices:[q('请他保存入口录像',176,{hotel:true})]},
      {id:'old',name:'陈素芬',caption:'宋明远家属',greeting:'“饭票一直在钱包里。”',choices:[q('辨认丈夫的习惯',169,{soup:true})]},
      {id:'yu',name:'余师傅',caption:'17 路旧案',greeting:'“二号机还在开。”',choices:[q('问西仓当时的情况',166,{machine:true})]},
      {id:'xu',name:'许明',caption:'清江晚报',greeting:'“她愿意见我吗？”',choices:[q('查食堂底片背注',168,{picture:true}),...(g.page?[q('交叉核查事故卷去向',174,{cabinet:true})]:[])]},
      ...(g.privacy?[{id:'lin',name:'小满',caption:'经本人同意联系',greeting:'“我还记得那位阿姨。”',choices:[q('只谈如何保留自己的证言',167,{consent:true})]}]:[])
    ];
  }
});
function cover(){
  show('cover','records','<div class="cover"><div><div class="tag">卷宗 04　 /　 第七集</div><h1>签字的人</h1><p>2005 年 3 月 17 日　清江<br>吴桂兰来电四十多分钟后，报亭打来电话。<br>人还活着。她要交给你的那一袋纸不见了。</p><nav>'+
    btn(s.done?'重看片尾':s.started?'继续调查':'接入留言',s.done?'end':s.started?'back':'start','primary')+(s.started?btn('重开本集','reset'):btn('独立调查 · 少提示','free'))+
    '</nav><div class="previous">'+['index','night','door','reply','pump','missing'].map((n,i)=>'<a class="mini" href="'+n+'.html">第'+'一二三四五六'[i]+'集</a>').join('')+'</div><small>独立存档　·　'+(prior.some(p=>p.done)?'已找到往年笔录':'旧卷可在档案室调阅')+'</small></div></div>');
}
function start(free=false){
  const [a,b,c,d,e,f]=prior.map((v,i)=>v.done?(i===5?v.closed||{}:v.handover||v):{});
  s={started:true,free,place:'crossing',visits:[],summons:true,claim:true,
    soup:!!a.answer,machine:['both','seal','protect'].includes(b.plan),echo:c.detail==='admit',
    clocks:['authors','full'].includes(d.result),overlay:!!e.closedSwap,picture:!!(f.pageFiled??f.photo),slip:!!f.early,early:!!f.early,reviewPhoto:!!f.photo&&f.pageFiled===false,
    trust:!!f.warn,privacy:!!(f.hidden&&(c.private||d.protect)),cabinet:!!(e.closedTrail&&f.writer),index:false,chain:[],receipt:!!b.receipt,
    drift:[-4,-3,2,3,4][Math.floor(Math.random()*5)],adjust:0,seen:[],angle:0,source:[],routeIds:[],filing:[],proof:[],responses:[]};
  mark();
  talk('records','3 月 17 日　22:16　 /　 吴桂兰的留言',152,btn('听完留言','last','primary')+btn('接报亭电话','call'),
    '<small>五个月前，许明获救。'+(f.early?'你在搜救时就通知了吴桂兰。她把试餐卷交给异地保管人，存根在你手里。':f.warn?'你提醒过她传真泄露了分机。第二天她单独交了试餐留底，存根要向总务补调。':prior[5].done?'那次你没等到吴桂兰。今晚她第一次主动回电。':'当年负责收纸的吴桂兰一直没有公开露面。')+'<br>今天厂办来调西仓处置卷。她说，这一次，她要当面交。</small>');
}
const places={
  crossing:['厂门路口',[[12,42,'报亭','witness'],[30,23,'路口录像','clock'],[46,47,'铁路道口','rail'],[40,81,'灯片','shard'],[78,62,'车篮散纸','notes']]],
  records:['档案室',[[27,47,'往年旧卷','files'],[46,32,'收发簿','ledger'],[67,49,'调取纸本','fetch'],[81,69,'装订台','bind']]],
  ward:['住院部',[[23,54,'床边谈话','visit'],[54,36,'核对笔录','interview'],[80,48,'来访留言','people']]],
  sedan:['饭店地库',[[20,57,'勘验车辆','car'],[47,37,'沿路录像','road'],[73,63,'饭店门口','entrance'],[86,35,'后备厢','boot']]],
  lab:['技术室',[[18,52,'时标复核','clock'],[51,66,'侧光灯','light'],[80,51,'检验台','check']]]
};
function room(k){
  if(!places[k])k='crossing';
  s.place=k;save();
  const [name,points]=places[k];
  const goal=s.free?'独立调查　/　菜单可恢复提示':s.page?'这页纸是谁换的？车里又是谁？':'车祸和调卷，先追哪一条？';
  show('loc',k,'<header><strong class="serif">'+name+'</strong><small>3 月 18 日　凌晨</small></header><div class="interact">'+
    points.map(([x,y,l,a])=>'<button data-q="'+a+'" class="pin '+(s.visits.includes(a)?'seen':'')+'" style="left:'+x+'%;top:'+y+'%"><span>'+l+'</span></button>').join('')+
    '</div><footer><span>'+goal+'</span><nav>'+btn('去往…','travel','')+btn('案情','brief','')+desk.launch()+btn('移交','report','primary')+'</nav></footer>');
}
function travel(){
  const desc=['现场物证、目击与对时','调卷、装订与批示','病床前的谈话','勘验、沿路追车与门厅','侧光显痕、检验断口'];
  panel('分头走访','<div class="options">'+Object.keys(places).map((k,i)=>btn(places[k][0]+'　 '+(s.free?'':desc[i]),k)).join('')+'</div><p>各组保留现场，可以任意折返。阅读与思考不计时。</p>');
}
function doc(k){
  mark(k);
  const next={shard:['核对断口','check'],lens:['核对断口','check'],notes:['调取纸本','fetch'],original:['检验压痕','light'],indent:['装订台','bind'],page:['核对收发簿','ledger'],order:['回访吴桂兰','visit'],clerk:['核对批示','ledger'],rail:['看路口录像','clock'],time:['查沿路录像','road'],route:['饭店门口','entrance'],match:['沿路录像','road'],driver:['看后备厢','boot']};
  panel(info[k][0],(k==='picture'?'<img class="oldpic" src="soup.jpg" alt="端汤队伍旁，吴桂兰正在收纸">':'')+'<div class="paper">'+info[k][1]+'</div><nav>'+
    (next[k]&&!s.free?btn(...next[k]):'')+btn('调旧卷','files')+btn('返回现场','back')+'</nav>');
}

const receipts=[
  ['案卷外借','事 08','清运 61','水塔通道 · 原带，封口有蓝线两针。'],
  ['南线交接','清运 16','柜 6 / A','设备事故纸卷一包，封签 86。'],
  ['保卫科','C-17','事 08','检修梯口 · 原带一盘，封签 68。'],
  ['包装移交','事 08','清运 16','录像带空盒一只，另搭纸卷。'],
  ['南线交接','清运 61','柜 6 / B','原封入柜，封签 68。'],
  ['保卫科','C-71','事 80','西仓车间月报，封签 86。']
];
function chain(){
  s.chain??=[];save();
  const chainText=s.chain.map(i=>receipts[i][1]+' → '+receipts[i][2]).join('　/　');
  panel('失踪的录像　/　移交目录','<small>按移交顺序点选三联，接上前后的编号。再点同一联可取下。注意有一只箱子里只有空盒。</small>'+
    '<p>'+(s.receipt?'你在水塔移交簿上拓出的编号是 C-17。另附保卫科封签号 68。':'第二集案卷　保卫科将水塔原带转入设备事故卷，卷号 C-17。')+' '+
    (s.cabinet?info.cabinet[1]:'尚未收到柜号卡。许明可以协助核对。')+'</p>'+
    '<div class="receipts">'+receipts.map(([n,a,b,t],i)=>pick('<small>'+(s.chain.includes(i)?(s.chain.indexOf(i)+1)+'　':'')+n+'</small><br><b>'+a+' → '+b+'</b><br>'+t,'stub:'+i,s.chain.includes(i))).join('')+
    '</div><p>'+(chainText||'原带　→　转卷　→　入柜')+'</p><nav>'+btn('封存调取目录','confirmChain','primary')+btn('联系许明','cabinet')+btn('退回旧卷','files')+'</nav>');
}
function confirmChain(){
  if(s.chain.length!==3)return tell('还没接到寄存处。原带途中换过两次编号。');
  if(s.chain.includes(3))return tell('清运工找到了盒子。轻得很，里面没有带子。');
  if(s.chain.join()!=='2,0,4')return tell('封签或前后编号不连续。原带转入事故卷时，封签没有换过。');
  if(!s.cabinet)return tell('书面记录已经接上。请许明独立确认柜号，避免再调到空盒。');
  mark('index');
  talk('press','许明　/　南线寄存处',174,btn('附入移交卷','back','primary'),'<small>清运 61　·　六号柜 B　·　封签 68。调卷目录将随第七集笔录交给终章。原带尚未拆封。</small>');
}

function files(){
  panel('六年　/　原始材料',(s.reviewPhoto&&!s.picture?'<p>上次你只签了“用途待查”。许明把第 12 格底片送回来了，可以重新调阅。</p>':'')+btn((s.index?'✓ ':'')+'C-17　/　移交目录','chain')+'<div class="options">'+['soup','machine','echo','clocks','overlay','picture'].map(k=>btn(info[k][0]+'　'+(s[k]?'已附卷':'调阅'),'doc:'+k)).join('')+'</div>'+btn('回访当事人','people'));
}
function toggle(list,k,n=2){
  const i=list.indexOf(k);
  if(i>=0)list.splice(i,1);else{if(list.length>=n)list.shift();list.push(k)}
  save();
}
const pick=(t,id,active)=>btn(t,id,active?'chosen':'tile');
function options(list,cmd,current){
  return '<div class="chips">'+list.map((t,i)=>pick(t,cmd+':'+i,current===i)).join('')+'</div>';
}


const stamp=m=>(m>=60?'23:':'22:')+String(m%60).padStart(2,'0');
function clock(){
  mark('flash');
  panel('报亭母带　/　校验时钟','<small>监控走时稳定，显示时刻有误。选取两个有独立记录的事件，再拖动整条母带校正。每格一分钟。</small>'+
    '<div class="monitor"><div class="row spread"><b>CAM 01　厂门</b><span>原带</span></div><div class="tracks">'+
    ['天空闪白','车灯亮起','车倒地','红灯初亮','栏杆到底'].map((t,i)=>pick(stamp([53,55,56,58,59][i]+s.drift)+'<br>'+t,'cue:'+i,s.seen.includes(i))).join('')+
    '</div><div id="ticks"></div><label>校正 <input type="range" id="adjust" min="-6" max="6" value="'+s.adjust+'"><output id="minute"></output></label></div>'+
    '<p>'+info.flash[1]+'<br>'+(s.rail?info.rail[1]:'道口记录待调。')+'</p><nav>'+btn('调道口记录','railIn')+btn('固定两处时标','sync','primary')+'</nav>');
  ticks();
}
function ticks(){
  const m=56+s.drift+s.adjust;
  $('minute').textContent=(s.adjust>0?'+':'')+s.adjust+' 分';
  $('ticks').innerHTML='<div class="strip" style="--shift:'+(s.drift+s.adjust)+'">'+[53,56,58].map(t=>'<i style="left:'+((t-56)*5+50)+'%"></i>').join('')+'</div>闪光 '+stamp(m-3)+'　碰撞 '+stamp(m)+'　红灯 '+stamp(m+2);
}
function sync(){
  if(!s.rail)return tell('单凭一次闪光不能排除巧合。还要一处独立的记录。');
  if(!s.seen.includes(0)||!s.seen.some(n=>[3,4].includes(n)))return tell('有些画面只在报亭母带上出现，没有可供核实的标准时刻。');
  if(s.adjust+s.drift!==0)return tell('两处时标仍未对齐。看看校正后，闪光应该落在哪一分钟。');
  doc('time');
}
const zones=[[23,60,9,24,'lens'],[42,53,16,14,'paint'],[83,22,11,18,'mark']];
function car(){
  panel('地库　/　尾号 71','<small>直接在照片上标记异常细节。用放大镜观察，也可以用键盘沿车身分区取样。</small><div class="inspect" id="car"><img draggable="false" src="sedan.jpg" alt="汽车前角灯、轮眉与侧窗可见异常">'+
    zones.map(([x,y,w,h,k],i)=>'<button aria-label="'+['前灯','前轮上方','后窗'][i]+'" data-q="zone:'+i+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" class="'+(s[k]?'marked':'')+'"></button>').join('')+
    '<i id="glass"></i></div><div id="samples">'+zones.filter(z=>s[z[4]]).map(z=>info[z[4]][0]).join('　')+'</div><nav>'+btn('检验断口','check')+btn('追查沿路录像','road')+'</nav>');
}
function check(){
  panel('物检　/　灯罩断口','<p>'+(s.shard?info.shard[1]:'缺路口散落的碎片。')+' '+(s.lens?info.lens[1]:'请在饭店地库拍摄灯罩。')+'</p>'+
    (s.shard&&s.lens?'<small>旋转碎片，使断裂处的两条肋线和棱角同时接合。</small><svg class="amber" viewBox="0 0 510 188">'+
      '<defs><pattern id="grain" width="19" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H19V12" stroke="#78481f" stroke-width="1.8" fill="none"/></pattern></defs>'+
      '<path fill="#d4913b" d="M31 18H252L232 53L264 83L251 99L268 136L238 170H31Z"/><path fill="url(#grain)" d="M31 18H252L232 53L264 83L251 99L268 136L238 170H31Z"/>'+
      '<path d="M31 61H240M31 124H262" stroke="#ffde85" stroke-width="5"/>'+
      '<g transform="rotate('+((s.rotation??1)*90)+' 313 94)"><path fill="#b97727" stroke="#331d0d" d="M252 18L232 53L264 83L251 99L268 136L238 170H365Q397 148 386 56L355 18Z"/><path d="M241 61H384M263 124H386" stroke="#ffe290" stroke-width="5"/></g></svg>'+
      '<nav>'+btn('↶ 左旋','turn:3')+btn('右旋 ↷','turn:1')+btn('送检','test','primary')+'</nav>':'<nav>'+btn('查路口','crossing')+btn('查地库车辆','car')+'</nav>'));
}
const roads=[
  [['22:55','双闪','斜贴','尾 17'],['22:59','单侧闪','斜贴','尾 71'],['23:02','单侧闪','无贴','尾 17']],
  [['23:07','单侧闪','斜贴','尾 71'],['23:09','单侧闪','无贴','尾 17'],['23:14','双闪','斜贴','尾 71']]
];
function road(){
  panel('车辆接力　/　连取两段','<p>'+(s.time?info.time[1]:'厂门录像未校时。')+' '+(s.mark?info.mark[1]:'地库封存的是尾号 71。')+'</p>'+
    '<small>厂门到涵洞至少 3 分钟。涵洞到饭店单行封闭，通行 7 至 9 分钟。选出同一辆车经过两处交接点的画面。</small>'+
    roads.map((group,i)=>'<div class="reelTitle">'+['Ⅰ　涵洞入口','Ⅱ　饭店坡道'][i]+'</div><div class="filmstrip">'+group.map(([t,light,tape,n],j)=>
      pick('<div class="auto '+(tape==='斜贴'?'stripe':'')+' '+(light==='双闪'?'double':'')+'"><i></i></div>'+t+'<br>'+n+'<br>'+light+' · '+tape,'segment:'+i+':'+j,s.routeIds[i]===j)).join('')+'</div>').join('')+
    '<nav>'+btn('回查母带','clock')+btn('看地库','car')+btn('调取两段之间的连续录像','join','primary')+'</nav>');
}
function join(){
  if(!s.time)return tell('原带显示的时刻不可靠。先核实碰撞时间。');
  if(!s.mark&&!s.match)return tell('还缺车辆特征。请在地库点取车身细节。');
  if(s.routeIds[0]!==1||s.routeIds[1]!==0)return tell('交接时刻或车尾特征无法连续。再看哪一盏灯亮着。');
  doc('route');
}
function entrance(){
  if(!s.route)return panel('清江饭店　/　门厅','<blockquote>'+lines[155]+'</blockquote>'+btn('听高振海的说法','read:155')+'<p>签到时间只能证明他在这一刻到场。门口同时有两辆绿车。</p>'+btn('核对来路','road'));
  panel('无剪切录像　/　下车顺序','<div class="paper">23:07　尾号 71 驶入，沿坡道未停车。<br>23:08　右前门先开，陈志强坐在副驾。<br>23:09　左前门开，方向盘后的人下车，手里拿着纸袋。门童和大堂正面镜头都能认出高振海。<br>23:30　高振海签到。</div><p>应记录谁驾驶了尾号 71？</p><nav>'+
    btn('陈志强','name:chen')+btn('高振海','name:gao')+btn('签到人就是司机','name:book')+'</nav>');
}
function boot(){
  if(!(s.notes&&s.bag))return panel('车辆扣押单','<p>你需要说明失踪物品的外观和它与这辆车的关系。还差'+(!s.notes?'现场散页的特征':'路口目击笔录')+'。</p>'+btn('回到路口','crossing'));
  if(!s.match&&!s.search)return panel('调取夹层','<p>先核验碰撞车辆，或在调查台用散页与目击记录相互印证。</p>'+btn('核对车辆','check'));
  mark('recovered');talk('sedan','物证组　 /　随车清点',171,btn('核对纸袋','doc:recovered','primary')+btn('返回','back'),'<small>'+info.recovered[1]+'</small>');
}


function fetchBag(){
  if(s.original)return doc('original');
  panel('异地保管　/　凭证调卷','<p>'+(s.slip?info.slip[1]:'按最初形成文件的部门和日期检索。侧袋用蓝线缝两遍，编号为 B。')+'</p>'+
    (s.slip?btn('交存根，双人开封','release','primary'):'')+
    '<p>归档部门</p>'+options(['厂办 · 用地','总务 · 伙食','财务 · 设备'],'source:0',s.source[0])+
    '<p>形成日</p>'+options(['2005.03.17','2003.07.17','1999.08.12'],'source:1',s.source[1])+
    '<p>封存联</p>'+options(['A　调阅副本','B　异地留底'],'source:2',s.source[2])+
    '<nav>'+btn('核查封签','request','primary')+btn('查旧卷','files')+btn('问吴桂兰','visit')+'</nav>');
}
function light(){
  if(!s.original)return panel('物检室　/　侧光灯','<p>复印件无法保留原纸的凹陷。需要取出当年的下垫纸。</p>'+btn('查保管单','fetch'));
  panel('侧光显痕　/　下垫纸','<small>移动灯头。低角度光从不同方向照来时，纸面会露出两处压痕。分别点取，或用下方按钮拓录。</small>'+
    '<div class="imprint" id="pad"><b>红梅厂　　总务科</b><hr><button data-q="rub:0" id="r0">夜班试餐　意见登记</button><i></i><button data-q="rub:1" id="r1">314　吕平　　宋明远　　淡一点</button></div>'+
    '<label class="beamControl">左<input id="angle" type="range" min="-90" max="90" step="1" value="'+s.angle+'">右</label>'+
    '<nav>'+btn('拓录亮处','capture','primary')+btn('翻看纸背','reverse')+btn('装订台','bind')+'</nav><p id="rubs"></p>');
  illuminate();
}
function illuminate(){
  $('pad').style.setProperty('--beam',(90-s.angle)/1.8+'%');
  [0,1].forEach(i=>{
    const v=Math.max(0,1-Math.abs(s.angle-(i?56:-53))/25);
    $('r'+i).style.opacity=.045+v*.9;
  });
  $('rubs').textContent=(s.top?'页首　夜班试餐。 ':'')+(s.bottom?'末行　314 · 淡一点。 ':'')+(s.reverse?'背面　左缘旧针孔向外翻。':'');
}
function rub(i){
  if(i!=='reverse'&&Math.abs(s.angle-(i?56:-53))>16)return tell('光照得太平，无法拓录。把灯移到纸边，找字迹最深的方向。');
  mark(i==='reverse'?i:i?'bottom':'top');illuminate();
  if(s.bottom&&s.top){mark('indent');tell('两处拓录完成。可以到装订台核对原纸。')}
  else tell('已记录。移动灯头再看另一处。');
}
const covers=[
  ['西仓处置及放弃补偿决议','同意处置人员名单附后。','新孔　24 / 62　　无汤渍'],
  ['夜班食堂试餐及意见登记','试菜一律署名，错字划去重写。','旧孔　18 / 54　　右下汤斑'],
  ['夜班伙食扣款表','请在工资扣款栏签名。','旧孔　18 / 54　　右下油印']
];
const leaves=[
  ['领餐名单','314　吕平　　　宋明远','孔 18 / 54　　右下油印'],
  ['处置卷复印件','314　吕平　　　宋明远　淡一点','孔 24 / 62　　黑白网点'],
  ['食堂留底联','314　<del>吕苹</del>　吕平　宋明远　淡一点','孔 18 / 54　　右下汤斑']
];
function sheet(part){
  const i=part?s.leaf??0:s.head??0;
  const [label,words,stamp]=(part?leaves:covers)[i];
  const correct=part?i===2:i===1;
  return '<div><div class="form7 '+(correct?'spill ':'')+(part?'under':'')+'">'+
    '<b>'+label+'</b><p>'+words+'</p><small>'+stamp+'</small>'+
    ((part?i===1:i===0)?[24,62]:[18,54]).map(y=>'<i style="top:'+y+'%"></i>').join('')+
    '</div>'+options(['甲','乙','丙'],part?'leaf':'head',i)+'</div>';
}
function bind(){
  if(!s.original)return fetchBag();
  panel('装订台　/　还原签字那一刻','<small>左边换封面，右边换附页。分清原始组合与后来装订的决议。实物只作模拟排放。</small>'+
    '<div class="pair7">'+sheet(0)+sheet(1)+'</div><p>'+(s.indent?info.indent[1]:s.picture&&s.soup?'原底与家属辨认均已附卷。交叉核对实物。':'尚未拓录，可去侧光台，也可以找两处独立的活动记录。')+'</p>'+
    '<nav>'+btn('比对两页','bindCheck','primary')+btn('侧光台','light')+btn('查旧卷','files')+'</nav>');
}
function bindCheck(){
  if(s.head!==1||s.leaf!==2)return tell(s.head===0?'这组订孔较新，试着追溯第二页最初的用途。':'污迹、订孔和签名栏不能同时对应。');
  if(!s.indent&&!(s.soup&&s.picture))return tell('纸张可以叠合。还要核对下垫纸的压痕，或补齐家属和照片两份材料。');
  mark('page');sound(95,.22);doc('page');
}
const books=[
  ['45　劳资　03.08','补发西仓工资。附件一份。收讫。'],
  ['46　厂办　03.09','置换西仓附件。装订室经手，厂办章，批示一张，另柜保存。'],
  ['47　总务　03.10','借调试餐登记复本。总务章，经手人吴桂兰。']
];
function ledger(){
  panel('2005　/　收发簿','<small>选择一笔业务，再去相应的柜子核对原件。签收、装订和批准由不同的人留痕。</small>'+
    '<div class="options">'+books.map(([t,b],i)=>pick('<b>'+t+'</b>　'+b,'book:'+i,s.book===i)).join('')+'</div>'+
    '<p>'+(s.catalog?'会计旁注　换装单在工资单下一行。':'查哪份原件？')+'</p><nav>'+btn('总务借阅卡','lookup:loan')+btn('用印登记','lookup:stamp')+btn('装订机领用单','lookup:clerk')+'</nav>');
}
function lookup(k){
  if(s.book==null)return tell('先在收发簿中点一行。');
  if(s.book===2&&k==='loan'){mark('slip');return tell('总务借阅卡附蓝线袋的存根。能调原件，但签收人无权签批。')}
  if(s.book!==1||k==='loan')return tell('这个柜子的回执不能证明谁要求调换附件。对一下部门和业务内容。');
  if(k==='clerk')return doc('clerk');
  panel('厂办印章　/　核签','<div class="paper">46 号　附件　原件，签字栏待认<br>“撤试餐标题，将第二页作西仓处置同意名单。”<hr>用印簿　03.09　西仓　印序 064<br>经手　吴桂兰　　批准　高振海<br>送达联　03.09　陈志强本人签收</div><p>原件签字与用印簿上谁的批准笔迹吻合？</p>'+
    '<nav>'+btn('吴桂兰','issuer:wu')+btn('陈志强','issuer:chen')+btn('高振海','issuer:gao')+'</nav>');
}
function visit(){
  talk('ward','住院部　/　吴桂兰',s.told?172:s.closedOff?158:s.heard?159:156,
    btn('先听她讲完','listen','primary')+btn('出示材料','interview')+btn('先让她休息','ward'),
    '<small>'+(s.consent?'你带来了空白笔录，她可以亲自写。':s.trust?'她记得你去年提醒过她，示意你坐下。':'她把手缩在被子里，没接你的笔。')+'</small>');
}
function listen(){
  mark('heard','soup');
  talk('ward','吴桂兰　/　食堂',157,btn('问汤洒在了哪一张','spill','primary')+btn('问被抢的包','whatBag')+btn('再看证据','interview'));
}
function interview(){
  const ids=['page','order','clerk','picture','soup','recovered','overlay','shard'].filter(k=>s[k]);
  panel('病床前　/　只问一件事','<blockquote>“你想让我认哪一张？”</blockquote><div class="chips">'+ids.map(k=>btn(info[k][0],'present:'+k)).join('')+'</div><nav>'+
    (s.told?'':btn('指认她伪造签名','accuse'))+btn(s.closedOff?'收回指认，交给她空白笔录':'让她自行书写','allow')+btn('谈谈那锅汤','listen')+btn('暂缓问话','ward')+'</nav>');
}
function present(k){
  if(k==='picture'||k==='soup')return act('spill');
  if(k==='recovered')return act('whatBag');
  if(!['page','order','clerk'].includes(k))return talk('ward','吴桂兰',177,btn('换一份证据','interview')+btn('离开','ward'));
  if(s.closedOff||!(s.heard||s.trust||s.consent||s.allow))return talk('ward','吴桂兰',159,btn('由她自己写','allow')+btn('先不问了','ward'));
  mark('told','slip');
  talk('ward','吴桂兰　/　她把被单两角对齐',161,btn('按原话记录','write','primary')+btn('到收发簿核查','ledger'));
}


function compareBags(){
  if(!s.recovered||!s.original)return brief();
  panel('吴桂兰还在等一个答复','<blockquote>“要是他们拿走的就是那一张，我拿什么跟四十三个人交代？”</blockquote>'+
    '<div class="paper">异地开封回执　/　总务 B 联<br>'+(s.early?'2004 年 10 月，独立保管人收讫。':s.trust?'2004 年 10 月 15 日，档案馆收讫。':'调卷通知发出前已入库。')+'<br>蓝线双缝，原封无拆痕。附试餐表及下垫纸。<hr>清江复印社　/　3 月 17 日 21:48<br>机号 03　计数 0716　西仓处置决议副本一套。小票针孔与车内纸袋相符。</div>'+
    '<p>给病房回个电话。哪一句有两份记录作证？</p><div class="options">'+
    btn('高振海为了抢原件才撞车','bags:motive')+btn('车里找回的是副本，试餐留底一直在库里','bags:copy')+
    btn('原件曾在车里，后来被人送回','bags:returned')+'</div>'+btn('暂不答复','brief'),'3 月 18 日　/　两只纸袋');
}
function brief(){
  panel('两件事　/　一只纸袋','<p>吴桂兰在送审前夜被撞。袋中装的是什么？六年前，四十三个人究竟在为什么签字？</p>'+
    [['page','签名页的原始用途'],['order','换装批示的来源'],['clerk','装订室经手记录'],['told','吴桂兰的亲口说明'],['time','碰撞时刻'],['match','车辆物检'],['driver','驾驶位辨认'],['recovered','追回失踪的文件袋'],['index','选查 · C-17 移交目录'],['copies','选查 · 两只纸袋的去向']].map(([k,t])=>'<div class="boardline">'+(s[k]?'✓　':'○　')+t+'</div>').join('')+
    (s.recovered&&s.original?btn(s.copies?'重读两份保管记录':'核对两只纸袋','compareBags','primary'):'')+
    '<p>查实签名用途和至少一项换装依据即可先移交。车祸可以另案续查。</p><details><summary>高振海的说法</summary><p>'+lines[155]+'</p>'+btn('重听','read:155')+'</details><nav>'+btn('去往…','travel')+btn('提示','help')+btn('整理意见','report')+'</nav>');
}
function help(){
  const clues=[
    ['纸袋','直接去档案室调卷，用总务、1999 年 8 月 12 日、B 联。也可问病人随身物品，或把旧照和试餐券相互印证。'],
    ['纸页','把光斜向左右两边，各拓录一次。封面选乙，附页选丙。没有压痕时，可向旧案柜调家属记录和食堂底片。'],
    ['经手和批准','46 号分别查用印、领用。也可在病床前让她自己写，再出示核过的签名页。'],
    ['校时','在报亭母带标记天空闪白和红灯初亮。两条标准记录分别在 22:53 和 22:58。'],
    ['车辆','地库照片上找灯罩、前轮上方和后窗。现场灯片与破灯罩可在证据墙相互印证。选 22:59 的涵洞和 23:07 的坡道。'],
    ['旧带','从档案室的往年旧卷进入移交目录。一路追原带，别跟着空盒走。向许明确认最后的柜号。'],
    ['文件袋','问报亭老板，再收取散页。将两份笔录相互印证，或核实车辆后搜后备厢。']
  ];
  panel('同事的笔记',clues.map(([t,p])=>'<details class="boardline"><summary>'+t+'</summary><p>'+p+'</p></details>').join(''));
}
const issues=[
  ['签字时，桌上摆的是什么？',['西仓处置决议','夜班试餐意见表','工资发放清单'],['page','indent','picture','soup','overlay','original','machine']],
  ['谁对换页负责？',['吴桂兰伪造四十三人签名','吴桂兰换装，批准人待核','高振海签批，吴桂兰换装','高振海签批，经手人待核'],['order','clerk','told','picture','original','recovered']],
  ['车祸能查到哪一步？',['暂留待查','认车，驾驶人另核','高振海驾驶肇事车','签到证明他不可能在场'],['match','driver','time','bag','claim','recovered','route']]
];
function report(i=0){
  s.issue=i;const [title,list,keys]=issues[i];
  s.proof[i]??=[];save();
  panel('移交意见　/　'+(i+1)+'　共三页','<nav>'+['签字','换装','车祸'].map((t,j)=>pick(t,'report:'+j,i===j)).join('')+
    '<h3>'+title+'</h3>'+options(list,'finding',s.filing[i])+
    '<small>选择依据，可附多份。车祸暂留待查无需附件。</small><div class="chips">'+
    (keys.filter(k=>s[k]).map(k=>pick(info[k][0],'proof:'+k,s.proof[i].includes(k))).join('')||'请继续调查。')+
    '</div><div class="attached">'+s.proof[i].map(k=>'<p>'+info[k][1]+'</p>').join('')+'</div><nav>'+
    (i===2&&s.recovered&&s.original&&!s.copies?btn('签字前，给吴桂兰回个电话','compareBags'):'')+btn('回现场','back')+btn('案情','brief')+btn(i===2?'签署并移交':'下一页',i===2?'sign':'report:'+(i+1),'primary')+'</nav>');
}
function sign(){
  const [a,b,c]=s.filing;
  function reject(i,t){report(i);tell(t)}
  const has=(i,k)=>s[k]&&s.proof[i]?.includes(k);
  if(a!==1||!has(0,'page'))return reject(0,'签名不能单独证明用途。请附上装订台核过的双页记录。');
  if(!b)return reject(1,'换装封面和伪造笔迹需要不同的证据。请确认签批人或经手人。');
  if(b!==3&&!has(1,'clerk')&&!has(1,'told'))return reject(1,'谁按下了装订机？附领用复核或本人陈述。');
  if(b!==1&&!has(1,'order'))return reject(1,'收纸人不一定是批准人。请附签批原件。');
  if(c==null||c===3)return reject(2,'签到簿只证明高振海在 23:30 出现过。可以将车祸先留待查。');
  if(c&&!has(2,'match'))return reject(2,'还没有附上物检断面记录，同车型无法认车。');
  if(c===2&&!has(2,'driver'))return reject(2,'再把驾驶位的辨认材料附上。车主和驾驶人可能不同。');
  if(c===2&&(!has(2,'route')||!has(2,'time')))return reject(2,'从路口到地库有十一分钟。请附碰撞时刻和沿途录像，排除中途换人。');
  s.done=true;
  s.closed={copies:!!s.copies,retracted:!!s.retracted,page:true,order:b!==1,clerk:b!==3,told:b!==3&&has(1,'told'),car:c,bag:!!s.recovered,index:!!s.index,wrote:!!s.wrote};
  save();ending();
}
function ending(){
  const g=s.closed;
  show('end',g.told?'ward':'records','<div class="cover last"><div class="closing"><div class="tag">第七集　/　完　　'+(g.order&&g.clerk&&g.car===2?'两份笔录':g.told?'她自己的字':'四十三个名字')+'</div>'+
    '<h2>签名栏，空了一会儿。</h2><p>'+(g.told?(g.retracted?'她划掉你写的“伪造”，在旁边签了自己的名字。':'吴桂兰把笔尖在纸上轻轻顿了顿。')+'<br>“我换的。把这三个字放在第一页。”':'复核员把试餐联单独装袋。四十三个工人的名字，没有一个被写进伪造笔迹的名单。')+'</p>'+
    '<p>签名原用于试餐。'+(g.order?'附高振海的换页签批。':'谁下了换页指令，待核。')+(g.clerk?'吴桂兰经手装订。':'经手人仍待核查。')+'</p>'+
    '<p>'+['车辆线索另案续查。','已扣下肇事车辆，暂未指认驾驶人。','物检和连续录像把高振海放在驾驶位上。碰撞是否出于故意，仍待调查。'][g.car]+(g.copies?'听见你说“原件一直在库里”，吴桂兰这才松开攥着的床单。':g.bag?'找回的牛皮袋里只有复印件。':'')+'</p>'+
    '<div class="tag">2005 年 11 月　/　最后一次调卷</div><p>'+(g.index?'许明带来南线寄存处的柜号卡。封签上写着 C-17。':'西仓补偿申请送到了出纳科。附件上，还是那些名字。')+'</p>'+
    '<nav>'+btn('进入第八集 · 终章 →','finale','primary')+btn('重返现场','back')+btn('回片名','home')+'</nav></div></div>');
  score.currentTime=0;score.play().catch(()=>{});if(g.told&&g.wrote)read(173);
}
function act(id){
  const [op,k,v]=id.split(':');
  if(Object.hasOwn(places,op))return room(op);
  if(screen==='loc'&&places[s.place][1].some(p=>p[3]===op)&&!s.visits.includes(op)){s.visits.push(op);save()}
  switch(op){
    case 'home':return cover();
    case 'start':case 'free':return start(op==='free');
    case 'back':return room(s.place);
    case 'end':return ending();
    case 'finale':location.href='finale.html';return;
    case 'reset':if(confirm('只重开第七集，保留其他存档。继续吗？'))start(!!s.free);return;
    case 'mute':muted=!muted;tools();try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}return;
    case 'full':return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>toast('请使用浏览器全屏键'));
    case 'menu':return panel('调查菜单','<div class="options">'+btn('继续','back')+btn(s.free?'恢复常规提示':'独立调查 · 少提示','guide')+btn('回片名','home')+btn('重开本集','reset')+'</div>');
    case 'guide':s.free=!s.free;return room(s.place);
    case 'read':return read(+k);
    case 'last':return talk('records','留言　/　最后十秒',178,btn('接报亭电话','call','primary'));
    case 'call':return talk('crossing','报亭　/　外勤小周',153,btn('查看路口','crossing','primary')+btn('先去看她','ward')+btn('查失踪的卷宗','records'));
    case 'travel':return travel();
    case 'doc':return doc(k);
    case 'files':return files();
    case 'chain':return chain();
    case 'stub':toggle(s.chain,+k,3);return chain();
    case 'cabinet':mark('cabinet');chain();return read(174);
    case 'confirmChain':return confirmChain();
    case 'brief':return brief();
    case 'help':return help();
    case 'people':clearPanel();return desk.open('people');
    case 'notes':case 'shard':case 'rail':return doc(op);
    case 'witness':mark('bag');return talk('crossing','报亭老板　/　口述',154,btn('回现场','back','primary')+btn('查录像','clock'));
    case 'clock':return clock();
    case 'railIn':mark('rail');clock();return read(165);
    case 'cue':toggle(s.seen,+k);clock();if(k==='0')sound(79,1.4,.15,.13);if(k==='3'){sound(811,.25);sound(811,.25,.36)}return;
    case 'sync':return sync();
    case 'car':return car();
    case 'zone':{
      const key=zones[+k][4];
      mark(key);
      $('car').querySelector('[data-q="zone:'+k+'"]').classList.add('marked');
      $('samples').textContent=zones.filter(z=>s[z[4]]).map(z=>info[z[4]][0]).join('　');
      return tell(info[key][1]);
    }
    case 'check':return check();
    case 'turn':s.rotation=((s.rotation??1)+ +k)%4;save();return check();
    case 'test':if(s.rotation!==0)return tell('棱线仍错位。再看两条并行的肋线。');mark('paint');return doc('match');
    case 'road':return road();
    case 'segment':s.routeIds[+k]=+v;save();return road();
    case 'join':return join();
    case 'entrance':return entrance();
    case 'name':if(k!=='gao')return tell('前排有两个人。应当认方向盘后下来的人。');return doc('driver');
    case 'boot':return boot();
    case 'fetch':return fetchBag();
    case 'source':s.source[+k]=+v;save();return fetchBag();
    case 'request':if(s.source.join()!=='1,2,1')return tell('柜中没有这组封签。按最初活动日期查留底，别填处置日期。');return doc('original');
    case 'release':return s.slip?doc('original'):fetchBag();
    case 'light':return light();
    case 'capture':return rub(s.angle>0?1:0);
    case 'rub':return rub(+k);
    case 'reverse':return rub('reverse');
    case 'bind':return bind();
    case 'head':case 'leaf':s[op]=+k;save();return bind();
    case 'bindCheck':return bindCheck();
    case 'ledger':return ledger();
    case 'book':s.book=+k;save();return ledger();
    case 'lookup':return lookup(k);
    case 'issuer':if(k!=='gao')return tell('这人经手过文件。批准权限请看用印栏。');return doc('order');
    case 'visit':return visit();
    case 'listen':return listen();
    case 'spill':mark('heard');return talk('ward','吴桂兰　/　两张纸',160,btn('问袋中原件','whatBag')+btn('出示材料','interview'));
    case 'whatBag':mark('slip');return talk('ward','吴桂兰　/　随身物品',163,btn('听她说封签','thread')+btn('核实存根','fetch'));
    case 'thread':return talk('ward','吴桂兰　/　存根',175,btn('调取纸本','fetch','primary'));
    case 'interview':return interview();
    case 'accuse':s.closedOff=true;save();return talk('ward','她收回了手',158,btn('让她自己写','allow')+btn('先行离开','ward'));
    case 'allow':if(s.closedOff)s.retracted=true;s.closedOff=false;mark('allow');interview();read(173);return tell(lines[173]);
    case 'present':return present(k);
    case 'write':mark('wrote');return talk('ward','补充笔录　/　吴桂兰',162,btn('核实签批','ledger')+btn('离开病房','ward'));
    case 'compareBags':return compareBags();
    case 'bags':
      if(k!=='copy')return tell(k==='motive'?'袋子能说明车里有什么。司机当时怎么想，还没有证据。':'对照入库时间与封签。蓝线什么时候拆过？');
      mark('copies');
      return talk('ward','回电　/　吴桂兰',172,btn('回到移交意见','report:2','primary')+btn('再看看现场','back'),'<small>'+info.copies[1]+'</small>');
    case 'report':return report(+k||0);
    case 'finding':s.filing[s.issue]=+k;return report(s.issue);
    case 'proof':toggle(s.proof[s.issue],k,7);return report(s.issue);
    case 'sign':return sign();
  }
}
document.addEventListener('pointermove',e=>{
  const p=e.target.closest('#car');if(!p)return;
  const r=p.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,g=$('glass');
  g.style.cssText='left:'+x+'px;top:'+y+'px;background-size:'+2*r.width+'px '+2*r.height+'px;background-position:'+(g.offsetWidth/2-2*x)+'px '+(g.offsetWidth/2-2*y)+'px';
});
document.addEventListener('input',e=>{
  if(!['adjust','angle'].includes(e.target.id))return;
  s[e.target.id]=+e.target.value;save();$('clue').textContent='';
  if(e.target.id==='adjust')ticks();else illuminate();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-q]');if(!b){if(e.target.closest('#car'))tell('没有发现新的痕迹。');return}
  if(!ac&&window.AudioContext)ac=new AudioContext();
  $('tip').className='';sound();act(b.dataset.q);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)room(s.place)});
cover();

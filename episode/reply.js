'use strict';
const $=id=>document.getElementById(id),stage=$('stage'),layer=$('layer');
const key='qj.episode4.v1';
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const prior=[1,2,3].map(n=>load('qj.episode'+n+'.v1'));
let s=load(key),muted=false,ac,voice,timer,screen;
try{muted=localStorage.getItem('qj.mute')==='yes'}catch{}
const rain=new Audio('rain.mp3'),score=new Audio('score.mp3');
rain.loop=true;rain.volume=.66;score.volume=.45;
const lines={
  81:'阿凯，别去我家喂团子了。我把他送回捡他的地方了。记得带那个长把的网兜。',
  82:'猫就在她家呀。我十分钟前还喂过它。你说，她要我去捞什么？',
  83:'两条回帖，隔了八分钟，同一个地址。等我们赶到财务科，屋里只剩两台开着的电脑。',
  84:'照片是我拍的。那天我先跑到新的那一间，白跑了一趟。你看那根管子。',
  85:'她不让我说她家里的事。你能不能答应我，别把她写的东西交给报社？',
  86:'上次那个跑夜班的司机，你记得吗？老厂区的图他还留着。蓝管子进水，红管子出水。',
  87:'那串钥匙里，只有一把是方头的。我交班时，还碰见陈科长拿着它。',
  88:'打印机走纸的声音，我记得。那小姑娘在隔间按了两回。外头那人一直在打电话。',
  89:'西边那两栋长得一模一样。你给个准信，找哪一栋，看哪一层？',
  90:'等一下。你们怎么知道，团子是我捡的？',
  91:'妈，别怕。这回真是来找我们的。',
  92:'我在隔间，门没关严。陈科长在外面，用我的名字发帖。我只能在他接电话的时候，偷偷回一句。',
  93:'小满，对不起。那句话是他们逼我录的。我想，少了那三声铃，你就会知道。',
  94:'我没动她家的钱。那台车床是新买的。你们去查入库单，有章，有人签字。',
  95:'你把这两张单子搁一块儿，倒像是我把一台机器，买了两遍。',
  96:'我能自己去回最后一个帖子吗？我想让他们知道，是我自己回的。',
  97:'我是清江晚报的许明。你把人名遮掉，我只要那张盖章的单子。',
  98:'那天晚上我没说，是怕你们不信。同一个地方，怎么能有两个人，都是我呢？',
  99:'我们听见了。铁格子下面，有人从里面敲了三下。',
  100:'我记得你。四年前，你没让厂里在笔录上替我签字。你要查西仓，我去给你翻。'
};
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
function panel(title,content,sub='清江　/　7 月 17 日'){
  clearPanel();stage.inert=true;
  layer.innerHTML='<section class="panel"><div class="row spread top"><div><div class="tag">'+sub+'</div><h2>'+title+'</h2></div>'+btn('收起 ×','back','mini')+'</div>'+content+'<div id="clue" role="status"></div></section>';
}
function tell(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function talk(img,label,n,actions,aside=''){
  show('story',img,'<div class="desk"><div class="tag">'+label+'</div><p class="lead">'+lines[n]+'</p>'+aside+'<nav>'+actions+btn('重听','read:'+n,'mini')+'</nav></div>');
  read(n);
}
const info={
  post:['游客 · 34 楼',lines[81]],
  peace:['夏夜听风 · 32 楼','00:18 报平安。与 00:26 的游客使用同一财务科出口，那里有两台电脑。'],
  cat:['团子在家','402 的猫没有走。34 楼的字面意思不成立。'],
  note:['菜篮里的纸条','“要是我说没事，别信。”纸条提到父亲的备份盘。'],
  code:['三声铃','小满一家回家前的联络暗号。先响三声，再挂断。'],
  doorTape:['工具柜 · 磁带','在泵房发现“开门”磁带。与门外录音相符，持有人待查。'],
  visitor:['赵电工的口供','门外两晚放过录音；他负责保管旧泵房的钥匙。'],
  oldRadio:['试音带 071','1999 年，真实的声音被挪到错误的时间播出。不要用“听见了”认定人在场。'],
  oldLine:['电台 · 内线 302','1999 年，询问能否抹去汽笛的电话由厂里 302 转接。当年的号码需要核查。'],
  oldCam:['移交联 C-17','水塔梯口录像转入设备事故卷后被人借走，只剩空盒。'],
  metal:['封存的 8614','1999 年实物验号，出厂号 8614，制造于 1986 年，西仓二号车床。'],
  signed:['余师傅的证言','1999 年西仓没有停产，二号机出厂号 8614。证言单独存放。'],
  oldJob:['1999 夜班交验联','质检员宋明远签字，西仓 8614 号普通车床交验 36 件。'],
  foundCat:['7 月 2 日 · 救猫帖','阿凯跑错了泵房。团子被网兜拎上来，原处低于地面。'],
  pipe:['照片 · 蓝色双弯管','捡猫处的墙根走两根蓝色弯管。'],
  grid:['照片 · 地下格栅','网兜搁在墙根，猫从地平线以下向外看。'],
  west:['方位 · 厂西','走访记录指向厂区西侧。这里只能判断方向，不能确定哪座泵房。'],
  keyTag:['方头钥匙','当夜借走的方头钥匙能开两处地下通道。'],
  service:['水电班 · 旧图','蓝管进水，红管排水。西仓和老泵站都留有地下空间。'],
  carbon:['派工副联','赵大勇签字，夜送三份饭。送往西区进水设施，沿楼梯下送。'],
  print:['隔间打印联','第二台电脑打印的便条残词“长把”“网兜”。封面印着泵站值班表。'],
  clocks:['两台电脑的时间','统一对时后，32 楼对应外室甲机，34 楼对应隔间乙机。'],
  witness:['值夜人 · 玻璃隔墙','她见到小满在隔间，陈志强在外室打电话。'],
  rescue:['救援记录','老泵房地下室找到林家三人。房间没有网络。'],
  account:['小满 · 回访','小满辨认陈志强用她的账号发帖，自己在隔间以游客身份回了 34 楼。'],
  invoice:['新机发票','宏达贸易，2003 年全新普通车床，出厂号 8614，财务科陈志强经办。'],
  duplicate:['同号旧机','1999 年已有同型号、同号机器，2003 年的全新入库说法存疑。'],
  transfer:['六笔转款','180 万安置款经设备采购科目转到宏达贸易，银行回单已另存。'],
  trail:['旧案新索引','C-17 和 8614 的复核单都经同一归档人签收。仅能说明卷宗流向。'],
  lineCheck:['旧总机改号','旧 302 为厂办转接台，2001 年改作财务科。不能用相同房号指认旧案的人。'],
  protect:['限制公开','阿凯同意交出旧附件，约定不公开小满的真实身份和原帖。'],
  decoy:['团子是暗语','发帖者知道猫在谁家，还特意提到网兜。重点查捡猫地点。']
};
function setFacts(...ids){
  for(const id of ids)s[id]=true;
  desk.pulse();save();
}
function pair(a,b,x,y){return (x===a&&y===b)||(y===a&&x===b)}
function connect(g,has,a,b,rel){
  const match=(x,y)=>pair(a,b,x,y);
  if(match('post','cat')&&rel==='矛盾'){
    g.decoy=true;
    return '阿凯认得这个暗语。他愿意把救猫旧帖的附件寄来，论坛里可以直接打开。';
  }
  if(match('oldLine','peace')){
    g.lineCheck=true;return '电话局传来改号记录。1999 年的 302 与现在的 302 不是同一个部门。';
  }
  if(match('oldRadio','peace')||match('oldRadio','post')){
    g.clockHint=true;return '把两台电脑的时钟当作当年的两条磁带。打印任务号是这次的汽笛。';
  }
  if(match('oldCam','invoice')||match('oldCam','duplicate')){
    g.trail=true;return '同一归档人签收了两卷材料。小吴说她把目录寄给了清江晚报。';
  }
  if(rel==='矛盾'&&['metal','signed','oldJob'].some(k=>match(k,'invoice'))){
    g.duplicate=true;return '8614 四年前已在交货。“全新入库”与原件冲突，回访陈志强。';
  }
  if(match('clocks','witness')&&rel==='印证'){
    g.corroborated=true;return '值夜人已在隔间位置图上签字，这份目击材料会带入笔录。';
  }
  if(match('keyTag','carbon')||match('print','keyTag')){
    g.priority=true;return '外勤已标出今晚使用方头钥匙的地方。打开总图，核对管道与楼层。';
  }
}
const desk=createDesk({
  state:()=>s,save,stop:hush,notify:toast,muted:()=>muted,refresh:()=>room(s.place),
  cards:g=>Object.fromEntries(Object.entries(info).filter(([k])=>g[k])),
  link:connect,
  events:[
    ['dispatch',g=>g.started,'外勤　00:27','一组在财务科，一组等你指路','小满的父母也已失联。旧帖中的地点与财务科的单据可以分别调查，有把握后直接通知搜寻组。'],
    ['archive',g=>g.oldCam||g.metal||g.signed,'旧案卷宗','有四年前留下的材料','旧卡片已上墙。可以与新材料交叉核对，也可以到值班室补查。'],
    ['photo',g=>g.decoy||g.protect,'阿凯　/　附件','捡团子的那天.jpg','我拍的照片没写地址。看看老帖，你们应该能认出来。'],
    ['carbon',g=>g.print,'外勤　/　打印机','隔间的纸卡住了','最后一页背面还有一份派工复写联。把它翻过来。'],
    ['gone',g=>g.visited>=2&&!g.rescue,'门卫　/　巡查','旧图上的名称还在用','新图上标成仓储的旧楼，过去可能有别的用途。别只按楼名搜。'],
    ['voices',g=>g.rescue,'医院　/　回电','三个人都平安','小满愿意在家人陪同下说几句话。先问她自己希望怎样记录。'],
    ['thanks',g=>g.challenged,'采购复核　/　陈志强','经办人要求复印旧单','原件已单独封存。晚报记者许明来问，四年前还剩什么别的材料。'],
    ['a',g=>g.duplicate,'财务科　/　主任办','陈志强主动来电','他说那是全新的机器。调查台里可以再问他一次。'],
    ['b',g=>g.trail,'档案室　/　吴桂兰','C-17 的旧目录','旧卷和采购卷同经我的手。别把签收当成批准。记者许明手里有我寄出的那张目录。']
  ],
  people(g){
    const choices=[{id:'kai',name:'阿凯',caption:'同学　/　夜间电话',
      greeting:g.protect?'“你答应过不把小满的帖子登出去。我记得。”':g.cat?'“团子还在她家。她说的到底是谁？”':lines[85],
      choices:[
        ...(!g.protect?[['只作调查，保留她的匿名权利',lines[84],84,{protect:true}]]:[]),
        ['刚才喂猫了吗？',lines[82],82,{cat:true}],
        ['小满进门前有什么暗号？','她爸还专门嘱咐过，座机响三声，挂断，再听见敲门才开。',61,{code:true}],
        ...(g.protect||g.decoy?[['问捡猫那天走的方向','“厂西，我先跑到了新盖的泵站，害得她等了半个钟头。”',0,{west:true,foundCat:true}]]:[])
      ]},
      {id:'electric',name:'赵大勇',caption:'物业　/　交班',
       greeting:g.visitor?'“上次录音的事，我都说了。这次又查什么？”':g.pushed?'“我没说过钥匙在我手里！”':'“那晚不止我一个人当班。”',
       choices:[
        ...(!g.pushed&&!g.keyTag?[['直接指认他把人送进泵房','“没看见的事情你也能写进笔录？先拿单子来。”',0,{pushed:true}]]:[]),
        [g.pushed?'拿领用凭据，重新核对钥匙':'只问钥匙的样子',!g.pushed||g.carbon||g.visitor?lines[87]:'“你去找夜宵派工联。没凭据我什么都不说。”',!g.pushed||g.carbon||g.visitor?87:0,!g.pushed||g.carbon||g.visitor?{keyTag:true}:{}],
        ['问旧泵站的管子','“蓝进红出，老房子底下有半层。新泵房是平的。”',0,{service:true}]
       ]}];
    if(g.signed||g.metal)choices.push({id:'old',name:g.signed?'余师傅':'余兰',caption:'17 路　/　旧案联系人',greeting:g.signed?'“我签过的字还算数。”':'“那台机器的封条还在。”',
      choices:[['请他找出当年的总图',g.signed?lines[100]:lines[86],g.signed?100:86,{service:true,west:true,oldJob:true}]]});
    if(g.print||g.clocks)choices.push({id:'night',name:'值夜人',caption:'财务科外廊',greeting:'“隔着玻璃看得清人，看不清字。”',choices:[
      ['问她当时两边各有谁',lines[88],88,{witness:true}]]});
    if(g.rescue)choices.push({id:'girl',name:'小满',caption:'家属陪同　/　医院',greeting:g.heard?'“我只希望那行字是我自己写的。”':lines[98],
      choices:[
        ...(!g.heard?[['让她先说自己想留下什么',lines[96],96,{heard:true,protect:true}]]:[]),
        ['核实 32 楼和 34 楼',g.heard||g.protect?lines[92]:lines[98],g.heard||g.protect?92:98,g.heard||g.protect?{account:true}:{heard:true}]
      ]});
    if(g.invoice)choices.push({id:'chen',name:'陈志强',caption:'财务科　/　采购经办',greeting:g.challenged?'“你把那张旧的留给我看一眼。”':'“发票都是齐的。”',
      choices:[['追问设备来源',lines[94],94,{denial:true}],...(g.duplicate?[['把相同出厂号的原件并排给他看',lines[95],95,{challenged:true}]]:[])]});
    return choices;
  }
});


function cover(){
  show('cover','yard','<div class="cover"><div><div class="tag">卷宗 02　 /　 第四集</div><h1>第34楼</h1>'+
    '<p>2003 年 7 月 17 日　凌晨零点二十六分。<br>同一条专线，八分钟内发出两条回帖。<br>一条说她平安。另一条，请你去捞一只猫。</p><nav>'+
    btn(s.done?'重看片尾':s.started?'继续调查':'打开新回复',s.done?'end':s.started?'resume':'start','primary')+
    (s.started?btn('重开本集','reset'):'')+'</nav><div class="previous">'+
    ['index','night','door','pump','missing','sign'].map((url,i)=>'<a class="mini" href="'+url+'.html">第'+'一二三五六七'[i]+'集</a>').join('')+'</div>'+
    '<small>可单独游玩　 ·　 '+(prior.some(r=>r.done)?'检测到前集卷宗':'可从值班室补查旧案')+'</small></div></div>');
}
function start(){
  const [a,b,c]=prior.map(v=>v.done?{...v,...v.handover}:{});
  s={started:true,post:true,peace:true,place:'office',visited:0,visits:[],selected:[],receipts:[],search:'',
    oldRadio:!!(a.sync&&a.trial),oldLine:!!a.ext,oldCam:!!(a.lead17||b.receipt),
    metal:b.done&&['both','seal'].includes(b.plan),signed:b.done&&['both','protect'].includes(b.plan),
    protect:!!c.private,code:!!c.code,cat:!!c.bowl,note:c.detail==='scrap',visitor:c.detail==='admit',brief:c.detail||'',
    keyTag:c.detail==='admit',west:c.detail==='move',print:c.detail==='scrap'};
  knocks=0;desk.pulse();save();
  talk('bed','清江热线　/　34 楼 · 游客留言还原',81,btn('接外勤电话','ring','primary')+btn('先找阿凯','callKai'));
}
function ring(){
  const h={scrap:'纸条上提到的备份盘没找到。沿着电脑查过去，在隔间截到了打印联。',admit:'赵大勇认了门外的录音。外勤顺着他的口供查到了方头钥匙。',move:'老李认出搬电脑的车。司机指着地图说，他只往厂西送过一趟。'};
  talk('accounts','7 月 17 日　00:42　/　外勤小周',83,btn('进财务科','accounts','primary')+btn('留在值班室','office')+btn('先看厂区图','atlas'),
    '<small>'+(h[s.brief]||'前情　林小满一家失联。她的账号刚在 32 楼报过平安，发帖地点却是红梅厂。')+'</small>');
}
const places={
  office:['刑侦科 · 夜班',[ [12,70,'回访证人','people'],[37,68,'历年卷宗','files'],[62,66,'厂区总图','atlas'],[87,42,'清江热线','forum'] ]],
  accounts:['财务科 · 302',[ [18,62,'针式打印机','printer'],[52,38,'玻璃隔间','pane'],[48,82,'采购账夹','ledger'],[83,37,'两台终端','clock'] ]],
  yard:['红梅厂 · 西门',[ [15,59,'门房钥匙簿','keys'],[43,39,'水电旧图','utilities'],[70,67,'查现场','scout'],[84,27,'外勤调度','atlas'] ]],
  cellar:['旧泵房 · 地下',[ [24,68,'蓝书包','bag'],[12,33,'工具柜','closet'],[76,52,'下楼敲门','signal'] ]]
};
function goal(){
  if(s.rescue)return s.account&&s.clocks&&s.witness?'提交本夜调查意见':'人已找到。谁回了哪一帖？';
  if(s.located)return '门后有人。怎么让她知道你是谁？';
  if(s.pipe||s.carbon||s.foundCat)return '在总图上圈出最可能的位置';
  return '团子在哪儿？从旧帖或现场查起';
}
function room(name){
  if(!Object.hasOwn(places,name))name='office';
  s.place=name;save();
  const [title,points]=places[name];
  const pins=points.map(([x,y,l,a])=>'<button data-q="'+a+'" class="pin '+(s.visits.includes(a)?'seen':'')+'" style="left:'+x+'%;top:'+y+'%"><span>'+l+'</span></button>').join('');
  show('loc',name,'<header><strong class="serif">'+title+'</strong><small>7 月 17 日　'+(s.rescue?'清晨':'凌晨')+'</small></header>'+
    '<div class="interact">'+pins+'</div><footer><span>'+goal()+'</span><nav>'+
    btn('去往…','travel','')+btn('论坛','forum','')+btn('总图','atlas','')+desk.launch()+
    btn(s.rescue?'结案':s.located?'搜救':'案情',s.rescue?'report':s.located?'cellar':'brief','primary')+btn('提示','help','')+'</nav></footer>');
}
function travel(){
  panel('下一步去哪儿？','<div class="options">'+btn('刑侦科　 /　 卷宗、论坛、回访','office')+
    btn('财务科　 /　 终端、打印联、采购账','accounts')+btn('红梅厂西门　 /　 门房、线路、各处勘查','yard')+
    (s.located?btn('旧泵房　 /　 检查地下室','cellar'):'')+(s.rescue?btn('晨间笔录　 /　 整理案情','report'):'')+
    '</div><p>同事留守未到访的地点。你可以随时换线，调查不会因停留或翻阅材料而超时。</p>');
}
function files(){
  const list=[['1999 · 电台','旧录音中，K302 只在 22:22 经过，播出时间是 23:02。假时间的破绽藏在两份记录都能找到的同一个声音里。','radio'],
    ['1999 · 西仓','饭票背面的“西仓二号机”曾领着调查员找到一份交验联。另有失踪的水塔监控卷号。','steel'],
    ['2003 · 402','两夜相同的录音，约定的三声铃从未响过。电脑搬走后，账号在财务科专线发帖。','home']];
  panel('跨年卷宗','<small>已带入的原件可直接在调查台使用。下列留存副本可重新调阅。</small><div class="options">'+list.map(([l,t,k])=>btn('<b>'+l+'</b><br>'+t,'file:'+k)).join('')+'</div>');
}
function file(k){
  const infoMap={
    radio:['oldRadio','oldLine'],steel:['oldJob','oldCam'],home:['code','cat']
  };
  const list=infoMap[k];setFacts(...list);
  panel('留存副本','<div class="paper">'+list.map(id=>'<b>'+info[id][0]+'</b><br>'+info[id][1]).join('<hr>')+'</div>'+
    btn('再查一卷','files')+btn('去财务科','accounts')+btn('查看证据墙','wall'));
}
const posts=[
  ['kit','07-02','夏夜听风','团子满月照，网兜还给阿凯啦','那天小东西掉进铁格子里，在底下直叫唤。我趴在地上，把校服袖子弄得全是泥。', '猫 小猫 橘猫 团子 网兜 铁格子 领养 捡猫 地下室'],
  ['ride','07-03','阿凯','厂西的两座泵房，别跑错了','我去新的那间等了半天，夏夜听风举着个破网兜，在旧的那间喊我。最丢人的是猫都比我先到。','水泵 泵房 团子 猫 网兜 厂西 旧楼 旧泵房'],
  ['bus','06-28','末班车','十七路临时改站','绕过江堤后，旧西仓站并入水塔路。门卫室换了新门牌，那排红砖楼还在。','17 路 17路 公交 水塔 红梅厂 车站 西仓'],
  ['old','07-09','灯泡王','红梅厂家属院停水通知','新泵在西北角。旧进水管穿过西边两栋楼，管道刷蓝漆，出水的才是红漆。','管道 蓝 漆 泵房 红梅厂 停水 水管 进水 旧泵'],
  ['fake','07-14','夏夜听风','门外又有人敲门','老妈回来前会让座机响三声。今晚没有响，我就没开。','三声 暗号 铃 电话 门外 老妈']
];
function forum(){
  const q=s.search.trim().toLowerCase();
  const results=posts.filter(p=>!q||q.split(/\s+/).every(w=>p.join(' ').toLowerCase().includes(w)));
  panel('清江热线　/　旧帖库','<div class="posts"><h3>本地闲聊　›　门外又有人敲门</h3>'+
    '<article><b>32 楼　夏夜听风</b>　<small>00:18 · 218.75.88.19</small><br>门开了，没事了，是我妈提前回来了。</article>'+
    '<article class="hit"><b>34 楼　游客</b>　<small>00:26 · 218.75.88.19</small><br>'+lines[81]+' 上回你趴在铁格子上，够半天都没够着。</article>'+
    '<form id="searchForm"><input id="query" aria-label="搜索旧帖" placeholder="网名、物件、地名…" maxlength="32" value="'+esc(q)+'"><button>找旧帖</button></form>'+
    (q||s.all?results.map(([id,date,user,title])=>'<article><small>'+date+'　'+user+'</small>　'+btn(title,'post:'+id)+'</article>').join('')||'<article>没有命中。试试回帖中具体的东西。</article>':'')+
    '</div>'+btn('浏览全部索引','all')+btn('问阿凯','people')+((s.decoy||s.protect||s.foundCat)?btn('附件 · 捡猫照','photo','primary'):''));
  $('searchForm').onsubmit=e=>{e.preventDefault();s.search=$('query').value.trim();s.all=!s.search;save();forum()};
}
function post(k){
  const [,date,user,title,t]=posts.find(p=>p[0]===k);
  const id={kit:'foundCat',ride:'west',old:'service',fake:'code'}[k];if(id)setFacts(id);
  panel(title,'<div class="posts"><h3>'+date+'　 ·　 '+user+'</h3><article>'+t+'</article></div>'+
    (k==='kit'?btn('看原图','photo','primary'):'')+btn('继续检索','forum')+btn('打开总图','atlas'),'清江热线　/　缓存');
}
function photo(){
  panel('洗出来的半张底片','<div class="photo"><img src="kitten.jpg" alt="红砖墙脚的格栅、蓝色双弯管、网兜和团子">'+
    '<button class="pin" data-q="pipe" style="left:25%;top:30%"><span>管子</span></button><button class="pin" data-q="grid" style="left:72%;top:56%"><span>格栅</span></button></div>'+
    '<p>选择照片里能和厂区图对照的细节。'+(s.foundCat?'背面写着“那天得趴在地上，往下够”。':'')+'</p>'+btn('厂区总图','atlas')+btn('回旧帖','forum'),'7 月 2 日　/　阿凯冲印');
}
function utilities(){
  setFacts('service');s.oldMap=true;save();
  panel('叠上旧水电图','<div class="paper">蓝线　进水　／　红线　排水<hr>1999 年西仓水塔下有两间旧楼，地下通道由铁格栅通风。新泵房建在高台上，没有地下室。<br>图纸西边界紧贴江堤。</div>'+btn('带回总图','atlas','primary'));
}
function keys(){
  panel('门房钥匙簿','<div class="paper">00:12　方头备用钥匙登记外借，归还栏空白。<hr>钥匙按锁芯配对。蓝漆方头两把，分别开西区、东区的旧泵站。<br>上一个借用人：后勤电工班。</div>'+btn('抄存钥匙号','keycopy')+btn('回访赵大勇','people')+btn('回到总图','atlas'));
}
const sites=[
  ['甲','西北高台',22,21,'西区 · 新泵站','蓝管，平层，圆锁。值班员给你看了桥边的新护栏。'],
  ['乙','旧水塔南',38,61,'西区 · 旧泵房','蓝色进水双管，方锁。雨水顺着墙根的铁格栅往下滴。'],
  ['丙','河东闸口',79,41,'东区 · 排水站','排水红管、方锁，地下有格栅。外勤在东闸见到的只有水务工人。'],
  ['丁','西仓后巷',14,78,'西区 · 地下料库','红管经过仓库墙根，地下有通风格栅，三角锁。']
];
const constraints={
 pipe:['照片 · 蓝管','01'],grid:['照片 · 地下格栅','123'],foundCat:['旧帖 · 低于地面','123'],
 west:['走访 · 在厂西','013'],keyTag:['借走的方头钥匙','12'],carbon:['派工 · 西区进水','01'],
 print:['便条 · 泵站','012'],visitGrid:['现场 · 低处有回应','123']
};
function atlas(){
  const chosen=Object.keys(constraints).filter(id=>s[id]);
  const i=s.pin??0,p=sites[i];
  panel('请给外勤一个位置','<div class="sites"><div><div class="atlas"><svg viewBox="0 0 420 312" preserveAspectRatio="none">'+
    '<defs><pattern id="gr" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#456365" stroke-width=".6"/></pattern></defs><rect width="420" height="312" fill="url(#gr)"/>'+
    '<path d="M260 0Q214 85 274 148T254 320" stroke="#45757d" fill="none" stroke-width="25"/>'+
    '<path d="M0 124H398M165 22V296M64 14V280M339 15V280" stroke="#617372" stroke-width="6" fill="none"/>'+
    '<text x="10" y="22">西区</text><text x="360" y="22">东区</text><text x="178" y="112">水塔</text><circle cx="164" cy="108" r="10" fill="#dfc987"/>'+
    '<text x="302" y="255">财务科</text><text x="12" y="300">西仓</text>'+
    (s.oldMap?'<path d="M5 53H80L165 188" fill="none" stroke="#76cee8" stroke-width="5"/><path d="M400 117H330V244H60" fill="none" stroke="#e19578" stroke-width="5"/>':'')+
    '</svg>'+sites.map(([k,l,x,y],j)=>'<button style="left:'+x+'%;top:'+y+'%" class="point '+(i===j?'picked':'')+'" data-q="site:'+j+'">'+k+(s.priority&&[1,2].includes(j)?' ▪':'')+(s['visit'+j]?' ✓':'')+'</button>').join('')+'</div>'+
    '<div class="chips">'+btn(s.oldMap?'收起管线':'叠加管线','overlay')+btn('去现场听一听','visit')+'</div></div>'+
    '<div><b>'+p[0]+'　'+p[1]+'</b><div class="trace">'+(s.oldMap||s['visit'+i]?p[4]:'地籍只记坐标。可以先查管线图，或到现场走一趟。')+'</div>'+
    '<p class="compact">'+(s.priority?'▪ 为方头锁。':'')+'选择能把地点缩小到一处的线索。选错可以撤回。</p><div class="chips">'+
    (chosen.map(k=>btn(constraints[k][0],'use:'+k,s.selected.includes(k)?'chosen':'tile')).join('')||'目前还没有位置线索。')+
    '</div></div></div><div class="row">'+btn(s.located?'回到地下室':'通知外勤','send','primary')+btn('旧帖','forum')+btn('门房','keys')+btn('财务科','accounts')+'</div>','红梅厂总图　/　'+(s.oldMap?'水电底图':'地籍底图'));
}
function visit(){
  const i=s.pin??0;
  if(!s['visit'+i])s.visited++;
  s['visit'+i]=true;
  if(i===1){setFacts('visitGrid');playKnocks(3)}
  save();atlas();
  tell(i===1?'你在墙上敲了一下。隔了一会儿，地下传来轻轻的三声。':sites[i][4]);
}
function send(){
  if(s.located)return room('cellar');
  const selected=s.selected;
  if(!selected.length)return tell('外勤需要搜索依据。旧照片、回访和派工单都可以提供线索。');
  const fit=sites.map((_,i)=>String(i)).filter(i=>selected.every(k=>constraints[k][1].includes(i)));
  const spot=String(s.pin??0);
  if(!fit.includes(spot)){
    const k=selected.find(k=>!constraints[k][1].includes(spot));
    return tell('“'+constraints[k][0]+'”与标记的位置不符。'+sites[+spot][4]);
  }
  if(fit.length>1)return tell('符合你提供的特征的还有 '+fit.filter(i=>i!==spot).map(i=>sites[i][0]).join('、')+'。再找一件独立材料。');
  s.located=true;save();talk('yard','外勤　/　铁格栅',99,btn('跟他们下去','cellar','primary'));
}


function printer(){
  setFacts('print');
  panel('最后一次走纸','<div class="paper">红梅厂　／　针式打印机　#07<br>任务 406　隔间乙机　服务器收件 00:25<br>本地提交时间 00:19　即时打印<hr>卡纸　……长把……网兜……<br>下面垫着泵站值班表。背面透出蓝色复写字。</div>'+
    btn('翻到背面','carbon','primary')+btn('用任务号对时','clock')+btn('回访值夜人','people'));
}
function carbon(){
  setFacts('carbon');
  panel('一张垫纸','<div class="paper">食堂临时加班派送　/　当夜追加<br>进水设施　西区　餐盒三份<br>请沿楼梯下送。<hr>领用人　赵大勇</div><p>纸角上沾着油。三份，刚好是一家人。</p>'+btn('查看总图','atlas')+btn('核对钥匙','keys'));
}
function minute(n){
  const t=(n+1440)%1440;
  return [Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function clock(){
  const val=s.offset??0;
  panel('两台电脑谁走慢了？','<small>站点记录均为标准时间。甲机直连授时，乙机要手动校准。终端只保留了提交时间，没有帖文。</small>'+
    '<div class="terminal"><span>论坛　32 楼　00:18　｜　34 楼　00:26</span><span>甲机　提交　00:18　·　00:31</span><span>乙机　提交　00:09　·　00:20</span><span>乙机　打印　00:19　任务 406</span></div>'+
    '<div class="row spread"><span>乙机时差　<b id="delta"></b></span>'+btn('读打印联','printer','mini')+'</div>'+
    '<input id="offset" type="range" min="-12" max="12" step="1" value="'+val+'" aria-label="乙机校正分钟数">'+
    '<div class="terminal">校正后　<span id="corrected"></span></div>'+
    '<small>'+(s.print?'任务 406 服务端接收　00:25。':s.oldRadio||s.clockHint?'当年靠汽笛对时。这次，找两台设备都记下的同一件事。':'隔壁打印机可能留有统一时间。')+'</small>'+
    '<div class="match">'+[32,34].map(no=>'<div><b>'+no+' 楼</b><div class="chips">'+['甲','乙'].map((l,i)=>btn(l+'机','origin:'+no+':'+i,s['pc'+no]===i?'chosen':'tile')).join('')+'</div></div>').join('')+
    '</div>'+btn('复核来源','verify','primary'),'财务科　/　共用专线 218.75.88.19');
  const slide=$('offset');
  slide.oninput=()=>{
    const x=Number(slide.value);s.offset=x;save();
    $('delta').textContent=(x>=0?'+':'')+x+' 分';
    $('corrected').textContent='乙机提交 '+minute(9+x)+' · '+minute(20+x)+'　打印 '+minute(19+x);
  };
  slide.oninput();
}
function verify(){
  if(!s.print)return tell('不能拿帖子去校准发帖的电脑。先取一条与帖子无关的标准时间。');
  if(s.offset!==6)return tell('校正后，406 的打印时间仍与服务器收件时间不符。');
  if(s.pc32!==0||s.pc34!==1)return tell('两台钟对齐了。分别找 00:18 和 00:26 的提交记录。');
  setFacts('clocks');
  panel('同一条线，两间屋','<div class="paper">00:18　外室甲机　32 楼　报平安<br>00:26　隔间乙机　34 楼　找团子</div><p>机器分开了。要给操作人写上名字，还缺人的证词。</p>'+btn('找值夜人','people','primary')+btn('查发票','ledger'));
}
const bank=[
  ['03.12','安置专户','7713',26],['03.20','安置专户','7173',30],['04.05','安置专户','7713',31],
  ['04.22','生产专户','7713',12],['05.08','安置专户','7713',28],['05.17','安置专户','7713',35],
  ['06.03','安置专户','7137',15],['06.10','安置专户','7713',24],['06.27','安置专户','7713',36]
];
function ledger(){
  setFacts('invoice');
  panel('这台车床买了几次？','<div class="paper">采购入库联　2003 年 6 月 27 日<br>供货方　宏达贸易　账号尾号 <b>7713</b><br>品名　全新 C620 普通车床　出厂号 <b>8614</b><hr>经办　陈志强　　资金科目　安置专户</div>'+
    '<p>夹层里是林建国复印的银行回单。他把安置款的去向单独圈了出来。</p>'+
    btn('逐笔核对','bank','primary')+btn('查旧卷','files')+btn('与旧证比对','wall'));
}
function bankPage(){
  panel('圈出流向宏达的安置款','<small>只统计安置专户付给宏达贸易（尾号 7713）的转出。单位为万元。</small>'+
    '<div class="records">'+bank.map(([date,from,to,v],i)=>btn('<small>'+date+'　'+from+'</small>→ '+to+'　¥ '+v+' 万','row:'+i,s.receipts.includes(i)?'chosen':'tile')).join('')+'</div>'+
    '<div class="row spread"><b id="money"></b>'+btn('封存所选回单','seal','primary')+'</div>','林建国　/　银行副联');sum();
}
function sum(){
  $('money').textContent=s.receipts.length+' 笔　合计 '+s.receipts.reduce((a,i)=>a+bank[i][3],0)+' 万元';
}
function seal(){
  const right=bank.map(([,f,t])=>f==='安置专户'&&t==='7713');
  if(s.receipts.some(i=>!right[i]))return tell('有一笔的资金来源或收款尾号与目标不符。');
  if(s.receipts.length!==right.filter(Boolean).length)return tell('还有符合条件的款项没勾出。按月份核一次。');
  setFacts('transfer');
  panel('六张回单 · 180 万','<blockquote>林建国在最后一张背面写了句话。<br>“这钱，够发多少人的工龄补偿？”</blockquote><p>去向已核实。要证明采购有问题，得把 8614 和四年前的实物或旧交验记录放在一起。</p>'+btn('去证据墙','wall')+btn('调旧交验联','files'));
}
function playKnocks(n){
  for(let i=0;i<n;i++){sound(146,.27,.36*i,.16);sound(360,.09,.36*i,.05)}
}
let knocks=0;
function signal(){
  if(s.rescue)return talk('cellar','救援回访　/　周慧珍',93,btn('去医院回访','people')+btn('回值班室','office'));
  panel('有人在门后屏着呼吸','<p>外勤剪开了外门挂锁。里面还有一道门，门闩在她那一侧。你报了姓名，传来一个女孩的声音：“前天他们也说是我妈。”</p>'+
    '<div class="knock">'+Array.from({length:5},(_,i)=>'<i class="'+(i<knocks?'lit':'')+'"></i>').join('')+'</div>'+
    '<div class="row">'+btn('敲一下','knock')+btn('重新敲','clear')+btn('停下来听','listen','primary')+'</div>'+
    '<p><small>'+(s.code?'402 笔录　回家前让座机响三声，挂断。':'想想他们家确认身份的暗号。也可以换个话题。')+'</small></p>'+
    btn('和她说起团子','catTalk')+(!s.code?btn('翻书包侧袋','bag'):'')+btn('回访阿凯','people'),'旧泵房　/　铁门');
}
function catTalk(){
  const proof=s.foundCat||s.pipe||s.grid;
  talk('cellar','铁门后　/　小满',90,(proof?btn('说起那只网兜和趴在格栅上捡猫的阿凯','rescue','primary'):btn('查救猫旧帖','forum'))+btn('再敲门','signal'));
}
function rescue(){
  if(!s.rescue){
    setFacts('rescue');
  }
  talk('cellar','小满　/　门闩被拉开',91,btn('听听母亲怎么说','signal','primary')+btn('回财务科','accounts')+btn('整理本夜笔录','report'),
    '<small>林建国和周慧珍在里面。屋里只有一盏灯，连电话线都没有。小满说，刚才有人把她从财务科带了回来。</small>');
}
function report(){
  const tasks=[
    [s.rescue,'林家三人获救','到地下室确认安全','cellar'],
    [s.clocks,'两台终端已分开','校正乙机的日志','clock'],
    [s.account&&s.witness,'小满和值夜人的说法互证','回访值夜人，再请小满核实 32 楼和 34 楼','people'],
    [s.duplicate,'8614 新旧记录冲突','比对入库联与 1999 年材料','ledger'],
    [s.transfer,'180 万回单已封存','追查安置专户','ledger']
  ];
  panel('可以写进笔录的事实','<div class="options">'+tasks.map(([ok,t,missing,id])=>btn(ok?'✓　'+t:'○　'+missing,id)).join('')+'</div>'+
    '<p>可以只交救援报告。其他判断要分别举证，未查项目会标明待查。</p>'+
    btn('只提交救援经过','finish:rescue')+btn('确认两条回帖的作者','finish:authors')+btn('连同采购疑点移交','finish:full','primary')+
    '<p>'+btn('再去证据墙','wall')+'</p>','清晨　/　审阅');
}
function finish(type){
  if(!s.rescue)return;
  if(type!=='rescue'&&!(s.clocks&&s.witness&&s.account))return tell('不能只靠共用的地址认人。核对打印时间，再分别听值夜人和小满的证词。');
  if(type==='full'&&!(s.duplicate&&s.transfer))return tell('还缺安置专户回单或同号设备的旧证。发票和旧证之间是什么关系？');
  if(type!=='rescue'&&!s.authors){
    s.pending=type;if(s.corroborated&&s.attach==null)s.attach=1;save();return attribution();
  }
  s.done=true;s.result=type;s.handover={result:type,oldCam:!!s.oldCam,trail:!!s.trail,keyTag:!!s.keyTag,protect:!!s.protect,doorTape:!!s.doorTape};save();
  talk('bed','小满　/　医院走廊',96,btn('把键盘交给她','end','primary'),'<small>她让母亲坐到身边，打了几个字，又把一整行删掉。</small>');
}
function attribution(){
  const names=['林小满','赵大勇','陈志强'];
  panel('谁用了谁的名字？',
    '<p>把操作者填在机器旁，再附上一份能独立说明两人位置的材料。账号名和真实姓名可以不同。</p>'+
    '<div class="match">'+[32,34].map((n,i)=>'<div class="boardline"><b>'+n+' 楼　'+(i?'游客':'夏夜听风')+'</b><br><small>'+
      (i?'00:26　隔间乙机':'00:18　外室甲机')+'</small><div class="options">'+names.map((v,j)=>btn(v,'author:'+n+':'+j,s['author'+n]===j?'chosen':'tile')).join('')+'</div></div>').join('')+'</div>'+
    '<div class="chips">'+['共用专线登记','值夜人目击','林家暗号'].map((v,j)=>btn(v,'attach:'+j,s.attach===j?'chosen':'tile')).join('')+'</div>'+
    '<details><summary>展开两份笔录</summary><p>'+info.witness[1]+'</p><p>'+lines[92]+'</p></details><p>'+
    btn('签署意见','sign','primary')+btn('改交其他报告','report')+'</p>','并案笔录　/　身份核实');
}
function sign(){
  if(s.author32==null||s.author34==null||s.attach==null)return tell('两名操作者和一份旁证都需要填写。');
  if(s.attach!==1)return tell('这份材料没说当时谁在外室、谁在隔间。回看玻璃隔墙外的目击。');
  if(s.author32===1||s.author34===1)return tell('赵大勇拿过钥匙，但没有证词把他放在当时的电脑前。');
  if(s.author32!==2||s.author34!==0)return tell('把网名遮住，再读一遍小满说自己是在哪个房间按下发送键的。');
  s.authors=true;finish(s.pending);
}
function ending(){
  const full=s.result==='full',authors=s.result!=='rescue';
  show('end','office','<div class="cover"><div class="closing"><div class="tag">第四集　/　完　　'+(full?'并案移交':authors?'回帖人确认':'救援报告')+'</div>'+
    '<h2>35 楼　夏夜听风</h2><p class="lead">“我回来了。这次真的是我。<br>还有，团子不爱吃鱼罐头，别再给他买了。”</p>'+
    '<p>林家三人平安。'+(authors?'32 楼由陈志强冒发，34 楼由小满在隔间发出。':'回帖人身份仍待调查。')+
    (full?'<br>六笔共 180 万元安置款转入宏达，8614 的重复入库材料已移交。':'<br>采购线暂未并入本次报告。')+
    (full&&s.challenged?'<br>经办人已当面核对旧单。':'')+(s.trail?'<br>另附　吴桂兰留下的 C-17 目录。':'')+'</p>'+
    '<div class="tag">7 月 21 日　/　清江晚报 · 许明</div><p>'+(full?'“我只要那张盖章的单子。人名我会遮掉。”':'“我想查一查，红梅厂原来到底有多少台车床。”')+'</p>'+
    '<nav>'+btn('继续第五集 →','pump','primary')+btn('重返现场','resume')+btn('回到片名','home')+'</nav></div></div>');
  score.currentTime=0;score.play().catch(()=>{});if(full)read(97);
}
function help(){
  let list;
  if(s.rescue)list=['财务科的打印任务 406 可当作时钟锚点。复核终端后到调查台分别回访值夜人和小满。','把乙机拨快六分钟。比较 32 楼、34 楼的时间与甲乙两台的提交记录。','选查采购线：在财务科打开账夹，核对尾号 7713。将入库发票与 1999 年的 8614 卡片用“矛盾”相连。'];
  else if(s.located)list=['小满不信门外的声音。回访阿凯，问她一家的回家暗号。','先看书包侧袋或向阿凯核实暗号，再敲三下停下来听。也可以用捡猫照片向她说明来意。'];
  else list=['两条线可以任选。搜团子的旧帖，或去财务科看打印机下面压着什么。','观察照片里的管道和格栅。也可以组合夜班派工联与门房钥匙记录。','总图上，选蓝管和地下格栅。点乙楼，通知外勤。'];
  panel('查到哪一步了？',list.map((t,i)=>'<details class="boardline"><summary>提示 '+(i+1)+'</summary><p>'+t+'</p></details>').join(''));
}
function act(id){
  const [action,k,v]=id.split(':');
  if(Object.hasOwn(places,action))return room(action);
  if(screen==='loc'&&places[s.place][1].some(p=>p[3]===action)&&!s.visits.includes(action)){s.visits.push(action);save()}
  switch(action){
    case 'pump':location.href='pump.html';break;
    case 'start':return start();
    case 'reset':if(confirm('只重开第四集，保留前三集存档。继续吗？'))start();break;
    case 'resume':case 'back':return room(s.place);
    case 'home':return cover();
    case 'end':return ending();
    case 'read':return read(+k);
    case 'ring':return ring();
    case 'callKai':setFacts('cat');return talk('bed','阿凯　/　回电',82,btn('查论坛','forum')+btn('接外勤电话','ring'));
    case 'mute':muted=!muted;tools();try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}break;
    case 'full':return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>toast('请使用浏览器全屏键'));
    case 'menu':return panel('调查菜单','<div class="options">'+btn('继续','back')+btn('回片名','home')+btn('重开本集','reset')+'</div>');
    case 'help':return help();
    case 'brief':return panel('两条帖，一家三口','<p>林小满在父母失联后被带离 402。她的平安帖和陌生人的求助来自同一条专线。</p>'+
      '<div class="options">'+btn('找人　·　解读游客提到的网兜','forum')+
      btn('查物　·　到财务科找当夜的纸张','accounts')+
      btn('走访　·　比对四栋楼的位置和结构','yard')+'</div><p>只要位置有依据，就可以通知外勤。核实回帖人和查账可以留到救援后。</p>');
    case 'travel':return travel();
    case 'wall':case 'people':return desk.open(action);
    case 'forum':return forum();
    case 'all':s.all=true;s.search='';save();return forum();
    case 'post':return post(k);
    case 'photo':return photo();
    case 'pipe':case 'grid':setFacts(action);return tell(info[action][1]);
    case 'files':return files();
    case 'file':return file(k);
    case 'atlas':return atlas();
    case 'utilities':return utilities();
    case 'keys':return keys();
    case 'keycopy':setFacts('keyTag');return tell(info.keyTag[1]);
    case 'overlay':s.oldMap=!s.oldMap;save();return atlas();
    case 'scout':return atlas();
    case 'site':s.pin=+k;save();return atlas();
    case 'use':s.selected=s.selected.includes(k)?s.selected.filter(x=>x!==k):s.selected.concat(k);save();return atlas();
    case 'visit':return visit();
    case 'send':return send();
    case 'pane':
      return panel('隔间里的第二张椅子','<p>隔墙下半截贴了磨砂纸。站在走廊尽头，只看得见人的脸，看不清屏幕。地上有两张揉皱的废纸。</p><div class="paper">隔间乙机　00:19　任务 406<br>……网兜……</div>'+btn('找打印机上的另一联','printer')+btn('去核对终端','clock'));
    case 'printer':return printer();
    case 'carbon':return carbon();
    case 'clock':return clock();
    case 'origin':s['pc'+k]=+v;save();return clock();
    case 'verify':return verify();
    case 'ledger':return ledger();
    case 'bank':return bankPage();
    case 'row':{
      const i=+k;s.receipts=s.receipts.includes(i)?s.receipts.filter(j=>j!==i):s.receipts.concat(i);
      layer.querySelector('[data-q="row:'+k+'"]').classList.toggle('chosen',s.receipts.includes(i));
      $('clue').textContent='';save();return sum();
    }
    case 'seal':return seal();
    case 'bag':setFacts('code');return panel('书包侧袋','<div class="paper">一个透明胶带粘过的小本子。<br>“爸说，先响三声，别接，挂了才开门。”</div>'+btn('去敲门','signal'));
    case 'closet':setFacts('doorTape');return panel('灰色工装','袖口有一小块烫焦的痕迹。兜里落着一盒磁带，盒面写“开门”。<p>'+btn('听听磁带','listenTape')+'</p>');
    case 'listenTape':read(51);return tell('“小满，开门。妈忘带钥匙了。”');
    case 'signal':knocks=0;return signal();
    case 'knock':knocks=Math.min(5,knocks+1);playKnocks(1);return signal();
    case 'clear':knocks=0;return signal();
    case 'listen':if(knocks===3&&!s.code){knocks=0;signal();return tell('“为什么敲三下？谁告诉你的？”去翻书包侧袋，或者问问阿凯。')}if(knocks===3)return rescue();knocks=0;signal();return tell('门里的人没有答话。想想 402 的座机，或者换个她熟悉的话题。');
    case 'catTalk':return catTalk();
    case 'rescue':return rescue();
    case 'report':return report();
    case 'author':s['author'+k]=+v;save();return attribution();
    case 'attach':s.attach=+k;save();return attribution();
    case 'sign':return sign();
    case 'finish':return finish(k);
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-q]');if(!b)return;
  if(!ac&&window.AudioContext)ac=new AudioContext();
  if(b.dataset.q!=='knock')sound();$('tip').className='';act(b.dataset.q);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)room(s.place)});
cover();

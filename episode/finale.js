'use strict';
const story=document.querySelector('#story'),notice=document.querySelector('#notice');
const key='qj.finale.v1';
const urls=['index','night','door','reply','pump','missing','sign'];
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
function collect(){
  // Read only filed decisions. Old saves predate the handover field.
  return urls.map((_,i)=>{
    const s=read('qj.episode'+(i+1)+'.v1');
    if(!s.done)return null;
    if(i<4)return s.handover||[
      {answer:s.answer,backup:s.backup,lead17:s.lead17},
      {plan:s.plan,receipt:s.receipt},{detail:s.detail,private:s.private},
      {result:s.result,trail:s.trail,protect:s.protect}
    ][i];
    if(i===4)return {press:s.public,trail:s.closedTrail,swap:s.closedSwap,basis:s.closedBasis,money:s.closedMoney,nine:s.closedNine};
    return s.closed||{};
  });
}
let run=read(key),timer;
const rain=new Audio('rain.mp3');
rain.loop=true;rain.volume=.38;
eighth.soundButton();
function tell(t){clearTimeout(timer);notice.textContent=t;timer=setTimeout(()=>notice.textContent='',4500)}
function save(){try{localStorage.setItem(key,JSON.stringify(run))}catch{tell('浏览器无法保存，请保持页面打开。')}}
function show(img,html){
  eighth.onShow(img);
  document.body.style.setProperty('--scene','url('+img+'.jpg)');
  story.innerHTML=html;notice.textContent='';window.scrollTo(0,0);
}
const btn=(id,t,primary=false)=>'<button data-op="'+id+'" class="'+(primary?'primary':'')+'">'+t+'</button>';
const back=()=>btn('desk','回到交接桌');
const remaining=()=>3-run.calls.length;
function openCase(full=!!run.eight){
  run={files:collect(),calls:[],findings:[]};
  if(full)run.eight=eighth.create();
  save();if(full)return eighth.intro();desk();
}
function brief(){
  show('gao','<section class="scene8 cover8"><small>第八集　 /　 2005 年 11 月 28 日　 /　 清江　06:40</small><h1>请把这一页翻过来</h1>'+
    '<blockquote>“你去问他们。哪个名字是假的？”</blockquote><p>高振海拧好钢笔帽。隔着玻璃，出纳科的人举起一张付款单。西仓拆迁补偿，1280 万元，上午九点划给宏达贸易。</p>'+
    '<p>失踪六年的录像带，今早从南线寄存处送了回来。封条还在。陈素芬想看看，丈夫走上水塔的时候，身后还有谁。</p>'+
    '<p>已找到 '+collect().filter(Boolean).length+' / 7 份结案卷。缺卷也能开案。终章开始后，此次采用的笔录固定不变。</p><nav>'+
    btn('begin','进入第八集 · 现场调查',true)+btn('open','快速复核')+'<a class="link" href="sign.html">返回第七集</a></nav></section>');
}
function files(){
  const [a,b,c,d,e,f,g={}]=run.files.map(x=>x||{});
  const witness=['both','protect'].includes(b.plan),machine=['both','seal'].includes(b.plan);
  const named=['authors','full'].includes(d.result);
  const canAsk=!!(f.hidden&&(c.private||d.protect));
  const consent=canAsk&&run.approved===true;
  const leads=[
    a.answer==='gentle'?'陈素芬找到了当夜跑去水塔的保安。门岗原簿可借调。':a.answer==='direct'?'陈素芬留下初检复核号，能直接核对伤情和时间。':'没有家属的回访记录。',
    b.plan==='both'?'余师傅和二号机都有独立回执。':witness?'余师傅签了字。车间只剩地脚孔。':'二号机封条还在，余师傅没有签字。',
    ({move:'老李认出搬运车，车队能按车牌找人。',admit:'赵大勇承认放音，已留独立口供。',scrap:'纸条指向主机里的备份盘，外勤留了盘号。'})[c.detail]||'外勤只留下了地点。',
    d.result==='full'?'回帖人笔录和六笔银行回单都在。':named?'两处发帖位置已经分开，银行回单尚未移交。':'只收到救援记录，发帖人未写入报告。',
    (e.press?'清运工认得许明，愿意带路。':'清运单留在内部。')+(e.trail?'已追到南线。':'未查到箱子去向。')+(e.swap?'有签名页叠印件。':''),
    (f.early?'纸袋在搜救前就已独立转存。':f.warn?'吴桂兰如约带来牛皮纸袋。':'吴桂兰没有赴约。')+(f.hidden?'小满的原帖已撤。':'林家拔了电话线。')+(f.writer?'周磊签了补录。':'代笔人待查。'),
    (g.copies?'车内副本与异地原件已分开核验。':g.page?'试餐原件已核对。':'')+(g.order?'46 号签批已附。':'批示待核。')+(g.car===2?'高振海驾驶肇事车，故意与否仍待核实。':g.car===1?'肇事车辆已识别。':'车祸另查。')
  ];
  // Availability is separate from the player's inference about each exhibit.
  const item=(id,ready,source,trip,body)=>({id,ready:!!ready,source,trip,body});
  const cases=[
    {
      title:'水塔上的人',img:'tower',who:'高振海',quote:'“那年我连检修梯都没上去过。你们有带子吗？”',
      items:[
        item('tape',g.index||e.trail&&(e.press||b.receipt||d.trail||a.lead17),'南线寄存处 · C-17','沿清运目录找回 C-17 原带',
          '保卫科存根、事故卷借条、寄存封签编号相同。连续录像中，宋明远先上梯，高振海随后。22:28 高举起扳手击中宋的后脑。两人移出画面，栏杆外是盲区。'),
        item('injury',a.answer==='direct'||(a.answer==='gentle'&&witness),'门岗与初检复核','请法医与门岗复核同一时段',
          (a.answer==='gentle'?'保安翻开了原簿。':'法医把初检单的复写联放在灯下。')+'门岗登记高振海 22:16 进厂。初检推定死亡在 22:15 至 22:35，枕部有钝挫伤。23:02 才播出预录电话。')
      ],
      question:'调查员把画面停在栏杆前。最后一句怎么记？',
      choices:['高振海在场并挥击，坠落过程另查','录像拍到高振海推人越过栏杆','陆建军换播，足以证明二人预谋杀人'],
      correct:0,hint:'倒回 22:28。哪里超出了镜头？换播能证明谁事先知道会死人吗？',
      reply:'高振海把笔帽拧裂了。“我说过我没推他。你倒是把后面那一段放出来。”你在盲区旁画了一个圈。',
      result:'高振海挥击宋明远的影像移交复查。坠落经过与死亡因果仍待核实。'
    },{
      title:'第二页',img:'soup',who:'吴桂兰',quote:g.page?'档案员递上异地留底。左侧那排旧孔，正好穿过两张纸。':f.early?'“东西我早就交出去了。袋口缝了两针，线是蓝的。”':f.warn?'“我带了两张纸。你先摸摸第一张，右下角还是硬的。”':'档案室的电话响了十声。代班员说，试餐卷还有一份异地留底。',
      items:[
        item('page',g.page||f.warn||e.swap&&(f.pageFiled??f.photo),'夜班食堂 · 留底联','向食堂和档案馆调取两份纸本',
          '试餐意见登记，1999 年 8 月 12 日。宋明远名字旁写着“淡一点”。处置决议附件的折痕、划掉的名字和墨点逐一重合。'),
        item('order',g.order,'吴桂兰 · 收发簿原件','按拆迁卷号追查换页批示',
          '收发簿第 46 号附高振海签批原件，日期 2005 年 3 月 9 日。“撤试餐标题，将第二页作西仓处置同意名单。”复核签字与厂办用印登记一致。')
      ],
      question:'拨款申请写着“职工一致同意”。你准备提出哪一条异议？',
      choices:['吴桂兰伪造了全厂签名','工人签过名，处置决议有效','签名被改作其他用途，应暂停拨款'],
      correct:2,hint:'比一比两张纸的标题。笔迹是真的，签名时同意的是什么？',
      reply:g.told?'“我换的封面。”吴桂兰把手摊开。“那个月没发工资。他说就差一页手续了。”':g.clerk?'装订室的领用回单上是吴桂兰的工号。关于她当时为什么照办，卷内没有本人陈述。':'签批人已经查实。谁亲手按下装订机，这份签批上没有写。',
      result:'西仓签名页挪用与高振海的批示一并移交。1280 万元在出账前暂停拨付。'
    },{
      title:'二号机的第二个生日',img:'lathe',who:'陈志强',quote:'“我只管付钱。库房说是新机器，难道还要我去车床底下看？”',
      items:[
        item('lathe',machine||c.detail==='scrap','出厂号 8614 · 旧验收联','去制造厂核对历年出厂号',
          (machine?'拆封后，铭牌背面还压着旧漆。':c.detail==='scrap'?'按纸条追到的备份盘里存着交货联。':'制造厂翻出十七年前的卡片。')+'8614 于 1986 年出厂，1999 年在西仓交货，厂方从未重发该号。'),
        item('bank',d.result==='full'||e.money,'安置专户 · 银行回单','向银行补调六笔资金流水',
          '陈志强经办。2003 年六笔共 180 万元已从安置专户转入宏达，摘要“全新车床 8614”。另案拆迁款 1280 万元尚未支付。')
      ],
      question:'财务科让你在两张金额不同的单子上分别批注。',
      choices:['两笔合计 1460 万元已被取走','对已付的 180 万元启动追查','先止付 180 万元，待机器到厂'],
      correct:1,hint:'看看回单和申请单，哪一张已经盖了银行的转讫章？',
      reply:'陈志强伸手去拿发票。你把旧交货联翻过来。收货栏里也是他的签名。',
      result:'同号新机采购转入专案，已付的 180 万元启动追缴。工人领到的是受理回执。'
    },{
      title:'平安帖之后',img:'cafe',who:'周磊',quote:f.writer?'“那三百块钱你们知道了。谁给的？我只见过一个跑腿的。”':'网吧值夜人指着空座位。“他写的是云南，我记得那晚他一直在这儿。”',
      items:[
        item('post',named&&(c.detail==='admit'||c.detail==='move'||e.basis==='pager'||canAsk),'林家 · 两处终端的记录','找值夜人重核发帖人与隔间记录',
          '2003 年 32 楼由陈志强在外室冒发，34 楼是小满自己在隔间求救。赵大勇另按陈的指令锁门。'+(consent?'小满同意用匿名摘要。':'证人材料仅供内部核对。')),
        item('writer',f.writer,'网吧 · 17 号机补录','核验网吧录像，补询代笔人',
          '2004 年，周磊收款替许明发旅行日志，意在拖延寻人。监控确认了操作者，付款人只留了一个临时号码。')
      ],
      question:'两次有人替失踪者报平安。并卷时，如何写委托人？',
      choices:['同样的做法，委托人都是陈志强','分别记明冒发者，代笔委托人待查','两次都是本人自愿离开'],
      correct:1,hint:'网吧录像能看到键盘前的人。递钱的人也在画面里吗？',
      reply:consent?'小满在摘要上改了一句话。“别写我被发现。我是自己喊到人的。”':'你把两份笔录分别装袋。小满家的门牌没有进入公开稿。',
      result:'两次冒发分别查实。陈志强的锁门指令附卷，'+(run.eight?.phone==='zhou'?'孙德明签付代笔费的凭证随许明案移交。':'许明案继续追查付钱的人。')
    }
  ];
  return {leads,cases,consent,canAsk};
}
const ready=item=>item.ready||run.calls.includes(item.id)||run.eight?.evidence.includes(item.id);
function revisions(){
  const latest=collect();
  const changed=latest.flatMap((v,i)=>JSON.stringify(v)===JSON.stringify(run.files[i]??null)?[]:['一二三四五六七'[i]]);
  return changed.length?'<div class="paper">第'+changed.join('、')+'集的结案卷有变动。本次仍按原笔录复核。要采用新材料，请重新调卷。<nav>'+btn('update','采用最新结案卷')+'</nav></div>':'';
}
function desk(){
  const {cases,leads}=files();
  show('office','<small>清江刑侦科　 /　 交接簿　　可派外勤 '+remaining()+' 组</small><h1>九点以前</h1>'+revisions()+
    '<nav>'+(run.eight?eighth.keyBtn('hub','去现场调查','primary'):btn('expand','进入第八集 · 现场调查'))+'</nav><section><details '+(!run.eight&&!run.calls.length&&!run.findings.length?'open':'')+'><summary>六年里的决定　 /　 查看各集移交记录</summary>'+
    leads.map((t,i)=>'<div class="row"><a href="'+urls[i]+'.html">第'+'一二三四五六七'[i]+'集 ↗</a>'+(run.files[i]?t:'没有结案卷，可在本次复核中补查。')+'</div>').join('')+'</details></section>'+
    '<div class="grid">'+cases.map((c,i)=>{
      const need=c.items.filter(x=>!ready(x)).length;
      return '<button data-op="case-'+i+'" style="--photo:url('+c.img+'.jpg)"><small>0'+(i+1)+'　'+(run.findings.includes(i)?'拟移交':i===0&&run.eight&&!eighth.valid()?'待现场复核':need?'缺 '+need+' 份材料':'可以质证')+'</small><h2>'+c.title+'</h2><span>'+c.items.map(x=>(ready(x)?'✓ ':'○ ')+x.source).join('　')+'</span></button>';
    }).join('')+'</div><nav>'+btn('draft','审阅移交稿　'+run.findings.length+' / 4',true)+btn('restart','重新调卷')+'</nav>');
}
function interview(i){
  const c=files().cases[i],done=run.findings.includes(i);
  show(c.img,'<section><small>复核 0'+(i+1)+'　 /　 '+c.who+'　　可派外勤 '+remaining()+' 组</small><h1>'+c.title+'</h1><blockquote>'+c.quote+'</blockquote>'+
    c.items.map((x,j)=>run.eight&&i===0&&!ready(x)?'<div class="row">'+x.source+'　/　可在现场核查</div>':ready(x)?'<div class="paper"><b>'+x.source+'　 /　'+(x.ready?'循旧卷核回':'本次补调')+'</b><p>'+(x.id==='tape'&&run.eight&&!run.eight.scope?'原带封签 68。请先完成圈证与现场复测。':x.body)+'</p></div>':
    '<div class="row">'+(remaining()?btn('fetch-'+i+'-'+j,x.trip+'　 /　派一组'):'外勤已全部出发，暂缺'+x.source)+' </div>').join('')+
    (done?'<blockquote>'+c.reply+'</blockquote><p>'+c.result+'</p>':run.eight&&i===0&&!eighth.valid()?eighth.requirements():c.items.every(ready)?'<p>'+c.question+'</p><nav>'+c.choices.map((x,j)=>btn('answer-'+i+'-'+j,x)).join('')+'</nav>':'<p>材料未齐，可以将这一项留待复核。</p>')+
    '<nav>'+back()+(done?btn('defer-'+i,'暂缓这项结论')+btn('draft','审阅移交稿'):'')+'</nav></section>');
}
const pending=[
  '本次移交未纳入水塔卷。死因复核中。','未能及时提交换页证据。1280 万元按原申请拨出，后续需追查流向。',
  '180 万元采购事项留待补查，本次未启动追缴。','两起发帖事件沿用各自原卷，未完成跨案复核。'
];
function canQuestion(){
  const g=run.files[6];
  return g?.car===2&&g.order&&g.copies&&run.findings.includes(1);
}
function questionChen(){
  if(!canQuestion())return draft();
  show('sedan','<section><small>补充询问　 /　 3 月 17 日的副驾驶</small><h1>“他只是顺路捎我。”</h1>'+
    '<blockquote>陈志强　“那天上车前，我连换页这件事都没听过。你们要找的是开车的人。”</blockquote>'+
    '<div class="paper"><b>3 月 9 日　 /　 46 号批示送达联</b><p>西仓处置附件置换。送达人吴桂兰，签收人陈志强。原件上留有他的签名。</p>'+
    '<b>3 月 17 日　 /　 饭店入口录像</b><p>23:08 陈志强从右前门下车。一分钟后，高振海提着袋子从驾驶位出来。车里找到的只是副本。</p></div>'+
    '<p>你把哪句话写进补充笔录？</p><nav>'+btn('questionCar','同车足以证明两人事先商量过撞车')+
    btn('questionReceipt','他在碰撞前八天就已签收换页批示')+btn('questionPaper','他坐在副驾，证明是他拿走了原件')+btn('draft','先不追加意见')+'</nav></section>');
}
function confront(){
  show('accounts','<section><small>08:51　 /　 第二次询问</small><h1>宏达是谁的？</h1>'+
    '<blockquote>高振海　“你们看过工商登记吗？上面有我的名字吗？”</blockquote>'+
    '<p>小周跑上楼，把两份刚核回的材料递给你。一份夹在西仓处置审批卷，一份来自六笔采购款的收款账户。</p>'+
    '<div class="paper"><b>宏达贸易　 /　 代持协议原件</b><p>登记人孙德明代高振海持有全部出资。收益归高振海，处置须经其书面同意。两人签字经核对。</p>'+
    '<b>银行留存　 /　 划款指令</b><p>宏达收款后，按高振海签署的指令转入其本人账户。付款人一栏仍是宏达。安置专户经办人为陈志强。</p></div>'+
    '<p>把两份材料交给哪一组？</p><nav>'+btn('wrong','水塔组 · 据此认定高振海蓄意杀人')+
    btn('join','经侦组 · 并查换页指令与实际受益人',true)+btn('draft','暂缓并案')+'</nav></section>');
}
function draft(){
  const {cases,consent,canAsk}=files();
  show('press','<section><small>08:48　 /　 传真室</small><h1>最后一遍校样</h1><p>许明把笔递给你。“标题还空着。要不要让他们自己说？”</p>'+
    cases.map((c,i)=>'<div class="row"><small>'+c.title+'</small><br>'+(run.findings.includes(i)?c.result:'待查　·　'+(i===1?'若现在签字，拆迁款将照常拨出。':'本次不追加结论。'))+'</div>').join('')+
    (run.eight?eighth.summary():'')+
    (canQuestion()?(run.questioned?'<blockquote>陈志强盯着签收日期。“那天厂里让我给工人算补偿。我拿到的名单，第一页已经换过了。”</blockquote><p>补录签收时间。是否参与策划碰撞，另查。</p>':btn('question','调出 46 号送达联，回访副驾陈志强')):'')+
    (run.joined?'<blockquote>高振海第一次没有接话。他把两张纸叠齐，把自己的签名压在了最下面。</blockquote><p>宏达代持协议与转款指令随经济案移交。</p>':
    run.findings.includes(1)&&run.findings.includes(2)?btn('confront','出示两卷里的宏达凭证，追问高振海',true):'')+
    (canAsk&&run.findings.includes(3)&&!consent?btn('ask','致电小满，请她过目匿名稿'):'')+
    '<p>签字前可回交接桌暂缓单项结论，已调取的材料保留。签字后按以上范围移交。公开更正只读核实的事实，隐去当事人的住址和原帖。'+(consent&&run.findings.includes(3)?'小满授权使用她改过的摘要。':'林家不参与播出。')+'</p><nav>'+
    btn('radio','移交并去电台录更正',true)+btn('seal','仅作内部移交')+back()+'</nav></section>');
}
function approval(){
  show('bed','<section><small>回拨　 /　 林家</small><h1>“那句话我想自己说。”</h1>'+
    '<div class="paper">初稿　“女孩在地下室被发现。”</div><p>电话那边传来键盘声。她把改过的一行字念给你听。</p>'+
    '<blockquote>“我是自己喊到人的。”</blockquote><p>“这句可以播。别念我的名字，也别把我当年的帖子翻出来。”</p>'+
    '<nav>'+btn('approve','只采用她确认的这一句',true)+btn('draft','不引用，保留在卷内')+'</nav></section>');
}
function studio(){
  const first=run.files[0]||{};
  show(run.eight?'mic':'faces','<section class="scene8"><small>清江电台　 /　 录音室 B</small><h1>这次谁来念？</h1><blockquote>沈默　“以前我总说，下面这封信，我替大家念。”</blockquote>'+
    '<p>他把麦克风推到陈素芬面前。'+(first.answer==='direct'?'她从钱包里掏出那张写着 22:35 的纸。“这回也把没查清楚的地方念出来。”':first.answer==='gentle'?'她把值班簿的复印件压在话筒底下。“先让我谢谢那个跑过去的人。”':'她试了两次，才把椅子挪到合适的高度。')+'</p>'+
    '<p>“我普通话不好。”　“没事。”</p>'+(run.eight?eighth.broadcast():'')+'<nav>'+btn('record','●　按下录音键',true)+btn('draft','回看清样')+'</nav></section>');
}
function ending(){
  const {cases,consent}=files();
  const [tower,page,money,posts]=cases.map((_,i)=>run.findings.includes(i));
  const [a,b,c,d,e,f,g={}]=run.files.map(x=>x||{});
  const complete=run.joined&&tower&&posts;
  const s=run.eight;
  const title=s&&run.public&&s.air==='radio'&&tower?'作废带上的签名':
    s&&run.public&&s.air==='page'&&page?'淡一点':
    s&&run.public&&s.air==='girl'&&posts&&consent?'二十七秒的留白':
    s?.echo&&tower&&s.motive&&complete&&run.public?'没有剪掉的五秒':s?.echo&&tower&&!page?'最后那张交验联':s?.phone==='qin'&&s.line&&!tower?'有人替他开了灯':s?.phone==='zhou'&&posts&&!tower?'第三个信封':complete?(run.public?'请把这一页翻过来':'只录给你听'): run.joined?'藏在登记人背后的人':tower&&page&&money&&posts?(run.public?'他们自己的声音':'封存的四份原件'):
    tower&&page?'水塔下的第二页':page&&money?'两张不同的回单':page?'九点差一分':tower?'栏杆之外':money?'旧机器的新发票':posts?'请别替我报平安':'明天再来';
  show(run.public?(s?'mic':'tower'):'office','<section class="scene8"><small>清江档案　 /　 全剧终　　'+(run.public?'电台更正':'内部移交')+'</small><h1>'+title+'</h1>'+revisions()+
    (run.public?'<blockquote>“那，开着了？我叫陈素芬。宋明远是我爱人。那天他去厂里，是去上夜班的。”</blockquote><p>窗外一列车开过去。她停了一下。沈默的手伸向推子，又收了回来。</p>':
      complete?'<blockquote>“不播也好。这盘带子，让我带回家吧。”</blockquote><p>沈默拔掉通往总控室的线，给陈素芬留了一盘空白带。她想了半天，开口只说了一句：“老宋，那笔钱赶在九点前拦下了。”</p><p>她用铅笔把磁带倒回开头。六年前，她在刑侦科的走廊等别人告诉她丈夫最后去了哪儿。这一次，她带走了自己的声音。</p>':
      '<blockquote>“我能自己留一份吗？”</blockquote><p>陈素芬把家属回执对折两次，放进装着旧饭票的钱包。电台那晚照常放了音乐。</p>')+
    (s?eighth.after():'')+
    '<div class="paper"><b>次日　 /　 交接回执</b>'+cases.map((x,i)=>'<p>'+ (run.findings.includes(i)?x.result:pending[i])+'</p>').join('')+'</div>'+
    (run.joined?'<p>高振海以实际受益人身份被并案调查。孙德明代持、陈志强经办，分别列卷。经济案的材料没有被写成水塔案的定论。</p>':page&&money?'<p>两笔款项都指向宏达。实际受益人还没有写进这次报告。</p>':'')+
    (run.files[0]?'<p>'+(a.backup?'当年转存的监听带还在。陆建军的换播操作有了独立旁证。':'陆建军当年的换播仍以试音带与输出纸带为据。')+'他是否预知水塔上的袭击，仍待调查。</p>':'')+
    (b.plan?'<p>'+(b.plan==='both'?'余师傅带着孙女去看自己封存的车床。“这台我开了十三年。”':b.plan==='protect'?'余师傅的签名仍留在副卷。他寄来一张新地址，信封上没写单位。':'设备科寄回封条照片。写给余师傅的信退了回来。')+'</p>':'')+
    (c.detail?'<p>'+({scrap:'小满把当年那张纸条要了一份复印件，夹进父亲的电脑说明书。',admit:'赵大勇在放音笔录末尾补了一句。“门里那孩子听出来了。”',move:'老李还记得那天的菜价。外勤走后，他把门口的椅子搬回楼道。'})[c.detail]+'</p>':'')+
    (d.result?'<p>'+(d.result==='full'?'六张银行回单保留了第一次移交时的骑缝章。':d.result==='authors'?'当年分开的两份发帖笔录各自归档。':'救援报告的第一行仍是“林家三人平安”。')+'</p>':'')+
    (run.files[4]?'<p>'+(e.press?'许明把清运工带来的旧照片寄回去。信封上没印报社的名字。':'当年的清运材料留在内部，报纸上没有刊出寄存地址。')+'</p>':'')+
    (run.files[5]?'<p>'+(run.public&&posts&&consent&&(!s||s.air==='girl')?'收音机里传出小满亲自改过的最后一句。“我是自己喊到人的。”':f.hidden?'小满的旧帖没有再次见报。':'那张附件仍挂在旧主页上。林家没有接这次回访电话。')+'</p>':'')+
    (run.questioned&&canQuestion()?'<p>陈志强在 3 月 9 日的签收记录推翻了他在车上才第一次听说换页的说法。办案人把这张送达联夹在了车祸卷和处置卷之间。</p>':'')+
    (run.files[6]?'<p>'+(g.told&&g.wrote?'吴桂兰自己写的第一页留在了卷首。':g.told?'吴桂兰的口述记录单独封存。':'当年签过字的工人拿到了试餐联的复印件。')+(g.copies?'两份保管记录一起归档。吴桂兰把那张写着“原件安全”的回电条，夹在了四十三个名字后面。':g.bag?'从车里追回的那一袋副本，也一并交到了物证室。':'')+(g.car===2?'路口车祸另立案卷，驾驶人已经查实，碰撞意图仍待调查。':g.car===1?'交警还在核对驾驶位。':'路口案仍在调查。')+'</p>':'')+
    '<nav>'+(!s?btn('expand','进入第八集 · 现场调查',true):'')+btn('desk','重审本次卷宗')+btn('restart','重新调卷')+'<a class="link" href="index.html">回到第一集</a></nav></section>');
  if(s)eighth.finish();
}
story.onclick=event=>{
  const ext=event.target.closest('[data-e]');if(ext)return eighth.act(ext.dataset.e);
  const el=event.target.closest('[data-op]');if(!el)return;
  const [op,x,y]=el.dataset.op.split('-'),i=Number(x),j=Number(y);
  switch(op){
    case 'update':case 'restart':
      if(!confirm('按最新七集结案卷重新开始终章？只替换终章记录。'))return;
      return openCase();
    case 'begin':return openCase(true);
    case 'expand':
      if(run.findings.includes(0)&&!confirm('进入现场调查后，水塔卷需要重新质证。已调材料和其他三卷的意见会保留。继续吗？'))return;
      run.eight=eighth.create();run.done=false;
      run.findings=run.findings.filter(i=>i!==0);
      return eighth.intro();
    case 'open':return openCase(false);
    case 'desk':run.done=false;save();return desk();
    case 'case':return interview(i);
    case 'defer':
      run.findings=run.findings.filter(v=>v!==i);
      if(i===1||i===2)run.joined=false;
      if(i===1)run.questioned=false;
      if(i===3)run.approved=false;
      if(run.eight)run.eight.air='family';
      save();return desk();
    case 'fetch':{
      const item=files().cases[i].items[j];
      if(!ready(item)&&remaining()>0){run.calls.push(item.id);save()}
      return interview(i);
    }
    case 'answer':{
      const c=files().cases[i];
      if(!c.items.every(ready)||(i===0&&run.eight&&!eighth.valid()))return;
      if(j!==c.correct)return tell(c.hint);
      if(!run.findings.includes(i))run.findings.push(i);
      save();return interview(i);
    }
    case 'question':return questionChen();
    case 'questionCar':return tell('副驾位置可以确定，同车前说过什么还没有证据。');
    case 'questionPaper':return tell('两只纸袋已经核过。车内没有试餐原件。');
    case 'questionReceipt':if(canQuestion()){run.questioned=true;save()}draft();if(run.eight)eighth.speak(201);return;
    case 'confront':return confront();
    case 'wrong':return tell('资金去向能证明受益关系。水塔上发生的事需要独立证据。');
    case 'join':run.joined=true;save();return draft();
    case 'draft':return draft();
    case 'ask':approval();if(run.eight)eighth.speak(195);return;
    case 'approve':run.approved=true;save();return draft();
    case 'radio':studio();if(run.eight)eighth.speak(197);return;
    case 'record':case 'seal':
      run.public=op==='record';run.done=true;save();return ending();
  }
};
if(!run.files)brief();
else if(run.done)ending();
else if(run.eight)eighth.hub();
else desk();

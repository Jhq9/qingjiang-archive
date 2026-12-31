'use strict';
// Episode II uses a separate save. The only cross-episode dependency is the family interview.
const $ = id => document.getElementById(id);
const stage = $('stage'), layer = $('layer');
const key = 'qj.episode2.v1';
function load(k) {
  try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; }
}
let run = load(key);
const previous = load('qj.episode1.v1');
const before = previous.done?{...previous,...previous.handover}:{};
let muted = false;
try { muted = localStorage.getItem('qj.mute') === 'yes'; } catch {}
let voice, ac, toastId, place, onReturn, routeMinute = 0, viaBank = false;
const rain = new Audio('rain.mp3'), music = new Audio('score.mp3');
rain.loop = true;
rain.volume = .85;
music.volume = .43;
const lines = {
  31:'我是沈默。那天晚上，我在公交车上，听见了自己的声音。',
  32:'我记不清是哪一站了。车刚停，就有人从车窗底下递上来一样东西。是个铁皮饭盒。',
  33:'那天的车票？你看右上角。领票得签字，哪一捆跟的是哪趟车，站里都记着呢。',
  34:'你说那趟啊。桥洞里全是水，我们绕着江堤走的。晚归晚，靠站的时候，车上那台收音机可一直没关。',
  35:'小伙子听见那句，就站起来了，脸白得吓人。窗外递饭盒的是我爸。末班车的时候，他总来给我送宵夜。',
  36:'他干了一辈子车工。上个月，厂里说他那台车床早就报废了。你说怪不怪？那我爸这两个月，上的是什么班？',
  37:'是我。你们找到送饭的师傅了？先别去厂里问。上回，我就是这么害了老宋的。',
  38:'他给我寄了封举报信。我怕播错，拿给陆工，让他找厂里核实。第二天，老宋就死了。',
  39:'那封信我留着底稿。第一页第一行，写的是那台机子的出厂号。你念给我听听。',
  40:'对。信里说，厂里要把还在干活的西仓，当成空地卖掉。我把底稿寄给你，只寄给你。',
  41:'我不敢再赌一次。你先把这事查清楚。',
  42:'我爸说，那晚上有人把梯子底下的录像带拿走了。您查查收条，签字那联留在厂里。',
  43:'喂，警察同志？我是陈素芬。老宋那个搪瓷杯，他们又给送回来了。说西仓根本没这个人。',
  44:'他们说这块地上什么都没有。我想请你们过来，听一听。',
  45:'我爸让我捎句话，信，他愿意签名。请你们别让厂里替他签。'
};
function save(change = {}) {
  Object.assign(run, change);
  try { localStorage.setItem(key, JSON.stringify(run)); }
  catch { toast('未能写入本地存档，请勿关闭页面'); }
}
function stop() {
  if (voice) { voice.onended = null; voice.pause(); voice = null; }
}
function speak(id, next) {
  stop();
  const a = voice = new Audio(id + '.mp3');
  a.muted = muted;
  a.onended = next || null;
  a.play().catch(() => { if (voice === a) toast('声音未能播放，可继续阅读字幕'); });
}
function fx(hz = 320, duration = .08, amp = .04, after = 0) {
  if (!ac || muted) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + after;
  o.frequency.value = hz;
  o.frequency.exponentialRampToValueAtTime(hz * .6, t + duration);
  g.gain.setValueAtTime(amp,t);
  g.gain.exponentialRampToValueAtTime(.0001,t + duration);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + duration);
}
function btn(label, id, cls = 'tile') {
  return '<button data-id="' + id + '" class="' + cls + '">' + label + '</button>';
}
function tools() {
  for (const a of [rain,music,voice]) if (a) a.muted = muted;
  $('tools').innerHTML = btn(muted ? '开启声音' : '声音 · 开','mute','') + btn('全屏','full','') +
    (place !== 'cover' ? btn('菜单','menu','') : '');
}
function toast(message) {
  clearTimeout(toastId);
  $('tip').textContent = message;
  $('tip').className = 'show';
  toastId = setTimeout(() => $('tip').className = '', 2600);
}
function tell(message) {
  $('clue').textContent = message;
  $('clue').scrollIntoView({block:'nearest'});
}
function clearPanel() {
  stop();
  layer.replaceChildren();
  stage.inert = false;
  onReturn = null;
}
function panel(title,content,tag='清江刑侦科　 /　 8 · 12 专案',back) {
  clearPanel();
  onReturn = back;
  stage.inert = true;
  layer.innerHTML = '<section class="panel"><div class="top row spread"><div><div class="tag">'+tag+'</div><h2>'+title+'</h2></div>'+
    btn('收起 ×','close','mini')+'</div>'+content+'<div id="clue" role="status"></div></section>';
}
function close() {
  const back = onReturn;
  clearPanel();
  if (back) back();
}
function scene(name,image,html) {
  clearPanel();
  place = name;
  tools();
  $('set').dataset.image=image;
  stage.classList.toggle('location',Object.hasOwn(rooms,name));
  $('set').style.backgroundImage = 'url("' + image + '.jpg")';
  stage.innerHTML = html;
  if (name !== 'end') music.pause();
  if (name === 'cover') rain.pause();
  else rain.play().catch(()=>{});
}
function cover() {
  scene('cover','bus','<div class="cover"><div><div class="tag">卷宗 01　 /　 第二集</div><h1>消失的四十分钟</h1>'+
    '<p>1999 年 8 月 16 日。电台收到一封湿透的信。<br>信纸里，夹着一张五角钱的车票。</p><nav>'+
    btn(run.done?'重看片尾':run.started?'继续调查':'拆开来信',run.done?'end':run.started?'resume':'start','primary')+
    (run.started?btn('重新调查','reset'):'')+'</nav><a class="mini" href="./index.html">← 第一集　十分钟后</a>　<a class="mini" href="door.html">第三集 →</a>　<a class="mini" href="reply.html">第四集</a>　<a class="mini" href="pump.html">第五集</a>　<a class="mini" href="missing.html">第六集</a>　<a class="mini" href="sign.html">第七集 →</a>'+
    '<small>独立存档　 ·　 '+(before.done?'已接续上集笔录':'可单独游玩，含第一集剧情')+'</small></div></div>');
}
function drama(image,tag,line,actions,extra='') {
  scene('dialogue',image,'<section class="desk"><div class="tag">'+tag+'</div><div class="lead">'+lines[line]+
    '</div>'+extra+'<nav>'+actions+btn('重听','listen-'+line,'mini')+'</nav></section>');
  speak(line);
}
function openLetter() {
  drama('office','8 月 16 日　 /　 来信摘录 · 沈默',31,btn('翻开第二页','page','primary'),
    '<small>四天前，陆建军播出了预录的热线。23:02，听众听见死亡预告。十分钟后，保安从泵房打来报警电话。</small>');
}
function page() {
  drama('bus','沈默　 /　 随信附车票一张',32,btn('去末班车上问问','ride','primary'),
    '<p>“这几天我一直没想通。有人为什么要把我的声音往后挪四十分钟？我会再打来。”</p>');
}
const evidence = {
  number:['票根 06417','8 月 12 日，夜班。票号比票价有用。'],
  trip:['末班车领票单','17 路乙班。22:40 从电台发车，票号 06401—06450。'],
  wet:['调度员批注','17 路乙班百货大楼后走江堤，用时增加六分钟。'],
  air:['车载收音机','固定在 FM 98.5。听众收录带中，预言电话在 23:02 播出。'],
  route:['重建的停靠站','23:02，17 路靠西仓。售票员目睹一名男子在听见预言后突然起身。目击与沈默自述吻合，还不足以单独证明身份。'],
  shift:['一只饭盒','送饭的工人那晚仍在上班。厂里说他的车床已报废。'],
  plate:['西仓铭牌','二号车床，C620 型，出厂号 8614，资产编号 204。'],
  live:['计件联与注销单','8614 号车床六月注销，八月十二日仍有夜班交验记录，质检员宋明远签字。'],
  receipt:['压痕副本','水塔梯口录像带，移交编号 C-17，转设备事故卷。'],
  loss:['调卷回执','C-17 只剩空盒，去向不明。保留收条和借阅痕迹。'],
  signed:['沈默的底稿','厂里拟按空地出让西仓。宋明远曾向电台举报，沈默把信交给陆建军核实。']
};
function found(id) {
  if (!run[id]) {
    save({[id]:true}); station.pulse();save(); fx(765,.3,.016,.1);
    toast('记入手册　·　'+evidence[id][0]);
  }
}
function journal() {
  const old = before.answer==='direct'?'陈素芬看过初检记录。':before.answer==='gentle'?'陈素芬看过保安离岗时间。':'第一集案情摘要。';
  panel('调查手册','<div class="paper">'+old+'<br>22:22 左右，沈默录下试音。22:35 签退。宋明远约 22:15—22:35 死亡。遗物饭票背面写着“西仓二号机”。</div>'+
    '<textarea id="memo" aria-label="调查笔记" placeholder="记录自己的猜想…"></textarea>'+
    Object.entries(evidence).filter(([id])=>run[id]).map(([,v])=>'<p><b>'+v[0]+'</b><br>'+v[1]+'</p>').join(''));
  $('memo').value=run.memo||'';
  $('memo').oninput=()=>save({memo:$('memo').value});
}
function lead() {
  if(!run.trip)return ['沈默上的是哪趟车？','核对票根右上角的编号与车内领票区间。','06417 属于乙班的票段。'];
  if(!run.route)return ['听见自己声音时，车在哪里？','找售票员和收音机核实。把调度临时改线也算进去。','选江堤，推到广播播出的 23:02，问问谁在站台送饭。'];
  if(!run.shift)return ['谁在车窗下递饭盒？','继续问售票员。','在车上询问送饭人的工作。'];
  if(!run.live)return ['谁给一台报废车床排了夜班？','查机床铭牌，用唯一出厂号把计件联与注销清单对应起来。','找出厂号 8614 的两张凭据，资产编号可能重用。'];
  if(!run.receipt)return ['梯子下的录像去了哪儿？','去水塔，查看签收簿被撕掉的那页。','擦出压痕，找出移交编号。'];
  if(!run.loss)return ['收条上的编号指向哪一卷？','去水塔按移交编号调卷。','在借阅簿里输入 C-17。'];
  return ['沈默正在等你接电话','接起电话，用出厂号核对来信。','他问的是铭牌出厂号 8614。'];
}
function hints(detail=false) {
  const [q,v,a]=lead();
  panel(q,'<blockquote>'+(detail?a:v)+'</blockquote>'+(!detail?btn('再给一点提示','more'):'')+btn('继续调查','close'));
}
const spots = {
  ride:[[21,61,'车载电台','radio'],[46,37,'票根与领票单','tickets'],[78,57,'售票员','ask'],[44,75,'重走路线','map']],
  lathe:[[13,43,'计件夹','ledger'],[37,60,'走向水塔','tower'],[71,58,'车床铭牌','plate'],[87,30,'家属留言','wife']],
  tower:[[22,62,'移交簿','trace'],[65,33,'检修梯','ladder'],[78,68,'申请调卷','request']]
};
const rooms={ride:'17 路 · 车队停车场',lathe:'红梅厂 · 西仓',tower:'红梅厂 · 水塔下'};
function explore(n) {
  save({room:n});station.pulse();save();
  const links=spots[n].map(([x,y,label,id])=>{
    return '<button class="pin" style="left:'+x+'%;top:'+y+'%" data-id="'+id+'"><span>'+label+'</span></button>';
  }).join('');
  scene(n,n,'<header><strong class="serif">'+rooms[n]+'</strong><small>1999　/　08　/　16</small></header><div class="interact">'+links+'</div>'+
    '<footer><span>'+lead()[0]+'</span><nav>'+(n!=='ride'?btn('末班车','ride',''):'')+
    (n!=='lathe'&&run.shift?btn('西仓','lathe',''):'')+
    (run.shift?btn('接听来电','phone',run.live&&run.loss?'primary':''):'')+
    station.launch()+btn('手册','journal','')+btn('提示','hint','')+'</nav></footer>');
  if(run.live&&run.loss&&!run.done)for(const delay of [0,.15,.3,.75,.9,1.05])fx(1260,.17,.045,delay);
}
function resume(){if(!run.room)return openLetter();explore(rooms[run.room]?run.room:'ride')}
function tickets() {
  found('number');
  const rows=['甲　22:20　电台　06351 — 06400','乙　22:40　电台　06401 — 06450','丙　22:40　北站　06451 — 06500'];
  panel('票从哪一捆撕下？','<div class="slip"><div class="row spread"><strong>清江公交</strong><span class="serial">№ 06417</span></div><hr><div class="row spread">夜班　伍角　　单程<span class="mark">八月十二</span></div></div>'+
    '<small>17 路当晚领票单　/　班次 · 发车 · 始发站 · 票号段</small><div class="options">'+
    rows.map((text,i)=>btn(text,'trip-'+i,run.trip&&i===1?'chosen':'tile')).join('')+'</div>','随信附件　/　调度室存根',resume);
}
function trip(i) {
  if(i!==1)return tell(i===0?'甲班最后一张是 06400。这张票从后面一捆撕下。':'这辆车从北站反向开，票号也不在这一捆里。');
  found('trip');
  panel('17 路 · 乙班','<div class="paper">22:40 从电台发车。<br>电台门卫记录显示，沈默提前五分钟签退。<br>车票没有姓名，得问问谁见过他。</div>'+
    btn('请售票员回忆那一晚','ask')+btn('查看行车路线','map'),undefined,resume);
}
function conductor() {
  if(!run.trip)return drama('ride','售票员　/　余兰',33,btn('对照票根','tickets','primary')+btn('再看看车厢','ride'));
  if(!run.route){
    found('wet');
    return drama('ride','余兰　/　17 路乙班',34,btn('查看路线','map','primary')+btn('回车厢','ride'),
      '<p>调度批注　“百货大楼后绕江堤，该段比原路多六分钟。始发准点。”</p>');
  }
  drama('ride','余兰　/　窗外的人',35,btn('你父亲在哪儿上班？','shift','primary')+btn('回车厢','ride'));
}
function receiptLead() {
  found('shift');
  drama('ride','余兰　/　西仓夜班',36,btn('他还看见了什么？','witness','primary')+btn('去西仓','lathe')+btn('回车厢','ride'),
    '<p>她从皮包里找出一张盖着夜班章的饭票。和宋明远那张一模一样。</p>');
}
function radio() {
  found('air');
  panel('焊死的调谐钮','<div class="deck"><div class="reels"><time>FM　98.5</time><time>23:02</time></div></div>'+
    '<p>司机说车上只能收到本地台。你重听案发当晚对应的收录带。</p><blockquote>“再过十分钟，你们去红梅厂水塔底下看看。”</blockquote>'+
    btn('重听','radio')+btn('查看路线','map'),undefined,resume);
  speak(2,()=>speak(3));
}

// Route time is measured from the 22:40 departure, not from the recorded programme.
function map() {
  if(!run.trip)return panel('先确定班次','<p>有两辆末班车在相反方向行驶。先核对随信票号。</p>'+btn('检查票根','tickets'),undefined,resume);
  if(run.route){viaBank=true;routeMinute=22}
  panel('饭盒是在哪一站递上车的？',
    '<small>来信记载，车刚靠站，预言就响了。用发车时间和途中的耗时重走一遍。</small>'+
    '<div class="route"><svg viewBox="0 0 540 204" role="img" aria-label="电台到百货八分钟，百货到西仓原路八分钟，绕行江堤十四分钟，西仓到北站六分钟">'+
    '<path class="river" d="M-10 164 Q124 38 248 95 T563 38"/>'+
    '<path class="road" d="M42 80 H496 M174 80 L235 154 H303 L364 80"/>'+
    '<path class="road active" id="path"/>'+
    [[42,'电台'],[174,'百货'],[364,'西仓'],[496,'北站']].map(([x,l])=>'<circle class="stop" cx="'+x+'" cy="80" r="6"/><text x="'+x+'" y="25" text-anchor="middle">'+l+'</text>').join('')+
    '<text x="108" y="109" text-anchor="middle">8 分</text><text x="268" y="56" text-anchor="middle">桥洞 8 分</text>'+
    '<text x="268" y="190" text-anchor="middle">江堤 14 分</text><text x="430" y="109" text-anchor="middle">6 分</text>'+
    '<g id="bus"><rect x="-18" y="-33" width="36" height="23" rx="4" fill="#f3c67a"/><path d="M-14 -26 H15" stroke="#112526" stroke-width="7"/><circle cx="-10" cy="-10" r="4"/><circle cx="10" cy="-10" r="4"/></g></svg>'+
    '<div class="row spread">'+btn('−1 分','minus')+'<time id="stamp"></time>'+btn('＋1 分','plus')+'</div>'+
    '<input id="minute" type="range" aria-label="发车后经过分钟数" min="0" max="28" value="'+routeMinute+'"></div>'+
    '<div class="row" style="margin-top:10px">'+btn('过桥洞','short')+btn('绕江堤','long')+btn('在此查访','visit','primary')+'</div>'+
    '<p><small>'+(run.wet?'调度记录　桥洞进水，乙班绕行。':'调度批注不详。可询问售票员。')+
    (run.air?'　收录带　23:02。':'　可检查车载电台。')+'</small></p>','17 路乙班　/　22:40 发车',resume);
  $('minute').oninput=()=>moveBus(+$('minute').value);
  moveBus(routeMinute);
}
function moveBus(minute) {
  const last=viaBank?28:22;
  routeMinute=Math.max(0,Math.min(minute,last));
  $('minute').max=last;
  $('minute').value=routeMinute;
  const nodes=viaBank?[[0,42,80],[8,174,80],[13,235,154],[17,303,154],[22,364,80],[28,496,80]]:
    [[0,42,80],[8,174,80],[16,364,80],[22,496,80]];
  const i=nodes.findIndex(([t])=>t>=routeMinute);
  const [ta,xa,ya]=nodes[Math.max(i-1,0)], [tb,xb,yb]=nodes[i];
  const f=(routeMinute-ta)/(tb-ta||1);
  $('bus').setAttribute('transform','translate('+(xa+(xb-xa)*f)+' '+(ya+(yb-ya)*f)+')');
  $('path').setAttribute('d','M42 80 H174 '+(viaBank?'L235 154 H303 L364 80 ':'')+'H496');
  $('stamp').textContent= (routeMinute<20?'22:':'23:')+String((40+routeMinute)%60).padStart(2,'0');
  for(const k of ['short','long'])layer.querySelector('[data-id="'+k+'"]').classList.toggle('chosen',viaBank===(k==='long'));
  $('clue').textContent='';
}
function visit() {
  if(routeMinute!==22)return tell('按这只钟去查，车上的节目和来信说的对不上。核对预言响起的播出时间。');
  if(!viaBank)return tell('北站调度员摇头。那晚 23:02 站台空着，乙班到 23:08 才来。中间多出来的六分钟呢？');
  if(!run.wet)return tell('这条路能到西仓，但当晚为什么改道？先向售票员求证。');
  found('route'); fx(620,.42,.035); fx(480,.52,.045,.32);
  conductor();
}
function plate() {
  found('plate');
  panel('油污下的铝牌','<div class="metal">清江机床厂<br>普 通 车 床　C620<hr>出厂号　<code>8614</code><br>一九八六年制</div>'+
    '<p>机身喷着白漆“西仓 02”。后贴的红纸标上写着资产编号 204。地上堆着卷曲的铁屑。</p>'+
    btn('核对档案','ledger')+btn('记下，回现场','close'),undefined,resume);
}
const records=[
  ['六月注销单','资产 204','出厂 8614','已拆解'],
  ['六月注销单','资产 206','出厂 8617','机座断裂'],
  ['六月调拨单','资产 210','出厂 8674','调出西仓'],
  ['8 月 12 日','资产 204','出厂 8802','东厂新机'],
  ['8 月 12 日','二号车床','出厂 8614','交验 36 件'],
  ['8 月 12 日','二号钻床','出厂 8674','交验 20 件']
];
let pair=[];
function ledger() {
  panel('哪台机器还在干活？','<small>把西仓实物的注销记录和当夜交验联各选一张。留意资产号可能重新分配。</small>'+
    '<h3>六月资产变动</h3><div class="sheet">'+records.map(([title,a,b,c],i)=>
      (i===3?'</div><h3>八月十二日夜班</h3><div class="sheet">': '')+
      btn('<small>'+title+'</small>'+a+'<br>'+b+'<small>'+c+'</small>','sheet-'+i,pair.includes(i)?'chosen':'tile')).join('')+
    '</div><p class="tagline">'+(run.plate?'现场笔记　西仓二号车床 · 资产 204 · 出厂 8614':'还没看过西仓的铭牌。')+'</p>'+
    btn('核实两联','compare','primary')+btn('检查铭牌','plate'),'计件夹　/　按原件比对',resume);
}
function compare() {
  if(!run.plate)return tell('先到机身查一下，确定哪一台才是西仓的二号机。');
  if(pair.length!==2)return tell('请从上下两排各抽出一联。');
  if(pair.includes(3))return tell('同一个资产编号后来给了东厂的新机。找机身上原厂铆上去的号。');
  if(pair.includes(2))return tell('调往别处的机床可以继续生产。哪台已经被登记拆解？');
  if(!pair.includes(0)||!pair.includes(4))return tell('这两联对不上西仓那块铝牌。再核对出厂号。');
  found('live');
  panel('拆掉的机器交出了三十六件货','<div class="paper">西仓 · 八月十二日夜班　交验 36 件<hr>质检签收　宋明远　　22:20<br>返工留样，明晨复核。<hr><b>附件　六月三十日已作拆解处理，场地按闲置移交。</b></div>'+
    '<p>22:20 的签收，把老宋最后一次露面的时间往后推了。两分钟后，沈默在录那句“再过十分钟”。那时水塔下的探头开着吗？</p>'+
    btn('去水塔看检修通道','tower')+btn('收起','close'),undefined,resume);
}
function ladder() {
  panel('检修梯下','<div class="paper">一根线从塔底绕到值班室。梯口上方装着监控探头，机柜里只剩半截封条。<hr>监控交接规定<br>取带须留移交联。事故卷以字母和两位数字登记，普通值班带只编日期。</div>'+
    btn('找移交联','trace')+btn('翻借阅簿','request'));
}
function trace() {
  panel('被撕走的移交联','<small>下页留着笔压。按住鼠标或手指，在纸面反复横扫，找出移交编号。</small>'+
    '<canvas id="dust" width="800" height="300" tabindex="0" aria-label="移交联下页，可用下方逐行侧光按键读取"></canvas>'+
    '<div class="row spread">'+btn('逐行侧光','angle')+btn('按编号调卷','request','primary')+'</div><div id="reading"></div>','保卫科　/　八月十三日 00:40',resume);
  const canvas=$('dust'), ctx=canvas.getContext('2d');
  const text=['取走　水塔梯口监控带　壹盘','移交号　　 C - 1 7','改列　设备事故卷　　已签收'];
  ctx.fillStyle='#decca6';ctx.fillRect(0,0,800,300);
  for(let i=0;i<3;i++){
    ctx.fillStyle='#9d8661';ctx.fillRect(36,90+i*90,720,1);
    ctx.font='19px serif';ctx.fillText('0'+(i+1),20,63+i*90);
  }
  const carbon=document.createElement('canvas');
  carbon.width=800;carbon.height=300;
  const c=carbon.getContext('2d');
  c.fillStyle='#b9a98e';c.fillRect(0,0,800,300);
  c.fillStyle='#211f21';c.font='bold 41px KaiTi,serif';
  text.forEach((v,i)=>c.fillText(v,88,74+i*90));
  for(let i=0;i<11000;i++){
    c.fillStyle=i%2?'#302c2928':'#f3e6c42b';
    c.fillRect(Math.random()*800,Math.random()*300,Math.random()*13,1.6);
  }
  const seen=[new Set(),new Set(),new Set()];
  const read=[false,false,false];
  function reveal(x,y){
    ctx.save();ctx.beginPath();ctx.arc(x,y,43,0,Math.PI*2);ctx.clip();ctx.drawImage(carbon,0,0);ctx.restore();
    for(let i=0;i<3;i++)if(Math.abs(y-58-i*90)<41){
      for(let j=0;j<10;j++)if(Math.abs(x-100-51*j)<44)seen[i].add(j);
      if(!read[i]&&seen[i].size>=9){
        read[i]=true;ctx.drawImage(carbon,50,16+i*90,700,78,50,16+i*90,700,78);
        $('reading').textContent=read.map((v,k)=>v?text[k]:'').filter(Boolean).join('\n');
        if(read[1])found('receipt');
      }
    }
  }
  let last;
  function rub(e) {
    const box=canvas.getBoundingClientRect(),x=(e.clientX-box.left)*800/box.width,y=(e.clientY-box.top)*300/box.height;
    const [a,b]=last||[x,y],n=Math.ceil(Math.hypot(a-x,b-y)/12)||1;
    for(let i=1;i<=n;i++)reveal(a+(x-a)*i/n,b+(y-b)*i/n);
    last=[x,y];
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=null;rub(e)};
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))rub(e)};
  const strongLight=()=>{
    const i=read.indexOf(false);
    if(i<0)return;
    for(let x=60;x<735;x+=26)reveal(x,58+i*90);
    fx(150,.12,.035);
  };
  layer.querySelector('[data-id="angle"]').onclick=strongLight;
  if(run.receipt)for(let i=0;i<3;i++)strongLight();
}
function inputBox(label,action,numeric=false) {
  return '<form class="control" id="codeForm"><input id="code" aria-label="'+label+'" placeholder="'+(numeric?'四位数字':'编号')+'" inputmode="'+(numeric?'numeric':'text')+'" autocomplete="off" maxlength="10"><button type="submit" class="primary">'+action+'</button></form>';
}
function request() {
  panel('查借阅簿', (before.lead17?'<p>旧卷存根 · C-17，西仓检修梯。</p>':'')+'<div class="paper">八月十三日　待整理<br>设备事故卷　A-01　至　D-32<br>日常值班带　按日存放</div>'+
    inputBox('移交编号','申请调卷')+'<p>'+btn('回看压痕','trace')+'</p>',undefined,resume);
  $('codeForm').onsubmit=e=>{
    e.preventDefault();
    if($('code').value.normalize('NFKC').toUpperCase().replace(/[- —－]/g,'')!=='C17')return tell('这卷没有对应的移交记录。核对第二行压痕。');
    found('receipt');
    found('loss');
    panel('C-17　只剩空盒','<div class="paper">八月十三日，零点四十分入架。<br>同日早晨六点十分，有人以“设备事故复核”为由外借。<hr>借阅栏被刮白了。归还日空着。</div><p>盒子还在，带子不见了。你把留有压痕的原页装进物证袋。</p>'+
      btn('听听沈默怎么说','phone')+btn('回到现场','close'),undefined,resume);
  };
}

function phone(){
  if(run.hung&&!run.trust)return drama('office','沈默　/　再一次来电',66,
    btn('承诺分开保管，不转交原信','pledge','primary')+btn('先回现场','resume'));
  if(!run.shift)return resume();
  drama('office','刑侦科　/　长途电话 · 沈默',37,
    btn('那封挂号信里写了什么？','explain','primary')+
    (run.signed?btn('把底稿一起归档','report'):'')+btn('挂断，回现场','resume'));
}
function explain(){
  drama('office','沈默　/　线路有些嘈杂',38,
    btn('我有西仓的资料，跟你核对一下','confirm','primary')+
    btn('把底稿转交厂办，请他们确认','hang')+btn('回现场','resume'));
}
function confirmNumber(){
  panel('来信的第一行','<blockquote>'+lines[39]+'</blockquote>'+inputBox('出厂号码','念给他听',true)+
    '<p>'+btn('翻看自己的笔记','memory')+btn('先不说，回现场','resume')+'</p><div id="summary"></div>','电话　/　沈默',resume);
  speak(39);
  $('codeForm').onsubmit=e=>{
    e.preventDefault();
    if(!run.live)return tell('还没有核实这台机器是否仍在生产。回西仓，核对注销单和夜班联。');
    if($('code').value.trim().normalize('NFKC')!=='8614'){
      speak(41);return tell('“这跟我手里的信不一样。” 他沉默了。核对出厂号，不要念成资产编号。');
    }
    found('signed');
    drama('office','沈默　/　电话的另一头',40,btn('次日 · 看信','draft','primary'));
  };
}
function draft() {
  drama('lathe','8 月 17 日　/　宋明远的信，沈默代读',44,
    btn('整理两条线索','report','primary')+btn('补查现场','resume'),
    '<small>附件　西仓拟作闲置地块转让。受让意向单位，宏达贸易。<br>纸页右下角留着一道圆印，像是搪瓷杯的底。</small>');
}
function report(){
  if(!run.loss){
    return panel('还缺一卷录像的去向','<p>信能解释老宋为什么要找电台。水塔检修梯下的摄像头还留下过什么？</p>'+
      btn('去水塔','tower','primary')+btn('再问售票员','witness'),undefined,resume);
  }
  panel('往卷宗里写到哪一步？',
    '<div class="paper">宋明远的签字，注销单，C-17 的空盒。<hr>22:22 录下的声音，23:02 才播出。保安听了广播提前离岗。现在能把谁、哪件事写进笔录？</div>'+
    '<div class="options">'+btn('沈默在车上听到了广播，排除他在整晚的作案可能。','over-bus')+
    btn('存在虚假注销，申请封存账册。保留失踪录像编号，另查坠亡经过。','decision')+
    btn('举报信里提到宏达贸易，可以认定收购方指使杀人。','over-buyer')+'</div>',
    '调查笔录　/　8 月 17 日',resume);
}
function decision(){
  panel(run.copyOil?'夜班车队来了':'一封回函，两种代价',
    '<blockquote>“签名我爸肯签。可你们要把工人的名字抄送厂里，他明天还进得去车间吗？”</blockquote>'+
    '<small>原件由你保管。厂方要求今晚前回复，明早就要搬走设备。你准备怎么保全这份证据？</small>'+
    '<div class="options">'+(run.copyOil?btn('让车队见证封存，同时单独询问余师傅','both','primary'):'')+btn('请余师傅面谈并单独封存证言。对外只发编号清单，今晚先保住证人。','protect')+
    btn('先和设备科当场封存二号机。暂缓约谈，今晚先保住实物。','seal')+'</div>',
    '证据保全　/　选择将写进结案页',resume);
}
function decide(plan){
  save({plan,handover:{plan,receipt:!!run.receipt}});
  if(plan==='both'){
    drama('ride','清江车队　/　双份回执',45,btn('两件原件分别封存','end','primary'),'<p>余师傅刚签完名字，夜班车队就送来了封存照片。二号机还在原地。</p>');
  }else if(plan==='protect'){
    drama('ride','夜班发车前　/　余兰',45,btn('把他的名字封进副卷','end','primary'),
      '<p>余师傅用你递过去的钢笔签了字。第二天早上，车床已被拉走，车间里只留了四个地脚孔。</p>');
  }else{
    drama('office','第二天　/　陈素芬来电',43,btn('将封条编号写进正卷','end','primary'),
      '<p>车床留下了。余师傅被调去外地支援，没能在笔录上签字。那晚车窗下递上来的饭盒，成了你最后一次听说他。</p>');
  }
}
function ending(){
  save({done:true});
  const safe=run.plan==='protect',both=run.plan==='both';
  scene('end',safe?'bus':'lathe','<div class="cover"><div><div class="tag">第二集　/　完</div><h2>'+(both?'两份回执':safe?'一个人签下了自己的名字':'一台没有报废的车床')+'</h2>'+
    '<p>'+(both?'副卷里有余师傅的证言，封存的车床也有了编号。':safe?'余师傅的原始证言留在副卷。西仓二号机去向不明。':'8614 号机床封存。余师傅的证言缺少本人签字。')+
    '<br>水塔录像 C-17 未归还。宋明远坠亡案，继续侦查。</p>'+
    '<div class="tag">四年后　/　清江热线 BBS</div><p class="lead">“门外是我妈。可她昨天说这句话的时候，连咳嗽的地方都一模一样。”</p>'+
    '<small>夏夜听风　·　2003 年 7 月 15 日　23:08</small><nav>'+btn('继续第三集 →','door','primary')+btn('回到片名','home')+btn('重访现场','resume')+'</nav></div></div>');
  music.currentTime=0;music.play().catch(()=>{});
}
function start(){
  run={}; pair=[]; viaBank=false; routeMinute=0;
  save({started:true, family:before.answer, fuel:before.answer==='gentle', audit:before.answer==='direct'}); openLetter();
}
function menu(){
  panel('调查菜单','<div class="options">'+btn('继续','close')+btn('返回片名','home')+btn('重新调查本集','reset')+'</div>');
}
const actions={
  start,home:cover,menu,close,resume,page,tickets,map,radio,plate,ledger,compare,ladder,request,trace,
  journal,shift:receiptLead,ask:conductor,visit,phone,explain,draft,report,decision,end:ending,
  reset:()=>{if(confirm('从头开始第二集？第一集存档保留。'))start()},
  minus:()=>moveBus(routeMinute-1),plus:()=>moveBus(routeMinute+1),
  short:()=>{viaBank=false;moveBus(routeMinute)},long:()=>{viaBank=true;moveBus(routeMinute)},
  hint:()=>hints(),more:()=>hints(true),
  witness:()=>drama('ride','余兰　/　临走前',42,btn('去西仓','lathe','primary')+btn('回车厢','ride')),
  wife:()=>drama('office','电话留言　/　宋明远的妻子',43,btn('回西仓','lathe','primary'),
    '<small>'+(before.answer==='direct'?'她又问了一次，初检单上写的最晚时间。':before.answer==='gentle'?'她还记得那本值班簿。“替我谢谢那个跑过去的人。”':'饭票背后有五个铅笔字。西仓二号机。')+'</small>'),
  confirm:confirmNumber,
  memory:()=>{$('summary').textContent=run.plate?evidence.plate[1]:'没有找到机器铭牌。'},
  pledge:()=>{save({trust:true});explain()},
  hang:()=>{save({hung:true,trust:false});station.pulse();save();drama('office','线路断开　/　沈默',41,btn('约好下一次再谈','resume','primary'),'<small>你提到厂办时，他挂断了。下次先出示自己核实过的材料。</small>')},
  'over-bus':()=>tell('她还没认出那名乘客。即使真是沈默，23:02 在车上也解释不了 22:15 到 22:35 的行踪。'),
  'over-buyer':()=>tell('收购意向说明了谁可能获利。梯口的原带还没找到，谁上了塔仍是疑点。'),
  door:()=>location.href='door.html',both:()=>decide('both'),protect:()=>decide('protect'),seal:()=>decide('seal'),
  mute:()=>{muted=!muted;tools();try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}},
  full:()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>toast('可使用浏览器全屏键'))}
};
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-id]');if(!button)return;
  if(!ac&&window.AudioContext)ac=new AudioContext();
  fx();$('tip').className='';
  const id=button.dataset.id;
  if(Object.hasOwn(rooms,id))return explore(id);
  if(id.startsWith('trip-'))return trip(+id.slice(5));
  if(id.startsWith('listen-'))return speak(+id.slice(7));
  if(id.startsWith('sheet-')){
    const i=+id.slice(6),was=pair.includes(i);
    pair=pair.filter(n=>(n<3)!==(i<3));
    if(!was)pair.push(i);
    layer.querySelectorAll('[data-id^="sheet-"]').forEach((node,k)=>node.classList.toggle('chosen',pair.includes(k)));
    $('clue').textContent='';
    return;
  }
  if(Object.hasOwn(actions,id))actions[id]();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)close()});
cover();

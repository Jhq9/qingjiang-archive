'use strict';
// The full investigation and quick review use the same frozen seven-episode handover.
const eighth=(()=>{
const lines={
  "179": "你去问他们。四十三个名字，哪个是假的？",
  "180": "我不是来问他赔多少钱的。我就想知道，老宋走到那儿的时候，身后还有谁？",
  "181": "那年我连检修梯都没上去过。你们有带子吗？",
  "182": "保卫科叫我去查漏水。我上去看了一眼。老宋嘛，离我有好几步。",
  "183": "他把交验联举到我面前，说西仓还在出货。我拿扳手打了他一下。就一下。",
  "184": "他退到了水箱背面。我听见铁皮响，伸手去够他，只拽住了一截袖子。",
  "185": "你刚才说，镜头拍到了我推他。那你放给我看。从头放。",
  "186": "我想让厂里人以为，他又在吓唬人。没想到那通电话播出去，真有人往塔上跑。",
  "187": "那段试音我留了两份。响汽笛的那一份，才有老宋举报的厂名。",
  "188": "高振海让我十一点切过去。我问他，万一有人当真呢？他说，那就让他们跑一趟。",
  "189": "我不知道他上过塔。我知道那条热线是假的。我还是按了。",
  "190": "那灯没有卡子。我一松手，路就没了。你们说的六分钟，我换了四回手。",
  "191": "罚我的那张纸，贴了六年。我就想让他们把撤掉处分的那张，也贴满六年。",
  "192": "我在网吧后门等的人，管我叫小周。三个信封，每个一百。我只见过跑腿的。",
  "193": "我给他写过收条。你们翻翻那天的车费报销，下面压着一张蓝纸。",
  "194": "名字在孙德明那儿，钱是转给了我。可你拿一张汇款单，怎么就能说我推了人？",
  "195": "别写我被发现。我是自己喊到人的。这句可以播，别念我的名字。",
  "196": "我签过好多次字。这一次，把纸翻过来。我要看看前面写了什么。",
  "197": "以前我总说，下面这封信，我替大家念。今天，您自己来，行吗？",
  "198": "那，开着了？我叫陈素芬。宋明远是我爱人。那天他去厂里，是去上夜班的。",
  "199": "那天下午我跟他说，回来的时候把伞带上。他说，厂里有。你们别剪。这一句，我也想留下。",
  "200": "这盘带子，我能拿回家吗？家里还有一台机子，老宋修好的。",
  "201": "这不是我第一次见那张纸。三月九号我就签收了。要我算补偿的时候，封面已经换过了。",
  "202": "我把他的信给了陆建军。那时候我觉得，先问问对方，才算公道。",
  "203": "我也这样做过。吴桂兰的分机，就写在我传出去的那张纸上。",
  "204": "你们可以不知道。可要写清楚，哪几秒钟，你们没看见。",
  "205": "你们有我的签名吗？宏达贸易登记的，可是孙德明。",
  "206": "带子没有剪过。摄像头也没坏。那一块儿，是水箱挡住了。"
};
lines[209]='是我说的。我抓着他的袖口。另一只手，我去拿那张纸了。';
let voice,ac,tape,muted=false;
try{muted=localStorage.getItem('qj.mute')==='yes'}catch{}
const state=()=>run.eight;
const find=id=>document.getElementById(id);
const hasCase=i=>run.findings.includes(i);
function create(){
  return {pins:[],frame:0,tracks:[],evidence:[],strikes:0,notes:'',heard:[]};
}
function stop(){if(tape)tape.pause();if(voice){voice.pause();voice=null}}
function onShow(img){
  stop();tape=null;document.body.dataset.scene=img;document.body.classList.toggle('full',!!state());
  if(state()&&!muted)rain.play().catch(()=>{});
  else if(muted)rain.pause();
}
function speak(n){
  stop();if(muted||!lines[n])return;
  voice=new Audio(n+'.mp3');
  voice.play().catch(()=>{});
}
function effect(hz=170,duration=.07,delay=0,vol=.04){
  if(muted||!window.AudioContext)return;
  try{
    ac??=new AudioContext();
    const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+delay;
    o.type='triangle';o.frequency.value=hz;a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(a).connect(ac.destination);o.start(t);o.stop(t+duration);
  }catch{}
}
function soundButton(){
  const b=find('sound');b.textContent=muted?'开启声音':'声音 · 开';
  b.onclick=()=>{
    muted=!muted;
    if(muted){rain.pause();stop()}else rain.play().catch(()=>{});
    try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}
    soundButton();
  };
}
const keyBtn=(id,label,cls='')=>'<button data-e="'+id+'" class="'+cls+'">'+label+'</button>';
const hero=(id,l)=>keyBtn(id,l,'primary');
const choose=(id,l,ok)=>keyBtn(id,l,ok?'sel':'');
const home=()=>keyBtn('hub','返回现场')+btn('desk','交接簿');
const replay=n=>keyBtn('play:'+n,'▷ 回听','mini');
const quote=(n,who)=>'<blockquote><small>'+who+'　'+replay(n)+'</small><br>'+lines[n]+'</blockquote>';
const hint=t=>state().free?'':'<small>'+t+'</small>';
function go(img,html,n){
  save();show(img,html);
  if(n)speak(n);
}
function intro(){
  go('gao','<section class="scene8"><small>第一幕　 /　 06:40　高振海</small><h1>“哪个名字是假的？”</h1>'+
    quote(179,'高振海')+'<p>九点，1280 万元将从拆迁专户划走。桌面上的纸是真的，四十三个名字也都是真的。高振海把钢笔推到你面前。</p><p>隔壁，陈素芬等了六年。她只想把水塔上那几秒看清楚。</p><nav>'+hero('family','去见陈素芬')+keyBtn('hub','先查证据')+'</nav></section>',179);
}
function family(){
  go('office','<section class="scene8"><small>宋明远家属　/　陈素芬</small>'+quote(180,'陈素芬')+
    '<p>她从钱包里抽出一张试餐券。背面是五个字。西仓二号机。</p><p>1999 年，宋明远在交验联上签了字。四年后，同一台车床却成了宏达的全新设备。</p><nav>'+hero('film','看 C-17')+keyBtn('hub','从别处查起')+'</nav></section>',180);
}
function hub(){
  const s=state();
  const stops=[
    ['film','vhs','南线 · C-17',s.scope?'已复核视野':'辨认原带，测镜头盲区'],
    ['timeline','cam','电台 · 071',s.line?'播出顺序已核实':'用原始记录重建那一夜'],
    ['cross','gao','讯问室 · 高振海',s.hit?'已取得补录':'对照原话，自己出示证据'],
    ['posts','cafe','两个平安消息',s.post?'两次冒名已区分':'402、34 楼与 17 号机'],
    ['fund','lathe','钱与签名',s.fund?'同号车床已复核':'把三次交易分开'],
    ['phone','records','最后一通回电',s.phone?'已接通 · '+contacts[s.phone][0]:'三选一　拨号前可反悔']
  ];
  go('office','<div class="titleRow"><div><small>清江　/　11 月 28 日　　调查不限时</small><h1>九点以前</h1></div><nav>'+keyBtn('mode',s.free?'独立调查 · 显示提示':'常规调查 · 收起提示')+keyBtn('memo','随身笔记')+'</nav></div>'+revisions()+
    '<p>走访可补回关键材料。交接簿里还有 <b>'+remaining()+'</b> 组外勤，'+run.findings.length+' / 4 项意见拟移交。'+(s.free?'':'建议先查水塔与电台。每项结论都要在交接簿里单独确认。')+'</p>'+
    '<div class="stops">'+stops.map(([id,img,t,desc],i)=>'<button data-e="'+id+'" style="--bg:url('+img+'.jpg)"><small>0'+(i+1)+'</small><h2>'+t+'</h2><span>'+desc+'</span></button>').join('')+'</div>'+
    '<nav>'+btn('desk','翻开交接簿 · 调卷与举证',true)+keyBtn('family','见家属')+btn('draft','决定移交范围')+keyBtn('help','卡住了？')+'</nav>');
}
function memo(){
  const s=state();
  go('office','<section><small>可随时改写　/　只保存在本机</small><h1>我的推断</h1>'+
    '<textarea id="personal" maxlength="1200" placeholder="谁先到水塔？谁希望别人相信这是一场直播？哪些细节还有另一种解释？"></textarea>'+
    '<div class="paper">'+(s.evidence.map(k=>facts[k]).join('<hr>')||'调查得到的补充材料会记在这里。')+'</div><nav>'+home()+'</nav></section>');
  find('personal').value=s.notes;find('personal').oninput=e=>{s.notes=e.target.value;save()};
}
function give(...ids){
  const s=state();for(const id of ids)if(!s.evidence.includes(id))s.evidence.push(id);
  save();
}
const facts={
  tape:'C-17 复核件　/　高振海跟随宋明远上梯，扳手与后脑接触。水箱遮挡了之后的动作。',
  injury:'门卫原簿与初检　/　高振海 22:16 入厂。死亡区间 22:15 至 22:35，枕部有钝挫伤。',
  lathe:'西仓交验　/　8614 在 1999 年已经投入使用。2003 年同号“新机”记录不实。',
  post:'财务科　/　陈志强发 32 楼。小满在隔间用游客身份发了 34 楼。陈志强为追回林建国抄走的账，指使赵大勇把林家人锁在泵房。',
  writer:'星河网吧　/　周磊代发旅行日志，暂未确认委托人。',
  hit:'高振海补录　/　承认因交验联起争执，挥击了一次。他的供述不能替代现场物证。',
  sleeve:'衣检　/　宋明远右袖外缝撕开，内侧残留护栏锈屑。只能确认拉扯，无法认定是推还是救。',
  order8:'换播　/　高振海的签发存根、陆建军的传呼与 071 输出带相合。陆是否预知伤人仍无旁证。',
  pay:'代笔款　/　宏达报销凭证指向孙德明签付的三百元。不能据此认定他安排了绑架。',
  lamp:'泵房　/　23:06 到 23:12 塔道灯持续亮着。阿芹按住了开关。'
};
function toggle(arr,k,max=10){
  const i=arr.indexOf(k);if(i>=0)arr.splice(i,1);else{if(arr.length>=max)arr.shift();arr.push(k)}save();
}
function row(arr,id,selected){return '<div class="options8">'+arr.map((v,i)=>choose(id+':'+i,v,i===selected)).join('')+'</div>'}
const stills=[
  ['22:26:31','浅色工装，戴眼镜，只有一人上梯。'],
  ['22:27:54','黑夹克从后方跟上，右手握金属物。'],
  ['22:28:03','黑衣人右臂伸直，浅衣人向前俯身。'],
  ['22:28:08','右侧水箱挡住平台转角，两人离开画面。']
];
const targets=[
  [[27,51,22,39,'宋明远 · 眼镜']],
  [[41,31,16,32,'高振海 · 正面'],[30,79,15,28,'扳手 · 在手中']],
  [[71,44,19,26,'扳手 · 接触处'],[34,42,22,35,'黑夹克']],
  [[89,47,20,70,'水箱 · 遮挡边界']]
];
function film(){
  const s=state(),i=s.frame;
  const spots=targets[i].map(([x,y,w,h,label],j)=>'<button data-e="pin:'+i+j+'" class="spot '+(s.pins.includes(''+i+j)?'circled':'')+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" aria-label="'+label+'"></button>').join('');
  go('lab','<div class="work"><section><small>南线寄存处　/　封签 68　·　原带连续，四幅定格</small><h2>检修梯口　C-17</h2>'+
    '<div class="monitor8 f'+i+'" id="scope"><time>CAM 1　'+stills[i][0]+'</time>'+spots+'</div>'+
    '<div class="frames">'+stills.map(([t],j)=>choose('frame:'+j,'<i class="f'+j+'"></i>'+t,j===i)).join('')+'</div>'+
    '<p>'+stills[i][1]+'</p></section><aside><small>勾出你要带去质证的细节</small><details><summary>为什么这盘带子失踪了六年？</summary><p>保卫科收条上的 C-17 后来改列为设备事故。许明的清运底片留下六号柜，吴桂兰保管的移交目录记着清运 61。按六号柜 B 查到南线寄存处，封签 68 和原借条吻合。</p><p>'+(run.files[6]?.index?'许明把你们上次核过的柜号卡贴在袋口。':'外勤核了空盒上的旧编号，又跑了一趟南线。')+'</p></details><p>点下方缩图换帧，直接在照片上圈证。再次点取可撤回。</p>'+
    hint('先找能认出跟随者的正脸，再找工具接触的位置，最后看镜头在哪儿失去了他们。')+
    '<div class="marked">'+(s.pins.map(k=>keyBtn('frame:'+k[0],stills[k[0]][0]+'　'+targets[k[0]][k[1]][4])).join('')||'尚未圈证')+'</div>'+
    '<details><summary>文字勘验 / 键盘取证</summary>'+targets[i].map((a,j)=>choose('pin:'+i+j,a[4],s.pins.includes(''+i+j))).join('')+'</details><nav>'+hero('sight','到水塔复测视野')+home()+'</nav></aside></div>');
}
function sight(){
  const s=state();
  go('tower','<div class="work"><section><small>塔顶俯视图　/　拖动探照点模拟人的位置</small><h2>越过蓝线以后</h2>'+
    '<svg class="plan8" viewBox="0 0 560 310"><defs><pattern id="grid8" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#385456"/></pattern></defs><rect width="560" height="310" fill="url(#grid8)"/>'+
    '<path d="M48 154L526 22V288Z" fill="#9bcab424"/><path d="M54 78H505V232H54" fill="none" stroke="#98b8bf" stroke-dasharray="6 5" stroke-width="3"/>'+
    '<path d="M50 154H505" stroke="#d0af77" stroke-dasharray="4 5"/><circle cx="50" cy="154" r="10" fill="#f1c16c"/><circle cx="314" cy="154" r="51" fill="#263839" stroke="#d0d9bd" stroke-width="3"/>'+
    '<path d="M214 66V246" stroke="#77bede" stroke-width="3"/><path id="ray8" stroke="#ffbf62" stroke-width="3"/><circle id="man8" r="9" fill="#f8cd80"/>'+
    '<g fill="#ecdeb7" font-size="17"><text x="20" y="124">镜头</text><text x="196" y="54">挥击点</text><text x="288" y="160">水箱</text><text x="390" y="261">外侧栏杆</text><text x="366" y="47">平台转角</text></g></svg>'+
    '<label class="slider8">楼梯<input id="walk8" type="range" min="0" max="100" value="'+(s.walk??10)+'">转角</label><p id="readout"></p></section>'+
    '<aside><small>按住方向键也可移动</small><p>把黄色标记移到水箱另一侧，找一处摄像头看不到的落脚点。你可以据此确定什么？</p>'+
    row(['镜头连续，必然拍到了坠落','水箱能挡住平台后段','监控带被人为剪掉一段'],'limit',s.limit)+
    '<nav>'+hero('secure','附上圈证及复测图')+keyBtn('film','回看原带')+home()+'</nav></aside></div>');
  find('walk8').oninput=e=>{s.walk=+e.target.value;save();ray()};ray();
}
// Test the sightline against the circular tank, clipping it at the first intersection.
function ray(){
  const t=(state().walk??10)/100,x=82+407*t,y=154-67*Math.sin(Math.PI*t),dx=x-50,dy=y-154;
  const a=dx*dx+dy*dy,b=264*dx,d=b*b-a*(264**2-51**2);
  const u=d<0?1:Math.min(1,(b-Math.sqrt(d))/a);
  find('man8').setAttribute('cx',x);find('man8').setAttribute('cy',y);
  find('ray8').setAttribute('d','M50 154L'+(50+dx*u)+' '+(154+dy*u));
  find('readout').textContent=u<1?'视线落在水箱上，人的位置已不可见。':'视线能到达黄点，人物仍可辨认。';
  return u<1;
}
function secure(){
  const s=state();
  if(!['10','20','30'].every(k=>s.pins.includes(k)))return tell('照片不够支撑这段重建。还需辨认跟随者、击打接触处和遮挡物。');
  if(!ray()||s.limit!==1)return tell('磁带没有中断。试试把人移动到视线无法抵达的地方。');
  s.scope=true;give('tape');
  go('tower','<section class="scene8"><small>勘验记录　/　已附入水塔卷</small><h1>最后五秒</h1>'+quote(206,'物检员')+
    '<p>'+facts.tape+'</p><nav>'+hero('cross','拿给高振海看')+keyBtn('timeline','核对当夜时间')+home()+'</nav></section>',206);
}

const events=['陆建军把总控切进 B 机','C-17 拍到两人同时在塔顶','保安借泵房电话报警','录下带有汽笛的那句话','17 路靠站，车上响起预言','沈默签退离开电台'];
const order=[3,1,5,0,4,2];
function timeline(read=true){
  const s=state();
  go('cam','<div class="work"><section><small>电台　/　把“十分钟后”放回原处</small><h2>两次汽笛</h2>'+
    '<div class="paper">输出纸带　23:00　071 切换<br>听众带　23:02　“再过十分钟……”后有长鸣<br>值班簿　保安听完节目离岗，九分钟后于 23:12 报警<hr>总控画面　陆建军按键，屏显 071<br>17 路乙班　23:02 停西仓，票段含 06417<br>电台签退　沈默 22:35<hr>原始试音　长鸣四秒，气口与听众带相同<br>弯道岗亭　唯一长鸣 K302，22:22<br>塔顶定格　22:27:54 至 22:28:08</div>'+
    quote(202,'沈默 · 西仓举报信')+'</section><aside><p>按发生顺序放好六张记录。选中已放入的一张可以取回。</p>'+
    '<div class="stack8">'+s.tracks.map((k,i)=>keyBtn('track:'+k,(i+1)+'　'+events[k],'sel')).join('')+
    events.map((v,i)=>s.tracks.includes(i)?'':keyBtn('track:'+i,'＋　'+v)).join('')+'</div>'+
    hint('注意，录音与收音机里听到的声音相隔四十分钟。')+
    '<nav>'+hero('sync','比对值班簿')+keyBtn('clear','重新排')+home()+'</nav></aside></div>',read?202:null);
}
function sync(){
  const s=state(),bad=order.findIndex((k,i)=>s.tracks[i]!==k);
  if(s.tracks.length<6)return tell('还有记录没放入。');
  if(bad>=0)return tell(s.free?'有两份记录的先后顺序相互矛盾。':['试音里的长鸣来自哪趟车？','试音后，沈默签退前，另一处发生了什么？','检查电台的签退栏。','听众收音前必须先做哪次操作？','看末班车靠站的时间。'][bad]);
  s.line=true;give('injury');
  go('bus','<section class="scene8"><small>071　 /　复核完成</small><h1>他在车上听见了自己</h1>'+quote(187,'陆建军')+
    '<p>22:24，沈默嘱咐陆建军洗掉试音。22:35 他签退。23:02，十七路靠西仓。沈默听到播音时，宋明远已经死了。</p><div class="paper">'+facts.injury+'</div><p>沈默捏着那张 06417 号票根。“余兰她爸把饭盒从窗口递给闺女，我就从那站跑了。我怕是自己递出去的那封信害了老宋。第二天我寄了带子，没敢来见你们。”</p><p>播出晚了四十分钟，却让原定零点巡逻的保安提前跑去了水塔。</p><nav>'+hero('cross','再问高振海')+keyBtn('phone','查是谁要播')+home()+'</nav></section>',187);
}
function cross(){
  const s=state(),n=s.said||181;
  const cards=[['bluff','“镜头拍到你把他推了下去。”'],['gate','门岗簿　22:16 登记进厂'],['acct','宏达贸易的工商登记']];
  if(s.scope)cards.unshift(['face','停在 22:27:54，指给他看跟上来的人'],['tool','定格 22:28:03，问两人隔了几步']);
  if(s.hit)cards.unshift(['blind','“打完之后呢？你的手碰过他吗？”']);
  if(s.phone==='lu')cards.push(['lu','把签发存根和西仓举报信并排放下']);
  if(run.joined)cards.push(['bank','拿出代持协议与转款指令']);
  if(s.strikes)cards.unshift(['undo','撤回未经证实的指控，重新开录']);
  go('gao','<section class="scene8"><small>讯问室　 /　 高振海　　'+(s.strikes?'要求停止记录':'录音中')+'</small>'+quote(n,'高振海')+
    (s.strikes?'<p>他按住了停止键。要想让他再开口，得先更正你的说法。</p>':hint('一次只质疑一句原话。看清他刚刚否认的是地点、距离，还是具体的动作。'))+
    '<div class="options8">'+cards.map(([k,t])=>choose('show:'+k,t,s.heard.includes(k))).join('')+'</div><nav>'+
    (s.sleeve?hero('echo',s.echo?'复看塔顶录音':'调查水箱背后'):keyBtn('film','回看 C-17'))+keyBtn('phone','联系证人')+home()+'</nav></section>',n);
}
function exhibit(k){
  const s=state();
  if(s.strikes&&k!=='undo')return tell('先撤回有关盲区的说法。');
  if(k==='gate')return tell('“我进过厂，上过塔吗？”　门卫看不见检修梯。');
  if(k==='tool'&&!s.face)return tell('“这人背对着你。怎么就成我了？”');
  if(k==='lu'&&!(s.hit&&s.line))return tell('“你们连那段话是什么时候录的、塔上出了什么事都没问清。”');
  if(k==='bluff')s.strikes++;
  if(k==='undo')s.strikes=0;
  if(k==='face')s.face=true;
  if(k==='tool'){s.hit=true;give('hit')}
  if(k==='blind'){s.sleeve=true;give('sleeve')}
  if(k==='lu')s.motive=true;
  if(!s.heard.includes(k))s.heard.push(k);
  s.said=({face:182,tool:183,blind:184,bluff:185,lu:186,acct:205,bank:194,undo:s.hit?183:s.face?182:181})[k];cross();
}
function recorder(){
  const peaks=[2,2,1,2,1,2,2,2,1,2,26,13,8,3,3,2,2,2,2,2,1,1,2,2,2,1,2,1,2,2,2,1,2,1,1,2,1,1,2,2,1,2,2,2,1,2,2,2,2,2,2,2,2,1,2,2,1,2,1,2,2,1,2,1,2,2,2,2,2,1,21,22,10,14,13,7,2,2,2,1,1,8,20,12,16,4,2,2,2,2,17,14,22,18,6,8,3,15,11,9,7,2,2,1,2,2,1,2,1,1,1,2,2,2,2,2,2,2,2,1,24,20,12,9,5,4,2,22,14,4,3,2,2,2,2,2,2,2,2,2];
  return '<div class="recorder8"><small>检修台　/　原始时钟　<time id="stamp8"></time></small>'+
    '<svg viewBox="0 0 560 60" aria-hidden="true">'+peaks.map((h,i)=>'<rect x="'+4*i+'" width="3" y="'+(30-h)+'" height="'+2*h+'"/>').join('')+'</svg>'+
    '<input type="range" id="seek8" aria-label="塔顶对讲机录音位置" min="0" max="14" step="0.05" value="0">'+
    '<div>'+keyBtn('listen','▷ 播放')+keyBtn('back2','倒带两秒')+' <span id="caption8"></span></div></div>';
}
function connectTape(){
  const audio=tape=new Audio('tower-radio.mp3'),seek=find('seek8');
  function tick(){
    if(audio!==tape)return;
    const t=audio.currentTime;
    seek.value=t;find('stamp8').textContent='22:28:'+String(Math.floor(9+t)).padStart(2,'0');
    find('caption8').textContent=t<1?'沙沙声':t<3?'金属撞击':t<7?'…':t<9?'“拉一把！老高！”':t<11?'“把单子给我。”':t<12?'…':'栏杆响，重物落地';
    find('story').querySelector('[data-e=listen]').textContent=audio.paused?'▷ 播放':'Ⅱ 暂停';
  }
  audio.onplay=audio.onpause=audio.ontimeupdate=tick;
  seek.oninput=()=>{audio.currentTime=+seek.value;tick()};tick();
}
function echo(read=true){
  const s=state();
  go('tower','<div class="work"><section><small>新证物　/　塔顶检修对讲机，声控留底</small><h2>他说，他伸过手</h2>'+
    '<p>'+facts.sleeve+' 高振海坚持说，听见响声时，人已经掉下去了。</p>'+
    recorder()+'<details><summary>查看完整转写与比对记录</summary><div class="paper">C-17　22:28:03　工具接触<br>22:28:08　水箱开始遮挡<hr>对讲机复检　内置钟走快，偏差固定<br>22:28:10　金属撞击，与画面中唯一一次挥击对应<br>22:28:16　男声甲　“拉一把！老高！”<br>22:28:18　男声乙　“把单子给我。”<br>22:28:21　栏杆响，随后重物落地</div></details>'+
    '<label>校正对讲机秒差　<input type="range" min="-10" max="10" id="shift8" value="'+(s.shift??0)+'"></label><p id="times8"></p></section><aside>'+
    quote(204,'陈素芬')+'<p>以画面为准，把对讲机调到同一时间。哪条追问能检验他的说法？</p>'+
    row(['“录音能听见你的手在推他。”','“他喊你时，你为什么还在要交验联？”','“衣袖撕破，说明你尽力救过他。”'],'ask8',s.ask8)+
    '<nav>'+hero('echoCheck','把对时结果放给他听')+keyBtn('cross','返回讯问室')+home()+'</nav></aside></div>',read?204:null);
  connectTape();const slider=find('shift8');
  slider.oninput=()=>{
    s.shift=+slider.value;save();
    find('times8').textContent='修正 '+s.shift+' 秒　/　'+[10,16,18,21].map((v,i)=>['撞击','呼救','回应','坠响'][i]+' '+(v+s.shift)+'″').join('　');
  };slider.oninput();
}
function echoCheck(){
  const s=state();
  if(s.shift!==-7)return tell('先将录音的第一声和 03 秒的画面对齐。');
  if(s.ask8!==1)return tell('声音能核验他说话的顺序，无法记录手的方向。');
  s.echo=true;give('last');
  go('gao','<section class="scene8"><small>补录　/　22:28:09 至 22:28:14</small><h1>五秒</h1>'+quote(209,'高振海')+'<p>“他把纸松开了。飘下去的时候我还在看。等我回头，手里就剩一块布。”</p><p>高振海在笔录上删去“没有听见”。又把那五秒读了一遍。</p><nav>'+hero('hub','收起录音')+btn('case-0','回水塔卷作判断')+'</nav></section>',209);
}
facts.last='塔顶补录　/　宋明远在挥击后仍呼救。高振海承认当时伸手取单，未能拉住宋。手上动作只有本人供述。';
const boards={
  posts:{
    img:'cafe',title:'谁在键盘那边',n:203,who:'许明 · 当年的传真',
    sheet:'402 的门外没有三声电话，敲门与母亲的录音重复。电工赵大勇认下了那台放音机。<hr>2003 年财务科　外室甲机 00:18，隔间乙机 00:26。值夜人看到陈志强在打电话，小满趁他分神，按了两次打印。隔间吐出的纸上有“网兜”。<hr>2004 年网吧　21:16 卡 64 在 17 号机。稿子发出时，监控里还是周磊手上的白纱布。许明后来从江堤乙库隔间获救。随身胶卷里，吴桂兰正在收那张试餐表。',
    slots:['402　门外放音','32 楼　00:18 报平安','34 楼　00:26 游客','云南日记　21:16'],
    labels:['小满','周磊','陈志强','赵大勇','许明'],answers:[3,2,0,1],key:'post',
    done:'小满认出了自己留下的暗号。那只长把网兜从家里的猫碗旁，一路指到泵房。面包车尾号 17，过磅时敲了两下窗，走的正是运机便道。陈志强想拿回林建国抄走的账。第二年许明追访那批清运物，又有人用网帖拖延搜救。'
  },
  fund:{
    img:'lathe',title:'同一台机器，三份账',n:196,who:'西仓工人 · 重签前',
    sheet:'余师傅的工具箱　C620，资产号 204，出厂号 8614。1986 年打钢印。1999 年宋明远的交验联记录二号机加工件出库，厂报却称西仓已空。<hr>安置专户　2003 年六次转讫，每次三十万元。摘要是新购 8614。经办陈志强，收款宏达。<hr>收发簿　2005 年 3 月 9 日，第 46 号。原试餐第二页一人写着“淡一点”。同一行字出现在拆迁申请附件。11 月 28 日 09:00 预约划给宏达 1280 万。银行尚无回执。',
    slots:['1999　交验联','2003　采购款','2005　处置申请'],
    labels:['1280 万 · 已付','旧机仍在生产','180 万 · 已付','1280 万 · 待付','180 万 · 待付'],answers:[1,2,3],key:'fund',
    done:'当年的“空仓”正在出货，四年后旧机变成采购名目，六年后试餐意见又成了处置依据。还缺两个签字。一个在换页批示上，另一个在宏达的账户里。'
  }
};
function match(id,read=false){
  const b=boards[id],s=state(),picked=s[id+'Slot']??=0,map=s[id+'Map']??=[];
  go(b.img,'<div class="work"><section><small>跨案比对　/　先选一条记录，再填入右侧标签</small><h2>'+b.title+'</h2><div class="paper">'+b.sheet+'</div>'+quote(b.n,b.who)+'</section>'+
    '<aside><div class="stack8">'+b.slots.map((label,i)=>choose('slot:'+i,label+'<br><b>'+(b.labels[map[i]]||'—')+'</b>',picked===i)).join('')+'</div><nav>'+b.labels.map((label,j)=>choose('put:'+j,label,map[picked]===j)).join('')+'</nav>'+
    '<nav>'+hero('verify','提交配对')+home()+'</nav></aside></div>',read?b.n:null);
}
function verify(){
  const s=state(),b=boards[s.board],map=s[s.board+'Map']||[];
  if(b.answers.some((v,i)=>map[i]!==v))return tell(s.free?'现有附件无法相互印证。':s.board==='posts'?'分别查操作人。账户、卡号和共用出口都可能误导你。':'只有转讫的金额已经付了。交验联记的是产品出库。');
  s[b.key]=true;
  if(s.board==='posts')give('post','writer');else give('lathe');
  go(b.img,'<section class="scene8"><small>比对笔录　/　已归入交接簿</small><h2>'+b.title+'</h2><p>'+b.done+'</p><nav>'+btn('case-'+(s.board==='posts'?3:2),'翻开这一卷',true)+home()+'</nav></section>');
}
const contacts={
  lu:['陆建军','为何要留下那段试音','1999 年内线 302 是厂办转接台，2001 年才改给财务科。查到高振海签发的试播存根，注明“用红梅厂那条”。陆建军的传呼留有同号指令。“汽笛能抹掉吗”那通电话只记了分机。',188,189,'order8'],
  zhou:['周磊','追查谁给了代笔钱','车费单下是周磊的三百元收条，日期、笔迹和临时号吻合。宏达出纳的付款凭证上，孙德明签了字。',192,193,'pay'],
  qin:['阿芹','为塔道开灯的人复查处分','相机快四分钟。底片上的 23:10 正好对应甲线增加 500 瓦。乙线 3000 瓦是水泵。23:03 保安离岗，灯在第 3 分钟亮了，直到第 9 分钟报警。',190,191,'lamp']
};
function phone(k){
  const s=state(),prior=run.files[4]?.nine;
  if(!s.phone&&!k)return go('records','<section><small>补证专线　/　仅一席</small><h1>你想让谁说完？</h1><p>九点前，异地公证员只来得及见证一份跨案补录。可先查看每通电话的调查方向。普通外勤和林家授权另行安排。</p><div class="stack8">'+Object.entries(contacts).map(([id,c])=>keyBtn('call:'+id,c[0]+'　/　'+c[1])).join('')+'</div><nav>'+home()+'</nav></section>');
  const id=s.phone||k,[name,lead,paper,n,m]=contacts[id];
  const before=id==='qin'&&['name','together'].includes(prior)?'旧申诉已获补薪。这次她要的是公开撤销处分。':'';
  go(id==='qin'?'pump':id==='lu'?'cam':'cafe','<section class="scene8"><small>补证专线　/　'+lead+'</small><h1>'+name+'</h1><p>'+before+'</p>'+
    (s.phone?quote(n,name)+quote(m,name)+'<div class="paper">'+paper+'</div><nav>'+hero(id==='lu'?'cross':id==='qin'?'timeline':'posts',id==='lu'?'拿给高振海':'回查原始记录')+home()+'</nav>':
    '<p>接通后另外两份补录将留到移交之后。重审时保留本次选择。只有重新调卷、从头调查才能更换。</p><nav>'+hero('dial:'+id,'确认接通')+keyBtn('phone','换一位')+home()+'</nav>')+'</section>',s.phone?n:null);
}
function valid(){const s=state();return s.scope&&s.line&&s.hit}
function requirements(){
  const s=state();
  return '<p>水塔卷需要现场复核。已交接的旧材料仍可查阅。</p><nav>'+(!s.scope?keyBtn('film','复核 C-17'):'')+(!s.line?keyBtn('timeline','排列当夜记录'):'')+(!s.hit?keyBtn('cross','讯问高振海'):'')+'</nav>';
}
function summary(){
  const s=state();
  return '<details open><summary>随卷补录　/　仅随对应意见移交</summary>'+
    (hasCase(0)?'<p>'+facts.hit+(s.echo?facts.last:'盲区内的呼救未复核。')+'</p>':'')+
    (s.phone?'<p>'+facts[contacts[s.phone][5]]+(s.motive?' 高振海承认想借假预言让举报失去信用。':'')+'</p>':keyBtn('phone','还有一席公证回电'))+
    '<nav>'+keyBtn('hub','回现场补查')+(s.hit&&!s.echo?keyBtn(s.sleeve?'echo':'cross','再问五秒盲区'):'')+'</nav></details>';
}
// Each optional on-air correction depends on a filed finding, not just a collected lead.
function options(){
  const s=state(),list=[['family','留给陈素芬','只播经核实的更正与家属原声。']];
  if(hasCase(0)&&s.line)list.push(['radio','沈默公开试音原委','播出记录证明“预言”是试音。我把举报信转给了陆建军，也把这件事拖了六年。']);
  if(hasCase(1))list.push(['page','读出那三个字','“淡一点。”宋明远评价的是那碗汤。请签过名的四十三位职工来取试餐表复本。']);
  if(hasCase(3)&&files().consent)list.push(['girl','由她自己更正','“我是自己喊到人的。”经本人审定，只播这一句。']);
  return list;
}
function broadcast(){
  const list=options(),s=state();
  return '<details open><summary>播出单　/　最后半分钟留给谁</summary><p>已核实的更正照常播出。结尾只能放下一段补充，不播出塔顶求救的原声。</p>'+
    '<div class="stack8">'+list.map(([id,title])=>choose('air:'+id,title,(s.air||'family')===id)).join('')+'</div>'+
    '<p>'+((list.find(([id])=>id===s.air)||list[0])[2])+'</p></details>';
}
function broadcastResult(){
  const id=state().air;
  if(!run.public)return '';
  const note={
    radio:'第二天，沈默走进总控室，把旧试音带的标签翻了过来。“作废”下面，他补签了自己的名字。',
    page:'清早，食堂门口排起一条队。工人先把第一页翻过来看，再拿笔签领自己的复印件。',
    girl:'节目结束前，电台留了半分钟。那句更正念完只用了三秒。剩下的时间，谁也没有替她解释。'
  }[id];
  return note&&options().some(([k])=>k===id)?'<p>'+note+'</p>':'';
}
function finish(){
  if(!run.public)return speak(200);
  speak(198);
  if(voice)voice.onended=()=>{
    if(voice?.ended&&!muted){
      effect(390,2.1,0,.035);effect(510,2.4,.08,.028);
      speak(199);
    }
  };
}
function after(){
  const s=state();
  let text=broadcastResult();
  if(hasCase(0)&&run.joined)text+='<h2>老宋为什么上塔</h2><p>经侦和水塔组第一次把两本笔录放在一起。高振海补了一句。“我约他上去谈。车间人多，我只想让他把这张纸给我。”</p><p>那时，孙德明刚替姐夫高振海办了宏达。按闲置危仓受让西仓，地价能压到最低。只要二号机仍在出货，宋明远手里那张纸就足以让交易停下来。</p>';
  if(hasCase(0))text+=s.echo?'<p>陈素芬把录音听到第十四秒。回执上添了两行。老宋呼救时还活着。高振海当时要他交出单子。她把写着“独自失足”的旧通知退回了窗口。</p>':'<p>陈素芬问，他最后有没有喊过人。你只能把画面停在水箱前。</p>';
  if(s.phone==='lu')text+=hasCase(0)&&s.motive?'<h2>一通原本要落空的预言</h2><p>高振海承认让陆建军把试音播出去。他原想等大家白跑一趟，再把举报信当成另一场恶作剧。那晚，保安真的找到了人。换播指令和口供一起进了水塔卷。</p>':'<p>试播存根留档。换播的动机还没有录进口供。</p>';
  if(s.phone==='zhou')text+=hasCase(3)?'<h2>第三个信封</h2><p>周磊认出了收条。许明拿着新回执走出报社。孙德明被传唤核对代笔费，谁指使拘禁仍须另查。</p>':'<p>三百元收条尚未与许明案并卷。</p>';
  if(s.phone==='qin')text+=s.line?'<h2>六年的布告</h2><p>厂里撤销了擅开照明的处分。保安拎着浆糊桶，陪阿芹把更正贴回原处。她自己选了最上一行。</p>':'<p>电表联收下了，保安等着当晚的时间复核，好去陪她申诉。</p>';
  else if(run.files[4]?.nine)text+='<p>'+({name:'阿芹把补薪收条缝进袖套。',together:'保安还留着阿芹送的袖套。',lamp:'灯亮过的六分钟留在值班簿上。',open:'那九分钟仍有空白。'}[run.files[4].nine]||'泵房旧卷仍在。')+'</p>';
  if(run.public)text+=quote(199,'陈素芬 · 留下的尾声');
  return text+'<nav>'+replay(run.public?198:200)+'</nav>';
}
function act(code){
  // Keep the working area in view while changing one item on small screens.
  const y=window.scrollY;
  const focused=document.activeElement?.dataset.e;
  const keep=['track','clear','slot','put','show','limit','ask8','frame','pin','mode','air'].includes(code.split(':')[0]);
  const result=dispatch(code);
  if(keep){
    window.scrollTo(0,y);
    if(focused===code)story.querySelector('[data-e="'+code+'"]')?.focus({preventScroll:true});
  }
  return result;
}
function dispatch(code){
  const s=state(),[op,k]=code.split(':'),i=Number(k);
  if(!s)return;
  if(op==='play')return speak(i);
  effect();
  switch(op){
    case 'hub':return hub();
    case 'family':return family();
    case 'air':s.air=k;save();return studio();
    case 'memo':return memo();
    case 'mode':s.free=!s.free;return hub();
    case 'help':return go('office','<section><h2>调查提示</h2>'+[
      ['水塔卷','依次圈出第二幅的正脸、第三幅的接触点、第四幅的水箱。把黄点移到转角。先拿正脸让高振海改口，再问距离。'],
      ['录音藏在哪里','问他拉过谁。对讲机钟快七秒。要查换播动机，复核电台记录后用陆建军的回电追问高振海。'],
      ['没有旧卷','先走完水塔、电台、钱与签名、两起冒名，再让三组外勤补试餐留底、换页签批、银行回单。交接簿内逐项签署，在校样里继续追查宏达。']
    ].map(([a,b])=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>').join('')+'<nav>'+home()+'</nav></section>');
    case 'film':return film();
    case 'frame':s.frame=i;return film();
    case 'pin':toggle(s.pins,k);return film();
    case 'sight':return sight();
    case 'limit':s.limit=i;return sight();
    case 'secure':return secure();
    case 'timeline':return timeline();
    case 'track':toggle(s.tracks,i);return timeline(false);
    case 'clear':s.tracks=[];return timeline(false);
    case 'sync':return sync();
    case 'cross':return cross();
    case 'show':return exhibit(k);
    case 'listen':
      if(muted)return tell('请在右上角开启声音，或展开完整转写。');
      if(!tape.paused)return tape.pause();
      stop();return tape.play().catch(()=>tell('录音无法加载，可以查看完整转写。'));
    case 'back2':tape.currentTime=Math.max(0,tape.currentTime-2);return;
    case 'echo':return echo();
    case 'ask8':s.ask8=i;return echo(false);
    case 'echoCheck':return echoCheck();
    case 'posts':case 'fund':s.board=op;return match(op,true);
    case 'slot':s[s.board+'Slot']=i;return match(s.board);
    case 'put':{
      const map=s[s.board+'Map'],j=s[s.board+'Slot'];
      map[j]=i;s[s.board+'Slot']=(j+1)%boards[s.board].slots.length;return match(s.board);
    }
    case 'verify':return verify();
    case 'phone':return phone();
    case 'call':return phone(k);
    case 'dial':
      if(!s.phone){s.phone=k;give(contacts[k][5]);effect(440,.3);effect(554,.3,.2)}
      return phone();
  }
}
return {intro,hub,create,act,onShow,soundButton,speak,valid,requirements,summary,after,keyBtn,broadcast,finish};
})();

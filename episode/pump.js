'use strict';
const $=id=>document.getElementById(id),stage=$('stage'),layer=$('layer');
const key='qj.episode5.v1';
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const prior=[1,2,3,4].map(n=>load('qj.episode'+n+'.v1'));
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
function hush(){stopDeck();if(voice){voice.pause();voice=null}}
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
  [voice,score,rain,...deck].forEach(a=>{if(a)a.muted=muted});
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
function panel(title,content,sub='清江　/　7 月 22 日'){
  clearPanel();stage.inert=true;
  layer.innerHTML='<section class="panel"><div class="row spread top"><div><div class="tag">'+sub+'</div><h2>'+title+'</h2></div>'+btn('收起 ×','back','mini')+'</div>'+content+'<div id="clue" role="status"></div></section>';
}
function tell(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function talk(img,label,n,actions,aside=''){
  show('story',img,'<div class="desk"><div class="tag">'+label+'</div><p class="lead">'+lines[n]+'</p>'+aside+'<nav>'+actions+btn('重听','read:'+n,'mini')+'</nav></div>');
  read(n);
}
const lines={
  "101": "小满，开门。妈忘带钥匙了。",
  "102": "那句话，他们让我说了三遍。机器停了，我还听见一个男人，在叫大家去吃饭。",
  "103": "这里是清江人民广播电台。",
  "104": "八月十二号，红梅厂，夜班试菜。请各位师傅，在第二页签名。",
  "105": "我来取个文件，怎么就成了绑架？那串钥匙，我连见都没见过。",
  "106": "凌晨我一直在办公室。车进不去西边，那座桥早就封了。",
  "107": "那是我批的。老赵说库房漏水，要用两天。你看看，那张纸上写的是不是抢修？",
  "108": "你们早就知道那条路了？",
  "109": "我想拿回来的是林建国抄走的账。我让赵大勇带他们去那边等着。门，是我叫他锁的。",
  "110": "我没看见路。车停过一次。有人用一根铁棍，在窗玻璃上敲了两下。接着就是一大股桐油味。",
  "111": "我在那儿跑了二十年。机器能拆，运机子的路，谁舍得拆？去翻翻那本老的调度簿。",
  "112": "调度簿归我管。你们要找的那天，有个骑车的小伙子在拍照，晚报的。",
  "113": "我是许明。底片在我这儿。你们把脸遮住就行，别把墙上那几个字也遮了。",
  "114": "我只拍到了箱子。箱子里有没有带子，我真不知道。",
  "115": "你说过不登我的名字。别给我打马赛克，我书包上也有校徽。",
  "116": "这是我的声音。九八年我进的台，九九年我最后一次去厂里，就是那回试菜。",
  "117": "那天他嫌汤咸。走出去挺远了，非折回来，找人借了支笔。",
  "118": "老宋的字我认得。可他在厂里签过那么多字，你怎么知道，他当时同意的是什么？",
  "119": "你先拿人名问我，又拿钱问我。咱们一件一件来，行吗？",
  "120": "我听见他喊赵师傅的名字。他把车钥匙扔在桌上，说，带她回老地方。",
  "121": "你们找到的这个，是保卫科留下的半张。借用人签字的那一半，通常跟钥匙放在一块儿。",
  "122": "等一下。我明明，把这张纸，撕了。",
  "123": "师傅，你看后面。那块牌子底下的柜子，放的就是当年的事故卷。",
  "124": "后来我常常想。要是那天晚上，我真的开了门，会不会连那条帖子也没机会写了。",
  "125": "你要把这事写上去，就写清楚。钱是我经手的。谁让我把西仓添进去的，你去问当年签字的人。"
};

const deck=[101,104].map(n=>new Audio(n+'.mp3'));
function stopDeck(){deck.forEach(a=>a.pause())}
const info={
  post:['34 楼 · 财务科','7 月 17 日 00:26，财务科共用线路发出 34 楼。小满获救后说，自己曾从那儿被带回泵房。'],
  denial:['财务科 · 陈志强','自称整夜留在办公室，西桥已封，小车无法开到泵房。他否认见过钥匙。'],
  stub:['门房留底','00:12，借西泵房方头钥匙一串。经手栏缺失。'],
  order:['拼合的借用单','陈志强签批，赵大勇领用。用途写着“漏水抢修”。'],
  dry:['停水检修牌','7 月 10 日起拆管待换，泵体已排空。维修班长证实当夜没有派工。'],
  taps:['车窗上的敲击','小满回忆车停过一次，铁棍敲窗两下，接着闻到了桐油味。'],
  gate:['面包车进出簿','财务后门 00:28 放行，西泵房 00:40 落闸。白色面包车，尾号 17。乘员未记。'],
  road:['17 路调度簿','运机便道接旧磅房，夜间停车查验两分钟。磅房用铁杆敲窗两下，另一路只查通行证。'],
  weigh:['旧磅房 · 过磅联','00:31 进，00:33 放。尾号 17，车身白，侧窗有遮帘。值班员记下司机胸牌“水电班”。'],
  falseJob:['维修班长 · 签字','班长核实派工单号为空。赵大勇同意交出自己的中文寻呼机。'],
  pager:['寻呼台 · 双联记录','00:27 由财务 302 拨入，交代赵大勇把女孩送回泵房、门加锁。值夜人证实陈志强当时独自在外间使用这部电话。'],
  route:['十二分钟 · 实车复走','由财务后门经旧磅房和油棚到西泵房，西桥封闭仍能通行。乘车人身份不详。'],
  voice:['隔间传来的命令','小满在值夜人陪同下辨认出财务科陈志强的声音。他喊赵师傅，交代把她带回老地方。'],
  admit:['陈志强 · 补充笔录','承认指使赵大勇将三人关进泵房，索要林建国抄录的账目。'],
  tape:['402 · 开门磁带','赵大勇用磁带在门外冒充母亲。两夜敲门声完全相同，未按约定先响三声铃。'],
  meal:['宋明远 · 试餐券','1999 年 8 月 12 日，背面写“西仓二号机”。家属说他嫌汤咸，折返在纸上写了“淡一点”。'],
  track:['右轨 · 试菜通知','八月十二日夜班试菜。广播让工人在第二页签名。哪一年？'],
  date:['沈默 · 辨听','1999 年 8 月 12 日，沈默在厂里录了通知。试菜表的第二页有签名和意见栏。'],
  machine:['西仓 · 8614','1986 年出厂的二号机，1999 年仍在交货。2003 年同号重作新机入库，陈经手六笔共 180 万元安置款，经采购科目转入宏达贸易。'],
  cam:['移交联 · C-17','1999 年水塔梯口录像转入设备事故卷，借出后盒内空空。签收目录的人是吴桂兰。'],
  press:['许明的底片题注','旧物清运当日，西仓六号柜旁有只写着 C-17 的箱子。没有拍到箱内物品。'],
  trail:['旧事故卷 · 去向','吴桂兰确认，六号柜装过事故卷。清运单记有去向“南线寄存处”，缺收件人。'],
  sale:['西仓处置 · 附页','西仓用地处置意见书草稿，未盖章。第二页是职工同意名单。宋明远名字旁边有三个浅字。'],
  swap:['重合的签名页','试菜留底与处置附件上的名字、墨污和“淡一点”完全重合。签名页很可能被挪用。原件与换页人待查。']
};
function mark(...ids){for(const id of ids)s[id]=true;desk.pulse();save()}
const desk=createDesk({
  state:()=>s,save,stop:hush,notify:toast,muted:()=>muted,refresh:()=>room(s.place),
  cards:g=>Object.fromEntries(Object.entries(info).filter(([id])=>g[id])),
  events:[
    ['authorReport',g=>g.authorReport,'值夜人','外间那部电话','上次你把两个发帖人分开记了。我愿意再作一次证。请从调查台找吴桂兰调底联。'],
    ['intro',g=>g.started,'外勤小周','七月十七日的十二分钟','车到泵房时值班员在落闸。车从哪儿绕过去的？门房的簿子和林家人的回忆也许能对上。'],
    ['zhao',g=>g.falseJob,'水电班 · 赵大勇','传呼机还在工具袋里','那天好多人呼我。你们要查，去西门看屏幕，我没删。'],
    ['ask',g=>g.order||g.route,'小满母亲','她记得有人在隔间外说话','如果能保密，孩子愿意再谈谈。请从调查台回访她。'],
    ['right',g=>g.track,'电台 · 留言','四年前的播音员可以回电','把录到的底声放给沈默听。他想问一句，宋师傅那张饭票还在吗？'],
    ['west',g=>g.sale,'复印室','西仓同意书只有第二页是复印件','原件谁也没见过。如果有同日的纸张，试试在透光台核对笔迹。'],
    ['six',g=>g.press,'吴桂兰','六号柜挪了地方','我找到了清运单。把记者的题注和旧卷号放在一起，我帮你查。']
  ],
  link(g,has,a,b,rel){
    const pair=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
    if(pair('gate','road')&&rel==='印证'){g.weigh=true;return '调度员调出同一车牌的过磅联，时间能与两道门对上。'}
    if(pair('cam','press')&&rel==='印证'){g.trail=true;return info.trail[1]}
    if(pair('order','dry')&&rel==='矛盾'){g.falseJob=true;return '维修班长愿意签字，陈志强的抢修理由出现破绽。'}
    if(pair('track','meal')&&rel==='印证'){g.date=true;return '沈默从节目册查到日期。食堂已调出试菜留底，去透光台叠印。'}
    if(pair('route','denial')&&rel==='矛盾')return '车确实能进，谁坐过车还不能确定。听听陈志强怎么解释。';
    if(pair('machine','sale'))return '西仓有机器在生产，职工又签了字同意处置。签名有可能来自别处吗？';
  },
  people(g){
    const q=(label,n,flags={})=>[label,lines[n],n,flags];
    return [
      {id:'lin',name:'小满',caption:'家属陪同 · 保密回访',greeting:g.protect?'“你还记得。好，那我接着说。”':lines[115],choices:[
        q('只问她记得路上有什么',110,{taps:true}),
        q('承诺隐去姓名、校徽和网名',124,{protect:true}),
        ...(g.protect?[q('隔着玻璃听见谁在说话？请她单独辨听',120,{voice:true})]:[])]},
      {id:'yu',name:'余师傅',caption:'17 路 · 退休司机',greeting:'“你还在跑西仓那条线啊？”',choices:[q('查一下封桥后的行车办法',111,{road:true}),q('认得处置表上的签名吗？',118,{sale:true})]},
      {id:'wu',name:'吴桂兰',caption:'红梅厂 · 档案室',greeting:'“有的纸是按人存，有的纸是按机器存。”',choices:[...(g.authorReport?[['凭上集的两份回帖笔录，请值夜人核对寻呼台底联','“那时外间只有陈志强。我记得他按完号码，把听筒搁在桌上等回音。”寻呼台已补送双联记录。',0,{pager:true}]]:[]),q('问钥匙借条的另一半',121,{stub:true}),q('谁来拍过清仓？',112,{cam:true}),...(g.press?[q('核对六号柜的用途',123,{cam:true,trail:true})]:[])]},
      {id:'wife',name:'陈素芬',caption:'宋明远家属',greeting:'“今年还给他留着那支笔。”',choices:[q('那天他在食堂写了什么？',117,{meal:true})]},
      ...(g.track?[{id:'radio',name:'沈默',caption:'原电台主播',greeting:lines[103],choices:[q('播放分离的底声，请他确认年份',116,{date:true})]}]:[]),
      {id:'xu',name:'许明',caption:'清江晚报 · 摄影记者',greeting:lines[113],choices:[q('亲眼见过录像带吗？',114,{press:true})]}
    ];
  }
});
function cover(){
  show('cover','pump','<div class="cover"><div><div class="tag">卷宗 02　 /　 第五集</div><h1>水泵房</h1>'+
    '<p>林家三人获救的第五天。<br>母亲打来电话，问能不能再听一遍<br>那盒骗女儿开门的磁带。</p><nav>'+
    btn(s.done?'重看片尾':s.started?'继续调查':'接起电话',s.done?'end':s.started?'back':'start','primary')+
    (s.started?btn('重开本集','reset'):'')+'</nav><div class="previous">'+
    ['index','night','door','reply','missing','sign'].map((url,i)=>'<a class="mini" href="'+url+'.html">第'+'一二三四六七'[i]+'集</a>').join('')+
    '</div><small>可独立游玩　·　'+(prior.some(g=>g.done)?'已找到前集卷宗':'可在刑侦科补调旧卷')+'</small></div></div>');
}
function start(){
  const [a,b,c,d]=prior.map(v=>v.done?{...v,...v.handover}:{});
  s={started:true,post:true,denial:true,place:'pump',visits:[],path:['f'],mask:[],offset:0,part:0,mix:50,
    meal:!!a.ticket,cam:!!(b.receipt||a.lead17||d.oldCam),road:!!(b.done&&['protect','both'].includes(b.plan)),
    filedReport:d.result||'none',machine:d.result==='full',authorReport:['authors','full'].includes(d.result),tape:!!(c.admit||d.doorTape),protect:!!(c.private||d.protect),
    stub:!!d.keyTag};
  mark();
  talk('bed','7 月 22 日　/　林小满的母亲',102,btn('去泵房取证','pump','primary')+btn('先听陈志强的说法','opening'),
    '<small>林家三口在旧泵房地下室获救。电工赵大勇承认放过录音，财务科的陈志强却说自己只在办公室打过电话。</small>');
}
const places={
  pump:['老泵房',[[19,46,'检修牌','dry'],[51,32,'钥匙钩','paper'],[79,72,'录音机','tape']]],
  yard:['西门岗亭',[[16,57,'放行簿','gate'],[49,42,'实车复走','map'],[79,67,'调度簿','road'],[74,29,'工具袋','beeper']]],
  lab:['技术室',[[17,53,'分轨监听','mix'],[51,68,'透光台','light'],[81,48,'事故卷','cam']]],
  office:['刑侦科',[[14,57,'回访','people'],[36,69,'历年卷宗','files'],[63,48,'通话质证','cross'],[84,63,'晚报清样','proof']]]
};
function room(k){
  if(!places[k])k='pump';
  s.place=k;save();
  const [name,points]=places[k];
  const goal=s.admit?'结案，或追查签名页与事故卷':s.keyBreak&&s.carBreak?'谁让赵大勇锁门？':'西桥封了，车是怎么进去的？';
  show('loc',k,'<header><strong class="serif">'+name+'</strong><small>7 月 22 日　黄昏</small></header><div class="interact">'+
    points.map(([x,y,l,a])=>'<button data-q="'+a+'" class="pin '+(s.visits.includes(a)?'seen':'')+'" style="left:'+x+'%;top:'+y+'%"><span>'+l+'</span></button>').join('')+
    '</div><footer><span>'+goal+'</span><nav>'+btn('去往…','travel','')+btn('质证','cross','')+desk.launch()+btn('案情','brief','')+btn(s.admit?'结案':'提示',s.admit?'report':'help','primary')+'</nav></footer>');
}
function travel(){
  const notes=['检修牌、残纸与磁带','行车簿、路线复走','分轨监听、文件叠印','往年卷宗、证人、晚报'];
  panel('去往何处？','<div class="options">'+Object.keys(places).map((k,i)=>btn(places[k][0]+'　 /　 '+notes[i],k)).join('')+'</div>');
}
function files(){
  panel('调阅原卷','<div class="options">'+[['01　电台与水塔','meal'],['02　西仓交验联 × 04　采购回单','machine'],['02　消失的录像','cam'],['03　门外的声音','tape'],['04　借用登记','stub'],['西仓　/　处置表','sale']].map(([l,id])=>btn(l+'　'+(s[id]?'已归档':''),'doc:'+id)).join('')+'</div>');
}
function doc(id){
  mark(id);
  const extras={order:btn('向陈志强出示','cross'),track:btn('去透光台','light'),pager:btn('查问锁门指令','cross'),machine:btn('核实经手人','cross')};
  panel(info[id][0],'<div class="paper">'+info[id][1]+'</div><nav>'+(extras[id]||'')+btn('历年卷宗','files')+btn('回访','people')+
    ({stub:btn('拼接残纸','paper'),tape:btn('送技术室分轨','mix'),sale:btn('去透光台','light'),gate:btn('试走','map'),road:btn('试走','map')}[id]||'')+'</nav>');
}


const scraps=[['北排 · 巡检','刘　平','孙建民',-9],['漏水抢修','赵大勇','陈志强',4],['换灯泡','赵大勇','方有财',-2]];
function paper(){
  mark('stub');
  panel('钥匙钩下的三张碎纸','<small>把借用联移到门房留底右侧。核对撕口、横线和骑缝章。</small>'+
    '<svg class="tear" viewBox="0 0 600 252" id="slip"></svg><div class="row spread">'+
    scraps.map((r,i)=>btn('残片 '+'甲乙丙'[i],'part:'+i,s.part===i?'chosen':'tile')).join('')+
    '</div><label class="scale">上下平移<input id="offset" type="range" min="-8" max="8" value="'+s.offset+'"><output id="delta"></output></label>'+
    btn('固定，核对原件','seal','primary')+' '+btn('问档案员','people'));
  sketch();
}
function sketch(){
  const [reason,who,sign,d]=scraps[s.part],shift=6*(s.offset+d);
  const cut='M300 42l-8 21 17 18 -12 24 6 13 -17 16 20 26 -9 18 10 19 -7 13';
  const other=s.part===1?cut:cut.replace('17 18','25 18').replace('-17 16','-8 16');
  const stamp='<circle cx="300" cy="128" r="50" fill="none" stroke="#a43d27" stroke-width="4"/><text x="288" y="136" fill="#a43d27">★</text>';
  $('slip').innerHTML='<defs><clipPath id="half"><path d="'+cut+'H28V42Z"/></clipPath><clipPath id="rest"><path d="'+other+'H570V42Z"/></clipPath></defs>'+
    [0,1].map(i=>'<g transform="translate(0 '+(i?shift:0)+')"><g clip-path="url(#'+(i?'rest':'half')+')"><rect x="25" y="40" width="550" height="180" fill="'+(i?'#e3d7b8':'#e2cfa8')+'"/>'+
    '<path d="M40 95H565M40 150H565" stroke="#836c4d"/>'+stamp+
    (i?'<text x="366" y="80">'+reason+'</text><text x="366" y="135">领用　'+who+'</text><text x="366" y="189">签批　'+sign+'</text>':
    '<text x="50" y="80">西泵房　方头</text><text x="50" y="135">07.17　00:12</text><text x="50" y="189">保卫科留底</text>')+'</g></g>').join('');
  $('delta').textContent=s.offset+' 格';
}
const nodes={f:[62,146,'财务'],w:[212,43,'西桥'],b:[224,146,'磅房'],r:[220,254,'门岗'],t:[392,146,'油棚'],p:[541,146,'泵房']};
const edges=[['f','w',3],['w','p',2],['f','b',3],['b','t',4],['f','r',5],['r','t',4],['t','p',3],['r','p',4]];
function adjacent(a,b){return edges.find(([x,y])=>x===a&&y===b||x===b&&y===a)}
function map(){
  const path=s.path;
  let mins=0;
  for(let i=1;i<path.length;i++)mins+=adjacent(path[i-1],path[i])[2]+(path[i]==='b'?2:0);
  const graph=edges.map(([a,b,n])=>{
    const [x,y]=nodes[a],[u,v]=nodes[b],lit=path.some((k,i)=>i&&adjacent(path[i-1],k)===adjacent(a,b));
    return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+(a==='w'?'#bf6950':lit?'#efc578':'#638185')+'" stroke-width="5"/><text x="'+((x+u)/2)+'" y="'+((y+v)/2-10)+'">'+n+'</text>';
  }).join('');
  panel('复走　/　尾号 17','<small>从财务后门点选相邻路口。数字为车程（分），磅房另停 2 分。西桥封闭，门岗直达泵房的小径只许步行。</small>'+
    '<div class="roadmap"><svg viewBox="0 0 600 300">'+graph+'</svg>'+
    Object.entries(nodes).map(([k,[x,y,l]])=>'<button class="'+(path.includes(k)?'lit':'')+'" data-q="node:'+k+'" style="left:'+x/6+'%;top:'+y/3+'%">'+l+'</button>').join('')+'</div>'+
    '<div class="row spread"><strong>00:28　→　00:'+(28+mins)+'　 /　 '+mins+' 分</strong>'+btn('退一步','undo','mini')+btn('清空','clear','mini')+btn('派车验证','drive','primary')+'</div>'+
    '<p>'+(s.gate?info.gate[1]:'出发时间由门卫口述，终点请调阅放行簿。')+'<br>'+(s.weigh?info.weigh[1]:s.taps?info.taps[1]:'问小满，或在证据墙用放行簿和调度簿相互印证。')+'</p><nav>'+
    btn('放行簿','gate')+btn('调度簿','road')+btn('回访','people')+'</nav>');
}
function drive(){
  if(s.path.at(-1)!=='p')return tell('还没到泵房。');
  if(s.path.includes('w'))return tell('封桥告示还在，司机只好倒车。');
  if(s.path.at(-2)==='r')return tell('石墩之间只够过一个人。');
  if(!s.gate)return tell('翻一下放行簿，核对两头的时间。');
  if(!s.taps&&!s.weigh)return tell('两条路都能在十二分钟内抵达。问乘车人，或在证据墙交叉核对两本簿子。');
  if(!s.path.includes('b'))return tell(s.weigh?'绕开了有这辆车记录的磅房。':'时间正好，门岗却从来不敲车窗。核对调度簿与小满的回忆。');
  mark('route');sound(680,.17);sound(680,.17,.38);
  if(!s.taps)return panel('实车复走　/　00:40','<div class="paper">'+info.weigh[1]+'<hr>'+info.route[1]+'</div>'+btn('用路线质证','cross','primary'));
  talk('ride','00:40　/　外勤复走记录 · 小满的回忆',110,btn('用路线质证','cross','primary')+btn('返回','back'),'<small>'+info.route[1]+'</small>');
}
function mix(){
  mark('tape');
  panel('双轨监听　/　开门','<small>左轨有新录音，右轨有残声。边听边推平衡杆，分开两段话。静音时可阅读下方辨听稿。</small>'+
    '<div class="recorder"><div id="vu"></div><label class="scale">L<input type="range" id="balance" min="0" max="100" value="'+s.mix+'">R</label><div id="transcript"></div></div>'+
    '<nav>'+btn('▶ 从头监听','listen')+btn('Ⅱ 暂停','stop')+btn('提取底声','extract','primary')+'</nav>');
  balance();
}
function balance(){
  const v=s.mix/100;
  deck[0].volume=1-v;deck[1].volume=v;
  $('vu').innerHTML=[1-v,v].map(n=>'<div><i style="width:'+n*100+'%"></i></div>').join('');
  $('transcript').innerHTML='L　'+(v<.18?lines[101]:v>.8?'···':'小满…妈…钥匙…')+'<br>R　'+(v>.82?lines[104]:v<.2?'···':'…夜班…第…签名…');
}
function light(){
  mark('sale');
  if(!s.meal||!s.date)return panel('处置卷　/　第二页','<div class="paper">红梅厂西仓用地处置意见书（草案）　·　附件 2<br>同意人　宋明远　　吕平　　李琴<br>　　　　　淡……点</div><p>档案室需要活动凭据和录音日期，才能查到另一张签名表。</p><nav>'+
    btn(s.meal?'已找到试餐券':'调家属遗物','doc:meal')+btn(s.track?'请沈默辨听':'查开门磁带',s.track?'people':'mix')+'</nav>');
  s.overlay??=0;
  panel('比对第二页','<small>上层为食堂复写联。移动薄纸，把三个名字与处置卷对齐，观察墨污。</small>'+
    '<svg class="tear" viewBox="0 0 600 252" id="forms"></svg>'+
    '<label class="scale">平移<input type="range" id="overlay" min="-10" max="10" value="'+s.overlay+'">横向</label>'+
    '<nav>'+btn('认定宋明远同意处置','verify:yes')+btn('申请核查签名页来源','verify:check','primary')+'</nav>');
  overlay();
}
function overlay(){
  $('forms').innerHTML='<rect width="600" height="252" fill="#e9d7ab"/><text x="42" y="39">西仓处置　/　同意名单</text><text x="288" y="232" fill="#954438">夜班试菜　/　意见表</text>'+
    [0,1].map(i=>'<g transform="translate('+(i?(s.overlay+6)*6:0)+' 0)" fill="'+(i?'#9e392f':'#153751')+'" opacity=".8"><text x="79" y="122">宋明远　　　吕平　　　李琴</text><text x="62" y="161" opacity="'+(i?1:.32)+'">淡一点</text><circle cx="238" cy="143" r="7"/><circle cx="246" cy="131" r="3"/></g>').join('');
}


function beeper(){
  if(!s.falseJob)return panel('水电班工具袋','<p>赵大勇把寻呼机攥得很紧。</p><blockquote>“你说我干的是私活，维修班长肯签字吗？单子你拿去，自己跟泵上的牌子对！”</blockquote><p>可以到调查台比较借用单和检修牌。</p>'+btn('回泵房','pump'));
  const messages=[['00:19','302　锁好门，拿上钥匙。'],['00:27','302　小姑娘送回泵房。门外加锁，等账送到。'],['00:36','306　家属院门锁已换，请取回执。']];
  panel('赵大勇的寻呼机','<small>在小满发帖之后、面包车开出之前，谁呼过他？选一条查寻呼台原始来电。</small>'+
    '<div class="pager">'+messages.map(([t,m],i)=>btn(t+'　'+m,'trace:'+i)).join('')+'</div>'+
    '<p>'+info.post[1]+'</p><p>'+(s.gate?info.gate[1]:'车辆出发时刻可以去查放行簿。')+'</p>'+btn('查放行簿','gate'));
}
function trace(i){
  if(i!==1)return tell(i===0?'此时小满还在财务科。锁的是哪扇门？':'这时车已经开走。');
  panel('查分机　/　两张旧号簿','<div class="paper">清江寻呼台　7 月 17 日　00:27<br>主叫端　红梅厂总机转 302<hr>1999 年　厂办转接台 302<br>2001 年改号　厂办 310　财务科外间 302<br>2003 年增机　财务科隔间 306</div><p>去哪里核实通话人？</p><nav>'+
    btn('厂办','extension:old')+btn('财务科隔间','extension:inner')+btn('财务科外间','extension:outer')+'</nav>');
}
const claims=[
  ['“那串钥匙，我连见都没见过。”',105,'order','keyBreak',107],
  ['“西桥封了。车进不去西边。”',106,'route','carBreak',108],
  ['“我没让赵大勇把人送去泵房，更没叫他锁门。”',0,'voice','admit',109],
  ['“采购上的事，你去问库房。”',0,'machine','money',125]
];
function cross(){
  panel('陈志强　/　电话笔录','<p>挑一句原话，再从已取证的材料中提出质疑。可先挂断去调查。</p><div class="options">'+
    claims.map(([l,n,id,flag],i)=>btn((s[flag]?'已补录　':'')+l,'claim:'+i)).join('')+'</div><p>'+
    (s.admit?'已经取得锁门指令的供述。':'“他一会儿说没见过钥匙，一会儿又说桥过不去。”')+'</p><nav>'+btn('回访其他人','people')+btn('去往现场','travel')+(s.admit?btn('整理笔录','report','primary'):'')+'</nav>');
}
function claim(i){
  const [l,n,id,flag,reply]=claims[i];
  if(s[flag])return answer(reply);
  const list=Object.keys(info).filter(k=>s[k]&&k!=='denial'&&k!=='admit');
  panel('向哪句话出示证据？','<blockquote>'+l+'</blockquote><div class="choices">'+list.map(k=>btn(info[k][0],'show:'+i+':'+k)).join('')+'</div><p>'+btn('换一句','cross','mini')+'</p>');
  if(n)read(n);
}
function answer(n){
  talk('accounts','电话记录　/　陈志强 · 补充陈述',n,btn('接着问','cross','primary')+btn('挂断','back')+(s.admit?btn('整理笔录','report'):''),
    '<small>'+({107:'他改口承认批过钥匙。即便是假的维修单，也不能单凭它认定他下过命令。',108:'他收回了“车进不去”的说法。谁坐在车里，仍然未知。',109:'办案员复读笔录。电话那头传来很长的一声叹息。',125:'采购卷封底有张西仓用地处置草案。可以拿去技术室叠印。'})[n]+'</small>');
}
function challenge(i,k){
  const [, ,proof,flag,reply]=claims[i];
  if(k!==proof&&!(i===2&&k==='pager')){
    const objections={stub:'“留底上哪里有我的名字？”',dry:'“没修成，跟我叫人关门，是一回事吗？”',route:'“路能走，就说明我坐了车？”',order:'“批个条子，就能证明我让他关人？”',voice:'“她说听到我喊人。你问的又是哪一件事？”',gate:'“光有车牌，你开一趟给我看看。”',post:'“发帖的时候她还在办公室。那之后呢？”'};
    read(119);tell(objections[k]||'“这张跟你问的事有什么关系？” 换一份材料，或质疑另一句话。');return;
  }
  if(i===2&&!(s.keyBreak&&s.carBreak)){
    return tell(s.keyBreak?'“我说的老地方是厂医室。西桥都封了，车怎么进去？”':'“老地方？谁都能这么说。你先查清楚，谁拿的钥匙。”');
  }
  if(i===2)s.basis=k;
  mark(flag);
  if(i===3)mark('sale');
  if(i===0)return talk('accounts','电话记录　/　纸张摩擦声',122,btn('让他读用途栏','claim:0','primary'));
  answer(reply);
}
const pieces=['林小满','清江三中校徽','夏夜听风 · 34 楼','西仓六号柜 · C-17','8614 号车床'];
function proof(){
  mark('press');
  const cut=i=>btn(s.mask.includes(i)?'█'.repeat(i===2?6:4):pieces[i],'cut:'+i,s.mask.includes(i)?'cut':'print');
  panel('清江晚报　/　内审清样','<small>点按可遮盖或恢复。隐去所有能辨认孩子的细节，留下可复核的物证。只在游戏内模拟交稿。</small>'+
    '<div class="news"><strong>清 江 晚 报</strong>　 七月二十二日　社会版<hr><h3>老厂清运现场出现事故卷箱号</h3>获救的学生 '+cut(0)+' 在家中与记者通话。记者调阅了她发出的求助帖 '+cut(2)+'。<p>现场图注　书包上可辨 '+cut(1)+'，墙边木箱旁有标牌 '+cut(3)+'。</p>另据采购记录，'+cut(4)+' 的入库日期有待复核。</div>'+
    '<nav>'+btn('请许明复核','review','primary')+btn('听小满的要求','read:115')+btn('核对题注','doc:press')+'</nav><small>'+lines[115]+'</small>');
}
function review(){
  if(![0,1,2].every(i=>s.mask.includes(i)))return tell('还有可能循线找到她。姓名、校服标志和可检索的帖子都要处理。');
  if(s.mask.includes(3)||s.mask.includes(4)){read(113);return tell(lines[113]+' 机器出厂号也留一下。')}
  mark('ready');read(114);tell('匿名稿已留存，结案时可选择提供给许明。'+lines[114]);
}
function brief(){
  const report=s.filedReport??prior[3].result;
  panel('林家失踪案　/　补充调查','<p>7 月 17 日，外勤剪断泵房外锁，林家三人从里面拉开了第二道门。小满说，父母一直在地下室，她被带到财务科辨认备份盘，随后又被送回。赵大勇说，他只是奉命行事。</p><p>'+
    (report==='full'?'回帖人笔录与六笔采购回单已附卷。':report==='authors'?'已核实 32 楼冒名、34 楼求救。采购回单需补调。':'上次未移交回帖人笔录。34 楼来自财务科共用线路，单凭地址不能认人。')+'</p>'+
    [['keyBreak','谁给赵大勇批了钥匙？'],['carBreak','封桥后车辆能否抵达？'],['admit','是谁下令锁门？'],['swap','选查 · 宋明远签的是什么？'],['trail','选查 · 旧录像卷流向何处？'],['ready','选查 · 怎么保护未成年人？']].map(([id,t])=>'<div class="boardline">'+(s[id]?'✓　':'○　')+t+'</div>').join('')+
    '<nav>'+btn('去往…','travel')+btn('提示','help')+btn('质证','cross')+(s.admit?btn('结案','report','primary'):'')+'</nav>');
}
function help(){
  const tips=[['钥匙','到老泵房看钥匙钩。先比较签批人，再对齐印章。乙片向上移四格。'],
    ['封桥','回访小满问乘车经历。去西门岗亭翻放行簿，走磅房和油棚。'],
    ['不打扰小满','在证据墙印证放行簿与调度簿，复走旧路。再用矛盾连接借用单和检修牌，去西门工具袋查寻呼记录，核对 2003 年的分机。'],
    ['锁门','先用借用单和复走结果分别质疑前两句。向小满承诺保密，再问隔间外的声音。拿辨听笔录质疑第三句。'],
    ['签名','开门磁带调到右端，提取底声。回访沈默与陈素芬，再到技术室透光台。重合后留意，签过名不能说明同意处置。'],
    ['清运','看刑侦科的晚报清样，把题注和事故卷做印证，或问吴桂兰。采购卷可在刑侦科补查。']];
  panel('值班笔记',tips.map(([title,t])=>'<details class="boardline"><summary>'+title+'</summary><p>'+t+'</p></details>').join(''));
}
function report(){
  if(!s.admit)return brief();
  panel('如何交卷？','<p>陈志强承认指使赵大勇锁门索账。'+(s.basis==='pager'?'指令来源由寻呼台与值夜人核实。':'小满的辨听记录单独密封。')+(s.falseJob?'维修班长另附书面证言。':'')+(s.money?'陈志强承认经手采购款。':'')+'</p><p>'+
    (s.swap?'处置卷的签名页有挪用嫌疑。':'签名页尚未核实。')+(s.trail?'已查到事故卷寄存方向。':'事故卷去向未明。')+'</p><p>选择内部移交会封存全部材料。若向晚报提供匿名稿，许明会沿公开的线索走访。原件与回访笔录始终留在案卷内。</p><div class="options">'+
    btn('只作内部移交','finish:private')+(s.ready&&s.machine?btn('另给许明一份匿名稿','finish:press'):btn(s.ready?'先核对采购记录':'先处理晚报清样',s.ready?'doc:machine':'proof'))+btn(s.nine?.result?'重读九分钟 · '+nineMinutes.outcomes[s.nine.result][0]:'补查旧案 · 消失的九分钟','nine')+btn('继续调查','back')+'</div>');
}
function finish(which){
  s.closedNine=s.nine?.result;s.closedMoney=!!s.money;
  s.public=which==='press';s.done=true;s.closedTrail=!!s.trail;s.closedSwap=!!s.swap;s.closedBasis=s.basis;
  s.result=s.swap&&s.trail?'both':s.swap?'page':s.trail?'box':'case';
  save();ending();
}
function ending(){
  show('end',s.public?'yard':'office','<div class="cover"><div class="closing"><div class="tag">第五集　 /　 完　　'+
    ({case:'锁门的人',page:'第二页',box:'空盒的去向',both:'西仓旧卷'})[s.result]+'</div><h2>“这回，门能从里面开了。”</h2>'+
    '<p>小满把一把新钥匙穿进鞋带，系在书包里面。<br>'+(s.closedBasis==='pager'?'两份笔录和一张寻呼记录对上了。小满不用再去辨认那个声音。':'赵大勇和陈志强的笔录，第一次说到同一扇门。')+'</p>'+
    (s.closedSwap?'<p>宋明远折回去写的三个字，跟着他的签名一起，出现在西仓用地处置草案上。陈素芬对着那行字看了很久。<br>“你看，他到哪儿都怕人家汤做咸了。”</p>':'')+
    (s.closedTrail?'<p>南线寄存处列入走访名单。箱里是否还有那盘录像，仍待核实。</p>':'')+
    (s.closedNine?'<p>九分钟　/　'+nineMinutes.outcomes[s.closedNine][0]+'<br>'+nineMinutes.outcomes[s.closedNine][1]+'</p>':'')+
    '<div class="tag">2004 年　/　清江晚报　寻人启事</div><p>'+(s.public?'许明凭匿名稿找到清运工。出发前他在个人主页留下一张云南的照片，照片里没有他。':'许明没等到稿件，独自沿着旧目录找了下去。他的个人主页停在一张云南的照片。')+
    '<br>“如果您见过本报记者许明，请与编辑部联系。”</p><nav>'+btn('继续第六集 →','missing','primary')+btn('重返现场','back')+btn('回到片名','home')+'</nav></div></div>');
  score.currentTime=0;score.play().catch(()=>{});
}


function act(id){
  const [action,k,v]=id.split(':');
  if(Object.hasOwn(places,action))return room(action);
  if(screen==='loc'&&places[s.place][1].some(p=>p[3]===action)&&!s.visits.includes(action)){s.visits.push(action);save()}
  switch(action){
    case 'missing':location.href='missing.html';break;
    case 'home':return cover();
    case 'start':return start();
    case 'opening':return talk('accounts','补充调查　 /　陈志强',105,btn('去泵房','pump')+btn('到西门','yard'));
    case 'back':return room(s.place);
    case 'end':return ending();
    case 'reset':if(confirm('只重开第五集，保留前四集存档。继续吗？'))start();break;
    case 'mute':muted=!muted;tools();try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}break;
    case 'full':return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>toast('请使用浏览器全屏键'));
    case 'menu':return panel('调查菜单','<div class="options">'+btn('继续','back')+btn('回片名','home')+btn('重开本集','reset')+'</div>');
    case 'read':return read(+k);
    case 'travel':return travel();
    case 'brief':return brief();
    case 'help':return help();
    case 'files':return files();
    case 'nine':clearPanel();return desk.open('nine');
    case 'people':clearPanel();return desk.open('people');
    case 'doc':return doc(k);
    case 'dry':case 'gate':case 'road':case 'tape':case 'cam':return doc(action);
    case 'paper':return paper();
    case 'part':s.part=+k;return paper();
    case 'seal':
      if(s.part!==1||s.offset!==-4)return tell('撕口或印章仍有错位。试试别的残片，留意横线。');
      return doc('order');
    case 'beeper':return beeper();
    case 'trace':return trace(+k);
    case 'extension':return k==='outer'?doc('pager'):tell('核对通话那一年的号码。旧电台卷的分机表已作废。');
    case 'map':return map();
    case 'undo':if(s.path.length>1)s.path.pop();save();return map();
    case 'clear':s.path=['f'];save();return map();
    case 'node':
      if(!adjacent(s.path.at(-1),k)||s.path.includes(k)||s.path.at(-1)==='p')return tell('选择相邻且未经过的路口，或退一步。');
      s.path.push(k);save();return map();
    case 'drive':return drive();
    case 'mix':return mix();
    case 'listen':hush();deck.forEach(a=>{a.currentTime=0;a.muted=muted;a.play().catch(()=>toast('可继续使用辨听稿'))});return;
    case 'stop':return stopDeck();
    case 'extract':if(s.mix<=82)return tell('仍有两个人声。把平衡杆推向旧录音一侧。');return doc('track');
    case 'light':return light();
    case 'verify':
      if(s.overlay!==-6)return tell('两个墨点尚未重合，不能比较。');
      if(k==='yes')return tell('意见栏里还有“淡一点”。这样的签名能代表同意处置吗？');
      return doc('swap');
    case 'cross':return cross();
    case 'claim':return claim(+k);
    case 'show':return challenge(+k,v);
    case 'proof':return proof();
    case 'cut':
      s.ready=false;s.mask=s.mask.includes(+k)?s.mask.filter(a=>a!==+k):[...s.mask,+k];return proof();
    case 'review':return review();
    case 'report':return report();
    case 'finish':return finish(k);
  }
}
document.addEventListener('input',e=>{
  const key=e.target.id;
  if(!['offset','balance','overlay'].includes(key))return;
  if($('clue'))$('clue').textContent='';
  s[key==='balance'?'mix':key]=+e.target.value;
  ({offset:sketch,balance,overlay})[key]();save();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-q]');if(!b)return;
  if(!ac&&window.AudioContext)ac=new AudioContext();
  sound();$('tip').className='';act(b.dataset.q);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.firstChild)room(s.place)});
cover();

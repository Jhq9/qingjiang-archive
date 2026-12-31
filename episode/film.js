'use strict';
const $=id=>document.getElementById(id),stage=$('stage'),layer=$('layer'),key='qj.episode1.v1';
let s={},muted=false,scene='',voice=null,ac,timer,ringTimer,tipTimer,review=[];
try{s=JSON.parse(localStorage.getItem(key))||{};muted=localStorage.getItem('qj.mute')==='yes'}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{toast('浏览器无法保存进度，请保持本页打开')}}
function toast(t){$('tip').textContent=t;$('tip').className='show';clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('tip').className='',3500)}
const rain=new Audio('rain.mp3'),score=new Audio('score.mp3');
rain.loop=true;rain.volume=.93;score.volume=.58;
function sound(){for(let a of [rain,score,voice])if(a)a.muted=muted;
$('tools').innerHTML=btn(muted?'开启声音':'声音 · 开','mute')+btn('全屏','full')+(scene==='office'||scene==='studio'?btn('菜单','menu'):'')}
function tone(f,d,v=.04,delay=0,end=f){
 if(!ac||muted)return;
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.00001,t+d);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)
}
function ring(){if(layer.innerHTML||scene!=='office'||s.call)return;
 for(let j of [0,.38])for(let i=0;i<6;i++){tone(935,.13,.046,j+i*.05);tone(1260,.11,.022,j+i*.05)}}
function hush(){clearInterval(timer);if(voice){voice.pause();voice.onended=null;voice=null}}
function say(id,done){hush();let a=voice=new Audio(id+'.mp3');a.muted=muted;a.onended=done||null;a.play().catch(()=>{if(a===voice)toast('声音未载入，可继续阅读字幕')});return a}
function clickFx(){tone(490,.065,.03,0,110);tone(220,.09,.026,.055,85)}
function btn(label,action,c=''){return '<button class="'+c+'" data-do="'+action+'">'+label+'</button>'}
function bg(n){$('set').style.backgroundImage='url("'+(n==='studio'?'../assets/case01_radio.jpg':n+'.jpg')+'")'}
function closePanel(){hush();layer.className='';layer.innerHTML='';if(['office','studio'].includes(scene))room(scene)}
function panel(title,body,tag='清江市公安局　/　刑侦科'){
 hush();layer.className='';layer.innerHTML='<div class="panel"><div class="row spread top"><div><div class="tag">'+tag+'</div><h2>'+title+'</h2></div>'+btn('收起 ×','close','mini')+'</div>'+body+'<div id="clue" role="status"></div></div>'
}
function clue(t){$('clue').textContent=t;$('clue').scrollIntoView({block:'nearest'})}
function setScene(n){scene=n;clearInterval(ringTimer);bg(n==='office'||n==='studio'?n:'tower');sound()}
function cover(){
 hush();rain.pause();score.pause();layer.innerHTML='';layer.className='';setScene('cover');
 stage.innerHTML='<div class="cover"><div><div class="tag">卷宗 01　 /　1999 · 清江</div><h1>清江档案</h1><h2>第一集　十分钟后</h2><nav>'+btn(s.done?'重看片尾':s.started?'继续调查':'开始调查',s.done?'ending':s.started?'resume':'start','primary')+(s.started?btn('从头开始','reset'):'')+'</nav><nav style="margin-top:12px">'+btn('第二集　消失的四十分钟 →','night','tile')+btn('第三集　门外是妈妈 →','door','tile')+btn('第四集　第34楼 →','reply','tile')+btn('第五集　水泵房 →','pump','tile')+btn('第六集　他在云南的第三天 →','missing','tile')+btn('第七集　签字的人 →','sign','tile')+btn('第八集 · 终章　请把这一页翻过来 →','finale','tile')+'</nav><small>建议佩戴耳机　 ·　 本机自动存档</small></div></div>'
}
const transcript=[
 [0,'沈默','这里是清江人民广播电台。《夜色清江》，我是沈默。喂？您好，请讲。'],
 [8.4,'陌生男人','沈老师，别挂。再过十分钟，你们去红梅厂水塔底下看看。'],
 [15.4,'环境声','〔远处响起持续约四秒的双音长鸣〕'],
 [18.7,'陌生男人','那儿，会有个死人。'],
 [21.8,'沈默','喂？这位听众？喂？']
];
function line(t){return transcript.filter(x=>x[0]<=t).at(-1)||transcript[0]}
function stamp(t){return '23:02:'+String(Math.floor(t)).padStart(2,'0')}
function start(){
 hush();layer.innerHTML='';layer.className='';
 s={started:true};save();rain.play().catch(()=>{});setScene('intro');
 stage.innerHTML='<div class="cinema"><header>1999 年 8 月 12 日　 /　 FM 98.5</header><div class="sub"><div class="tag" id="who"></div><div class="lead" id="words"></div>'+btn('跳过片头 ›','resume','mini')+'</div></div>';
 let a=say('air',()=>{hush();stage.innerHTML='<div class="cinema"><div class="sub"><h2>23:12</h2><p>红梅厂保安报警。水塔下发现一具男尸。</p>'+btn('两天后　·　刑侦科 ›','resume','primary')+'</div></div>'});
 timer=setInterval(()=>{let [_,name,words]=line(a.currentTime);$('who').textContent=stamp(a.currentTime)+'　'+name;$('words').textContent=words},100)
}
const facts={
 guard:['保安值班簿','23:03 听完广播离岗，23:12 报警。例行巡逻原定零点。'],
 listener:['听众来电','收录带录自江南。屋外没有铁路。'],
 death:['法医初检','宋明远约 22:15 至 22:35 死亡，枕部发现钝挫伤。'],
 ticket:['饭票背面','红梅厂，八月十二日。背面铅笔字“西仓二号机”。'],
 mark:['收录带 · 长鸣','节目 23:02 左右，一声持续约四秒的双音长鸣。'],
 duty:['门卫登记','22:35 沈默签退。陆建军 22:00 至 23:45 当班。'],
 log:['输出纸带','切换 071 · 23:00 至 23:30 输出 B 机，热线直通关闭。'],
 window:['弯道岗亭传真','20:15 T148 短鸣，22:22 K302 长鸣四秒，次日 00:48 普客短鸣两次。'],
 sync:['校时假设','长鸣与 K302 相合。录音可能比播出早约四十分钟。'],
 trial:['试音工作带','未剪母带与播出带有同一段话及长鸣，尾段沈默要求洗掉。'],
 video:['总控室录像','陆建军按下切换键。面板 070 → 071。画面没有时间码。'],
 admit:['陆建军的笔录','承认自己当晚切入预录带。试音稿从厂办送来，未见署名。']
};
function find(id){if(!s[id]){s[id]=true;station.pulse();save();tone(730,.42,.018);toast('已记入手册　·　'+facts[id][0])}}
function goal(){if(!s.call)return '值班室来电';if(s.proved===3&&missing())return '结案前，尚有材料待核实';if(!s.guard||!s.death)return '宋师傅当时还有救吗？';if(!s.sync)return '广播是几点录下的？';if(!s.admit)return '谁接管了那晚的播出？';if(!s.ticket)return '核对待归还的遗物';return '重建当晚经过'}
function pin(x,y,label,id,active=false){return '<button data-do="'+id+'" class="pin '+(active?'ring':'')+'" style="left:'+x+'%;top:'+y+'%"><span>'+label+'</span></button>'}
function room(n){
 hush();layer.innerHTML='';layer.className='';setScene(n);rain.play().catch(()=>{});
 let office=n==='office',mobile=innerWidth<innerHeight;
 let points=office?[[12,70,s.call?'座机':'接电话','phone',!s.call],[38,69,'遗物袋','bag'],[60,62,'初查卷','file'],[84,70,'录音机','tape']]:[[19,40,'门卫登记','duty'],[39,68,'总控台','log'],[73,27,'窗外铁路','window'],[73,78,'双卡机','trial'],[90,48,'陆建军','lu']];
 const pos=mobile?[[20,40],[73,50],[28,64],[76,72],[80,32]]:null;
 stage.innerHTML='<header><strong class="serif">'+(office?'刑侦科 · 办公室':'清江电台 · 播音室')+'</strong><small>1999 年 8 月 14 日　夜</small></header>'+points.map(([x,y,l,a,b],i)=>pin(...(pos?pos[i]:[x,y]),l,a,b)).join('')+
 '<footer><span>'+goal()+'</span><nav>'+btn(office?'前往电台 →':'← 回办公室',office?'studio':'office')+btn('手册 '+Object.keys(facts).filter(k=>s[k]).length,'book')+station.launch()+btn('推演','board')+btn('提示','hint')+'</nav></footer>';
 station.pulse();save();
 if(office&&!s.call){ring();ringTimer=setInterval(ring,3700)}
}
const calls={
 call:[5,'值班室 · 小周','我，值班室小周。前晚的带子在你桌上了。宋师傅爱人还在走廊坐着。她让我问问，要是听见广播就去，还救得回来吗？'],
 guard:[6,'红梅厂 · 保卫科','我就是听了广播才跑过去的呀！我那班，本来十二点才巡到水塔。'],
 listener:[7,'来电人 · 送交磁带的听众','带子是我在家录的。我家住江南，哪来的铁路？你问问台里吧。']
};
function phone(){
 if(!s.call)return call('call');
 panel('座机旁的便签','<div class="paper">8 月 14 日　小周留<br>厂里那位保安今晚还值班。录节目的听众也留了号。<hr>保卫科　6104　 /　 听众　8351</div><div class="options">'+btn('拨 6104　问保安为什么去水塔','guard')+btn('拨 8351　核对收录环境','listener')+btn('回听值班室留言','call')+'</div>')
}
function call(id){
 let [v,title,t]=calls[id];
 if(id==='call'){s.call=true;save()}else find(id);
 panel(title,'<blockquote>'+t+'</blockquote>'+(id==='guard'?'<div class="paper">补传值班簿<br>23:03　离岗去水塔<br>23:12　借泵房电话报警</div>':'')+btn('回听',id,'tile')+btn('挂断','close','primary'),'电话记录　/　'+(id==='call'?'内线':'市话'));
 say(v)
}
function bag(back=false){
 if(back)find('ticket');
 panel('宋明远的遗物','<small>封袋 0812 / 03　　红梅机械厂质检科</small><div class="paper ticket">'+(back?'<p>〔蓝色复写纸的印子〕</p><strong class="serif">西仓二号机</strong><p>铅笔字被雨水洇开了。</p>':'<strong class="red">红梅机械厂</strong><hr>夜班食堂　试餐券<br>一九九九年八月十二日')+'</div><div class="row spread">'+btn('翻到'+(back?'正面':'背面'),back?'bag':'flip','tile')+btn('查看初查卷','file')+'</div>')
}
function file(){
 find('death');
 panel('水塔坠亡案','<div class="paper"><h3>一九九九年八月十二日</h3>死者宋明远，48 岁。红梅厂质检科长。<hr>23:02　热线预告水塔将出现死者。<br>23:12　保安报警，尸体在水塔下。<br>23:30　节目结束，推测主播沈默此时离开。此后失联。<hr><span class="red">附页 · 8 月 14 日法医初检</span><br>推测死亡区间为当晚 22:15 至 22:35。枕部有钝挫伤，形成原因待查。</div>'+btn('回拨保卫科','guard','tile')+btn('检查遗物','bag'))
}
function tape(){
 panel('听众收录带','<div class="deck"><div class="reels" id="reels"><i></i><time id="time"></time><i></i></div><input id="seek" type="range" min="0" max="25" step=".1" aria-label="磁带位置" value="'+(s.pos||0)+'"><div class="row">'+btn('倒带 3 秒','rew','tile')+btn('▶ 播放','play','primary')+btn('快进 3 秒','fwd','tile')+btn('标记声音','mark','tile')+'</div></div><p id="caption"></p><small>用滑条或方向键定位。找一处能与当晚外部记录核对的声音。</small><p>'+btn('对照铁路记录','sync','tile')+'</p>','FM 98.5　/　A 面　·　23:02 节选');
 let a=voice=new Audio('air.mp3');a.muted=muted;
 $('seek').oninput=()=>seek(+$('seek').value);a.onloadedmetadata=()=>{if(a===voice)seek(+$('seek').value)};drawTape(+$('seek').value);
 timer=setInterval(()=>{if(!a.paused)drawTape(a.currentTime);else if(a.ended)drawTape(25)},75)
}
function drawTape(t){$('time').textContent=stamp(t);$('seek').value=t;$('caption').textContent=line(t).slice(1).join('　');$('reels').classList.toggle('playing',!voice.paused);layer.querySelector('[data-do=play]').textContent=voice.paused?'▶ 播放':'Ⅱ 暂停'}
function seek(t){voice.currentTime=Math.max(0,Math.min(25,t));drawTape(voice.currentTime)}
function sync(){
 if(!s.window||!s.mark)return toast(!s.mark?'先在收录带上标记一处声音。':'去电台看看，播音室的窗外有什么？');
 panel('把两只钟对上','<div class="paper">弯道岗亭 · 当夜全部通过记录<hr>T148　20:15　短鸣一次<br>K302　22:22　长鸣四秒<br>2516　00:48　短鸣两次</div>播出　23:02　 /　 四秒长鸣<p class="row spread">推算录制时间　<time id="when"></time></p><input type="range" id="delta" min="-180" max="120" value="'+(s.sync?-40:0)+'" aria-label="校准分钟差"><div class="row spread"><small>拖动时钟，方向键微调</small>'+btn('核对','verify','primary')+'</div>');
 $('delta').oninput=()=>{let t=(1382+Number($('delta').value))%1440;$('when').textContent=[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':')};$('delta').oninput()
}
function studioItem(id){
 if(id==='video')return surveillance();
 if(id==='trial'){
 if(!s.sync)return panel('双卡录音机','<div class="paper">工作母带借阅单<br>节目组按试音时段留底。请先核定录制时间，再申请调带。</div>'+btn('监听收录带','tape','tile')+btn('核对时钟','sync','tile'));
 find('trial');
 panel('试音母带 · 22:20 至 22:25','<div class="paper">22:22　“再过十分钟……”<br>〔四秒长鸣。与听众带的气口、底噪吻合。〕<hr>22:24　录音没有停。<br>沈默　这句还得录一遍。红梅厂是真地方，换个名吧。<br>陆　这条不用。你今天先走，我给你顶。<br>沈默　那你把它洗了啊。</div>'+btn('重听尾段','trial','tile')+btn('找陆建军','lu'),'工作带　/　未剪辑');
 say(8,()=>say(9,()=>say(10)));return
 }
 find(id);
 const data={
 duty:['门卫室 · 交接簿','沈默　21:30 入　22:35 签退<br>陆建军　22:00 入　23:45 签退<br>周洁　18:00 入　21:50 签退<hr>老刘补记　沈默走的时候没拿伞。陆工管总控，吃饭时偶尔找人顶班。',btn('询问陆建军','lu','tile')],
 log:['总控台 · 输出记录','序号　时间　　　输出源<br>070　22:30:00　新闻间<br>071　23:00:00　B 磁带机<br>072　23:30:00　夜间转播<hr>071 区间　热线直通关闭，话筒关闭。<br>交接提醒　面板右上角显示操作序号。',btn('调取机房录像','video','tile')],
 window:['窗外 · 铁路弯道','窗框合不严，轨道紧贴后墙。扳道员传来当晚的过车底簿。<hr>20:15　T148　短鸣一次<br>22:22　K302　长鸣四秒<br>00:48　2516　短鸣两次',btn('回听收录带','tape','tile')+btn('校对时刻','sync')]
 }[id];
 panel(data[0],'<div class="paper">'+data[1]+'</div>'+data[2],'清江人民广播电台　/　现场')
}
function dialog(wife,title,text,actions,audio){
 hush();layer.className='dialog';layer.innerHTML='<div class="portrait '+(wife?'wife':'')+'"></div><div class="speech"><div class="tag">'+(wife?'刑侦科　/　走廊':'电台　/　总控室')+'</div><h2>'+title+'</h2><blockquote>'+text+'</blockquote><div class="options">'+actions+'</div></div>';
 if(audio)say(audio,audio===15?()=>say(24):null)
}
function lu(topic='lu'){
 let replies={
 lu:['沈默一直在播啊。你们，不也都听见了吗？',12],
 ask:['他接了封厂里的挂号信，拿给我看过。你要找他，就去问问那封信是谁写的。',16],
 showduty:['老刘眼神不好。就算小沈签了退，谁说他不能折回来？',17],
 showlog:['机器上写的是谁的名字？那屋里谁不会按一下？',18],
 showvideo:['你等会儿。这个，谁给你的？',13],
 showtrial:['试戏，谁还没录过几盘？你怎么知道是我把它播出去的？',19],
 showpair:['我认，是我按的。可我放的是节目备份。你凭什么说那通电话也是录的？',20],
 admit:['带子是我放的。我跟他说是试戏。他让我洗掉，我没洗。<br><small>他盯着门口。过了半晌，补了一句，“稿子是厂办送来的，没署名。”</small>',15]
 };
 if(topic==='ask'&&(!s.pressFirst||s.repaired)){s.luLead=true;save()}
 if((topic==='showvideo'||topic==='showpair')&&!s.luLead&&!s.repaired){s.pressFirst=true;save()}
 if(topic==='showpair'){s.pressed=true;save()}
 if(topic==='lu'&&s.pressFirst&&!s.repaired)replies.lu=['你一进门就拿录像问我。我还以为，是厂里派你来的。',64];
 else if(topic==='lu'&&s.luLead)replies.lu=['“上回说的那封信，你们查过寄件人没有？”'];
 if(topic==='ask'&&s.pressFirst&&!s.repaired)replies.ask=['“你先把录像收起来。我不想再多说一个字。”'];
 if(topic==='admit')find('admit');
 if(topic==='lu'&&s.admit)topic='admit';
 let [t,a]=replies[topic];
 let options=btn('问沈默最近的事','ask')+['duty','log','video','trial'].filter(k=>s[k]).map(k=>btn('出示　'+facts[k][0],'show'+k)).join('');
 if(s.log&&s.video)options+=btn('把录像里的序号与输出记录并排放下','showpair');
 if(s.pressed&&s.trial)options=btn('播放试音尾段，追问 071 切入的内容','admit','primary')+options;
 dialog(false,'陆建军',t,(topic==='admit'?btn('记下供述，回办公室','office'):options)+btn('结束谈话','close'),a)
}
function book(){
 panel('随身手册','<textarea id="notes" placeholder="随手记下疑点，自动保存…"></textarea><div class="options">'+Object.keys(facts).filter(k=>s[k]).map(k=>'<div class="tile" style="padding:10px"><b>'+facts[k][0]+'</b><br>'+facts[k][1]+'</div>').join('')+'</div>');
 $('notes').value=s.notes||'';$('notes').oninput=()=>{s.notes=$('notes').value;save()}
}
const steps=[
 ['call','先接办公室的电话。'],['guard','回拨保卫科。他原本几点巡逻？'],['death','翻阅初查卷的附页。'],['mark','回办公室听磁带。两句话之间，背景里有什么能跟别处的记录对时？听不清可以看字幕。'],['window','电台的窗户正对铁路弯道。'],['sync','对照岗亭的鸣笛时长，把录制钟拨到同一分钟。'],['trial','有了录制时间，就能到电台双卡机调取工作带。'],['log','查看电台总控台。'],['video','从输出记录调取当时的机房录像。'],['admit','向陆建军并排出示序号，再追问试音尾段。'],['ticket','家属在等。归还饭票前，两面都看看。']
];
function missing(){return steps.find(([id])=>!s[id])}
const links=[
 ['究竟是广播催人去找，还是保安按时巡到？',['guard','death'],'一份材料解释保安为什么出门，另一份说明人何时死亡。','值班簿上，零点的巡查提前到了 23:03。即使一听到广播就动身，也已经晚了至少 27 分钟。'],
 ['电台什么时候录下了这段话？',['sync','trial'],'外部时钟提供假设，再找一份保留录制现场的原始材料。','约 22:22，K302 经过。试音留下相同的长鸣，沈默说要洗掉这段带子。'],
 ['哪两件原件共同指认了切换信号的人？',['log','video'],'当班不等于动手。找同一个操作序号。','23:00，陆建军按下切换键。071，磁带机 B。直到节目结束，话筒都没打开。']
];
const order=['log','ticket','sync','guard','listener','trial','video','death','duty','mark','window','admit'];
function board(){
 let i=s.proved||0;
 if(i===3){
 if(missing())return panel('还有事没办完','<p>'+missing()[1]+'</p>'+btn('继续调查','close','primary'));
 return reconstruct(0)
 }
 if(!review.length&&station.has(...links[i][1],'印证'))review=links[i][1].slice();
 let ids=order.filter(k=>s[k]);review=review.filter(k=>ids.includes(k));
 panel(links[i][0],'<p>选出相互印证的两件材料。'+(ids.length<2?'先把手里的原件翻一翻。':'')+'</p><div class="cols">'+ids.map(k=>btn((review.includes(k)?'◆ ':'◇ ')+facts[k][0], 'pick-'+k,'tile '+(review.includes(k)?'chosen':''))).join('')+'</div><div id="excerpt">'+review.map(k=>'<p>'+facts[k][1]+'</p>').join('')+'</div><p>'+btn('写入推演','check','primary')+'</p>','现场重建　 /　0'+(i+1)+'　共三项')
}
function check(){
 let i=s.proved||0;
 if(review.length!==2)return clue('还需要两份材料共同支撑这个判断。');
 if(!links[i][1].every(k=>review.includes(k)))return clue(links[i][2]+'　手里没有合适的原件，可以先收起推演。');
 review=[];s.proved=i+1;save();tone(630,.45,.03);
 panel('推演成立','<blockquote>'+links[i][3]+'</blockquote>'+btn(i===2?'整理卷宗':'下一处疑问','board','primary'),'复核笔录　/　0'+(i+1))
}
const cut=[
 ['studio','22:22','窗外一声长鸣。两分钟后，试音带又录下了沈默的话。','“这句还得录一遍。红梅厂是真地方，换个名吧。”',8],
 ['studio','23:00','切换序号 071。直播灯亮了，话筒却始终关着。','“带子是我放的。我跟他说是试戏。”',15],
 ['tower','23:03','门卫离开值班室，提前走向水塔。','“我就是听了广播才跑过去的呀！”',6],
 ['tower','23:12','保安借泵房电话报警。值班簿记下了拨号时间，没记他几点跑到塔下。','谁把宋明远带上水塔？卷宗里还没有答案。']
];
function reconstruct(i){
 hush();layer.innerHTML='';layer.className='';setScene('recon');let [n,t,desc,line,a]=cut[i];bg(n);
 stage.innerHTML='<div class="cinema"><header>8 月 12 日　 /　 现场重建</header><div class="sub"><h2>'+t+'</h2><p>'+desc+'</p><div class="lead">'+line+'</div>'+btn(i===3?'去见宋师傅的爱人':'继续 ›',i===3?'wife':'cut-'+(i+1),'tile')+'</div></div>';
 if(a)say(a)
}
function wife(id){
 if(id==='wife')dialog(true,'陈素芬','我想问一句，那晚要是他们听到广播就去找他……是不是就能赶上？',btn('告诉她保安已经尽快赶去了','gentle')+btn('先把初检时间念给她听','direct'),21);
 if(id==='gentle'||id==='direct'){s.answer=id;save();dialog(true,'陈素芬',(id==='direct'?'<small>你念到二十二点三十五分。她掰着指头算了两遍。</small>':'<small>你把值班簿推过去。她的手指在“离岗”那行停了很久。</small>')+'<br>我还以为，就差那十分钟。',btn('把饭票递还给她，问起背面的铅笔字','soup'),14)}
 if(id==='soup')dialog(true,'陈素芬','西仓二号机……他说那台机器还在开。<br>那天厂里试菜，老宋嫌汤咸。都走到门口了，又折回去，非要在人家那张纸上写两句。',btn('他说了什么？','bland'),23);
 if(id==='bland')dialog(true,'陈素芬','“淡一点。”<br><small>她笑了一下，仔仔细细把饭票收进了钱包。</small>',btn('送她下楼　·　归档','fileCase'),22)
}
function ending(){
 s.done=true;save();hush();layer.innerHTML='';layer.className='';setScene('end');rain.play().catch(()=>{});score.currentTime=0;score.play().catch(()=>{});
 stage.innerHTML='<div class="cover"><div><div class="tag">第一集　/　完</div><h2>十分钟后</h2><p>虚假直播已查实。沈默仍下落不明。<br>宋明远的死因，待查。</p><p class="lead">下集　·　消失的四十分钟</p><p>电台收到一封没有署名的信。<br>“我是沈默。那天晚上，我在公交车上听见了自己的声音。”</p><small>本集已归档　 /　 '+Object.keys(facts).filter(k=>s[k]).length+' 件记录　·　'+((s.handover||s).answer==='gentle'?'值班簿':'初检单')+'已向家属说明</small><p>'+btn('继续第二集 →','night','primary')+btn('回到片名','home','tile')+btn('重访办公室','office')+'</p></div></div>'
}
function act(a){
 if(a.startsWith('cut-'))return reconstruct(+a.slice(4));
 if(a.startsWith('pick-')){let k=a.slice(5);if(review.includes(k))review=review.filter(v=>v!==k);else{if(review.length===2)review.shift();review.push(k)}return board()}
 if(a.startsWith('show')||['lu','ask','admit'].includes(a))return lu(a);
 if(['wife','gentle','direct','soup','bland'].includes(a))return wife(a);
 if(['duty','log','video','window','trial'].includes(a))return studioItem(a);
 if(Object.hasOwn(calls,a))return call(a);
 switch(a){
 case 'face':case 'counter':s[a]=true;save();surveillance(a);break;
 case 'match0':case 'match2':clue('序号对不上。放大切换器再看看。');break;
 case 'match1':find('video');surveillance();break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>toast('请使用浏览器全屏键'));break;
 case 'mute':muted=!muted;try{localStorage.setItem('qj.mute',muted?'yes':'no')}catch{}sound();break;
 case 'home':cover();break;
 case 'finale':location.href='finale.html';break;
 case 'sign':location.href='sign.html';break;
 case 'missing':location.href='missing.html';break;
 case 'pump':location.href='pump.html';break;
 case 'reply':location.href='reply.html';break;
 case 'door':location.href='door.html';break;
 case 'night':location.href='night.html';break;
 case 'menu':panel('暂停调查','<div class="options">'+btn('继续调查','close')+btn('返回片名 · 保留进度','home')+btn('重新开始','reset')+'</div>');break;
 case 'reset':if(confirm('重新开始会覆盖第一集的调查进度，继续吗？')){review=[];score.pause();start()}break;
 case 'start':start();break;
 case 'studio':if(!s.call)return toast('值班室还在等你接电话。');room('studio');break;
 case 'resume':case 'office':score.pause();room('office');break;
 case 'close':closePanel();break;
 case 'phone':phone();break;
 case 'bag':bag();break;
 case 'flip':bag(true);break;
 case 'file':file();break;
 case 'tape':tape();break;
 case 'play':if(voice.paused){if(voice.currentTime>=25)seek(0);voice.play().catch(()=>{})}else voice.pause();drawTape(voice.currentTime);break;
 case 'rew':case 'fwd':seek(voice.currentTime+(a==='rew'?-3:3));break;
 case 'mark':voice.pause();drawTape(voice.currentTime);
 if(voice.currentTime>=15.25&&voice.currentTime<=19.65){s.pos=voice.currentTime;find('mark');clue('四秒长鸣已截取。声音是从哪儿传进来的？')}else clue('这段人声无法独立定时。留意两句话之间的背景声。');break;
 case 'sync':sync();break;
 case 'verify':if(+$('delta').value!==-40)return clue('目前的录制时刻与四秒长鸣对不上。');
 find('sync');clue('约提前四十分钟。会不会是电话那头的声音？按这个时间去电台调取未剪母带。');break;
 case 'book':book();break;
 case 'hint':panel('调查方向','<blockquote>'+(missing()?.[1]||'打开推演。发现与死亡、录制与播出，需要分别核实。')+'</blockquote>'+(!s.mark&&s.death?'<details><summary>再给一点提示</summary><p>把磁带拖到第 16 秒。字幕出现长鸣时按“标记声音”，再去电台窗边找过车记录。</p></details>':'')+btn('知道了','close','tile'));break;
 case 'board':if(!s.call)return toast('先接听值班室来电。');board();break;
 case 'check':check();break;
 case 'fileCase':s.handover={answer:s.answer,ticket:!!s.ticket,sync:!!s.sync,trial:!!s.trial,ext:!!s.ext,backup:!!s.backup,lead17:!!s.lead17};ending();break;
 case 'ending':ending();break
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(!b)return;
 if(!ac&&window.AudioContext)ac=new AudioContext();clickFx();$('tip').className='';act(b.dataset.do)
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layer.innerHTML&&scene!=='recon')closePanel()});
const canvas=$('rain'),ctx=canvas.getContext('2d'),drops=Array.from({length:240},()=>[Math.random(),Math.random(),.004+Math.random()*.012]);
function resize(){canvas.width=innerWidth;canvas.height=innerHeight}
resize();window.addEventListener('resize',resize);
function weather(){
 let w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.save();
 if(scene==='office'||scene==='studio'){
 let office=scene==='office';ctx.beginPath();ctx.rect(w*(office?.29:.47),0,w*(office?.37:.45),h*(office?.44:.46));ctx.clip()
 }
 ctx.strokeStyle='#cce2f12a';ctx.beginPath();
 for(let d of drops){let x=d[0]*w,y=d[1]*h;ctx.moveTo(x,y);ctx.lineTo(x-2,y+d[2]*h);d[1]=(d[1]+d[2]*1.25)%1}
 ctx.stroke();ctx.restore();requestAnimationFrame(weather)
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)weather();
cover();

function surveillance(detail){
 let zoom=detail==='face'?'<div class="inspection"><div style="background:url(cam.jpg) 16% 39% / 390% auto"></div>值班编辑辨认了画面里的条纹衫男子。“是陆建军。你看他抬头那一下。”</div>':
 detail==='counter'?'<div class="inspection"><div class="digits">071</div>同步记录的面板读数。上一帧 070，他按下键之后跳了一位。</div>':'';
 let next=s.video?'<p>071 已匹配。切入 B 机的人是陆建军。</p>'+btn('拿去质询','lu','tile'):
 s.face&&s.counter?'<small>该画面对应哪一条输出？</small><div class="row">'+['070　新闻','071　磁带','072　转播'].map((v,i)=>btn(v,'match'+i,'tile')).join('')+'</div>':'<small>检查画面中的操作人和控制面板，找出能与输出记录对应的一帧。</small>';
 panel('机房定格','<div class="frame"><img src="cam.jpg" alt="条纹衫男子按下总控台右下方的切换键"><output>CAM 02　Ⅱ　--:--:--</output>'+pin(24,39,s.face?'陆建军':'辨认','face')+pin(64,78,s.counter?'序号 071':'切换键','counter')+'</div>'+zoom+next,'监控备份　/　时间码损坏')
}
new MutationObserver(()=>{stage.inert=!!layer.innerHTML}).observe(layer,{childList:true});

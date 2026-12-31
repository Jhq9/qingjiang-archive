'use strict';
// Each chapter owns its notes. Only read earlier pages, never rewrite another episode.
window.nineMinutes = (() => {
  const chapter = Number(document.currentScript.dataset.episode);
  function prior(n) {
    if (n >= chapter) return {};
    try { return JSON.parse(localStorage.getItem('qj.episode'+n+'.v1'))?.nine || {} }
    catch { return {} }
  }
  const [one,two,three,four] = [1,2,3,4].map(prior);
  const pages = [
    null,
    {
      title:'鞋里有一颗石子', time:'1999　/　保卫科 6104',
      scene:'保安又打了进来。听筒里，鞋底在水泥地上磕了两下。\n“他们说我在塔底站了九分钟才肯报案。你们也这么记的？”',
      paper:'8 月 12 日　23:03 离开岗亭　／　23:12 借泵房电话报警\n中间那一行被橡皮擦毛了。斜着看，隐约有个「灯」字。',
      question:'他一会儿还要去巡夜。先让他做一件事。',
      options:[
        ['把电话搁下，沿原路再走一次','walk','九分钟后，他气喘吁吁地回来。“走到岔口要三分钟。那天路黑，我冲着泵房喊，给我开盏灯！”\n你在地图上圈出岔口。今天的脚程只能作参考。'],
        ['合上本子，请他把擦掉的话说完','promise','“我写了谢谢开灯的人。她说，别写，我替人顶的班。”\n你答应先征求她的意见。他说那人袖口缝着一只红蜻蜓。']
      ]
    },
    {
      title:'一张曝光过度的底片', time:'1999　/　17 路终点站',
      scene:(one.choice==='walk'?'沿着保安圈出的岔口，你找到了终点站。':one.choice==='promise'?'站房窗沿挂着一副袖套。红线蜻蜓，断了一边翅膀。':'有人往保卫科送来一张照片，背面写着“替那个跑去水塔的人作证”。')+'\n“我拍的末班车。冲出来白了一块，还以为相机漏光。”',
      paper:'底片边码 08 12　／　23:10　塔下小路一片白\n校时联　当晚站钟 23:00，相机显示 23:04。站钟与报时台同步。',
      question:'调节相机的校正量，让校时联上的两只钟对齐。',
      options:[
        ['23:14',null,'相机走在站钟前面。拍照时，站钟还没走到 23:10。'],
        ['23:06','light','你把底片压在灯箱上。光从泵房屋檐下打过来，照出岔口一个穿制服的背影。看不见脸。'],
        ['23:10',null,'校时联上，相机显示 23:04 时，站钟应当正好指向 23:00。']
      ]
    },
    {
      title:'楼道里的针线筐', time:'2003　/　家属楼',
      scene:'楼下裁缝把一把剪刀吊在门上。有人推门，剪刀就碰一下搪瓷缸。\n“你也来找阿芹？她以前给泵房洗工作服。四年前那晚，厂里扣了她半个月工钱。”',
      paper:(one.choice==='promise'?'你认出针线筐里的红蜻蜓。保安托你守的秘密还没说出口。':'旧工装袖口绣着红蜻蜓，针脚已经散了。')+'\n缸底压着一张欠条。阿芹还欠裁缝四块改裤脚的钱。',
      question:'裁缝今晚去送衣服。给阿芹捎句话。',
      options:[
        ['留办公室电话，由她决定要不要回话','trust','半夜，电话响了一声就挂了。第二次你等她先说。\n“我没偷厂里的电。那个人喊得嗓子都劈了。你要再问，带上我那张扣款条。”'],
        ['请她找出扣款条，遮掉姓名再寄来','slip','隔天收到一只旧信封。扣款事由写着「擅开塔道照明」。日期是 1999 年 8 月 12 日。\n信封背面还有一行小字。“四块钱我还清了。”']
      ]
    },
    {
      title:'借来的十分钟', time:'2003　/　厂区配电室',
      scene:(two.choice==='light'?'你把校过时的照片放在电工桌上。他用指甲点了点那片白。':'老电工在抽屉里翻出一卷走纸。')+'\n“那灯得用手一直摁住。你松手试试。”开关一弹，走廊立刻暗下来。',
      paper:'8 月 12 日　塔道灯额定 500 瓦　／　泵机额定 3000 瓦\n甲线　23:06 起增加 0.5 千瓦，23:12 回落\n乙线　23:00 起增加 3 千瓦，次日回落',
      question:'哪条曲线值得留下？',
      options:[
        ['乙线，整夜亮灯',null,'电工从桌下拖出一台旧泵。“三千瓦。你听，响起来就听不见外面喊人了。”'],
        ['甲线，持续六分钟','meter','电工摊开手，示意你看他指肚上的老茧。电工撕下走纸，签了名。\n“我那年给她算了六分钟的电钱。罚多少，我说了不算。”']
      ]
    }
  ];
  const outcomes = {
    open:['空着的那一行','你把离岗和报警分作两行，中间留白。保安从兜里摸出一截铅笔。“这回他们总该知道，九分钟里，我还得跑一段路。”'],
    lamp:['六分钟的灯','复核会上，电工把走纸铺到照片旁边。厂里撤下了「见死不报」的通报。谁按住了开关，通报里没写。\n入冬，塔道装上了能自己卡住的新开关。'],
    name:['阿芹的名字','阿芹自己在申诉书上签了名。半个月的工资补发下来，她买了两副新袖套。\n保安来领其中一副，站在门口，把那句“谢谢”说了两遍。'],
    together:['灯亮的时候','复核那天，保安走到岔口，阿芹在泵房按下开关。隔着半个院子，他们头一回看清对方。\n补发工资的收条上，阿芹把“擅开照明”四个字划掉，写了“有人喊我”。']
  };
  function switchBox(){
    return '<div class="nmLamp"><button type="button" aria-pressed="false">试按塔道灯</button><span>负荷表　3.0 kW　·　水泵运转</span></div>';
  }
  const lead=[
    null,
    ['nine',g=>g.guard,'保卫科　6104','他想改一行值班簿','“从岗亭到水塔，跑也得有一段路啊。”'],
    ['nine',g=>g.room==='ride'||g.shift,'17 路　调度室','有人送来一张洗坏的照片','照片背后写着八月十二日。站钟和相机有一个走快了。'],
    ['nine',g=>g.repair||g.bowl,'楼下裁缝','有个女工一直在找你','她问，四年前泵房那盏灯的事，还有人管吗？'],
    ['nine',g=>g.rescue,'配电室','电工没扔掉旧走纸','“你来试试就知道了。六分钟，换只手都不行。”'],
    ['nine',g=>g.dry||g.admit,'厂工会','复核会前还来得及跑两站','四年前在泵房报警的人想知道，那份通报能不能撤。']
  ][chapter];
  lead[4]+='　打开调查台「九分钟」继续。';
  function render(main, s, button, esc, note='') {
    const n=s.nine??={};
    const action=(label,id)=>button(label,'nine:'+id);
    const text=t=>'<p>'+t+'</p>';
    const sheet=t=>'<div class="nmPaper">'+t+'</div>';
    const head=(time,title)=>'<small>九分钟　 /　 '+time+'</small><h2>'+title+'</h2>';
    let html='';
    if(chapter<5){
      const p=pages[chapter],picked=p.options.find(o=>o[1]===n.choice);
      html=head(p.time,p.title)+text(p.scene)+sheet(p.paper);
      if(chapter===4)html+=switchBox();
      if(picked)html+=text('你选了「'+picked[0]+'」')+text(picked[2])+'<small>已夹入本集卷宗　·　第五集可追查那盏灯</small>';
      else if(chapter===2)html+=text(p.question)+
        '<div class="nmDial"><output></output><input aria-label="相机校正分钟" type="range" min="-9" max="9" value="0">'+action('抄入值班簿','check')+'</div>';
      else html+=text(p.question)+'<nav>'+p.options.map(([label],i)=>action(label,i)).join('')+'</nav>'+
        '<small>查证可以重试。托人办事的选择会随本集存档。</small>';
    } else {
      const known=records(n);
      html=head('2003　/　补充笔录','谁替他照过路？')+
        text('泵房门后，墙皮上磨出一个手掌印。四年前，保安 23:03 离岗，23:12 在这里报警。厂里却说他在宋明远身边站了九分钟。')+
        sheet(Object.values(known).map(esc).join('\n')||'旧卷只剩两个时间。可以从本地重新走访。');
      if(!n.result)html+=switchBox();
      if(n.result){
        const [title,body]=outcomes[n.result];
        html+='<h3>后记　·　'+title+'</h3>'+text(body)+action('重新走访，另写一份笔录','retry');
      }else{
        const stops=n.stops||[];
        const options=visits(known);
        html+=text(Object.keys(options).length?'复核会前还能走访 '+(2-stops.length)+' 站。旧卷里的材料不占次数。可以提前落笔。':'能找的材料都在桌上了。你听见走廊里有人在磕鞋底。');
        if(stops.length<2&&Object.keys(options).length)html+='<nav>'+Object.entries(options).map(([id,v])=>action(v[0],id)).join('')+'</nav>';
        html+='<h3>把哪件事写进笔录？</h3><nav>'+action('只记离岗和报警，抵达时间不详','open')+
          action('用照片和负荷记录复核塔道照明','lamp')+action('附扣款条，征得本人同意后申请复核','name')+
          (stops.length?action('重新安排走访','retry'):'')+'</nav>';
      }
    }
    main.innerHTML='<div class="dcList nmBook">'+html+'<p role="status">'+note+'</p></div>';
    const lamp=main.querySelector('.nmLamp button');
    if(lamp){
      lamp.onclick=()=>{
        const on=lamp.getAttribute('aria-pressed')!=='true';
        lamp.setAttribute('aria-pressed',String(on));
        lamp.parentNode.classList.toggle('on',on);
        lamp.textContent=on?'松开开关':'试按塔道灯';
        lamp.nextSibling.textContent=on?'负荷表　3.5 kW　·　岔口亮了':'负荷表　3.0 kW　·　水泵运转';
      };
    }
    const dial=main.querySelector('.nmDial input');
    if(dial){
      const stamp=m=>'23:'+String(m).padStart(2,'0');
      dial.oninput=()=>{
        const v=+dial.value;
        main.querySelector('output').textContent='校时联　'+(v<-4?'22:'+(64+v):stamp(4+v))+'　／　站钟 23:00\n底片　　'+stamp(10+v)+'　／　校正 '+(v>0?'+':'')+v+' 分钟';
        main.querySelector('.nmDial button').dataset.cd='nine:'+v;
      };
      dial.oninput();
    }
    if(note||s.nine.result||s.nine.choice)main.scrollTop=main.scrollHeight;
  }
  function records(n){
    const r={};
    if(one.choice==='walk')r.walk='复走　岗亭到岔口约三分钟，未测当晚到塔时间。';
    if(one.choice==='promise')r.promise='约定　不经本人同意，不写顶班人的名字。';
    if(two.choice==='light')r.light='底片　23:06 塔道亮灯，岔口有人。';
    if(three.choice==='trust')r.trust='回电　阿芹愿意再谈，请带上扣款条。';
    if(three.choice==='slip')r.slip='扣款条　8 月 12 日，擅开塔道照明。';
    if(four.choice==='meter')r.meter='负荷记录　23:06 至 23:12，多出一盏灯的功率。';
    return {...(n.archive||r),...n.notes};
  }
  function visits(r){
    const list={
      light:['去终点站找底片','底片　扣除相机快的四分钟，23:06 岔口已亮灯。制服背影看不清脸。'],
      meter:['请电工核对负荷','负荷记录　23:06 至 23:12 多出 500 瓦。电工说那盏灯一松手就灭。'],
      slip:['调取扣款存根','扣款条　8 月 12 日，擅开塔道照明。经办人把“照明”改成了“耗电”。'],
      consent:['去裁缝铺等阿芹','本人签字　“我愿意申诉。那晚有人喊开灯，我就一直按到听见报警。”']
    };
    if(r.walk)list.light=['沿保安画的路线去找拍照人','底片　校时后是 23:06。拍照人指着岔口说，“他就站在这儿喊开灯。”'];
    if(r.trust||r.promise)list.consent=['带着旧约去见阿芹','本人签字　“你守了信。这次让我自己签。”她还带来当年的扣款条。'];
    return Object.fromEntries(Object.entries(list).filter(([id])=>!r[id]));
  }
  function act(s,id){
    const n=s.nine??={};
    if(chapter<5){
      if(chapter===2)id=+id===-4?1:+id>0?0:2;
      const [,choice,reply]=pages[chapter].options[id];
      if(!choice)return reply;
      n.choice=choice;
      return '';
    }
    if(id==='retry'){s.nine={};return ''}
    const r=records(n),visit=visits(r)[id];
    if(visit){
      if(n.stops?.length>=2)return '复核会要开始了。';
      n.archive??=r;
      (n.stops??=[]).push(id);
      (n.notes??={})[id]=visit[1];
      return '';
    }
    const lamp=r.light&&r.meter;
    const signed=r.consent&&(r.slip||r.trust||r.promise);
    if(id==='lamp'&&!lamp)return '照片能看见路，走纸能算出灯亮了多久。两份材料还没凑齐。';
    if(id==='name'&&!signed)return r.consent?'阿芹愿意签字。还得去找扣款条。':'扣款记录不能替本人作决定。去裁缝铺等她。';
    n.archive??=r;
    n.result=id==='name'&&lamp?'together':id;
    return '';
  }
  return {render,act,outcomes,lead};
})();

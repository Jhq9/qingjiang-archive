'use strict';
// Evidence, interviews and incoming reports belong to the episode's existing save.
function createDesk(cfg) {
  const view=document.createElement('dialog');
  view.className='caseDesk';
  document.body.append(view);
  const state=cfg.state, nine=window.nineMinutes;
  const events=nine?[nine.lead,...cfg.events]:cfg.events;
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,id,cls='')=>'<button class="'+cls+'" data-cd="'+id+'">'+esc(label)+'</button>';
  function data(){
    return state().desk??={edges:[],pos:{},seen:[],feed:[],history:[],memo:[]};
  }
  let tab='wall',chosen=[],person='',drag,ignore=false,voice,notice='',relation='印证';
  const has=(a,b,rel)=>data().edges.some(e=>e.ids.includes(a)&&e.ids.includes(b)&&(!rel||e.rel===rel));
  const unread=()=>data().feed.filter(e=>!data().seen.includes(e.id)).length;
  function pulse(){
    const s=state(), d=data();
    let latest;
    for(const [id,test,source,summary,body] of events){
      if(!d.feed.some(e=>e.id===id)&&test(s)){
        latest={id,source,summary,body};
        d.feed.unshift(latest);
      }
    }
    if(latest)cfg.notify('新消息 · '+latest.summary);
    document.querySelectorAll('[data-case-launch]').forEach(b=>b.textContent=caption());
  }
  function caption(){return '调查台'+(unread()?' · '+unread():'')}
  function launch(){return '<button data-case-launch title="证据墙 · 回访 · 消息">'+caption()+'</button>'}
  const cards=()=>({...cfg.cards(state()),...Object.fromEntries(data().memo.flatMap((v,i)=>v?[['my'+i,['我的假设 '+(i+1),v]]]:[]))});
  function stop(){if(voice){voice.pause();voice=null}}
  function sound(n){stop();if(n&&!cfg.muted()){voice=new Audio(n+'.mp3');voice.play().catch(()=>{})}}
  function open(next='wall'){
    cfg.stop();chosen=[];notice='';tab=next;person='';relation='印证';
    pulse();cfg.save();draw();
    if(!view.open)view.showModal();
  }
  function draw(){
    const d=data();
    view.innerHTML='<div class="dcTop"><nav>'+[['wall','证据墙'],['people','回访'],['inbox','消息 '+(unread()||'')],...(nine?[[ 'nine','九分钟' ]]:[])].map(([id,l])=>button(l,'tab:'+id,tab===id?'lit':'')).join('')+
      '</nav>'+button('返回 ×','exit')+'</div><div class="dcBody"></div>';
    const main=view.querySelector('.dcBody');
    if(tab==='wall')wall(main);
    if(tab==='nine')nine.render(main,state(),button,esc,notice);
    if(tab==='people')people(main);
    if(tab==='inbox')main.innerHTML='<div class="dcList"><h3>值班记录</h3><small>调查取得进展时更新。离线和阅读不会推进时间。</small>'+
      (d.feed.map(e=>'<article><small>'+esc(e.source)+'</small><h3>'+esc(e.summary)+'</h3>'+esc(e.body)+'</article>').join('')||'<p>还没有消息。</p>')+'</div>';
    if(tab==='inbox'){d.seen=d.feed.map(e=>e.id);cfg.save();pulse();view.querySelector('[data-cd="tab:inbox"]').textContent='消息'}
  }
  function people(main){
    const list=cfg.people(state()),d=data();
    if(!list.some(v=>v.id===person))person=list[0]?.id;
    const p=list.find(v=>v.id===person);
    if(!p){main.innerHTML='<p>先调查现场，找到可以联系的人。</p>';return}
    const log=d.history.filter(h=>h.who===person);
    main.innerHTML='<div class="dcList"><nav>'+list.map(v=>button(v.name,'who:'+v.id,v===p?'lit':'')).join('')+'</nav><p class="tag">'+esc(p.caption)+'</p>'+
      '<blockquote>'+esc(p.greeting)+'</blockquote><div class="options">'+p.choices.map((c,i)=>button(c[0],'ask:'+i)).join('')+'</div>'+
      (log.length?'<h3>上次的说法</h3>':'')+log.map((h,i)=>'<article><small>'+esc(h.ask)+'</small><p>'+esc(h.answer)+'</p>'+(h.audio?button('回听','play:'+i):'')+'</article>').join('')+'</div>';
  }
  function ask(i){
    const p=cfg.people(state()).find(v=>v.id===person);
    const [label,answer,audio,change]=p.choices[i];
    const d=data();
    if(d.history[0]?.answer!==answer)d.history.unshift({who:person,ask:label,answer,audio});
    Object.assign(state(),change);
    pulse();cfg.save();draw();sound(audio);
  }
  function wall(main){
    const c=cards(),keys=Object.keys(c),d=data();
    const small=innerWidth<740,layout=small?'mobilePos':'pos';
    const cols=small?2:4,space=small?164:174,margin=small?8:16;
    const width=small?330:708;
    d[layout]??={};
    const pos={};
    const occupied=[];
    for(const k of keys)if(d[layout][k]){pos[k]=d[layout][k];occupied.push(pos[k])}
    for(const k of keys)if(!pos[k]){
      let n=0,x,y;
      do{x=margin+space*(n%cols);y=15+98*Math.floor(n/cols);n++}while(occupied.some(p=>Math.abs(p.x-x)<146&&Math.abs(p.y-y)<79));
      pos[k]={x,y};occupied.push(pos[k]);
    }
    d[layout]=pos;
    const h=Math.max(442,...occupied.map(p=>p.y+104));
    main.innerHTML='<div class="dcWall"><div class="dcMap"><div class="dcSurface" style="width:'+width+'px;height:'+h+'px"><svg aria-hidden="true"></svg>'+
      keys.map((k,i)=>'<button class="card '+(chosen.includes(k)?'selected':'')+'" data-card="'+k+'" style="left:'+pos[k].x+'px;top:'+pos[k].y+'px"><small>№ '+String(i+1).padStart(2,'0')+'</small>'+esc(c[k][0])+'</button>').join('')+
      (!keys.length?'<div style="padding:26px">找到的物证会出现在这里。也可以先写下自己的猜想。</div>':'')+
      '</div></div><div class="dcSide">'+(small?'<div class="dcTools">'+button('↑','up')+button('↓','down')+'<small>共 '+keys.length+' 张 · 拖动排布，点两张连线</small></div>':'<small>拖动卡片排布，点选两张连线。可保留未证实的假设。</small>')+
      chosen.map(k=>'<p><b>'+esc(c[k][0])+'</b> '+(k.startsWith('my')?button('取下','remove:'+k):'')+'<br>'+esc(c[k][1])+'</p>').join('')+
      '<div class="dcTools">'+['印证','矛盾','待查'].map(v=>button(v,'rel:'+v,v===relation?'lit':'')).join('')+button('连线','connect','gold')+'</div>'+
      '<p class="dcNotice" role="status">'+esc(notice)+'</p>'+
      '<form><input maxlength="100" aria-label="添加假设" placeholder="我怀疑……"><button>贴上</button></form>'+
      '<div class="dcTools">'+button('整理位置','sort')+button('清空选择','clear')+'</div>'+
      d.edges.map((e,i)=>'<article>'+esc(e.ids.map(k=>c[k]?.[0]||'原件').join(' · '+e.rel+' · '))+' '+button('撤线','del:'+i)+'</article>').join('')+'</div></div>';
    const svg=main.querySelector('svg');
    function lines(){
      svg.innerHTML=d.edges.filter(e=>e.ids.every(k=>pos[k])).map(e=>{
        const [a,b]=e.ids.map(k=>pos[k]);
        return '<line x1="'+(a.x+75)+'" y1="'+(a.y+5)+'" x2="'+(b.x+75)+'" y2="'+(b.y+5)+'" stroke="'+({'矛盾':'#ff735a','印证':'#86cfbd','待查':'#ffda91'}[e.rel])+'" stroke-width="3"/>';
      }).join('');
    }
    lines();
    const mat=main.querySelector('.dcSurface');
    mat.onpointerdown=e=>{
      const card=e.target.closest('[data-card]');if(!card||e.button!==0)return;
      ignore=false;const k=card.dataset.card;
      drag={k,card,x:e.clientX,y:e.clientY,left:pos[k].x,top:pos[k].y};
      card.setPointerCapture(e.pointerId);
    };
    mat.onpointermove=e=>{
      if(!drag)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!ignore&&Math.hypot(dx,dy)<5)return;
      ignore=true;
      const x=Math.max(0,Math.min(width-154,drag.left+dx)),y=Math.max(4,Math.min(h-80,drag.top+dy));
      pos[drag.k]={x,y};drag.card.style.left=x+'px';drag.card.style.top=y+'px';lines();
    };
    mat.onpointerup=mat.onpointercancel=()=>{if(drag){drag=null;cfg.save();setTimeout(()=>ignore=false,40)}};
    main.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      const t=e.target.querySelector('input').value.trim();
      if(!t)return;
      d.memo.push(t);cfg.save();redraw();
      const map=view.querySelector('.dcMap');map.scrollTop=map.scrollHeight;
    };
  }
  function redraw(){
    const map=view.querySelector('.dcMap'),x=map?.scrollLeft,y=map?.scrollTop;
    draw();if(map)view.querySelector('.dcMap').scrollTo(x,y);
  }
  function connect(){
    if(chosen.length!==2){notice='先选择两份材料。';return redraw()}
    const d=data(), [a,b]=chosen;
    d.edges=d.edges.filter(e=>!e.ids.includes(a)||!e.ids.includes(b));
    d.edges.unshift({ids:chosen.slice(),rel:relation});
    notice=cfg.link(state(),has,a,b,relation)||'假设已保留，暂时没有新的佐证。';
    chosen=[];pulse();cfg.save();redraw();
  }
  view.addEventListener('click',e=>{
    const card=e.target.closest('[data-card]');
    if(card){
      if(ignore)return;
      const k=card.dataset.card;notice='';
      chosen=chosen.includes(k)?chosen.filter(id=>id!==k):chosen.slice(-1).concat(k);
      redraw();return;
    }
    const b=e.target.closest('[data-cd]');if(!b)return;
    const [action,arg]=b.dataset.cd.split(':');
    const d=data();
    stop();
    switch(action){
      case 'nine':notice=nine.act(state(),arg);pulse();cfg.save();return draw();
      case 'exit':view.close();return;
      case 'tab':tab=arg;chosen=[];notice='';return draw();
      case 'who':person=arg;return draw();
      case 'ask':return ask(+arg);
      case 'play':return sound(d.history.filter(h=>h.who===person)[+arg].audio);
      case 'rel':relation=arg;break;
      case 'connect':return connect();
      case 'del':d.edges.splice(+arg,1);notice='已撤线。已经送达的消息和证词保留。';break;
      case 'up':case 'down':return view.querySelector('.dcMap').scrollBy(0,action==='up'?-196:196);
      case 'remove':
        d.memo[+arg.slice(2)]=null;
        d.edges=d.edges.filter(e=>!e.ids.includes(arg));
        chosen=chosen.filter(k=>k!==arg);break;
      case 'sort':d.pos={};d.mobilePos={};break;
      case 'clear':chosen=[];notice='';break;
    }
    cfg.save();redraw();
  });
  view.onclose=()=>{stop();cfg.save();cfg.refresh()};
  view.onkeydown=e=>e.stopPropagation();
  document.addEventListener('click',e=>{if(e.target.closest('[data-case-launch]'))open()});
  return {launch,open,has,pulse};
}

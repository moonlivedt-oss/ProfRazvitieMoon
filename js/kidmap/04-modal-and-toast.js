// ═══════════════════════════════════════════════
// MODAL & TOAST
// ═══════════════════════════════════════════════
function openModal(icon,title,sub,desc,acts=[],locked=false){
  MO=true;
  // Switch to default layout
  document.getElementById('m-default-layout').style.display='block';
  document.getElementById('m-dev-layout').classList.remove('active');
  document.getElementById('m-icon').textContent=icon;
  document.getElementById('m-title').textContent=title;
  document.getElementById('m-sub').textContent=sub;
  document.getElementById('m-desc').textContent=desc;
  document.getElementById('m-badge').style.display=locked?'table':'none';
  const ma=document.getElementById('m-acts');ma.innerHTML='';
  acts.forEach(a=>{const b=document.createElement('button');b.className=a.p?'m-p':'m-s';b.textContent=a.l;b.onclick=()=>{if(a.u)location.href=a.u;else closeModal();};ma.appendChild(b);});
  const cl=document.createElement('button');cl.className='m-s';cl.textContent='← Закрыть';cl.onclick=closeModal;ma.appendChild(cl);
  document.getElementById('modal').classList.add('open');
}

function openDevModal(ds){
  MO=true;
  // Switch to dev layout
  document.getElementById('m-default-layout').style.display='none';
  document.getElementById('m-dev-layout').classList.add('active');

  // Photo
  const img=document.getElementById('m-photo-img');
  const ph=document.getElementById('m-photo-placeholder');
  if(ds.photo){
    img.src=ds.photo;
    img.alt=ds.name;
    img.style.display='block';
    ph.style.display='none';
    img.onerror=()=>{img.style.display='none';ph.style.display='flex';};
  } else {
    img.style.display='none';
    ph.style.display='flex';
  }

  // Text
  document.getElementById('m-dev-name').textContent=ds.name;
  document.getElementById('m-dev-field').textContent=ds.field;
  document.getElementById('m-dev-born').textContent='🗓 '+ds.born;
  document.getElementById('m-dev-achievement').textContent=ds.achievement;
  document.getElementById('m-dev-bio').textContent=ds.bio;
  document.getElementById('m-badge').style.display='none';

  const ma=document.getElementById('m-acts');ma.innerHTML='';
  if(ds.link){const b=document.createElement('button');b.className='m-p';b.textContent='🔗 Подробнее';b.onclick=()=>location.href=ds.link;ma.appendChild(b);}
  const cl=document.createElement('button');cl.className='m-s';cl.textContent='← Закрыть';cl.onclick=closeModal;ma.appendChild(cl);
  document.getElementById('modal').classList.add('open');
}
function closeModal(){MO=false;document.getElementById('modal').classList.remove('open');}
document.getElementById('mcl').onclick=closeModal;
document.getElementById('modal').addEventListener('click',e=>{if(e.target===document.getElementById('modal'))closeModal();});

// ── Anti-spam toast system ────────────────────────────────────────────────────
const TOAST_RECENT=new Map(); // msg → timestamp of last show
const TOAST_MAX=3;            // max toasts visible at once
const TOAST_COOLDOWN=2200;    // ms before same message can repeat

function toast(msg,clr='#64C8FF'){
  const wrap=document.getElementById('toasts');
  // 1. Dedup — same message still on screen? bump its timer instead
  for(const el of wrap.children){
    if(el._msg===msg){
      el.style.animationDelay='0s,2s';
      el._removeTimer&&clearTimeout(el._removeTimer);
      el._removeTimer=setTimeout(()=>el.remove(),2500);
      return;
    }
  }
  // 2. Cooldown — too soon since last identical toast?
  const now=Date.now();
  if(TOAST_RECENT.has(msg)&&now-TOAST_RECENT.get(msg)<TOAST_COOLDOWN)return;
  TOAST_RECENT.set(msg,now);
  // 3. Cap — remove oldest if already at max
  while(wrap.children.length>=TOAST_MAX){
    const oldest=wrap.children[0];
    oldest._removeTimer&&clearTimeout(oldest._removeTimer);
    oldest.remove();
  }
  // 4. Create
  const d=document.createElement('div');
  d.className='toast';d.textContent=msg;d._msg=msg;
  d.style.color=clr;d.style.borderColor=clr+'44';
  wrap.appendChild(d);
  d._removeTimer=setTimeout(()=>d.remove(),2500);
}

// ── Quest system ─────────────────────────────────────────────────────────────
function checkQuests(){
  for(const q of QUESTS){
    if(q.done)continue;
    if(q.check()){
      q.done=true;
      // Unlock system
      const sys=SYSTEMS.find(s=>s.id===q.unlocks);
      if(sys){sys.locked=false;spark(sys.x-CAM.x,sys.y-CAM.y,'#ffd700',30);}
      // Big celebration
      toast(`🏅 КВЕСТ ВЫПОЛНЕН: ${q.title}!`,'#ffd700');
      setTimeout(()=>toast(`🔓 Разблокировано: ${sys?sys.name:'система'}!`,'#00ff88'),600);
      showQuestComplete(q);
    }
  }
  renderQuests();
}

function showQuestComplete(q){
  // Burst of particles at center screen
  for(let i=0;i<5;i++) setTimeout(()=>{
    spark(cv.width/2+(Math.random()-.5)*200, cv.height/2+(Math.random()-.5)*150,'#ffd700',16);
  },i*120);
}

function renderQuests(){
  const wrap=document.getElementById('questp');
  wrap.innerHTML='';
  for(const q of QUESTS){
    const pct=Math.min(1,q.progress()/q.total);
    const div=document.createElement('div');
    div.className='quest-card'+(q.done?' done':'');
    div.innerHTML=`
      <div class="q-title">${q.icon} ${q.title} ${q.done?'<span style="color:#00ff88;margin-left:auto">✓ ГОТОВО</span>':''}</div>
      <div class="q-bar-w"><div class="q-bar" style="width:${pct*100}%;background:${q.barClr};box-shadow:0 0 6px ${q.barClr}66;"></div></div>
      <div class="q-status">${q.desc} — ${q.progress()}/${q.total}</div>
      ${q.done?`<div class="q-reward">🔓 ${q.reward}</div>`:`<div class="q-status" style="color:${q.barClr}88;margin-top:2px;">Награда: ${q.reward}</div>`}
    `;
    wrap.appendChild(div);
  }
}

// ── Results screen ────────────────────────────────────────────────────────────
function showResults(){
  if(showingResults)return;
  showingResults=true;
  const elapsed=Math.round((Date.now()-sessionStart)/1000);
  const mins=Math.floor(elapsed/60), secs=elapsed%60;
  const xpGained=PL.xp-sessionXP;
  const grade=xpGained>=120?'🌟 ЛЕГЕНДА':xpGained>=80?'⭐⭐⭐ МАСТЕР':xpGained>=40?'⭐⭐ ИССЛЕДОВАТЕЛЬ':'⭐ СТАЖЁР';
  document.getElementById('res-planets').textContent=VISITED.size+'/6';
  document.getElementById('res-xp').textContent='+'+xpGained;
  document.getElementById('res-crys').textContent=PL.crys;
  document.getElementById('res-time').textContent=mins+':'+(secs<10?'0':'')+secs;
  document.getElementById('res-grade').textContent=grade;
  document.getElementById('results').classList.add('show');
  // Fireworks
  for(let i=0;i<8;i++) setTimeout(()=>{
    spark(Math.random()*cv.width,Math.random()*cv.height*.7,'#ffd700',20);
    spark(Math.random()*cv.width,Math.random()*cv.height*.7,'#00ff88',16);
  },i*150);
}

function closeResults(){
  document.getElementById('results').classList.remove('show');
  showingResults=false;
  goGalaxy();
}

// ── Suit customizer ────────────────────────────────────────────────────────────
function buildSuitPanel(){
  const colors=document.getElementById('suit-colors');
  colors.innerHTML='';
  for(const sc of SUIT_COLORS){
    const locked=PL.xp<sc.xpReq;
    const el=document.createElement('div');
    el.className='suit-swatch'+(suitColor===sc.id?' active':'')+(locked?' locked':'');
    el.style.background=sc.hex;
    el.title=sc.label+(locked?` (требует ${sc.xpReq} XP)`:'');
    if(!locked) el.onclick=()=>{suitColor=sc.id;buildSuitPanel();toast('🎨 Цвет изменён: '+sc.label,'#cc88ff');};
    colors.appendChild(el);
  }
  const icons=document.getElementById('suit-icons-row');
  icons.innerHTML='';
  for(const si of SUIT_ICONS){
    const locked=PL.xp<si.xpReq;
    const el=document.createElement('div');
    el.className='suit-icon-btn'+(suitIcon===si.id?' active':'')+(locked?' locked':'');
    el.textContent=locked?'🔒':si.icon;
    el.title=si.label+(locked?` (требует ${si.xpReq} XP)`:'');
    if(!locked) el.onclick=()=>{suitIcon=si.id;buildSuitPanel();toast('✨ Значок: '+si.label,'#cc88ff');};
    icons.appendChild(el);
  }
  const hint=document.getElementById('suit-xp-hint');
  const nextLock=[...SUIT_COLORS,...SUIT_ICONS].filter(x=>x.xpReq>PL.xp).sort((a,b)=>a.xpReq-b.xpReq)[0];
  hint.textContent=nextLock?`Следующее открытие при ${nextLock.xpReq} XP`:'🌟 Всё разблокировано!';
}

function toggleSuitPanel(){
  suitPanelOpen=!suitPanelOpen;
  const p=document.getElementById('suit-panel');
  if(suitPanelOpen){buildSuitPanel();p.classList.add('open');}
  else p.classList.remove('open');
}

function getSuitColor(){return SUIT_COLORS.find(s=>s.id===suitColor)?.hex||'#c8d8ff';}
function getSuitIcon(){return SUIT_ICONS.find(s=>s.id===suitIcon)?.icon||'';}

function showTooltip(name,desc,x,y){const t=document.getElementById('tooltip');document.getElementById('tooltip-name').textContent=name;document.getElementById('tooltip-desc').textContent=desc;t.style.left=(x+16)+'px';t.style.top=(y-10)+'px';t.classList.add('show');}
function hideTooltip(){document.getElementById('tooltip').classList.remove('show');}

function updHUD(){
  document.getElementById('xp-val').textContent='XP: '+PL.xp;
  document.getElementById('xpbar').style.width=Math.min(100,PL.xp%100)+'%';
  document.getElementById('crys-val').textContent=PL.crys;
  document.getElementById('boostp').classList.toggle('on',PL.boost>0);
  const vp=document.getElementById('visitp');
  const vv=document.getElementById('visit-val');
  if(scene==='system'){
    vp.style.display='block';vv.textContent=VISITED.size;
    const dp=document.getElementById('devsp');const dv=document.getElementById('devs-val');
    if(dp){dp.style.display='block';dv.textContent=devStarsFound;}
  }else{
    vp.style.display='none';
    const dp=document.getElementById('devsp');if(dp)dp.style.display='none';
  }
  const ap=document.getElementById('anom-val');if(ap)ap.textContent=anomalyCount;
  checkQuests();
  if(VISITED.size===6&&!window._allVisited){window._allVisited=true;setTimeout(()=>{toast('🏆 Все профессии изучены!','#ffd700');setTimeout(showResults,1200);},400);}
}


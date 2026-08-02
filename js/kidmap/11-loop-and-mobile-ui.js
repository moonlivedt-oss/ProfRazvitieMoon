// ═══════════════════════════════════════════════
// LOOP
// ═══════════════════════════════════════════════
function loop(now){
  const dt=Math.min((now-LT)/16.67,4);LT=now;T=now*.001;
  update(dt);
  if(scene==='system')drawSystem();else drawGalaxy();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ═══════════════════════════════════════════════
// VIBRATION
// ═══════════════════════════════════════════════
const isMobile=()=>!!(window._IS_MOBILE||navigator.maxTouchPoints>0||('ontouchstart' in window)||window.matchMedia('(pointer:coarse)').matches);

// Apply mob class to body immediately (belt-and-suspenders approach)
if(isMobile()){
  document.body.classList.add('mob');
  window._IS_MOBILE=true;
}
function vib(pat){if(!isMobile()||!navigator.vibrate)return;navigator.vibrate(pat);}

const ZONE_VIB={
  storm:[80,30,80,30,120],radiation:[200,40,60],
  rift:[40,20,40,20,40,20,160],nebula:[160],freeze:[30,15,30,15,30,15,30]
};
const CRYSTAL_VIB=55,ANOMALY_VIB=[200,50,120,50,200],WARP_VIB=[50,25,50,25,180];
const XP_VIB=[25,15,45],QUEST_VIB=[80,30,80,30,180],EXIT_VIB=[40];

// ═══════════════════════════════════════════════
// MOBILE TAB / SHEET SYSTEM
// ═══════════════════════════════════════════════
let mobActivePanel=null;

function switchMobTab(btn,panel){
  document.querySelectorAll('.mob-tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  if(panel==='map'||panel===mobActivePanel){closeMobSheet();if(panel==='map')mobActivePanel=null;return;}
  mobActivePanel=panel;openMobSheet(panel);vib(30);
}

function openMobSheet(panel){
  const meta={
    status:{ic:'⭐',label:'СТАТУС'},
    quests:{ic:'📋',label:'ЗАДАНИЯ'},
    suit:{ic:'🎨',label:'СКАФАНДР'},
    info:{ic:'ℹ️',label:'ИНФОРМАЦИЯ'},
  }[panel];
  if(!meta)return;
  document.getElementById('mob-sheet-ic').textContent=meta.ic;
  document.getElementById('mob-sheet-label').textContent=meta.label;
  const body=document.getElementById('mob-sheet-body');
  body.innerHTML='';
  const builders={status:buildStatusPanel,quests:buildQuestsPanel,suit:buildSuitSheetPanel,info:buildInfoPanel};
  builders[panel](body);
  document.getElementById('mob-sheet').classList.add('open');
  document.getElementById('mob-sheet-overlay').classList.add('open');
}

function closeMobSheet(){
  mobActivePanel=null;
  document.getElementById('mob-sheet').classList.remove('open');
  document.getElementById('mob-sheet-overlay').classList.remove('open');
  document.querySelectorAll('.mob-tab').forEach(t=>t.classList.remove('active'));
  const mapTab=document.querySelector('.mob-tab[data-panel="map"]');
  if(mapTab)mapTab.classList.add('active');
}

/* ── STATUS PANEL ── */
function buildStatusPanel(body){
  const xpInLevel=PL.xp%100,sp=Math.round(shield);
  const shieldClr=sp>60?'#44ddff':sp>25?'#ffaa00':'#ff4444';
  const zoneInfo=currentZone
    ?`<div class="ms-zone-card danger"><div style="font-family:'Orbitron',monospace;font-size:11px;color:${currentZone.badgeClr};margin-bottom:4px;">${currentZone.badge}</div><div>${currentZone.desc}</div></div>`
    :`<div class="ms-zone-card">🌌 Чистое пространство — никаких угроз</div>`;
  body.innerHTML=`
    <div class="ms-stat-grid">
      <div class="ms-stat-card">
        <div class="ms-stat-label">Опыт (XP)</div>
        <div class="ms-stat-val" id="mss-xp">${PL.xp}</div>
        <div class="ms-stat-sub">Уровень ${Math.floor(PL.xp/100)+1}</div>
        <div class="ms-bar-wrap"><div class="ms-bar" id="mss-xpbar" style="width:${xpInLevel}%;background:linear-gradient(90deg,#ffd700,#ff6600);"></div></div>
      </div>
      <div class="ms-stat-card">
        <div class="ms-stat-label">Кристаллы</div>
        <div class="ms-stat-val" id="mss-crys" style="color:#44ddff;">${PL.crys}</div>
        <div class="ms-stat-sub">из 10 собрано</div>
        <div class="ms-bar-wrap"><div class="ms-bar" id="mss-crysbar" style="width:${PL.crys*10}%;background:linear-gradient(90deg,#44ddff,#0088cc);"></div></div>
      </div>
      <div class="ms-stat-card">
        <div class="ms-stat-label">Щит</div>
        <div class="ms-stat-val" id="mss-shield" style="color:${shieldClr};">${sp}%</div>
        <div class="ms-stat-sub">${sp>60?'В норме':sp>25?'Повреждён':'⚠️ Критично'}</div>
        <div class="ms-bar-wrap"><div class="ms-bar" id="mss-shieldbar" style="width:${sp}%;background:${shieldClr};"></div></div>
      </div>
      <div class="ms-stat-card">
        <div class="ms-stat-label">Изучено</div>
        <div class="ms-stat-val" id="mss-visited" style="color:#00ff88;">${VISITED.size}</div>
        <div class="ms-stat-sub">из 6 профессий</div>
        <div class="ms-bar-wrap"><div class="ms-bar" id="mss-visitbar" style="width:${VISITED.size/6*100}%;background:linear-gradient(90deg,#00ff88,#00aa55);"></div></div>
      </div>
    </div>
    <div class="ms-stat-grid">
      <div class="ms-stat-card"><div class="ms-stat-label">Аномалии</div><div class="ms-stat-val" id="mss-anom" style="color:#ffd700;">${anomalyCount}</div><div class="ms-stat-sub">из 4 найдено</div></div>
      <div class="ms-stat-card"><div class="ms-stat-label">Легенды</div><div class="ms-stat-val" id="mss-devs" style="color:#cc88ff;">${devStarsFound}</div><div class="ms-stat-sub">из 8 встречено</div></div>
    </div>
    <div class="ms-section-title">Текущая зона</div>
    <div id="mss-zone">${zoneInfo}</div>`;
}

/* ── QUESTS PANEL ── */
function buildQuestsPanel(body){
  if(!QUESTS.length){body.innerHTML='<div style="color:rgba(255,255,255,.3);padding:20px;text-align:center;">Квестов пока нет</div>';return;}
  body.innerHTML=QUESTS.map(q=>{
    const pct=Math.min(1,q.progress()/q.total);
    return `<div class="ms-quest${q.done?' done':''}">
      <div class="ms-q-title">${q.icon} ${q.title}${q.done?'<span style="color:#00ff88;margin-left:auto">✓</span>':''}</div>
      <div class="ms-q-bar-w"><div class="ms-q-bar" style="width:${pct*100}%;background:${q.barClr};"></div></div>
      <div class="ms-q-status">${q.desc} — ${q.progress()}/${q.total}</div>
      <div class="ms-q-reward">${q.done?'🔓 '+q.reward:'→ '+q.reward}</div>
    </div>`;
  }).join('');
  const active=QUESTS.filter(q=>!q.done).length;
  const badge=document.getElementById('mtb-quests');
  if(badge){badge.textContent=active;badge.style.display=active>0?'block':'none';}
}

/* ── SUIT PANEL ── */
function buildSuitSheetPanel(body){
  const colHtml=SUIT_COLORS.map(sc=>{
    const lk=PL.xp<sc.xpReq;
    return `<div class="ms-swatch${suitColor===sc.id?' active':''}${lk?' locked':''}" style="background:${sc.hex}" title="${sc.label}" ${lk?'':'onclick="mobSetSuitColor(\''+sc.id+'\',\''+sc.label+'\')"'}></div>`;
  }).join('');
  const icHtml=SUIT_ICONS.map(si=>{
    const lk=PL.xp<si.xpReq;
    return `<div class="ms-icon-btn${suitIcon===si.id?' active':''}${lk?' locked':''}" ${lk?'':'onclick="mobSetSuitIcon(\''+si.id+'\',\''+si.label+'\')"'}>${lk?'🔒':si.icon}</div>`;
  }).join('');
  const nextLock=[...SUIT_COLORS,...SUIT_ICONS].filter(x=>x.xpReq>PL.xp).sort((a,b)=>a.xpReq-b.xpReq)[0];
  body.innerHTML=`
    <div class="ms-suit-section"><div class="ms-suit-title">Цвет скафандра</div><div class="ms-swatches">${colHtml}</div></div>
    <div class="ms-suit-section"><div class="ms-suit-title">Значок на шлеме</div><div class="ms-icons">${icHtml}</div></div>
    <div class="ms-xp-hint">${nextLock?`🔓 Следующий разблокируется при ${nextLock.xpReq} XP`:'🌟 Всё разблокировано!'}</div>`;
}
window.mobSetSuitColor=function(id,label){suitColor=id;toast('🎨 '+label,'#cc88ff');vib(35);buildSuitPanel();if(mobActivePanel==='suit')openMobSheet('suit');};
window.mobSetSuitIcon=function(id,label){suitIcon=id;toast('✨ '+label,'#cc88ff');vib(35);buildSuitPanel();if(mobActivePanel==='suit')openMobSheet('suit');};

/* ── INFO PANEL ── */
function buildInfoPanel(body){
  const sceneText=scene==='galaxy'?'🌌 Галактика':'💻 Программирование';
  const el=Date.now()-sessionStart;const m=Math.floor(el/60000),s=Math.floor(el/1000)%60;
  body.innerHTML=`
    <div class="ms-info-row"><span class="ms-info-ic">🌍</span><div class="ms-info-text">Локация<br><span class="ms-info-val">${sceneText}</span></div></div>
    <div class="ms-info-row"><span class="ms-info-ic">⏱</span><div class="ms-info-text">Время в сессии<br><span class="ms-info-val">${m}:${s<10?'0':''}${s}</span></div></div>
    <div class="ms-info-row"><span class="ms-info-ic">🎮</span><div class="ms-info-text">Управление<br><span style="color:rgba(255,255,255,.5);font-size:11px;">D-pad — движение · E — взаимодействие</span></div></div>
    <div class="ms-info-row"><span class="ms-info-ic">📳</span><div class="ms-info-text">Вибрация<br><span style="color:rgba(255,255,255,.5);font-size:11px;">Срабатывает при входе в опасные зоны, находках кристаллов и аномалий</span></div></div>
    <div style="margin-top:14px;padding:12px;background:rgba(100,200,255,.04);border:1px solid rgba(100,200,255,.1);border-radius:10px;">
      <div style="font-family:'Orbitron',monospace;font-size:9px;color:rgba(100,200,255,.6);margin-bottom:6px;letter-spacing:1px;">ЛЕГЕНДА</div>
      <div style="font-size:11px;color:rgba(255,255,255,.4);line-height:1.8;">⚡ Кристаллы — собери все 10 в системе<br>✨ Аномалии — скрытые объекты в галактике<br>⭐ Легенды — великие программисты<br>🌀 Варп-врата — телепортация по галактике<br>⚠️ Опасные зоны — вибрация при входе</div>
    </div>`;
}

/* ── LIVE REFRESH ── */
function mobRefresh(){
  if(!isMobile()||!mobActivePanel)return;
  if(mobActivePanel==='status'){
    const up=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
    const uw=(id,w)=>{const e=document.getElementById(id);if(e)e.style.width=w;};
    const sp=Math.round(shield),xpL=PL.xp%100,shClr=sp>60?'#44ddff':sp>25?'#ffaa00':'#ff4444';
    up('mss-xp',PL.xp);up('mss-crys',PL.crys);up('mss-visited',VISITED.size);
    up('mss-anom',anomalyCount);up('mss-devs',devStarsFound);
    const se=document.getElementById('mss-shield');if(se){se.textContent=sp+'%';se.style.color=shClr;}
    uw('mss-xpbar',xpL+'%');uw('mss-crysbar',PL.crys*10+'%');uw('mss-shieldbar',sp+'%');
    uw('mss-visitbar',VISITED.size/6*100+'%');
    const ze=document.getElementById('mss-zone');
    if(ze){ze.innerHTML=currentZone?`<div class="ms-zone-card danger"><div style="font-family:'Orbitron',monospace;font-size:11px;color:${currentZone.badgeClr};margin-bottom:4px;">${currentZone.badge}</div><div>${currentZone.desc}</div></div>`:'<div class="ms-zone-card">🌌 Чистое пространство — никаких угроз</div>';}
  } else if(mobActivePanel==='quests'){
    const body=document.getElementById('mob-sheet-body');if(body)buildQuestsPanel(body);
  }
}

/* ── ZONE PILL (mobile compact notification) ── */
let _pillT=null;
function showMobZonePill(text,color){
  if(!isMobile())return;
  const p=document.getElementById('mob-zone-pill');if(!p)return;
  p.textContent=text;p.style.borderColor=color+'55';p.style.color=color;p.style.display='block';
  p.style.animation='none';void p.offsetWidth;p.style.animation='pillIn .3s cubic-bezier(.34,1.56,.64,1)';
  if(_pillT)clearTimeout(_pillT);_pillT=setTimeout(()=>{p.style.display='none';},3200);
}

/* ── VIBRATION WATCHERS ── */
let _lCrys=0,_lAnom=0,_lZone=null,_lDevs=0;
const _warpEl=document.getElementById('warp-flash');
const _warpObs=new MutationObserver(()=>{if(_warpEl.classList.contains('pop'))vib(WARP_VIB);});
_warpObs.observe(_warpEl,{attributes:true,attributeFilter:['class']});

function checkVibrations(){
  if(!isMobile())return;
  if(PL.crys>_lCrys){vib(CRYSTAL_VIB);_lCrys=PL.crys;}
  if(anomalyCount>_lAnom){vib(ANOMALY_VIB);_lAnom=anomalyCount;}
  if(devStarsFound>_lDevs){vib(XP_VIB);_lDevs=devStarsFound;}
  if(currentZone!==_lZone){
    if(currentZone){vib(ZONE_VIB[currentZone.type]||[60,20,100]);showMobZonePill(currentZone.badge,currentZone.badgeClr);}
    else{vib(EXIT_VIB);}
    _lZone=currentZone;
  }
  // Quest complete vibration
  for(const q of QUESTS){if(q.done&&!q._vibrated){q._vibrated=true;vib(QUEST_VIB);}}
}

/* ── HOOK INTO updHUD ── */
let _mobCtr=0;
const _origUpdHUD=updHUD;
window.updHUD=function(){
  _origUpdHUD();
  if(++_mobCtr>=8){_mobCtr=0;mobRefresh();checkVibrations();}
};

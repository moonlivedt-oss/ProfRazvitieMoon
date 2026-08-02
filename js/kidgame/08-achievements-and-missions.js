// ════════════════════════════════════════════════════
// ACHIEVEMENTS
// ════════════════════════════════════════════════════
const ACHIEVEMENTS=[
  {id:'first_steps',icon:'🌱',name:'Первые шаги',desc:'Напиши первую строку кода'},
  {id:'builder5',icon:'🏗️',name:'Строитель',desc:'Создай 5 фигур',progress:true,max:5},
  {id:'architect',icon:'🏛️',name:'Архитектор',desc:'5+ фигур в одном запуске'},
  {id:'artist',icon:'🎨',name:'Художник',desc:'5 разных цветов',progress:true,max:5},
  {id:'explorer',icon:'🧭',name:'Исследователь',desc:'Попробуй 4 инструмента'},
  {id:'folders3',icon:'📁',name:'Организатор',desc:'Создай 3 папки'},
  {id:'lines50',icon:'✍️',name:'Кодер',desc:'50 строк кода'},
  {id:'loop_master',icon:'🔄',name:'Мастер циклов',desc:'Используй ПОВТОР'},
  {id:'clean_code',icon:'🧹',name:'Чистый код',desc:'Удали объект'},
  {id:'microscope',icon:'🔬',name:'Микроскоп',desc:'Зум > 200%'},
  {id:'traveler',icon:'🗺️',name:'Путешественник',desc:'Используй Руку'},
  {id:'photographer',icon:'📷',name:'Фотограф',desc:'Сохрани PNG'},
  {id:'stamper',icon:'🔖',name:'Штампист',desc:'Штамп 5 раз',progress:true,max:5},
  {id:'starmaker',icon:'⭐',name:'Звездочёт',desc:'Нарисуй звезду'},
  {id:'writer',icon:'✍️',name:'Автор',desc:'Добавь текст'},
  {id:'time_lord',icon:'⏪',name:'Властелин времени',desc:'Нажми Ctrl+Z'},
  {id:'animator',icon:'🎬',name:'Аниматор',desc:'Запусти анимацию',secret:false},
  {id:'studio_user',icon:'✦',name:'Студент студии',desc:'Открой Студию',secret:false},
  {id:'night_watch',icon:'🌙',name:'Ночной кодер',desc:'Тёмная тема + фигура',secret:true},
  {id:'destroyer',icon:'💥',name:'Разрушитель',desc:'Удали 10 объектов',progress:true,max:10,secret:true},
  {id:'polyglot',icon:'🌍',name:'Полиглот',desc:'English код',secret:true},
  {id:'firefly',icon:'🔆',name:'Светлячок',desc:'5 жёлтых кругов',secret:true},
  {id:'all_colors',icon:'🌈',name:'Радуга',desc:'10 разных цветов',secret:true},
  {id:'ghostly',icon:'👻',name:'Призрак',desc:'Используй ПРОЗРАЧНОСТЬ',secret:true},
  {id:'galaxy_brain',icon:'🌌',name:'Галактика',desc:'Звёздный фон',secret:true},
];

function checkAch(id,cond){if(state.achievements[id])return;if(cond()){state.achievements[id]=true;saveState();showAchToast(id);renderAchievements();}}
function checkAchievements(newShapes,code){
  checkAch('first_steps',()=>!!code.trim());
  checkAch('builder5',()=>state.shapes.length>=5);
  checkAch('architect',()=>newShapes.length>=5);
  const colors=new Set(state.shapes.map(s=>s.colorName).filter(Boolean));
  checkAch('artist',()=>colors.size>=5);
  checkAch('lines50',()=>countLines(state.files)>=50);
  if(code.toUpperCase().includes('ПОВТОР')||code.toUpperCase().includes('REPEAT')) checkAch('loop_master',()=>true);
  if(state.theme==='dark') checkAch('night_watch',()=>newShapes.length>0);
  if(state.lang==='en') checkAch('polyglot',()=>newShapes.length>0);
  const yc=state.shapes.filter(s=>s.type==='circle'&&(s.colorName==='ЖЁЛТЫЙ'||s.colorName==='YELLOW'));
  checkAch('firefly',()=>yc.length>=5);
  checkAch('all_colors',()=>colors.size>=10);
  checkAch('starmaker',()=>state.shapes.some(s=>s.type==='star'));
  checkAch('writer',()=>state.shapes.some(s=>s.type==='text'));
  if(code.toUpperCase().includes('ПРОЗРАЧНОСТЬ')||code.toUpperCase().includes('OPACITY')) checkAch('ghostly',()=>true);
  if(code.toUpperCase().match(/ДВИГАТЬ|ПРЫГАТЬ|ПУЛЬС|ВРАЩАТЬ|МИГАТЬ|ПЛЫТЬ|MOVE|BOUNCE|PULSE|SPIN|FADE|DRIFT/)) checkAch('animator',()=>true);
  renderAchievements(); updateCounters();
}

function showAchToast(id){const a=ACHIEVEMENTS.find(a=>a.id===id);if(!a)return;document.getElementById('toast-icon').textContent=a.icon;document.getElementById('toast-name').textContent=a.name;const t=document.getElementById('ach-toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000);}
function renderAchievements(){
  const list=document.getElementById('ach-list');if(!list)return;
  list.innerHTML=ACHIEVEMENTS.map(a=>{
    const done=!!state.achievements[a.id];
    const prog=a.progress?(() => {
      if(a.id==='builder5')return Math.min(state.shapes.length,a.max);
      if(a.id==='artist')return Math.min(new Set(state.shapes.map(s=>s.colorName).filter(Boolean)).size,a.max);
      if(a.id==='stamper')return Math.min(state._stamps||0,a.max);
      if(a.id==='destroyer')return Math.min(state._deletedCount||0,a.max);
      return 0;
    })():null;
    return`<div class="ach-item ${done?'done':''} ${a.secret&&!done?'secret':''}"><div class="ach-icon">${a.secret&&!done?'🔒':a.icon}</div><div class="ach-info"><div class="ach-name">${a.secret&&!done?'???':a.name}</div><div class="ach-desc">${a.secret&&!done?'Секретное достижение':a.desc}${prog!==null?` (${prog}/${a.max})`:''}${done?' — ПОЛУЧЕНО':''}</div></div><div class="ach-badge">${done?'✅':''}</div></div>`;
  }).join('');
}
function openAchievements(){document.getElementById('achievements-panel').classList.add('open');checkAch('studio_user',()=>true);}
function closeAchievements(){document.getElementById('achievements-panel').classList.remove('open');}

// ════════════════════════════════════════════════════
// MISSIONS
// ════════════════════════════════════════════════════
const MISSIONS=[
  {id:'m_first_run',title:'🚀 Первый запуск',desc:'Нажми Запуск и посмотри результат',check:()=>state.shapes.length>0,xp:10},
  {id:'m_3_shapes',title:'🎨 Три фигуры',desc:'Нарисуй хотя бы 3 фигуры',check:()=>state.shapes.length>=3,xp:20},
  {id:'m_circle',title:'⭕ Кружочек',desc:'Нарисуй хотя бы один круг',check:()=>state.shapes.some(s=>s.type==='circle'),xp:15},
  {id:'m_5_colors',title:'🌈 Радуга красок',desc:'Используй 5 разных цветов',check:()=>new Set(state.shapes.map(s=>s.color)).size>=5,xp:25},
  {id:'m_house',title:'🏠 Домик',desc:'Прямоугольник + треугольник вместе',check:()=>state.shapes.some(s=>s.type==='rect')&&state.shapes.some(s=>s.type==='triangle'),xp:30},
  {id:'m_star',title:'⭐ Звёздочка',desc:'Нарисуй звезду командой ЗВЕЗДА',check:()=>state.shapes.some(s=>s.type==='star'),xp:20},
  {id:'m_text',title:'✍️ Надпись',desc:'Добавь текст командой ТЕКСТ',check:()=>state.shapes.some(s=>s.type==='text'),xp:20},
  {id:'m_10_shapes',title:'🏗️ Архитектор',desc:'Создай 10 и более объектов',check:()=>state.shapes.length>=10,xp:40},
  {id:'m_animate',title:'🎬 Аниматор',desc:'Запусти анимацию фигуры',check:()=>animPlaying||state.animations.length>0,xp:35},
  {id:'m_export',title:'📸 Поделись',desc:'Сохрани рисунок как PNG',check:()=>state._exported,xp:25},
];

function checkMissions(){
  let any=false;
  for(const m of MISSIONS){
    if(!state.missionsDone[m.id]&&m.check()){
      state.missionsDone[m.id]=true; showMissionToast(m);
      playSound('achievement'); state.xp=(state.xp||0)+m.xp;
      updateXP(); any=true;
    }
  }
  if(any){renderMissions();saveState();}
  updateMissionBadge();
}
function showMissionToast(m){const t=document.getElementById('mission-toast');document.getElementById('mission-toast-desc').textContent=`${m.title} — +${m.xp} XP`;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);}
function renderMissions(){
  const list=document.getElementById('missions-list');if(!list)return;
  let done=0;
  list.innerHTML=MISSIONS.map(m=>{const isDone=!!state.missionsDone[m.id];if(isDone)done++;return`<div class="mission-item ${isDone?'done':''}"><div class="mission-title">${m.title}</div><div class="mission-desc">${m.desc}</div><div class="mission-reward">+${m.xp} XP</div></div>`;}).join('');
  updateMissionBadge(done);
}
function updateMissionBadge(done){
  const badge=document.getElementById('mission-badge'),infoBadge=document.getElementById('info-missions');
  const d=done!==undefined?done:MISSIONS.filter(m=>state.missionsDone[m.id]).length;
  if(badge) badge.textContent=`${d}/${MISSIONS.length}`;
  if(infoBadge) infoBadge.textContent=`${d}/${MISSIONS.length}`;
  if(badge) badge.style.background=d===MISSIONS.length?'var(--success)':'var(--accent2)';
}
function updateXP(){
  document.getElementById('xp-val').textContent=state.xp||0;
  document.getElementById('xp-bar-fill').style.width=Math.min(100,(state.xp||0)/300*100)+'%';
}


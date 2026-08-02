// ════════════════════════════════════════════════════
// PERSISTENCE
// ════════════════════════════════════════════════════
function saveState(){
  try{localStorage.setItem('yca-state-v3',JSON.stringify({mode:state.mode,lang:state.lang,theme:state.theme,files:state.files,activeFileId:state.activeFileId,shapes:state.shapes,achievements:state.achievements,missionsDone:state.missionsDone,xp:state.xp||0,bgType:state.bgType,bgColor1:state.bgColor1,bgColor2:state.bgColor2,bgAngle:state.bgAngle,bgPattern:state.bgPattern||'none',bgEffect:state.bgEffect||'none',animations:state.animations,_stamps:state._stamps||0,_exported:state._exported||false,_deletedCount:state._deletedCount||0,_errorsSeen:state._errorsSeen||0}));}catch(e){}
}
function loadState(){
  try{const s=JSON.parse(localStorage.getItem('yca-state-v3'));if(!s)return;Object.assign(state,s);fileIdCounter=findMaxId(state.files)+1;}catch(e){}
}
function findMaxId(nodes){let m=0;for(const n of nodes){m=Math.max(m,n.id||0);if(n.children)m=Math.max(m,findMaxId(n.children));}return m;}
function applyLoadedState(){
  document.body.dataset.theme=state.theme;
  document.getElementById('mode-novice').classList.toggle('active',state.mode==='novice');
  document.getElementById('mode-beginner').classList.toggle('active',state.mode==='beginner');
  document.getElementById('lang-ru').classList.toggle('active',state.lang==='ru');
  document.getElementById('lang-en').classList.toggle('active',state.lang==='en');
  document.getElementById('theme-light').classList.toggle('active',state.theme==='light');
  document.getElementById('theme-dark').classList.toggle('active',state.theme==='dark');
  renderFileTree(); updateCounters(); renderAchievements(); renderMissions(); updateXP();
  if(state.activeFileId){const f=getFile(state.activeFileId);if(f){editor.value=f.content||'';updateLineNumbers();updateHighlight();}}
  if(state.bgEffect==='stars'){bgAnimEnabled=true;}
}

// ── RESIZE ──
const resizeHandle=document.getElementById('resize-handle');
const rightPanel=document.getElementById('right-panel');
let resizeDrag=false,resizeStart=0,resizeStartW=380;
resizeHandle.addEventListener('mousedown',e=>{resizeDrag=true;resizeStart=e.clientX;resizeStartW=rightPanel.offsetWidth;document.body.style.userSelect='none';});
document.addEventListener('mousemove',e=>{if(!resizeDrag)return;const nw=resizeStartW-(e.clientX-resizeStart);rightPanel.style.flex=`0 0 ${Math.max(280,Math.min(600,nw))}px`;resizeCanvas();});
document.addEventListener('mouseup',()=>{resizeDrag=false;document.body.style.userSelect='';});

// ── KEYBOARD ──
document.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.key==='Enter'){e.preventDefault();runCode();}
  if(e.ctrlKey&&!e.shiftKey&&e.key==='z'){e.preventDefault();undoAction();}
  if(e.ctrlKey&&(e.key==='y'||(e.shiftKey&&e.key==='z'))){e.preventDefault();redoAction();}
  if(e.key==='Escape'){stampSource=null;closeStudio();closeRef();}
  if(e.ctrlKey&&e.key==='s'){e.preventDefault();if(state.activeFileId){const f=getFile(state.activeFileId);if(f){f.content=editor.value;saveState();showHint('💾 Сохранено!');}}};
});

// ── INIT ──
window.addEventListener('load',()=>{
  loadState(); applyLoadedState();
  resizeCanvas(); render();
  if(bgAnimEnabled){initStars();}

  if(state.files.length===0){
    const folder={id:newId(),type:'folder',name:'Мой проект',children:[]};
    const file={id:newId(),type:'file',name:'сцена.код',content:`// 🏠 Юный Код-Архитектор v3
// Нажми ▶ Запуск чтобы увидеть результат
// Или открой ✦ Студию для визуального редактора!
// Ctrl+Enter = запуск  |  Ctrl+Z = отмена

// Градиентный фон
ГРАДИЕНТ ТЁМНОСИНИЙ ИНДИГО 135

// Стены дома
ПРЯМОУГОЛЬНИК 120 160 200 140 КОРИЧНЕВЫЙ
// Крыша
ТРЕУГОЛЬНИК 220 160 240 120 МАЛИНОВЫЙ
// Дверь
ПРЯМОУГОЛЬНИК 195 240 50 60 КОРИЧНЕВЫЙ
// Окна
ПРЯМОУГОЛЬНИК 135 190 45 45 ГОЛУБОЙ
ПРЯМОУГОЛЬНИК 260 190 45 45 ГОЛУБОЙ

// Звёзды в небе
ЗВЕЗДА 380 80 25 ЗОЛОТОЙ 5
ЗВЕЗДА 80 60 18 ЖЁЛТЫЙ 5
ЗВЕЗДА 320 40 15 ЖЁЛТЫЙ 4

// Подпись
ТЕКСТ 145 340 МОЙ ДОМ 22 БЕЛЫЙ

// Анимация! (нужно нажать ▶ Анимация)
ПРЫГАТЬ 4 30 2
ПУЛЬС 5 0.8 1.2 3`};
    folder.children.push(file); state.files.push(folder);
    state.activeFileId=file.id; editor.value=file.content;
    updateLineNumbers(); updateHighlight(); renderFileTree(); updateCounters();
    
    saveState();
  }
});
window.addEventListener('resize',()=>{resizeCanvas();if(bgAnimEnabled&&stars.length>0)initStars();});


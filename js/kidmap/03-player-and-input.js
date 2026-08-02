// ═══════════════════════════════════════════════
// PLAYER
// ═══════════════════════════════════════════════
const PL={x:1600,y:1480,spd:3.4,rad:18,vx:0,vy:0,frame:0,ft:0,moving:false,trail:[],boost:0,xp:0,crys:0};

// Camera
const CAM={x:0,y:0};

// Parallax offset (mouse-based, subtle)
const PAR={x:0,y:0};

// Ambient light pulse colors per system
const AMBIENT_CLR={system:'rgba(0,150,255,.025)', galaxy:'rgba(60,0,120,.02)'};

// Visited planets tracker
const VISITED=new Set();

// ── QUESTS ───────────────────────────────────────────────────────────────────
const QUESTS=[
  {id:'q_anom', title:'Первооткрыватель', icon:'🌟',
   desc:'Найди 3 космические аномалии',
   check:()=>anomalyCount>=3,
   progress:()=>Math.min(anomalyCount,3), total:3,
   barClr:'#ffd700',
   reward:'Разблокируй систему Медицины',
   unlocks:'med', done:false},
  {id:'q_crys', title:'Кристальный охотник', icon:'💎',
   desc:'Собери все 10 кристаллов в системе',
   check:()=>PL.crys>=10,
   progress:()=>Math.min(PL.crys,10), total:10,
   barClr:'#44ddff',
   reward:'Разблокируй систему Образования',
   unlocks:'edu', done:false},
  {id:'q_visit', title:'Полное погружение', icon:'🔭',
   desc:'Изучи все 6 профессий Программирования',
   check:()=>VISITED.size>=6,
   progress:()=>VISITED.size, total:6,
   barClr:'#00ff88',
   reward:'Разблокируй систему Искусства',
   unlocks:'art', done:false},
];

// ── SUIT CUSTOMIZER ───────────────────────────────────────────────────────────
const SUIT_COLORS=[
  {id:'default', hex:'#c8d8ff', label:'Стандарт', xpReq:0},
  {id:'green',   hex:'#aaffcc', label:'Эколог',   xpReq:30},
  {id:'gold',    hex:'#ffd88a', label:'Золотой',  xpReq:60},
  {id:'red',     hex:'#ffaaaa', label:'Марс',     xpReq:100},
  {id:'purple',  hex:'#ddaaff', label:'Нептун',   xpReq:150},
  {id:'pink',    hex:'#ffaadd', label:'Веста',    xpReq:200},
  {id:'cyan',    hex:'#aaffee', label:'Ледяной',  xpReq:250},
  {id:'dark',    hex:'#334466', label:'Стелс',    xpReq:300},
];
const SUIT_ICONS=[
  {id:'none',  icon:'✦', label:'Нет',          xpReq:0},
  {id:'star',  icon:'⭐', label:'Звезда',       xpReq:50},
  {id:'rocket',icon:'🚀', label:'Ракета',       xpReq:80},
  {id:'atom',  icon:'⚛️', label:'Атом',         xpReq:120},
  {id:'bolt',  icon:'⚡', label:'Молния',       xpReq:180},
  {id:'gem',   icon:'💎', label:'Кристалл',     xpReq:220},
];
let suitColor='default', suitIcon='none';
let suitPanelOpen=false;

// ── RESULTS / session stats ───────────────────────────────────────────────────
let sessionStart=0, sessionXP=0, showingResults=false;

// Particles & float texts
const PARTS=[];
function spark(x,y,c,n=12){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=Math.random()*3+1;PARTS.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,c,r:Math.random()*3+1.5});}}
const FTXT=[];
function floatTxt(x,y,t,c='#ffd700'){FTXT.push({x,y,t,c,life:1,vy:-1.1});}

// Click ripples
const RIPPLES=[];
function addRipple(x,y,c='rgba(100,200,255,.6)'){RIPPLES.push({x,y,r:0,life:1,c});}

// ═══════════════════════════════════════════════
// INPUT
// ═══════════════════════════════════════════════
const K={};
const KM={w:'kw',a:'ka',s:'ks',d:'kd',ArrowUp:'kw',ArrowDown:'ks',ArrowLeft:'ka',ArrowRight:'kd'};
let eHot=0,ePress=[],MO=false,NEAR=null;

addEventListener('keydown',e=>{
  K[e.key]=true;
  if(KM[e.key])document.getElementById(KM[e.key])?.classList.add('lit');
  if((e.key==='e'||e.key==='E')&&!introActive)pressE();
  if(e.key==='Escape'&&MO)closeModal();
});
addEventListener('keyup',e=>{K[e.key]=false;if(KM[e.key])document.getElementById(KM[e.key])?.classList.remove('lit');});

document.querySelectorAll('.db').forEach(b=>{
  const go=p=>{const d=b.dataset.d;if(d==='up')K.w=p;else if(d==='down')K.s=p;else if(d==='left')K.a=p;else if(d==='right')K.d=p;else if(d==='e'&&p&&!introActive)pressE();p?b.classList.add('pr'):b.classList.remove('pr');};
  b.addEventListener('touchstart',e=>{e.preventDefault();go(true);},{passive:false});
  b.addEventListener('touchend',e=>{e.preventDefault();go(false);},{passive:false});
  b.addEventListener('mousedown',()=>go(true));b.addEventListener('mouseup',()=>go(false));
});

function pressE(){
  const ke=document.getElementById('ke');
  if(eHot>0){toast('🔥 Перегрев! Подожди...','#ff4444');return;}
  const now=Date.now();
  ePress=ePress.filter(t=>now-t<2000);ePress.push(now);
  if(ePress.length>=4){eHot=4000;ePress=[];ke.classList.add('hot');ke.textContent='🔥';toast('🔥 Перегрев кнопки E!','#ff4444');return;}
  ke.classList.remove('glow');void ke.offsetWidth;ke.classList.add('glow');
  if(NEAR)doInteract(NEAR);
}

// ═══════════════════════════════════════════════
// INTRO
// ═══════════════════════════════════════════════
// Start warp intro
setTimeout(tickIntro,50);

document.getElementById('intro-btn').onclick=()=>{
  const el=document.getElementById('intro');
  el.classList.add('hide');
  setTimeout(()=>{el.style.display='none';introActive=false;frozen=false;toast('🚀 Галактика профессий ждёт тебя!','#64C8FF');renderQuests();},500);
};


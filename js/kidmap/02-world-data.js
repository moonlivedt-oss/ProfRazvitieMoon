// ═══════════════════════════════════════════════
// SOLAR SYSTEM DATA
// ═══════════════════════════════════════════════
const SUBPROFS=[
  {id:'gamedev',name:'Разработчик игр',     icon:'🎮',color:'#ff6644',orbitR:240,orbitSpd:.0042,angle:.5, r:46,
   desc:'Создаёшь игровые миры, механики и персонажей. Unity, Unreal Engine, Python — твои инструменты!',
   links:[{l:'🎮 Играть: Юный Код-Архитектор',u:'/pages/ChildProfession.html',p:true}],
   fact:'Игровая индустрия зарабатывает больше, чем Голливуд и музыка вместе взятые 🎬'},
  {id:'webdev', name:'Разработчик сайтов',  icon:'🌐',color:'#44aaff',orbitR:340,orbitSpd:.0031,angle:2.3,r:42,
   desc:'Создаёшь сайты, которые видят миллионы людей. HTML, CSS, JavaScript — основа веба!',
   links:[{l:'🌐 Играть: Веб-Детектив',u:'/pages/404.html',p:true}],
   fact:'Каждую секунду в интернете появляется около 10 новых сайтов 🌍'},
  {id:'aidev',  name:'Разработчик ИИ',      icon:'🤖',color:'#00ffaa',orbitR:440,orbitSpd:.0026,angle:4.1,r:44,
   desc:'Создаёшь системы, которые учатся и думают. Python, TensorFlow, PyTorch — главные инструменты!',
   links:[],
   fact:'ChatGPT набрал 100 млн пользователей за 2 месяца — абсолютный рекорд истории 🚀'},
  {id:'appdev', name:'Разработчик приложений',icon:'📱',color:'#ffaa00',orbitR:540,orbitSpd:.0022,angle:1.0,r:41,
   desc:'Мобильные приложения изменили мир. iOS и Android ждут твоих идей — 6 млрд смартфонов!',
   links:[],
   fact:'Среднестатистический человек использует 10 приложений каждый день 📲'},
  {id:'osdev',  name:'Разработчик ОС',       icon:'🖥️',color:'#ff44aa',orbitR:640,orbitSpd:.0018,angle:3.5,r:40,
   desc:'Операционные системы — фундамент цифрового мира. Windows, Linux, macOS — созданы людьми, как ты!',
   links:[],
   fact:'Linux запущен на 96% всех серверов мира и написан добровольцами 🐧'},
  {id:'dbdev',  name:'Разработчик БД',       icon:'🗄️',color:'#aa88ff',orbitR:740,orbitSpd:.0015,angle:5.5,r:38,
   desc:'Базы данных хранят всю информацию мира. Без них не работал бы ни один сайт или сервис!',
   links:[],
   fact:'SQL — язык баз данных, созданный в 1974 году, до сих пор используется везде 💾'},
];

// ═══════════════════════════════════════════════
// GALAXY DATA
// ═══════════════════════════════════════════════
const SYSTEMS=[
  {id:'prog', x:1600,y:1300,r:72, locked:false,icon:'💻',color:'#00b4ff',glow:'rgba(0,180,255,.35)',  name:'Программирование',           sub:'IT и технологии',
   desc:'Мир кода, алгоритмов и цифровых технологий. 6 направлений профессий ждут тебя!'},
  {id:'serv', x:520, y:520,  r:62, locked:true, icon:'🛒',color:'#ff9944',glow:'rgba(255,153,68,.32)',  name:'Сфера услуг и торговли',     sub:'Продажи, сервис, маркетинг',
   desc:'Огромный мир торговли, сервиса и клиентских отношений. Менеджеры, маркетологи, продавцы — специалисты, без которых не работает ни одна компания!'},
  {id:'ind',  x:2760,y:490,  r:66, locked:true, icon:'⚙️',color:'#ff5533',glow:'rgba(255,85,51,.3)',    name:'Промышленность и производство',sub:'Инженеры и технологи',
   desc:'Заводы, фабрики, высокотехнологичное производство. Инженеры-технологи, операторы ЧПУ, конструкторы — создают всё материальное вокруг нас!'},
  {id:'bld',  x:340, y:2020, r:60, locked:true, icon:'🏗️',color:'#ffd700',glow:'rgba(255,215,0,.3)',   name:'Строительство',              sub:'Архитекторы и строители',
   desc:'Дома, мосты, небоскрёбы и целые города. Архитекторы, прорабы, проектировщики — люди, которые буквально строят мир своими руками!'},
  {id:'tran', x:3020,y:920,  r:58, locked:true, icon:'🚚',color:'#44ddff',glow:'rgba(68,221,255,.28)',  name:'Транспорт и логистика',      sub:'Движение и доставка',
   desc:'Самолёты, корабли, поезда, курьерские сети. Логисты, диспетчеры, пилоты — обеспечивают движение товаров и людей по всему миру!'},
  {id:'med',  x:2900,y:1950, r:64, locked:true, icon:'🏥',color:'#ff4477',glow:'rgba(255,68,119,.32)',  name:'Медицина',                   sub:'Врачи и целители',
   desc:'Самая важная профессия — сохранять жизни и здоровье. Хирурги, терапевты, фармацевты, медсёстры — стоят на страже каждого из нас!'},
  {id:'edu',  x:700, y:1920, r:60, locked:true, icon:'📚',color:'#00ffcc',glow:'rgba(0,255,204,.28)',   name:'Образование и наука',        sub:'Учителя и исследователи',
   desc:'Учёные открывают законы вселенной, учителя передают знания новым поколениям. Без науки и образования нет прогресса!'},
  {id:'art',  x:2350,y:2300, r:58, locked:true, icon:'🎨',color:'#dd44ff',glow:'rgba(221,68,255,.3)',   name:'Искусство и культура',       sub:'Творцы и художники',
   desc:'Художники, режиссёры, дизайнеры, музыканты — делают жизнь ярче и богаче. Творческие профессии соединяют красоту и смысл!'},
  {id:'law',  x:1020,y:2380, r:56, locked:true, icon:'⚖️',color:'#e8c87a',glow:'rgba(232,200,122,.3)', name:'Право и госслужба',          sub:'Юристы и государство',
   desc:'Юристы, прокуроры, судьи, госслужащие — создают и защищают правила, по которым живёт общество. Справедливость в их руках!'},
];

// ═══════════════════════════════════════════════
// DECORATIONS
// ═══════════════════════════════════════════════
// Shared far stars (screen-fixed)
const FAR_STARS=Array.from({length:400},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*.9+.1,a:Math.random()*.6+.2,tw:Math.random()*7,ts:Math.random()*.012+.003}));

// System world stars
const SYS_STARS=Array.from({length:260},()=>({x:Math.random()*SW,y:Math.random()*SH,r:Math.random()*1.7+.2,a:Math.random()*.7+.2,tw:Math.random()*7,ts:Math.random()*.02+.006,clr:['#fff','#adf','#fda','#daf'][Math.floor(Math.random()*4)]}));
// Galaxy world stars
const GAL_STARS=Array.from({length:300},()=>({x:Math.random()*GW,y:Math.random()*GH,r:Math.random()*1.8+.2,a:Math.random()*.65+.2,tw:Math.random()*7,ts:Math.random()*.018+.005,clr:['#fff','#adf','#fda'][Math.floor(Math.random()*3)]}));

// System asteroids
const SYS_AST=Array.from({length:28},()=>({x:Math.random()*SW,y:Math.random()*SH,r:4+Math.random()*13,rot:Math.random()*7,rs:(Math.random()-.5)*.018,a:.15+Math.random()*.3,c:['#3a3a55','#2a3050','#4a3a3a'][Math.floor(Math.random()*3)]}));
// Galaxy asteroids
const GAL_AST=Array.from({length:38},()=>({x:Math.random()*GW,y:Math.random()*GH,r:4+Math.random()*14,rot:Math.random()*7,rs:(Math.random()-.5)*.02,a:.18+Math.random()*.32,c:['#3a3a50','#4a3a30','#2a3040'][Math.floor(Math.random()*3)]}));

// Nebulae (galaxy)
const NEBULAE=[
  {x:500,  y:400,  rx:500,ry:300,c:'rgba(50,0,120,.24)',  rot:.2},
  {x:2760, y:490,  rx:480,ry:290,c:'rgba(120,40,0,.18)',   rot:-.3},
  {x:600,  y:1950, rx:470,ry:300,c:'rgba(100,0,100,.18)',  rot:.5},
  {x:2900, y:1950, rx:430,ry:270,c:'rgba(0,80,50,.15)',    rot:-.1},
  {x:1700, y:900,  rx:550,ry:340,c:'rgba(8,25,110,.14)',   rot:.1},
  {x:1200, y:1700, rx:380,ry:240,c:'rgba(0,60,120,.13)',   rot:.3},
  {x:2400, y:1200, rx:320,ry:200,c:'rgba(80,0,80,.12)',    rot:-.2},
  {x:3020, y:900,  rx:360,ry:220,c:'rgba(0,80,140,.13)',   rot:.15},
  {x:350,  y:1300, rx:310,ry:200,c:'rgba(80,40,0,.12)',    rot:-.4},
];

// Galaxy collectibles — Cosmic Anomalies (hidden near clusters)
const ANOMALIES=[
  {x:2180,y:320, found:false, icon:'🌟',name:'Сверхновая',  desc:'Взрыв звезды мощностью в триллион Солнц!'},
  {x:380, y:1780,found:false, icon:'🪐',name:'Газовый гигант', desc:'Планета, где год длится 10 000 лет!'},
  {x:2830,y:2380,found:false, icon:'💎',name:'Алмазная звезда', desc:'Звезда размером с Землю, состоящая из кристаллического углерода!'},
  {x:1020,y:1060,found:false, icon:'🌌',name:'Карликовая галактика', desc:'В ней всего миллиард звёзд — это мало по галактическим меркам!'},
];
let anomalyCount=0;

// ── RUSSIAN DEV STARS ────────────────────────────────────────────────────────
// Scattered around the programming system — each is a famous Russian developer
const DEV_STARS=[
  {
    id:'perelman', photo:'/images/STARS/n1.jpg', x:680,  y:580,
    name:'Григорий Перельман',     icon:'🧮', color:'#ff88ff',
    field:'Математика и алгоритмы',
    born:'1966, Санкт-Петербург',
    bio:'Доказал гипотезу Пуанкаре — одну из 7 задач тысячелетия. Отказался от $1 000 000 премии. Алгоритмическое мышление Перельмана вдохновляет разработчиков по всему миру.',
    achievement:'🏅 Медаль Филдса, 2006 (отказался)',
    link:null, visited:false
  },
  {
    id:'kaspersky', photo:'/images/STARS/n2.jpg', x:2320, y:620,
    name:'Евгений Касперский',     icon:'🛡️', color:'#ff4444',
    field:'Кибербезопасность',
    born:'1965, Новороссийск',
    bio:'Создатель «Лаборатории Касперского» — одной из крупнейших антивирусных компаний мира. Программное обеспечение защищает более 400 миллионов пользователей.',
    achievement:'🌍 Kaspersky установлен в 200+ странах',
    link:null, visited:false
  },
  {
    id:'vkontakte', photo:'/images/STARS/n3.jpg', x:580,  y:1900,
    name:'Павел Дуров',            icon:'✈️', color:'#3399ff',
    field:'Соцсети и мессенджеры',
    born:'1984, Санкт-Петербург',
    bio:'Основатель ВКонтакте и Telegram. Telegram насчитывает более 900 млн пользователей. Разработал уникальный протокол MTProto для сверхбыстрой и безопасной передачи данных.',
    achievement:'📱 Telegram — топ-5 приложений мира',
    link:null, visited:false
  },
  {
    id:'yandex', photo:'/images/STARS/n4.jpg', x:2480, y:1950,
    name:'Аркадий Волож',          icon:'🔍', color:'#ffcc00',
    field:'Поиск и машинное обучение',
    born:'1964, Гурьев (Казахстан)',
    bio:'Сооснователь Яндекса — крупнейшей российской IT-компании. Под его руководством Яндекс создал голосового ассистента Алису, беспилотные автомобили и YandexGPT.',
    achievement:'🚀 Яндекс — #1 поисковик в России',
    link:null, visited:false
  },
  {
    id:'nginx', photo:'/images/STARS/n5.png', x:1350, y:2400,
    name:'Игорь Сысоев',           icon:'⚡', color:'#00ff88',
    field:'Веб-серверы и инфраструктура',
    born:'1970, Россия',
    bio:'Создатель NGINX — второго по популярности веб-сервера в мире. Его используют Netflix, GitHub, Airbnb и миллионы других сайтов. Написал NGINX в одиночку, работая в Rambler.',
    achievement:'🌐 NGINX обслуживает 34% всех сайтов мира',
    link:null, visited:false
  },
  {
    id:'kotlin', photo:'/images/STARS/n6.png', x:1900, y:480,
    name:'Андрей Бреслав',         icon:'🎯', color:'#ff6b35',
    field:'Языки программирования',
    born:'Санкт-Петербург',
    bio:'Ведущий разработчик языка Kotlin в JetBrains. Kotlin стал официальным языком Android-разработки в 2017 году и используется миллионами программистов по всему миру.',
    achievement:'📱 Google выбрал Kotlin для Android',
    link:null, visited:false
  },
  {
    id:'jetbrains', photo:'/images/STARS/n7.jpg', x:850,  y:2300,
    name:'Сергей Дмитриев',        icon:'🧠', color:'#aa44ff',
    field:'Инструменты разработки (IDE)',
    born:'Россия',
    bio:'Сооснователь JetBrains — компании, создавшей IntelliJ IDEA, PyCharm, WebStorm и другие IDE. Инструменты JetBrains используют более 15 миллионов разработчиков.',
    achievement:'🛠 JetBrains IDE — стандарт индустрии',
    link:null, visited:false
  },
  {
    id:'abbyy', photo:'/images/STARS/n8.jpg', x:2050, y:2350,
    name:'Давид Ян',               icon:'📖', color:'#44ddff',
    field:'Распознавание текста и ИИ',
    born:'1968, Ереван',
    bio:'Основатель ABBYY — мирового лидера в области OCR и обработки документов. ABBYY FineReader используется в 200+ странах, а технологии компании лежат в основе документооборота крупнейших корпораций.',
    achievement:'📄 ABBYY обрабатывает документы 50+ млн человек',
    link:null, visited:false
  },
];

let devStarsFound=0;

// Crystals (system world)
const CRYS=[
  {x:900,y:800},{x:1900,y:700},{x:700,y:1500},{x:2100,y:1600},
  {x:1200,y:2100},{x:2000,y:2000},{x:600,y:1000},{x:2300,y:1100},
  {x:1500,y:600},{x:1800,y:2200}
].map((p,i)=>({...p,r:10,got:false,po:i*.42,bo:i*.7}));

// Galaxy comet
const COM={x:-300,y:300,vx:4.1,vy:1.0,trail:[],rst(){this.x=-300;this.y=100+Math.random()*700;this.vx=3+Math.random()*3;this.vy=(Math.random()-.5)*1.3;this.trail=[];}};
const GSS=[]; let gssT=0;

// Speed lines (for boost)
const SPEEDLINES=[];

// ── DYNAMIC BACKGROUND ────────────────────────────────────────────────────────
const BG_PHASES=[
  {r:0, g:1, b:10},{r:3, g:0, b:12},{r:0, g:3, b:11},{r:2, g:1, b:9}
];
let bgPhase=0,bgT=0; const bgCycle=22;
const BG_CUR={r:0,g:1,b:10};

// ── TRAIL COLOR (zone-aware) ──────────────────────────────────────────────────
function getTrailColor(idx,len,boost){
  const f=idx/len;
  if(boost)return `rgba(0,255,136,${f*.45})`;
  if(!currentZone)return `rgba(82,185,255,${f*.3})`;
  const m={storm:'140,0,255',radiation:'0,220,80',rift:'220,0,220',nebula:'255,150,0',freeze:'0,210,255'};
  return `rgba(${m[currentZone.type]||'82,185,255'},${f*.35})`;
}

// ── LENS FLARE ────────────────────────────────────────────────────────────────
function drawLensFlare(sx,sy,intensity,r,g,b){
  if(intensity<=0)return;
  const cx2=cv.width/2,cy2=cv.height/2;
  const dx=cx2-sx,dy=cy2-sy;
  const flares=[{o:.25,r:16,a:.22},{o:.45,r:26,a:.14},{o:.68,r:9,a:.28},{o:1.0,r:7,a:.2},{o:1.35,r:20,a:.1},{o:1.65,r:11,a:.17}];
  cx.save();
  for(const fl of flares){
    const fx=sx+dx*fl.o,fy=sy+dy*fl.o;
    const gr=cx.createRadialGradient(fx,fy,0,fx,fy,fl.r*(1+intensity*.6));
    gr.addColorStop(0,`rgba(${r},${g},${b},${fl.a*intensity})`);gr.addColorStop(1,'transparent');
    cx.beginPath();cx.arc(fx,fy,fl.r*(1+intensity*.6),0,Math.PI*2);cx.fillStyle=gr;cx.fill();
  }
  // Streak
  cx.beginPath();cx.moveTo(sx-dx*.08,sy-dy*.08);cx.lineTo(sx+dx*1.65,sy+dy*1.65);
  cx.strokeStyle=`rgba(${r},${g},${b},${.035*intensity})`;cx.lineWidth=1;cx.stroke();
  cx.restore();
}

// ── INTRO STARFIELD (warp speed) ──────────────────────────────────────────────
let introCanvas=null,iCx=null;
const ISTARS=Array.from({length:280},()=>({x:0,y:0,z:Math.random(),spd:Math.random()*.022+.006,c:['#fff','#adf','#fda','#ddf'][Math.floor(Math.random()*4)]}));
function rstIStar(s){s.x=(Math.random()-.5)*1.8;s.y=(Math.random()-.5)*1.8;s.z=1;}
ISTARS.forEach(rstIStar);

function tickIntro(){
  const el=document.getElementById('intro');
  if(!el||el.style.display==='none')return;
  if(!introCanvas)introCanvas=document.getElementById('intro-bg');
  if(!introCanvas)return;
  introCanvas.width=introCanvas.offsetWidth||window.innerWidth;
  introCanvas.height=introCanvas.offsetHeight||window.innerHeight;
  if(!iCx)iCx=introCanvas.getContext('2d');
  const W=introCanvas.width,H=introCanvas.height,cx2=W/2,cy2=H/2;
  iCx.fillStyle='rgba(1,2,14,.2)';iCx.fillRect(0,0,W,H);
  for(const s of ISTARS){
    s.z-=s.spd;if(s.z<=0)rstIStar(s);
    const px=(s.x/s.z)*cx2+cx2,py=(s.y/s.z)*cy2+cy2;
    if(px<0||px>W||py<0||py>H){rstIStar(s);continue;}
    const r=Math.max(.2,(1-s.z)*3.8),a=Math.min(1,(1-s.z)*1.3);
    iCx.beginPath();iCx.arc(px,py,r,0,Math.PI*2);iCx.fillStyle=s.c;iCx.globalAlpha=a;iCx.fill();iCx.globalAlpha=1;
    const ox=(s.x/(s.z+.018))*cx2+cx2,oy=(s.y/(s.z+.018))*cy2+cy2;
    if(Math.hypot(px-ox,py-oy)>2.5){iCx.beginPath();iCx.moveTo(ox,oy);iCx.lineTo(px,py);iCx.strokeStyle=s.c;iCx.globalAlpha=a*.35;iCx.lineWidth=r*.65;iCx.stroke();iCx.globalAlpha=1;}
  }
  requestAnimationFrame(tickIntro);
}


// ── GALAXY OBJECTS (decorative, non-interactive) ─────────────────────────────
// Space beacons: blinking light towers between systems
const BEACONS=[
  {x:1100,y:880, clr:'#44ffaa',ph:0.0},
  {x:2100,y:750, clr:'#ff9944',ph:1.2},
  {x:730, y:1600,clr:'#44aaff',ph:2.4},
  {x:2550,y:1600,clr:'#ff44aa',ph:3.6},
  {x:1400,y:2050,clr:'#ffdd44',ph:4.8},
  {x:2000,y:2000,clr:'#aaffdd',ph:0.8},
  {x:3050,y:1400,clr:'#ff6644',ph:2.0},
  {x:450, y:1200,clr:'#aa88ff',ph:3.1},
];

// Drifting space stations (passive, decorative)
const STATIONS=[
  {x:950, y:650,  angle:0,    spd:.0006,orbitX:950, orbitY:650, orbitRx:80,orbitRy:40},
  {x:2450,y:1100, angle:2.1,  spd:.0005,orbitX:2450,orbitY:1100,orbitRx:70,orbitRy:35},
  {x:1200,y:2200, angle:4.0,  spd:.0007,orbitX:1200,orbitY:2200,orbitRx:60,orbitRy:30},
];

// Warp gates — linked pairs (A↔B, C standalone loops to A)
const WARPGATES=[
  {id:0,x:1900,y:580,  r:42,color:'#00aaff',angle:0,   partner:1, cd:0, label:'ВАРП-А'},
  {id:1,x:2150,y:1650, r:38,color:'#00aaff',angle:.8,  partner:0, cd:0, label:'ВАРП-А'},
  {id:2,x:800, y:2600, r:38,color:'#ff44ff',angle:1.6, partner:3, cd:0, label:'ВАРП-Б'},
  {id:3,x:3050,y:1500, r:36,color:'#ff44ff',angle:3.2, partner:2, cd:0, label:'ВАРП-Б'},
];
const WARP_CD=180; // frames cooldown

// ── DANGEROUS ZONES ──────────────────────────────────────────────
// type: 'storm'|'radiation'|'rift'|'nebula'|'freeze'
const DANGER_ZONES=[
  {x:480, y:1100, r:320, type:'storm',
   name:'⚡ Ионный Шторм', desc:'Электрические разряды замедляют двигатели!',
   tint:'rgba(80,0,200,.22)', badge:'⚡ ИОННЫЙ ШТОРМ', badgeClr:'#aa66ff',
   effect:'slow', strength:.45},
  {x:2600,y:800,  r:280, type:'radiation',
   name:'☢️ Радиационный Пояс', desc:'Радиация разрушает щит корабля!',
   tint:'rgba(0,160,0,.15)', badge:'☢️ РАДИАЦИЯ', badgeClr:'#44ff88',
   effect:'damage', strength:0.3},
  {x:1200,y:2200, r:260, type:'rift',
   name:'🌀 Временной Разлом', desc:'Время течёт иначе — управление инвертировано!',
   tint:'rgba(200,0,200,.18)', badge:'🌀 РАЗЛОМ ВРЕМЕНИ', badgeClr:'#ff44ff',
   effect:'invert', strength:1},
  {x:2900,y:2400, r:300, type:'nebula',
   name:'☁️ Туманность Забвения', desc:'Плохая видимость — камера рябит!',
   tint:'rgba(140,80,0,.2)', badge:'☁️ ТУМАННОСТЬ', badgeClr:'#ffaa44',
   effect:'fog', strength:1},
  {x:1750,y:500,  r:220, type:'freeze',
   name:'❄️ Ледяное Поле', desc:'Двигатели замерзают — инерция не гасится!',
   tint:'rgba(0,180,255,.13)', badge:'❄️ ЛЕДЯНОЕ ПОЛЕ', badgeClr:'#88ddff',
   effect:'ice', strength:.92},
];

// Zone state
let currentZone=null, zoneTimer=0;
// Player shield (0-100)
let shield=100, shieldCooldown=0;
// Shake offset
const SHAKE={x:0,y:0,str:0};
// Ice momentum
const ICE={active:false, vx:0, vy:0};
// Fog overlay opacity
let fogAlpha=0;
// Invert flag
let invertControls=false;
// Lightning bolts in storm zone
const BOLTS=[];
let boltTimer=0;

// Space dust cloud wisps (animated particle streams)
const DUSTWISP=Array.from({length:120},(_,i)=>({
  x:Math.random()*GW, y:Math.random()*GH,
  vx:(Math.random()-.5)*.12, vy:(Math.random()-.5)*.12,
  r:.8+Math.random()*1.8, a:.06+Math.random()*.12,
  ph:Math.random()*Math.PI*2, clr:['rgba(100,150,255','rgba(255,150,100','rgba(100,255,200'][i%3]
}));

// Mini star clusters (dense star patches)
const CLUSTERS=[
  {x:2200,y:350,  count:30,spread:80, clr:'#ffeedd'},
  {x:400, y:1800, count:25,spread:70, clr:'#ddeeff'},
  {x:2800,y:2400, count:28,spread:75, clr:'#ffddef'},
  {x:1000,y:1100, count:20,spread:60, clr:'#eeffdd'},
];
const CLUSTER_STARS=CLUSTERS.flatMap(cl=>
  Array.from({length:cl.count},(_,i)=>({
    x:cl.x+(Math.random()-.5)*cl.spread*2,
    y:cl.y+(Math.random()-.5)*cl.spread*2,
    r:.5+Math.random()*2, a:.3+Math.random()*.7,
    ph:Math.random()*Math.PI*2, ts:.008+Math.random()*.02, clr:cl.clr
  }))
);

// Asteroid belts (rings of small rocks between planets)
const BELTAST=Array.from({length:55},(_,i)=>{
  const angle=i/55*Math.PI*2+(Math.random()-.5)*.18;
  const dist=900+Math.random()*200;
  return {
    x:GW/2+Math.cos(angle)*dist*(1+Math.random()*.3),
    y:GH/2+Math.sin(angle)*dist*(1+Math.random()*.25),
    r:3+Math.random()*9, rot:Math.random()*7,
    rs:(Math.random()-.5)*.016, a:.2+Math.random()*.35,
    c:['#4a3a30','#3a3040','#503a25'][i%3]
  };
});

// Pulsar (rapidly blinking neutron star, top-right corner area)
const PULSAR={x:3100,y:280,r:18,phase:0,spd:.18};

// Black hole in bottom-left
const BHOLE={x:250,y:2500,r:55,pull:280,pullStr:.055};



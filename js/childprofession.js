const IMAGES = {

  // ── Раздел «Что создают разработчики» — карточки игр ─────────
  games: {
    minecraft:        "/images/game/1.jpg",   // Minecraft (SANDBOX)
    witcher:          "/images/game/2.jpg",   // Ведьмак 3 (RPG)
    gameScreenshot:   "/images/game/4.png",   // свободный скриншот игры (bento-слот)
    Bendy:            "/images/game/3.jpg",   // Bendy (вместо GTA V)
    clashofclans:     "/images/game/5.jpg",   // Clash of Clans (МОБИЛЬНАЯ)
    cs:               "/images/game/6.jpg",   // CS / Valorant (ШУТЕР)
  },

  // ── Раздел «Движки» ──────────────────────────────────────────
  engineScreenshot:   "/images/logo/4.png",    
  devProcess:         "/images/processes/1.png",

  // ── Раздел «Зала Славы» — фото персонажей ────────────────────
  legends: {
    notch:            "/images/legends/1.jpg",
    pajitnov:         "/images/legends/2.jpg",
    miyamoto:         "/images/legends/3.jpg",
    kojima:           "/images/legends/4.png",
  },

  // ── Раздел «Roadmap» ─────────────────────────────────────────
  workingPhoto:       "/images/processes/e.jpg",
  firstProject:       "/images/processes/q.jpg",
  gameJam:            "/images/processes/w.jpg",

  // ── Раздел «Python» — видео ───────────────────────────────────
  pythonVideo:        "/images/video/1.mp4",  

  // ── Логотипы движков ─────────────────────────────────────────
  tools: {
    unity:            "/images/logo/2.png",
    unreal:           "/images/logo/3.png",
    godot:            "/images/logo/4.png",
    pygame:           "",
    phaser:           "/images/logo/1.png",
    roblox:           "/images/logo/6.png",
  },
};
/* ================================================================ */

// Вспомогательная функция: рендерит фото или заглушку в .ph-элемент
function renderPhoto(el, imgPath, label) {
  if (imgPath) {
    const fit = el.dataset.imgFit || "cover";
    el.style.background = "none";
    el.innerHTML = `<img src="${imgPath}" alt="${label}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:${fit};display:block;">`;
  }
}

// Применяем IMAGES ко всем статичным слотам через data-img="ключ"
document.addEventListener("DOMContentLoaded", () => {
  // Стандартные ph-слоты
  document.querySelectorAll("[data-img]").forEach(el => {
    const key = el.dataset.img;
    const path = key.split(".").reduce((o, k) => o?.[k], IMAGES) ?? "";
    const label = el.querySelector(".ph-in span:last-child")?.textContent ?? key;
    renderPhoto(el, path, label);
  });

  // Фоновые фото для карточек игр (.bci с data-game-img)
  document.querySelectorAll("[data-game-img]").forEach(el => {
    const key = el.dataset.gameImg;
    const path = key.split(".").reduce((o, k) => o?.[k], IMAGES) ?? "";
    if (path) {
      el.style.backgroundImage = `url('${path}')`;
      el.setAttribute("data-img-loaded", "1");
    }
  });

  // Engine showcase
  const hasMain = !!IMAGES.engineScreenshot;
  const hasSide = !!IMAGES.devProcess;
  if (hasMain || hasSide) {
    document.getElementById("engine-showcase").style.display = "block";
    document.getElementById("engine-fallback").style.display = "none";
    if (hasMain) document.getElementById("eng-main-inner").style.backgroundImage = `url('${IMAGES.engineScreenshot}')`;
    else document.getElementById("eng-main").style.display = "none";
    if (hasSide) document.getElementById("eng-side-inner").style.backgroundImage = `url('${IMAGES.devProcess}')`;
    else document.getElementById("eng-side").style.display = "none";
  }

  // Видео в Python-секции
  if (IMAGES.pythonVideo) {
    const wrap = document.getElementById("py-video-wrap");
    const src  = document.getElementById("py-video-src");
    if (wrap && src) {
      src.src = IMAGES.pythonVideo;
      document.getElementById("py-video").load();
      wrap.style.display = "block";
    }
  }
});
/* ===================== CURSOR ===================== */
const cd=document.getElementById("cd"),cr=document.getElementById("cr"),cr2=document.getElementById("cr2");
let mx=0,my=0,rx=0,ry=0,rx2=0,ry2=0;
document.addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;cd.style.left=mx+"px";cd.style.top=my+"px";});
(function loop(){
  rx+=(mx-rx)*.12;ry+=(my-ry)*.12;cr.style.left=rx+"px";cr.style.top=ry+"px";
  rx2+=(mx-rx2)*.06;ry2+=(my-ry2)*.06;cr2.style.left=rx2+"px";cr2.style.top=ry2+"px";
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a,button,.bc,.tc,.leg-row,.pyf,.pw,.pe,.rs,.btn").forEach(el=>{
  el.addEventListener("mouseenter",()=>document.body.classList.add("h"));
  el.addEventListener("mouseleave",()=>document.body.classList.remove("h"));
});

/* ===================== SPARKLE ON CLICK ===================== */
const SPARKS=['⭐','✨','💥','🎮','🕹','⚡','🔥','💫'];
document.addEventListener("click",e=>{
  for(let i=0;i<6;i++){
    const s=document.createElement("div");s.className="sparkle";
    s.textContent=SPARKS[Math.floor(Math.random()*SPARKS.length)];
    s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
    const ang=Math.random()*Math.PI*2,dist=50+Math.random()*80;
    s.style.setProperty("--sx",Math.cos(ang)*dist+"px");
    s.style.setProperty("--sy",Math.sin(ang)*dist+"px");
    s.style.animationDelay=i*.05+"s";s.style.fontSize=(14+Math.random()*14)+"px";
    document.body.appendChild(s);setTimeout(()=>s.remove(),800);
  }
});

/* ===================== SCROLL PROGRESS ===================== */
window.addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-window.innerHeight;document.getElementById("spb").style.width=(window.scrollY/m*100)+"%";},{passive:true});

/* ===================== MINIMAP ===================== */
const MM=document.getElementById("mmap");
window.addEventListener("scroll",()=>{
  MM.classList.toggle("show",window.scrollY>200);
  document.querySelectorAll(".mm").forEach(d=>{
    const s=document.getElementById("sec-"+d.dataset.s);if(!s)return;
    const r=s.getBoundingClientRect();d.classList.toggle("active",r.top<=200&&r.bottom>200);
  });
},{passive:true});
document.querySelectorAll(".mm").forEach(d=>d.addEventListener("click",()=>document.getElementById("sec-"+d.dataset.s)?.scrollIntoView({behavior:"smooth"})));

/* ===================== HERO CANVAS ===================== */
(function(){
  const cv=document.getElementById("hcv"),ctx=cv.getContext("2d");
  let W,H;
  const rz=()=>{W=cv.width=window.innerWidth;H=cv.height=window.innerHeight;};
  rz();window.addEventListener("resize",rz);
  const ST=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),r:.3+Math.random()*.8,a:.08+Math.random()*.4,tw:Math.random()*7,ts:.001+Math.random()*.006}));
  const PX=Array.from({length:28},()=>({x:Math.random()*W,y:Math.random()*H,sz:Math.floor(2+Math.random()*5)*2,vx:(Math.random()-.5)*.3,vy:-.1-Math.random()*.4,col:["#00ff88","#7c3aed","#00e5ff","#ff6b35","#ff2d78"][Math.floor(Math.random()*5)],a:.12+Math.random()*.28}));
  /* Energy lines */
  const LINES=Array.from({length:6},()=>({y:Math.random(),spd:.0004+Math.random()*.0008,w:.6+Math.random()*.4,col:"rgba(0,255,136,"}));
  let T=0;
  (function frame(){
    T+=.003;ctx.clearRect(0,0,W,H);
    const bg=ctx.createRadialGradient(W*.5,H*.4,0,W*.5,H*.5,H);
    bg.addColorStop(0,"rgba(10,15,30,.98)");bg.addColorStop(.6,"rgba(5,8,18,.99)");bg.addColorStop(1,"rgba(2,3,8,1)");
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    /* Grid */
    ctx.lineWidth=.5;
    for(let x=0;x<W;x+=80){
      ctx.strokeStyle="rgba(0,255,136,"+(0.008+0.004*Math.abs(Math.sin(T+x*.01)))+")";
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();
    }
    for(let y=0;y<H;y+=80){
      ctx.strokeStyle="rgba(0,255,136,"+(0.008+0.004*Math.abs(Math.sin(T+y*.01)))+")";
      ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();
    }
    /* Horizon glow */
    const hg=ctx.createRadialGradient(W*.5,H*.55,0,W*.5,H*.55,H*.55);
    hg.addColorStop(0,"rgba(0,255,136,.04)");hg.addColorStop(1,"transparent");
    ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
    /* Stars */
    for(const s of ST){s.tw+=s.ts;const a=s.a*(.5+.5*Math.abs(Math.sin(s.tw)));ctx.beginPath();ctx.arc(s.x*W,s.y*H,s.r,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,"+a+")";ctx.fill();}
    /* Pixel particles */
    for(const p of PX){p.x+=p.vx;p.y+=p.vy;if(p.y<-20){p.y=H+20;p.x=Math.random()*W;}if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;ctx.fillStyle=p.col;ctx.globalAlpha=p.a*(0.4+0.6*Math.abs(Math.sin(T+p.x*.01)));ctx.fillRect(Math.round(p.x/4)*4,Math.round(p.y/4)*4,p.sz,p.sz);ctx.globalAlpha=1;}
    /* Scan lines */
    for(const l of LINES){l.y=(l.y+l.spd)%1.2;if(l.y>1.1)l.y=-.1;const yp=l.y*H;const lg=ctx.createLinearGradient(0,yp-3,0,yp+3);lg.addColorStop(0,"transparent");lg.addColorStop(.5,l.col+(0.06*l.w)+")");lg.addColorStop(1,"transparent");ctx.fillStyle=lg;ctx.fillRect(0,yp-3,W,6);}
    requestAnimationFrame(frame);
  })();
})();

/* ===================== FLOATING HERO ELEMENTS ===================== */
(function(){
  const floats=[
    {e:"🎮",fd:"7s",fo:.18,fc:"#00ff88",top:"18%",left:"8%"},
    {e:"⚡",fd:"9s",fo:.14,fc:"#ffd166",top:"70%",left:"6%"},
    {e:"🏆",fd:"11s",fo:.12,fc:"#ff6b35",top:"30%",right:"6%"},
    {e:"💎",fd:"8s",fo:.16,fc:"#00e5ff",top:"75%",right:"8%"},
    {e:"🚀",fd:"10s",fo:.1,fc:"#bf60ff",top:"50%",left:"4%"},
    {e:"⭐",fd:"6s",fo:.2,fc:"#ffd166",top:"12%",right:"12%"},
  ];
  const c=document.getElementById("heroFloats");
  floats.forEach((f,i)=>{
    const el=document.createElement("div");el.className="hfl";
    el.textContent=f.e;el.style.cssText=`--fd:${f.fd};--fo:${f.fo};--fc:${f.fc};top:${f.top||'auto'};left:${f.left||'auto'};right:${f.right||'auto'};animation-delay:${i*1.2}s;`;
    c.appendChild(el);
  });
})();

/* ===================== COUNTER ANIMATION ===================== */
function animateCounters(){
  document.querySelectorAll('.counter').forEach(el=>{
    const target=+el.dataset.target,suffix=el.dataset.suffix||'';
    let start=null,duration=1800;
    function step(ts){
      if(!start)start=ts;
      const progress=Math.min((ts-start)/duration,1);
      const ease=1-Math.pow(1-progress,3);
      el.textContent=Math.round(ease*target)+suffix;
      if(progress<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
// Trigger when hero is visible
const heroObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){animateCounters();heroObs.disconnect();}
},{threshold:.3});
heroObs.observe(document.getElementById("sec-hero"));

/* ===================== TOOLS ===================== */
const TOOLS=[
  {e:"🟦",name:"Unity",lang:"C#",col:"#4f8fff",badge:"Лучший старт",bc:"linear-gradient(135deg,#0a1a3a,#0d2d6e)",bt:"#4f8fff",desc:"50% всех мобильных игр. Бесплатен для начинающих. Тысячи уроков на YouTube.",photoKey:"tools.unity"},
  {e:"🟥",name:"Unreal Engine",lang:"C++ / Blueprints",col:"#ff4444",badge:"AAA-проекты",bc:"linear-gradient(135deg,#2a0808,#5a1010)",bt:"#ff4444",desc:"Fortnite, Batman, Gears of War. Визуальное программирование без кода через Blueprints.",photoKey:"tools.unreal"},
  {e:"🟩",name:"Godot",lang:"GDScript",col:"#00e5b0",badge:"Open Source",bc:"rgba(0,229,176,.15)",bt:"#00e5b0",desc:"Бесплатный и открытый. Язык похож на Python. Идеален для инди-игр и первых проектов.",photoKey:"tools.godot"},
  {e:"🐍",name:"Pygame",lang:"Python",col:"#bf60ff",badge:"Для новичков",bc:"rgba(191,96,255,.15)",bt:"#bf60ff",desc:"Библиотека Python. Первая 2D-игра за вечер. Snake, Tetris, Space Invaders — всё реально.",photoKey:"tools.pygame"},
  {e:"🌐",name:"Phaser / Three.js",lang:"JavaScript",col:"#00e5ff",badge:"В браузере",bc:"linear-gradient(135deg,rgba(60,20,120,.9),rgba(30,10,80,.95))",bt:"#00e5ff",desc:"Игры прямо в браузере без установки. Поделись ссылкой — и друзья уже играют.",photoKey:"tools.phaser"},
  {e:"📱",name:"Roblox Studio",lang:"Lua",col:"#ff9b3d",badge:"С 10 лет",bc:"rgba(255,155,61,.15)",bt:"#ff9b3d",desc:"66 млн игроков ежедневно. Создай игру — в неё сразу могут играть твои друзья.",photoKey:"tools.roblox"},
];
const ts=document.getElementById("tscroll");
TOOLS.forEach((t,i)=>{
  const el=document.createElement("div");el.className="tc";el.style.transitionDelay=i*.07+"s";
  const imgPath = t.photoKey.split(".").reduce((o,k)=>o?.[k], IMAGES) ?? "";
  const logoHtml = imgPath
    ? `<img src="${imgPath}" alt="${t.name}">`
    : `<div class="t-logo">${t.e}</div>`;
  const hdClass = t.name.includes("Phaser") ? ' tc-hd--cosmos' : t.name === 'Unity' ? ' tc-hd--unity' : t.name === 'Unreal Engine' ? ' tc-hd--unreal' : '';
  el.innerHTML=`<div class="tc-hd${hdClass}" style="background:${t.bc}">${logoHtml}</div><div class="tc-body"><div class="t-name">${t.name}</div><div class="t-lang" style="color:${t.col}">${t.lang}</div><div class="t-desc">${t.desc}</div><div class="t-badge" style="background:${t.bc};color:${t.bt};border:1px solid ${t.col}25">${t.badge}</div></div>`;
  ts.appendChild(el);
});

/* ===================== LEGENDS ===================== */
const LEGS=[
  {num:"01",name:"Маркус «Нотч» Перссон",role:"СОЗДАТЕЛЬ MINECRAFT",game:"Написал Minecraft в одиночку — просто потому что хотел такую игру сам. 238 млн копий. Продал компанию Microsoft за 2,5 миллиарда долларов.",quote:"«Я просто делал игру, в которую сам хотел играть. Не думал что кто-то ещё захочет».",photoKey:"legends.notch"},
  {num:"02",name:"Алексей Пажитнов",role:"СОЗДАТЕЛЬ ТЕТРИСА",game:"Советский программист создал Тетрис в 1984 году на советском компьютере Электроника-60. 500 миллионов загрузок. Самая популярная игра за всё время.",quote:"«Я создал его за несколько недель просто для себя. Потом он изменил мир».",flip:true,photoKey:"legends.pajitnov"},
  {num:"03",name:"Сигэру Миямото",role:"NINTENDO — МАРИО, ZELDA",game:"Японский разработчик создал Марио, Zelda и Donkey Kong. Все три — легенды индустрии. Он изменил представление о том, какими могут быть игры.",quote:"«Хорошая игра — это та, которую хочется пройти снова даже после финала».",photoKey:"legends.miyamoto"},
  {num:"04",name:"Хидео Кодзима",role:"METAL GEAR, DEATH STRANDING",game:"Создал Metal Gear Solid — один из первых нарративных шедевров. Доказал что игры — это настоящее искусство, а не просто развлечение.",quote:"«Игры — единственный вид искусства где пользователь сам становится героем истории».",flip:true,photoKey:"legends.kojima"},
];
const ll=document.getElementById("leglist");
LEGS.forEach((l,i)=>{
  const el=document.createElement("div");
  el.className="leg-row"+(l.flip?" fl":"");el.style.transitionDelay=i*.1+"s";
  const imgPath = l.photoKey.split(".").reduce((o,k)=>o?.[k], IMAGES) ?? "";
  const photoHtml = imgPath
    ? `<img src="${imgPath}" alt="${l.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;"><div style="position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.45),transparent 60%);pointer-events:none;"></div>`
    : `<div class="ph-in"><span>📸</span><span>ФОТО ПЕРСОНАЖА</span></div>`;
  el.innerHTML=`<div class="lr-t"><div style="font-family:'Press Start 2P',monospace;font-size:7px;color:var(--neon);letter-spacing:2px;margin-bottom:10px;">${l.num}</div><div class="lr-name">${l.name}</div><div class="lr-role">${l.role}</div><div class="lr-game">${l.game}</div><div class="lr-quote">${l.quote}</div></div><div class="lr-m"><div class="lr-bnum">${l.num}</div><div class="ph" style="position:absolute;inset:0;border-radius:0;border:none;">${photoHtml}</div></div>`;
  ll.appendChild(el);
});

/* ===================== GAME ===================== */
function startGame(){
  document.getElementById("gmfr").src="/pages/KidGame.html";
  document.getElementById("gmov").classList.add("off");
  const wrap = document.querySelector(".gm-wrap");
  wrap.classList.add("playing");
  // Hide custom cursor elements while inside game area
  wrap.addEventListener("mouseenter", () => {
    document.getElementById("cur").style.opacity = "0";
  });
  wrap.addEventListener("mouseleave", () => {
    document.getElementById("cur").style.opacity = "1";
  });
}

/* ===================== ROADMAP ===================== */
const ROAD=[
  {done:true,tag:"УРОВЕНЬ 1",icon:"🎮",title:"Попробуй прямо сейчас",desc:"Roblox Studio или Scratch — создай что угодно. Не важно что именно. Главное — попробовать и почувствовать что это твоё.",chips:["Roblox Studio","Scratch","GameMaker"]},
  {done:false,tag:"УРОВЕНЬ 2",icon:"🐍",title:"Выучи Python или C#",desc:"Python — для быстрого старта и Pygame. C# — если хочешь Unity. Stepik и CS50 Harvard помогут — оба бесплатные.",chips:["Python + Pygame","C# + Unity","3–6 месяцев"]},
  {done:false,tag:"УРОВЕНЬ 3",icon:"🕹",title:"Сделай свою первую игру",desc:"Пусть она будет простой — Snake, Pong, платформер. Закончи и опубликуй на itch.io. Ты уже настоящий разработчик.",chips:["Свой проект","GitHub","itch.io"]},
  {done:false,tag:"УРОВЕНЬ 4",icon:"⚙️",title:"Освой движок — Unity или Godot",desc:"Движок даёт физику, звук, анимации и 3D из коробки. Unity — тысячи уроков. Godot — просто и бесплатно.",chips:["Unity","Godot","YouTube уроки"]},
  {done:false,tag:"УРОВЕНЬ 5",icon:"🏆",title:"Участвуй в Game Jam",desc:"Создай игру за 48 часов в команде. Лучший опыт — дедлайн, командная работа, реальный результат.",chips:["itch.io jam","Global Game Jam","48 часов"]},
  {done:false,tag:"УРОВЕНЬ 6",icon:"🚀",title:"Опубликуй и покажи миру",desc:"itch.io, Google Play, Steam — твою игру может попробовать весь мир. Это уже портфолио и первый опыт.",chips:["Публикация","Портфолио","Первая аудитория"]},
];
const rd=document.getElementById("road");
ROAD.forEach((r,i)=>{
  const el=document.createElement("div");el.className="rs"+(r.done?" done":"");el.style.transitionDelay=i*.08+"s";
  el.innerHTML=`<div class="rs-nd">${r.done?"✓":r.icon}</div><div class="rs-c"><div class="rs-tag">${r.tag}</div><div class="rs-title">${r.title}</div><div class="rs-desc">${r.desc}</div><div class="rs-chips">${r.chips.map(c=>`<span class="chip g">${c}</span>`).join("")}</div></div>`;
  rd.appendChild(el);
});

/* ===================== PYTHON PATH ===================== */
const PYPATH=[
  {num:"01",title:"Основы Python",desc:"Переменные, циклы, функции — фундамент всего.",time:"1 месяц"},
  {num:"02",title:"Первая программа",desc:"Калькулятор, угадайка, текстовая игра.",time:"2–3 недели"},
  {num:"03",title:"Pygame — 2D игра",desc:"Snake или Pong. Движение, коллизии, счёт.",time:"1–2 месяца"},
  {num:"04",title:"Свой проект",desc:"Придумай игру мечты и реализуй её.",time:"Сколько хочешь"},
];
const pp=document.getElementById("pypath");
PYPATH.forEach((s,i)=>{
  const el=document.createElement("div");el.className="pyst";el.style.transitionDelay=i*.1+"s";
  el.innerHTML=`<div class="pysn">${s.num}</div><div class="pyst-t">${s.title}</div><div class="pyst-d">${s.desc}</div><div class="pyst-tm">${s.time}</div>`;
  pp.appendChild(el);
});

/* ===================== INTERSECTION OBSERVER ===================== */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("rv");io.unobserve(e.target);});
},{threshold:.08});
document.querySelectorAll(".bc,.tc,.leg-row,.sk-col,.rs,.pw,.pe,.pyst,.sec-enter").forEach(el=>io.observe(el));

/* ===================== MAGNETIC BUTTONS ===================== */
document.querySelectorAll(".btn").forEach(btn=>{
  document.addEventListener("mousemove",e=>{
    const r=btn.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy);
    if(d<90){const p=1-d/90;btn.style.transform=`translate(${dx*p*.3}px,${dy*p*.3}px)`;btn.style.transition="transform .1s";}
    else{btn.style.transform="";btn.style.transition="transform .3s cubic-bezier(.34,1.56,.64,1)";}
  });
});

/* ===================== SECTION SHAKE on enter ===================== */
const secShake=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    // small flash on .ey elements
    const ey=e.target.querySelector('.ey');
    if(ey){ey.style.animation='none';requestAnimationFrame(()=>{ey.style.animation='eyflash .6s ease';});}
  });
},{threshold:.2});
document.querySelectorAll('.sec,.game-sec,.pysec').forEach(s=>secShake.observe(s));

const style=document.createElement('style');
style.textContent='@keyframes eyflash{0%{opacity:0;transform:translateX(-8px)}60%{opacity:1;transform:translateX(3px)}100%{transform:none}}';
document.head.appendChild(style);

/* ===================== MOBILE ===================== */
const IS_MOB=()=>navigator.maxTouchPoints>0||'ontouchstart' in window||window.matchMedia('(pointer:coarse)').matches;

// ── Cursor + magnetic: disable on touch ──
if(IS_MOB()){
  document.body.style.cursor='auto';
  const curEl=document.getElementById('cur');
  if(curEl) curEl.style.display='none';
}

// ── Hamburger menu ──
function toggleMobNav(){
  const ham=document.getElementById('nav-ham');
  const nav=document.getElementById('mob-nav');
  const open=!nav.classList.contains('open');
  ham.classList.toggle('open',open);
  nav.classList.toggle('open',open);
  document.body.style.overflow=open?'hidden':'';
}
function closeMobNav(){
  document.getElementById('nav-ham').classList.remove('open');
  document.getElementById('mob-nav').classList.remove('open');
  document.body.style.overflow='';
}

// Close on overlay tap (outside nav links)
document.getElementById('mob-nav').addEventListener('click',e=>{
  if(e.target===document.getElementById('mob-nav')) closeMobNav();
});

// Close on scroll
window.addEventListener('scroll',()=>{
  if(document.getElementById('mob-nav').classList.contains('open')) closeMobNav();
},{passive:true});

// ── Disable magnetic buttons on touch ──
if(IS_MOB()){
  document.querySelectorAll('.btn').forEach(btn=>{
    btn.style.transform='';
    btn.style.transition='';
  });
}

// ── Smooth scroll for mobile nav links ──
document.querySelectorAll('.mob-nav-link[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    const target=document.querySelector(a.getAttribute('href'));
    if(target){
      const offset=60; // nav height
      const top=target.getBoundingClientRect().top+window.scrollY-offset;
      window.scrollTo({top,behavior:'smooth'});
    }
  });
});

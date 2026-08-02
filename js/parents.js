/* ══════════════════════════════════════
   CURSOR
══════════════════════════════════════ */
const cd=document.getElementById('cur-dot'), cr=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cd.style.left=mx+'px';cd.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;cr.style.left=rx+'px';cr.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.pcard,.sc-filter,.sc-prof-pill,.compare-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('h'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('h'));
});

/* ══════════════════════════════════════
   SCROLL PROGRESS
══════════════════════════════════════ */
const spb=document.getElementById('spb');
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  spb.style.width=(window.scrollY/max*100)+'%';
},{passive:true});

/* ══════════════════════════════════════
   STICKY SEARCH + NAV SAVE BTN REVEAL
══════════════════════════════════════ */
(function initHeroScrollNav(){
  // The nav already holds a persistent search field, so no second search
  // is shown on scroll. This observer only reveals the mobile "saved"
  // button once the hero scrolls out of view.
  const heroSection = document.querySelector('.hero');
  const savBtn      = document.getElementById('nav-save-btn');
  if(!heroSection) return;

  const obs = new IntersectionObserver(entries => {
    const gone = !entries[0].isIntersecting;
    if(savBtn && window.innerWidth <= 768) savBtn.style.display = gone ? 'flex' : 'none';
  }, {threshold: 0.05});
  obs.observe(heroSection);
})();

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const PROFS=[
  {icon:'💻',name:'Программирование',   desc:'Разработка ПО, веб, мобильные приложения, AI',     tags:['Высокий спрос','2–3 года до работы'], color:'#2563eb', ready:true,  href:'/pages/ParentsProgram.html', demand:'Очень высокий', time:'2–3 года', cat:'tech'},
  {icon:'🛡️',name:'Кибербезопасность',  desc:'Защита данных, анализ угроз, пентестинг',           tags:['Дефицит кадров','3–4 года'],         color:'#dc2626', ready:false, href:'#', demand:'Высокий',      time:'3–4 года', cat:'tech'},
  {icon:'🎨',name:'Дизайн и искусство',  desc:'UX/UI, графика, анимация, цифровое творчество',     tags:['Растущий рынок','1–2 года'],          color:'#7c3aed', ready:false, href:'#', demand:'Средний',       time:'1–2 года', cat:'creative'},
  {icon:'🏥',name:'Медицина',            desc:'Хирургия, биотехнологии, телемедицина, ИИ в медицине',tags:['Стабильный','6–8 лет'],             color:'#db2777', ready:false, href:'#', demand:'Высокий',      time:'6–8 лет',  cat:'social'},
  {icon:'⚙️',name:'Промышленность',      desc:'Робототехника, машиностроение, автоматизация',       tags:['Высокий спрос','4–5 лет'],           color:'#d97706', ready:false, href:'#', demand:'Высокий',      time:'4–5 лет',  cat:'tech'},
  {icon:'🚚',name:'Транспорт',           desc:'Беспилотники, логистика, умные цепочки поставок',    tags:['Трансформация','3–4 года'],           color:'#0891b2', ready:false, href:'#', demand:'Средний',       time:'3–4 года', cat:'tech'},
  {icon:'📚',name:'Образование и наука', desc:'Исследования, EdTech, педагогическое мастерство',    tags:['Стабильный','4–5 лет'],              color:'#059669', ready:false, href:'#', demand:'Стабильный',   time:'4–5 лет',  cat:'social'},
  {icon:'⚖️',name:'Право и госслужба',   desc:'Юриспруденция, LegalTech, государственное управление',tags:['Устойчивый','5–6 лет'],           color:'#92400e', ready:false, href:'#', demand:'Стабильный',   time:'5–6 лет',  cat:'social'},
];

const TESTIS=[
  {photo:'/images/avatar/10.jpg', q:'Мой сын начал интересоваться программированием в 13. Раздел помог понять, что конкретно изучать и куда поступать. Сейчас ему 17 — уже делает небольшие проекты.',a:'Мария К.',role:'Мама двух детей, Москва',icon:'👩'},
  {photo:'/images/avatar/11.jpg', q:'Дочь хотела стать врачом, но после изучения профиля Медицины поняла, что IT-медицина ей ближе. Это совсем другие требования и траектория.',a:'Алексей В.',role:'Отец, Санкт-Петербург',icon:'👨'},
  {photo:'/images/avatar/12.jpg', q:'AI-советник ответил честно — объяснил и плюсы, и минусы профессии дизайнера. Не как рекламный буклет, а как разговор с умным человеком.',a:'Елена С.',role:'Мама, Казань',icon:'👩'},
];

/* ══════════════════════════════════════
   RENDER PROFESSIONS
══════════════════════════════════════ */
let activeFilter='all';
function renderProfs(q=''){
  const grid=document.getElementById('prof-grid');
  grid.innerHTML='';
  const filtered=PROFS.filter(p=>{
    const matchQ=!q||p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q);
    const matchF=activeFilter==='all'||p.cat===activeFilter;
    return matchQ&&matchF;
  });
  filtered.forEach((p,i)=>{
    const el=document.createElement(p.ready?'a':'div');
    el.className='pcard'+(p.ready?'':' wip');
    if(p.ready){el.href=p.href;}
    else{el.onclick=()=>showWipTip(el);}
    el.style.setProperty('--card-color',p.color);
    el.style.transitionDelay=`${i*.06}s`;
    el.innerHTML=`
      <div class="pcard-accent"></div>
      <div class="pcard-glow"></div>
      <div class="pc-top">
        <span class="pc-icon">${p.icon}</span>
        <span class="pc-badge ${p.ready?'ready':'soon'}">${p.ready?'Доступно':'Скоро'}</span>
      </div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-stats">
        <div class="pc-stat"><div class="pc-stat-dot"></div>${p.demand}</div>
        <div class="pc-stat"><div class="pc-stat-dot"></div>${p.time}</div>
      </div>
      <button class="pcard-save" onclick="toggleSave(event,'${p.name}','${p.icon}')" title="Сохранить">🔖</button>
    `;
    grid.appendChild(el);
    setTimeout(()=>el.classList.add('revealed'),80+i*60);
  });
}

function showWipTip(el){
  document.querySelectorAll('.wip-tip').forEach(t=>t.remove());
  const tip=document.createElement('div');
  tip.className='wip-tip';
  tip.textContent='⚒ Раздел скоро откроется';
  const r=el.getBoundingClientRect();
  tip.style.cssText=`position:fixed;top:${r.top-42}px;left:${r.left+r.width/2}px;
    transform:translateX(-50%);background:var(--navy);color:#fff;
    border-radius:20px;padding:8px 16px;font-size:12px;font-weight:500;
    white-space:nowrap;z-index:999;pointer-events:none;
    animation:fadeUp .2s ease both;box-shadow:var(--shadow-md);
    font-family:'DM Sans',sans-serif;`;
  document.body.appendChild(tip);
  setTimeout(()=>{tip.style.opacity='0';tip.style.transition='opacity .3s';setTimeout(()=>tip.remove(),300);},1800);
}

renderProfs();

/* Quick list in search card */
function renderQuickList(){
  const wrap=document.getElementById('sc-quick-list');
  wrap.innerHTML='';
  PROFS.slice(0,4).forEach(p=>{
    const el=document.createElement(p.ready?'a':'div');
    el.className='sc-prof-pill';
    if(p.ready)el.href=p.href;
    else el.onclick=()=>showWipTip(el);
    el.innerHTML=`<span class="sc-pill-ic">${p.icon}</span><span class="sc-pill-nm">${p.name}</span><span class="sc-pill-tag ${p.ready?'ready':'soon'}">${p.ready?'Открыто':'Скоро'}</span>`;
    wrap.appendChild(el);
  });
}
renderQuickList();

/* ══════════════════════════════════════
   SEARCH
══════════════════════════════════════ */
const srchEl=document.getElementById('srch');
const sdrop=document.getElementById('sdrop');
srchEl.addEventListener('input',()=>{
  const q=srchEl.value.trim().toLowerCase();
  if(!q){sdrop.classList.remove('open');return;}
  const m=PROFS.filter(p=>p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
  if(!m.length){sdrop.classList.remove('open');return;}
  sdrop.innerHTML=m.slice(0,6).map(p=>`
    <div class="sd-item" onclick="${p.ready?`location.href='${p.href}'`:''}">
      <div class="sd-ic">${p.icon}</div>
      <div class="sd-nm">${p.name}</div>
      <div class="sd-cat">${p.demand}</div>
    </div>`).join('');
  sdrop.classList.add('open');
});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-search'))sdrop.classList.remove('open');});

/* Hero search */
document.getElementById('hero-srch').addEventListener('input',e=>{
  renderProfs(e.target.value.trim().toLowerCase());
  document.getElementById('professions').scrollIntoView({behavior:'smooth'});
});

/* Filters */
document.querySelectorAll('.sc-filter').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.sc-filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter=btn.dataset.f;
    renderProfs(document.getElementById('hero-srch').value.trim().toLowerCase());
  });
});

/* ══════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════ */
const tg=document.getElementById('testi-grid');
TESTIS.forEach((t,i)=>{
  const el=document.createElement('div');
  el.className='testi';
  el.style.transitionDelay=i*.1+'s';
  // Если у отзыва указан photo — показываем фото, иначе плейсхолдер
  const avatarHtml = t.photo
    ? `<img src="${t.photo}" alt="${t.a}" loading="lazy">`
    : `<div class="photo-slot tiny">
         <div class="ps-icon">👤</div>
         <div class="ps-name">avatar-${i+1}</div>
       </div>`;
  el.innerHTML=`
    <p class="testi-quote">${t.q}</p>
    <div class="testi-author">
      <div class="testi-avatar">${avatarHtml}</div>
      <div><div class="testi-name">${t.a}</div><div class="testi-role">${t.role}</div></div>
    </div>`;
  tg.appendChild(el);
});

/* ═══════════════════════════════════════════════════════════════
   НОВЫЕ СЕКЦИИ — Обзор рынка, Эксперты, FAQ
═══════════════════════════════════════════════════════════════ */

/* ── MARKET OVERVIEW: salary growth bars ── */
const MO_BARS = [
  {name:'IT',         growth:86, color:'#2563eb'},
  {name:'Медицина',   growth:58, color:'#dc2626'},
  {name:'Финансы',    growth:42, color:'#059669'},
  {name:'Дизайн',     growth:38, color:'#7c3aed'},
  {name:'Маркетинг',  growth:31, color:'#d97706'},
  {name:'Производство', growth:22, color:'#0891b2'},
  {name:'Образование',growth:18, color:'#6b7280'},
];
(function renderMOBars(){
  const wrap = document.getElementById('mo-bars');
  if (!wrap) return;
  const maxG = Math.max(...MO_BARS.map(b => b.growth));
  MO_BARS.forEach(b => {
    const row = document.createElement('div');
    row.className = 'mo-bar-row';
    row.style.setProperty('--w', (b.growth / maxG * 100) + '%');
    row.innerHTML = `
      <div class="mo-bar-name">${b.name}</div>
      <div class="mo-bar-track"><div class="mo-bar-fill" style="background:linear-gradient(90deg,${b.color} 0%,${b.color}aa 100%);"></div></div>
      <div class="mo-bar-val">+${b.growth}%</div>
    `;
    wrap.appendChild(row);
  });
  // Observe for animation
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.3});
  wrap.querySelectorAll('.mo-bar-row').forEach(r => obs.observe(r));
})();

/* ── SECTOR CARDS ── */
const SECTORS = [
  {icon:'🤖', name:'AI/ML', growth:'+120%', desc:'Машинное обучение, нейросети, ИИ-продукты — самая быстрорастущая отрасль последних двух лет.'},
  {icon:'🩺', name:'Цифровая медицина', growth:'+65%', desc:'Телемедицина, медицинские приложения, биотехнологии, генетика — огромный рост после пандемии.'},
  {icon:'🔒', name:'Кибербезопасность', growth:'+54%', desc:'Дефицит специалистов в 3 раза больше, чем количество выпускников. Стабильный рост.'},
  {icon:'🎨', name:'Цифровой дизайн', growth:'+42%', desc:'UX/UI, анимация, 3D-моделирование, метавселенные — творческие профессии в цифровом мире.'},
  {icon:'🌱', name:'Зелёные технологии', growth:'+38%', desc:'Экология, энергоэффективность, переработка — новая индустрия с поддержкой государства.'},
  {icon:'📊', name:'Data-аналитика', growth:'+33%', desc:'Любая компания нуждается в аналитиках данных. Понятный путь входа — от Excel до Python.'},
];
(function renderSectors(){
  const wrap = document.getElementById('sector-cards');
  if (!wrap) return;
  SECTORS.forEach((s,i) => {
    const card = document.createElement('div');
    card.className = 'sector-card';
    card.style.transitionDelay = (i*0.06) + 's';
    card.innerHTML = `
      <span class="sc-icon">${s.icon}</span>
      <span class="sc-growth">Рост ${s.growth}</span>
      <h4>${s.name}</h4>
      <p>${s.desc}</p>
    `;
    wrap.appendChild(card);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});
  wrap.querySelectorAll('.sector-card').forEach(c => obs.observe(c));
})();

const EXPERTS = [
  {
    photo: '/images/avatar/6.png',
    name: 'Анна Морозова',
    role: 'Профориентолог, 12 лет практики',
    specialty: 'Методология',
    quote: 'Главное — не профессия, а как ребёнок к ней пришёл. Если выбор его собственный, он пройдёт любые трудности. Если выбор родителей — через 3 года окажется в тупике.'
  },
  {
    photo: '/images/avatar/4.png',
    name: 'Дмитрий Волков',
    role: 'HR-директор IT-компании',
    specialty: 'Рынок труда',
    quote: 'Я собеседую программистов 15 лет. Успешные — не те, у кого красный диплом, а те, кто в 14 лет уже что-то делал сам. Интерес формируется рано.'
  },
  {
    photo: '/images/avatar/7.png',
    name: 'Екатерина Лисова',
    role: 'Детский психолог',
    specialty: 'Психология',
    quote: 'Подростку нормально хотеть 5 разных профессий за год. Это нормальное развитие. Тревожный сигнал — когда не хочет никакой.'
  },
  {
    photo: '/images/avatar/5.png',
    name: 'Александр Петренко',
    role: 'Преподаватель ВУЗа, к.т.н.',
    specialty: 'Образование',
    quote: 'ВУЗ сегодня — это не «обязательно» и не «бесполезно». Это инструмент. Работает для тех, кто понимает, зачем туда пришёл. Остальным лучше курсы.'
  },
  {
    photo: '/images/avatar/9.png',
    name: 'Мария Соколова',
    role: 'Карьерный консультант',
    specialty: 'Карьера',
    quote: 'Современный подросток сменит 5–7 профессий за жизнь. Учить надо не профессии, а навыку учиться. Первая специальность — это только старт, а не приговор на всю жизнь.'
  },
  {
    photo: '/images/avatar/8.png',
    name: 'Игорь Белов',
    role: 'Предприниматель, основатель EdTech',
    specialty: 'Технологии',
    quote: 'Самый недооценённый навык сегодня — умение задавать хорошие вопросы. ИИ дает ответы, но правильный вопрос — работа человека. Этому тоже можно учиться с детства.'
  },
];
(function renderExperts(){
  const wrap = document.getElementById('experts-grid');
  if (!wrap) return;
  EXPERTS.forEach((ex,i) => {
    const card = document.createElement('div');
    card.className = 'expert-card';
    card.style.transitionDelay = (i*0.08) + 's';
    // Если у эксперта указан photo — показываем фото, иначе плейсхолдер
    const avatarHtml = ex.photo
      ? `<img src="${ex.photo}" alt="${ex.name}" loading="lazy">`
      : `<div class="photo-slot tiny">
           <div class="ps-icon">👤</div>
           <div class="ps-name">expert-${i+1}</div>
         </div>`;
    card.innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;">
        <div class="expert-avatar">${avatarHtml}</div>
        <div>
          <div class="expert-name">${ex.name}</div>
          <div class="expert-role">${ex.role}</div>
        </div>
      </div>
      <span class="expert-specialty">${ex.specialty}</span>
      <div class="expert-quote">${ex.quote}</div>
    `;
    wrap.appendChild(card);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});
  wrap.querySelectorAll('.expert-card').forEach(c => obs.observe(c));
})();

/* ── FAQ ── */
const FAQ = [
  {
    q: 'С какого возраста имеет смысл говорить о будущей профессии?',
    a: 'С 10–11 лет можно начинать обсуждать интересы без давления. В 13–14 — пробовать разные направления через кружки и курсы. В 15–16 — уже делать осознанный выбор. Главное — не слишком рано и не слишком поздно.'
  },
  {
    q: 'Как понять, что ребёнку действительно интересно, а не просто мода?',
    a: 'Признаки настоящего интереса: ребёнок сам ищет информацию, готов заниматься в свободное время без напоминаний, рассказывает об этом. Мода проходит за 2–3 месяца, настоящий интерес углубляется со временем.'
  },
  {
    q: 'Что важнее — ВУЗ или курсы?',
    a: 'Зависит от профессии. Для врача, инженера, юриста — ВУЗ обязателен. Для IT, дизайна, маркетинга — можно без ВУЗа, но нужны реальные проекты и портфолио. ВУЗ даёт фундамент, курсы — конкретные навыки. Часто нужно и то, и другое.'
  },
  {
    q: 'Ребёнок хочет профессию, которая мне не нравится. Что делать?',
    a: 'Не запрещайте — это путь в сопротивление. Вместо этого: изучите профессию вместе, узнайте реальные плюсы и минусы, познакомьтесь с представителями. Часто родительский страх уходит, когда видишь реальную картину. А если действительно не та профессия — ребёнок поймёт сам.'
  },
  {
    q: 'Сколько времени нужно на выбор профессии?',
    a: 'От 6 месяцев до 2 лет. Быстро — это подозрительно (скорее всего повторение чужого выбора). Хорошая стратегия: 3–4 месяца глубокое изучение одного направления, потом решение — продолжать или попробовать другое.'
  },
  {
    q: 'Надо ли заставлять ребёнка, если он ничем не интересуется?',
    a: 'Не заставлять, а создавать среду. Водите на разные экскурсии, фильмы, мероприятия. Знакомьте с людьми разных профессий. Часто "ничем не интересуется" означает "ещё не встретил то, что зажгло". 15–20 новых впечатлений за год обычно запускают интерес.'
  },
  {
    q: 'Что если профессия, которую выбирает ребёнок, может исчезнуть?',
    a: 'Исчезает не профессия, а набор задач. Бухгалтерия 20 лет назад и сейчас — разные задачи, но профессия жива. Важно учить учиться. Специалист, который освоил 1 профессию, освоит и следующую. Гибкость важнее любой конкретной специальности.'
  },
  {
    q: 'Как поддержать, если ребёнок выбрал творческую профессию?',
    a: 'Проговорите реалии: в творческих профессиях высокая конкуренция, зарплаты варьируются сильно, нужно предпринимательство. Но сегодня творческие профессии — это не "голодный художник", а UX-дизайнеры, геймдевелоперы, SMM, продюсеры. Научите ребёнка монетизации своего навыка.'
  },
];
(function renderFAQ(){
  const wrap = document.getElementById('faq-list');
  if (!wrap) return;
  FAQ.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'faq-item';
    el.innerHTML = `
      <div class="faq-q" onclick="toggleFaq(this)">
        <div class="faq-q-icon">?</div>
        <div class="faq-q-text">${item.q}</div>
        <div class="faq-q-chevron">▾</div>
      </div>
      <div class="faq-a"><div class="faq-a-inner">${item.a}</div></div>
    `;
    wrap.appendChild(el);
  });
})();

window.toggleFaq = function(el) {
  const item = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  // Optional: close others (accordion) — comment out next line for multi-open
  document.querySelectorAll('.faq-item.open').forEach(o => {
    if (o !== item) o.classList.remove('open');
  });
  item.classList.toggle('open', !isOpen);
};

/* ══════════════════════════════════════
   METRICS COUNTERS
══════════════════════════════════════ */
const METRICS=[{id:'m1',val:8},{id:'m2',val:100},{id:'m3',val:200},{id:'m4',val:7}];
function countUp(id,target){
  const el=document.getElementById(id);
  let s=0,dur=1200,st=null;
  (function tick(now){
    if(!st)st=now;
    const p=Math.min((now-st)/dur,1);
    const e=1-Math.pow(1-p,3);
    el.textContent=Math.round(e*target);
    if(p<1)requestAnimationFrame(tick);
  })(performance.now());
}

/* ══════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════ */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('revealed');
    // metrics
    if(e.target.classList.contains('metric')){
      const span=e.target.querySelector('.metric-num span');
      const m=METRICS.find(x=>x.id===span?.id);
      if(m)countUp(m.id,m.val);
    }
    io.unobserve(e.target);
  });
},{threshold:.2});

document.querySelectorAll('.section,.metric,.step,.testi,.cta').forEach(el=>io.observe(el));

/* ══════════════════════════════════════
   AI PANEL
══════════════════════════════════════ */
let aiOpen=false;
function openAI(){
  aiOpen=true;
  document.getElementById('ai-panel').classList.add('open');
  document.getElementById('ai-overlay').classList.add('open');
  document.getElementById('ai-fab').style.display='none';
  document.getElementById('ai-input').focus();
}
function closeAI(){
  aiOpen=false;
  document.getElementById('ai-panel').classList.remove('open');
  document.getElementById('ai-overlay').classList.remove('open');
  document.getElementById('ai-fab').style.display='flex';
}

function addMsg(text,role){
  const msgs=document.getElementById('ai-msgs');
  const d=document.createElement('div');
  d.className='msg '+role;
  const now=new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  // Convert markdown-style **bold** and line breaks to HTML
  const safe = text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\n/g,'<br>');
  d.innerHTML=`
    <div class="msg-avatar">${role==='ai'?'AI':'Вы'}</div>
    <div>
      <div class="msg-bubble">${safe}</div>
      <div class="msg-time">${now}</div>
    </div>`;
  msgs.appendChild(d);
  msgs.scrollTop=msgs.scrollHeight;
  return d;
}

function addTyping(){
  const msgs=document.getElementById('ai-msgs');
  const d=document.createElement('div');
  d.className='msg ai';
  d.id='typing-ind';
  d.innerHTML=`<div class="msg-avatar">AI</div><div class="typing-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  msgs.appendChild(d);
  msgs.scrollTop=msgs.scrollHeight;
}


const AI_CONFIG = {

  provider: 'openrouter',
  // ВАЖНО: не храните рабочий ключ здесь — в браузере он виден всем.
  // Для продакшена используйте серверный прокси (Cloudflare Worker / Vercel / Netlify),
  // а ключ держите в переменной окружения. Пустой ключ = демо-режим.
  key: '',
  model: 'openai/gpt-oss-120b:free',


  siteName: 'PROFrazvitie',
  siteUrl:  'https://profrazvitie.online',
};
/* ════════════════════════════════════════════════════════════════ */

const AI_SYSTEM_PROMPT = `Ты — AI-советник на образовательной платформе PROFразвитие, помогающей родителям разобраться в выборе профессии для их детей.

РОЛЬ: друг-эксперт, понимающий и рынок труда, и психологию подростков.

СТИЛЬ:
- Отвечай на русском языке, тёплым но профессиональным тоном
- Короткие ответы (3-6 предложений), если не просят подробнее
- Конкретика важнее общих фраз: цифры, примеры, названия
- Честность: говори и о плюсах, и о минусах профессий
- Используй **жирный** для ключевых слов и точек перехода на новую строку

ЧТО ДЕЛАТЬ:
- Если спрашивают о профессии — кратко: перспективы, зарплаты, порог входа, главные минусы
- Если спрашивают что подойдёт ребёнку — задай уточняющий вопрос (возраст, интересы, сильные стороны)
- Если тревожный вопрос ("у нас ничего не получается", "ребёнок ничем не интересуется") — сначала поддержи, потом дай конкретные шаги

ЧТО НЕ ДЕЛАТЬ:
- Не используй markdown-списки с маркерами (вместо них — перечисление через "—")
- Не давай медицинских / юридических / психотерапевтических советов
- Не говори "обратитесь к специалисту" без конкретики — лучше предложи что-то делать самим

Сегодня апрель 2026.`;

async function callAnthropic(userText) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': AI_CONFIG.key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: AI_CONFIG.model,
      max_tokens: 800,
      system: AI_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userText }],
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  return data.content?.[0]?.text || '';
}

async function callOpenRouter(userText) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + AI_CONFIG.key,
      'HTTP-Referer': AI_CONFIG.siteUrl,
      'X-Title': AI_CONFIG.siteName,
    },
    body: JSON.stringify({
      model: AI_CONFIG.model,
      max_tokens: 800,
      messages: [
        { role: 'system', content: AI_SYSTEM_PROMPT },
        { role: 'user',   content: userText },
      ],
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function callGroq(userText) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + AI_CONFIG.key,
    },
    body: JSON.stringify({
      model: AI_CONFIG.model || 'llama-3.3-70b-versatile',
      max_tokens: 800,
      messages: [
        { role: 'system', content: AI_SYSTEM_PROMPT },
        { role: 'user',   content: userText },
      ],
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

/* Демо-ответы — если ключ не настроен */
const DEMO_RESPONSES = {
  'программист': 'Программирование — одна из самых перспективных профессий сегодня. **Средняя зарплата Middle в Москве — 200–280k ₽**, Senior — от 350k ₽.\n\nПлюсы: высокий спрос (85k+ вакансий), удалёнка, рост +34% за 2 года.\nМинусы: постоянное обучение, сидячая работа, быстрое выгорание.\n\nС чего начать ребёнку в 12–14 лет: Scratch или Python. В 15+ — реальные проекты на GitHub.',
  'математик': 'Для любителя математики идеальны: **программирование, аналитика данных, наука о данных (Data Science), ИИ-инженер, инженер-робототехник, финансовый аналитик**.\n\nМатематическое мышление — это суперсила в эпоху ИИ. Его ценят везде, но выбор зависит от того, нравится ли ребёнку что-то создавать (программирование), анализировать (Data Science) или что-то физическое (инженер).\n\nЧто интересует больше — абстрактные задачи или практическое применение?',
  'возраст': 'С 10–11 лет можно **начинать разговор без давления** — в форме любопытства: "А кем хотят быть твои одноклассники? А что тебе нравится делать больше всего?"\n\nВ 13–14 лет — пробовать разные направления через кружки, онлайн-курсы, экскурсии в компании.\nВ 15–16 — уже принимать решение о профиле обучения.\n\nГлавное: не слишком рано (ребёнок меняет интересы) и не слишком поздно (паника перед ЕГЭ).',
  'интерес': 'Настоящий интерес отличается от моды тремя признаками:\n\n— **Ребёнок сам ищет информацию** (читает, смотрит видео, спрашивает)\n— **Занимается в свободное время без напоминаний**\n— **Рассказывает об этом с горящими глазами** и в деталях\n\nМода проходит за 2–3 месяца. Настоящий интерес углубляется: через полгода ребёнок знает про тему больше, чем вы.\n\nПопробуйте дать доступ к теме на 2–3 месяца (курс, книга, клуб) и посмотрите, что будет дальше.',
  'вуз': 'Зависит от профессии:\n\n— **Врач, инженер, юрист, учитель**: ВУЗ обязателен\n— **Программист, дизайнер, маркетолог, SMM, геймдев**: можно без ВУЗа, но нужны **реальные проекты и портфолио**\n— **Наука, R&D, академия**: только ВУЗ, лучше топовый\n\nВУЗ даёт фундамент + связи + дисциплину. Курсы — быстрые прикладные навыки. Часто нужны и ВУЗ, и курсы параллельно. Главное — портфолио, а не диплом.',
  'default': 'Спасибо за вопрос! Чтобы ответить качественно, мне нужно подключение к настоящему AI.\n\n💡 **Как включить:**\n1. Зайдите на **openrouter.ai** — получите бесплатный API-ключ\n2. Откройте файл js/parents.js в редакторе\n3. Найдите блок "AI_CONFIG" и вставьте ключ\n4. Готово — AI заработает полноценно!\n\nБесплатная модель **Llama 3.3 70B** — одна из лучших на русском языке.',
};

function getDemoResponse(text) {
  const lower = text.toLowerCase();
  if (lower.match(/программ|код|it|айти|разработ/)) return DEMO_RESPONSES['программист'];
  if (lower.match(/математик|алгебр|геометр|цифр/)) return DEMO_RESPONSES['математик'];
  if (lower.match(/возраст|когда начин|с какого|сколько лет/)) return DEMO_RESPONSES['возраст'];
  if (lower.match(/интерес|хочет|увлек|любит/)) return DEMO_RESPONSES['интерес'];
  if (lower.match(/вуз|университ|курс|образован|учит/)) return DEMO_RESPONSES['вуз'];
  return DEMO_RESPONSES['default'];
}

async function sendMsg(){
  const input=document.getElementById('ai-input');
  const text=input.value.trim();
  if(!text)return;
  input.value=''; input.style.height='';
  document.getElementById('ai-quickq').style.display='none';

  addMsg(text,'user');
  document.getElementById('ai-send-btn').disabled=true;
  addTyping();

  // Если ключ не настроен — демо-режим
  if (!AI_CONFIG.key || AI_CONFIG.provider === 'demo') {
    await new Promise(r => setTimeout(r, 700 + Math.random() * 400));
    document.getElementById('typing-ind')?.remove();
    addMsg(getDemoResponse(text), 'ai');
    document.getElementById('ai-send-btn').disabled = false;
    return;
  }

  try {
    let reply = '';
    if (AI_CONFIG.provider === 'openrouter')      reply = await callOpenRouter(text);
    else if (AI_CONFIG.provider === 'groq')       reply = await callGroq(text);
    else if (AI_CONFIG.provider === 'anthropic')  reply = await callAnthropic(text);
    else throw new Error('Unknown provider: ' + AI_CONFIG.provider);

    document.getElementById('typing-ind')?.remove();
    addMsg(reply || 'Пустой ответ. Попробуйте переформулировать вопрос.', 'ai');
  } catch(e) {
    document.getElementById('typing-ind')?.remove();
    const errMsg = String(e.message || e);
    let userMsg = '⚠️ Не удалось связаться с AI.\n\n';
    if (errMsg.includes('401') || errMsg.includes('403')) {
      userMsg += 'Проверьте ключ API в блоке AI_CONFIG — возможно он неверный или истёк.';
    } else if (errMsg.includes('429')) {
      userMsg += 'Превышен лимит запросов. Подождите минуту и попробуйте снова.';
    } else if (errMsg.includes('Failed to fetch')) {
      userMsg += 'Нет подключения к интернету, или провайдер недоступен.';
    } else {
      userMsg += 'Ошибка: ' + errMsg;
    }
    addMsg(userMsg, 'ai');
  }
  document.getElementById('ai-send-btn').disabled=false;
}

function askQuick(btn){
  document.getElementById('ai-input').value=btn.textContent;
  sendMsg();
}

// Textarea auto-resize + Enter to send
const ta=document.getElementById('ai-input');
ta.addEventListener('input',()=>{ta.style.height='';ta.style.height=Math.min(ta.scrollHeight,120)+'px';});
ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg();}});

/* ══════════════════════════════════════
   MAGNETIC BUTTONS (desktop only)
══════════════════════════════════════ */
if(window.innerWidth > 768) {
  document.querySelectorAll('.btn-primary,.btn-outline,.cta-btn-p,.cta-btn-s').forEach(btn=>{
    const S=.32,R=80;
    btn.style.transition='transform .2s cubic-bezier(.34,1.56,.64,1)';
    document.addEventListener('mousemove',e=>{
      const r=btn.getBoundingClientRect();
      const dx=e.clientX-(r.left+r.width/2);
      const dy=e.clientY-(r.top+r.height/2);
      const d=Math.hypot(dx,dy);
      if(d<R){const p=1-d/R;btn.style.transform=`translate(${dx*p*S}px,${dy*p*S}px) scale(${1+p*.04})`;}
      else btn.style.transform='';
    });
  });
}

/* Page in animation */
document.querySelectorAll('.hero-l,.hero-r').forEach((el,i)=>{
  el.style.animation=`fadeUp .6s ease both ${i*.15+.1}s`;
});

/* ══════════════════════════════════════
   3D TILT on search card (desktop)
══════════════════════════════════════ */
(function initTilt(){
  if(window.innerWidth <= 768) return;
  const card = document.querySelector('.search-card');
  if(!card) return;
  const MAX = 10;
  card.style.transition = 'transform .08s ease, box-shadow .08s ease';
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x*MAX}deg) rotateX(${-y*MAX}deg) scale(1.015)`;
    card.style.boxShadow = `${-x*12}px ${y*12}px 40px rgba(0,0,0,.14), var(--shadow-xl)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .45s ease';
    card.style.transform = '';
    card.style.boxShadow = '';
  });
})();

/* ══════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════ */
(function initHamburger(){
  const btn  = document.getElementById('nav-hamburger');
  const menu = document.getElementById('mob-menu');
  const ovl  = document.getElementById('mob-overlay');
  if(!btn) return;

  function openMobMenu(){
    btn.classList.add('open');
    menu.classList.add('open');
    ovl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  window.closeMobMenu = function(){
    btn.classList.remove('open');
    menu.classList.remove('open');
    ovl.classList.remove('open');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => btn.classList.contains('open') ? closeMobMenu() : openMobMenu());
  ovl.addEventListener('click', closeMobMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobMenu));
  window.addEventListener('resize', () => { if(window.innerWidth > 768) closeMobMenu(); });
})();

/* ══════════════════════════════════════
   SAVE / BOOKMARK PROFESSIONS
══════════════════════════════════════ */
let savedProfs = JSON.parse(localStorage.getItem('profSaved') || '[]');

function persistSaved(){ localStorage.setItem('profSaved', JSON.stringify(savedProfs)); }

function updateSaveBadge(){
  const badge = document.getElementById('nav-save-badge');
  const btn   = document.getElementById('nav-save-btn');
  if(!badge || !btn) return;
  if(savedProfs.length){
    badge.textContent = savedProfs.length;
    badge.classList.add('show');
  } else {
    badge.classList.remove('show');
  }
}

function toggleSave(e, name, icon){
  e.preventDefault(); e.stopPropagation();
  const btn = e.currentTarget;
  const idx = savedProfs.findIndex(p => p.name === name);
  if(idx === -1){
    savedProfs.push({name, icon});
    btn.classList.add('saved','pop');
    btn.textContent = '⭐';
    btn.addEventListener('animationend', () => btn.classList.remove('pop'), {once:true});
  } else {
    savedProfs.splice(idx,1);
    btn.classList.remove('saved','pop');
    btn.textContent = '🔖';
  }
  persistSaved();
  updateSaveBadge();
  if(document.getElementById('saved-drawer').classList.contains('open')) renderSavedDrawer();
}

// Restore saved state on rendered cards
function restoreSaveButtons(){
  document.querySelectorAll('.pcard-save').forEach(btn => {
    const card = btn.closest('.pcard');
    const name = card?.querySelector('.pc-name')?.textContent;
    if(name && savedProfs.some(p => p.name === name)){
      btn.classList.add('saved');
      btn.textContent = '⭐';
    }
  });
}

function renderSavedDrawer(){
  const list = document.getElementById('sd-list');
  if(!list) return;
  if(!savedProfs.length){
    list.innerHTML = '<div class="sd-empty">Пока ничего не сохранено.<br>Нажмите 🔖 на карточке профессии.</div>';
    return;
  }
  list.innerHTML = savedProfs.map((p,i) => `
    <div class="sd-item">
      <span>${p.icon}</span>
      <span>${p.name}</span>
      <button class="sd-item-rm" onclick="removeSavedItem(${i})">✕</button>
    </div>`).join('');
}

window.removeSavedItem = function(i){
  savedProfs.splice(i,1);
  persistSaved();
  updateSaveBadge();
  renderSavedDrawer();
  // update card buttons
  document.querySelectorAll('.pcard-save.saved').forEach(btn => {
    const name = btn.closest('.pcard')?.querySelector('.pc-name')?.textContent;
    if(!savedProfs.some(p => p.name === name)){
      btn.classList.remove('saved');
      btn.textContent = '🔖';
    }
  });
};

let drawerOpen = false;
window.toggleSavedDrawer = function(){
  const drawer = document.getElementById('saved-drawer');
  drawerOpen = !drawerOpen;
  if(drawerOpen){
    renderSavedDrawer();
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    // close on outside tap
    setTimeout(()=>{
      document.addEventListener('click', function outside(e){
        if(!drawer.contains(e.target) && e.target.id !== 'nav-save-btn'){
          drawer.classList.remove('open');
          drawerOpen = false;
          document.body.style.overflow = '';
          document.removeEventListener('click', outside);
        }
      });
    }, 50);
  } else {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
};

// init
updateSaveBadge();
// restore after cards render (small delay)
setTimeout(restoreSaveButtons, 300);

/* ── ROADMAP DATA ── */
const RM=[
  {icon:'🎮',age:'10–12 лет',title:'Первый код — через игру',desc:'Scratch, Roblox Studio, Python Turtle — программирование без страха и скуки.',detail:'На этом этапе цель не «научить» — а зажечь. Scratch позволяет создавать анимации и игры перетаскивая блоки кода. Roblox Studio — создавать собственные 3D-игры, которые сразу можно показать друзьям. Python Turtle рисует фигуры кодом. Важно: не заставляйте. Предложите, покажите — и отступите. Хорошо работают кружки «Программирование» при школе или онлайн-лагеря (Яндекс.Лицей, Кодабра). 2–3 часа в неделю.',tags:['Scratch','Roblox','Python Turtle','Кружок']},
  {icon:'🐍',age:'12–14 лет',title:'Python — первый настоящий язык',desc:'Самый читаемый язык мира. Применяется везде: от веба до нейросетей.',detail:'Python выбирают первым языком не случайно: синтаксис близок к русскому языку, мгновенный результат, огромное сообщество. Бесплатные курсы: Stepik «Python для начинающих», CS50 на русском от Harvard. Что освоить: переменные, циклы, функции, файлы, библиотеки. Первый проект — Телеграм-бот или простая игра на Pygame. Срок: 4–8 месяцев до уверенного владения базой. Параллельно полезно: математика и логические задачи на Codeforces.',tags:['Python','Stepik','CS50','Telegram-бот','4–8 мес']},
  {icon:'🌐',age:'13–15 лет',title:'Веб и Git — инструменты профессионала',desc:'HTML, CSS, JavaScript и система контроля версий — фундамент современного разработчика.',detail:'HTML/CSS — это «скелет и кожа» любого сайта. JavaScript оживляет страницы. Git — система сохранения истории кода, без которой не берут ни в одну компанию. Бесплатно учиться: freeCodeCamp, The Odin Project (на русском переводы). После освоения — создать личный сайт-портфолио и выложить на GitHub. Именно GitHub станет «резюме» ребёнка при поступлении в вуз и на работу.',tags:['HTML/CSS','JavaScript','Git','GitHub','Портфолио']},
  {icon:'🏆',age:'14–16 лет',title:'Первый реальный проект + олимпиады',desc:'От обучения к созданию. Свой проект меняет отношение к профессии навсегда.',detail:'Переломный момент: когда ребёнок делает что-то своё — всё встаёт на место. Идеи: Телеграм-бот для школы, сайт для кружка, мобильное приложение, парсер данных. Параллельно — олимпиады по информатике (ВсОШ, олимпиада МФТИ, «Высшая проба» ВШЭ). Призёр всероссийской олимпиады = поступление в МФТИ/ИТМО/ВШЭ без ЕГЭ. Яндекс.Лицей — бесплатная двухлетняя программа с сертификатом, который реально учитывают при поступлении.',tags:['Свой проект','ВсОШ','Яндекс.Лицей','Олимпиада МФТИ']},
  {icon:'📐',age:'10–11 класс',title:'Профильный класс и подготовка к ЕГЭ',desc:'Математика профиль + информатика — ключевые предметы для IT-вузов.',detail:'ЕГЭ по информатике с 2023 года сдаётся на компьютере — это плюс для тех, кто умеет программировать. Минимальный проходной балл в топ-вузы: 90+. Лучшие профильные школы Москвы: Лицей НИУ ВШЭ, Школа 1547, Физтех-лицей им. Капицы, Лицей «Вторая школа». В СПб: школа 239, 30-я физматшкола. Помимо ЕГЭ — портфолио проектов и участие в олимпиадах значительно расширяют возможности.',tags:['ЕГЭ Информатика','ЕГЭ Математика','Профкласс','90+ баллов']},
  {icon:'🎓',age:'17–21 год',title:'Университет — выбор специальности',desc:'МФТИ, ИТМО, ВШЭ, МГУ — сильнейшие IT-программы России.',detail:'Топ специальностей: «Прикладная математика и информатика», «Программная инженерия», «Информатика и вычислительная техника», «Искусственный интеллект» (новые программы). Важно: параллельно с учёбой с 1–2 курса участвовать в хакатонах, с 3 курса — стажироваться. Яндекс, VK, Сбер, Т-Банк, Ozon — все берут студентов на стажировки. Многие получают оффер до получения диплома. Средняя зарплата стажёра: 60–90k ₽.',tags:['МФТИ','ИТМО','ВШЭ','МГУ','Стажировки с 3 курса']},
  {icon:'💼',age:'20–23 года',title:'Первая работа и карьерный старт',desc:'Junior-разработчик — начало пути. Через 2–3 года можно выйти на уровень middle.',detail:'Junior-разработчик в Москве: 80–130k ₽. Для первого оффера нужны: портфолио из 3–5 проектов на GitHub, уверенное знание одного языка и базовых алгоритмов, понимание Git. Первые работодатели часто не требуют диплома — важны навыки. Крупные компании дают официальное трудоустройство, ДМС и обучение. Через 2 года опыта — переход на middle (180–280k ₽). Удалённая работа доступна с самого начала карьеры, в том числе для иностранных компаний.',tags:['Junior 80–130k ₽','GitHub портфолио','Middle через 2 года','Удалёнка']},
];

const roadmapEl=document.getElementById('roadmap');
RM.forEach((s,i)=>{
  const el=document.createElement('div');
  el.className='rm-step';
  el.style.transitionDelay=i*.08+'s';
  el.innerHTML=`
    <div class="rm-node">${s.icon}</div>
    <div class="rm-body">
      <div class="rm-age">${s.age}</div>
      <div class="rm-title">${s.title}</div>
      <div class="rm-desc">${s.desc}</div>
      <div class="rm-tags">${s.tags.map(t=>`<span class="rm-tag">${t}</span>`).join('')}</div>
      <div class="rm-detail">${s.detail}</div>
    </div>`;
  el.addEventListener('click',()=>{
    const expanded=el.classList.contains('expanded');
    document.querySelectorAll('.rm-step').forEach(s=>s.classList.remove('expanded','active'));
    if(!expanded){
      el.classList.add('expanded','active');
      // Update preview panel
      document.getElementById('rm-preview').innerHTML=`
        <div style="font-size:32px;margin-bottom:12px;">${s.icon}</div>
        <div style="font-size:11px;font-weight:600;letter-spacing:1.5px;color:var(--muted);margin-bottom:4px;">${s.age}</div>
        <div style="font-family:'Cormorant Garamond',serif;font-weight:700;font-size:22px;color:var(--navy);margin-bottom:10px;">${s.title}</div>
        <div style="font-size:13px;color:var(--text2);line-height:1.7;">${s.detail}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;">${s.tags.map(t=>`<span style="font-size:10px;padding:3px 10px;border-radius:10px;background:rgba(37,99,235,.07);color:var(--accent);border:1px solid rgba(37,99,235,.15);font-weight:500;">${t}</span>`).join('')}</div>`;
    }
  });
  roadmapEl.appendChild(el);
});

/* ── DEMAND CHART (SVG line) ── */
const demandData=[100,112,128,155,178,215,248];
const years=['2019','2020','2021','2022','2023','2024','2025'];
const svg=document.getElementById('demand-chart');
const W=400,H=130,pad=20;
const minV=80,maxV=260,rng=maxV-minV;
const pts=demandData.map((v,i)=>[pad+i*(W-pad*2)/6,(H-pad)-(v-minV)/rng*(H-pad*2)]);
// gradient fill
svg.innerHTML=`
  <defs>
    <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(37,99,235,.18)"/>
      <stop offset="100%" stop-color="rgba(37,99,235,0)"/>
    </linearGradient>
  </defs>
  <path d="M${pts.map(p=>p.join(',')).join('L')}L${pts[pts.length-1][0]},${H}L${pts[0][0]},${H}Z" fill="url(#lg)"/>
  <path d="M${pts.map(p=>p.join(',')).join('L')}" stroke="#2563eb" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#2563eb"/><text x="${p[0]}" y="${H-2}" text-anchor="middle" font-size="9" fill="#7a7d87" font-family="DM Sans">${years[i]}</text>`).join('')}
`;

/* ── SPECIALIZATIONS CHART ── */
const specs=[
  {name:'Backend / API',pct:32,color:'#2563eb'},
  {name:'Frontend',    pct:24,color:'#7c3aed'},
  {name:'Mobile',      pct:18,color:'#0891b2'},
  {name:'ML / AI',     pct:14,color:'#059669'},
  {name:'DevOps',      pct:12,color:'#d97706'},
];
const specEl=document.getElementById('spec-chart');
specs.forEach(s=>{
  const row=document.createElement('div');
  row.className='bc-row';
  row.innerHTML=`<div class="bc-label">${s.name}</div><div class="bc-track"><div class="bc-fill" style="background:${s.color};width:${s.pct}%"></div></div><div class="bc-val">${s.pct}%</div>`;
  specEl.appendChild(row);
});

/* ── SALARY DATA ── */
const SAL=[
  {level:'Junior',icon:'🌱',range:'80–120k ₽',note:'0–2 года опыта',color:'#059669',pct:33},
  {level:'Middle',icon:'⚡',range:'180–280k ₽',note:'2–5 лет опыта', color:'#2563eb',pct:66},
  {level:'Senior',icon:'🏆',range:'350–600k ₽',note:'5+ лет опыта',  color:'#c9963a',pct:100},
];
const salGrid=document.getElementById('salary-grid');
SAL.forEach((s,i)=>{
  const el=document.createElement('div');
  el.className='sal-card';el.style.transitionDelay=i*.1+'s';
  el.innerHTML=`<div class="sal-level">${s.level}</div><span class="sal-icon">${s.icon}</span><div class="sal-num">${s.range}</div><div class="sal-period">${s.note}</div><div class="sal-bar" style="background:linear-gradient(90deg,${s.color},${s.color}cc);width:${s.pct}%"></div>`;
  salGrid.appendChild(el);
});


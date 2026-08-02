/* ── CAREER CALCULATOR ── */
let calcAgeVal = 12;
const YEAR = new Date().getFullYear();

function calcAge(delta){
  calcAgeVal = Math.max(8, Math.min(17, calcAgeVal + delta));
  document.getElementById('calc-age-display').textContent = calcAgeVal;
  renderCalc();
}

function renderCalc(){
  const age = calcAgeVal;
  // Phases: learn (years), uni (years), junior start
  const learnYears  = age <= 10 ? 4 : age <= 12 ? 3 : age <= 14 ? 2.5 : age <= 15 ? 2 : 1.5;
  const uniYears    = 4;
  const juniorYear  = YEAR + Math.round(learnYears + uniYears);
  const middleYear  = juniorYear + 2;
  const seniorYear  = juniorYear + 5;

  document.getElementById('crb-junior').textContent = juniorYear;
  document.getElementById('crb-middle').textContent = middleYear;
  document.getElementById('crb-senior').textContent = seniorYear;

  const hints = {
    8:  'Отличный старт! Scratch и Python Turtle зажгут интерес задолго до школьной информатики.',
    9:  'В этом возрасте Roblox Studio — идеальный первый шаг: создаёт игры, которые сразу видят друзья.',
    10: 'Самый удачный возраст для старта — мозг гибкий, нет страха «сложно».',
    11: 'Яндекс.Лицей принимает с 5-го класса — хороший момент подать заявку.',
    12: 'Python за год до перехода в 7-й класс — и ребёнок будет впереди программы школы.',
    13: 'Самое время для первого Telegram-бота или простой веб-страницы.',
    14: 'Реальный проект + олимпиада по информатике — это уже путь в топ-вуз.',
    15: 'Фокус на ЕГЭ по информатике. 90+ баллов — прямой путь в МФТИ или ИТМО.',
    16: 'Интенсивная подготовка + GitHub портфолио. Некоторые вузы смотрят проекты на GitHub.',
    17: 'Ещё не поздно! Интенсивные курсы + практика дают Junior за 1–1.5 года после учёбы.',
  };
  document.getElementById('calc-hint').textContent = hints[age] || '';

  const steps = [
    { icon:'📚', label: `${YEAR}–${YEAR + Math.round(learnYears)}`, title: 'Обучение и первые проекты', sal: 'Инвестиция в будущее', note: age <= 12 ? 'Scratch → Python → первый проект' : age <= 14 ? 'Python → Git → первый проект' : 'Интенсивный курс + портфолио' },
    { icon:'🎓', label: `${YEAR + Math.round(learnYears)}–${YEAR + Math.round(learnYears + uniYears)}`, title: 'Университет', sal: 'Стажировка: 60–90k ₽/мес', note: 'С 3-го курса — стажировки в Яндексе, VK, Сбере' },
    { icon:'🌱', label: `${juniorYear}`, title: 'Junior-разработчик', sal: '80–130k ₽ / мес', note: 'Первый оффер. Портфолио на GitHub — главный актив.', active: true },
    { icon:'⚡', label: `${middleYear}`, title: 'Middle-разработчик', sal: '180–280k ₽ / мес', note: '2 года опыта + уверенный стек = значительный рост.' },
    { icon:'🏆', label: `${seniorYear}`, title: 'Senior-разработчик', sal: '350–600k ₽ / мес', note: 'Архитектура, менторинг, удалённая работа с зарубежными компаниями.' },
  ];

  const tl = document.getElementById('calc-timeline');
  tl.innerHTML = '';
  steps.forEach(s => {
    const el = document.createElement('div');
    el.className = 'ct-step' + (s.active ? ' active' : '');
    el.innerHTML = `<div class="ct-node">${s.icon}</div><div class="ct-body"><div class="ct-year">${s.label}</div><div class="ct-title">${s.title}</div><div class="ct-sal">${s.sal}</div><div class="ct-note">${s.note}</div></div>`;
    tl.appendChild(el);
  });
}
renderCalc();

/* ── MOBILE ── */
const IS_MOB=()=>navigator.maxTouchPoints>0||'ontouchstart' in window||window.matchMedia('(pointer:coarse)').matches;
if(IS_MOB()){
  document.body.style.cursor='auto';
  const curEl=document.getElementById('cur');
  if(curEl) curEl.style.display='none';
}
function toggleMobNav(){
  const ham=document.getElementById('nav-ham');
  const nav=document.getElementById('mob-nav');
  const open=!nav.classList.contains('open');
  ham.classList.toggle('open',open);
  nav.classList.toggle('open',open);
  document.body.style.overflow=open?'hidden':'';
}
function closeMobNav(){
  document.getElementById('nav-ham')?.classList.remove('open');
  document.getElementById('mob-nav')?.classList.remove('open');
  document.body.style.overflow='';
}
function navGo(id){
  closeMobNav();
  setTimeout(()=>scrollSection(id), 320);
}
window.addEventListener('scroll',()=>{
  if(document.getElementById('mob-nav')?.classList.contains('open')) closeMobNav();
},{passive:true});
if(IS_MOB()){
  document.querySelectorAll('.btn-primary,.ai-btn,.cta-btn-p').forEach(b=>{ b.style.transform=''; });
}



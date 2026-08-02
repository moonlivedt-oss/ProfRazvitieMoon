/* ── QUESTIONS ── */
const QS=[
  {q:'Что тебе нравится создавать больше всего?',hint:'Сайты? Игры? Приложения? Нейросети? Конкретная область важнее размытого «программирование» — это поможет выбрать специализацию.'},
  {q:'Тебе нравится решать задачи по математике и логике?',hint:'Программирование — это прикладная математика. Если математика совсем не заходит, стоит рассмотреть UX/UI дизайн или продуктовый менеджмент.'},
  {q:'Ты бы хотел работать в команде или больше сам?',hint:'Backend, алгоритмы, ML — работа часто более самостоятельная. Frontend и мобайл — постоянное взаимодействие с дизайнерами и продактами.'},
  {q:'Какое приложение ты бы сделал, если бы уже умел?',hint:'Ответ на этот вопрос часто указывает на конкретное направление: геймдев, стартап, полезный инструмент для школы.'},
  {q:'Тебя раздражает, когда что-то работает не так как должно?',hint:'Тяга к «починить» и «сделать лучше» — один из лучших признаков подходящего характера. Разработчики буквально зарабатывают на устранении проблем.'},
  {q:'Ты уже что-нибудь пробовал программировать — хоть немного?',hint:'Не важно, было ли это Scratch в 9 лет или YouTube-урок по Python. Любой опыт — хороший сигнал. Если нет — предложите попробовать вместе прямо сегодня.'},
  {q:'Как ты относишься к тому, что придётся постоянно учиться?',hint:'IT меняется быстрее других отраслей — каждые 2–3 года появляются новые инструменты. Это не недостаток, а образ жизни для тех, кому это интересно.'},
  {q:'Ты хотел бы работать из дома или в офисе?',hint:'Программирование — одна из немногих профессий где удалённая работа является нормой, а не привилегией. Это важно учитывать если семья планирует переезды.'},
];
const qg=document.getElementById('questions-grid');
QS.forEach((q,i)=>{
  const el=document.createElement('div');
  el.className='q-card';el.style.transitionDelay=i*.08+'s';
  el.innerHTML=`<div class="q-num">0${i+1}</div><div class="q-text">${q.q}</div><div class="q-hint">${q.hint}</div>`;
  qg.appendChild(el);
});

/* ── TESTIMONIALS ── */
const TESTIS=[
  {q:'Сын начал с Scratch в 12 лет. Я думала это просто игрушка. Сейчас ему 18, он работает фрилансером и зарабатывает больше, чем я.',
   a:'Ирина М.',role:'Мама, Москва',
   avatar:'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&q=80',
   banner:'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=240&fit=crop&q=80'},
  {q:'Не ждали пока школа научит. Записали в кружок в 13 лет. Сейчас — стажёр в Яндексе на 4 курсе МФТИ. Половину однокурсников уже взяли в компании.',
   a:'Дмитрий В.',role:'Папа, Санкт-Петербург',
   avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80',
   banner:'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=240&fit=crop&q=80'},
  {q:'AI-советник помог понять разницу между backend и frontend — я как родитель вообще не понимала этих слов. Теперь могу нормально разговаривать с дочерью о её интересах.',
   a:'Светлана К.',role:'Мама, Казань',
   avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80',
   banner:'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&h=240&fit=crop&q=80'},
  {q:'Дочь в 10 классе выиграла олимпиаду МФТИ — поступила без ЕГЭ. До этого 2 года занималась в Яндекс.Лицее. Главное — начать вовремя и не давить.',
   a:'Андрей Л.',role:'Папа, Новосибирск',
   avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80',
   banner:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=240&fit=crop&q=80'},
];
const tg=document.getElementById('testi-grid');
TESTIS.forEach((t,i)=>{
  const el=document.createElement('div');
  el.className='testi';el.style.transitionDelay=i*.1+'s';
  el.innerHTML=`
    <div class="testi-photo">
      <img src="${t.banner}" alt="" loading="lazy">
      <div class="testi-photo-overlay"></div>
    </div>
    <div class="testi-body">
      <p class="testi-quote">${t.q}</p>
      <div class="testi-author">
        <div class="testi-av"><img src="${t.avatar}" alt="${t.a}" loading="lazy"></div>
        <div><div class="testi-name">${t.a}</div><div class="testi-role">${t.role}</div></div>
      </div>
    </div>`;
  tg.appendChild(el);
});

/* ── SCROLL REVEAL ── */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('revealed');
    // animate bar fills
    e.target.querySelectorAll('.bc-fill').forEach(f=>f.classList.add('revealed'));
    io.unobserve(e.target);
  });
},{threshold:.15});
document.querySelectorAll('.rm-step,.sal-card,.uni-card,.q-card,.testi').forEach(el=>io.observe(el));


/* ── DAILY LIFE — sticky horizontal scroll ── */
const DAILY=[
  {icon:'☕',title:'Утро: планирование',time:'9:00–10:00',tag:'Ежедневно',
   photo:'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=560&h=480&fit=crop&q=80',
   alt:'Утренний кофе и ноутбук на рабочем столе',
   desc:'Синк с командой (15 минут), обсуждение задач на день. Разработчики редко начинают с кода — сначала нужно понять, что именно делать и почему.'},
  {icon:'💻',title:'Написание кода',time:'10:00–13:00',tag:'Ключевая задача',
   photo:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=560&h=480&fit=crop&q=80',
   alt:'Программист пишет код на мониторе',
   desc:'Основная работа. Пишут, тестируют, исправляют баги. Один блок задачи занимает 2–4 часа непрерывной концентрации. Часто слушают музыку в наушниках.'},
  {icon:'🔍',title:'Code review',time:'13:00–14:00',tag:'Обучение в команде',
   photo:'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=560&h=480&fit=crop&q=80',
   alt:'Два разработчика смотрят на экран',
   desc:'Проверяют код коллег — ищут ошибки, предлагают улучшения. Именно через review разработчики быстрее всего учатся друг у друга.'},
  {icon:'🐛',title:'Отладка багов',time:'14:00–16:00',tag:'Системное мышление',
   photo:'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=560&h=480&fit=crop&q=80',
   alt:'Экран с кодом и ошибками',
   desc:'«Должно работать, но не работает» — знакомое состояние. Поиск и исправление ошибок учит думать системно. Иногда один баг занимает весь день — и это нормально.'},
  {icon:'📚',title:'Обучение',time:'16:00–17:00',tag:'Постоянный рост',
   photo:'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=560&h=480&fit=crop&q=80',
   alt:'Человек читает техническую документацию',
   desc:'Чтение документации, статей, просмотр курсов. IT меняется быстро — учиться нужно постоянно. Большинство компаний оплачивают курсы и конференции.'},
  {icon:'🤝',title:'Встречи с командой',time:'По расписанию',tag:'Синхронизация',
   photo:'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=560&h=480&fit=crop&q=80',
   alt:'Команда разработчиков на встрече',
   desc:'Обсуждение архитектуры, демонстрация результатов, планирование. Хорошие компании следят чтобы встреч было мало — программисту нужно время на концентрацию.'},
];

const runner = document.getElementById('daily-cards-runner');
const dotsEl = document.getElementById('daily-dots');
let dailyActive = 0;

DAILY.forEach((d, i) => {
  const card = document.createElement('div');
  card.className = 'daily-card' + (i === 0 ? ' dc-active' : i === 1 ? '' : ' dc-side');
  card.innerHTML = `
    <div class="dc-photo">
      <img src="${d.photo}" alt="${d.alt}" loading="lazy" decoding="async">
      <div class="dc-photo-overlay"></div>
    </div>
    <div class="dc-content">
      <div class="dc-content-inner">
        <div class="dc-header">
          <div class="dc-icon">${d.icon}</div>
          <div><div class="dc-title">${d.title}</div><div class="dc-time">${d.time}</div></div>
        </div>
        <div class="dc-desc">${d.desc}</div>
        <span class="dc-tag">${d.tag}</span>
      </div>
    </div>`;
  runner.appendChild(card);

  const dot = document.createElement('div');
  dot.className = 'dd-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToDaily(i));
  dotsEl.appendChild(dot);
});

// Hint
const hint = document.createElement('div');
hint.id = 'daily-hint';
hint.innerHTML = '<span>↓</span> Прокручивайте вниз';
document.getElementById('daily-sticky').appendChild(hint);

/* Accent colors per card for ambient glow */
const DAILY_GLOW = [
  'rgba(180,120,60,.07)',   // coffee warm
  'rgba(37,99,235,.06)',    // code blue
  'rgba(16,185,129,.06)',   // review teal
  'rgba(220,38,38,.06)',    // bug red
  'rgba(124,58,237,.06)',   // learning purple
  'rgba(14,165,233,.06)',   // meeting sky
];

function goToDaily(idx) {
  const isMob = window.matchMedia('(max-width:768px)').matches;
  const direction = idx > dailyActive ? 'left' : 'right'; // direction of movement
  const prevIdx = dailyActive;
  dailyActive = idx;

  const cards = runner.querySelectorAll('.daily-card');
  const cardW = cards[0] ? cards[0].offsetWidth + 24 : 744;
  const trackW = document.getElementById('daily-track').offsetWidth;
  const offset = Math.max(0, idx * cardW - (trackW / 2 - cardW / 2));
  runner.style.transform = `translateX(-${offset}px)`;

  cards.forEach((c, i) => {
    c.classList.remove('dc-active','dc-side','sweep','pulse');
    if (i === idx) {
      c.classList.add('dc-active');
      if (!isMob) {
        // Light sweep
        void c.offsetWidth; // force reflow
        c.classList.add('sweep');
        c.addEventListener('transitionend', () => c.classList.remove('sweep'), { once: true });
        // Border pulse
        c.classList.add('pulse');
        c.addEventListener('animationend', () => c.classList.remove('pulse'), { once: true });
        // Content slide-in
        const content = c.querySelector('.dc-content');
        if (content) {
          const inClass = direction === 'left' ? 'slide-in-left' : 'slide-in-right';
          content.classList.remove('slide-in-left','slide-in-right','settled');
          void content.offsetWidth;
          content.classList.add(inClass);
          requestAnimationFrame(() => requestAnimationFrame(() => {
            content.classList.add('settled');
          }));
          content.addEventListener('transitionend', () => {
            content.classList.remove(inClass,'settled');
          }, { once: true });
        }
      }
    } else {
      c.classList.add('dc-side');
      // Content slide-out for prev card
      if (!isMob && i === prevIdx) {
        const content = c.querySelector('.dc-content');
        if (content) {
          const outClass = direction === 'left' ? 'slide-out-left' : 'slide-out-right';
          content.classList.add(outClass);
          setTimeout(() => content.classList.remove(outClass), 400);
        }
      }
    }
  });

  // Dot bounce + active
  document.querySelectorAll('.dd-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
    if (i === idx) {
      d.classList.add('bounce');
      d.addEventListener('animationend', () => d.classList.remove('bounce'), { once: true });
    }
  });

  // Progress bar
  document.getElementById('daily-progress-bar').style.width = ((idx + 1) / DAILY.length * 100) + '%';

  // Ambient glow on sticky bg
  if (!isMob) {
    document.getElementById('daily-sticky').style.backgroundColor = DAILY_GLOW[idx] || 'transparent';
  }
}

// Scroll-driven: outer div has height = cards * 200vh
const dailyOuter = document.getElementById('sec-daily-outer');
dailyOuter.style.height = (DAILY.length * 90) + 'vh';

function onDailyScroll() {
  const rect = dailyOuter.getBoundingClientRect();
  const totalScroll = dailyOuter.offsetHeight - window.innerHeight;
  const scrolled = Math.max(0, -rect.top);
  const pct = Math.min(scrolled / totalScroll, 1);
  const idx = Math.min(Math.floor(pct * DAILY.length), DAILY.length - 1);
  if (idx !== dailyActive) goToDaily(idx);
}

window.addEventListener('scroll', onDailyScroll, { passive: true });
goToDaily(0);


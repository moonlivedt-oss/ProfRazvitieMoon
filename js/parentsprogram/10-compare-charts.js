/* ═══════════════════════════════════════════════════════════════
   НОВЫЕ СЕКЦИИ — данные и рендеры
═══════════════════════════════════════════════════════════════ */

/* ── LANGUAGE POPULARITY BARS ── */
const LANGS = [
  { name: 'Python',     share: 32, color: '#3776ab' },
  { name: 'JavaScript', share: 28, color: '#f7df1e', dark: true },
  { name: 'Java',       share: 18, color: '#e76f00' },
  { name: 'C#',         share: 10, color: '#68217a' },
  { name: 'Go',         share: 8,  color: '#00add8' },
  { name: 'C++',        share: 7,  color: '#00599c' },
  { name: 'Kotlin',     share: 6,  color: '#7f52ff' },
  { name: 'Swift',      share: 5,  color: '#fa7343' },
];
(function renderLangs(){
  const wrap = document.getElementById('lang-bars');
  if (!wrap) return;
  wrap.innerHTML = LANGS.map(l => `
    <div class="lang-bar-row">
      <div class="lang-bar-name">${l.name}</div>
      <div class="lang-bar-track">
        <div class="lang-bar-fill" style="background:${l.color};--w:${l.share * 3}%;${l.dark ? 'color:#000;' : ''}">
          ${l.share >= 12 ? l.share + '%' : ''}
        </div>
      </div>
      <div class="lang-bar-share">${l.share}%</div>
    </div>
  `).join('');
})();

/* ── GROWTH FORECAST CHART (2020-2030) ── */
const FORECAST = [
  { year: 2020, val: 320, actual: true },
  { year: 2021, val: 410, actual: true },
  { year: 2022, val: 480, actual: true },
  { year: 2023, val: 550, actual: true },
  { year: 2024, val: 620, actual: true },
  { year: 2025, val: 710, actual: true },
  { year: 2026, val: 790, actual: false },
  { year: 2027, val: 870, actual: false },
  { year: 2028, val: 940, actual: false },
  { year: 2029, val: 1010, actual: false },
  { year: 2030, val: 1080, actual: false },
];
(function renderForecast(){
  const svg = document.getElementById('forecast-chart');
  if (!svg) return;
  const W = 400, H = 200;
  const pad = { t: 20, r: 20, b: 30, l: 40 };
  const xStep = (W - pad.l - pad.r) / (FORECAST.length - 1);
  const maxV = 1100;
  const yFor = v => pad.t + (H - pad.t - pad.b) * (1 - v / maxV);
  const xFor = i => pad.l + i * xStep;

  // Y gridlines (0, 300, 600, 900)
  let grid = '';
  [0, 300, 600, 900].forEach(v => {
    const y = yFor(v);
    grid += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="rgba(0,0,0,.06)" stroke-width="1"/>`;
    grid += `<text x="${pad.l - 6}" y="${y + 3}" font-size="9" fill="rgba(0,0,0,.4)" text-anchor="end">${v}</text>`;
  });

  // Split into actual (solid) and forecast (dashed) parts
  const actualPts = FORECAST.filter(p => p.actual);
  const forecastPts = FORECAST.filter(p => !p.actual);
  const lastActualIdx = actualPts.length - 1;

  // Path for actual (solid)
  const solidPath = FORECAST.slice(0, actualPts.length).map((p, i) =>
    `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.val)}`).join(' ');

  // Path for forecast (dashed)
  const dashedStart = FORECAST[lastActualIdx];
  const dashedPath = [`M ${xFor(lastActualIdx)} ${yFor(dashedStart.val)}`]
    .concat(FORECAST.slice(lastActualIdx + 1).map((p, i) =>
      `L ${xFor(lastActualIdx + 1 + i)} ${yFor(p.val)}`)).join(' ');

  // Area under actual (gradient)
  const areaPath = solidPath +
    ` L ${xFor(lastActualIdx)} ${H - pad.b} L ${xFor(0)} ${H - pad.b} Z`;

  // X-axis labels (every 2 years)
  let xLabels = '';
  FORECAST.forEach((p, i) => {
    if (i % 2 === 0 || i === FORECAST.length - 1) {
      xLabels += `<text x="${xFor(i)}" y="${H - pad.b + 16}" font-size="10" fill="rgba(0,0,0,.5)" text-anchor="middle">${p.year}</text>`;
    }
  });

  // Points
  let points = '';
  FORECAST.forEach((p, i) => {
    const cx = xFor(i), cy = yFor(p.val);
    const color = p.actual ? '#2563eb' : '#c9963a';
    points += `<circle cx="${cx}" cy="${cy}" r="3" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
  });

  // Current year marker
  const currentYearX = xFor(lastActualIdx);
  const marker = `<line x1="${currentYearX}" y1="${pad.t}" x2="${currentYearX}" y2="${H - pad.b}" stroke="rgba(0,0,0,.15)" stroke-width="1" stroke-dasharray="2 3"/>
    <text x="${currentYearX}" y="${pad.t - 6}" font-size="9" fill="rgba(0,0,0,.5)" text-anchor="middle">сейчас</text>`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2563eb" stop-opacity=".18"/>
        <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}
    <path d="${areaPath}" fill="url(#areaGrad)"/>
    <path d="${solidPath}" stroke="#2563eb" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${dashedPath}" stroke="#c9963a" stroke-width="2.5" fill="none" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
    ${marker}
    ${points}
    ${xLabels}
  `;
})();

/* ── CITY SALARY COMPARISON ── */
const CITY_SAL = [
  { flag: '🏛', city: 'Москва',          val: 280000, maxRef: 280000 },
  { flag: '⚓', city: 'Санкт-Петербург', val: 220000, maxRef: 280000 },
  { flag: '🏔', city: 'Новосибирск',     val: 180000, maxRef: 280000 },
  { flag: '⛽', city: 'Екатеринбург',    val: 170000, maxRef: 280000 },
  { flag: '🕌', city: 'Казань',          val: 165000, maxRef: 280000 },
  { flag: '🌊', city: 'Краснодар',       val: 160000, maxRef: 280000 },
  { flag: '🏭', city: 'Нижний Новгород', val: 155000, maxRef: 280000 },
  { flag: '🌍', city: 'Удалённо (РФ)',   val: 230000, maxRef: 280000 },
];
(function renderCitySal(){
  const grid = document.getElementById('city-sal-grid');
  if (!grid) return;
  grid.innerHTML = CITY_SAL.map((c, i) => {
    const pct = Math.round((c.val / c.maxRef) * 100);
    return `
      <div class="city-sal-row" style="transition-delay:${i * 0.05}s" data-csr>
        <div class="csr-city"><span class="csr-flag">${c.flag}</span>${c.city}</div>
        <div class="csr-bar-wrap"><div class="csr-bar" style="--w:${pct}%;"></div></div>
        <div class="csr-val">${c.val.toLocaleString('ru-RU')} ₽<small>в месяц</small></div>
      </div>
    `;
  }).join('');

  // Animate on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  grid.querySelectorAll('[data-csr]').forEach(el => obs.observe(el));
})();

/* ── PROFESSION COMPARISON TABLE ── */
const PROF_COMPARE = [
  { icon: '💻', name: 'Программист',       salary: '180k',  demand: 5, time: '2–3 года', stress: 3, remote: 5, freedom: 5, highlight: true },
  { icon: '🏥', name: 'Врач',              salary: '95k',   demand: 4, time: '8–10 лет', stress: 5, remote: 1, freedom: 2, highlight: false },
  { icon: '⚖️', name: 'Юрист',             salary: '110k',  demand: 3, time: '5–7 лет',  stress: 4, remote: 3, freedom: 3, highlight: false },
  { icon: '👔', name: 'Менеджер',          salary: '130k',  demand: 4, time: '4–6 лет',  stress: 4, remote: 3, freedom: 3, highlight: false },
  { icon: '🎨', name: 'Дизайнер',          salary: '120k',  demand: 3, time: '1–2 года', stress: 3, remote: 5, freedom: 5, highlight: false },
  { icon: '📊', name: 'Аналитик данных',   salary: '160k',  demand: 5, time: '2–3 года', stress: 3, remote: 4, freedom: 4, highlight: false },
  { icon: '🏗', name: 'Инженер-строитель', salary: '100k',  demand: 3, time: '5–6 лет',  stress: 4, remote: 1, freedom: 2, highlight: false },
  { icon: '🎓', name: 'Учитель',           salary: '65k',   demand: 4, time: '4–5 лет',  stress: 4, remote: 2, freedom: 2, highlight: false },
];
(function renderCompare(){
  const tbody = document.getElementById('pc-tbody');
  if (!tbody) return;

  function dots(n, color='') {
    let out = '<div class="pc-cell-dots">';
    for (let i = 1; i <= 5; i++) {
      out += `<div class="pc-dot${i <= n ? ' filled' : ''}${i <= n && color ? ' ' + color : ''}"></div>`;
    }
    return out + '</div>';
  }
  tbody.innerHTML = PROF_COMPARE.map(p => `
    <tr class="pc-prof-row${p.highlight ? ' highlight' : ''}">
      <td><div class="pc-prof-name"><span class="pc-prof-icon">${p.icon}</span>${p.name}</div></td>
      <td class="pc-cell-val">${p.salary}</td>
      <td>${dots(p.demand, 'green')}</td>
      <td class="pc-cell-val">${p.time}</td>
      <td>${dots(p.stress, p.stress >= 4 ? 'red' : 'orange')}</td>
      <td>${dots(p.remote)}</td>
      <td>${dots(p.freedom)}</td>
    </tr>
  `).join('');
})();


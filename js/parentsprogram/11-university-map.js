/* ═══════════════════════════════════════════════════════════════
   2ГИС КАРТА ВУЗов
═══════════════════════════════════════════════════════════════ */
const GIS_API_KEY = '56a11d17-4833-45a6-ac7c-af0b9eab8daf';

/* Координаты ВУЗов (lng, lat) — порядок для 2GIS! */
const UNI_COORDS = {
  'МФТИ':               [37.512, 55.929],
  'НИУ ВШЭ':            [37.602, 55.754],
  'МГУ им. Ломоносова': [37.530, 55.703],
  'МГТУ им. Баумана':   [37.685, 55.766],
  'ИТМО':               [30.330, 59.957],
  'СПбГУ':              [30.300, 59.942],
  'СПбПУ Петра Великого': [30.375, 60.007],
  'УрФУ':               [60.654, 56.843],
  'НГУ':                [83.095, 54.843],
  'КФУ':                [49.120, 55.791],
};
const CITY_COLORS = { 'Москва': '#2563eb', 'СПб': '#dc2626', 'Регионы': '#059669' };
const CITY_CENTERS = {
  'Все':     [55, 65, 4],          // [lng, lat, zoom]
  'Москва':  [37.62, 55.77, 10],
  'СПб':     [30.33, 59.96, 10],
  'Регионы': [70, 58, 4],
};

let mapInstance = null;
let mapMarkers = [];
let activeMapFilter = 'Все';

function initMap() {
  const container = document.getElementById('map-container');
  if (!container) return;
  if (typeof mapgl === 'undefined') {
    container.innerHTML = '<div style="padding:40px;text-align:center;color:var(--muted);">Не удалось загрузить карту 2ГИС. Проверьте подключение к интернету.</div>';
    return;
  }

  try {
    mapInstance = new mapgl.Map(container, {
      center: CITY_CENTERS['Все'].slice(0, 2),
      zoom: CITY_CENTERS['Все'][2],
      key: GIS_API_KEY,
    });

    // Add markers
    UNIS.forEach(u => {
      const coords = UNI_COORDS[u.name];
      if (!coords) return;
      const color = CITY_COLORS[u.cat] || '#7a7d87';

      const marker = new mapgl.HtmlMarker(mapInstance, {
        coordinates: coords,
        html: `<div style="
          width:28px;height:28px;border-radius:50%;
          background:${color};color:#fff;
          display:flex;align-items:center;justify-content:center;
          font-size:14px;font-weight:700;font-family:'DM Sans',sans-serif;
          box-shadow:0 4px 12px rgba(0,0,0,.25),0 0 0 3px #fff;
          cursor:pointer;transform:translate(-50%,-100%);
        " data-uni="${u.name}">🎓</div>`,
        anchor: [14, 28],
      });
      mapMarkers.push({ marker, uni: u, coords });
    });

    // Click delegation on marker HTML
    container.addEventListener('click', e => {
      const m = e.target.closest('[data-uni]');
      if (!m) return;
      const uniName = m.getAttribute('data-uni');
      const entry = mapMarkers.find(x => x.uni.name === uniName);
      if (entry) showMapInfo(entry.uni, entry.coords);
    });
  } catch (err) {
    console.error('Map init error:', err);
    container.innerHTML = '<div style="padding:40px;text-align:center;color:var(--muted);">Ошибка инициализации карты. ' + err.message + '</div>';
  }
}

function showMapInfo(u, coords) {
  document.getElementById('mi-logo').textContent = u.logo || '🎓';
  document.getElementById('mi-name').textContent = u.name;
  document.getElementById('mi-city').textContent = u.city;
  document.getElementById('mi-rating').textContent = u.rating.replace('★ ', '');
  document.getElementById('mi-ege').textContent = u.ege;
  document.getElementById('mi-cost').textContent = u.cost.replace(' ₽/год', '');
  document.getElementById('mi-link').href = u.url;
  document.getElementById('map-info').classList.add('show');
  // Center map on marker
  if (mapInstance) {
    mapInstance.setCenter(coords);
    mapInstance.setZoom(Math.max(mapInstance.getZoom(), 13));
  }
}
window.closeMapInfo = function() {
  document.getElementById('map-info').classList.remove('show');
};

function renderMapFilters() {
  const wrap = document.getElementById('map-city-chips');
  const countEl = document.getElementById('map-uni-count');
  if (!wrap) return;
  const cats = ['Все', 'Москва', 'СПб', 'Регионы'];
  wrap.innerHTML = cats.map(c =>
    `<div class="map-city-chip${c === activeMapFilter ? ' active' : ''}" data-city="${c}">${c}</div>`
  ).join('');
  wrap.querySelectorAll('.map-city-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      activeMapFilter = chip.dataset.city;
      renderMapFilters();
      applyMapFilter();
    });
  });
  const n = activeMapFilter === 'Все'
    ? UNIS.length
    : UNIS.filter(u => u.cat === activeMapFilter).length;
  countEl.textContent = `Показано ВУЗов: ${n}`;
}
function applyMapFilter() {
  if (!mapInstance) return;
  mapMarkers.forEach(({ marker, uni }) => {
    const show = activeMapFilter === 'Все' || uni.cat === activeMapFilter;
    if (show) {
      marker.show ? marker.show() : (marker._el && (marker._el.style.display = ''));
    } else {
      marker.hide ? marker.hide() : (marker._el && (marker._el.style.display = 'none'));
    }
  });
  const c = CITY_CENTERS[activeMapFilter];
  if (c) {
    mapInstance.setCenter([c[0], c[1]]);
    mapInstance.setZoom(c[2]);
  }
  closeMapInfo();
}

/* Search within map */
function initMapSearch() {
  const input = document.getElementById('map-search');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { applyMapFilter(); return; }
    mapMarkers.forEach(({ marker, uni }) => {
      const match = uni.name.toLowerCase().includes(q) || uni.city.toLowerCase().includes(q);
      if (match) {
        marker.show ? marker.show() : (marker._el && (marker._el.style.display = ''));
      } else {
        marker.hide ? marker.hide() : (marker._el && (marker._el.style.display = 'none'));
      }
    });
  });
}

/* Init 2GIS map when section scrolls into view (lazy load) */
(function lazyInitMap() {
  const section = document.getElementById('sec-map');
  if (!section) return;
  const mapWrap = document.getElementById('map-wrap');
  let initialized = false;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        mapWrap.classList.add('in');
        if (!initialized) {
          initialized = true;
          setTimeout(() => {
            renderMapFilters();
            if (typeof mapgl !== 'undefined') {
              initMap();
              initMapSearch();
            } else {
              // mapgl not loaded yet, wait
              const checkInterval = setInterval(() => {
                if (typeof mapgl !== 'undefined') {
                  clearInterval(checkInterval);
                  initMap();
                  initMapSearch();
                }
              }, 200);
              setTimeout(() => clearInterval(checkInterval), 10000);
            }
          }, 100);
        }
        obs.unobserve(section);
      }
    });
  }, { threshold: 0.05 });
  obs.observe(section);
})();

/* ── Animate market charts on scroll ── */
(function marketAnimate() {
  const cards = ['lang-chart-card', 'forecast-chart-card', 'report-wrap'];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  cards.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();


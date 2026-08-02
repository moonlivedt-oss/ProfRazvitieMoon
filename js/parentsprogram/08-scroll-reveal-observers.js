/* ═══════════════════════════════════════════════════
   SCROLL ANIMATIONS ENGINE
   ═══════════════════════════════════════════════════ */

/* ── 1. Universal reveal observer ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

/* ── 2. Sec-eyebrow: also trigger on intersection ── */
const eyebrowObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    eyebrowObs.unobserve(e.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.sec-eyebrow').forEach(el => eyebrowObs.observe(el));

/* ── 3. Sec-title clip reveal ── */
const titleObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    titleObs.unobserve(e.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.sec-title').forEach(el => titleObs.observe(el));

/* ── 4. Roadmap line draw on section enter ── */
const roadObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelector('.roadmap')?.classList.add('line-in');
      roadObs.disconnect();
    }
  });
}, { threshold: 0.1 });
const roadSec = document.getElementById('sec-roadmap');
if (roadSec) roadObs.observe(roadSec);

/* ── 5. Animated number counters ── */
function animCount(el, to, suffix = '', duration = 1400) {
  const from = 0;
  let start = null;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const val = Math.round(ease(p) * to);
    el.textContent = val.toLocaleString('ru') + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const to = parseFloat(el.dataset.to);
    const suffix = el.dataset.suffix || '';
    animCount(el, to, suffix);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });

/* Auto-discover numbers in sal-num elements */
document.querySelectorAll('.sal-num').forEach(el => {
  const txt = el.textContent;
  const match = txt.match(/[\d\s]+/);
  if (match) {
    const nums = txt.match(/\d+/g);
    if (nums && nums.length === 1) {
      el.dataset.to = nums[0];
      el.dataset.suffix = txt.replace(/[\d\s]/g, '').trim();
      el.textContent = '0' + el.dataset.suffix;
      countObs.observe(el);
    }
  }
});

/* ── 6. Scroll ribbon progress ── */
const ribbon = document.getElementById('scroll-ribbon');
function updateRibbon() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (ribbon) ribbon.style.width = (window.scrollY / max * 100) + '%';
}
window.addEventListener('scroll', updateRibbon, { passive: true });

/* ── 7. Scroll velocity → kinetic tilt ── */
let lastY = 0, lastT = 0, tiltRAF = null;
function updateTilt() {
  const now = performance.now();
  const dy = window.scrollY - lastY;
  const dt = now - lastT;
  const vel = dt > 0 ? Math.abs(dy / dt) : 0; // px/ms
  lastY = window.scrollY; lastT = now;
  const fast = vel > 1.8;
  const dir = dy > 0 ? 1 : -1;
  document.querySelectorAll('.section').forEach(s => {
    s.style.transform = fast ? `skewY(${dir * 0.25}deg)` : '';
    s.style.transition = 'transform ' + (fast ? '.15s' : '.5s') + ' cubic-bezier(.4,0,.2,1)';
  });
  tiltRAF = null;
}
window.addEventListener('scroll', () => {
  if (!tiltRAF) tiltRAF = requestAnimationFrame(updateTilt);
}, { passive: true });

/* ── 8. Hero parallax orbs on scroll ── */
const orb1 = document.getElementById('orb1');
const orb2 = document.getElementById('orb2');
function updateParallax() {
  const s = window.scrollY;
  if (orb1) orb1.style.transform = `translate(${s * 0.04}px, ${s * -0.08}px)`;
  if (orb2) orb2.style.transform = `translate(${s * -0.03}px, ${s * 0.05}px)`;
}
window.addEventListener('scroll', updateParallax, { passive: true });

/* ── 9. Sliding tab indicator ── */
function updateTabIndicator() {
  const activeTab = document.querySelector('.tab.active');
  const indicator = document.getElementById('tab-indicator');
  const tabsEl = document.querySelector('.tabs');
  if (!activeTab || !indicator || !tabsEl) return;
  const tabRect = activeTab.getBoundingClientRect();
  const tabsRect = tabsEl.getBoundingClientRect();
  indicator.style.left  = (tabRect.left - tabsRect.left + tabsEl.scrollLeft) + 'px';
  indicator.style.width = tabRect.width + 'px';
}

/* Patch tab click to also move indicator */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updateTabIndicator();
  });
});

/* Update indicator on section scroll */
const tabSectionMap = {
  verdict: 0, roadmap: 1, market: 2, salary: 3,
  unis: 4, questions: 5, stories: 6, calc: 7
};
const tabEls = document.querySelectorAll('.tab');
const sectionTabObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id.replace('sec-', '');
    const idx = tabSectionMap[id];
    if (idx !== undefined && tabEls[idx]) {
      tabEls.forEach(t => t.classList.remove('active'));
      tabEls[idx].classList.add('active');
      updateTabIndicator();
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.section[id]').forEach(s => sectionTabObs.observe(s));

/* Init indicator position */
setTimeout(updateTabIndicator, 200);
window.addEventListener('resize', updateTabIndicator);

/* ── 10. Staggered section child reveals ── */
const sectionChildObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const section = e.target;
    // Add reveal to direct children that don't have it yet
    Array.from(section.children).forEach((child, i) => {
      if (!child.hasAttribute('data-reveal') &&
          !child.classList.contains('sec-eyebrow') &&
          !child.classList.contains('sec-title') &&
          !child.classList.contains('sec-sub') &&
          child.tagName !== 'SCRIPT') {
        child.setAttribute('data-reveal', 'up');
        child.setAttribute('data-delay', String(Math.min(i + 1, 6)));
        revealObs.observe(child);
      }
    });
    sectionChildObs.unobserve(section);
  });
}, { threshold: 0.05 });
document.querySelectorAll('.section').forEach(s => sectionChildObs.observe(s));

/* ── Hero entrance safety net ──────────────────────────────────
   The hero uses `animation:fadeUp … both` and a slot-machine reveal
   for the salary numbers. With fill-mode `both`, if the browser
   throttles or skips the entrance animation the elements stay stuck
   at opacity:0 — hiding critical content (salary, demand) on first
   paint. This guarantees the hero is visible shortly after load,
   regardless of whether the animation actually ran. Scoped to the
   hero so below-the-fold reveals still animate on scroll.            */
function ensureHeroVisible() {
  document.querySelectorAll('.page-hero [style*="Rise"], .page-hero [style*="fadeUp"]').forEach(el => {
    if (parseFloat(getComputedStyle(el).opacity) < 1) {
      // A CSS animation (fill:both) outranks inline opacity, so clear the
      // animation first, then pin the element to its visible end state.
      el.style.animation = 'none';
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });
  document.querySelectorAll('.page-hero .slot-num').forEach(s => {
    s.classList.add('in');
    const inner = s.querySelector('.slot-inner');
    if (inner) inner.style.transform = 'translateY(0)';
  });
}
window.addEventListener('load', () => setTimeout(ensureHeroVisible, 1200));



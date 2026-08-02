/* ═══════════════════════════════════════════════════
   ENHANCED ANIMATION ENGINE v2
   ═══════════════════════════════════════════════════ */

/* ── Word-by-word reveal for sec-sub ── */
document.querySelectorAll('.sec-sub').forEach(el => {
  if (el.dataset.wordified) return;
  el.dataset.wordified = '1';
  const text = el.textContent;
  el.classList.add('word-reveal');
  el.removeAttribute('data-reveal'); // handled by word system
  el.innerHTML = text.split(' ').map((w, i) =>
    `<span class="word" style="transition-delay:${.04 + i * .045}s">${w}&nbsp;</span>`
  ).join('');
  const wo = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      wo.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  wo.observe(el);
});

/* ── Slot-machine reveal for big numbers ──
   Applied to below-the-fold numbers only. The hero salary figures
   (.hs-value) are intentionally excluded: they are critical, above
   the fold, and must render on first paint without a reveal gate. */
document.querySelectorAll('.crb-val').forEach(el => {
  if (el.dataset.slotDone) return;
  el.dataset.slotDone = '1';
  const text = el.textContent.trim();
  // Wrap each character in a slot-num
  const chars = [...text];
  el.innerHTML = chars.map((ch, i) =>
    /\d/.test(ch)
      ? `<span class="slot-num" style="transition-delay:${i * .07}s"><span class="slot-inner">${ch}</span></span>`
      : `<span>${ch}</span>`
  ).join('');
  const reveal = () => el.querySelectorAll('.slot-num').forEach(s => s.classList.add('in'));
  // Commit the hidden baseline before revealing, otherwise for elements
  // already in view on load the translateY(100%)→0 transition never paints
  // and the digits stay invisible until an unrelated reflow.
  void el.offsetWidth;
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    // Above the fold: reveal on the next frame so the transition paints.
    requestAnimationFrame(() => requestAnimationFrame(reveal));
    return;
  }
  const so = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      reveal();
      so.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  so.observe(el);
});

/* ── 3D tilt on spec cards ── */
function init3DTilt() {
  document.querySelectorAll('#specs-grid > div').forEach(card => {
    if (card.classList.contains('spec-card-3d')) return;
    card.classList.add('spec-card-3d');
    card.addEventListener('mousemove', e => {
      if (window.matchMedia('(pointer:coarse)').matches) return;
      const r = card.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width  - .5;
      const cy = (e.clientY - r.top)  / r.height - .5;
      card.style.transform = `perspective(600px) rotateY(${cx * 10}deg) rotateX(${-cy * 10}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
// Run after specs are rendered (they use setTimeout inside JS)
setTimeout(init3DTilt, 300);

/* ── Morphing background on section enter ── */
const bgColors = {
  'sec-roadmap':  'rgba(37,99,235,.018)',
  'sec-market':   'rgba(10,124,110,.015)',
  'sec-salary':   'rgba(201,150,58,.018)',
  'sec-unis':     'rgba(19,29,53,.012)',
  'sec-daily':    'rgba(37,99,235,.01)',
  'sec-specs':    'rgba(124,58,237,.015)',
  'sec-questions':'rgba(37,99,235,.018)',
  'sec-stories':  'rgba(10,124,110,.012)',
  'sec-calc':     'rgba(201,150,58,.022)',
};
const bgObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const col = bgColors[e.target.id] || 'transparent';
    e.target.style.backgroundColor = col;
  });
}, { threshold: 0.15 });
document.querySelectorAll('.section[id]').forEach(s => bgObs.observe(s));

/* ── Scroll ribbon (replace duplicate from v1) ── */
/* Already handled above — skip if ribbon exists */

/* ── Specs h-wipe reveal ── */
document.querySelectorAll('#specs-grid > div').forEach((el, i) => {
  el.classList.add('h-wipe');
  el.style.transitionDelay = (i % 3) * .1 + 's';
  const hw = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); hw.unobserve(e.target); }
    });
  }, { threshold: .12 });
  setTimeout(() => hw.observe(el), 100);
});

/* ── Horizontal scroll tab-bar sticky shadow ── */
const tabsEl2 = document.querySelector('.tabs');
if (tabsEl2) {
  const tabsObs = new IntersectionObserver(([e]) => {
    tabsEl2.style.boxShadow = e.intersectionRatio < 1
      ? '0 4px 16px rgba(0,0,0,.08)'
      : 'none';
  }, { threshold: 1 });
  tabsObs.observe(tabsEl2);
}


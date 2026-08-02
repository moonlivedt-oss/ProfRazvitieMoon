/* Detect coarse pointer (touch) */
const IS_TOUCH = window.matchMedia('(pointer: coarse)').matches;
const IS_NARROW = window.innerWidth < 1024;

/* ══════════════════════════════════════════
   CURSOR (desktop only)
══════════════════════════════════════════ */
if (!IS_TOUCH && !IS_NARROW) {
  const cursorDot  = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    cursorDot.style.left = mx+'px';
    cursorDot.style.top  = my+'px';
  });
  (function loop(){
    rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
    cursorRing.style.left = rx+'px';
    cursorRing.style.top  = ry+'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.path-card,.prof-card,.feature-card,.story-card,.life-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
  });
}

/* ══════════════════════════════════════════
   PARTICLES (reduced on mobile)
══════════════════════════════════════════ */
(function initParticles(){
  const pc  = document.getElementById('particles-canvas');
  const ctx = pc.getContext('2d');
  let PW, PH;
  const resize = () => { PW = pc.width = window.innerWidth; PH = pc.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);

  let pmx = PW/2, pmy = PH/2;
  document.addEventListener('mousemove', e => { pmx = e.clientX; pmy = e.clientY; });

  const COLORS = [
    'rgba(61,139,255,','rgba(0,229,176,','rgba(255,107,53,','rgba(180,120,255,','rgba(255,255,255,'
  ];
  const COUNT = IS_NARROW ? 30 : 65;

  const PARTS = Array.from({length: COUNT}, () => ({
    x: Math.random() * 1400, y: Math.random() * 900,
    vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .22,
    r: .8 + Math.random() * 2.2, maxR: .8 + Math.random() * 2.2,
    a: .06 + Math.random() * .22,
    c: COLORS[Math.floor(Math.random() * COLORS.length)],
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: .008 + Math.random() * .016,
    thresh: 120 + Math.random() * 80,
  }));

  function drawFrame() {
    ctx.clearRect(0, 0, PW, PH);
    for (const p of PARTS) {
      if (!IS_NARROW) {
        const dx = p.x - pmx, dy = p.y - pmy;
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          const force = (1 - dist/160) * .4;
          p.vx += (dx/dist) * force * .06;
          p.vy += (dy/dist) * force * .06;
        }
      }
      p.vx += (PW/2 - p.x) * .000015;
      p.vy += (PH/2 - p.y) * .000015;
      p.vx *= .992; p.vy *= .992;
      p.x += p.vx; p.y += p.vy;
      if(p.x < -50) p.x = PW+50;
      if(p.x > PW+50) p.x = -50;
      if(p.y < -50) p.y = PH+50;
      if(p.y > PH+50) p.y = -50;
      p.pulse += p.pulseSpeed;
      const pr = p.maxR * (.7 + .3 * Math.sin(p.pulse));
      ctx.beginPath(); ctx.arc(p.x, p.y, pr, 0, Math.PI*2);
      ctx.fillStyle = p.c + p.a + ')'; ctx.fill();
      if (pr > 2 && !IS_NARROW) {
        const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,pr*5);
        g.addColorStop(0, p.c + (p.a*.4) + ')');
        g.addColorStop(1, 'transparent');
        ctx.beginPath(); ctx.arc(p.x,p.y,pr*5,0,Math.PI*2);
        ctx.fillStyle = g; ctx.fill();
      }
    }
    if (!IS_NARROW) {
      for (let i = 0; i < PARTS.length; i++) {
        for (let j = i+1; j < PARTS.length; j++) {
          const a = PARTS[i], b = PARTS[j];
          const d = Math.hypot(a.x-b.x, a.y-b.y);
          if (d < a.thresh) {
            const alpha = (1 - d/a.thresh) * .07;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(100,160,255,${alpha})`;
            ctx.lineWidth = .5; ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(drawFrame);
  }
  PARTS.forEach(p => { p.x = Math.random()*PW; p.y = Math.random()*PH; });
  drawFrame();
})();

/* ══════════════════════════════════════════
   TYPEWRITER HERO TITLE
══════════════════════════════════════════ */
(function typewriterHero(){
  const line1El = document.getElementById('hero-line1');
  const line2El = document.getElementById('hero-line2');
  if (!line1El || !line2El) return;

  const line1 = 'Открой свой';
  const line2 = 'путь в будущее';
  const WARP_DURATION = 2800;

  function typeText(el, text, delay, speed, onDone) {
    let i = 0;
    el.textContent = '';
    el.style.opacity = '1';
    const cur = document.createElement('span');
    cur.style.cssText = 'display:inline-block;width:2px;height:.85em;background:currentColor;margin-left:2px;vertical-align:middle;animation:cursorBlink .65s steps(1) infinite;';
    el.appendChild(cur);

    setTimeout(() => {
      const iv = setInterval(() => {
        el.insertBefore(document.createTextNode(text[i]), cur);
        i++;
        if (i >= text.length) {
          clearInterval(iv);
          setTimeout(() => { cur.remove(); if(onDone) onDone(); }, 300);
        }
      }, speed);
    }, delay);
  }

  if (!document.getElementById('cursor-blink-style')) {
    const s = document.createElement('style');
    s.id = 'cursor-blink-style';
    s.textContent = '@keyframes cursorBlink{0%,100%{opacity:1}50%{opacity:0}}';
    document.head.appendChild(s);
  }

  setTimeout(() => {
    typeText(line1El, line1, 0, 58, () => {
      typeText(line2El, line2, 120, 62, null);
    });
  }, IS_NARROW ? 200 : WARP_DURATION + 200);
})();

/* ══════════════════════════════════════════
   BACKGROUND CANVAS — deep space nebula
══════════════════════════════════════════ */
const cv  = document.getElementById('bg-canvas');
const ctx = cv.getContext('2d');
let W,H;
const STARS = [
  ...Array.from({length: IS_NARROW?90:180}, ()=>({ x:Math.random(),y:Math.random(),r:.3+Math.random()*.5, a:.15+Math.random()*.35, tw:Math.random()*7, ts:.002+Math.random()*.004, c:'#c8d8ff', depth:.2 })),
  ...Array.from({length: IS_NARROW?50:100}, ()=>({ x:Math.random(),y:Math.random(),r:.5+Math.random()*.8, a:.25+Math.random()*.45, tw:Math.random()*7, ts:.003+Math.random()*.005, c:['#ffffff','#aaddff','#ffeedd'][Math.floor(Math.random()*3)], depth:.5 })),
  ...Array.from({length: IS_NARROW?20:40}, ()=>({ x:Math.random(),y:Math.random(),r:.8+Math.random()*1.4, a:.4+Math.random()*.5,  tw:Math.random()*7, ts:.005+Math.random()*.008, c:['#fff','#ffd8aa','#ddaaff'][Math.floor(Math.random()*3)], depth:1 })),
];
const NEBULAE = [
  { x:.15, y:.25, rx:280, ry:180, c:'rgba(20,40,140,.018)', rot:-.3 },
  { x:.75, y:.15, rx:320, ry:200, c:'rgba(50,12,120,.014)', rot:.4 },
  { x:.5,  y:.7,  rx:380, ry:220, c:'rgba(6,50,120,.013)',  rot:.1 },
  { x:.85, y:.6,  rx:240, ry:160, c:'rgba(35,6,90,.011)', rot:-.2 },
];
const SHOOTS=[];
let mouseX=0.5, mouseY=0.5;
document.addEventListener('mousemove',e=>{ mouseX=e.clientX/window.innerWidth; mouseY=e.clientY/window.innerHeight; });
function resize(){ W=cv.width=window.innerWidth; H=cv.height=window.innerHeight; }
resize(); window.addEventListener('resize',resize);
function spawnShoot(){
  const x = Math.random()*W*.8; const y = Math.random()*H*.4;
  SHOOTS.push({ x,y, vx:4+Math.random()*6, vy:1.5+Math.random()*3, life:1, trail:[] });
}
let T=0;
(function frame(){
  T+=.004;
  ctx.clearRect(0,0,W,H);
  const bg=ctx.createRadialGradient(W*.5,H*.3,0,W*.5,H*.5,Math.max(W,H)*.9);
  bg.addColorStop(0,'rgba(2,3,12,1)');
  bg.addColorStop(.4,'rgba(1,2,8,1)');
  bg.addColorStop(1,'rgba(0,0,3,1)');
  ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
  for(const n of NEBULAE){
    ctx.save();
    ctx.translate(n.x*W,n.y*H);
    ctx.rotate(n.rot+T*.02);
    const ng=ctx.createRadialGradient(0,0,0,0,0,Math.max(n.rx,n.ry));
    ng.addColorStop(0,n.c); ng.addColorStop(1,'transparent');
    ctx.scale(n.rx/Math.max(n.rx,n.ry),n.ry/Math.max(n.rx,n.ry));
    ctx.beginPath(); ctx.arc(0,0,Math.max(n.rx,n.ry),0,Math.PI*2);
    ctx.fillStyle=ng; ctx.fill();
    ctx.restore();
  }
  const px=(mouseX-.5)*.04, py=(mouseY-.5)*.04;
  for(const s of STARS){
    s.tw+=s.ts;
    const a=s.a*(.5+.5*Math.abs(Math.sin(s.tw)));
    const ox=s.x*W + px*W*s.depth;
    const oy=s.y*H + py*H*s.depth;
    ctx.beginPath(); ctx.arc(ox,oy,s.r,0,Math.PI*2);
    ctx.fillStyle=s.c; ctx.globalAlpha=a; ctx.fill();
    if(s.r>1.1 && a>.5 && !IS_NARROW){
      ctx.globalAlpha=a*.25;
      ctx.strokeStyle=s.c; ctx.lineWidth=.5;
      ctx.beginPath(); ctx.moveTo(ox-s.r*3,oy); ctx.lineTo(ox+s.r*3,oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox,oy-s.r*3); ctx.lineTo(ox,oy+s.r*3); ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  if(Math.random()<.003 && !IS_NARROW) spawnShoot();
  for(let i=SHOOTS.length-1;i>=0;i--){
    const sh=SHOOTS[i];
    sh.trail.push({x:sh.x,y:sh.y});
    if(sh.trail.length>22)sh.trail.shift();
    sh.x+=sh.vx; sh.y+=sh.vy;
    sh.life-=.018;
    if(sh.life<=0||sh.x>W+100||sh.y>H){SHOOTS.splice(i,1);continue;}
    for(let j=1;j<sh.trail.length;j++){
      const f=j/sh.trail.length;
      ctx.beginPath();
      ctx.moveTo(sh.trail[j-1].x,sh.trail[j-1].y);
      ctx.lineTo(sh.trail[j].x,sh.trail[j].y);
      ctx.strokeStyle=`rgba(220,235,255,${f*sh.life*.55})`;
      ctx.lineWidth=f*1.8; ctx.stroke();
    }
    const hg2=ctx.createRadialGradient(sh.x,sh.y,0,sh.x,sh.y,4);
    hg2.addColorStop(0,`rgba(255,255,255,${sh.life*.8})`);
    hg2.addColorStop(1,'transparent');
    ctx.beginPath(); ctx.arc(sh.x,sh.y,4,0,Math.PI*2);
    ctx.fillStyle=hg2; ctx.fill();
  }
  requestAnimationFrame(frame);
})();

/* ══════════════════════════════════════════
   PROFESSIONS DATA + RENDER
══════════════════════════════════════════ */
const PROFS = [
  { icon:'💻', ready:true,  name:'Программирование',    desc:'Создавай игры, сайты и приложения. Язык, которым ты управляешь машинами.', tags:['Python','JavaScript'], color:'#3d8bff', glow:'rgba(61,139,255,.08)', href:'/pages/ChildProfession.html' },
  { icon:'🛡️', ready:false, name:'Кибербезопасность',   desc:'Защищай данные и находи уязвимости раньше, чем это сделают другие.', tags:['Взлом','Защита'], color:'#ff4444', glow:'rgba(255,68,68,.08)', href:'#' },
  { icon:'🎨', ready:false, name:'Искусство и культура', desc:'Дизайн, анимация, музыка — творческие профессии в цифровом мире.', tags:['UX/UI','3D'], color:'#dd44ff', glow:'rgba(221,68,255,.08)', href:'#' },
  { icon:'🏥', ready:false, name:'Медицина',             desc:'Помогай людям и работай с передовыми технологиями.', tags:['Биотех','ИИ'], color:'#ff4477', glow:'rgba(255,68,119,.08)', href:'#' },
  { icon:'⚙️', ready:false, name:'Промышленность',       desc:'Роботы, заводы, производство — создавай то, что работает в реальном мире.', tags:['Роботы','CAD'], color:'#ff5533', glow:'rgba(255,85,51,.08)', href:'#' },
  { icon:'🚚', ready:false, name:'Транспорт и логистика',desc:'Беспилотники, логистические алгоритмы и умные цепочки поставок.', tags:['Автопилот','Логистика'], color:'#44ddff', glow:'rgba(68,221,255,.08)', href:'#' },
  { icon:'📚', ready:false, name:'Образование и наука',  desc:'Исследуй неизведанное и передавай знания следующим поколениям.', tags:['Исследования','EdTech'], color:'#00ffcc', glow:'rgba(0,255,204,.08)', href:'#' },
  { icon:'⚖️', ready:false, name:'Право и госслужба',    desc:'Законы, политика, государственное управление — меняй правила игры.', tags:['Юриспруденция','GovTech'], color:'#e8c87a', glow:'rgba(232,200,122,.08)', href:'#' },
];

const grid = document.getElementById('prof-grid');
PROFS.forEach((p,i)=>{
  const el = document.createElement('a');
  el.className = 'prof-card';
  el.href = p.href;
  el.style.setProperty('--card-color', p.color);
  el.style.setProperty('--card-glow', p.glow);
  el.style.transitionDelay = `${i*.06}s`;
  if(!p.ready) el.classList.add('wip');
  el.innerHTML = `
    <div class="pc-glow" style="background:${p.color}"></div>
    ${!p.ready ? '<div class="pc-wip">В разработке</div>' : ''}
    <span class="pc-icon">${p.icon}</span>
    <div class="pc-title">${p.name}</div>
    <div class="pc-desc">${p.desc}</div>
    <div class="pc-tags">${p.tags.map(t=>`<span class="pc-tag">${t}</span>`).join('')}${p.ready?'<span class="pc-tag" style="border-color:rgba(0,229,176,.3);color:#00e5b0">Доступно ✓</span>':''}</div>
    ${p.ready ? '<div class="pc-arrow">→</div>' : ''}
  `;
  if(!p.ready) el.style.cursor='default';
  grid.appendChild(el);
});

// Stagger icon bounces
document.querySelectorAll('.prof-card').forEach((card, i) => {
  const icon = card.querySelector('.pc-icon');
  if (!icon) return;
  icon.style.setProperty('--ib-dur', (2.8 + Math.random() * 1.8) + 's');
  icon.style.setProperty('--ib-del', (i * 0.38) + 's');
});

// WIP cards — show tooltip on click instead of navigating
document.addEventListener('click', e=>{
  const card = e.target.closest('.prof-card.wip');
  if(!card) return;
  e.preventDefault();
  document.querySelectorAll('.wip-tip').forEach(t=>t.remove());
  const tip = document.createElement('div');
  tip.className='wip-tip';
  tip.textContent='⚒ Раздел скоро откроется!';
  const r=card.getBoundingClientRect();
  tip.style.cssText=`position:fixed;top:${r.top-42}px;left:${r.left+r.width/2}px;transform:translateX(-50%);
    background:rgba(10,14,30,.97);border:1px solid rgba(255,255,255,.15);border-radius:20px;
    padding:8px 18px;font-family:'Unbounded',sans-serif;font-size:10px;letter-spacing:.5px;
    color:rgba(255,255,255,.7);white-space:nowrap;z-index:999;pointer-events:none;
    animation:fadeUpTip .2s ease both;box-shadow:0 8px 24px rgba(0,0,0,.5);`;
  document.body.appendChild(tip);
  setTimeout(()=>{ tip.style.opacity='0'; tip.style.transition='opacity .3s'; setTimeout(()=>tip.remove(),300); }, 1800);
});

/* ══════════════════════════════════════════
   SEARCH
══════════════════════════════════════════ */
const input = document.getElementById('search-input');
const dropdown = document.getElementById('search-dropdown');

input.addEventListener('input', ()=>{
  const q = input.value.trim().toLowerCase();
  if(!q){ dropdown.classList.remove('open'); return; }
  const matches = PROFS.filter(p=>
    p.name.toLowerCase().includes(q) ||
    p.tags.some(t=>t.toLowerCase().includes(q)) ||
    p.desc.toLowerCase().includes(q)
  );
  if(!matches.length){ dropdown.classList.remove('open'); return; }
  dropdown.innerHTML = matches.slice(0,6).map(p=>`
    <div class="sd-item" onclick="location.href='${p.href}'">
      <div class="sd-icon">${p.icon}</div>
      <div class="sd-name" style="color:${p.color}">${p.name}</div>
      <div class="sd-cat">Профессия</div>
    </div>
  `).join('');
  dropdown.classList.add('open');
});

document.addEventListener('click', e=>{
  if(!e.target.closest('.nav-search')) dropdown.classList.remove('open');
});

/* ══════════════════════════════════════════
   SCROLL REVEAL + COUNTERS
══════════════════════════════════════════ */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    if(e.target.classList.contains('section')||e.target.closest('.section'))
      e.target.closest('.section')?.classList.add('revealed');
    e.target.classList.add('revealed');
    e.target.querySelectorAll('.stat-num[data-target]').forEach(el=>{
      animateCount(el, +el.dataset.target);
    });
    io.unobserve(e.target);
  });
},{threshold: 0.05, rootMargin: '0px 0px -5% 0px'});

document.querySelectorAll('.section,.stat-item,.prof-card,.feature-card,.showcase-hero,.showcase-mini,.step,.story-card,.life-card,.cta-banner').forEach(el=>io.observe(el));

// Fallback: reveal everything after 6s no matter what (for very slow devices / SSR)
setTimeout(() => {
  document.querySelectorAll('.section,.stat-item,.prof-card,.feature-card,.showcase-hero,.showcase-mini,.step,.story-card,.life-card,.cta-banner').forEach(el => {
    el.classList.add('revealed');
  });
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    if (el.textContent === '0') animateCount(el, +el.dataset.target);
  });
}, 6000);

document.querySelectorAll('.prof-card').forEach((el,i)=>{
  el.style.transitionDelay = `${i*.07}s`;
});
document.querySelectorAll('.feature-card').forEach((el,i)=>{
  el.style.transitionDelay = `${i*.08}s`;
});
document.querySelectorAll('.step').forEach((el,i)=>{
  el.style.transitionDelay = `${i*.1}s`;
});
document.querySelectorAll('.story-card').forEach((el,i)=>{
  el.style.transitionDelay = `${i*.12}s`;
});

function animateCount(el, target){
  let startTime=null;
  const dur=1400;
  const suffix = el.textContent.includes('%') ? '%' : (target>20?'+':'');
  function tick(now){
    if(!startTime) startTime=now;
    const p=Math.min((now-startTime)/dur,1);
    const ease=1-Math.pow(1-p,3);
    el.textContent = Math.round(ease*target) + (p>=1?suffix:'');
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ══════════════════════════════════════════
   WARP INTRO (desktop only)
══════════════════════════════════════════ */
(function warpIntro(){
  if (IS_NARROW || IS_TOUCH) {
    document.querySelector('.hero').style.opacity = '1';
    document.querySelector('nav').style.opacity   = '1';
    return;
  }
  const wc = document.createElement('canvas');
  wc.style.cssText = `position:fixed;inset:0;z-index:9000;pointer-events:none;`;
  document.body.appendChild(wc);
  const wx = wc.getContext('2d');
  let wW, wH;
  const resize = () => { wW = wc.width = window.innerWidth; wH = wc.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const safetyTimer = setTimeout(() => {
    wc.remove();
    document.querySelector('.hero').style.opacity = '1';
    document.querySelector('nav').style.opacity   = '1';
  }, 5000);
  const WS = Array.from({length:320}, () => {
    const angle = Math.random() * Math.PI * 2;
    const dist  = 20 + Math.random() * 400;
    return { angle, dist, speed: .4 + Math.random() * 1.8,
      len: 2 + Math.random() * 3,
      c: ['#ffffff','#aaccff','#ffeedd','#ddaaff'][Math.floor(Math.random()*4)],
      phase: Math.random() };
  });
  const TOTAL = 2.8;
  const startMs = performance.now();
  function warpFrame(now) {
    const wT = (now - startMs) / 1000;
    const progress = Math.min(wT / TOTAL, 1);
    const ease = progress < .7 ? progress / .7 : 1 - Math.pow((progress - .7) / .3, 2);
    wx.clearRect(0, 0, wW, wH);
    const bgAlpha = progress < .85 ? .92 : .92 * (1 - (progress - .85) / .15);
    wx.fillStyle = `rgba(1,2,8,${bgAlpha})`;
    wx.fillRect(0, 0, wW, wH);
    const cx = wW / 2, cy = wH / 2;
    const speed = ease * 18 + .5;
    for (const s of WS) {
      s.dist += s.speed * speed;
      if (s.dist > Math.hypot(wW, wH) * .7) s.dist = 10 + Math.random() * 60;
      const x1 = cx + Math.cos(s.angle) * s.dist;
      const y1 = cy + Math.sin(s.angle) * s.dist;
      const tailLen = s.dist * (.02 + ease * .18);
      const x0 = cx + Math.cos(s.angle) * (s.dist - tailLen);
      const y0 = cy + Math.sin(s.angle) * (s.dist - tailLen);
      const alpha = Math.min(1, (s.dist / 80)) * (.4 + ease * .5);
      wx.beginPath();
      wx.moveTo(x0, y0); wx.lineTo(x1, y1);
      wx.strokeStyle = s.c; wx.globalAlpha = alpha;
      wx.lineWidth = .6 + ease * .8; wx.stroke();
      wx.globalAlpha = 1;
    }
    if (ease > .1) {
      const burst = wx.createRadialGradient(cx, cy, 0, cx, cy, 180 + ease * 300);
      burst.addColorStop(0, `rgba(100,180,255,${ease * .18})`);
      burst.addColorStop(.4, `rgba(60,120,255,${ease * .06})`);
      burst.addColorStop(1, 'transparent');
      wx.fillStyle = burst; wx.fillRect(0, 0, wW, wH);
    }
    if (progress > .68 && progress < .75) {
      const flashP = (progress - .68) / .07;
      const f = Math.sin(flashP * Math.PI);
      wx.fillStyle = `rgba(180,220,255,${f * .22})`;
      wx.fillRect(0, 0, wW, wH);
    }
    if (progress < 1) requestAnimationFrame(warpFrame);
    else {
      clearTimeout(safetyTimer);
      wc.style.transition = 'opacity .4s ease';
      wc.style.opacity = '0';
      setTimeout(() => wc.remove(), 400);
    }
  }
  document.querySelector('.hero').style.opacity = '0';
  document.querySelector('nav').style.opacity   = '0';
  requestAnimationFrame(warpFrame);
  setTimeout(() => {
    const nav  = document.querySelector('nav');
    const hero = document.querySelector('.hero');
    nav.style.transition  = 'opacity .6s ease';
    hero.style.transition = 'opacity .8s ease .2s';
    nav.style.opacity  = '1';
    hero.style.opacity = '1';
  }, (TOTAL - .3) * 1000);
})();

/* ══════════════════════════════════════════
   BLOBS — show after warp
══════════════════════════════════════════ */
setTimeout(() => {
  document.querySelectorAll('.blob').forEach((b, i) => {
    setTimeout(() => b.classList.add('show'), i * 400);
  });
}, IS_NARROW ? 300 : 2600);

/* ══════════════════════════════════════════
   SCROLL PROGRESS
══════════════════════════════════════════ */
const scrollBar = document.getElementById('scroll-bar');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.width = (window.scrollY / max * 100) + '%';
}, { passive: true });

/* ══════════════════════════════════════════
   SOUND (desktop only, opt-in)
══════════════════════════════════════════ */
(function initSound(){
  let muted = localStorage.getItem('profsound') !== 'on'; // default muted
  const btn  = document.getElementById('sound-toggle');
  btn.textContent = muted ? '🔇' : '🔊';
  if (muted) btn.classList.add('muted');

  btn.addEventListener('click', () => {
    muted = !muted;
    localStorage.setItem('profsound', muted ? 'off' : 'on');
    btn.textContent = muted ? '🔇' : '🔊';
    btn.classList.toggle('muted', muted);
  });

  let actx = null;
  function getCtx() {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    return actx;
  }
  function playClick() {
    if (muted) return;
    try {
      const ac = getCtx();
      const o  = ac.createOscillator();
      const g  = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(440, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(220, ac.currentTime + .08);
      g.gain.setValueAtTime(.08, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .12);
      o.start(); o.stop(ac.currentTime + .13);
    } catch(e){}
  }
  function playHover() {
    if (muted) return;
    try {
      const ac = getCtx();
      const o  = ac.createOscillator();
      const g  = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(900, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(1400, ac.currentTime + .06);
      g.gain.setValueAtTime(.03, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .09);
      o.start(); o.stop(ac.currentTime + .1);
    } catch(e){}
  }
  document.querySelectorAll('.card-btn, .cta-btn').forEach(b => {
    b.addEventListener('click',      playClick);
    b.addEventListener('mouseenter', playHover);
  });
  document.querySelectorAll('.prof-card:not(.wip), .feature-card').forEach(c => {
    c.addEventListener('mouseenter', playHover);
  });
})();

/* ══════════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════════ */
(function initHamburger(){
  const btn     = document.getElementById('nav-hamburger');
  const menu    = document.getElementById('mob-menu');
  const overlay = document.getElementById('mob-overlay');
  if (!btn || !menu || !overlay) return;

  function openMenu() {
    btn.classList.add('open');
    menu.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => {
    btn.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
})();

/* ══════════════════════════════════════════
   PATH CARD 3D TILT (desktop only)
══════════════════════════════════════════ */
if (!IS_TOUCH && !IS_NARROW) {
  document.querySelectorAll('.path-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top)  / r.height;
      const tX = (x - .5) * 10;
      const tY = (y - .5) * -8;
      card.style.transform = `translateY(-6px) scale(1.01) rotateX(${tY}deg) rotateY(${tX}deg)`;
      card.style.transition = 'transform .08s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .45s ease, border-color .3s ease';
    });
  });
}


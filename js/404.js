// ══════════════════════════════════════════
// CURSOR
// ══════════════════════════════════════════
const curEl=document.getElementById('cur');
addEventListener('mousemove',e=>{
  curEl.style.left=e.clientX+'px';curEl.style.top=e.clientY+'px';
  const el=document.elementFromPoint(e.clientX,e.clientY);
  document.body.classList.toggle('hov',!!(el&&(el.tagName==='BUTTON'||['astro','ufo-hit','rc'].includes(el.id))));
});

// ══════════════════════════════════════════
// STARFIELD
// ══════════════════════════════════════════
const cv=document.getElementById('stars'),ctx=cv.getContext('2d');
function rsz(){cv.width=innerWidth;cv.height=innerHeight;} rsz();addEventListener('resize',rsz);

// Three depth layers of stars for parallax
const mkStars=(n,rMin,rMax,aMin,aMax,pMult)=>Array.from({length:n},()=>({
  x:Math.random()*innerWidth,y:Math.random()*innerHeight,
  r:rMin+Math.random()*(rMax-rMin),
  a:aMin+Math.random()*(aMax-aMin),
  tw:Math.random()*Math.PI*2,ts:.004+Math.random()*.012,
  clr:['#ffffff','#cce8ff','#ffeedd','#e0ccff','#ccffee','#fff8cc'][Math.floor(Math.random()*6)],
  p:pMult
}));
const STARS_FAR  = mkStars(260, .2, .7, .15, .35, 10);
const STARS_MID  = mkStars(140, .6, 1.2, .2, .5, 32);
const STARS_NEAR = mkStars(40,  1.2, 2.2, .3, .7, 70);
const ALL_STARS  = [...STARS_FAR,...STARS_MID,...STARS_NEAR];

// Shooting stars
const SHOOTS=[];let sT=0;
let mx=innerWidth/2,my=innerHeight/2,auroraT=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});

// Static nebula definitions — rich color variety
const NEB=[
  {x:.08,y:.15,rx:380,ry:240,c:'rgba(38,0,88,.18)',rot:-.3},
  {x:.85,y:.5, rx:310,ry:200,c:'rgba(0,48,110,.14)',rot:.2},
  {x:.42,y:.9, rx:360,ry:220,c:'rgba(72,0,72,.12)',rot:.1},
  {x:.62,y:.1, rx:260,ry:160,c:'rgba(0,68,48,.09)',rot:-.15},
  {x:.25,y:.6, rx:220,ry:280,c:'rgba(80,20,0,.1)',rot:.35},   // warm rust
  {x:.75,y:.8, rx:200,ry:140,c:'rgba(0,30,80,.1)',rot:-.1},
];

function drawNebulae(){
  for(const n of NEB){
    ctx.save();
    ctx.translate(n.x*cv.width,n.y*cv.height);
    ctx.rotate(n.rot);
    ctx.scale(n.rx/200,n.ry/200);
    const g=ctx.createRadialGradient(0,0,0,0,0,200);
    g.addColorStop(0,n.c);g.addColorStop(1,'transparent');
    ctx.beginPath();ctx.arc(0,0,200,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
    ctx.restore();
  }
}

function drawAurora(dt){
  auroraT+=dt*.0012;
  const w=cv.width,h=cv.height;
  // Subtle horizontal aurora band near top
  for(let i=0;i<3;i++){
    const yBase=h*.12+i*h*.04;
    const amp=22+i*8;
    ctx.beginPath();
    ctx.moveTo(0,yBase);
    for(let x=0;x<=w;x+=6){
      const y=yBase+Math.sin(x*.004+auroraT+i*.8)*amp+Math.sin(x*.009+auroraT*.7)*amp*.4;
      ctx.lineTo(x,y);
    }
    ctx.lineTo(w,yBase-60);ctx.lineTo(0,yBase-60);ctx.closePath();
    const ag=ctx.createLinearGradient(0,yBase-60,0,yBase+amp);
    const alpha=(i===1?.05:.03);
    ag.addColorStop(0,'transparent');
    ag.addColorStop(.4,i===0?`rgba(0,100,80,${alpha})`:`rgba(20,60,120,${alpha})`);
    ag.addColorStop(1,'transparent');
    ctx.fillStyle=ag;ctx.fill();
  }
}

function drawStars(dt){
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle='rgb(0,1,10)';ctx.fillRect(0,0,cv.width,cv.height);
  drawNebulae();
  drawAurora(dt);
  const px=(mx/cv.width-.5),py=(my/cv.height-.5);
  for(const s of ALL_STARS){
    s.tw+=s.ts*dt;
    const a=s.a*.45+s.a*.55*Math.abs(Math.sin(s.tw));
    const ox=px*s.p*.001*cv.width, oy=py*s.p*.001*cv.height;
    ctx.beginPath();ctx.arc(s.x+ox,s.y+oy,s.r,0,Math.PI*2);
    ctx.fillStyle=s.clr;ctx.globalAlpha=a;ctx.fill();
    // tiny cross-sparkle for brighter near stars
    if(s.r>1.6&&a>.45){
      const sp=s.r*2.5;
      ctx.strokeStyle=s.clr;ctx.globalAlpha=a*.3;ctx.lineWidth=.5;
      ctx.beginPath();ctx.moveTo(s.x+ox-sp,s.y+oy);ctx.lineTo(s.x+ox+sp,s.y+oy);ctx.stroke();
      ctx.beginPath();ctx.moveTo(s.x+ox,s.y+oy-sp);ctx.lineTo(s.x+ox,s.y+oy+sp);ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  // Shooting stars
  sT+=dt;if(sT>60+Math.random()*80){
    sT=0;
    const sx=Math.random()*cv.width*.7;
    const sy=Math.random()*cv.height*.3;
    const angle=.3+Math.random()*.5;
    const spd=5+Math.random()*6;
    SHOOTS.push({x:sx,y:sy,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,life:1,trail:[],width:1+Math.random()*1.2});
  }
  for(let i=SHOOTS.length-1;i>=0;i--){
    const s=SHOOTS[i];s.x+=s.vx;s.y+=s.vy;s.life-=.013;
    s.trail.push({x:s.x,y:s.y});if(s.trail.length>26)s.trail.shift();
    if(s.life<=0||s.y>cv.height||s.x>cv.width){SHOOTS.splice(i,1);continue;}
    for(let j=1;j<s.trail.length;j++){
      const f=j/s.trail.length;
      ctx.beginPath();ctx.moveTo(s.trail[j-1].x,s.trail[j-1].y);ctx.lineTo(s.trail[j].x,s.trail[j].y);
      ctx.strokeStyle=`rgba(220,235,255,${f*s.life*.45})`;ctx.lineWidth=s.width*f;ctx.stroke();
    }
    // bright head
    const hg=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.width*3);
    hg.addColorStop(0,`rgba(255,248,240,${s.life*.9})`);hg.addColorStop(1,'transparent');
    ctx.beginPath();ctx.arc(s.x,s.y,s.width*3,0,Math.PI*2);ctx.fillStyle=hg;ctx.fill();
  }
}

// ══════════════════════════════════════════
// RADAR
// ══════════════════════════════════════════
const rcan=document.getElementById('rc'),rcx=rcan.getContext('2d');
function radarSize(){
  const w=Math.min(rcan.parentElement.clientWidth-36,200);
  rcan.width=rcan.height=w;
}
radarSize();addEventListener('resize',radarSize);
let radarAngle=0;
const BLIPS=Array.from({length:18},()=>({a:Math.random()*Math.PI*2,d:.15+Math.random()*.78,life:0,flash:Math.random()<.12,clr:Math.random()<.1?'#ff4466':Math.random()<.2?'#ffd700':'#44ff99'}));
function drawRadar(dt){
  const W=rcan.width,H=rcan.height,CX=W/2,CY=H/2,R=W/2-3;
  rcx.clearRect(0,0,W,H);
  const bg=rcx.createRadialGradient(CX,CY,0,CX,CY,R);
  bg.addColorStop(0,'rgba(0,40,20,.92)');bg.addColorStop(1,'rgba(0,6,4,.98)');
  rcx.beginPath();rcx.arc(CX,CY,R,0,Math.PI*2);rcx.fillStyle=bg;rcx.fill();
  for(let i=1;i<=4;i++){rcx.beginPath();rcx.arc(CX,CY,R*i/4,0,Math.PI*2);rcx.strokeStyle='rgba(0,200,100,.11)';rcx.lineWidth=1;rcx.stroke();}
  rcx.strokeStyle='rgba(0,200,100,.09)';rcx.lineWidth=1;
  rcx.beginPath();rcx.moveTo(CX-R,CY);rcx.lineTo(CX+R,CY);rcx.stroke();
  rcx.beginPath();rcx.moveTo(CX,CY-R);rcx.lineTo(CX,CY+R);rcx.stroke();
  radarAngle+=.022*dt;const sa=radarAngle;
  rcx.save();rcx.beginPath();rcx.arc(CX,CY,R,0,Math.PI*2);rcx.clip();
  for(let i=0;i<60;i++){const a1=sa-i*.04,a2=sa-(i+1)*.04,fade=1-i/60;rcx.beginPath();rcx.moveTo(CX,CY);rcx.arc(CX,CY,R,a1,a2,true);rcx.closePath();rcx.fillStyle=`rgba(0,255,100,${fade*.08})`;rcx.fill();}
  rcx.restore();
  rcx.beginPath();rcx.moveTo(CX,CY);rcx.lineTo(CX+Math.cos(sa)*R,CY+Math.sin(sa)*R);
  rcx.strokeStyle='rgba(0,255,100,.65)';rcx.lineWidth=1.5;rcx.stroke();
  rcx.beginPath();rcx.arc(CX,CY,R,0,Math.PI*2);rcx.strokeStyle='rgba(0,255,100,.18)';rcx.lineWidth=2;rcx.stroke();
  for(const b of BLIPS){
    const bx=CX+Math.cos(b.a)*b.d*R,by=CY+Math.sin(b.a)*b.d*R;
    const diff=((radarAngle-b.a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
    if(diff<.15)b.life=1;
    b.life=Math.max(0,b.life-.008*dt);if(b.life<=0)continue;
    rcx.beginPath();rcx.arc(bx,by,b.flash?3.2:2,0,Math.PI*2);rcx.fillStyle=b.clr;rcx.globalAlpha=b.life*(b.flash?.9:.58);rcx.fill();rcx.globalAlpha=1;
    if(b.flash&&b.life>.5){rcx.beginPath();rcx.arc(bx,by,7,0,Math.PI*2);rcx.fillStyle=b.clr;rcx.globalAlpha=b.life*.15;rcx.fill();rcx.globalAlpha=1;}
  }
  rcx.beginPath();rcx.arc(CX,CY,4,0,Math.PI*2);rcx.fillStyle='#64C8FF';rcx.globalAlpha=.9;rcx.fill();rcx.globalAlpha=1;
  rcx.beginPath();rcx.arc(CX,CY,8,0,Math.PI*2);rcx.fillStyle='rgba(100,200,255,.13)';rcx.fill();
  rcx.font='bold 7px "Orbitron",monospace';rcx.fillStyle='rgba(255,68,102,.32)';rcx.textAlign='center';rcx.textBaseline='middle';
  rcx.save();rcx.translate(CX,CY);rcx.rotate(-.35);rcx.fillText('НЕТ ДАННЫХ',0,26);rcx.restore();
}

// ══════════════════════════════════════════
// TERMINAL LOG
// ══════════════════════════════════════════
const LOGS=[
  {t:'err', ts:'00:01', m:'❌ Запрос страницы провалился. Причина: судьба.'},
  {t:'warn',ts:'00:02', m:'⚠️ Ошибка 404: страница не найдена ни в одной вселенной'},
  {t:'info',ts:'00:03', m:'🔍 Сканируем сектор Альфа-7... ничего. Бета... ничего.'},
  {t:'',    ts:'00:06', m:'📡 НЛО замечен в квадрате G-7. Избегает контакта.'},
  {t:'warn',ts:'00:09', m:'⚠️ НЛО отправило нам сообщение: «Какая страница?»'},
  {t:'info',ts:'00:12', m:'📻 Алексей на связи: «У меня кофе кончился. Срочно.»'},
  {t:'',    ts:'00:15', m:'📡 Проверяем чёрную дыру... нет, страница там не живёт'},
  {t:'err', ts:'00:18', m:'❌ Сервер отправил извинения. Не помогло.'},
  {t:'warn',ts:'00:22', m:'⚠️ Измерение #14 проверено. Страницы нет. Есть кот.'},
  {t:'ok',  ts:'00:26', m:'✅ Спасательный шаттл собирается. Это займёт годы.'},
  {t:'warn',ts:'00:29', m:'⚠️ НЛО танцует на радаре. Это издевательство.'},
  {t:'',    ts:'00:33', m:'📡 Алексей: «Нашёл страницу!» ...нет, это Плутон.'},
  {t:'err', ts:'00:37', m:'❌ Телескоп Хаббл подключён к поиску. Ищет. Устал.'},
  {t:'warn',ts:'00:40', m:'⚠️ Алексей спрашивает, можно ли уже домой.'},
  {t:'',    ts:'00:44', m:'📡 Сигнал из гиперпространства: «Страница уехала в отпуск»'},
  {t:'ok',  ts:'00:48', m:'✅ Обнаружены следы страницы! …нет, это просто пыль.'},
  {t:'panic',ts:'00:52',m:'🚨 ТРЕВОГА: Алексей заказал доставку пиццы в космос!'},
  {t:'info',ts:'00:56', m:'🔭 Измерение #37: есть замок, дракон. Страницы нет.'},
  {t:'err', ts:'01:00', m:'❌ Попытка №1847 провалилась. Начинаем попытку №1848.'},
  {t:'warn',ts:'01:04', m:'⚠️ НЛО отправляет нам счёт за беспокойство.'},
  {t:'',    ts:'01:08', m:'📡 Алексей научился играть на укулеле в невесомости.'},
  {t:'panic',ts:'01:12',m:'🚨 КРИТИЧНО: кончились все галактики. Ищем в соседней.'},
  {t:'ok',  ts:'01:16', m:'✅ Кофе для Алексея доставлен! Он плачет от счастья.'},
  {t:'info',ts:'01:20', m:'🔍 Проверяем параллельные вселенные #100500...'},
];
let logIdx=0;
const logEl=document.getElementById('log-lines');
function addLog(){
  if(logIdx>=LOGS.length)logIdx=0;
  const m=LOGS[logIdx++];
  const d=document.createElement('div');
  d.className='ll '+(m.t||'');
  d.innerHTML=`<span class="ts">[${m.ts}]</span><span class="msg">${m.m}</span>`;
  logEl.appendChild(d);
  while(logEl.children.length>8)logEl.removeChild(logEl.firstChild);
}
[700,1700,3000,4800,7000].forEach(t=>setTimeout(addLog,t));

// CLI
const CMDS=['поиск_страницы --сектор=все','сканирование --режим=паника','ping 404.html --вечно','locate /страница/* ...','sudo найти_страницу','wget http://космос/404','nmap -p все галактика','traceroute страница.html'];
let cliIdx=0,cliPh=0,cliCh=0,cliTm=0;
const cliEl=document.getElementById('clit');
function tickCLI(dt){
  cliTm+=dt;
  if(cliPh===0){if(cliTm>2){cliCh++;cliTm=0;cliEl.textContent=CMDS[cliIdx].slice(0,cliCh);if(cliCh>=CMDS[cliIdx].length){cliPh=1;cliTm=0;}}}
  else if(cliPh===1){if(cliTm>24){cliPh=2;cliTm=0;}}
  else{if(cliTm>.9){cliCh--;cliTm=0;cliEl.textContent=CMDS[cliIdx].slice(0,cliCh);if(cliCh<=0){cliPh=0;cliIdx=(cliIdx+1)%CMDS.length;}}}
}

// ══════════════════════════════════════════
// DEFCON / PANIC METER
// ══════════════════════════════════════════
let defcon=1,defconTm=0;
const DEFCON_LABELS=['МИНИМАЛЬНАЯ','УМЕРЕННАЯ','ВЫСОКАЯ','КРИТИЧЕСКАЯ','ПАНИКА!!!'];
const DEFCON_COLORS=['#44ff99','#ffd700','#ff9944','#ff6644','#ff4466'];
function tickDefcon(dt){
  defconTm+=dt;
  if(defconTm>900&&defcon<5){defconTm=0;defcon++;updateDefcon();}
}
function updateDefcon(){
  const lbl=DEFCON_LABELS[defcon-1],clr=DEFCON_COLORS[defcon-1];
  document.getElementById('defcon-lbl').textContent=lbl;
  const pill=document.getElementById('defcon-pill');
  pill.style.borderColor=clr+'66';pill.style.color=clr;
  for(let i=1;i<=5;i++){
    const d=document.getElementById('dd'+i);
    d.classList.toggle('lit',i<=defcon);
    if(i<=defcon){d.style.background=clr;d.style.boxShadow=`0 0 8px ${clr}`;}
    else{d.style.background='';d.style.boxShadow='';}
  }
  if(defcon>=4){
    document.getElementById('op-status').style.color='#ff4466';
    document.getElementById('op-status').textContent='КРИЗИС';
    document.querySelector('.astro').classList.remove('float');
    document.querySelector('.astro').classList.add('panic-float');
    document.getElementById('bubble').classList.add('panic-bubble');
  }
  if(defcon===5){toast('🚨 УРОВЕНЬ ПАНИКИ: МАКСИМАЛЬНЫЙ!','#ff4466');}
}

// ══════════════════════════════════════════
// DIMENSION COUNTER + SCAN BAR
// ══════════════════════════════════════════
let scanPct=0,scanDir=1,dimNum=1,totalScans=0;
function tickScan(dt){
  scanPct+=dt*.16*scanDir;
  if(scanPct>=100){
    scanPct=100;scanDir=-1;totalScans++;
    dimNum++;addLog();
    document.getElementById('s-scans').textContent=totalScans;
    document.getElementById('s-dims').textContent=dimNum;
    document.getElementById('dim-num').textContent=dimNum;
    // prob goes down
    const prob=Math.max(1,94-totalScans*3);
    document.getElementById('s-prob').textContent=prob+'%';
    if(prob<=20){document.getElementById('s-prob').style.color='#ff4466';}
    setTimeout(()=>{scanPct=0;scanDir=1;refreshRadar();},500);
  }
  if(scanPct<0){scanPct=0;scanDir=1;}
  document.getElementById('sfill').style.width=scanPct+'%';
  document.getElementById('spct').textContent=Math.round(scanPct)+'%';
}

const SECS=['Альфа-7','Бета-3','Гамма-Δ','Омега-∞','Тета-11','Сигма-0','Эпсилон-2','Лямбда-X','Ζ-прайм','Θ-забытый'];
const SIGS=['42%','67%','31%','55%','12%','88%','7%','99%','ой'];
let radTm=0;
function tickRadar(dt){radTm+=dt;if(radTm>140){radTm=0;refreshRadar();}}
function refreshRadar(){
  document.getElementById('rsec').textContent=SECS[Math.floor(Math.random()*SECS.length)];
  document.getElementById('rsig').textContent=SIGS[Math.floor(Math.random()*SIGS.length)];
}

// ══════════════════════════════════════════
// ABSURD STATS COUNTERS
// ══════════════════════════════════════════
let coffeeCups=0,shrugCount=0,ufoHitsTotal=0,blackHoles=0,moneySpent=0,coffeeTm=0,shrugTm=0,holeTm=0;
function tickStats(dt){
  coffeeTm+=dt;shrugTm+=dt;holeTm+=dt;
  if(coffeeTm>350){coffeeTm=0;coffeeCups++;document.getElementById('s-coffee').textContent=coffeeCups;flashStat('s-coffee');}
  if(shrugTm>280){shrugTm=0;shrugCount++;document.getElementById('s-shrug').textContent=shrugCount;flashStat('s-shrug');}
  if(holeTm>600){holeTm=0;blackHoles++;document.getElementById('s-holes').textContent=blackHoles;flashStat('s-holes');}
}
function flashStat(id){const el=document.getElementById(id);el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),600);}

// ══════════════════════════════════════════
// RESCUE TIMER
// ══════════════════════════════════════════
let rCount=30;
function tickRescue(dt){
  rCount-=dt*.016;
  if(rCount<=0){rCount=30;toast('🔭 Новое сканирование начато! Снова ничего.','#64C8FF');}
  document.getElementById('rc2').textContent=Math.ceil(rCount)+'с';
}

// ══════════════════════════════════════════
// UFO — custom canvas saucer
// ══════════════════════════════════════════
const ufoc = document.getElementById('ufoc');
const uctx = ufoc.getContext('2d');
const ufoHitEl = document.getElementById('ufo-hit');
const ufoSpeech = document.getElementById('ufospeech');
function ufoResize(){ ufoc.width=innerWidth; ufoc.height=innerHeight; }
ufoResize(); addEventListener('resize', ufoResize);

// ── State ──
let uOrbit = 0;          // 0..1 along horizontal sweep
let uOrbitSpd = 0.00032; // normal cruise
const U_MARGIN = 100;    // horizontal margin from edges
const U_Y_BASE  = 0.13;  // vertical position (fraction of screen height)
let uX = 0, uY = 0;     // current drawn position (smoothed)
let uTX = 0, uTY = 0;   // target point
let uTilt = 0;           // lean angle based on velocity
let uVX = 0, uVY = 0;
let uLightAngle = 0;
let uBeamFlicker = 1;
let uHitFlash = 0;
let uShieldFlash = 0;
let uSpinBurst = 0;
let uHits = 0;
let uFlee = 0;
let uSpeechHideTimer = null;
let uHovered = false;
let uAlertPulse = 0;
let uBeamActive = true;

// Horizontal cosine ping-pong: left edge → right edge → left, easing at turns
function orbitPoint(t) {
  const norm = ((t % 1) + 1) % 1;
  const frac = (1 - Math.cos(norm * Math.PI * 2)) / 2;
  return {
    x: U_MARGIN + frac * (innerWidth - U_MARGIN * 2),
    y: innerHeight * U_Y_BASE + Math.sin(norm * Math.PI * 8) * 10
  };
}

// Init position
(function(){ const p=orbitPoint(uOrbit); uX=uTX=p.x; uY=uTY=p.y; })();

const UFO_SAYS=['ОЙ!','ЭТО НЕ ЧЕСТНО!','СТРАНИЦА? КАКАЯ СТРАНИЦА?','АААА!','ЙОЙ','НЕ ПОПАЛ','Х-ХА! МИМО','ЭЙ, БОЛЬНО!','НЕ ТРОГАЙТЕ МОЙ НЛО','УВИДИМСЯ В СУД'];

function drawUfo(dt) {
  uctx.clearRect(0, 0, ufoc.width, ufoc.height);
  // Hide UFO on mobile
  if (innerWidth <= 600) { ufoHitEl.style.display='none'; ufoSpeech.classList.remove('show'); return; }
  ufoHitEl.style.display = '';

  // Advance orbit
  const spd = uFlee > 0 ? uOrbitSpd * 7 : uOrbitSpd * (1 + uHovered * 1.8);
  uFlee = Math.max(0, uFlee - dt * .016);
  uOrbit += spd * dt;

  const op = orbitPoint(uOrbit);
  uTX = op.x; uTY = op.y;

  // Smooth follow
  const follow = 0.08 * dt;
  const prevX = uX, prevY = uY;
  uX += (uTX - uX) * follow;
  uY += (uTY - uY) * follow;
  uVX = uX - prevX; uVY = uY - prevY;

  // Tilt based on horizontal velocity
  const targetTilt = Math.atan2(uVY * .4, uVX * .7);
  uTilt += (targetTilt - uTilt) * 0.06 * dt;

  // Animate rim lights & beam
  uLightAngle += (0.03 + uSpinBurst * 0.18) * dt;
  uSpinBurst = Math.max(0, uSpinBurst - dt * .04);
  uHitFlash = Math.max(0, uHitFlash - dt * .04);
  uShieldFlash = Math.max(0, uShieldFlash - dt * .025);
  uBeamFlicker = 0.82 + Math.sin(uOrbit * 640) * 0.12 + Math.random() * 0.06;
  uAlertPulse = Math.max(0, uAlertPulse - dt * .02);

  // ── Draw ──
  const cx = uX, cy = uY;
  uctx.save();
  uctx.translate(cx, cy);
  uctx.rotate(uTilt);

  const W = 54, H = 16;  // saucer half-width, half-height
  const DW = W * 1.28;   // rim wider

  // Tractor beam (below saucer, cone pointing down)
  if (uBeamActive) {
    const bh = 140 * uBeamFlicker;
    const bw = 28;
    const bg = uctx.createLinearGradient(0, H, 0, H + bh);
    bg.addColorStop(0, `rgba(140,100,255,${.22 * uBeamFlicker})`);
    bg.addColorStop(0.4, `rgba(100,60,220,${.1 * uBeamFlicker})`);
    bg.addColorStop(1, 'rgba(80,40,180,0)');
    uctx.beginPath();
    uctx.moveTo(-bw, H);
    uctx.bezierCurveTo(-bw*1.5, H+bh*.4, -bw*2.2, H+bh*.7, -bw*2.8, H+bh);
    uctx.lineTo( bw*2.8, H+bh);
    uctx.bezierCurveTo( bw*2.2, H+bh*.7,  bw*1.5, H+bh*.4,  bw, H);
    uctx.closePath();
    uctx.fillStyle = bg;
    uctx.fill();

    // Beam edge lines
    uctx.beginPath();
    uctx.moveTo(-bw, H); uctx.lineTo(-bw*2.8, H+bh);
    uctx.strokeStyle = `rgba(160,110,255,${.12 * uBeamFlicker})`;
    uctx.lineWidth = 1; uctx.stroke();
    uctx.beginPath();
    uctx.moveTo(bw, H); uctx.lineTo(bw*2.8, H+bh);
    uctx.stroke();
  }

  // Engine glow beneath
  const eglow = uctx.createRadialGradient(0, H+4, 0, 0, H+4, W*.7);
  eglow.addColorStop(0, `rgba(140,80,255,${.35 + uHitFlash*.3})`);
  eglow.addColorStop(1, 'rgba(80,40,180,0)');
  uctx.beginPath(); uctx.ellipse(0, H+4, W*.65, 14, 0, 0, Math.PI*2);
  uctx.fillStyle = eglow; uctx.fill();

  // ── Saucer body ──
  // Outer glow
  const outerGlow = uctx.createRadialGradient(0, 0, W*.3, 0, 0, W*1.8);
  outerGlow.addColorStop(0, `rgba(160,110,255,0)`);
  outerGlow.addColorStop(0.5, `rgba(120,70,230,${.08 + uShieldFlash*.25})`);
  outerGlow.addColorStop(1, 'transparent');
  uctx.beginPath(); uctx.ellipse(0, 0, W*1.8, W*1.1, 0, 0, Math.PI*2);
  uctx.fillStyle = outerGlow; uctx.fill();

  // Rim (wide thin disc)
  const rimGrad = uctx.createLinearGradient(0, -H*1.2, 0, H*1.2);
  rimGrad.addColorStop(0, '#3a2060');
  rimGrad.addColorStop(0.35, '#7850c0');
  rimGrad.addColorStop(0.5, '#a882e8');
  rimGrad.addColorStop(0.7, '#5030a0');
  rimGrad.addColorStop(1, '#1a0840');
  uctx.beginPath(); uctx.ellipse(0, 2, DW, H*.7, 0, 0, Math.PI*2);
  uctx.fillStyle = rimGrad;
  uctx.shadowColor = `rgba(160,110,255,${.6 + uHitFlash*.4})`;
  uctx.shadowBlur = 18 + uHitFlash * 22;
  uctx.fill();
  uctx.shadowBlur = 0;

  // Main hull
  const hullGrad = uctx.createLinearGradient(0, -H, 0, H);
  hullGrad.addColorStop(0, '#6040a8');
  hullGrad.addColorStop(0.3, '#8060c8');
  hullGrad.addColorStop(0.5, '#4828a0');
  hullGrad.addColorStop(1, '#1a0838');
  uctx.beginPath(); uctx.ellipse(0, 0, W, H, 0, 0, Math.PI*2);
  uctx.fillStyle = hullGrad; uctx.fill();

  // Hull highlight (specular)
  const spec = uctx.createLinearGradient(0, -H, 0, 0);
  spec.addColorStop(0, 'rgba(255,240,255,.22)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  uctx.beginPath(); uctx.ellipse(0, -H*.3, W*.72, H*.45, 0, 0, Math.PI*2);
  uctx.fillStyle = spec; uctx.fill();

  // ── Rotating rim lights ──
  const nLights = 12;
  for (let i = 0; i < nLights; i++) {
    const a = uLightAngle + (i / nLights) * Math.PI * 2;
    const lx = Math.cos(a) * W * .78;
    const ly = Math.sin(a) * H * .55 + 2;
    // Alternate colors: purple, cyan, gold
    const palette = [
      [168,126,232], [142,207,234], [232,200,74],
      [168,126,232], [74,219,168], [168,126,232]
    ];
    const [r,g,b] = palette[i % palette.length];
    const bright = 0.5 + Math.sin(uLightAngle * 3 + i * .9) * .5;
    uctx.beginPath(); uctx.arc(lx, ly, 3, 0, Math.PI*2);
    uctx.fillStyle = `rgba(${r},${g},${b},${.6 + bright*.4})`;
    uctx.shadowColor = `rgba(${r},${g},${b},${bright*.9})`;
    uctx.shadowBlur = 6 + bright * 5;
    uctx.fill();
  }
  uctx.shadowBlur = 0;

  // ── Dome ──
  const domeR = W * .38, domeH = H * 1.9;
  uctx.save();
  uctx.beginPath();
  uctx.ellipse(0, -H*.15, domeR, domeH*.5, 0, Math.PI, 0);
  uctx.closePath();
  // Dome glass fill
  const domeGrad = uctx.createLinearGradient(0, -H - domeH*.5, 0, -H*.15);
  domeGrad.addColorStop(0, 'rgba(140,220,255,.18)');
  domeGrad.addColorStop(0.4, 'rgba(80,160,240,.28)');
  domeGrad.addColorStop(1, 'rgba(60,40,160,.15)');
  uctx.fillStyle = domeGrad;
  uctx.fill();
  // Dome inner glow (pulsing alien presence)
  const ig = uctx.createRadialGradient(0, -H*.7, 0, 0, -H*.7, domeR*.9);
  const igAlpha = .3 + Math.sin(uLightAngle * 1.4) * .15;
  ig.addColorStop(0, `rgba(80,255,140,${igAlpha})`);
  ig.addColorStop(0.5, `rgba(40,180,100,${igAlpha*.5})`);
  ig.addColorStop(1, 'transparent');
  uctx.beginPath();
  uctx.ellipse(0, -H*.15, domeR, domeH*.5, 0, Math.PI, 0);
  uctx.closePath();
  uctx.fillStyle = ig; uctx.fill();
  // Dome highlight
  uctx.beginPath();
  uctx.ellipse(-domeR*.25, -H*1.1, domeR*.38, domeH*.18, -.4, 0, Math.PI*2);
  uctx.fillStyle = 'rgba(255,255,255,.14)'; uctx.fill();
  // Dome border
  uctx.beginPath();
  uctx.ellipse(0, -H*.15, domeR, domeH*.5, 0, Math.PI, 0);
  uctx.closePath();
  uctx.strokeStyle = 'rgba(140,200,255,.35)'; uctx.lineWidth = 1; uctx.stroke();
  uctx.restore();

  // Hit flash overlay
  if (uHitFlash > 0) {
    uctx.beginPath(); uctx.ellipse(0, 0, W*1.2, H*1.2, 0, 0, Math.PI*2);
    uctx.fillStyle = `rgba(255,180,255,${uHitFlash * .55})`; uctx.fill();
  }

  uctx.restore();

  // Update invisible hit target
  ufoHitEl.style.left  = (cx - W) + 'px';
  ufoHitEl.style.top   = (cy - H*2) + 'px';
  ufoHitEl.style.width = (W*2) + 'px';
  ufoHitEl.style.height= (H*4) + 'px';

  // Speech bubble position
  ufoSpeech.style.left = (cx + W + 8) + 'px';
  ufoSpeech.style.top  = (cy - 28) + 'px';
}

// Cursor proximity alert
addEventListener('mousemove', e => {
  const dx = e.clientX - uX, dy = e.clientY - uY;
  const dist = Math.sqrt(dx*dx + dy*dy);
  uHovered = dist < 80;
  if (dist < 140) uAlertPulse = Math.min(1, uAlertPulse + .12);
});

function hitUfo() {
  uHits++;
  uFlee = 3.5;
  uHitFlash = 1;
  uShieldFlash = 1;
  uSpinBurst = 1;
  uBeamActive = false;
  setTimeout(() => { uBeamActive = true; }, 1200);

  const f = document.getElementById('hitflash');
  f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');

  const what = UFO_SAYS[Math.floor(Math.random() * UFO_SAYS.length)];
  ufoSpeech.textContent = what;
  ufoSpeech.classList.add('show');
  clearTimeout(uSpeechHideTimer);
  uSpeechHideTimer = setTimeout(() => ufoSpeech.classList.remove('show'), 2000);

  document.getElementById('s-hits').textContent = uHits; flashStat('s-hits');
  moneySpent += Math.floor(Math.random() * 5000 + 1000);
  document.getElementById('s-money').textContent = '₽' + moneySpent.toLocaleString('ru');

  if (uHits === 3)  { toast('🚨 3 попадания! НЛО теряет щиты!','#ffd700'); return; }
  if (uHits === 7)  { toast('🏆 7 ПОПАДАНИЙ! Вы почти поймали страницу!','#00ff88'); uFlee=0; return; }
  if (uHits === 10) { toast('💥 10 ПОПАДАНИЙ! НЛО сбежало в другое измерение!','#ff4466'); return; }
  const msgs=[
    ['😤 НЛО СБЕЖАЛО! Страница всё ещё в плену','#ff6688'],
    ['🛸 НЛО УКЛОНИЛОСЬ! Ловкое создание','#ffcc44'],
    ['💥 ПОПАДАНИЕ! НЛО потеряло антенну','#00ff88'],
    ['😱 НЛО визжит и меняет курс!','#ff88aa'],
    ['🔮 НЛО УДИВЛЕНО вашей наглостью','#aa88ff'],
    ['🛡 НЛО включило щиты. Хитрец.','#44ddff'],
  ];
  const m = msgs[Math.floor(Math.random() * msgs.length)]; toast(m[0],m[1]);
}

// ══════════════════════════════════════════
// ASTRONAUT BUBBLE + MOOD
// ══════════════════════════════════════════
const BUBS=[
  'Алло? Это Земля? Я немного заблудился... И ещё у меня кончается кофе ☕',
  'ХОРОШИЕ НОВОСТИ: нашёл WiFi в открытом космосе. ПЛОХИЕ: пароль «404» 📶',
  'Тут пролетело НЛО. Я помахал — не ответило. Воспитания ноль. 👋',
  'GPS говорит «поверните направо», но направо — это Марс 🔴',
  'Я отправил запрос на сервер. Сервер прислал открытку с соболезнованиями 💻',
  'Кислорода 98%. Кофе 0%. Приоритеты расставлены неверно. ☕',
  'Отправил SOS. Ответ: «Ваш запрос принят. Ожидайте 3–5 световых лет» 📬',
  'Чёрная дыра предлагает заглянуть. Говорит, там есть страница И бесплатный кофе. 🕳️',
  'Связался с инопланетянами. Они тоже получали 404. Вселенская проблема. 👽',
  'Скафандр шлёт мне уведомления на почту. Последнее: «Пора домой». Верно. 🔋',
  'Карта галактики не грузится. Ошибка 404. Я оцениваю иронию. 🗺️',
  'Нашёл другую страницу! ...она тоже 404. Это заговор. 📄',
  'Час 47-й. Придумал теорию: страница существует, но я не достоин её видеть. 🤔',
  'Написал книгу «404 дня в открытом космосе». Издатель не ответил. Тоже 404. 📚',
  'Пробовал перезагрузить вселенную. Не помогло. Спросил у чёрной дыры — молчит. 🕳️',
];
const MOODS=[
  {pct:95,clr:'#00ff88',emo:'😀',label:'ОТЛИЧНОЕ'},
  {pct:80,clr:'#88ff44',emo:'🙂',label:'НОРМ'},
  {pct:60,clr:'#ffcc44',emo:'😐',label:'СРЕДНЕЕ'},
  {pct:40,clr:'#ff9944',emo:'😟',label:'ПЛОХОЕ'},
  {pct:20,clr:'#ff6644',emo:'😢',label:'УЖАСНОЕ'},
  {pct:5, clr:'#ff4466',emo:'😭',label:'КАТАСТРОФА'},
];
let bubIdx=0,moodPct=85,moodTm=0;
function nextBubble(){
  bubIdx=(bubIdx+1)%BUBS.length;
  const b=document.getElementById('bubble');
  b.style.animation='none';void b.offsetWidth;b.style.animation='bbin .35s cubic-bezier(.34,1.56,.64,1)';
  document.getElementById('btext').textContent=BUBS[bubIdx];
  toast('📻 Астронавт Алексей выходит на связь...','#64C8FF');
}
function tickMood(dt){
  moodTm+=dt;
  if(moodTm>200){moodTm=0;moodPct=Math.max(2,moodPct-1.5);}
  document.getElementById('moodfill').style.width=moodPct+'%';
  const m=MOODS.find(x=>moodPct>=x.pct)||MOODS[MOODS.length-1];
  document.getElementById('moodfill').style.background=m.clr;
  document.getElementById('moodemo').textContent=m.emo;
}

// ══════════════════════════════════════════
// BUTTONS
// ══════════════════════════════════════════
let rescued=false;
const RESCUE_INTERCEPTS=[
  '🛸 Шаттл перехвачен НЛО. Возвращается ни с чем.',
  '🕳️ Шаттл засосала чёрная дыра. Ждём возвращения.',
  '☄️ Шаттл отклонился от курса. Алексей не отвечает.',
];
function launchRescue(){
  if(rescued)return;rescued=true;
  toast('🚀 Спасательный шаттл запущен!','#00ff88');
  const f=document.getElementById('wflash');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');
  addLog();
  const bad=RESCUE_INTERCEPTS[Math.floor(Math.random()*RESCUE_INTERCEPTS.length)];
  setTimeout(()=>{toast(bad,'#ff4466');rescued=false;},3500);
}
function goBack(){
  const f=document.getElementById('wflash');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');
  setTimeout(()=>history.back(),400);
}

const COMPLAINTS=[
  'УВАЖАЕМАЯ ВСЕЛЕННАЯ!\n\nЯ, нижеподписавшийся пользователь, выражаю решительный протест в связи с отсутствием запрошенной страницы.\n\nПоследствия: нервный астронавт, злое НЛО, потеря смысла существования.\n\nПрошу исправить ситуацию в течение 5 рабочих тысячелетий.\n\nС уважением и отчаянием,\nПользователь',
  'В ГАЛАКТИЧЕСКУЮ ИНСПЕКЦИЮ ПО СТРАНИЦАМ\n\nЖалуюсь на систематическое исчезновение страниц.\nСтраница пропала, унесена НЛО, или просто решила уйти в декрет — неизвестно.\n\nТребую возмещения морального ущерба в размере одной нормальной страницы.\n\nP.S. Астронавт тоже недоволен.',
  'ДОРОГОЙ HTTP-ПРОТОКОЛ!\n\nКод 404 — это не смешно. Это больно. Вы сломали мне вечер.\n\nПредлагаю переименовать 404 в «Страница ушла подышать» — звучит добрее.\n\nЖду ответа на этот и другие вопросы бытия.',
];
let complaintIdx=0;
function fileComplaint(){
  const c=COMPLAINTS[complaintIdx%COMPLAINTS.length];complaintIdx++;
  showEmergency('📜 ОФИЦИАЛЬНАЯ ЖАЛОБА ПОДАНА',c+'<br><br><span style="color:rgba(255,68,102,.6);font-size:11px">СТАТУС ЖАЛОБЫ: ПОТЕРЯНА В ПРОСТРАНСТВЕ</span>');
}

// ══════════════════════════════════════════
// EMERGENCY BROADCAST
// ══════════════════════════════════════════
const EMERGENCIES=[
  {title:'📡 СИГНАЛ ПОЛУЧЕН',body:'Из глубин космоса пришёл сигнал:<br><br>«Нашли страницу. Она живёт у нас теперь. Она счастлива.<br>Присылайте кофе — обменяем.»<br><br>Координаты: неизвестно.<br>Предложение: сомнительно.'},
  {title:'🌑 ЧЁРНАЯ ДЫРА ЗВОНИТ',body:'Чёрная дыра оставила голосовое сообщение:<br><br>«Алло. Я проглотила вашу страницу случайно.<br>Или специально. Сам не помню.<br>Верну, если принесёте звезду среднего размера.»<br><br>Переговоры: безнадёжны.'},
  {title:'🛸 НЛО ОСТАВИЛО ЗАПИСКУ',body:'На лобовом стекле корабля найдена записка:<br><br>«Страница конфискована за неуплату<br>галактического налога на существование.<br>Квитанция выслана на несуществующий адрес.<br>Удачи.»<br><br>Подпись: Инопланетная налоговая.'},
  {title:'👨‍🚀 СООБЩЕНИЕ ОТ АЛЕКСЕЯ',body:'«Друзья, час 94-й.<br><br>Хорошие новости: нашёл пиццерию в поясе астероидов.<br>Плохие: доставка — 3000 световых лет.<br>Очень плохие: она тоже выдаёт 404.<br><br>Я начинаю думать, что страниц не существует.»'},
];
let emergIdx=0,emergTm=0,emergShowing=false;
function tickEmergency(dt){
  emergTm+=dt;
  if(emergTm>1800&&!emergShowing){emergTm=0;const e=EMERGENCIES[emergIdx%EMERGENCIES.length];emergIdx++;showEmergency(e.title,e.body);}
}
function showEmergency(title,body){
  emergShowing=true;
  document.getElementById('emerg-body').innerHTML='<strong style="font-family:\'Orbitron\',monospace;font-size:12px;letter-spacing:1px;color:rgba(255,255,255,.9)">'+title+'</strong><br><br>'+body;
  const el=document.getElementById('emergency');el.classList.remove('hide');el.classList.add('show');
}
function closeEmergency(){
  const el=document.getElementById('emergency');el.classList.remove('show');el.classList.add('hide');
  setTimeout(()=>{el.classList.remove('hide');emergShowing=false;},500);
}

// ══════════════════════════════════════════
// NEWS TICKER
// ══════════════════════════════════════════
const TICKER_ITEMS=[
  '📡 СРОЧНО: Страница пропала без вести — розыск объявлен на 9 галактик',
  '   ·   🛸 НЛО замечено в районе 404 — местные жители в панике',
  '   ·   ☕ Цены на кофе в открытом космосе выросли на 400% — Алексей в трауре',
  '   ·   🌑 Чёрная дыра отрицает причастность к пропаже страницы',
  '   ·   🚀 Спасательный шаттл отправлен в 47-й раз — возвращается ни с чем',
  '   ·   👽 Инопланетяне заявили: «Мы тоже получаем 404. Вы не одни.»',
  '   ·   📊 Эксперты: вероятность найти страницу снижается каждые 30 секунд',
  '   ·   🧑‍🚀 Алексей провёл в космосе 94 часа — написал мемуары, не нашёл страницу',
  '   ·   🔭 Телескоп Хаббл переориентирован на поиск 404 — учёные смущены',
  '   ·   🕳️ Чёрная дыра предлагает обмен: страница в обмен на звезду класса G',
  '   ·   💸 На поиски страницы потрачено ₽∞ — бюджет исчерпан',
  '   ·   🛸 НЛО опубликовало фото страницы в Instagram. Подписчики одобряют.',
  '   ·   📡 Поступил сигнал из параллельной вселенной: там тоже 404',
  '   ·   ☄️ Комета сообщила, что видела страницу. Комета едет 500 лет. Ждём.',
  '   ·   🤖 ИИ рекомендует: «Просто перейдите на главную.» Спасибо, ИИ.',
];
document.getElementById('ticker-inner').textContent=TICKER_ITEMS.join('          ');

// ══════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════
function toast(msg,clr='#64C8FF'){
  const w=document.getElementById('tw');
  if(w.children.length>=3)w.removeChild(w.firstChild);
  const d=document.createElement('div');d.className='tst';d.textContent=msg;d.style.color=clr;d.style.borderColor=clr+'44';
  w.appendChild(d);setTimeout(()=>d.remove(),2800);
}

// ══════════════════════════════════════════
// LOG TICKER
// ══════════════════════════════════════════
let logTm=0;

// ══════════════════════════════════════════
// MAIN LOOP
// ══════════════════════════════════════════
let T=0,LT=performance.now();
function loop(now){
  const dt=Math.min((now-LT)/16.67,4);LT=now;T+=dt*.016;
  drawStars(dt);drawRadar(dt);drawUfo(dt);
  tickScan(dt);tickCLI(dt);tickRescue(dt);tickRadar(dt);
  tickMood(dt);tickStats(dt);tickDefcon(dt);tickEmergency(dt);
  logTm+=dt;if(logTm>145){logTm=0;addLog();}
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

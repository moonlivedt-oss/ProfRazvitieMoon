// ════════════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════════════
let state = {
  mode: 'novice', lang: 'ru', theme: 'dark',
  files: [], activeFileId: null,
  shapes: [],
  achievements: {},
  missionsDone: {},
  xp: 0,
  bgType: 'solid', bgColor1: '#1a1b2e', bgColor2: '#0f3460', bgAngle: 135,
  bgPattern: 'none', bgEffect: 'none',
  animations: [],   // [{shapeIdx, type, params...}]
  sfxEnabled: true, sfxVol: 0.7, musicVol: 0.4,
  _stamps:0, _exported:false, _deletedCount:0, _errorsSeen:0
};

let canvasOffset = { x:0, y:0 };
let canvasZoom = 1;
let currentTool = 'cursor';
let selectedShape = null;
let dragState = null;
let pendingDeleteIdx = null;
let refBookOpenCount = 0;
let stampSource = null;
let lastPickedColor = null;
let animPlaying = false;
let animLoopId = null;
let animTime = 0;
let animLastTs = null;
let bgAnimEnabled = false;
let bgAnimId = null;
let stars = [];

// ════════════════════════════════════════════════════
// LANGUAGE DICTS
// ════════════════════════════════════════════════════
const CMD_RU = {
  'ПРЯМОУГОЛЬНИК':'rect','КВАДРАТ':'square','ТРЕУГОЛЬНИК':'triangle',
  'КРУГ':'circle','ЛИНИЯ':'line','ПОВТОР':'repeat','ПЕРЕМ':'var','ЕСЛИ':'if',
  'ТЕКСТ':'text','ЗВЕЗДА':'star','ЭЛЛИПС':'ellipse','ПРОЗРАЧНОСТЬ':'opacity',
  'ДУГА':'arc','ФОНЦВЕТ':'bgcolor','ГРАДИЕНТ':'gradient',
  'ДВИГАТЬ':'move','ПРЫГАТЬ':'bounce','ПУЛЬС':'pulse','ВРАЩАТЬ':'spin','МИГАТЬ':'fade','ПЛЫТЬ':'drift'
};
const CMD_EN = {
  'RECT':'rect','RECTANGLE':'rect','SQUARE':'square','TRIANGLE':'triangle',
  'CIRCLE':'circle','LINE':'line','REPEAT':'repeat','VAR':'var','IF':'if',
  'TEXT':'text','STAR':'star','ELLIPSE':'ellipse','OPACITY':'opacity',
  'ARC':'arc','BGCOLOR':'bgcolor','GRADIENT':'gradient',
  'MOVE':'move','BOUNCE':'bounce','PULSE':'pulse','SPIN':'spin','FADE':'fade','DRIFT':'drift'
};

const COLOR_MAP_RU = {
  'КРАСНЫЙ':'#e94560','ОРАНЖЕВЫЙ':'#ff8c00','ЖЁЛТЫЙ':'#ffd700','ЗЕЛЁНЫЙ':'#4ecca3',
  'СИНИЙ':'#4472c4','ГОЛУБОЙ':'#00bcd4','ФИОЛЕТОВЫЙ':'#9c27b0','РОЗОВЫЙ':'#e91e8c',
  'КОРИЧНЕВЫЙ':'#8B4513','ЧЁРНЫЙ':'#111111','БЕЛЫЙ':'#ffffff','СЕРЫЙ':'#888888',
  'ЗОЛОТОЙ':'#FFD700','СЕРЕБРЯНЫЙ':'#C0C0C0','БИРЮЗОВЫЙ':'#40E0D0','ЛАВАНДОВЫЙ':'#E6E6FA',
  'ЛИМОННЫЙ':'#FFF44F','КОРАЛЛОВЫЙ':'#FF6B6B','ИНДИГО':'#4B0082','МАЛИНОВЫЙ':'#DC143C',
  'ПЕРСИКОВЫЙ':'#FFDAB9','МЯТНЫЙ':'#98FF98','НЕБЕСНЫЙ':'#87CEEB','ТЁМНОСИНИЙ':'#001F5B','ЛАЙМОВЫЙ':'#32CD32'
};
const COLOR_MAP_EN = {
  'RED':'#e94560','ORANGE':'#ff8c00','YELLOW':'#ffd700','GREEN':'#4ecca3',
  'BLUE':'#4472c4','CYAN':'#00bcd4','PURPLE':'#9c27b0','PINK':'#e91e8c',
  'BROWN':'#8B4513','BLACK':'#111111','WHITE':'#ffffff','GRAY':'#888888',
  'GOLD':'#FFD700','SILVER':'#C0C0C0','TEAL':'#40E0D0','LAVENDER':'#E6E6FA',
  'LEMON':'#FFF44F','CORAL':'#FF6B6B','INDIGO':'#4B0082','CRIMSON':'#DC143C',
  'PEACH':'#FFDAB9','MINT':'#98FF98','SKY':'#87CEEB','NAVY':'#001F5B','LIME':'#32CD32'
};

function resolveColor(c) {
  if (!c) return '#888';
  const u = c.toUpperCase();
  return COLOR_MAP_RU[u] || COLOR_MAP_EN[u] || (c.startsWith('#') ? c : '#888');
}

// ════════════════════════════════════════════════════
// CANVAS
// ════════════════════════════════════════════════════
const canvasWrapper = document.getElementById('canvas-wrapper');
const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');
const pCanvas = document.getElementById('particle-canvas');
const pCtx = pCanvas.getContext('2d');

function resizeCanvas() {
  canvas.width = pCanvas.width = canvasWrapper.clientWidth;
  canvas.height = pCanvas.height = canvasWrapper.clientHeight;
  render();
}

function render() {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0,0,W,H);
  drawBackground(W,H);

  ctx.save();
  ctx.translate(canvasOffset.x, canvasOffset.y);
  ctx.scale(canvasZoom, canvasZoom);

  for (let i=0; i<state.shapes.length; i++) {
    const s = state.shapes[i];
    const animated = getAnimatedShape(s, i, animTime);
    ctx.globalAlpha = animated.opacity !== undefined ? animated.opacity : 1;
    drawShape(animated, selectedShape===i);
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  document.getElementById('canvas-info').textContent =
    state.shapes.length ? `${state.shapes.length} объект(ов)` : 'холст пуст';
}

function drawBackground(W,H) {
  if (state.bgType === 'gradient') {
    const angle = (state.bgAngle||135) * Math.PI / 180;
    const gx1 = W/2 - Math.cos(angle)*W/2, gy1 = H/2 - Math.sin(angle)*H/2;
    const gx2 = W/2 + Math.cos(angle)*W/2, gy2 = H/2 + Math.sin(angle)*H/2;
    const grd = ctx.createLinearGradient(gx1,gy1,gx2,gy2);
    grd.addColorStop(0, state.bgColor1||'#1a1b2e');
    grd.addColorStop(1, state.bgColor2||'#0f3460');
    ctx.fillStyle = grd;
  } else {
    ctx.fillStyle = state.bgColor1 || (state.theme==='dark'?'#1a1b2e':'#f8f9ff');
  }
  ctx.fillRect(0,0,W,H);

  // Pattern overlays
  if (state.bgPattern === 'grid') {
    ctx.strokeStyle = state.theme==='dark'?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.07)';
    ctx.lineWidth = 1;
    const gs = 30*canvasZoom;
    const ox=canvasOffset.x%gs, oy=canvasOffset.y%gs;
    for (let x=ox;x<W;x+=gs){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for (let y=oy;y<H;y+=gs){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  } else if (state.bgPattern === 'dots') {
    ctx.fillStyle = state.theme==='dark'?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.08)';
    const gs=25*canvasZoom, ox=canvasOffset.x%gs, oy=canvasOffset.y%gs;
    for (let x=ox;x<W;x+=gs) for(let y=oy;y<H;y+=gs){ctx.beginPath();ctx.arc(x,y,1.5,0,Math.PI*2);ctx.fill();}
  } else if (state.bgPattern === 'cross') {
    ctx.strokeStyle = state.theme==='dark'?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.05)';
    ctx.lineWidth=1;
    const gs=40*canvasZoom,ox=canvasOffset.x%gs,oy=canvasOffset.y%gs;
    for(let x=ox;x<W;x+=gs){for(let y=oy;y<H;y+=gs){ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke();}}
  } else if (state.bgPattern === 'triangles') {
    ctx.strokeStyle = state.theme==='dark'?'rgba(255,255,255,0.04)':'rgba(0,0,0,0.04)';
    ctx.lineWidth=1;
    const s=50*canvasZoom, ox=canvasOffset.x%s, oy=canvasOffset.y%s;
    for(let x=ox-s;x<W+s;x+=s){for(let y=oy-s;y<H+s;y+=s){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s,y);ctx.lineTo(x+s/2,y+s*0.866);ctx.closePath();ctx.stroke();}}
  } else if (state.bgPattern === 'hexagons') {
    // simple hex grid
    ctx.strokeStyle=state.theme==='dark'?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.05)';
    ctx.lineWidth=1;
    const r=25*canvasZoom, h=r*Math.sqrt(3);
    for(let col=-1; col<W/r/1.5+2; col++){for(let row=-1;row<H/h+2;row++){
      const x=col*r*1.5+canvasOffset.x%(r*1.5);
      const y=row*h+(col%2)*h/2+canvasOffset.y%h;
      ctx.beginPath();
      for(let i=0;i<6;i++){const a=Math.PI/180*60*i;ctx.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));}
      ctx.closePath();ctx.stroke();
    }}
  } else {
    // default: subtle grid
    ctx.strokeStyle = state.theme==='dark'?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.05)';
    ctx.lineWidth=1;
    const gs=30*canvasZoom, ox=canvasOffset.x%gs, oy=canvasOffset.y%gs;
    for(let x=ox;x<W;x+=gs){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=oy;y<H;y+=gs){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }

  // bg stars
  if (bgAnimEnabled && stars.length>0) {
    for(const s of stars){
      s.twinkle+=0.04; s.y+=s.speed;
      if(s.y>H){s.y=0;s.x=Math.random()*W;}
      ctx.globalAlpha=0.3+0.5*Math.sin(s.twinkle);
      ctx.fillStyle='#fff';
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
}

// ── ANIMATION EVAL ──
function getAnimatedShape(s, idx, t) {
  const anims = state.animations.filter(a => a.shapeIdx === idx);
  if (!anims.length || !animPlaying) return s;
  const a = Object.assign({}, s); // shallow copy
  for (const anim of anims) {
    if (anim.type === 'move') {
      const dur = anim.dur||2, amp = anim.amp||50;
      const frac = (t % dur) / dur;
      const ease = Math.sin(frac * Math.PI * 2);
      if (anim.axis === 'x') a.x = (s.x||0) + ease * amp;
      else { a.y = (s.y||0) + ease * amp; if(a.y1!==undefined) a.y1=(s.y1||0)+ease*amp; if(a.y2!==undefined) a.y2=(s.y2||0)+ease*amp; }
    } else if (anim.type === 'bounce') {
      const dur = anim.dur||1, height = anim.height||40;
      const frac = (t % dur) / dur;
      const bounceY = Math.abs(Math.sin(frac * Math.PI)) * -height;
      a.y = (s.y||0) + bounceY;
      if (a.y1 !== undefined) { a.y1=(s.y1||0)+bounceY; a.y2=(s.y2||0)+bounceY; }
    } else if (anim.type === 'pulse') {
      const dur = anim.dur||2, minS = anim.minS||0.7, maxS = anim.maxS||1.3;
      const frac = (t % dur) / dur;
      const scale = minS + (maxS-minS) * (0.5 + 0.5*Math.sin(frac*Math.PI*2));
      a._scale = scale;
    } else if (anim.type === 'spin') {
      const speed = anim.speed||1;
      a._rotation = t * speed * Math.PI * 2;
    } else if (anim.type === 'fade') {
      const dur = anim.dur||2, minO = anim.minO||0.1, maxO = anim.maxO||1;
      const frac = (t % dur) / dur;
      a.opacity = minO + (maxO-minO) * (0.5 + 0.5*Math.sin(frac*Math.PI*2));
    } else if (anim.type === 'drift') {
      const dur = anim.dur||3, dx = anim.dx||30, dy = anim.dy||0;
      const frac = ((t % dur) / dur);
      a.x = (s.x||0) + dx * frac;
      a.y = (s.y||0) + dy * frac;
    }
  }
  return a;
}

// ── ANIMATION LOOP ──
function startAnimLoop() {
  animLastTs = null; animTime = 0;
  document.getElementById('anim-play-btn').classList.add('playing');
  document.getElementById('anim-play-btn').textContent = '⏹ Стоп';
  document.getElementById('anim-status').style.display='flex';
  function loop(ts) {
    if (!animPlaying) return;
    if (animLastTs !== null) animTime += (ts - animLastTs) / 1000;
    animLastTs = ts;
    render();
    animLoopId = requestAnimationFrame(loop);
  }
  animLoopId = requestAnimationFrame(loop);
}

function stopAnimLoop() {
  cancelAnimationFrame(animLoopId); animLoopId=null;
  document.getElementById('anim-play-btn').classList.remove('playing');
  document.getElementById('anim-play-btn').textContent = '▶ Анимация';
  document.getElementById('anim-status').style.display='none';
  render();
}

function toggleAnimPlay() {
  if (state.animations.length===0 && !animPlaying) { showHint('Добавь анимации в ✦ Студия → Анимация'); return; }
  animPlaying = !animPlaying;
  if (animPlaying) startAnimLoop(); else stopAnimLoop();
}

// ── DRAW SHAPE ──
function drawShape(s, selected) {
  ctx.save();
  // apply scale/rotation from animations
  if (s._scale || s._rotation) {
    const cx = s.x || ((s.x1+s.x2)/2) || 0;
    const cy = s.y || ((s.y1+s.y2)/2) || 0;
    ctx.translate(cx, cy);
    if (s._rotation) ctx.rotate(s._rotation);
    if (s._scale) ctx.scale(s._scale, s._scale);
    ctx.translate(-cx, -cy);
  }

  ctx.fillStyle = s.color || '#888';
  ctx.strokeStyle = selected ? '#06d6a0' : 'transparent';
  ctx.lineWidth = selected ? 2/canvasZoom : 0;

  if (s.type==='rect'||s.type==='square') {
    const w=s.type==='square'?s.side:s.w, h=s.type==='square'?s.side:s.h;
    ctx.beginPath(); ctx.roundRect(s.x,s.y,w,h,3); ctx.fill(); if(selected)ctx.stroke();
  } else if (s.type==='circle') {
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill(); if(selected)ctx.stroke();
  } else if (s.type==='ellipse') {
    ctx.beginPath(); ctx.ellipse(s.x,s.y,s.rx,s.ry,0,0,Math.PI*2); ctx.fill(); if(selected)ctx.stroke();
  } else if (s.type==='triangle') {
    ctx.beginPath(); ctx.moveTo(s.x,s.y-s.h); ctx.lineTo(s.x-s.base/2,s.y); ctx.lineTo(s.x+s.base/2,s.y); ctx.closePath(); ctx.fill(); if(selected)ctx.stroke();
  } else if (s.type==='star') {
    const sp=s.spikes||5, ir=s.r*0.45;
    ctx.beginPath();
    for(let i=0;i<sp*2;i++){const a=(i*Math.PI/sp)-Math.PI/2;const r=i%2===0?s.r:ir;if(i===0)ctx.moveTo(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r);else ctx.lineTo(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r);}
    ctx.closePath(); ctx.fill(); if(selected)ctx.stroke();
  } else if (s.type==='line') {
    ctx.beginPath(); ctx.moveTo(s.x1,s.y1); ctx.lineTo(s.x2,s.y2);
    ctx.strokeStyle=s.color; ctx.lineWidth=(s.thickness||2)/canvasZoom; ctx.stroke();
  } else if (s.type==='arc') {
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,(s.startAngle||0)*Math.PI/180,(s.endAngle||180)*Math.PI/180);
    ctx.strokeStyle=s.color; ctx.lineWidth=(s.thickness||3)/canvasZoom; ctx.stroke();
  } else if (s.type==='text') {
    ctx.font=`${s.bold?'bold ':''}${s.size||24}px Nunito,sans-serif`;
    ctx.fillStyle=s.color; ctx.fillText(s.text,s.x,s.y);
    if(selected){const m=ctx.measureText(s.text);ctx.strokeStyle='#06d6a0';ctx.lineWidth=1/canvasZoom;ctx.strokeRect(s.x-2,s.y-(s.size||24),m.width+4,(s.size||24)+4);}
  }

  if (selected) {
    const pts = getHandles(s);
    pts.forEach(p=>{ctx.fillStyle='#06d6a0';ctx.fillRect(p[0]-4/canvasZoom,p[1]-4/canvasZoom,8/canvasZoom,8/canvasZoom);});
  }
  ctx.restore();
}

function getHandles(s) {
  if(s.type==='rect') return [[s.x,s.y],[s.x+s.w,s.y],[s.x,s.y+s.h],[s.x+s.w,s.y+s.h]];
  if(s.type==='square') return [[s.x,s.y],[s.x+s.side,s.y],[s.x,s.y+s.side],[s.x+s.side,s.y+s.side]];
  if(s.type==='circle') return [[s.x-s.r,s.y],[s.x+s.r,s.y],[s.x,s.y-s.r],[s.x,s.y+s.r]];
  if(s.type==='ellipse') return [[s.x-s.rx,s.y],[s.x+s.rx,s.y],[s.x,s.y-s.ry],[s.x,s.y+s.ry]];
  if(s.type==='star') return [[s.x,s.y-s.r],[s.x+s.r,s.y],[s.x,s.y+s.r],[s.x-s.r,s.y]];
  if(s.type==='triangle') return [[s.x,s.y-s.h],[s.x-s.base/2,s.y],[s.x+s.base/2,s.y]];
  if(s.type==='line') return [[s.x1,s.y1],[s.x2,s.y2]];
  if(s.type==='arc') return [[s.x,s.y-s.r],[s.x+s.r,s.y]];
  if(s.type==='text') return [[s.x,s.y]];
  return [];
}

function getShapeAtPoint(px,py) {
  const wx=(px-canvasOffset.x)/canvasZoom, wy=(py-canvasOffset.y)/canvasZoom;
  for(let i=state.shapes.length-1;i>=0;i--){if(hitTest(state.shapes[i],wx,wy))return i;}
  return -1;
}
function hitTest(s,wx,wy) {
  if(s.type==='rect') return wx>=s.x&&wx<=s.x+s.w&&wy>=s.y&&wy<=s.y+s.h;
  if(s.type==='square') return wx>=s.x&&wx<=s.x+s.side&&wy>=s.y&&wy<=s.y+s.side;
  if(s.type==='circle') return Math.hypot(wx-s.x,wy-s.y)<=s.r;
  if(s.type==='ellipse') return ((wx-s.x)/s.rx)**2+((wy-s.y)/s.ry)**2<=1;
  if(s.type==='star') return Math.hypot(wx-s.x,wy-s.y)<=s.r;
  if(s.type==='triangle') return wx>=s.x-s.base/2&&wx<=s.x+s.base/2&&wy>=s.y-s.h&&wy<=s.y;
  if(s.type==='line'){const d=Math.abs((s.y2-s.y1)*wx-(s.x2-s.x1)*wy+s.x2*s.y1-s.y2*s.x1)/Math.hypot(s.x2-s.x1,s.y2-s.y1);return d<8/canvasZoom;}
  if(s.type==='arc') return Math.abs(Math.hypot(wx-s.x,wy-s.y)-s.r)<10;
  if(s.type==='text') return wx>=s.x&&wx<=s.x+(s.text?.length||0)*(s.size||24)*0.6&&wy>=s.y-(s.size||24)&&wy<=s.y+4;
  return false;
}

// ── MOUSE EVENTS ──
canvasWrapper.addEventListener('mousedown', e=>{
  const rect=canvas.getBoundingClientRect();
  const mx=e.clientX-rect.left, my=e.clientY-rect.top;
  closeObjPopup();
  if(currentTool==='cursor'){
    const idx=getShapeAtPoint(mx,my);
    if(idx>=0){selectedShape=idx;dragState={startX:mx,startY:my,origX:state.shapes[idx].x!==undefined?state.shapes[idx].x:state.shapes[idx].x1,origY:state.shapes[idx].y!==undefined?state.shapes[idx].y:state.shapes[idx].y1,origX2:state.shapes[idx].x2,origY2:state.shapes[idx].y2,idx};}
    else selectedShape=null;
    render();
  } else if(currentTool==='hand'){
    dragState={startX:mx,startY:my,origOX:canvasOffset.x,origOY:canvasOffset.y};
  } else if(currentTool==='magnifier'){
    const wx=(mx-canvasOffset.x)/canvasZoom, wy=(my-canvasOffset.y)/canvasZoom;
    const factor=e.altKey?0.75:1.3;
    const nz=Math.max(0.1,Math.min(4,canvasZoom*factor));
    canvasOffset.x=mx-wx*nz; canvasOffset.y=my-wy*nz; canvasZoom=nz;
    document.getElementById('zoom-slider').value=Math.round(nz*100);
    document.getElementById('zoom-pct').textContent=Math.round(nz*100);
    render(); checkAch('microscope',()=>canvasZoom>2);
  } else if(currentTool==='cross'){
    const idx=getShapeAtPoint(mx,my);
    if(idx>=0){pendingDeleteIdx=idx;document.getElementById('delete-modal').style.display='flex';}
  } else if(currentTool==='stamp') handleStampClick(mx,my);
  else if(currentTool==='eyedropper') handleEyedropperClick(mx,my);
  else if(currentTool==='fill') handleFillClick(mx,my);
});

canvasWrapper.addEventListener('mousemove', e=>{
  const rect=canvas.getBoundingClientRect();
  const mx=e.clientX-rect.left, my=e.clientY-rect.top;
  if(currentTool==='cursor'&&dragState&&e.buttons===1){
    const dx=(mx-dragState.startX)/canvasZoom, dy=(my-dragState.startY)/canvasZoom;
    const s=state.shapes[dragState.idx];
    if(s.type==='line'){s.x1=dragState.origX+dx;s.y1=dragState.origY+dy;s.x2=(dragState.origX2||s.x2)+dx;s.y2=(dragState.origY2||s.y2)+dy;}
    else{s.x=dragState.origX+dx;s.y=dragState.origY+dy;}
    render();
  } else if(currentTool==='hand'&&dragState&&e.buttons===1){
    canvasOffset.x=dragState.origOX+(mx-dragState.startX);
    canvasOffset.y=dragState.origOY+(my-dragState.startY);
    render();
  }
});

canvasWrapper.addEventListener('mouseup', ()=>{if(dragState)dragState=null;});

canvasWrapper.addEventListener('dblclick', e=>{
  if(currentTool!=='cursor')return;
  const rect=canvas.getBoundingClientRect();
  const idx=getShapeAtPoint(e.clientX-rect.left,e.clientY-rect.top);
  if(idx>=0) openObjPopup(idx,e.clientX,e.clientY);
});

canvasWrapper.addEventListener('wheel', e=>{
  e.preventDefault();
  const rect=canvas.getBoundingClientRect();
  const mx=e.clientX-rect.left, my=e.clientY-rect.top;
  const wx=(mx-canvasOffset.x)/canvasZoom, wy=(my-canvasOffset.y)/canvasZoom;
  const factor=e.deltaY<0?1.1:0.9;
  canvasZoom=Math.max(0.1,Math.min(4,canvasZoom*factor));
  canvasOffset.x=mx-wx*canvasZoom; canvasOffset.y=my-wy*canvasZoom;
  document.getElementById('zoom-slider').value=Math.round(canvasZoom*100);
  document.getElementById('zoom-pct').textContent=Math.round(canvasZoom*100);
  render();
},{passive:false});
canvasWrapper.addEventListener('contextmenu',e=>e.preventDefault());


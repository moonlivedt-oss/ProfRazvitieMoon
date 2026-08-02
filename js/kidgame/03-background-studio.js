// ════════════════════════════════════════════════════
// BACKGROUND STUDIO
// ════════════════════════════════════════════════════
const BG_PRESETS = [
  {name:'Ночь',c1:'#0a0a1a',c2:'#1a0a3a',a:135},
  {name:'Закат',c1:'#ff6b35',c2:'#f7c59f',a:180},
  {name:'Океан',c1:'#023e8a',c2:'#00b4d8',a:135},
  {name:'Лес',c1:'#1b4332',c2:'#40916c',a:160},
  {name:'Лава',c1:'#6a040f',c2:'#f48c06',a:0},
  {name:'Небо',c1:'#ade8f4',c2:'#caf0f8',a:180},
  {name:'Сирень',c1:'#7b2d8b',c2:'#f8a4d8',a:135},
  {name:'Мята',c1:'#087f5b',c2:'#a9e34b',a:120},
  {name:'Полночь',c1:'#03045e',c2:'#90e0ef',a:145},
  {name:'Вишня',c1:'#3a0ca3',c2:'#f72585',a:110},
];
const PATTERNS = [
  {id:'none',name:'Нет'},
  {id:'grid',name:'Сетка'},
  {id:'dots',name:'Точки'},
  {id:'cross',name:'Кресты'},
  {id:'triangles',name:'Треугольники'},
  {id:'hexagons',name:'Соты'},
];

function initBgStudio() {
  const presetEl=document.getElementById('bg-presets-list');
  presetEl.innerHTML=BG_PRESETS.map((p,i)=>`
    <div class="bg-preset" style="background:linear-gradient(${p.a}deg,${p.c1},${p.c2});" onclick="applyBgPreset(${i})">
      <div class="bg-preset-label">${p.name}</div>
    </div>`).join('');
  const patEl=document.getElementById('pattern-grid');
  patEl.innerHTML=PATTERNS.map(p=>`
    <button class="pattern-btn ${state.bgPattern===p.id?'selected':''}" id="pat-${p.id}" onclick="setPattern('${p.id}')">${p.name}</button>`).join('');
}

function applyBgPreset(i) {
  const p=BG_PRESETS[i];
  state.bgType='gradient'; state.bgColor1=p.c1; state.bgColor2=p.c2; state.bgAngle=p.a;
  document.getElementById('bg-color1').value=p.c1;
  document.getElementById('bg-color2').value=p.c2;
  document.getElementById('bg-angle').value=p.a;
  document.getElementById('bg-angle-val').textContent=p.a+'°';
  document.querySelectorAll('.bg-preset').forEach((el,j)=>el.classList.toggle('selected',j===i));
  render(); saveState();
}

function previewBg() {
  const c1=document.getElementById('bg-color1').value;
  const c2=document.getElementById('bg-color2').value;
  const a=document.getElementById('bg-angle').value;
  document.getElementById('bg-angle-val').textContent=a+'°';
  state.bgType='gradient'; state.bgColor1=c1; state.bgColor2=c2; state.bgAngle=parseInt(a);
  render();
}

function applyBg() { render(); saveState(); playSound('success'); }
function resetBg() {
  state.bgType='solid'; state.bgColor1=state.theme==='dark'?'#1a1b2e':'#f8f9ff';
  state.bgColor2='#0f3460'; state.bgAngle=135;
  document.querySelectorAll('.bg-preset').forEach(el=>el.classList.remove('selected'));
  render(); saveState();
}

function setPattern(id) {
  state.bgPattern=id;
  document.querySelectorAll('.pattern-btn').forEach(b=>b.classList.remove('selected'));
  const btn=document.getElementById('pat-'+id);
  if(btn) btn.classList.add('selected');
  render(); saveState();
}

function setBgEffect(e) {
  state.bgEffect=e;
  if(e==='stars'){bgAnimEnabled=true;if(!stars.length)initStars();if(!bgAnimId&&!animLoopId&&!animPlaying)animateBg();}
  else{bgAnimEnabled=false;cancelAnimationFrame(bgAnimId);bgAnimId=null;}
  render(); saveState();
}

function toggleBgAnim() {
  bgAnimEnabled=!bgAnimEnabled;
  document.getElementById('tool-animate-bg').classList.toggle('active',bgAnimEnabled);
  if(bgAnimEnabled){initStars();}
  else{bgAnimEnabled=false;cancelAnimationFrame(bgAnimId);bgAnimId=null;}
  render();
}

function initStars() {
  stars=[];
  for(let i=0;i<80;i++) stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:0.5+Math.random()*2,speed:0.1+Math.random()*0.3,twinkle:Math.random()*Math.PI*2});
}

function animateBg() {
  if(!bgAnimEnabled||animPlaying) return; // avoid double RAF when main anim loop runs
  render();
  bgAnimId=requestAnimationFrame(animateBg);
}


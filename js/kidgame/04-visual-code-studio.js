// ════════════════════════════════════════════════════
// VISUAL CODE STUDIO
// ════════════════════════════════════════════════════
let currentStudioTab = 'blocks';
let placedBlocks = []; // [{id, cmd, params{}}]
let blockIdCounter = 0;

const BLOCK_DEFS = {
  rect: { label:'Прямоугольник', icon:'▭', type:'shape', fields:[
    {key:'x',label:'X',default:100,w:50},{key:'y',label:'Y',default:100,w:50},
    {key:'w',label:'Ш',default:100,w:50},{key:'h',label:'В',default:80,w:50},
    {key:'color',label:'Цвет',default:'#e94560',type:'color'}
  ]},
  circle: { label:'Круг', icon:'⭕', type:'shape', fields:[
    {key:'x',label:'X',default:200,w:50},{key:'y',label:'Y',default:200,w:50},
    {key:'r',label:'R',default:50,w:50},{key:'color',label:'Цвет',default:'#4ecca3',type:'color'}
  ]},
  square: { label:'Квадрат', icon:'⬛', type:'shape', fields:[
    {key:'x',label:'X',default:150,w:50},{key:'y',label:'Y',default:150,w:50},
    {key:'s',label:'S',default:80,w:50},{key:'color',label:'Цвет',default:'#a78bfa',type:'color'}
  ]},
  triangle: { label:'Треугольник', icon:'🔺', type:'shape', fields:[
    {key:'x',label:'X',default:200,w:50},{key:'y',label:'Y',default:200,w:50},
    {key:'b',label:'Ос',default:100,w:50},{key:'h',label:'В',default:80,w:50},
    {key:'color',label:'Цвет',default:'#ffd166',type:'color'}
  ]},
  ellipse: { label:'Эллипс', icon:'⬭', type:'shape', fields:[
    {key:'x',label:'X',default:200,w:50},{key:'y',label:'Y',default:150,w:50},
    {key:'rx',label:'RX',default:80,w:50},{key:'ry',label:'RY',default:40,w:50},
    {key:'color',label:'Цвет',default:'#ff6b6b',type:'color'}
  ]},
  star: { label:'Звезда', icon:'⭐', type:'shape', fields:[
    {key:'x',label:'X',default:200,w:50},{key:'y',label:'Y',default:200,w:50},
    {key:'r',label:'R',default:60,w:50},{key:'color',label:'Цвет',default:'#ffd700',type:'color'},
    {key:'sp',label:'Лучи',default:5,w:40}
  ]},
  line: { label:'Линия', icon:'╱', type:'shape', fields:[
    {key:'x1',label:'X1',default:50,w:45},{key:'y1',label:'Y1',default:50,w:45},
    {key:'x2',label:'X2',default:200,w:45},{key:'y2',label:'Y2',default:200,w:45},
    {key:'color',label:'Цвет',default:'#888888',type:'color'}
  ]},
  arc: { label:'Дуга', icon:'◜', type:'shape', fields:[
    {key:'x',label:'X',default:200,w:45},{key:'y',label:'Y',default:200,w:45},
    {key:'r',label:'R',default:70,w:45},{key:'a1',label:'°1',default:0,w:40},{key:'a2',label:'°2',default:180,w:40},
    {key:'color',label:'Цвет',default:'#4472c4',type:'color'}
  ]},
  text: { label:'Текст', icon:'T', type:'shape', fields:[
    {key:'x',label:'X',default:100,w:50},{key:'y',label:'Y',default:100,w:50},
    {key:'txt',label:'Текст',default:'Привет',w:80},{key:'sz',label:'Р',default:28,w:40},
    {key:'color',label:'Цвет',default:'#eaeaf8',type:'color'}
  ]},
  move: { label:'Двигать', icon:'↔️', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'axis',label:'Ось',default:'y',type:'select',options:['x','y'],w:45},
    {key:'amp',label:'Ампл.',default:40,w:50},{key:'dur',label:'Сек',default:2,w:45}
  ]},
  bounce: { label:'Прыгать', icon:'🏀', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'height',label:'Выс.',default:50,w:50},{key:'dur',label:'Сек',default:1,w:45}
  ]},
  pulse: { label:'Пульс', icon:'💓', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'minS',label:'Мин',default:0.8,w:45},{key:'maxS',label:'Макс',default:1.2,w:45},{key:'dur',label:'Сек',default:2,w:45}
  ]},
  spin: { label:'Вращать', icon:'🌀', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'speed',label:'Скор.',default:1,w:45}
  ]},
  fade: { label:'Мигать', icon:'👻', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'minO',label:'Мин',default:0.1,w:45},{key:'maxO',label:'Макс',default:1,w:45},{key:'dur',label:'Сек',default:2,w:45}
  ]},
  drift: { label:'Плыть', icon:'🍃', type:'anim', fields:[
    {key:'idx',label:'№ фигуры',default:1,w:55},{key:'dx',label:'DX',default:30,w:45},{key:'dy',label:'DY',default:0,w:45},{key:'dur',label:'Сек',default:3,w:45}
  ]},
  bgcolor: { label:'Цвет фона', icon:'🖼️', type:'bg', fields:[
    {key:'color',label:'Цвет',default:'#1a1b2e',type:'color'}
  ]},
  gradient: { label:'Градиент', icon:'🌅', type:'bg', fields:[
    {key:'c1',label:'Цвет 1',default:'#1a1b2e',type:'color'},{key:'c2',label:'Цвет 2',default:'#4472c4',type:'color'},
    {key:'angle',label:'Угол',default:135,w:50}
  ]},
  opacity: { label:'Прозрачность', icon:'🪟', type:'bg', fields:[
    {key:'val',label:'%',default:100,w:55}
  ]},
  repeat: { label:'Повтор', icon:'🔁', type:'ctrl', fields:[
    {key:'n',label:'Раз',default:3,w:50}
  ]},
  var: { label:'Переменная', icon:'📦', type:'ctrl', fields:[
    {key:'name',label:'Имя',default:'x',w:55},{key:'val',label:'Знач.',default:100,w:55}
  ]},
};

function openStudio(tab='blocks') {
  document.getElementById('studio-overlay').classList.add('open');
  switchStudioTab(tab, document.querySelector(`[data-tab="${tab}"]`));
  if(tab==='code'){
    const studio=document.getElementById('studio-editor');
    studio.value=document.getElementById('code-editor').value;
    updateStudioLineNums(); updateStudioHighlight();
  }
  if(tab==='background') initBgStudio();
  if(tab==='animate') renderAnimTab();
  if(tab==='blocks') renderBlocks();
}

function closeStudio() {
  document.getElementById('studio-overlay').classList.remove('open');
}

function switchStudioTab(tab, btn) {
  currentStudioTab=tab;
  document.querySelectorAll('.studio-tab').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  else document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
  ['blocks','code','background','animate'].forEach(t=>{
    const el=document.getElementById('tab-'+t);
    if(!el) return;
    if(t==='blocks') el.style.display=tab===t?'flex':'none';
    else{el.classList.toggle('visible',t===tab); el.style.display=tab===t?(t==='code'?'flex':'block'):'none';}
  });
  if(tab==='code'){document.getElementById('studio-editor').value=document.getElementById('code-editor').value;updateStudioLineNums();updateStudioHighlight();}
  if(tab==='background') initBgStudio();
  if(tab==='animate') renderAnimTab();
  if(tab==='blocks') renderBlocks();
}

function studioRun() {
  syncStudioToEditor();
  closeStudio();
  runCode();
}

function studioValidate() {
  syncStudioToEditor();
  const code=document.getElementById('code-editor').value;
  const{errors}=parseCode(code,state.mode,state.lang);
  displayErrors(errors);
  const statusEl=document.getElementById('studio-status');
  if(errors.length===0){
    if(statusEl) statusEl.textContent='✅ Ошибок нет!';
    showHint('Код без ошибок!'); playSound('success');
  } else {
    if(statusEl) statusEl.textContent=`❌ ${errors.length} ошибок`;
    playSound('error');
  }
}

function studioInsert() {
  syncStudioToEditor();
  closeStudio();
  showHint('✅ Код вставлен в редактор!');
}

function syncStudioToEditor() {
  if(currentStudioTab==='blocks') {
    const code=blocksToCode();
    document.getElementById('code-editor').value=code;
    // save to active file
    if(state.activeFileId){const f=getFile(state.activeFileId);if(f){f.content=code;}}
    updateLineNumbers();
  } else if(currentStudioTab==='code') {
    const code=document.getElementById('studio-editor').value;
    document.getElementById('code-editor').value=code;
    if(state.activeFileId){const f=getFile(state.activeFileId);if(f){f.content=code;}}
    updateLineNumbers();
  }
}

// ── BLOCKS ENGINE ──
function addBlock(cmd) {
  const def=BLOCK_DEFS[cmd]; if(!def) return;
  const params={};
  def.fields.forEach(f=>{params[f.key]=f.default;});
  const block={id:blockIdCounter++, cmd, params};
  placedBlocks.push(block);
  renderBlocks();
  document.getElementById('blocks-empty').style.display='none';
  playSound('success');
}

function removeBlock(id) {
  placedBlocks=placedBlocks.filter(b=>b.id!==id);
  renderBlocks();
  playSound('delete');
}

function renderBlocks() {
  const canvas=document.getElementById('blocks-canvas');
  if(!canvas) return;
  // Remove old placed blocks (keep empty msg)
  canvas.querySelectorAll('.placed-block').forEach(el=>el.remove());
  const empty=document.getElementById('blocks-empty');
  if(placedBlocks.length===0){if(empty)empty.style.display='flex';return;}
  if(empty) empty.style.display='none';

  placedBlocks.forEach((block,bi)=>{
    const def=BLOCK_DEFS[block.cmd]; if(!def) return;
    const typeClass=`pb-type-${def.type}`;
    const el=document.createElement('div');
    el.className='placed-block';
    el.dataset.id=block.id;

    const fieldsHTML=def.fields.map(f=>{
      const val=block.params[f.key]!==undefined?block.params[f.key]:f.default;
      if(f.type==='color'){
        return `<div class="pb-field-group"><label>${f.label}</label><input type="color" value="${val}" data-key="${f.key}" data-id="${block.id}" onchange="updateBlockParam(${block.id},'${f.key}',this.value)"></div>`;
      } else if(f.type==='select'){
        const opts=f.options.map(o=>`<option value="${o}" ${val===o?'selected':''}>${o}</option>`).join('');
        return `<div class="pb-field-group"><label>${f.label}</label><select data-id="${block.id}" data-key="${f.key}" onchange="updateBlockParam(${block.id},'${f.key}',this.value)">${opts}</select></div>`;
      } else {
        return `<div class="pb-field-group"><label>${f.label}</label><input type="${typeof val==='number'?'number':'text'}" style="width:${f.w||55}px;" value="${val}" data-key="${f.key}" data-id="${block.id}" oninput="updateBlockParam(${block.id},'${f.key}',this.value)"></div>`;
      }
    }).join('');

    el.innerHTML=`
      <div class="pb-drag" title="Перетащить">⠿</div>
      <div class="pb-fields">
        <span class="pb-type-label ${typeClass}">${def.icon} ${def.label}</span>
        ${fieldsHTML}
      </div>
      <button class="pb-remove" onclick="removeBlock(${block.id})" title="Удалить">✕</button>
    `;
    canvas.appendChild(el);
  });
}

function updateBlockParam(id, key, value) {
  const block=placedBlocks.find(b=>b.id===id); if(!block) return;
  const num=parseFloat(value);
  block.params[key]=isNaN(num)?value:num;
}

function blocksToCode() {
  const lang=state.lang;
  const lines=['// Код из визуальной студии'];
  placedBlocks.forEach(block=>{
    const def=BLOCK_DEFS[block.cmd]; if(!def) return;
    const p=block.params;
    let line='';
    if(block.cmd==='rect'){
      const cName=Object.entries(COLOR_MAP_RU).find(([k,v])=>v.toLowerCase()===p.color?.toLowerCase())?.[0]||Object.entries(COLOR_MAP_EN).find(([k,v])=>v.toLowerCase()===p.color?.toLowerCase())?.[0]||p.color;
      line=`${lang==='ru'?'ПРЯМОУГОЛЬНИК':'RECT'} ${p.x} ${p.y} ${p.w} ${p.h} ${cName}`;
    } else if(block.cmd==='circle'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'КРУГ':'CIRCLE'} ${p.x} ${p.y} ${p.r} ${cName}`;
    } else if(block.cmd==='square'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'КВАДРАТ':'SQUARE'} ${p.x} ${p.y} ${p.s} ${cName}`;
    } else if(block.cmd==='triangle'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ТРЕУГОЛЬНИК':'TRIANGLE'} ${p.x} ${p.y} ${p.b} ${p.h} ${cName}`;
    } else if(block.cmd==='ellipse'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ЭЛЛИПС':'ELLIPSE'} ${p.x} ${p.y} ${p.rx} ${p.ry} ${cName}`;
    } else if(block.cmd==='star'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ЗВЕЗДА':'STAR'} ${p.x} ${p.y} ${p.r} ${cName} ${p.sp||5}`;
    } else if(block.cmd==='line'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ЛИНИЯ':'LINE'} ${p.x1} ${p.y1} ${p.x2} ${p.y2} ${cName}`;
    } else if(block.cmd==='arc'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ДУГА':'ARC'} ${p.x} ${p.y} ${p.r} ${p.a1} ${p.a2} ${cName}`;
    } else if(block.cmd==='text'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ТЕКСТ':'TEXT'} ${p.x} ${p.y} ${p.txt||'Привет'} ${p.sz||24} ${cName}`;
    } else if(block.cmd==='move'){
      line=`${lang==='ru'?'ДВИГАТЬ':'MOVE'} ${p.idx} ${p.axis||'y'} ${p.amp} ${p.dur}`;
    } else if(block.cmd==='bounce'){
      line=`${lang==='ru'?'ПРЫГАТЬ':'BOUNCE'} ${p.idx} ${p.height} ${p.dur}`;
    } else if(block.cmd==='pulse'){
      line=`${lang==='ru'?'ПУЛЬС':'PULSE'} ${p.idx} ${p.minS} ${p.maxS} ${p.dur}`;
    } else if(block.cmd==='spin'){
      line=`${lang==='ru'?'ВРАЩАТЬ':'SPIN'} ${p.idx} ${p.speed}`;
    } else if(block.cmd==='fade'){
      line=`${lang==='ru'?'МИГАТЬ':'FADE'} ${p.idx} ${p.minO} ${p.maxO} ${p.dur}`;
    } else if(block.cmd==='drift'){
      line=`${lang==='ru'?'ПЛЫТЬ':'DRIFT'} ${p.idx} ${p.dx} ${p.dy} ${p.dur}`;
    } else if(block.cmd==='bgcolor'){
      const cName=colorNameFromHex(p.color,lang);
      line=`${lang==='ru'?'ФОНЦВЕТ':'BGCOLOR'} ${cName}`;
    } else if(block.cmd==='gradient'){
      const c1=colorNameFromHex(p.c1,lang), c2=colorNameFromHex(p.c2,lang);
      line=`${lang==='ru'?'ГРАДИЕНТ':'GRADIENT'} ${c1} ${c2} ${p.angle||135}`;
    } else if(block.cmd==='opacity'){
      line=`${lang==='ru'?'ПРОЗРАЧНОСТЬ':'OPACITY'} ${p.val}`;
    } else if(block.cmd==='repeat'){
      line=`${lang==='ru'?'ПОВТОР':'REPEAT'} ${p.n} [`;
    } else if(block.cmd==='var'){
      line=`${lang==='ru'?'ПЕРЕМ':'VAR'} ${p.name} = ${p.val}`;
    }
    if(line) lines.push(line);
    if(block.cmd==='repeat') lines.push(']');
  });
  return lines.join('\n');
}

function colorNameFromHex(hex, lang) {
  if(!hex) return lang==='ru'?'КРАСНЫЙ':'RED';
  const lh=hex.toLowerCase();
  const ruMatch=Object.entries(COLOR_MAP_RU).find(([k,v])=>v.toLowerCase()===lh);
  if(ruMatch) return lang==='ru'?ruMatch[0]:Object.entries(COLOR_MAP_EN).find(([k,v])=>v.toLowerCase()===lh)?.[0]||ruMatch[0];
  const enMatch=Object.entries(COLOR_MAP_EN).find(([k,v])=>v.toLowerCase()===lh);
  if(enMatch) return enMatch[0];
  return hex;
}

// ── ANIMATE TAB ──
function renderAnimTab() {
  const list=document.getElementById('anim-list'); if(!list) return;
  if(state.shapes.length===0){list.innerHTML='<div class="anim-no-shapes">Сначала нарисуй фигуры, нажав ▶ Запуск</div>';return;}
  list.innerHTML=state.animations.map((anim,i)=>{
    const shapeLabel=state.shapes[anim.shapeIdx]?`${anim.shapeIdx+1}: ${state.shapes[anim.shapeIdx].type}`:'?';
    const typeLabels={move:'↔ Двигать',bounce:'🏀 Прыгать',pulse:'💓 Пульс',spin:'🌀 Вращать',fade:'👻 Мигать',drift:'🍃 Плыть'};
    const paramsHTML=Object.entries(anim).filter(([k])=>k!=='shapeIdx'&&k!=='type').map(([k,v])=>`
      <div class="anim-field"><label>${k}</label><input type="${typeof v==='number'?'number':'text'}" value="${v}" style="width:55px;" oninput="updateAnim(${i},'${k}',this.value)"></div>
    `).join('');
    return `<div class="anim-shape-card">
      <div class="anim-card-head">
        <span class="sc-id">Фигура ${shapeLabel}</span>
        <span class="sc-type">${typeLabels[anim.type]||anim.type}</span>
        <button class="sc-remove" onclick="removeAnim(${i})">✕</button>
      </div>
      <div class="anim-fields">${paramsHTML}</div>
    </div>`;
  }).join('');
  if(!state.animations.length) list.innerHTML='<div class="anim-no-shapes">Добавь анимацию ниже или через ДВИГАТЬ, ПРЫГАТЬ в коде</div>';
}

function addAnimEntry() {
  if(state.shapes.length===0){showHint('Сначала создай фигуры!');return;}
  state.animations.push({shapeIdx:0,type:'bounce',height:40,dur:1});
  renderAnimTab(); saveState();
}

function updateAnim(i, key, value) {
  if(!state.animations[i]) return;
  const num=parseFloat(value);
  state.animations[i][key]=isNaN(num)?value:num;
}

function removeAnim(i) {
  state.animations.splice(i,1); renderAnimTab(); saveState();
}

// ── STUDIO CODE TAB ──
document.getElementById('studio-editor').addEventListener('input', ()=>{updateStudioLineNums();updateStudioHighlight();});
function updateStudioLineNums() {
  const lines=document.getElementById('studio-editor').value.split('\n').length;
  document.getElementById('studio-line-nums').textContent=Array.from({length:lines},(_,i)=>i+1).join('\n');
}


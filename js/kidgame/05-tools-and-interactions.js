// ════════════════════════════════════════════════════
// TOOLS
// ════════════════════════════════════════════════════
function setTool(tool) {
  currentTool=tool;
  document.querySelectorAll('.tool-btn').forEach(b=>b.classList.remove('active'));
  const btn=document.getElementById('tool-'+tool); if(btn)btn.classList.add('active');
  canvasWrapper.dataset.tool=tool;
  checkAch('explorer',()=>{state._usedTools=state._usedTools||new Set();state._usedTools.add(tool);return state._usedTools.size>=4;});
  if(tool==='hand') checkAch('traveler',()=>true);
  if(tool==='stamp'){stampSource=null;showHint('Кликни на фигуру чтобы выбрать её, потом кликни чтобы поставить копию');}
}

function setZoomFromSlider(v){canvasZoom=v/100;document.getElementById('zoom-pct').textContent=v;render();}
function resetView(){canvasZoom=1;canvasOffset={x:0,y:0};document.getElementById('zoom-slider').value=100;document.getElementById('zoom-pct').textContent=100;render();}

// ════════════════════════════════════════════════════
// OBJECT POPUP
// ════════════════════════════════════════════════════
function openObjPopup(idx, cx, cy) {
  const popup=document.getElementById('obj-popup'), s=state.shapes[idx];
  popup._idx=idx;
  const props=Object.entries(s).filter(([k])=>!['type','colorName','opacity'].includes(k));
  document.getElementById('prop-fields').innerHTML=props.map(([k,v])=>`
    <div class="prop-row"><label>${k}</label><input type="${k==='color'?'color':'text'}" id="prop-${k}" value="${v}"></div>`).join('');
  popup.style.display='block';
  const cr=canvas.getBoundingClientRect();
  popup.style.left=Math.min(cx-cr.left+10,canvas.width-220)+'px';
  popup.style.top=Math.min(cy-cr.top+10,canvas.height-200)+'px';
}
function applyObjProps(){
  const popup=document.getElementById('obj-popup'), idx=popup._idx, s=state.shapes[idx];
  document.getElementById('prop-fields').querySelectorAll('input').forEach(input=>{
    const key=input.id.replace('prop-',''), v=parseFloat(input.value);
    s[key]=isNaN(v)?input.value:v;
  });
  render(); saveState(); closeObjPopup();
}
function closeObjPopup(){document.getElementById('obj-popup').style.display='none';}

// ════════════════════════════════════════════════════
// STAMP / EYEDROPPER / FILL
// ════════════════════════════════════════════════════
function handleStampClick(mx,my){
  const idx=getShapeAtPoint(mx,my);
  if(idx>=0&&stampSource===null){stampSource=JSON.parse(JSON.stringify(state.shapes[idx]));showHint('✅ Выбрано! Кликни чтобы поставить копию');playSound('success');}
  else if(stampSource!==null){
    pushUndo();
    const wx=(mx-canvasOffset.x)/canvasZoom, wy=(my-canvasOffset.y)/canvasZoom;
    const copy=JSON.parse(JSON.stringify(stampSource));
    const dx=wx-(copy.x||copy.x1||0), dy=wy-(copy.y||copy.y1||0);
    if(copy.x!==undefined){copy.x+=dx;copy.y+=dy;}
    if(copy.x1!==undefined){copy.x1+=dx;copy.y1+=dy;copy.x2+=dx;copy.y2+=dy;}
    copy.opacity=0; state.shapes.push(copy); spawnParticles(mx,my,copy.color);
    let t=0;function fi(){t+=0.08;copy.opacity=Math.min(1,t);render();if(t<1)requestAnimationFrame(fi);}requestAnimationFrame(fi);
    playSound('success'); saveState(); checkMissions();
    checkAch('stamper',()=>{state._stamps=(state._stamps||0)+1;return state._stamps>=5;});
  }
}
function handleEyedropperClick(mx,my){const idx=getShapeAtPoint(mx,my);if(idx>=0){lastPickedColor=state.shapes[idx].color;showHint(`💉 Цвет: ${state.shapes[idx].colorName||lastPickedColor}`);playSound('success');}}
function handleFillClick(mx,my){const idx=getShapeAtPoint(mx,my);if(idx>=0&&lastPickedColor){pushUndo();state.shapes[idx].color=lastPickedColor;render();playSound('success');saveState();}else if(!lastPickedColor)showHint('Сначала выбери цвет 💉 пипеткой');}

// ════════════════════════════════════════════════════
// DELETE
// ════════════════════════════════════════════════════
function confirmDelete(){
  if(pendingDeleteIdx===null) return;
  pushUndo(); state.shapes.splice(pendingDeleteIdx,1);
  // remove animations for this shape
  state.animations=state.animations.filter(a=>a.shapeIdx!==pendingDeleteIdx).map(a=>({...a,shapeIdx:a.shapeIdx>pendingDeleteIdx?a.shapeIdx-1:a.shapeIdx}));
  selectedShape=null; render(); playSound('delete'); saveState();
  pendingDeleteIdx=null; document.getElementById('delete-modal').style.display='none';
  state._deletedCount=(state._deletedCount||0)+1;
  checkAch('clean_code',()=>true); checkAch('destroyer',()=>state._deletedCount>=10);
}
function cancelDelete(){pendingDeleteIdx=null;document.getElementById('delete-modal').style.display='none';}

// ════════════════════════════════════════════════════
// UNDO/REDO
// ════════════════════════════════════════════════════
let undoStack=[], redoStack=[];
function pushUndo(){undoStack.push(JSON.parse(JSON.stringify({shapes:state.shapes,animations:state.animations})));if(undoStack.length>30)undoStack.shift();redoStack=[];}
function undoAction(){if(!undoStack.length){showHint('Нечего отменять');return;}redoStack.push(JSON.parse(JSON.stringify({shapes:state.shapes,animations:state.animations})));const s=undoStack.pop();state.shapes=s.shapes;state.animations=s.animations;selectedShape=null;render();playSound('delete');checkAch('time_lord',()=>true);}
function redoAction(){if(!redoStack.length){showHint('Нечего повторять');return;}undoStack.push(JSON.parse(JSON.stringify({shapes:state.shapes,animations:state.animations})));const s=redoStack.pop();state.shapes=s.shapes;state.animations=s.animations;selectedShape=null;render();playSound('success');}

// ════════════════════════════════════════════════════
// EXPORT
// ════════════════════════════════════════════════════
function exportPNG(){
  const off=document.createElement('canvas');off.width=canvas.width;off.height=canvas.height;
  const oc=off.getContext('2d');
  // copy current frame (simple: just save data URL of main canvas)
  const link=document.createElement('a');link.download='my-art.png';link.href=canvas.toDataURL('image/png');link.click();
  state._exported=true; playSound('achievement'); checkAch('photographer',()=>true); checkMissions(); saveState();
}

// ════════════════════════════════════════════════════
// PARTICLES
// ════════════════════════════════════════════════════
let particles=[], pAnimId=null;
function spawnParticles(x,y,color){
  for(let i=0;i<18;i++){const a=(i/18)*Math.PI*2,sp=2+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:0.03+Math.random()*0.02,r:3+Math.random()*4,color:color||`hsl(${Math.random()*360},80%,60%)`});}
  if(!pAnimId)animateParticles();
}
function spawnRunBurst(){
  const cx=pCanvas.width/2, cy=pCanvas.height/2;
  const colors=['#ff4d6d','#ffd166','#06d6a0','#fff','#a78bfa'];
  for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,sp=1+Math.random()*6;particles.push({x:cx+(Math.random()-.5)*100,y:cy+(Math.random()-.5)*100,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2,life:1,decay:0.02+Math.random()*0.015,r:2+Math.random()*5,color:colors[Math.floor(Math.random()*colors.length)]});}
  if(!pAnimId)animateParticles();
}
function animateParticles(){
  pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=0.12;p.life-=p.decay;pCtx.globalAlpha=Math.max(0,p.life);pCtx.fillStyle=p.color;pCtx.beginPath();pCtx.arc(p.x,p.y,p.r,0,Math.PI*2);pCtx.fill();}
  pCtx.globalAlpha=1;
  if(particles.length>0)pAnimId=requestAnimationFrame(animateParticles);
  else{pAnimId=null;pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);}
}


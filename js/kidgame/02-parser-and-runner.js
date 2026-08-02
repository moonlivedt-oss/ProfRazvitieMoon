// ════════════════════════════════════════════════════
// PARSER
// ════════════════════════════════════════════════════
function parseLine(line, lineNum, vars={}, mode, lang) {
  line=line.trim();
  if(!line||line.startsWith('//')||line.startsWith('#')) return null;
  const tokens=line.split(/\s+/);
  let cmd=tokens[0].toUpperCase();
  const cmdMap=lang==='en'?CMD_EN:CMD_RU;
  const type=cmdMap[cmd];
  if(!type) return{error:true,line:lineNum,msg:`Неизвестная команда: "${tokens[0]}"`,fix:`Попробуй: ${lang==='ru'?'ПРЯМОУГОЛЬНИК, КРУГ, ЗВЕЗДА':'RECT, CIRCLE, STAR'}`};

  let args=tokens.slice(1);
  function getNum(t,name){if(t===undefined)return{err:`Нужно число для ${name}`};if(vars[t]!==undefined)return{val:vars[t]};const n=parseFloat(t);if(isNaN(n))return{err:`"${t}" не число`};return{val:n};}
  function getColor(t){if(!t)return{err:'Нужен цвет'};const c=resolveColor(t);if(c==='#888'&&!t.startsWith('#')&&t!=='СЕРЫЙ'&&t!=='GRAY')return{err:`Неизвестный цвет: "${t}"`};return{val:c,name:t.toUpperCase()};}

  let shape=null, anim=null, bgCmd=null, err=null;

  if(type==='rect'){
    if(args.length<5) return{error:true,line:lineNum,msg:'ПРЯМОУГОЛЬНИК: x y ширина высота цвет',fix:`Пример: ${lang==='ru'?'ПРЯМОУГОЛЬНИК':'RECT'} 100 100 80 60 ${lang==='ru'?'КРАСНЫЙ':'RED'}`};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),w=getNum(args[2],'ш'),h=getNum(args[3],'в'),c=getColor(args[4]);
    err=x.err||y.err||w.err||h.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'rect',x:x.val,y:y.val,w:w.val,h:h.val,color:c.val,colorName:c.name};
  } else if(type==='square'){
    if(args.length<4) return{error:true,line:lineNum,msg:'КВАДРАТ: x y сторона цвет'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),s=getNum(args[2],'с'),c=getColor(args[3]);
    err=x.err||y.err||s.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'square',x:x.val,y:y.val,side:s.val,color:c.val,colorName:c.name};
  } else if(type==='circle'){
    if(args.length<4) return{error:true,line:lineNum,msg:'КРУГ: x y радиус цвет'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),r=getNum(args[2],'r'),c=getColor(args[3]);
    err=x.err||y.err||r.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'circle',x:x.val,y:y.val,r:r.val,color:c.val,colorName:c.name};
  } else if(type==='triangle'){
    if(args.length<5) return{error:true,line:lineNum,msg:'ТРЕУГОЛЬНИК: x y основание высота цвет'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),b=getNum(args[2],'b'),h=getNum(args[3],'h'),c=getColor(args[4]);
    err=x.err||y.err||b.err||h.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'triangle',x:x.val,y:y.val,base:b.val,h:h.val,color:c.val,colorName:c.name};
  } else if(type==='ellipse'){
    if(args.length<5) return{error:true,line:lineNum,msg:'ЭЛЛИПС: x y rx ry цвет'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),rx=getNum(args[2],'rx'),ry=getNum(args[3],'ry'),c=getColor(args[4]);
    err=x.err||y.err||rx.err||ry.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'ellipse',x:x.val,y:y.val,rx:rx.val,ry:ry.val,color:c.val,colorName:c.name};
  } else if(type==='star'){
    if(args.length<4) return{error:true,line:lineNum,msg:'ЗВЕЗДА: x y радиус цвет [лучи]'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),r=getNum(args[2],'r'),c=getColor(args[3]);
    err=x.err||y.err||r.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'star',x:x.val,y:y.val,r:r.val,color:c.val,colorName:c.name,spikes:args[4]?parseInt(args[4])||5:5};
  } else if(type==='line'){
    if(args.length<5) return{error:true,line:lineNum,msg:'ЛИНИЯ: x1 y1 x2 y2 цвет'};
    const x1=getNum(args[0],'x1'),y1=getNum(args[1],'y1'),x2=getNum(args[2],'x2'),y2=getNum(args[3],'y2'),c=getColor(args[4]);
    err=x1.err||y1.err||x2.err||y2.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'line',x1:x1.val,y1:y1.val,x2:x2.val,y2:y2.val,color:c.val,colorName:c.name};
  } else if(type==='arc'){
    if(args.length<5) return{error:true,line:lineNum,msg:'ДУГА: x y r начало конец [цвет]'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y'),r=getNum(args[2],'r'),sa=getNum(args[3],'a1'),ea=getNum(args[4],'a2');
    const c=args[5]?getColor(args[5]):{val:'#888',name:'GRAY'};
    err=x.err||y.err||r.err||sa.err||ea.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'arc',x:x.val,y:y.val,r:r.val,startAngle:sa.val,endAngle:ea.val,color:c.val,colorName:c.name};
  } else if(type==='text'){
    if(args.length<4) return{error:true,line:lineNum,msg:'ТЕКСТ: x y слово размер цвет'};
    const x=getNum(args[0],'x'),y=getNum(args[1],'y');
    let textVal=args[2]||'Привет';
    if(textVal.startsWith('"')){const joined=args.slice(2).join(' ');const m=joined.match(/^"([^"]*)"(.*)$/);if(m){textVal=m[1];args=[args[0],args[1],...m[2].trim().split(/\s+/)];}}
    const sz=getNum(args[3]||'24','размер');
    const c=args[4]?getColor(args[4]):{val:'#111',name:'BLACK'};
    err=x.err||y.err||sz.err||c.err; if(err)return{error:true,line:lineNum,msg:err};
    shape={type:'text',x:x.val,y:y.val,text:textVal,size:sz.val,color:c.val,colorName:c.name};
  } else if(type==='opacity'){
    if(args.length<1) return null;
    const v=getNum(args[0],'%'); if(v.err)return{error:true,line:lineNum,msg:v.err};
    vars['__opacity__']=Math.max(0,Math.min(1,v.val/100)); return null;
  } else if(type==='bgcolor'){
    if(args.length<1) return null;
    const c=getColor(args[0]); if(c.err)return{error:true,line:lineNum,msg:c.err};
    state.bgType='solid'; state.bgColor1=c.val; return null;
  } else if(type==='gradient'){
    if(args.length<2) return null;
    const c1=getColor(args[0]),c2=getColor(args[1]);
    if(c1.err||c2.err) return{error:true,line:lineNum,msg:'ГРАДИЕНТ: нужны 2 цвета'};
    state.bgType='gradient'; state.bgColor1=c1.val; state.bgColor2=c2.val;
    if(args[2]){const a=getNum(args[2],'угол');if(!a.err)state.bgAngle=a.val;}
    return null;
  } else if(['move','bounce','pulse','spin','fade','drift'].includes(type)){
    // Animation commands: link to shape by index (1-based)
    const idxN=getNum(args[0],'индекс'); if(idxN.err)return{error:true,line:lineNum,msg:idxN.err};
    const shapeIdx=Math.round(idxN.val)-1;
    if(type==='move'){
      const axis=(args[1]||'y').toLowerCase();
      const amp=args[2]?parseFloat(args[2])||50:50;
      const dur=args[3]?parseFloat(args[3])||2:2;
      anim={shapeIdx,type:'move',axis,amp,dur};
    } else if(type==='bounce'){
      const height=args[1]?parseFloat(args[1])||40:40;
      const dur=args[2]?parseFloat(args[2])||1:1;
      anim={shapeIdx,type:'bounce',height,dur};
    } else if(type==='pulse'){
      const minS=args[1]?parseFloat(args[1])||0.7:0.7;
      const maxS=args[2]?parseFloat(args[2])||1.3:1.3;
      const dur=args[3]?parseFloat(args[3])||2:2;
      anim={shapeIdx,type:'pulse',minS,maxS,dur};
    } else if(type==='spin'){
      const speed=args[1]?parseFloat(args[1])||1:1;
      anim={shapeIdx,type:'spin',speed};
    } else if(type==='fade'){
      const minO=args[1]?parseFloat(args[1])||0.1:0.1;
      const maxO=args[2]?parseFloat(args[2])||1:1;
      const dur=args[3]?parseFloat(args[3])||2:2;
      anim={shapeIdx,type:'fade',minO,maxO,dur};
    } else if(type==='drift'){
      const dx=args[1]?parseFloat(args[1])||30:30;
      const dy=args[2]?parseFloat(args[2])||0:0;
      const dur=args[3]?parseFloat(args[3])||3:3;
      anim={shapeIdx,type:'drift',dx,dy,dur};
    }
    return {anim};
  }

  if(shape&&vars['__opacity__']!==undefined) shape.opacity=vars['__opacity__'];
  return{shape};
}

function parseCode(code, mode, lang) {
  const lines=code.split('\n'), shapes=[], errors=[], anims=[];
  const vars={};
  function processLines(lns,offset){
    let j=0;
    while(j<lns.length){
      const raw=lns[j].trim(), lineNum=offset+j+1;
      if(!raw||raw.startsWith('//')||raw.startsWith('#')){j++;continue;}
      const tokens=raw.split(/\s+/), cmd=tokens[0].toUpperCase();
      const cmdMap=lang==='en'?CMD_EN:CMD_RU;
      if(cmdMap[cmd]==='var'&&mode==='beginner'){const name=tokens[1],val=parseFloat(tokens[3]);if(name&&!isNaN(val))vars[name]=val;j++;continue;}
      if(cmdMap[cmd]==='repeat'&&mode==='beginner'){
        const n=parseInt(tokens[1]);const blockLines=[];j++;let depth=0;
        while(j<lns.length){const bl=lns[j].trim();if(bl==='['||bl.endsWith('['))depth++;if(bl===']'||bl.startsWith(']')){if(depth===0){j++;break;}depth--;}if(bl!=='[')blockLines.push(bl);j++;}
        if(!isNaN(n))for(let r=0;r<Math.min(n,100);r++)processLines(blockLines,lineNum);
        continue;
      }
      const result=parseLine(raw,lineNum,vars,mode,lang);
      if(result){
        if(result.error)errors.push(result);
        else if(result.shape)shapes.push(result.shape);
        else if(result.anim)anims.push(result.anim);
      }
      j++;
    }
  }
  processLines(lines,0);
  return{shapes,errors,anims};
}

// ════════════════════════════════════════════════════
// RUN / CHECK / CLEAR
// ════════════════════════════════════════════════════
function runCode(codeOverride) {
  const code = codeOverride || document.getElementById('code-editor').value;
  if(!code.trim()){showHint('Сначала напишите код!');return;}
  const{shapes,errors,anims}=parseCode(code,state.mode,state.lang);
  if(errors.length>0){displayErrors(errors);playSound('error');return;}
  pushUndo();
  shapes.forEach(s=>{s.opacity=0;});
  state.shapes=[...state.shapes,...shapes];
  if(anims.length>0) state.animations=[...state.animations,...anims];
  displayErrors([]);
  if(shapes.length>0) spawnRunBurst();
  let t0=null;
  function animIn(ts){
    if(!t0)t0=ts;
    const p=Math.min((ts-t0)/400,1), e=1-Math.pow(1-p,3);
    for(let i=state.shapes.length-shapes.length;i<state.shapes.length;i++) state.shapes[i].opacity=e;
    render();
    if(p<1)requestAnimationFrame(animIn);
    else{state.shapes.forEach(s=>{if(s.opacity<1)s.opacity=1;});}
  }
  if(shapes.length>0)requestAnimationFrame(animIn); else render();
  playSound('success'); saveState(); updateCounters();
  checkAchievements(shapes,code); checkMissions();
  // Auto-start animation if anims were added
  if(anims.length>0&&!animPlaying){animPlaying=true;startAnimLoop();}
}

function checkErrors() {
  const code=document.getElementById('code-editor').value;
  const{errors}=parseCode(code,state.mode,state.lang);
  displayErrors(errors);
  if(errors.length===0){document.getElementById('errors-list').innerHTML='<div class="no-errors">✅ Ошибок нет!</div>';playSound('success');}
  else playSound('error');
}

function clearCanvas() {
  pushUndo();
  state.shapes=[]; state.animations=[]; selectedShape=null;
  if(animPlaying){animPlaying=false;stopAnimLoop();}
  render(); playSound('delete'); saveState();
  document.getElementById('canvas-info').textContent='холст пуст';
}

function displayErrors(errors) {
  const list=document.getElementById('errors-list'), badge=document.getElementById('error-count-badge');
  if(!errors.length){list.innerHTML='<div class="no-errors">✅ Код чистый</div>';badge.style.display='none';return;}
  badge.style.display='inline'; badge.textContent=errors.length;
  list.innerHTML=errors.map(e=>`<div class="error-item" onclick="highlightLine(${e.line})"><span class="error-line">${e.line}</span><div><div class="error-msg">${e.msg}</div>${e.fix?`<div class="error-fix">💡 ${e.fix}</div>`:''}</div></div>`).join('');
}

function highlightLine(lineNum) {
  const editor=document.getElementById('code-editor'), lines=editor.value.split('\n');
  let pos=0; for(let i=0;i<lineNum-1;i++) pos+=lines[i].length+1;
  editor.focus(); editor.setSelectionRange(pos,pos+(lines[lineNum-1]||'').length);
}

function showHint(msg) {
  document.getElementById('errors-list').innerHTML=`<div class="hint-item">💡 ${msg}</div>`;
}


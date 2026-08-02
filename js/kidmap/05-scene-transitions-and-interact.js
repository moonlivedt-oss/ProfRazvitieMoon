// ═══════════════════════════════════════════════
// SCENE TRANSITIONS
// ═══════════════════════════════════════════════
function doWarp(cb){
  if(transitioning)return;transitioning=true;
  const el=document.getElementById('warp');el.classList.add('active');
  spark(PL.x-CAM.x,PL.y-CAM.y,'#64C8FF',20);
  setTimeout(()=>{cb();el.classList.remove('active');setTimeout(()=>transitioning=false,100);},700);
}

function goGalaxy(){
  doWarp(()=>{
    scene='galaxy';
    CAM.x=0;CAM.y=0;
    const prog=SYSTEMS[0];
    PL.x=prog.x;PL.y=prog.y+prog.r+90;
    document.getElementById('scene-label').textContent='🌌 ГАЛАКТИКА ПРОФЕССИЙ';
    document.getElementById('back-btn').style.display='none';
    if(!window._IS_MOBILE) document.getElementById('suit-btn').style.display='block';
    toast('🌌 Возвращение в галактику','#aaddff');
  });
}

function enterSystem(sys){
  if(sys.locked){
    openModal(sys.icon,sys.name,sys.sub,`Солнечная система "${sys.name}" ещё создаётся. Скоро здесь будет целый мир профессий!`,[],true);
    return;
  }
  doWarp(()=>{
    scene='system';
    CAM.x=0;CAM.y=0;
    PL.x=SC.x;PL.y=SC.y+700;
    sessionStart=Date.now();sessionXP=PL.xp;showingResults=false;
    document.getElementById('scene-label').textContent='💻 '+sys.name.toUpperCase();
    document.getElementById('back-btn').style.display='block';
    document.getElementById('suit-btn').style.display='none';
    if(suitPanelOpen)toggleSuitPanel();
    toast('💻 Система Программирования','#64C8FF');
    setTimeout(()=>toast('🔭 Подходи к планетам, нажимай E или кликай!','#aaddff'),1200);
  });
}

// ═══════════════════════════════════════════════
// INTERACT
// ═══════════════════════════════════════════════
function doInteract(target){
  if(MO||transitioning)return;
  if(target._t==='sub'){
    const sp=target._r;
    VISITED.add(sp.id);
    addRipple(target._sx,target._sy,sp.color);
    spark(target._sx,target._sy,sp.color,8);
    floatTxt(target._sx,target._sy-sp.r-20,'✨ Открыто!',sp.color);
    openModal(sp.icon,sp.name,'Направление программирования',
      sp.desc+'\n\n💡 Факт: '+sp.fact,
      sp.links.map(l=>({...l})),false);
  } else if(target._t==='devstar'){
    const ds=target._r;
    if(!ds.visited){
      ds.visited=true; devStarsFound++;
      PL.xp+=15;
      spark(ds.x,ds.y,ds.color,18);
      floatTxt(ds.x,ds.y-ds._r-18,'⭐ +15 XP',ds.color);
      addRipple(ds.x-CAM.x,ds.y-CAM.y,ds.color);
      if(devStarsFound===DEV_STARS.length) setTimeout(()=>toast('🌟 Все легенды найдены! Ты знаешь историю!','#ffd700'),400);
    }
    openDevModal(ds);
  } else if(target._t==='sys'){
    const s=target._r;
    addRipple(s.x-CAM.x,s.y-CAM.y,s.color);
    enterSystem(s);
  }
}


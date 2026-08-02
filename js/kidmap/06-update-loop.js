// ═══════════════════════════════════════════════
// UPDATE
// ═══════════════════════════════════════════════
let T=0,LT=0,stT=0;

function update(dt){
  T+=dt*.016;

  // Dynamic bg cycling
  bgT+=dt*.016/bgCycle;
  if(bgT>=1){bgT=0;bgPhase=(bgPhase+1)%BG_PHASES.length;}
  const bgt3=bgT<.5?4*bgT*bgT*bgT:1-Math.pow(-2*bgT+2,3)/2;
  const bpA=BG_PHASES[bgPhase],bpB=BG_PHASES[(bgPhase+1)%BG_PHASES.length];
  BG_CUR.r=bpA.r+(bpB.r-bpA.r)*bgt3;
  BG_CUR.g=bpA.g+(bpB.g-bpA.g)*bgt3;
  BG_CUR.b=bpA.b+(bpB.b-bpA.b)*bgt3;

  // Cursor trail + zone ring tint
  trailX+=(mouse.x-trailX)*.18;trailY+=(mouse.y-trailY)*.18;
  trailEl.style.left=trailX+'px';trailEl.style.top=trailY+'px';
  const zClr=currentZone?currentZone.badgeClr:'#64C8FF';
  curEl.querySelector('.ring').style.borderColor=zClr+(hoveredTarget?'':'99');
  curEl.querySelector('.dot').style.background=zClr;

  // E overheat
  if(eHot>0){eHot-=dt*16.67;if(eHot<=0){eHot=0;const ke=document.getElementById('ke');ke.classList.remove('hot');ke.textContent='E';toast('✅ Кнопка E готова!','#00ff88');}}

  if(!frozen&&!MO&&!transitioning&&!introActive&&!suitPanelOpen&&!showingResults){
    let dx=0,dy=0;
    if(K.w||K.ArrowUp)dy=-1;if(K.s||K.ArrowDown)dy=1;
    if(K.a||K.ArrowLeft)dx=-1;if(K.d||K.ArrowRight)dx=1;
    if(invertControls){dx=-dx;dy=-dy;}
    if(dx&&dy){dx*=.707;dy*=.707;}
    const spd=PL.spd*(PL.boost>0?2.2:1);
    if(ICE.active&&!PL.moving){ICE.vx*=.97;ICE.vy*=.97;PL.vx=ICE.vx;PL.vy=ICE.vy;}else{PL.vx=dx*spd;PL.vy=dy*spd;}
    PL.moving=dx!==0||dy!==0;
    if(PL.moving){PL.ft++;if(PL.ft>5){PL.frame++;PL.ft=0;}}
    if(PL.boost>0)PL.boost--;

    const WW=scene==='galaxy'?GW:SW,WH=scene==='galaxy'?GH:SH;
    let nx=PL.x+PL.vx,ny=PL.y+PL.vy;
    nx=Math.max(PL.rad,Math.min(WW-PL.rad,nx));
    ny=Math.max(PL.rad,Math.min(WH-PL.rad,ny));

    // Collision
    if(scene==='galaxy'){
      let blk=false;
      for(const s of SYSTEMS)if(Math.hypot(nx-s.x,ny-s.y)<s.r+PL.rad-5){blk=true;break;}
      if(!blk){PL.x=nx;PL.y=ny;}
    } else {
      const distSC=Math.hypot(nx-SC.x,ny-SC.y);
      const distCurr=Math.hypot(PL.x-SC.x,PL.y-SC.y);
      // Allow movement if moving AWAY from star, or far enough
      if(distSC>=92+PL.rad || distSC>distCurr){PL.x=nx;PL.y=ny;}
    }

    if(PL.moving){PL.trail.push({x:PL.x,y:PL.y,b:PL.boost>0});if(PL.trail.length>22)PL.trail.shift();}
    else if(PL.trail.length)PL.trail.shift();

    // Speed lines
    if(PL.boost>0&&PL.moving){
      for(let i=0;i<3;i++){
        const ang=Math.atan2(PL.vy,PL.vx)+Math.PI+(Math.random()-.5)*.8;
        const sp=4+Math.random()*4;
        SPEEDLINES.push({x:PL.x+(Math.random()-.5)*20,y:PL.y+(Math.random()-.5)*20,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,life:1,len:Math.random()*30+20});
      }
    }
    for(let i=SPEEDLINES.length-1;i>=0;i--){const s=SPEEDLINES[i];s.x+=s.vx;s.y+=s.vy;s.life-=.08*dt;if(s.life<=0)SPEEDLINES.splice(i,1);}
  }

  // Crystals (system only)
  if(scene==='system'){
    for(const c of CRYS){if(c.got)continue;if(Math.hypot(PL.x-c.x,PL.y-c.y)<c.r+PL.rad){c.got=true;PL.crys++;PL.xp+=10;spark(c.x,c.y,'#64C8FF',14);floatTxt(c.x,c.y-20,'+10 XP','#64C8FF');addRipple(c.x-CAM.x,c.y-CAM.y,'#64C8FF');toast(`⚡ Кристалл ${PL.crys}/10  +10XP`,'#64C8FF');if(PL.crys===10)setTimeout(()=>toast('🏆 Все кристаллы!','#ffd700'),400);}}
  }

  // Particles
  for(let i=PARTS.length-1;i>=0;i--){const p=PARTS[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.92;p.vy*=.92;p.life-=.033;if(p.life<=0)PARTS.splice(i,1);}
  for(let i=FTXT.length-1;i>=0;i--){const f=FTXT[i];f.y+=f.vy;f.life-=.024;if(f.life<=0)FTXT.splice(i,1);}
  for(let i=RIPPLES.length-1;i>=0;i--){const r=RIPPLES[i];r.r+=3*dt;r.life-=.03*dt;if(r.life<=0)RIPPLES.splice(i,1);}

  // Comet & shooting stars (galaxy)
  if(scene==='galaxy'){
    COM.x+=COM.vx;COM.y+=COM.vy;COM.trail.push({x:COM.x,y:COM.y});if(COM.trail.length>45)COM.trail.shift();if(COM.x>GW+300||COM.y>GH+300)COM.rst();
    stT+=dt;if(stT>80+Math.random()*150){stT=0;GSS.push({x:Math.random()*GW,y:0,vx:(Math.random()-.5)*5,vy:3+Math.random()*4,life:1,trail:[]});}
    for(let i=GSS.length-1;i>=0;i--){const s=GSS[i];s.x+=s.vx;s.y+=s.vy;s.life-=.013;s.trail.push({x:s.x,y:s.y});if(s.trail.length>18)s.trail.shift();if(s.life<=0)GSS.splice(i,1);}
    for(const s of GAL_STARS){s.tw+=s.ts*dt;s.a=.3+.55*Math.abs(Math.sin(s.tw));}
    for(const a of GAL_AST)a.rot+=a.rs*dt;
    for(const a of BELTAST)a.rot+=a.rs*dt;
    for(const s of CLUSTER_STARS){s.ph+=s.ts*dt;s.a=.3+.6*Math.abs(Math.sin(s.ph));}
    for(const d of DUSTWISP){d.x+=d.vx;d.y+=d.vy;d.ph+=.01*dt;if(d.x<0)d.x=GW;if(d.x>GW)d.x=0;if(d.y<0)d.y=GH;if(d.y>GH)d.y=0;}
    for(const st of STATIONS){st.angle+=st.spd*dt;st.x=st.orbitX+Math.cos(st.angle)*st.orbitRx;st.y=st.orbitY+Math.sin(st.angle)*st.orbitRy;}
    PULSAR.phase+=PULSAR.spd*dt;
    // Anomaly pickup
    for(const a of ANOMALIES){
      if(a.found)continue;
      if(Math.hypot(PL.x-a.x,PL.y-a.y)<28+PL.rad){
        a.found=true;anomalyCount++;PL.xp+=25;
        spark(a.x,a.y,'#ffd700',18);floatTxt(a.x,a.y-30,'+25 XP ✨','#ffd700');
        addRipple(a.x-CAM.x,a.y-CAM.y,'#ffd700');
        toast(`✨ Аномалия! ${a.icon} ${a.name}: ${a.desc}`,'#ffd700');
        if(anomalyCount===ANOMALIES.length)setTimeout(()=>toast('🔭 Учёный-первооткрыватель! Все аномалии найдены!','#ffd700'),600);
      }
    }
    // Black hole gravity on player
    const bd=Math.hypot(PL.x-BHOLE.x,PL.y-BHOLE.y);
    if(bd<BHOLE.pull&&bd>BHOLE.r+30){const ba=Math.atan2(BHOLE.y-PL.y,BHOLE.x-PL.x);const f=(1-bd/BHOLE.pull)*BHOLE.pullStr*dt;PL.vx+=Math.cos(ba)*f*50;PL.vy+=Math.sin(ba)*f*50;}

    // ── Warp gate teleport ────────────────────────────────────────
    for(const wg of WARPGATES){
      if(wg.cd>0){wg.cd-=dt;continue;}
      if(Math.hypot(PL.x-wg.x,PL.y-wg.y)<wg.r+PL.rad){
        const dest=WARPGATES[wg.partner];
        if(!dest)continue;
        // Warp!
        const ang=Math.atan2(PL.y-wg.y,PL.x-wg.x);
        PL.x=dest.x+Math.cos(ang)*(dest.r+PL.rad+10);
        PL.y=dest.y+Math.sin(ang)*(dest.r+PL.rad+10);
        wg.cd=WARP_CD; dest.cd=WARP_CD;
        spark(PL.x,PL.y,'#cc44ff',22);
        floatTxt(PL.x,PL.y-30,'ВАРП!','#cc44ff');
        addRipple(PL.x-CAM.x,PL.y-CAM.y,'#cc44ff');
        document.getElementById('warp-flash').classList.remove('pop');
        void document.getElementById('warp-flash').offsetWidth;
        document.getElementById('warp-flash').classList.add('pop');
        toast(`🌀 Телепортация: ${wg.label} → ${dest.label}`,'#cc44ff');
        break;
      }
    }

    // ── Dangerous zones ───────────────────────────────────────────
    let inZone=null;
    for(const z of DANGER_ZONES){if(Math.hypot(PL.x-z.x,PL.y-z.y)<z.r){inZone=z;break;}}
    // Zone enter/leave notification
    if(inZone!==currentZone){
      currentZone=inZone;
      const badge=document.getElementById('zone-badge');
      const tint=document.getElementById('zone-tint');
      if(inZone){
        badge.textContent=inZone.badge;
        badge.style.borderColor=inZone.badgeClr+'66';
        badge.style.color=inZone.badgeClr;
        badge.classList.add('show');
        tint.style.background=inZone.tint;
        tint.classList.add('on');
        setTimeout(()=>badge.classList.remove('show'),3000);
        toast(inZone.name+': '+inZone.desc,inZone.badgeClr);
        document.getElementById('shieldp').style.display='block';
      } else {
        badge.classList.remove('show');
        tint.classList.remove('on');
        invertControls=false; ICE.active=false; fogAlpha=0; SHAKE.str=0;
      }
    }

    // Apply zone effects
    if(inZone){
      if(inZone.effect==='slow'){PL.vx*=(1-inZone.strength*.03);PL.vy*=(1-inZone.strength*.03);}
      if(inZone.effect==='damage'){if(shieldCooldown<=0){shield=Math.max(0,shield-.18*dt);shieldCooldown=0;} if(shield<=0){shield=100;toast('💥 Щит перегружен! Выброс!','#ff4444');spark(PL.x,PL.y,'#ff4444',25);PL.x=SYSTEMS[0].x;PL.y=SYSTEMS[0].y+SYSTEMS[0].r+90;}}
      if(inZone.effect==='invert'){invertControls=true;}
      if(inZone.effect==='fog'){fogAlpha=Math.min(.75,fogAlpha+.012*dt);}
      if(inZone.effect==='ice'){ICE.active=true;ICE.vx=PL.vx;ICE.vy=PL.vy;}
      // Storm lightning bolts
      if(inZone.type==='storm'){
        boltTimer-=dt;
        if(boltTimer<=0){boltTimer=20+Math.random()*25;const pts=[];let bx=inZone.x+(Math.random()-.5)*inZone.r*.8,by=inZone.y+(Math.random()-.5)*inZone.r*.8;pts.push({x:bx,y:by});for(let i=0;i<5;i++){bx+=(Math.random()-.5)*80;by+=40+Math.random()*50;pts.push({x:bx,y:by});}BOLTS.push({pts,life:1});}
        SHAKE.str=1.8;
      } else {SHAKE.str=0;}
    } else {fogAlpha=Math.max(0,fogAlpha-.015*dt);invertControls=false;ICE.active=false;}

    // Update shield
    if(shieldCooldown>0)shieldCooldown-=dt;
    if(!inZone&&shield<100){shield=Math.min(100,shield+.08*dt);} // recharge outside zones
    const sv=document.getElementById('shield-val');
    const sb=document.getElementById('shieldbar');
    if(sv){sv.textContent=Math.round(shield);}
    if(sb){sb.style.width=shield+'%';sb.style.background=shield>60?'linear-gradient(90deg,#44ddff,#0088cc)':shield>25?'linear-gradient(90deg,#ffaa00,#ff5500)':'linear-gradient(90deg,#ff4444,#aa0000)';}

    // Bolts
    for(let i=BOLTS.length-1;i>=0;i--){BOLTS[i].life-=.07*dt;if(BOLTS[i].life<=0)BOLTS.splice(i,1);}

    // Screen shake
    if(SHAKE.str>0){SHAKE.x=(Math.random()-.5)*SHAKE.str*3;SHAKE.y=(Math.random()-.5)*SHAKE.str*2;}
    else{SHAKE.x*=.85;SHAKE.y*=.85;}

  } else {
    for(const s of SYS_STARS){s.tw+=s.ts*dt;s.a=.3+.55*Math.abs(Math.sin(s.tw));}
    for(const a of SYS_AST)a.rot+=a.rs*dt;
    for(const sp of SUBPROFS)sp.angle+=sp.orbitSpd*dt;
    // Animate dev stars
    for(const ds of DEV_STARS){
      if(!ds._phase) ds._phase=Math.random()*Math.PI*2;
      ds._phase=(ds._phase||0)+.018*dt;
      ds._bob=Math.sin(ds._phase)*4;
      ds._pulse=.5+.5*Math.sin(ds._phase*1.3);
      ds._rot=(ds._rot||0)+.008*dt;
      // Dynamic radius for hit detection
      ds._r=16+ds._pulse*4;
    }
  }
  for(const s of FAR_STARS){s.tw+=s.ts*.5*dt;s.a=.12+.38*Math.abs(Math.sin(s.tw));}

  // Parallax (subtle mouse parallax on far stars)
  PAR.x+=(( (mouse.x/cv.width)-.5)*18-PAR.x)*.04*dt;
  PAR.y+=(( (mouse.y/cv.height)-.5)*12-PAR.y)*.04*dt;

  // Camera
  const WW=scene==='galaxy'?GW:SW,WH=scene==='galaxy'?GH:SH;
  const tcx=PL.x-cv.width/2,tcy=PL.y-cv.height/2;
  CAM.x+=(tcx-CAM.x)*.09*dt;CAM.y+=(tcy-CAM.y)*.09*dt;
  CAM.x=Math.max(0,Math.min(WW-cv.width,CAM.x));CAM.y=Math.max(0,Math.min(WH-cv.height,CAM.y));

  // World mouse coords
  mouse.wx=mouse.x+CAM.x;mouse.wy=mouse.y+CAM.y;

  // NEAR detection + hover tooltip
  NEAR=null;hoveredTarget=null;
  let hName='',hDesc='',hColor='';
  if(!introActive&&!MO&&!transitioning){
    if(scene==='system'){
      for(const sp of SUBPROFS){
        const sx=SC.x+Math.cos(sp.angle)*sp.orbitR,sy=SC.y+Math.sin(sp.angle)*sp.orbitR;
        const dist=Math.hypot(PL.x-sx,PL.y-sy);
        const mdist=Math.hypot(mouse.wx-sx,mouse.wy-sy);
        if(dist<sp.r+68){NEAR={_t:'sub',_r:sp,_sx:sx,_sy:sy};hoveredTarget=NEAR;}
        else if(mdist<sp.r+30&&!hoveredTarget){hoveredTarget={_t:'sub',_r:sp,_sx:sx,_sy:sy};hName=sp.name;hDesc=sp.desc.slice(0,60)+'...';hColor=sp.color;}
      }
      // Dev stars proximity
      for(const ds of DEV_STARS){
        const dist=Math.hypot(PL.x-ds.x,PL.y-ds.y);
        const mdist=Math.hypot(mouse.wx-ds.x,mouse.wy-ds.y);
        if(dist<ds._r+60){if(!NEAR)NEAR={_t:'devstar',_r:ds};hoveredTarget={_t:'devstar',_r:ds};}
        else if(mdist<ds._r+24&&!hoveredTarget){hoveredTarget={_t:'devstar',_r:ds};hName=ds.name;hDesc=ds.field;hColor=ds.color;}
      }
    } else {
      for(const s of SYSTEMS){
        const dist=Math.hypot(PL.x-s.x,PL.y-s.y);
        const mdist=Math.hypot(mouse.wx-s.x,mouse.wy-s.y);
        if(dist<s.r+72){NEAR={_t:'sys',_r:s};hoveredTarget=NEAR;}
        else if(mdist<s.r+28&&!hoveredTarget){hoveredTarget={_t:'sys',_r:s};hName=s.name;hDesc=s.sub+(s.locked?' — В разработке':'');hColor=s.color;}
      }
    }
  }
  // Cursor hover effect
  if(hoveredTarget){document.body.classList.add('hovering');}else{document.body.classList.remove('hovering');}
  // Tooltip
  if(hName&&!NEAR){showTooltip(hName,hDesc,mouse.x,mouse.y);}else{hideTooltip();}

  const ipr=document.getElementById('ipr');
  if(NEAR&&!MO&&!introActive){document.getElementById('ipr-name').textContent=NEAR._r.name;ipr.classList.add('show');}
  else ipr.classList.remove('show');

  updHUD();
}


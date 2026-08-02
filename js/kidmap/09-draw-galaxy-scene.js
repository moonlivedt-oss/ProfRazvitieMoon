// ═══════════════════════════════════════════════
// DRAW GALAXY SCENE
// ═══════════════════════════════════════════════
// ── Draw danger zones ────────────────────────────────────────────────────────
function drawDangerZones(){
  for(const z of DANGER_ZONES){
    const pulse=.5+.5*Math.sin(T*1.3+z.x*.001);
    // Zone fill
    const zg=cx.createRadialGradient(z.x,z.y,z.r*.2,z.x,z.y,z.r);
    const clrs={storm:['rgba(100,0,220,.18)','rgba(80,0,180,.06)'],radiation:['rgba(0,200,0,.15)','rgba(0,150,0,.04)'],rift:['rgba(220,0,220,.18)','rgba(180,0,180,.05)'],nebula:['rgba(180,100,0,.15)','rgba(140,60,0,.04)'],freeze:['rgba(0,180,255,.15)','rgba(0,140,200,.04)']};
    const [c1,c2]=clrs[z.type]||['rgba(100,100,100,.1)','transparent'];
    zg.addColorStop(0,c1);zg.addColorStop(.6,c2);zg.addColorStop(1,'transparent');
    cx.beginPath();cx.arc(z.x,z.y,z.r,0,Math.PI*2);cx.fillStyle=zg;cx.fill();
    // Animated border
    cx.save();cx.beginPath();cx.arc(z.x,z.y,z.r,0,Math.PI*2);
    const bclr={storm:'rgba(120,0,255,',radiation:'rgba(0,220,60,',rift:'rgba(220,0,220,',nebula:'rgba(200,130,0,',freeze:'rgba(0,200,255,'}[z.type]||'rgba(150,150,150,';
    cx.strokeStyle=bclr+(0.06+pulse*.05)+')';cx.lineWidth=3+pulse*2;
    cx.setLineDash([10,16]);cx.lineDashOffset=-T*5;cx.stroke();cx.setLineDash([]);cx.restore();
    // Icon label
    cx.font='12px "Exo 2",sans-serif';cx.fillStyle=bclr+'0.35)';cx.textAlign='center';cx.textBaseline='middle';
    cx.fillText(z.name,z.x,z.y-z.r+18);
    // Warning skull if player inside
    if(currentZone===z){
      cx.font='14px serif';cx.globalAlpha=.5+.3*Math.sin(T*4);
      cx.fillText('⚠️',z.x+z.r-24,z.y-z.r+18);cx.globalAlpha=1;
    }
  }
  // Radiation zone animated rings
  for(const z of DANGER_ZONES.filter(z=>z.type==='radiation')){
    for(let i=0;i<3;i++){const rr=z.r*(.3+i*.25)+Math.sin(T*2+i)*15;cx.beginPath();cx.arc(z.x,z.y,rr,0,Math.PI*2);cx.strokeStyle='rgba(0,200,60,.06)';cx.lineWidth=1;cx.stroke();}
  }
  // Time rift spiral
  for(const z of DANGER_ZONES.filter(z=>z.type==='rift')){
    cx.save();cx.translate(z.x,z.y);cx.rotate(T*.4);
    for(let i=0;i<4;i++){cx.beginPath();cx.arc(0,0,z.r*.6,i/4*Math.PI*2,i/4*Math.PI*2+Math.PI*.8);cx.strokeStyle='rgba(200,0,200,.12)';cx.lineWidth=2;cx.stroke();}
    cx.restore();
  }
  // Freeze snowflakes
  for(const z of DANGER_ZONES.filter(z=>z.type==='freeze')){
    for(let i=0;i<8;i++){
      const a=i/8*Math.PI*2+T*.15,r=z.r*(.2+Math.random()*.7);
      const fx=z.x+Math.cos(a)*r,fy=z.y+Math.sin(a)*r;
      cx.save();cx.translate(fx,fy);
      for(let j=0;j<6;j++){cx.beginPath();cx.moveTo(0,0);const ja=j/6*Math.PI*2;cx.lineTo(Math.cos(ja)*5,Math.sin(ja)*5);cx.strokeStyle='rgba(150,230,255,.25)';cx.lineWidth=1;cx.stroke();}
      cx.restore();
    }
  }
}

// ── Draw lightning bolts ──────────────────────────────────────────────────────
function drawBolts(){
  for(const b of BOLTS){
    if(b.pts.length<2)continue;
    cx.save();cx.globalAlpha=b.life*.85;
    cx.beginPath();cx.moveTo(b.pts[0].x,b.pts[0].y);for(let i=1;i<b.pts.length;i++)cx.lineTo(b.pts[i].x,b.pts[i].y);
    cx.strokeStyle='rgba(180,100,255,.5)';cx.lineWidth=4;cx.stroke();
    cx.beginPath();cx.moveTo(b.pts[0].x,b.pts[0].y);for(let i=1;i<b.pts.length;i++)cx.lineTo(b.pts[i].x,b.pts[i].y);
    cx.strokeStyle='#ffffff';cx.lineWidth=1.2;cx.stroke();
    cx.restore();
  }
}

// ── Draw fog overlay ──────────────────────────────────────────────────────────
function drawFog(){
  if(fogAlpha<=0)return;
  const fg=cx.createRadialGradient(cv.width/2,cv.height/2,50,cv.width/2,cv.height/2,cv.width*.7);
  fg.addColorStop(0,'transparent');fg.addColorStop(.5,`rgba(160,100,20,${fogAlpha*.35})`);fg.addColorStop(1,`rgba(140,80,0,${fogAlpha*.7})`);
  cx.fillStyle=fg;cx.fillRect(0,0,cv.width,cv.height);
  // Scanlines effect
  cx.globalAlpha=fogAlpha*.12;
  for(let y=0;y<cv.height;y+=4){cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(0,y,cv.width,2);}
  cx.globalAlpha=1;
}

// ── Draw beacons ──────────────────────────────────────────────────────────────
function drawBeacons(){
  for(const b of BEACONS){
    const blink=.5+.5*Math.sin(T*2.5+b.ph);
    // Pole
    cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(b.x,b.y-28);cx.strokeStyle='rgba(100,120,160,.4)';cx.lineWidth=2;cx.stroke();
    // Light
    cx.beginPath();cx.arc(b.x,b.y-30,4+blink*2,0,Math.PI*2);cx.fillStyle=b.clr;cx.globalAlpha=.5+blink*.5;cx.fill();cx.globalAlpha=1;
    // Glow
    cx.beginPath();cx.arc(b.x,b.y-30,22+blink*10,0,Math.PI*2);cx.fillStyle=b.clr;cx.globalAlpha=blink*.35;cx.fill();cx.globalAlpha=1;
    // Beam upward
    cx.save();cx.globalAlpha=blink*.18;
    const beam=cx.createLinearGradient(b.x,b.y-30,b.x,b.y-110);beam.addColorStop(0,b.clr);beam.addColorStop(1,'transparent');
    cx.beginPath();cx.moveTo(b.x-3,b.y-30);cx.lineTo(b.x+3,b.y-30);cx.lineTo(b.x+7,b.y-110);cx.lineTo(b.x-7,b.y-110);cx.closePath();
    cx.fillStyle=beam;cx.fill();cx.restore();
  }
}

// ── Draw warp gates ────────────────────────────────────────────────────────────
function drawWarpGates(){
  for(const g of WARPGATES){
    const ready=g.cd<=0;
    const pulse=.5+.5*Math.sin(T*1.8+g.angle);
    const prox=Math.hypot(PL.x-g.x,PL.y-g.y)<g.r*3.5;
    cx.save();cx.translate(g.x,g.y);cx.rotate(T*.3*(ready?1:.2)+g.angle);
    // Outer spinning ring
    cx.beginPath();cx.arc(0,0,g.r+10+pulse*5,0,Math.PI*2);
    cx.strokeStyle=ready?g.color+'55':'rgba(80,80,80,.3)';cx.lineWidth=5;cx.stroke();
    // Inner arcs
    for(let seg=0;seg<3;seg++){
      cx.beginPath();cx.arc(0,0,g.r,seg/3*Math.PI*2,seg/3*Math.PI*2+Math.PI*.55);
      cx.strokeStyle=ready?g.color+'dd':'rgba(100,100,100,.4)';cx.lineWidth=2.5;cx.stroke();
    }
    // Center glow / cooldown fill
    if(ready){
      const cg=cx.createRadialGradient(0,0,0,0,0,g.r*.9);cg.addColorStop(0,g.color+'30');cg.addColorStop(1,'transparent');
      cx.beginPath();cx.arc(0,0,g.r*.9,0,Math.PI*2);cx.fillStyle=cg;cx.fill();
      // Inner spin
      cx.rotate(T*.8);cx.beginPath();cx.arc(0,0,g.r*.5,0,Math.PI*1.2);cx.strokeStyle=g.color+'88';cx.lineWidth=1.5;cx.stroke();
    } else {
      // Cooldown arc
      const pct=1-g.cd/WARP_CD;
      cx.beginPath();cx.arc(0,0,g.r*.75,-Math.PI/2,-Math.PI/2+pct*Math.PI*2);
      cx.strokeStyle='rgba(150,150,150,.4)';cx.lineWidth=3;cx.stroke();
    }
    cx.restore();
    // Label + status
    cx.font='9px "Exo 2",sans-serif';cx.textAlign='center';cx.textBaseline='top';
    cx.fillStyle=ready?g.color+'aa':'rgba(100,100,100,.5)';
    cx.fillText(g.label+(ready?'':' ⏳'),g.x,g.y+g.r+7);
    // Proximity hint
    if(prox&&ready){
      cx.font='10px "Exo 2",sans-serif';cx.fillStyle=g.color+'cc';
      cx.textBaseline='bottom';cx.fillText('→ Подойди для телепорта',g.x,g.y-g.r-8);
    }
    // Particles spilling out of ready gates
    if(ready&&Math.random()<.4){
      const ga=Math.random()*Math.PI*2;
      PARTS.push({x:g.x+Math.cos(ga)*g.r*.8,y:g.y+Math.sin(ga)*g.r*.8,
        vx:Math.cos(ga)*(Math.random()*1.5+.5),vy:Math.sin(ga)*(Math.random()*1.5+.5),
        life:.7+Math.random()*.3,c:g.color,r:Math.random()*2+.5});
    }
  }
}

// ── Draw space stations ────────────────────────────────────────────────────────
function drawStation(st){
  cx.save();cx.translate(st.x,st.y);cx.rotate(st.angle*2);
  // Body
  cx.beginPath();cx.rect(-12,-6,24,12);cx.fillStyle='#334455';cx.fill();cx.strokeStyle='#556677';cx.lineWidth=1;cx.stroke();
  // Solar panels
  cx.beginPath();cx.rect(-30,-3,16,6);cx.fillStyle='#224488';cx.fill();cx.strokeStyle='#3366aa';cx.lineWidth=1;cx.stroke();
  cx.beginPath();cx.rect(14,-3,16,6);cx.fillStyle='#224488';cx.fill();cx.strokeStyle='#3366aa';cx.lineWidth=1;cx.stroke();
  // Central dome
  cx.beginPath();cx.arc(0,0,5,0,Math.PI*2);cx.fillStyle='#557799';cx.fill();
  // Antenna
  cx.beginPath();cx.moveTo(0,-6);cx.lineTo(0,-14);cx.strokeStyle='rgba(100,200,255,.6)';cx.lineWidth=1;cx.stroke();
  cx.beginPath();cx.arc(0,-14,2,0,Math.PI*2);cx.fillStyle='#aaddff';cx.globalAlpha=.7+.3*Math.sin(T*4);cx.fill();cx.globalAlpha=1;
  cx.restore();
}

// ── Draw dust wisps ────────────────────────────────────────────────────────────
function drawDustWisps(){
  for(const d of DUSTWISP){
    const a=d.a*(.5+.5*Math.abs(Math.sin(d.ph)));
    cx.beginPath();cx.arc(d.x,d.y,d.r,0,Math.PI*2);
    cx.fillStyle=d.clr+`,${a})`;cx.fill();
  }
}

// ── Draw cluster stars ─────────────────────────────────────────────────────────
function drawClusters(){
  for(const s of CLUSTER_STARS){
    cx.beginPath();cx.arc(s.x,s.y,s.r,0,Math.PI*2);cx.fillStyle=s.clr;cx.globalAlpha=s.a;cx.fill();cx.globalAlpha=1;
  }
}

// ── Draw asteroid belt ─────────────────────────────────────────────────────────
function drawBelt(){
  for(const a of BELTAST){
    cx.save();cx.translate(a.x,a.y);cx.rotate(a.rot);cx.globalAlpha=a.a;
    cx.beginPath();
    for(let i=0;i<=6;i++){const ag=(i/6)*Math.PI*2,rr=a.r*(.6+Math.sin(i*11+a.x)*.4);i===0?cx.moveTo(Math.cos(ag)*rr,Math.sin(ag)*rr):cx.lineTo(Math.cos(ag)*rr,Math.sin(ag)*rr);}
    cx.closePath();cx.fillStyle=a.c;cx.fill();cx.globalAlpha=1;cx.restore();
  }
}

// ── Draw pulsar ────────────────────────────────────────────────────────────────
function drawPulsar(){
  const {x,y,r,phase}=PULSAR;
  const blink=Math.pow(Math.abs(Math.sin(phase)),6);
  // Pulse rings
  for(let i=3;i>0;i--){
    cx.beginPath();cx.arc(x,y,r+i*28*blink,0,Math.PI*2);
    cx.strokeStyle=`rgba(180,240,255,${blink*.12*i})`;cx.lineWidth=2;cx.stroke();
  }
  // Cross beams
  if(blink>.5){
    cx.save();cx.globalAlpha=blink*.5;
    for(let a=0;a<4;a++){
      cx.beginPath();cx.moveTo(x,y);const ang=a/4*Math.PI*2;
      cx.lineTo(x+Math.cos(ang)*r*5*blink,y+Math.sin(ang)*r*5*blink);
      cx.strokeStyle='rgba(150,220,255,.6)';cx.lineWidth=1.5;cx.stroke();
    }
    cx.restore();
  }
  // Core
  const pg=cx.createRadialGradient(x,y,0,x,y,r);pg.addColorStop(0,'#ffffff');pg.addColorStop(.4,'#aaddff');pg.addColorStop(1,'#003366');
  cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fillStyle=pg;cx.fill();
  // Label
  cx.font='10px "Exo 2",sans-serif';cx.fillStyle='rgba(150,220,255,.45)';cx.textAlign='center';cx.textBaseline='top';cx.fillText('⚡ Пульсар',x,y+r+6);
}

// ── Draw black hole ────────────────────────────────────────────────────────────
function drawBlackHole(){
  const {x,y,r}=BHOLE;
  // Accretion disk rings
  for(let i=5;i>0;i--){cx.beginPath();cx.arc(x,y,r+i*16,0,Math.PI*2);cx.strokeStyle=`hsla(${275+i*10},80%,55%,${.04*i})`;cx.lineWidth=i*3;cx.stroke();}
  // Rotating disk
  cx.save();cx.translate(x,y);cx.rotate(T*.4);
  const dg=cx.createRadialGradient(0,0,r*.3,0,0,r*2.6);dg.addColorStop(0,'rgba(180,40,255,.3)');dg.addColorStop(.5,'rgba(100,0,180,.15)');dg.addColorStop(1,'transparent');
  cx.beginPath();cx.ellipse(0,0,r*2.6,r*1.0,0,0,Math.PI*2);cx.fillStyle=dg;cx.fill();cx.restore();
  // Event horizon
  const eg=cx.createRadialGradient(x,y,0,x,y,r);eg.addColorStop(0,'#000');eg.addColorStop(.7,'#06000e');eg.addColorStop(1,'rgba(80,0,120,.5)');
  cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fillStyle=eg;cx.fill();
  cx.font='11px "Exo 2",sans-serif';cx.fillStyle='rgba(190,100,255,.5)';cx.textAlign='center';cx.textBaseline='top';cx.fillText('⚫ Чёрная Дыра',x,y+r+6);
}

function drawGalaxy(){
  cx.fillStyle=`rgb(${Math.round(BG_CUR.r+1)},${Math.round(BG_CUR.g+2)},${Math.round(BG_CUR.b+9)})`;cx.fillRect(0,0,cv.width,cv.height);
  // Cursor spotlight
  if(!introActive){
    const sg=cx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,200);
    sg.addColorStop(0,'rgba(80,0,180,.05)');sg.addColorStop(1,'transparent');
    cx.fillStyle=sg;cx.fillRect(0,0,cv.width,cv.height);
  }
  for(const s of FAR_STARS){cx.beginPath();cx.arc(s.x+PAR.x,s.y+PAR.y,s.r,0,Math.PI*2);cx.fillStyle=`rgba(255,255,255,${s.a})`;cx.fill();}
  cx.save();cx.translate(-CAM.x+SHAKE.x,-CAM.y+SHAKE.y);
  // grid
  cx.strokeStyle='rgba(60,90,200,.025)';cx.lineWidth=1;
  for(let x=0;x<GW;x+=200){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,GH);cx.stroke();}
  for(let y=0;y<GH;y+=200){cx.beginPath();cx.moveTo(0,y);cx.lineTo(GW,y);cx.stroke();}
  NEBULAE.forEach(drawNeb);
  drawDangerZones();
  drawDustWisps();
  drawClusters();
  for(const s of GAL_STARS){cx.beginPath();cx.arc(s.x,s.y,s.r,0,Math.PI*2);cx.fillStyle=s.clr;cx.globalAlpha=s.a;cx.fill();cx.globalAlpha=1;}
  // Shooting stars
  for(const s of GSS){for(let i=1;i<s.trail.length;i++){const f=i/s.trail.length;cx.beginPath();cx.moveTo(s.trail[i-1].x,s.trail[i-1].y);cx.lineTo(s.trail[i].x,s.trail[i].y);cx.strokeStyle=`rgba(255,255,210,${f*s.life*.6})`;cx.lineWidth=f*2.5;cx.stroke();}cx.beginPath();cx.arc(s.x,s.y,1.5,0,Math.PI*2);cx.fillStyle=`rgba(255,255,200,${s.life})`;cx.fill();}
  // Comet
  if(COM.trail.length>1){for(let i=1;i<COM.trail.length;i++){const f=i/COM.trail.length;cx.beginPath();cx.moveTo(COM.trail[i-1].x,COM.trail[i-1].y);cx.lineTo(COM.trail[i].x,COM.trail[i].y);cx.strokeStyle=`rgba(255,220,100,${f*.55})`;cx.lineWidth=f*3.5;cx.stroke();}cx.beginPath();cx.arc(COM.x,COM.y,5,0,Math.PI*2);cx.fillStyle='#fffacc';cx.fill();}
  GAL_AST.forEach(drawAst);
  drawBelt();
  drawBlackHole();
  drawPulsar();
  drawBeacons();
  drawWarpGates();
  STATIONS.forEach(drawStation);
  drawBolts();
  // Constellation lines
  const prog=SYSTEMS[0];
  for(const s of SYSTEMS.slice(1)){cx.beginPath();cx.moveTo(prog.x,prog.y);cx.lineTo(s.x,s.y);cx.strokeStyle='rgba(80,120,255,.04)';cx.lineWidth=1;cx.setLineDash([4,14]);cx.stroke();cx.setLineDash([]);}
  // Solar systems
  // Anomalies
  for(const a of ANOMALIES){
    if(a.found)continue;
    const bob=Math.sin(T*2+a.x*.01)*4,pulse=.5+.5*Math.sin(T*3+a.x*.01);
    const gg=cx.createRadialGradient(a.x,a.y+bob,0,a.x,a.y+bob,30);gg.addColorStop(0,'rgba(255,215,0,.3)');gg.addColorStop(1,'transparent');
    cx.beginPath();cx.arc(a.x,a.y+bob,30,0,Math.PI*2);cx.fillStyle=gg;cx.fill();
    cx.font='18px serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(a.icon,a.x,a.y+bob);
    cx.font='bold 10px "Exo 2",sans-serif';cx.fillStyle=`rgba(255,215,0,${.5+pulse*.4})`;cx.textBaseline='top';cx.fillText(a.name,a.x,a.y+bob+14);
  }
  SYSTEMS.forEach(s=>drawGalSystem(s));

  // Particles
  for(const p of PARTS){cx.beginPath();cx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);cx.fillStyle=p.c;cx.globalAlpha=p.life;cx.fill();cx.globalAlpha=1;}
  for(const f of FTXT){cx.font=`bold 12px 'Orbitron',monospace`;cx.fillStyle=f.c;cx.globalAlpha=f.life;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(f.t,f.x,f.y);cx.globalAlpha=1;}
  // Ripples
  for(const r of RIPPLES){cx.beginPath();cx.arc(r.x+CAM.x,r.y+CAM.y,r.r,0,Math.PI*2);cx.strokeStyle=r.c.replace(/[\d.]+\)$/,r.life*.6+')');cx.lineWidth=2;cx.stroke();}
  // Trail + player
  for(let i=0;i<PL.trail.length;i++){const p=PL.trail[i],f=i/PL.trail.length;cx.beginPath();cx.arc(p.x,p.y,2.5+f*2,0,Math.PI*2);cx.fillStyle=getTrailColor(i,PL.trail.length,p.b);cx.fill();}
  drawAstronaut(PL.x,PL.y);
  // Near highlight
  if(NEAR&&NEAR._t==='sys'){const s=NEAR._r;cx.beginPath();cx.arc(s.x,s.y,s.r+18,0,Math.PI*2);cx.strokeStyle=s.color+'88';cx.lineWidth=2;cx.setLineDash([8,8]);cx.lineDashOffset=-T*9;cx.stroke();cx.setLineDash([]);}
  cx.restore();
  // Lens flares (screen-space)
  {const pb=Math.pow(Math.abs(Math.sin(PULSAR.phase)),6);
   if(pb>.3){const sx=PULSAR.x-CAM.x+SHAKE.x,sy=PULSAR.y-CAM.y+SHAKE.y;if(sx>-100&&sx<cv.width+100)drawLensFlare(sx,sy,pb*.7,180,240,255);}
   const ps=SYSTEMS[0],pd=Math.hypot(PL.x-ps.x,PL.y-ps.y);
   if(pd<450){drawLensFlare(ps.x-CAM.x,ps.y-CAM.y,(1-pd/450)*.4,100,200,255);}
  }
  drawFog();
  drawGalMinimap();drawVignette();
}

function drawGalSystem(s){
  const {x,y,r,color,glow,icon,name,locked}=s;
  const pulse=.5+.5*Math.sin(T*1.1+x*.001);
  const isHov=hoveredTarget?._r===s;
  // glow
  const ag=cx.createRadialGradient(x,y,r*.3,x,y,r*3.2);ag.addColorStop(0,glow);ag.addColorStop(1,'transparent');
  cx.beginPath();cx.arc(x,y,r*3.2,0,Math.PI*2);cx.fillStyle=ag;cx.fill();
  // ring
  cx.beginPath();cx.arc(x,y,r+9+pulse*7,0,Math.PI*2);cx.strokeStyle=color+'22';cx.lineWidth=2;cx.stroke();
  // disc (unlocked)
  if(!locked){cx.save();cx.translate(x,y);cx.rotate(T*.07);cx.beginPath();cx.ellipse(0,0,r*1.5,r*.3,.25,0,Math.PI*2);cx.strokeStyle=color+'44';cx.lineWidth=7;cx.stroke();cx.restore();}
  // body
  const sc=isHov?1.06:1;
  const pg=cx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r*sc);pg.addColorStop(0,locked?'#252535':color+'cc');pg.addColorStop(.65,locked?'#0d0d1c':color+'55');pg.addColorStop(1,'#020410');
  cx.beginPath();cx.arc(x,y,r*sc,0,Math.PI*2);cx.fillStyle=pg;cx.fill();cx.strokeStyle=locked?'#252535':color+(isHov?'ff':'aa');cx.lineWidth=locked?1:2;cx.stroke();
  // icon/lock
  cx.font=`${locked?r*.5:r*.6}px serif`;cx.textAlign='center';cx.textBaseline='middle';
  if(locked){cx.globalAlpha=.28;cx.fillText('🔒',x,y);cx.globalAlpha=1;}else cx.fillText(icon,x,y);
  // label
  cx.font=`bold 13px 'Exo 2',sans-serif`;cx.fillStyle=locked?'rgba(255,255,255,.24)':'#fff';cx.textBaseline='top';cx.fillText(name,x,y+r*sc+10);
  if(locked){cx.font='11px "Exo 2",sans-serif';cx.fillStyle='rgba(255,100,100,.5)';cx.fillText('В разработке',x,y+r*sc+27);}
  else if(isHov){cx.font='10px "Exo 2",sans-serif';cx.fillStyle='rgba(100,200,255,.65)';cx.fillText('🖱 клик для входа',x,y-r*sc-15);}
  else{const dist=Math.hypot(PL.x-x,PL.y-y);if(dist<r*4){const alpha=Math.max(0,1-(dist-r-20)/(r*3));cx.font='10px "Exo 2",sans-serif';cx.fillStyle=`rgba(100,200,255,${alpha*.55})`;cx.fillText('→ E или клик',x,y-r-15);}}
}


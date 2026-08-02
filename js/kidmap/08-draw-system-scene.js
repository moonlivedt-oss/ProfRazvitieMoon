// ═══════════════════════════════════════════════
// DRAW SYSTEM SCENE
// ═══════════════════════════════════════════════
function drawSystem(){
  cx.fillStyle=`rgb(${Math.round(BG_CUR.r)},${Math.round(BG_CUR.g)},${Math.round(BG_CUR.b)})`;cx.fillRect(0,0,cv.width,cv.height);
  // Cursor spotlight
  if(!introActive){
    const sg=cx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,180);
    sg.addColorStop(0,'rgba(0,150,255,.04)');sg.addColorStop(1,'transparent');
    cx.fillStyle=sg;cx.fillRect(0,0,cv.width,cv.height);
  }
  for(const s of FAR_STARS){cx.beginPath();cx.arc(s.x+PAR.x,s.y+PAR.y,s.r,0,Math.PI*2);cx.fillStyle=`rgba(255,255,255,${s.a})`;cx.fill();}
  cx.save();cx.translate(-CAM.x,-CAM.y);
  // grid
  cx.strokeStyle='rgba(50,80,180,.025)';cx.lineWidth=1;
  for(let x=0;x<SW;x+=200){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,SH);cx.stroke();}
  for(let y=0;y<SH;y+=200){cx.beginPath();cx.moveTo(0,y);cx.lineTo(SW,y);cx.stroke();}
  for(const s of SYS_STARS){cx.beginPath();cx.arc(s.x,s.y,s.r,0,Math.PI*2);cx.fillStyle=s.clr;cx.globalAlpha=s.a;cx.fill();cx.globalAlpha=1;}
  SYS_AST.forEach(drawAst);

  // Speed lines (world space)
  for(const sl of SPEEDLINES){cx.save();cx.globalAlpha=sl.life*.6;const ang=Math.atan2(sl.vy,sl.vx);cx.beginPath();cx.moveTo(sl.x,sl.y);cx.lineTo(sl.x+Math.cos(ang+Math.PI)*sl.len,sl.y+Math.sin(ang+Math.PI)*sl.len);const slg=cx.createLinearGradient(sl.x,sl.y,sl.x+Math.cos(ang+Math.PI)*sl.len,sl.y+Math.sin(ang+Math.PI)*sl.len);slg.addColorStop(0,'rgba(0,255,136,.8)');slg.addColorStop(1,'transparent');cx.strokeStyle=slg;cx.lineWidth=1.5;cx.stroke();cx.restore();}

  // Orbit paths with wake arc
  for(const sp of SUBPROFS){
    cx.beginPath();cx.arc(SC.x,SC.y,sp.orbitR,0,Math.PI*2);
    cx.strokeStyle='rgba(80,120,255,.04)';cx.lineWidth=1;cx.setLineDash([2,10]);cx.stroke();cx.setLineDash([]);
    // Wake arc (sweeps 60° behind planet)
    for(let seg=0;seg<14;seg++){
      const sa=sp.angle-Math.PI*.45+seg/14*Math.PI*.45;
      const ea=sp.angle-Math.PI*.45+(seg+1)/14*Math.PI*.45;
      const frac=(seg+1)/14;
      const alpha=Math.round(frac*30).toString(16).padStart(2,'0');
      cx.beginPath();cx.arc(SC.x,SC.y,sp.orbitR,sa,ea);
      cx.strokeStyle=sp.color+alpha;cx.lineWidth=2.5;cx.stroke();
    }
  }
  // Lines center → planets
  for(const sp of SUBPROFS){
    const sx=SC.x+Math.cos(sp.angle)*sp.orbitR,sy=SC.y+Math.sin(sp.angle)*sp.orbitR;
    cx.beginPath();cx.moveTo(SC.x,SC.y);cx.lineTo(sx,sy);cx.strokeStyle=sp.color+'12';cx.lineWidth=1;cx.stroke();
  }

  drawCentralStar();

  // Sub-prof planets
  for(const sp of SUBPROFS){
    const sx=SC.x+Math.cos(sp.angle)*sp.orbitR,sy=SC.y+Math.sin(sp.angle)*sp.orbitR;
    const isNear=NEAR?._r===sp;
    const isMHover=hoveredTarget?._r===sp&&!isNear;
    drawSubProf(sp,sx,sy,isNear,isMHover);
  }

  // Crystals
  CRYS.forEach(drawCrystal);

  // Dev stars
  DEV_STARS.forEach(drawDevStar);

  // Ripples
  for(const r of RIPPLES){cx.beginPath();cx.arc(r.x+CAM.x,r.y+CAM.y,r.r,0,Math.PI*2);cx.strokeStyle=r.c.replace(/[\d.]+\)$/,r.life*.6+')');cx.lineWidth=2;cx.stroke();}

  // Particles & float texts
  for(const p of PARTS){cx.beginPath();cx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);cx.fillStyle=p.c;cx.globalAlpha=p.life;cx.fill();cx.globalAlpha=1;}
  for(const f of FTXT){cx.font=`bold 12px 'Orbitron',monospace`;cx.fillStyle=f.c;cx.globalAlpha=f.life;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(f.t,f.x,f.y);cx.globalAlpha=1;}

  // Trail + player
  for(let i=0;i<PL.trail.length;i++){const p=PL.trail[i],f=i/PL.trail.length;cx.beginPath();cx.arc(p.x,p.y,2.5+f*2,0,Math.PI*2);cx.fillStyle=getTrailColor(i,PL.trail.length,p.b);cx.fill();}
  drawAstronaut(PL.x,PL.y);

  // Near highlight ring
  if(NEAR&&NEAR._t==='sub'){const sp=NEAR._r;const sx=SC.x+Math.cos(sp.angle)*sp.orbitR,sy=SC.y+Math.sin(sp.angle)*sp.orbitR;cx.beginPath();cx.arc(sx,sy,sp.r+18,0,Math.PI*2);cx.strokeStyle=sp.color+'88';cx.lineWidth=2;cx.setLineDash([7,7]);cx.lineDashOffset=-T*9;cx.stroke();cx.setLineDash([]);}
  cx.restore();
  // Central star lens flare
  {const pd=Math.hypot(PL.x-SC.x,PL.y-SC.y);
   if(pd<700){drawLensFlare(SC.x-CAM.x,SC.y-CAM.y,(1-pd/700)*.5,255,200,80);}
  }
  drawSysMinimap();
  drawVignette();
}

function drawCentralStar(){
  const x=SC.x,y=SC.y,r=90,pulse=.5+.5*Math.sin(T*1.3);
  // Lens flare beams
  cx.save();cx.translate(x,y);cx.rotate(T*.04);
  for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2,r2=r+80+pulse*30;cx.beginPath();cx.moveTo(Math.cos(a)*(r+5),Math.sin(a)*(r+5));cx.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);cx.strokeStyle=`rgba(255,230,100,${.04+pulse*.04})`;cx.lineWidth=3;cx.stroke();}
  cx.restore();
  // Multi-layer glow
  for(let i=4;i>0;i--){const g=cx.createRadialGradient(x,y,0,x,y,r*(1+i*.55));g.addColorStop(0,`rgba(255,200,50,${.05*i})`);g.addColorStop(1,'transparent');cx.beginPath();cx.arc(x,y,r*(1+i*.55),0,Math.PI*2);cx.fillStyle=g;cx.fill();}
  // Body
  const pg=cx.createRadialGradient(x-r*.25,y-r*.25,0,x,y,r);pg.addColorStop(0,'#fffbe0');pg.addColorStop(.3,'#ffe060');pg.addColorStop(.65,'#ff8c00');pg.addColorStop(1,'#1a0000');
  cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fillStyle=pg;cx.fill();cx.strokeStyle='rgba(255,220,100,.55)';cx.lineWidth=2;cx.stroke();
  // Surface shimmer
  cx.save();cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.clip();cx.beginPath();cx.ellipse(x,y+r*.2,r*.7,r*.1,0,0,Math.PI*2);cx.strokeStyle='rgba(255,255,200,.1)';cx.lineWidth=8;cx.stroke();cx.restore();
  // Scan beam
  cx.save();cx.translate(x,y);cx.rotate(T*.3);
  const scanG=cx.createLinearGradient(0,0,r*3.5,0);
  scanG.addColorStop(0,'rgba(100,200,255,.18)');scanG.addColorStop(1,'transparent');
  cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,r*3.5,-.08,.08);cx.closePath();cx.fillStyle=scanG;cx.fill();
  cx.restore();
  // Icon
  cx.font=`${r*.55}px serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('💻',x,y);
  cx.font=`bold 14px 'Orbitron',monospace`;cx.fillStyle='#fff';cx.textBaseline='top';cx.fillText('Программирование',x,y+r+12);
  cx.font=`11px 'Exo 2',sans-serif`;cx.fillStyle='rgba(255,210,80,.6)';cx.fillText('Солнечная система IT',x,y+r+30);
}

function drawSubProf(sp,sx,sy,isNear,isMHover){
  const r=sp.r,pulse=.5+.5*Math.sin(T*1.4+sp.angle*2);
  const scale=isNear||isMHover?1.08:1;
  // Glow
  const ag=cx.createRadialGradient(sx,sy,r*.2,sx,sy,r*2.8*scale);ag.addColorStop(0,sp.color+'44');ag.addColorStop(1,'transparent');
  cx.beginPath();cx.arc(sx,sy,r*2.8*scale,0,Math.PI*2);cx.fillStyle=ag;cx.fill();
  // Ring
  cx.beginPath();cx.arc(sx,sy,r*scale+7+pulse*5,0,Math.PI*2);cx.strokeStyle=sp.color+'2a';cx.lineWidth=1.5;cx.stroke();
  // Body
  const pg=cx.createRadialGradient(sx-r*.3,sy-r*.3,0,sx,sy,r*scale);pg.addColorStop(0,sp.color+'cc');pg.addColorStop(.6,sp.color+'55');pg.addColorStop(1,'#020410');
  cx.beginPath();cx.arc(sx,sy,r*scale,0,Math.PI*2);cx.fillStyle=pg;cx.fill();cx.strokeStyle=sp.color+(isNear||isMHover?'cc':'88');cx.lineWidth=isNear?2:1.5;cx.stroke();
  // Icon
  cx.font=`${r*scale*.7}px serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(sp.icon,sx,sy);
  // Visited checkmark
  if(VISITED.has(sp.id)){
    cx.font='12px serif';cx.fillStyle='#00ff88';cx.textAlign='right';cx.textBaseline='top';
    cx.fillText('✓',sx+r*scale*.85,sy-r*scale*.85);
  }
  // Name
  cx.font=`${isNear?'bold ':''}11px 'Exo 2',sans-serif`;cx.fillStyle=isNear?'#fff':'rgba(255,255,255,.75)';cx.textBaseline='top';cx.fillText(sp.name,sx,sy+r*scale+7);
  // E/click hint
  if(isNear){cx.font='10px "Exo 2",sans-serif';cx.fillStyle=`rgba(100,200,255,.7)`;cx.fillText('E / 🖱 клик',sx,sy-r*scale-15);}
  else if(isMHover){cx.font='10px "Exo 2",sans-serif';cx.fillStyle=`rgba(100,200,255,.5)`;cx.fillText('🖱 клик',sx,sy-r*scale-14);}
}


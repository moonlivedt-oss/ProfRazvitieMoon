// ═══════════════════════════════════════════════
// MINIMAPS
// ═══════════════════════════════════════════════
function drawSysMinimap(){
  const mw=210, mh=210, pad=4;
  const mx=cv.width-mw-14, my=14;
  const sx=mw/SW, sy=mh/SH;
  cx.save(); cx.translate(mx,my);

  // Drop shadow
  cx.shadowColor='rgba(0,0,0,.7)'; cx.shadowBlur=18;
  cx.fillStyle='rgba(0,4,18,.96)';
  cx.beginPath(); cx.roundRect(0,0,mw,mh,10); cx.fill();
  cx.shadowBlur=0;

  // Border glow
  cx.strokeStyle='rgba(255,150,50,.5)'; cx.lineWidth=1.5;
  cx.beginPath(); cx.roundRect(0,0,mw,mh,10); cx.stroke();
  // Inner accent line
  cx.strokeStyle='rgba(255,150,50,.12)'; cx.lineWidth=.5;
  cx.beginPath(); cx.roundRect(3,3,mw-6,mh-6,8); cx.stroke();

  // Title bar
  cx.fillStyle='rgba(255,150,50,.08)';
  cx.fillRect(0,0,mw,18);
  cx.font='bold 9px "Orbitron",monospace'; cx.fillStyle='rgba(255,200,100,.8)';
  cx.textAlign='center'; cx.textBaseline='middle';
  cx.fillText('💻 СИСТЕМА ПРОГРАММИРОВАНИЯ', mw/2, 9);

  // Clip to content area
  cx.beginPath(); cx.rect(pad,20,mw-pad*2,mh-24); cx.clip();

  const oy=20, ch=mh-24;
  const scx=v=>pad+(v/SW)*(mw-pad*2);
  const scy=v=>oy+(v/SH)*ch;

  // Orbits
  for(const sp of SUBPROFS){
    cx.beginPath(); cx.arc(scx(SC.x),scy(SC.y),sp.orbitR*sx*(mw-pad*2)/mw,0,Math.PI*2);
    cx.strokeStyle='rgba(100,160,255,.12)'; cx.lineWidth=.8; cx.stroke();
  }
  // Central star
  cx.beginPath(); cx.arc(scx(SC.x),scy(SC.y),6,0,Math.PI*2);
  cx.fillStyle='#ffcc44'; cx.fill();
  cx.strokeStyle='rgba(255,200,80,.6)'; cx.lineWidth=1; cx.stroke();

  // Danger zone hint (system has no zones but keep structure)
  // Planet dots with color + visited check
  for(const sp of SUBPROFS){
    const spx=SC.x+Math.cos(sp.angle)*sp.orbitR;
    const spy=SC.y+Math.sin(sp.angle)*sp.orbitR;
    cx.beginPath(); cx.arc(scx(spx),scy(spy),4,0,Math.PI*2);
    cx.fillStyle=sp.color; cx.fill();
    if(VISITED.has(sp.id)){
      cx.strokeStyle='#00ff88'; cx.lineWidth=1.5; cx.stroke();
    }
  }
  // Crystals
  for(const c of CRYS){
    if(c.got) continue;
    cx.beginPath(); cx.arc(scx(c.x),scy(c.y),2.5,0,Math.PI*2);
    cx.fillStyle='rgba(100,220,255,.8)'; cx.fill();
  }
  // Viewport rect
  cx.strokeStyle='rgba(255,255,255,.18)'; cx.lineWidth=1;
  cx.strokeRect(scx(CAM.x),scy(CAM.y),(cv.width/SW)*(mw-pad*2),(cv.height/SH)*ch);

  // Player dot (bright, pulsing)
  const pp=.6+.4*Math.abs(Math.sin(T*3));
  cx.beginPath(); cx.arc(scx(PL.x),scy(PL.y),4,0,Math.PI*2);
  cx.fillStyle=`rgba(255,255,255,${pp})`; cx.fill();
  cx.strokeStyle='#64C8FF'; cx.lineWidth=1.5; cx.stroke();

  // Legend at bottom
  cx.restore(); cx.save(); cx.translate(mx,my);
  cx.font='8px "Exo 2",sans-serif'; cx.textAlign='left'; cx.textBaseline='middle';
  cx.fillStyle='rgba(255,200,100,.5)'; cx.fillText('◯ планеты',6,mh-7);
  cx.fillStyle='rgba(100,220,255,.5)'; cx.fillText('◇ кристаллы',70,mh-7);
  cx.fillStyle='rgba(255,255,255,.5)'; cx.fillText('● ты',150,mh-7);
  cx.restore();
}

function drawGalMinimap(){
  const mw=220, mh=165, pad=4;
  const mx=cv.width-mw-14, my=14;
  const sx=(mw-pad*2)/GW, sy=(mh-24)/GH;
  cx.save(); cx.translate(mx,my);

  // Drop shadow
  cx.shadowColor='rgba(0,0,0,.7)'; cx.shadowBlur=18;
  cx.fillStyle='rgba(0,3,16,.96)';
  cx.beginPath(); cx.roundRect(0,0,mw,mh,10); cx.fill();
  cx.shadowBlur=0;

  // Border
  cx.strokeStyle='rgba(100,200,255,.45)'; cx.lineWidth=1.5;
  cx.beginPath(); cx.roundRect(0,0,mw,mh,10); cx.stroke();
  cx.strokeStyle='rgba(100,200,255,.1)'; cx.lineWidth=.5;
  cx.beginPath(); cx.roundRect(3,3,mw-6,mh-6,8); cx.stroke();

  // Title
  cx.fillStyle='rgba(100,200,255,.08)'; cx.fillRect(0,0,mw,18);
  cx.font='bold 9px "Orbitron",monospace'; cx.fillStyle='rgba(140,210,255,.85)';
  cx.textAlign='center'; cx.textBaseline='middle';
  cx.fillText('🌌 ГАЛАКТИКА ПРОФЕССИЙ', mw/2, 9);

  const oy=20, ch=mh-24;
  const scx=v=>pad+v*sx, scy=v=>oy+v*sy;

  cx.beginPath(); cx.rect(pad,oy,mw-pad*2,ch); cx.clip();

  // Nebula blobs
  for(const n of NEBULAE){
    const ng=cx.createRadialGradient(scx(n.x),scy(n.y),0,scx(n.x),scy(n.y),n.rx*sx*1.2);
    ng.addColorStop(0,n.c.replace(/[\d.]+\)$/,'.18)')); ng.addColorStop(1,'transparent');
    cx.beginPath(); cx.arc(scx(n.x),scy(n.y),n.rx*sx*1.2,0,Math.PI*2);
    cx.fillStyle=ng; cx.fill();
  }

  // Danger zones
  for(const z of DANGER_ZONES){
    const zclr={storm:'rgba(120,0,255,',radiation:'rgba(0,200,60,',rift:'rgba(200,0,200,',nebula:'rgba(200,130,0,',freeze:'rgba(0,200,255,'}[z.type]+'0.25)';
    const pulse=.5+.5*Math.sin(T*2+z.x*.001);
    cx.beginPath(); cx.arc(scx(z.x),scy(z.y),z.r*sx,0,Math.PI*2);
    cx.strokeStyle=zclr; cx.lineWidth=1+pulse*.5; cx.stroke();
  }

  // Asteroid belt (dotted ring)
  for(let i=0;i<20;i++){
    const a=i/20*Math.PI*2;
    cx.beginPath(); cx.arc(scx(GW/2+Math.cos(a)*1100),scy(GH/2+Math.sin(a)*1000),1.2,0,Math.PI*2);
    cx.fillStyle='rgba(180,160,100,.3)'; cx.fill();
  }

  // Warp gates
  for(const wg of WARPGATES){
    cx.beginPath(); cx.arc(scx(wg.x),scy(wg.y),3.5,0,Math.PI*2);
    cx.strokeStyle=wg.cd>0?'rgba(100,100,100,.4)':wg.color+'cc';
    cx.lineWidth=1.5; cx.stroke();
  }

  // Anomalies
  for(const a of ANOMALIES){
    if(a.found)continue;
    cx.beginPath(); cx.arc(scx(a.x),scy(a.y),3,0,Math.PI*2);
    cx.fillStyle=`rgba(255,215,0,${.5+.4*Math.abs(Math.sin(T*2+a.x))})`; cx.fill();
  }

  // Black hole
  cx.beginPath(); cx.arc(scx(BHOLE.x),scy(BHOLE.y),5,0,Math.PI*2);
  cx.fillStyle='rgba(120,0,180,.7)'; cx.fill();

  // Pulsar blink
  const pb=Math.pow(Math.abs(Math.sin(PULSAR.phase)),6);
  cx.beginPath(); cx.arc(scx(PULSAR.x),scy(PULSAR.y),3+pb*3,0,Math.PI*2);
  cx.fillStyle=`rgba(180,240,255,${.4+pb*.5})`; cx.fill();

  // Solar systems
  for(const s of SYSTEMS){
    cx.beginPath(); cx.arc(scx(s.x),scy(s.y),Math.max(4,s.r*sx*1.2),0,Math.PI*2);
    cx.fillStyle=s.locked?'rgba(40,40,70,.8)':s.color+'aa'; cx.fill();
    cx.strokeStyle=s.locked?'rgba(80,80,120,.5)':s.color+'ee'; cx.lineWidth=1; cx.stroke();
    // Label under large enough dots
    if(!s.locked){
      cx.font='7px "Exo 2",sans-serif'; cx.fillStyle='rgba(255,255,255,.6)';
      cx.textAlign='center'; cx.textBaseline='top';
      cx.fillText('IT',scx(s.x),scy(s.y)+s.r*sx+2);
    }
  }

  // Viewport rect
  cx.strokeStyle='rgba(255,255,255,.22)'; cx.lineWidth=1;
  cx.setLineDash([3,3]);
  cx.strokeRect(scx(CAM.x),scy(CAM.y),(cv.width/GW)*(mw-pad*2),(cv.height/GH)*ch);
  cx.setLineDash([]);

  // Player dot
  const pp=.6+.4*Math.abs(Math.sin(T*3));
  cx.beginPath(); cx.arc(scx(PL.x),scy(PL.y),4.5,0,Math.PI*2);
  cx.fillStyle=`rgba(255,255,255,${pp})`; cx.fill();
  cx.strokeStyle='#64C8FF'; cx.lineWidth=2; cx.stroke();
  // Heading indicator
  if(PL.moving){
    const ha=Math.atan2(PL.vy,PL.vx);
    cx.beginPath(); cx.moveTo(scx(PL.x),scy(PL.y));
    cx.lineTo(scx(PL.x)+Math.cos(ha)*9,scy(PL.y)+Math.sin(ha)*9);
    cx.strokeStyle='rgba(100,200,255,.7)'; cx.lineWidth=1.5; cx.stroke();
  }

  // Legend
  cx.restore(); cx.save(); cx.translate(mx,my);
  cx.font='7.5px "Exo 2",sans-serif'; cx.textBaseline='middle';
  const leg=[['rgba(100,200,255,.6)','⬤ система'],['rgba(255,215,0,.6)','◆ аномалия'],['rgba(120,0,200,.7)','⬤ ч.дыра'],['rgba(200,0,200,.5)','○ варп']];
  leg.forEach(([clr,lbl],i)=>{cx.fillStyle=clr;cx.textAlign='left';cx.fillText(lbl,6+i*52,mh-7);});
  cx.restore();
}
function drawVignette(){
  const CW=cv.width,CH=cv.height;
  const v=cx.createRadialGradient(CW/2,CH/2,CH*.22,CW/2,CH/2,CH*.95);
  v.addColorStop(0,'transparent');v.addColorStop(.6,'rgba(0,0,14,.1)');v.addColorStop(1,'rgba(0,0,10,.72)');
  cx.fillStyle=v;cx.fillRect(0,0,CW,CH);
  // Subtle CRT scanlines
  cx.globalAlpha=.016;
  for(let y=0;y<CH;y+=3){cx.fillStyle='#000';cx.fillRect(0,y,CW,1.2);}
  cx.globalAlpha=1;
}


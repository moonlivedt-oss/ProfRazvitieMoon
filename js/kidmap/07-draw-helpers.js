// ═══════════════════════════════════════════════
// DRAW HELPERS
// ═══════════════════════════════════════════════
function drawAst(a){
  cx.save();cx.translate(a.x,a.y);cx.rotate(a.rot);cx.globalAlpha=a.a;
  cx.beginPath();for(let i=0;i<=7;i++){const ag=(i/7)*Math.PI*2,rr=a.r*(.65+Math.sin(i*13.7+a.x)*.35);i===0?cx.moveTo(Math.cos(ag)*rr,Math.sin(ag)*rr):cx.lineTo(Math.cos(ag)*rr,Math.sin(ag)*rr);}
  cx.closePath();cx.fillStyle=a.c;cx.fill();cx.globalAlpha=1;cx.restore();
}
function drawNeb(n){
  cx.save();cx.translate(n.x,n.y);cx.rotate(n.rot);
  const g=cx.createRadialGradient(0,0,0,0,0,Math.max(n.rx,n.ry));g.addColorStop(0,n.c);g.addColorStop(1,'transparent');
  cx.scale(n.rx/Math.max(n.rx,n.ry),n.ry/Math.max(n.rx,n.ry));cx.beginPath();cx.arc(0,0,Math.max(n.rx,n.ry),0,Math.PI*2);cx.fillStyle=g;cx.fill();cx.restore();
}
// ── Draw dev star ────────────────────────────────────────────────────────────
function drawDevStar(ds){
  const bob=ds._bob||0, pulse=ds._pulse||.5, r=ds._r||16, rot=ds._rot||0;
  const isNear=NEAR?._r===ds||hoveredTarget?._r===ds;

  cx.save(); cx.translate(ds.x, ds.y+bob);

  // Outer glow halo
  const halo=cx.createRadialGradient(0,0,r*.4,0,0,r*3.5);
  halo.addColorStop(0,ds.color+'55'); halo.addColorStop(.5,ds.color+'18'); halo.addColorStop(1,'transparent');
  cx.beginPath(); cx.arc(0,0,r*3.5,0,Math.PI*2);
  cx.fillStyle=halo; cx.fill();

  // Rotating sparkle rays (6 points)
  cx.save(); cx.rotate(rot);
  for(let i=0;i<6;i++){
    const a=i/6*Math.PI*2;
    const rLen=r*(1.8+pulse*.6);
    cx.beginPath();
    cx.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5);
    cx.lineTo(Math.cos(a)*rLen,Math.sin(a)*rLen);
    cx.strokeStyle=ds.color+(isNear?'cc':'88');
    cx.lineWidth=isNear?2:1.2; cx.stroke();
  }
  cx.restore();

  // Rotating inner cross (offset angle)
  cx.save(); cx.rotate(-rot*1.5);
  for(let i=0;i<4;i++){
    const a=i/4*Math.PI*2+Math.PI/4;
    cx.beginPath();
    cx.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);
    cx.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3);
    cx.strokeStyle=ds.color+'55'; cx.lineWidth=1; cx.stroke();
  }
  cx.restore();

  // Star body — 5-point star
  cx.save(); cx.rotate(rot*.5);
  cx.beginPath();
  for(let i=0;i<10;i++){
    const a=i/10*Math.PI*2-Math.PI/2;
    const sr=i%2===0?r:r*.42;
    i===0?cx.moveTo(Math.cos(a)*sr,Math.sin(a)*sr):cx.lineTo(Math.cos(a)*sr,Math.sin(a)*sr);
  }
  cx.closePath();
  // Gradient fill
  const sg=cx.createRadialGradient(0,-r*.2,0,0,0,r);
  sg.addColorStop(0,'#ffffff'); sg.addColorStop(.3,ds.color); sg.addColorStop(1,ds.color+'88');
  cx.fillStyle=sg; cx.fill();
  cx.strokeStyle=isNear?'#ffffff':ds.color+'cc';
  cx.lineWidth=isNear?1.5:1; cx.stroke();
  cx.restore();

  // Visited checkmark
  if(ds.visited){
    cx.font='bold 10px sans-serif'; cx.fillStyle='#00ff88';
    cx.textAlign='center'; cx.textBaseline='middle';
    cx.fillText('✓',r*.6,-r*.6);
  }

  // Icon inside star
  cx.font=`${r*.7}px serif`; cx.textAlign='center'; cx.textBaseline='middle';
  cx.globalAlpha=.85; cx.fillText(ds.icon,0,1); cx.globalAlpha=1;

  // Name label (always visible, fades with proximity)
  const labelAlpha=isNear?1:.45+pulse*.25;
  cx.globalAlpha=labelAlpha;
  cx.font=`bold 10px 'Orbitron',monospace`; cx.fillStyle=ds.color;
  cx.textAlign='center'; cx.textBaseline='top';
  cx.fillText(ds.name.split(' ').slice(-1)[0], 0, r+6); // last name only
  cx.globalAlpha=1;

  // Field tag (only when near)
  if(isNear){
    cx.font=`9px 'Exo 2',sans-serif`; cx.fillStyle='rgba(255,255,255,.6)';
    cx.textBaseline='top'; cx.fillText(ds.field, 0, r+18);
    // Pulsing ring hint
    cx.beginPath(); cx.arc(0,0,r+14+pulse*6,0,Math.PI*2);
    cx.strokeStyle=ds.color+'66'; cx.lineWidth=1.5;
    cx.setLineDash([5,8]); cx.lineDashOffset=-rot*40; cx.stroke(); cx.setLineDash([]);
  }

  cx.restore();
}

function drawCrystal(c){
  if(c.got)return;
  const bob=Math.sin(T*2+c.bo)*3,pulse=.5+.5*Math.sin(T*3+c.po);
  cx.save();cx.translate(c.x,c.y+bob);cx.rotate(T*.5+c.po);
  cx.beginPath();cx.moveTo(0,-c.r*1.4);cx.lineTo(c.r,0);cx.lineTo(0,c.r*1.4);cx.lineTo(-c.r,0);cx.closePath();
  const cg=cx.createLinearGradient(-c.r,-c.r,c.r,c.r);cg.addColorStop(0,'#aaf8ff');cg.addColorStop(.5,'#40c8ff');cg.addColorStop(1,'#0066ff');
  cx.fillStyle=cg;cx.fill();cx.strokeStyle='rgba(255,255,255,.45)';cx.lineWidth=1;cx.stroke();cx.restore();
  const gg=cx.createRadialGradient(c.x,c.y+bob,0,c.x,c.y+bob,c.r*3);gg.addColorStop(0,`rgba(100,200,255,${.14+pulse*.16})`);gg.addColorStop(1,'transparent');
  cx.beginPath();cx.arc(c.x,c.y+bob,c.r*3,0,Math.PI*2);cx.fillStyle=gg;cx.fill();
}
function drawAstronaut(px,py){
  const fr=PL.frame,mv=PL.moving,b=PL.boost>0;
  const bob=mv?Math.sin(fr*.3)*1.8:0;
  const zc=currentZone;
  const baseSuit=getSuitColor();
  const suit=!zc?baseSuit:zc.type==='radiation'?'#aaffcc':zc.type==='storm'?'#ccaaff':zc.type==='freeze'?'#aaeeff':baseSuit;
  const visor=b?'#00ff99':(!zc?'#40a0ff':(zc.badgeClr||'#40a0ff'));

  cx.save();cx.translate(px,py);

  // Shadow
  cx.beginPath();cx.ellipse(0,18,11,3.5,0,0,Math.PI*2);cx.fillStyle='rgba(0,0,0,.22)';cx.fill();

  // Jet flames (behind body)
  if(mv||b){
    const ma=Math.atan2(PL.vy||0,PL.vx||0);
    const tx=-Math.cos(ma),ty=-Math.sin(ma);
    const jl=b?36+Math.sin(T*18)*10:18+Math.sin(T*12)*5;
    for(let j=0;j<2;j++){
      const off=(j-.5)*7;
      const bx=tx*(-5)+Math.sin(off)*2+bob*.2, by=ty*(-5)+Math.cos(off)*2+bob*.2;
      const tipX=bx+tx*jl+(Math.random()-.5)*4, tipY=by+ty*jl+(Math.random()-.5)*4;
      const fg=cx.createLinearGradient(bx,by,tipX,tipY);
      const fc=b?'0,255,136':'100,170,255';
      fg.addColorStop(0,`rgba(${fc},.75)`);fg.addColorStop(.5,`rgba(${fc},.2)`);fg.addColorStop(1,'transparent');
      cx.beginPath();
      cx.moveTo(bx-Math.sin(ma)*4,by+Math.cos(ma)*4);
      cx.lineTo(tipX+(Math.random()-.5)*3,tipY+(Math.random()-.5)*3);
      cx.lineTo(bx+Math.sin(ma)*4,by-Math.cos(ma)*4);
      cx.closePath();cx.fillStyle=fg;cx.fill();
      // bright core
      const ig=cx.createLinearGradient(bx,by,bx+tx*jl*.5,by+ty*jl*.5);
      ig.addColorStop(0,'rgba(255,255,255,.8)');ig.addColorStop(1,'transparent');
      cx.beginPath();cx.moveTo(bx-Math.sin(ma)*1.8,by+Math.cos(ma)*1.8);cx.lineTo(bx+tx*jl*.5,by+ty*jl*.5);cx.lineTo(bx+Math.sin(ma)*1.8,by-Math.cos(ma)*1.8);cx.closePath();cx.fillStyle=ig;cx.fill();
    }
    // Nozzle glow
    const ng=cx.createRadialGradient(0,bob*.2,0,0,bob*.2,13+(b?4:0));
    ng.addColorStop(0,b?'rgba(0,255,136,.35)':'rgba(100,200,255,.28)');ng.addColorStop(1,'transparent');
    cx.beginPath();cx.arc(0,bob*.2,13+(b?4:0),0,Math.PI*2);cx.fillStyle=ng;cx.fill();
  }

  // Boost aura
  if(b){
    const ba=.12+Math.sin(T*9)*.07;
    cx.beginPath();cx.arc(0,bob,34,0,Math.PI*2);cx.strokeStyle=`rgba(0,255,136,${ba})`;cx.lineWidth=2.5;cx.stroke();
    cx.beginPath();cx.arc(0,bob,24,0,Math.PI*2);cx.strokeStyle=`rgba(0,255,136,${ba*.5})`;cx.lineWidth=1;cx.stroke();
  }

  // Legs
  const ls=mv?Math.sin(fr*.3)*4:0;
  cx.beginPath();cx.roundRect(-8,8+bob+ls,7,14,3);cx.fillStyle=suit;cx.fill();cx.strokeStyle='rgba(100,130,200,.4)';cx.lineWidth=.8;cx.stroke();
  cx.beginPath();cx.roundRect(1,8+bob-ls,7,14,3);cx.fillStyle=suit;cx.fill();cx.strokeStyle='rgba(100,130,200,.4)';cx.lineWidth=.8;cx.stroke();
  cx.beginPath();cx.roundRect(-9,21+bob+ls,8,5,2);cx.fillStyle='rgba(55,75,140,.85)';cx.fill();
  cx.beginPath();cx.roundRect(0,21+bob-ls,8,5,2);cx.fillStyle='rgba(55,75,140,.85)';cx.fill();

  // Arms
  const as=mv?Math.sin(fr*.3)*5:0;
  cx.beginPath();cx.roundRect(-18,-6+bob+as,8,15,3);cx.fillStyle=suit;cx.fill();cx.strokeStyle='rgba(100,130,200,.4)';cx.lineWidth=.8;cx.stroke();
  cx.beginPath();cx.roundRect(10,-6+bob-as,8,15,3);cx.fillStyle=suit;cx.fill();cx.strokeStyle='rgba(100,130,200,.4)';cx.lineWidth=.8;cx.stroke();
  // Gloves
  cx.beginPath();cx.arc(-14,9+bob+as*.5,3.5,0,Math.PI*2);cx.fillStyle='rgba(70,90,160,.9)';cx.fill();
  cx.beginPath();cx.arc(14,9+bob-as*.5,3.5,0,Math.PI*2);cx.fillStyle='rgba(70,90,160,.9)';cx.fill();

  // Torso
  const tg=cx.createLinearGradient(-10,-12+bob,10,10+bob);
  tg.addColorStop(0,'rgba(255,255,255,.14)');tg.addColorStop(.35,suit);tg.addColorStop(1,'rgba(0,0,0,.18)');
  cx.beginPath();cx.roundRect(-10,-12+bob,20,22,6);cx.fillStyle=tg;cx.fill();
  cx.strokeStyle='rgba(140,170,240,.32)';cx.lineWidth=1;cx.stroke();
  // Chest display
  cx.beginPath();cx.roundRect(-5,-5+bob,10,8,2);cx.fillStyle='rgba(0,60,140,.65)';cx.fill();
  cx.beginPath();cx.arc(0,-2+bob,3.2,0,Math.PI*2);
  cx.fillStyle=visor;cx.globalAlpha=.75+Math.sin(T*4)*.18;cx.fill();cx.globalAlpha=1;

  // Helmet shell
  const hg=cx.createRadialGradient(-3,-17+bob,0,0,-14+bob,12);
  hg.addColorStop(0,'rgba(255,255,255,.22)');hg.addColorStop(.5,'rgba(180,210,255,.08)');hg.addColorStop(1,'rgba(70,110,180,.06)');
  cx.beginPath();cx.arc(0,-14+bob,12,0,Math.PI*2);cx.fillStyle='#ddeeff';cx.fill();
  cx.strokeStyle='rgba(150,185,255,.38)';cx.lineWidth=1.4;cx.stroke();
  cx.beginPath();cx.arc(0,-14+bob,12,0,Math.PI*2);cx.fillStyle=hg;cx.fill();
  // Visor
  const vg=cx.createRadialGradient(-2.5,-15.5+bob,0,0,-14+bob,8.5);
  vg.addColorStop(0,'rgba(255,255,255,.18)');vg.addColorStop(.25,visor+'99');vg.addColorStop(1,'rgba(0,5,25,.65)');
  cx.beginPath();cx.arc(0,-14+bob,8.5,0,Math.PI*2);cx.fillStyle=vg;cx.fill();
  // Glint
  cx.beginPath();cx.arc(-3,-17+bob,2.2,0,Math.PI*2);cx.fillStyle='rgba(255,255,255,.32)';cx.fill();
  cx.beginPath();cx.arc(-1.5,-15.5+bob,.9,0,Math.PI*2);cx.fillStyle='rgba(255,255,255,.5)';cx.fill();
  // Antenna
  cx.beginPath();cx.moveTo(4,-25+bob);cx.lineTo(6,-30+bob);cx.strokeStyle='rgba(180,205,255,.55)';cx.lineWidth=1;cx.stroke();
  cx.beginPath();cx.arc(6,-30+bob,1.5,0,Math.PI*2);
  cx.fillStyle=b?'#00ff88':'rgba(100,220,255,.85)';cx.globalAlpha=.65+.35*Math.sin(T*6);cx.fill();cx.globalAlpha=1;
  // Suit icon on chest
  const si=getSuitIcon();
  if(si&&si!=='✦'){cx.font='8px serif';cx.textAlign='center';cx.textBaseline='middle';cx.globalAlpha=.8;cx.fillText(si,0,-2+bob);cx.globalAlpha=1;}

  cx.restore();
}


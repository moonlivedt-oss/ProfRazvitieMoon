// ════════════════════════════════════════════════════
// SPLASH SCREEN
// ════════════════════════════════════════════════════
(function initSplash() {
  // Generate random stars
  const starsContainer = document.getElementById('splash-stars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'splash-star';
    const size = 1 + Math.random() * 2.5;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      --dur:${2+Math.random()*4}s; --delay:${Math.random()*4}s;
    `;
    starsContainer.appendChild(s);
  }

  // Draw mini preview canvas
  const sc = document.getElementById('splash-canvas');
  sc.width = 340; sc.height = 200;
  const sCtx = sc.getContext('2d');

  // Background gradient
  const grad = sCtx.createLinearGradient(0,0,340,200);
  grad.addColorStop(0, '#0a0a2e');
  grad.addColorStop(1, '#1a0a3a');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0,0,340,200);

  // Draw mini house
  sCtx.fillStyle = '#8B4513';
  sCtx.fillRect(90, 100, 160, 95);
  // Roof
  sCtx.fillStyle = '#DC143C';
  sCtx.beginPath(); sCtx.moveTo(70,100); sCtx.lineTo(170,40); sCtx.lineTo(270,100); sCtx.fill();
  // Door
  sCtx.fillStyle = '#5a2d0c';
  sCtx.fillRect(151,145,38,50);
  // Windows
  sCtx.fillStyle = '#00bcd4';
  sCtx.fillRect(100,115,40,36);
  sCtx.fillRect(210,115,40,36);
  // Stars
  function drawMiniStar(x,y,r,clr){
    sCtx.fillStyle=clr; sCtx.beginPath();
    for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2;const rr=i%2===0?r:r*0.4;sCtx.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a));}
    sCtx.closePath(); sCtx.fill();
  }
  drawMiniStar(50,40,18,'#FFD700');
  drawMiniStar(290,30,14,'#FFD700');
  drawMiniStar(310,70,10,'#FFF44F');
  // Text
  sCtx.fillStyle='#fff'; sCtx.font='bold 16px sans-serif'; sCtx.textAlign='center';
  sCtx.fillText('МОЙ ДОМ',170,178);
  // Animate a blinking star
  let blink = 0;
  function animateSplashCanvas() {
    if (!document.getElementById('splash-screen')) return;
    blink += 0.05;
    sCtx.globalAlpha = 0.6 + 0.4*Math.sin(blink);
    drawMiniStar(50,40,18,'#FFD700');
    sCtx.globalAlpha = 1;
    requestAnimationFrame(animateSplashCanvas);
  }
  animateSplashCanvas();
})();

function hideSplash() {
  const splash = document.getElementById('splash-screen');
  if (!splash) return;
  splash.classList.add('hiding');
  setTimeout(() => { splash.style.display = 'none'; }, 650);
}

// Escape key on splash → skip to game
document.addEventListener('keydown', function splashKey(e) {
  const splash = document.getElementById('splash-screen');
  if (splash && splash.style.display !== 'none' && e.key === 'Escape') {
    hideSplash();
    document.removeEventListener('keydown', splashKey);
  }
});


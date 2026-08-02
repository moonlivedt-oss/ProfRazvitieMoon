// ═══════════════════════════════════════════════
// MOBILE DETECTION — runs immediately, hides desktop panels
// ═══════════════════════════════════════════════
(function applyMobileUI(){
  var isMob = (
    navigator.maxTouchPoints > 0 ||
    'ontouchstart' in window ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  );
  if(!isMob) return;
  window._IS_MOBILE = true;
  // IDs to hide immediately
  var hideIds = ['tl','questp','suit-btn','suit-panel','ctrl','cur'];
  // Show IDs
  var showIds = ['mob-tabs','touch'];
  function applyNow(){
    hideIds.forEach(function(id){
      var el = document.getElementById(id);
      if(el){ el.style.setProperty('display','none','important'); }
    });
    showIds.forEach(function(id){
      var el = document.getElementById(id);
      if(el){
        if(id==='mob-tabs') el.style.setProperty('display','flex','important');
        else el.style.setProperty('display','block','important');
      }
    });
    document.body.style.cursor = 'auto';
  }
  // Run now (elements may already exist if script is inline after HTML)
  applyNow();
  // Also run after DOM ready to catch any late renders
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', applyNow);
  }
  // And again after a short delay as extra insurance
  setTimeout(applyNow, 100);
  setTimeout(applyNow, 500);
  // MutationObserver: if anything tries to restore display on hidden elements, re-hide immediately
  document.addEventListener('DOMContentLoaded', function(){
    var guard = ['tl','questp','suit-btn','suit-panel','ctrl','cur'];
    guard.forEach(function(id){
      var el = document.getElementById(id);
      if(!el) return;
      new MutationObserver(function(){
        if(el.style.display !== 'none'){
          el.style.setProperty('display','none','important');
        }
      }).observe(el, {attributes:true, attributeFilter:['style']});
    });
  });
})();

// ═══════════════════════════════════════════════
// CANVAS
// ═══════════════════════════════════════════════
const cv=document.getElementById('c'), cx=cv.getContext('2d');
function rsz(){cv.width=innerWidth;cv.height=innerHeight;}
rsz();addEventListener('resize',rsz);

// ═══════════════════════════════════════════════
// SCENES: 'system' | 'galaxy'
// ═══════════════════════════════════════════════
let scene='galaxy', transitioning=false, introActive=true, frozen=true;

// ═══════════════════════════════════════════════
// WORLD SIZES
// ═══════════════════════════════════════════════
const SW=2400,SH=2400; // system world
const GW=3200,GH=2600; // galaxy world
const SC={x:SW/2,y:SH/2};  // system center

// ═══════════════════════════════════════════════
// MOUSE
// ═══════════════════════════════════════════════
const mouse={x:innerWidth/2,y:innerHeight/2,wx:SW/2,wy:SH/2};
const curEl=document.getElementById('cur');
const trailEl=curEl.querySelector('.trail');
let trailX=innerWidth/2, trailY=innerHeight/2;
let hoveredTarget=null;

addEventListener('mousemove',e=>{
  mouse.x=e.clientX; mouse.y=e.clientY;
  curEl.style.left=e.clientX+'px'; curEl.style.top=e.clientY+'px';
  // world coords
  mouse.wx=e.clientX+CAM.x; mouse.wy=e.clientY+CAM.y;
});
addEventListener('click',e=>{
  if(introActive||MO||transitioning)return;
  if(hoveredTarget) doInteract(hoveredTarget);
});
addEventListener('mousedown',()=>document.body.classList.add('clicking'));
addEventListener('mouseup',()=>document.body.classList.remove('clicking'));


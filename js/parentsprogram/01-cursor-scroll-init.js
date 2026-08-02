/* ================================================================
   ⚙️  КОНФИГ AI
   ================================================================
   ВАЖНО: НЕ храните рабочий API-ключ в этом файле — он попадает
   в браузер и виден любому через «Просмотр кода страницы».
   Для продакшена вызывайте модель через серверный прокси
   (Cloudflare Worker / Vercel / Netlify Function), а ключ держите
   в переменной окружения на сервере. Пустой ключ = сообщение-заглушка.
   ================================================================ */
const AI_CONFIG = {
  key:   '',
  model: 'openai/gpt-oss-120b:free',
};
/* ================================================================ */

/* CURSOR */
const cd=document.getElementById('cur-dot'),cr=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cd.style.left=mx+'px';cd.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;cr.style.left=rx+'px';cr.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.rm-step,.uni-card,.q-card,.testi,.sal-card,.tab').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('h'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('h'));
});

/* SCROLL PROGRESS */
const spb=document.getElementById('spb');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;spb.style.width=(window.scrollY/max*100)+'%';},{passive:true});

/* SECTION SCROLLING */
const SECTIONS=['verdict','roadmap','market','salary','unis','map','compare','daily','specs','questions','stories','calc','report'];
function scrollSection(id){const el=document.getElementById('sec-'+id);if(!el)return;const top=el.getBoundingClientRect().top+window.scrollY-68;window.scrollTo({top,behavior:'smooth'});}

/* MINIMAP */
const mm=document.getElementById('minimap');
window.addEventListener('scroll',()=>{
  mm.classList.toggle('show',window.scrollY>300);
  const dots=document.querySelectorAll('.mm-dot');
  dots.forEach(d=>{
    const sec=document.getElementById('sec-'+d.dataset.section);
    if(!sec)return;
    const r=sec.getBoundingClientRect();
    d.classList.toggle('active',r.top<=200&&r.bottom>200);
  });
},{passive:true});
document.querySelectorAll('.mm-dot').forEach(d=>d.addEventListener('click',()=>scrollSection(d.dataset.section)));


/* ── SPECIALIZATIONS ── */
const SPECS=[
  {icon:'⚙️',color:'#2563eb',name:'Backend-разработчик',salary:'160–350k ₽',desc:'Создаёт «внутренности» приложений — базы данных, серверную логику, API. Пользователи его работу не видят, но именно он отвечает за то, чтобы всё работало быстро и надёжно.',skills:['Python / Go / Java','Базы данных (SQL)','Docker','REST API']},
  {icon:'🎨',color:'#7c3aed',name:'Frontend-разработчик',salary:'130–280k ₽',desc:'Создаёт то, что видит пользователь: кнопки, анимации, формы. Работает на стыке программирования и дизайна. Нужно чувство эстетики и понимание UX.',skills:['JavaScript / TypeScript','React / Vue','CSS / HTML','Дизайн-системы']},
  {icon:'📱',color:'#0891b2',name:'Мобильный разработчик',salary:'150–320k ₽',desc:'Создаёт приложения для iOS и Android. Его работа у каждого в кармане. Высокий спрос — мобильного трафика больше чем десктопного.',skills:['Swift (iOS)','Kotlin (Android)','React Native','Flutter']},
  {icon:'🤖',color:'#059669',name:'ML / AI инженер',salary:'200–600k ₽',desc:'Разрабатывает алгоритмы машинного обучения и нейросети. Самое быстрорастущее направление c 2024 года. Требует сильной математики.',skills:['Python','PyTorch / TensorFlow','Математика/статистика','Большие данные']},
  {icon:'🔒',color:'#dc2626',name:'DevOps / Cloud инженер',salary:'180–400k ₽',desc:'Обеспечивает чтобы приложения работали стабильно, разворачивает серверную инфраструктуру, автоматизирует процессы разработки.',skills:['Linux','Docker / Kubernetes','CI/CD','AWS / Yandex Cloud']},
  {icon:'🎮',color:'#d97706',name:'Разработчик игр',salary:'100–280k ₽',desc:'Создаёт видеоигры — от мобильных казуалок до AAA-проектов. Требует сочетания технических навыков с пониманием геймдизайна.',skills:['C# / C++','Unity / Unreal Engine','Физика','Игровая математика']},
];
const sg=document.getElementById('specs-grid');
SPECS.forEach((s,i)=>{
  const el=document.createElement('div');
  el.style.cssText='background:var(--surface);border-radius:var(--r-lg);border:1px solid var(--border);padding:24px;box-shadow:var(--shadow-sm);opacity:0;transform:translateY(14px);transition:opacity .5s ease '+i*.07+'s,transform .5s ease '+i*.07+'s,box-shadow .2s;cursor:default;';
  el.onmouseenter=()=>el.style.boxShadow='var(--shadow-md)';
  el.onmouseleave=()=>el.style.boxShadow='var(--shadow-sm)';
  el.innerHTML=`
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      <div style="width:46px;height:46px;border-radius:14px;background:${s.color}18;border:1px solid ${s.color}30;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">${s.icon}</div>
      <div>
        <div style="font-size:15px;font-weight:600;color:var(--navy);margin-bottom:2px;">${s.name}</div>
        <div style="font-size:13px;font-weight:600;color:${s.color};">${s.salary}</div>
      </div>
    </div>
    <div style="font-size:14px;color:var(--text2);line-height:1.7;margin-bottom:14px;">${s.desc}</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">${s.skills.map(sk=>`<span style="font-size:11px;padding:3px 10px;border-radius:10px;background:${s.color}10;color:${s.color};border:1px solid ${s.color}20;font-weight:500;">${sk}</span>`).join('')}</div>`;
  sg.appendChild(el);
  setTimeout(()=>{const io3=new IntersectionObserver(e=>{if(e[0].isIntersecting){el.style.opacity='1';el.style.transform='none';io3.unobserve(el);}},{threshold:.1});io3.observe(el);},50);
});

/* ── AI PANEL ── */
function openAI(){document.getElementById('ai-panel').classList.add('open');document.getElementById('ai-overlay').classList.add('open');document.getElementById('ai-fab').style.display='none';document.getElementById('ai-input').focus();}
function closeAI(){document.getElementById('ai-panel').classList.remove('open');document.getElementById('ai-overlay').classList.remove('open');document.getElementById('ai-fab').style.display='flex';}
function addMsg(text,role){
  const msgs=document.getElementById('ai-msgs');
  const d=document.createElement('div');d.className='msg '+role;
  const now=new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  d.innerHTML=`<div class="msg-avatar">${role==='ai'?'AI':'Вы'}</div><div><div class="msg-bubble">${text}</div><div class="msg-time">${now}</div></div>`;
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
}
function addTyping(){const msgs=document.getElementById('ai-msgs');const d=document.createElement('div');d.className='msg ai';d.id='typing-ind';d.innerHTML=`<div class="msg-avatar">AI</div><div class="typing-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
async function sendMsg(){
  const input=document.getElementById('ai-input');const text=input.value.trim();if(!text)return;
  input.value='';input.style.height='';
  document.getElementById('ai-quickq').style.display='none';
  addMsg(text,'user');document.getElementById('ai-send-btn').disabled=true;addTyping();
  const SYS=`Ты — AI-советник на платформе PROFразвитие. Пользователь изучает профессию «Программирование» для своего ребёнка. Отвечай по-русски, кратко (2–4 предложения), конкретно и честно. Без markdown.`;
  try{
    if(!AI_CONFIG.key){document.getElementById('typing-ind')?.remove();addMsg('⚠️ API-ключ не указан. Вставьте ключ в AI_CONFIG.key в начале скрипта.','ai');document.getElementById('ai-send-btn').disabled=false;return;}
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':AI_CONFIG.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:AI_CONFIG.model,max_tokens:500,system:SYS,messages:[{role:'user',content:text}]})});
    const data=await res.json();
    document.getElementById('typing-ind')?.remove();
    addMsg(data.content?.[0]?.text||'Не удалось ответить.','ai');
  }catch(e){document.getElementById('typing-ind')?.remove();addMsg('Нет подключения. Попробуйте позже.','ai');}
  document.getElementById('ai-send-btn').disabled=false;
}
function askQuick(btn){document.getElementById('ai-input').value=btn.textContent;sendMsg();}
const ta=document.getElementById('ai-input');
ta.addEventListener('input',()=>{ta.style.height='';ta.style.height=Math.min(ta.scrollHeight,120)+'px';});
ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg();}});

/* MAGNETIC BUTTONS */
document.querySelectorAll('.btn-primary,.ai-btn,.cta-btn-p').forEach(btn=>{
  document.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy);
    if(d<80){const p=1-d/80;btn.style.transform=`translate(${dx*p*.3}px,${dy*p*.3}px)`;}
    else btn.style.transform='';
  });
});


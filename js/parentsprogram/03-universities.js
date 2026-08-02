/* ── UNIVERSITIES ── */
const UNIS=[
  {logo:'🔵',name:'МФТИ',city:'Долгопрудный, Московская обл.',rating:'★ 9.4',
   cost:'от 400 000 ₽/год',ege:'96',cat:'Москва',prog:'Прикладная математика и информатика',
   url:'https://mipt.ru',
   photo:'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=240&fit=crop&q=80'},
  {logo:'🟠',name:'НИУ ВШЭ',city:'Москва',rating:'★ 9.1',
   cost:'от 550 000 ₽/год',ege:'92',cat:'Москва',prog:'Программная инженерия, ИИ',
   url:'https://hse.ru',
   photo:'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=240&fit=crop&q=80'},
  {logo:'🔴',name:'МГУ им. Ломоносова',city:'Москва',rating:'★ 9.0',
   cost:'от 400 000 ₽/год',ege:'94',cat:'Москва',prog:'Математика и компьютерные науки',
   url:'https://msu.ru',
   photo:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&h=240&fit=crop&q=80'},
  {logo:'🟡',name:'МГТУ им. Баумана',city:'Москва',rating:'★ 8.7',
   cost:'от 300 000 ₽/год',ege:'85',cat:'Москва',prog:'Информатика и системы управления',
   url:'https://bmstu.ru',
   photo:'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&h=240&fit=crop&q=80'},
  {logo:'🟢',name:'ИТМО',city:'Санкт-Петербург',rating:'★ 9.3',
   cost:'от 320 000 ₽/год',ege:'89',cat:'СПб',prog:'Программирование и ИИ, Информатика',
   url:'https://itmo.ru',
   photo:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=240&fit=crop&q=80'},
  {logo:'🟣',name:'СПбГУ',city:'Санкт-Петербург',rating:'★ 8.8',
   cost:'от 300 000 ₽/год',ege:'84',cat:'СПб',prog:'Математика, программирование',
   url:'https://spbu.ru',
   photo:'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&h=240&fit=crop&q=80'},
  {logo:'🔵',name:'СПбПУ Петра Великого',city:'Санкт-Петербург',rating:'★ 8.5',
   cost:'от 260 000 ₽/год',ege:'80',cat:'СПб',prog:'Компьютерные науки и технологии',
   url:'https://spbstu.ru',
   photo:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=240&fit=crop&q=80'},
  {logo:'⚪',name:'УрФУ',city:'Екатеринбург',rating:'★ 8.3',
   cost:'от 200 000 ₽/год',ege:'74',cat:'Регионы',prog:'Фундаментальная информатика',
   url:'https://urfu.ru',
   photo:'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=240&fit=crop&q=80'},
  {logo:'🟤',name:'НГУ',city:'Новосибирск',rating:'★ 8.6',
   cost:'от 220 000 ₽/год',ege:'82',cat:'Регионы',prog:'Информационные технологии',
   url:'https://nsu.ru',
   photo:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=240&fit=crop&q=80'},
  {logo:'🔶',name:'КФУ',city:'Казань',rating:'★ 8.1',
   cost:'от 180 000 ₽/год',ege:'70',cat:'Регионы',prog:'Прикладная математика и информатика',
   url:'https://kpfu.ru',
   photo:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=240&fit=crop&q=80'},
];

const uniFilters=['Все','Москва','СПб','Регионы'];
const ufEl=document.getElementById('uni-filters');
let uniFilter='Все';
let activeUni=null;

function openUniModal(u){
  activeUni=u;
  document.getElementById('uni-modal-img').src=u.photo;
  document.getElementById('uni-modal-img').alt=u.name;
  document.getElementById('uni-modal-logo').textContent=u.logo;
  document.getElementById('uni-modal-rating').textContent=u.rating;
  document.getElementById('uni-modal-name').textContent=u.name;
  document.getElementById('uni-modal-city').textContent=u.city;
  document.getElementById('uni-modal-prog-val').textContent=u.prog;
  document.getElementById('uni-modal-ege').textContent=u.ege;
  document.getElementById('uni-modal-cost').textContent=u.cost;
  document.getElementById('uni-modal-overlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeUniModal(e){
  if(e&&e.target!==document.getElementById('uni-modal-overlay')&&e.type!=='click') return;
  if(e&&e.currentTarget===document.getElementById('uni-modal-overlay')&&e.target!==e.currentTarget) return;
  document.getElementById('uni-modal-overlay').classList.remove('open');
  document.body.style.overflow='';
}
function goToUni(){
  if(activeUni?.url) window.open(activeUni.url,'_blank','noopener,noreferrer');
  closeUniModal();
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeUniModal(); });

function renderUnis(){
  const grid=document.getElementById('uni-grid');grid.innerHTML='';
  const show=UNIS.filter(u=>uniFilter==='Все'||u.cat===uniFilter);
  show.forEach((u,i)=>{
    const el=document.createElement('div');
    el.className='uni-card';
    el.style.cssText='cursor:pointer;transition-delay:'+i*.05+'s';
    el.innerHTML=`<div class="uni-logo">${u.logo}</div><div class="uni-body"><div class="uni-name">${u.name}</div><div class="uni-city">${u.city}</div><div style="font-size:12px;color:var(--accent);margin-top:3px;font-weight:500;">${u.prog}</div></div><div class="uni-meta"><div class="uni-badge"><div class="uni-badge-val">${u.ege}</div><div class="uni-badge-label">ЕГЭ мин.</div></div><div class="uni-badge"><div class="uni-badge-val" style="font-size:12px;max-width:130px;text-align:right;">${u.cost}</div><div class="uni-badge-label">Стоимость / год</div></div></div><div class="uni-arrow">→</div>`;
    el.addEventListener('click',()=>openUniModal(u));
    grid.appendChild(el);
    setTimeout(()=>el.classList.add('revealed'),60+i*50);
  });
}
uniFilters.forEach(f=>{
  const btn=document.createElement('button');
  btn.className='uni-filter'+(f==='Все'?' active':'');btn.textContent=f;
  btn.addEventListener('click',()=>{uniFilter=f;document.querySelectorAll('.uni-filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderUnis();});
  ufEl.appendChild(btn);
});
renderUnis();


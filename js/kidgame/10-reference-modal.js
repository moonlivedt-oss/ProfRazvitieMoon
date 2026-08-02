// ════════════════════════════════════════════════════
// REFERENCE MODAL
// ════════════════════════════════════════════════════
function openRef(){document.getElementById('ref-modal').classList.add('open');switchRefTab('shapes',document.querySelector('.modal-tab'));refBookOpenCount++;checkAch('bookworm',()=>refBookOpenCount>=10);}
function closeRef(){document.getElementById('ref-modal').classList.remove('open');}
function switchRefTab(tab,btn){
  document.querySelectorAll('.modal-tab').forEach(t=>t.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const body=document.getElementById('ref-body');
  if(tab==='shapes'){
    const cmds=state.lang==='ru'?[
      {cmd:'ПРЯМОУГОЛЬНИК x y ширина высота ЦВЕТ',desc:'Рисует прямоугольник',ex:'ПРЯМОУГОЛЬНИК 100 100 120 80 КРАСНЫЙ'},
      {cmd:'КВАДРАТ x y сторона ЦВЕТ',desc:'Рисует квадрат',ex:'КВАДРАТ 150 150 60 СИНИЙ'},
      {cmd:'КРУГ x y радиус ЦВЕТ',desc:'Рисует круг',ex:'КРУГ 200 200 50 ЗЕЛЁНЫЙ'},
      {cmd:'ЭЛЛИПС x y rx ry ЦВЕТ',desc:'Эллипс (rx=горизонталь)',ex:'ЭЛЛИПС 200 150 80 40 РОЗОВЫЙ'},
      {cmd:'ТРЕУГОЛЬНИК x y основание высота ЦВЕТ',desc:'Треугольник',ex:'ТРЕУГОЛЬНИК 200 180 80 70 ЖЁЛТЫЙ'},
      {cmd:'ЛИНИЯ x1 y1 x2 y2 ЦВЕТ',desc:'Рисует линию',ex:'ЛИНИЯ 50 50 200 200 ЧЁРНЫЙ'},
      {cmd:'ЗВЕЗДА x y радиус ЦВЕТ [лучи]',desc:'Звезда',ex:'ЗВЕЗДА 200 200 60 ЗОЛОТОЙ 6'},
      {cmd:'ДУГА x y радиус начало конец ЦВЕТ',desc:'Дуга в градусах',ex:'ДУГА 200 200 80 0 180 СИНИЙ'},
      {cmd:'ТЕКСТ x y слово размер ЦВЕТ',desc:'Текст на холсте',ex:'ТЕКСТ 100 100 Привет 30 КРАСНЫЙ'},
      {cmd:'ПРОЗРАЧНОСТЬ %',desc:'Прозрачность: 0=невидим, 100=полный',ex:'ПРОЗРАЧНОСТЬ 50'},
      {cmd:'ФОНЦВЕТ ЦВЕТ',desc:'Цвет фона',ex:'ФОНЦВЕТ ТЁМНОСИНИЙ'},
      {cmd:'ГРАДИЕНТ цвет1 цвет2 [угол]',desc:'Градиентный фон',ex:'ГРАДИЕНТ СИНИЙ ЗЕЛЁНЫЙ 135'},
    ]:[
      {cmd:'RECT x y w h COLOR',desc:'Rectangle',ex:'RECT 100 100 120 80 RED'},
      {cmd:'SQUARE x y side COLOR',desc:'Square',ex:'SQUARE 150 150 60 BLUE'},
      {cmd:'CIRCLE x y r COLOR',desc:'Circle',ex:'CIRCLE 200 200 50 GREEN'},
      {cmd:'ELLIPSE x y rx ry COLOR',desc:'Ellipse',ex:'ELLIPSE 200 150 80 40 PINK'},
      {cmd:'TRIANGLE x y base h COLOR',desc:'Triangle',ex:'TRIANGLE 200 180 80 70 YELLOW'},
      {cmd:'LINE x1 y1 x2 y2 COLOR',desc:'Line',ex:'LINE 50 50 200 200 BLACK'},
      {cmd:'STAR x y r COLOR [spikes]',desc:'Star',ex:'STAR 200 200 60 GOLD 6'},
      {cmd:'ARC x y r start end COLOR',desc:'Arc in degrees',ex:'ARC 200 200 80 0 180 BLUE'},
      {cmd:'TEXT x y word size COLOR',desc:'Text label',ex:'TEXT 100 100 Hello 30 RED'},
      {cmd:'OPACITY %',desc:'Opacity: 0=invisible 100=full',ex:'OPACITY 50'},
      {cmd:'BGCOLOR COLOR',desc:'Background color',ex:'BGCOLOR NAVY'},
      {cmd:'GRADIENT c1 c2 [angle]',desc:'Gradient background',ex:'GRADIENT BLUE GREEN 135'},
    ];
    body.innerHTML=cmds.map(c=>`<div class="ref-command"><h3>${c.cmd}</h3><p>${c.desc}</p><div class="ref-code">${c.ex}</div></div>`).join('');
  } else if(tab==='anim'){
    const cmds=state.lang==='ru'?[
      {cmd:'ДВИГАТЬ № ось амплитуда секунды',desc:'Покачивает фигуру по оси x или y',ex:'ДВИГАТЬ 1 y 40 2'},
      {cmd:'ПРЫГАТЬ № высота секунды',desc:'Фигура прыгает вверх-вниз',ex:'ПРЫГАТЬ 1 50 1'},
      {cmd:'ПУЛЬС № мин макс секунды',desc:'Фигура пульсирует (масштаб)',ex:'ПУЛЬС 1 0.8 1.2 2'},
      {cmd:'ВРАЩАТЬ № скорость',desc:'Фигура крутится (оборотов/сек)',ex:'ВРАЩАТЬ 1 0.5'},
      {cmd:'МИГАТЬ № мин макс секунды',desc:'Фигура мигает',ex:'МИГАТЬ 1 0 1 2'},
      {cmd:'ПЛЫТЬ № dx dy секунды',desc:'Фигура плывёт в направлении',ex:'ПЛЫТЬ 1 30 0 3'},
    ]:[
      {cmd:'MOVE # axis amp sec',desc:'Oscillates shape on axis x or y',ex:'MOVE 1 y 40 2'},
      {cmd:'BOUNCE # height sec',desc:'Shape bounces up and down',ex:'BOUNCE 1 50 1'},
      {cmd:'PULSE # min max sec',desc:'Shape pulses in scale',ex:'PULSE 1 0.8 1.2 2'},
      {cmd:'SPIN # speed',desc:'Shape rotates (turns/sec)',ex:'SPIN 1 0.5'},
      {cmd:'FADE # min max sec',desc:'Shape fades in and out',ex:'FADE 1 0 1 2'},
      {cmd:'DRIFT # dx dy sec',desc:'Shape drifts in direction',ex:'DRIFT 1 30 0 3'},
    ];
    body.innerHTML=`<div style="padding:8px 0 12px;font-size:12px;color:var(--text2);">${state.lang==='ru'?'№ фигуры = порядковый номер от 1. Нажми ▶ Анимация для запуска.':'# = shape index starting at 1. Press ▶ Animation to play.'}</div>`+cmds.map(c=>`<div class="ref-command"><h3>${c.cmd}</h3><p>${c.desc}</p><div class="ref-code">${c.ex}</div></div>`).join('');
  } else if(tab==='colors'){
    const colors=state.lang==='ru'?Object.entries(COLOR_MAP_RU):Object.entries(COLOR_MAP_EN);
    body.innerHTML='<div class="color-grid">'+colors.map(([name,hex])=>`<div class="color-swatch" style="background:${hex};">${name}</div>`).join('')+'</div>';
  } else if(tab==='ideas'){
    body.innerHTML=`<div style="font-size:12px;color:var(--text2);margin-bottom:12px;">Идеи для творчества:</div>`+['🏠 Дом с окнами и крышей','🌳 Дерево (ствол + крона)','🚀 Ракета в космосе','🌈 Радуга из дуг','⭐ Созвездие','🎆 Анимированный фейерверк','🌊 Движущиеся волны','💓 Пульсирующее сердце','🌀 Вращающийся юла','🎠 Прыгающие мячи'].map(i=>`<div style="padding:8px 10px;background:var(--card);border-radius:8px;margin-bottom:6px;font-size:12px;">${i}</div>`).join('');
  }
}


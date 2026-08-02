// ════════════════════════════════════════════════════
// TUTORIAL SYSTEM
// ════════════════════════════════════════════════════
const TUTORIAL_STEPS = [
  {
    id: 'welcome',
    title: '👋 Привет, Код-Архитектор!',
    text: 'Добро пожаловать в <strong>Юный Код-Архитектор</strong> — игру, где ты рисуешь на холсте с помощью простых команд и учишься программировать. Давай за пару минут покажу тебе всё!',
    target: null, position: 'center',
  },
  {
    id: 'canvas',
    title: '🖼️ Вот твой холст',
    text: 'Это <strong>главный холст</strong> — здесь появляются все фигуры, которые ты нарисуешь кодом. Крути колёсиком мыши чтобы зумить, и перетаскивай инструментом <strong>Рука ✋</strong>.',
    target: '#canvas-area', position: 'right',
    arrow: 'left',
  },
  {
    id: 'editor',
    title: '📝 Редактор кода',
    text: 'Вот <strong>редактор кода</strong>. Здесь ты пишешь команды. Каждая строка — новая команда. Попробуй написать: <code>КРУГ 200 200 50 КРАСНЫЙ</code>',
    target: '#editor-block', position: 'left',
    arrow: 'right',
  },
  {
    id: 'first_code',
    title: '✏️ Пишем первую команду!',
    text: 'Смотри как я это делаю — я напишу команду которая нарисует красный круг. За <strong>x</strong> и <strong>y</strong> отвечает позиция, потом радиус, потом цвет.',
    target: '#editor-container', position: 'left',
    arrow: 'right',
    action: { type: 'typeCode', code: 'КРУГ 200 200 80 КРАСНЫЙ' },
  },
  {
    id: 'run',
    title: '▶ Нажмём Запуск!',
    text: 'Код написан — нажмём <strong>▶ Запуск</strong> чтобы увидеть результат. Я сделаю это за тебя. В следующий раз нажимай сам или используй <kbd>Ctrl+Enter</kbd>!',
    target: '.btn-run', position: 'left',
    arrow: 'right',
    action: { type: 'runCode' },
  },
  {
    id: 'more_shapes',
    title: '🎨 Рисуем больше фигур!',
    text: 'Можно рисовать <strong>несколько фигур сразу</strong>! Каждая строка — отдельная фигура. Добавим квадрат, звезду и текст — смотри!',
    target: '#editor-container', position: 'left',
    arrow: 'right',
    action: {
      type: 'typeCode',
      code: 'КРУГ 200 200 80 КРАСНЫЙ\nКВАДРАТ 330 150 70 СИНИЙ\nЗВЕЗДА 120 260 55 ЗОЛОТОЙ 5\nТЕКСТ 160 370 Привет! 26 БЕЛЫЙ',
      runAfter: true
    },
  },
  {
    id: 'animations',
    title: '🎬 А теперь — анимации!',
    text: 'Фигуры можно оживить! Команда <code>ПРЫГАТЬ 1 50 1</code> заставит первую фигуру прыгать. Добавим анимацию к нашим фигурам...',
    target: '#editor-container', position: 'left',
    arrow: 'right',
    action: {
      type: 'typeCode',
      code: 'КРУГ 200 200 80 КРАСНЫЙ\nКВАДРАТ 330 150 70 СИНИЙ\nЗВЕЗДА 120 260 55 ЗОЛОТОЙ 5\nТЕКСТ 160 370 Привет! 26 БЕЛЫЙ\n\n// Анимации:\nПРЫГАТЬ 1 45 1\nВРАЩАТЬ 2 0.8\nПУЛЬС 3 0.7 1.3 2',
      runAfter: true, playAnim: true,
    },
  },
  {
    id: 'tools',
    title: '🔧 Инструменты холста',
    text: 'Эти кнопки — твои инструменты. <strong>Курсор 🖱️</strong> — выбирать и двигать фигуры. <strong>Лупа 🔍</strong> — приближать. <strong>Рука ✋</strong> — перетаскивать холст. Двойной клик на фигуре — редактировать свойства!',
    target: '#tools-block', position: 'left',
    arrow: 'right',
  },
  {
    id: 'studio',
    title: '✦ Визуальная Студия',
    text: 'Не хочешь писать код руками? Нажми <strong>✦ Студия</strong>! Там можно перетаскивать блоки, настраивать красивые фоны-градиенты и управлять анимациями через интерфейс.',
    target: '#canvas-toolbar', position: 'bottom',
    arrow: 'up',
  },
  {
    id: 'reference',
    title: '📖 Справочник команд',
    text: 'В <strong>Справочнике</strong> есть все команды с примерами, список цветов и идеи для проектов. Не помнишь синтаксис? Загляни туда — там всё понятно объяснено!',
    target: '#canvas-toolbar', position: 'bottom',
    arrow: 'up',
  },
  {
    id: 'missions',
    title: '🎯 Задания и XP',
    text: 'Выполняй <strong>задания</strong> и зарабатывай очки опыта! Например: нарисуй 5 фигур, используй анимацию, создай звезду. За каждое задание — XP и прокачка!',
    target: '#missions-block', position: 'left',
    arrow: 'right',
  },
  {
    id: 'achievements',
    title: '🏆 Секретные достижения',
    text: 'За особые действия ты получаешь <strong>достижения</strong>! Некоторые из них секретные 🤫 — попробуй угадать как их открыть. Нажми на кубок вверху слева чтобы увидеть все.',
    target: '#trophy-btn', position: 'bottom',
    arrow: 'up',
  },
  {
    id: 'finish',
    title: '🚀 Ты готов, Архитектор!',
    text: 'Отлично! Ты познакомился со всеми возможностями. Теперь создавай свои шедевры, открывай секреты и покоряй задания. <strong>Удачи и вдохновения!</strong> 🎨',
    target: null, position: 'center', isLast: true,
  },
];

let tutorialActive = false;
let tutorialStep = 0;
let tutorialHighlightedEl = null;
let tutorialOrigBoxShadow = '';
let tutorialOrigZIndex = '';
let tutorialTypingTimer = null;
let tutorialArrowEl = null;

function startTutorial() {
  tutorialActive = true;
  tutorialStep = 0;
  hideSplash();
  const overlay = document.getElementById('tutorial-overlay');
  overlay.style.display = 'block';
  setTimeout(() => showTutorialStep(0), 750);
}

function showTutorialStep(index) {
  if (index < 0 || index >= TUTORIAL_STEPS.length) return;
  tutorialStep = index;
  const step = TUTORIAL_STEPS[index];

  // Cancel any ongoing typing
  if (tutorialTypingTimer) { clearTimeout(tutorialTypingTimer); tutorialTypingTimer = null; }

  // Remove old highlight + arrow
  removeTutorialHighlight();
  removeTutorialArrow();

  // Apply highlight to target
  if (step.target) {
    const el = document.querySelector(step.target);
    if (el) applyTutorialHighlight(el, step);
  }

  // Show dialog
  updateTutorialDialog(step, index);

  // Execute step action (with delay so user sees the dialog first)
  if (step.action) {
    const delay = step.action.type === 'typeCode' ? 900 : 1100;
    setTimeout(() => executeTutorialAction(step.action), delay);
  }

  // Voice narration
  const plainText = step.text.replace(/<[^>]+>/g, '');
  speak(step.title + '. ' + plainText);
}

function applyTutorialHighlight(el, step) {
  tutorialHighlightedEl = el;
  tutorialOrigBoxShadow = el.style.boxShadow;
  tutorialOrigZIndex = el.style.zIndex;
  el.classList.add('tutorial-highlight');
  el.style.position = 'relative';
  el.style.zIndex = '8005';

  // Add arrow indicator
  if (step.arrow) addTutorialArrow(el, step.arrow);
}

function removeTutorialHighlight() {
  if (tutorialHighlightedEl) {
    tutorialHighlightedEl.classList.remove('tutorial-highlight');
    tutorialHighlightedEl.style.boxShadow = tutorialOrigBoxShadow;
    tutorialHighlightedEl.style.zIndex = tutorialOrigZIndex;
    tutorialHighlightedEl = null;
  }
}

function addTutorialArrow(el, dir) {
  removeTutorialArrow();
  const rect = el.getBoundingClientRect();
  const arrow = document.createElement('div');
  arrow.className = 't-arrow' + (dir === 'up' || dir === 'down' ? ' down' : '');
  arrow.id = 'tutorial-arrow';
  const arrows = { left: '👉', right: '👈', up: '👇', down: '👆' };
  arrow.textContent = arrows[dir] || '👉';
  document.body.appendChild(arrow);
  tutorialArrowEl = arrow;

  // Position arrow
  if (dir === 'right') {
    arrow.style.left = (rect.left - 44) + 'px';
    arrow.style.top = (rect.top + rect.height/2 - 16) + 'px';
  } else if (dir === 'left') {
    arrow.style.left = (rect.right + 8) + 'px';
    arrow.style.top = (rect.top + rect.height/2 - 16) + 'px';
  } else if (dir === 'up') {
    arrow.style.left = (rect.left + rect.width/2 - 16) + 'px';
    arrow.style.top = (rect.bottom + 8) + 'px';
  } else if (dir === 'down') {
    arrow.style.left = (rect.left + rect.width/2 - 16) + 'px';
    arrow.style.top = (rect.top - 44) + 'px';
  }
}

function removeTutorialArrow() {
  if (tutorialArrowEl) { tutorialArrowEl.remove(); tutorialArrowEl = null; }
  const old = document.getElementById('tutorial-arrow');
  if (old) old.remove();
}

function updateTutorialDialog(step, index) {
  const dialog = document.getElementById('tutorial-dialog');
  const total = TUTORIAL_STEPS.length;
  const isLast = index === total - 1;

  const dots = TUTORIAL_STEPS.map((_, i) =>
    `<div class="t-dot ${i===index?'active':i<index?'done':''}" onclick="jumpTutorialStep(${i})" title="Шаг ${i+1}"></div>`
  ).join('');

  dialog.innerHTML = `
    <div class="t-step-label">Шаг ${index+1} из ${total}</div>
    <div class="t-title">${step.title}</div>
    <div class="t-text">${step.text}</div>
    <div class="t-progress">${dots}</div>
    <div class="t-buttons">
      ${index > 0 ? '<button class="t-btn t-btn-back" onclick="tutorialPrev()">← Назад</button>' : ''}
      <div style="flex:1"></div>
      <button class="t-btn t-btn-skip" onclick="endTutorial()">Пропустить</button>
      <button class="t-btn t-btn-next" onclick="tutorialNext()">
        ${isLast ? '🚀 Начать игру!' : 'Далее →'}
      </button>
    </div>
  `;

  // Position dialog
  dialog.style.opacity = '0';
  dialog.style.transform = 'translateY(12px) scale(0.95)';
  dialog.style.display = 'block';
  dialog.style.transition = 'none';

  positionTutorialDialog(step, dialog);

  requestAnimationFrame(() => {
    dialog.style.transition = 'opacity 0.3s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)';
    dialog.style.opacity = '1';
    dialog.style.transform = 'translateY(0) scale(1)';
  });
}

function positionTutorialDialog(step, dialog) {
  const vw = window.innerWidth, vh = window.innerHeight;
  const dw = 370, dh = 260;

  if (step.position === 'center' || !step.target) {
    dialog.style.left = Math.round(vw/2 - dw/2) + 'px';
    dialog.style.top = Math.round(vh/2 - dh/2) + 'px';
    return;
  }

  const el = document.querySelector(step.target);
  if (!el) {
    dialog.style.left = Math.round(vw/2 - dw/2) + 'px';
    dialog.style.top = Math.round(vh/2 - dh/2) + 'px';
    return;
  }

  const rect = el.getBoundingClientRect();
  let x, y;

  if (step.position === 'left') {
    x = Math.max(10, rect.left - dw - 28);
    y = Math.max(10, Math.min(rect.top + rect.height/2 - dh/2, vh - dh - 10));
  } else if (step.position === 'right') {
    x = Math.min(rect.right + 28, vw - dw - 10);
    y = Math.max(10, Math.min(rect.top + rect.height/2 - dh/2, vh - dh - 10));
  } else if (step.position === 'bottom') {
    x = Math.max(10, Math.min(rect.left + rect.width/2 - dw/2, vw - dw - 10));
    y = Math.min(rect.bottom + 16, vh - dh - 10);
  }

  dialog.style.left = Math.round(x) + 'px';
  dialog.style.top = Math.round(y) + 'px';
}

function executeTutorialAction(action) {
  if (!tutorialActive) return;
  if (action.type === 'typeCode') {
    typeCodeAnimation(action.code, action.runAfter, action.playAnim);
  } else if (action.type === 'runCode') {
    runCode();
  }
}

function typeCodeAnimation(code, runAfter, playAnim) {
  const editorEl = document.getElementById('code-editor');
  if (!editorEl) return;
  editorEl.value = '';
  updateLineNumbers();

  let i = 0;
  function typeChar() {
    if (!tutorialActive) return;
    if (i <= code.length) {
      editorEl.value = code.substring(0, i);
      updateLineNumbers();
      updateHighlight();
      // Scroll editor to bottom
      editorEl.scrollTop = editorEl.scrollHeight;
      i++;
      const ch = code[i-2];
      const delay = ch === '\n' ? 150 : 22 + Math.random() * 18;
      tutorialTypingTimer = setTimeout(typeChar, delay);
    } else {
      // Save to active file
      if (state.activeFileId) {
        const f = getFile(state.activeFileId);
        if (f) f.content = code;
      }
      if (runAfter) {
        setTimeout(() => {
          runCode();
          if (playAnim) setTimeout(toggleAnimPlay, 600);
        }, 500);
      }
    }
  }
  tutorialTypingTimer = setTimeout(typeChar, 300);
}

function tutorialNext() {
  if (tutorialStep >= TUTORIAL_STEPS.length - 1) { endTutorial(); return; }
  showTutorialStep(tutorialStep + 1);
}

function tutorialPrev() {
  if (tutorialStep > 0) showTutorialStep(tutorialStep - 1);
}

function jumpTutorialStep(i) {
  showTutorialStep(i);
}

function endTutorial() {
  tutorialActive = false;
  if (tutorialTypingTimer) { clearTimeout(tutorialTypingTimer); tutorialTypingTimer = null; }
  removeTutorialHighlight();
  removeTutorialArrow();

  const dialog = document.getElementById('tutorial-dialog');
  const overlay = document.getElementById('tutorial-overlay');

  if (dialog) {
    dialog.style.opacity = '0';
    dialog.style.transform = 'scale(0.9)';
  }

  // Launch confetti burst
  spawnTutorialConfetti();

  setTimeout(() => {
    if (overlay) overlay.style.display = 'none';
    if (dialog) dialog.style.display = 'none';
  }, 500);

  speak('Обучение завершено. Удачи, Архитектор!');
}

function spawnTutorialConfetti() {
  const emojis = ['🎉','⭐','🎨','✨','🏆','🎬','💫','🌟','🎊'];
  const cx = window.innerWidth/2, cy = window.innerHeight/2;
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.className = 't-confetti';
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const angle = (i/22)*Math.PI*2;
    const dist = 120 + Math.random()*180;
    el.style.cssText = `
      left:${cx}px; top:${cy}px;
      --tx:${Math.cos(angle)*dist}px;
      --ty:${Math.sin(angle)*dist - 120}px;
      --rot:${Math.random()*720-360}deg;
      --dur:${0.9+Math.random()*0.8}s;
      --delay:${Math.random()*0.3}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}

/* ═══════════════════════════════════════════════════════════════
   МОБИЛЬНЫЙ КОНТРОЛЛЕР — переключение между вкладками
═══════════════════════════════════════════════════════════════ */
(function initMobileViews(){
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  function getViewEl(view){
    if (view === 'canvas') return document.getElementById('canvas-area');
    const panel = document.getElementById('right-panel');
    if (!panel) return null;
    const map = {
      editor:   'editor-block',
      tools:    'tools-block',
      missions: 'missions-block',
      settings: 'settings-block'
    };
    const id = map[view];
    return id ? document.getElementById(id) : null;
  }

  function applyView(view) {
    if (!isMobile()) return;

    const canvasArea = document.getElementById('canvas-area');
    const rightPanel = document.getElementById('right-panel');
    const fab = document.getElementById('m-run-fab');
    if (!canvasArea || !rightPanel) return;

    if (view === 'canvas') {
      canvasArea.classList.add('m-view-active');
      rightPanel.classList.remove('m-view-active');
    } else {
      canvasArea.classList.remove('m-view-active');
      rightPanel.classList.add('m-view-active');
    }

    rightPanel.querySelectorAll('.panel-block').forEach(blk => {
      blk.classList.remove('m-view-active');
    });
    const target = getViewEl(view);
    if (target && view !== 'canvas') target.classList.add('m-view-active');

    // "Ещё": показать settings + music + errors в одной колонке
    if (view === 'settings') {
      ['settings-block','music-block','errors-block'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('m-view-active');
      });
    }

    rightPanel.querySelectorAll('.panel-body').forEach(body => body.classList.remove('collapsed'));
    rightPanel.querySelectorAll('.panel-header').forEach(hdr => hdr.classList.remove('collapsed'));

    document.querySelectorAll('.m-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.mview === view);
    });

    if (fab) fab.classList.toggle('show', view === 'editor');

    if (view === 'canvas') {
      setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
    }
    try { localStorage.setItem('kg-mview', view); } catch(e){}
  }

  window.switchMView = applyView;

  function initView() {
    if (!isMobile()) return;
    const saved = (() => { try { return localStorage.getItem('kg-mview'); } catch(e){ return null; } })();
    applyView(saved || 'canvas');
  }

  window.addEventListener('resize', () => {
    if (!isMobile()) {
      document.querySelectorAll('.m-view-active').forEach(el => el.classList.remove('m-view-active'));
      const fab = document.getElementById('m-run-fab');
      if (fab) fab.classList.remove('show');
    } else {
      initView();
    }
  }, { passive: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initView);
  } else {
    initView();
  }
})();

/* Обновление бейджей (ошибки, задания) на mobile tabbar */
(function initMBadges(){
  function updateBadges() {
    const errorsList = document.getElementById('errors-list');
    const errBadge = document.getElementById('m-badge-errors');
    if (errorsList && errBadge) {
      const count = errorsList.querySelectorAll('.error-item').length;
      errBadge.textContent = count;
      errBadge.classList.toggle('show', count > 0);
    }
    const missBadge = document.getElementById('m-badge-missions');
    const infoMissions = document.getElementById('info-missions');
    if (missBadge && infoMissions) {
      const m = (infoMissions.textContent || '').match(/(\d+)\/(\d+)/);
      if (m) {
        const done = +m[1], total = +m[2];
        const left = total - done;
        if (left > 0 && left < total) {
          missBadge.textContent = left;
          missBadge.classList.add('show');
        } else {
          missBadge.classList.remove('show');
        }
      }
    }
  }
  setInterval(updateBadges, 1500);
  setTimeout(updateBadges, 300);
})();

/* ═══════════════════════════════════════════════════════════════
   TOUCH DRAG & DROP — эмуляция HTML5 drag для touch-устройств
═══════════════════════════════════════════════════════════════ */
(function touchDragEmulator(){
  const isTouch = () => ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  if (!isTouch()) return;

  let dragEl = null, source = null;
  let startX = 0, startY = 0;
  let currentTarget = null;
  let longPressTimer = null;
  const LONG_PRESS = 180;

  function elementUnderFinger(x, y) {
    if (dragEl) dragEl.style.pointerEvents = 'none';
    const el = document.elementFromPoint(x, y);
    if (dragEl) dragEl.style.pointerEvents = '';
    return el;
  }

  function findDropTarget(el) {
    if (!el) return null;
    return el.closest('.blocks-canvas, .placed-block');
  }

  function fireDragEvent(type, target, x, y) {
    if (!target) return;
    try {
      const dt = new DataTransfer();
      if (source && source.dataset && source.dataset.blockType) {
        dt.setData('text/plain', source.dataset.blockType);
      }
      const ev = new DragEvent(type, {
        bubbles: true, cancelable: true,
        clientX: x, clientY: y,
        dataTransfer: dt
      });
      target.dispatchEvent(ev);
    } catch(e){
      const ev = new CustomEvent(type, {bubbles:true, cancelable:true});
      ev.clientX = x; ev.clientY = y;
      target.dispatchEvent(ev);
    }
  }

  document.addEventListener('touchstart', e => {
    const palette = e.target.closest('.palette-block');
    const handle  = e.target.closest('.pb-drag');
    const src = palette || (handle ? handle.closest('.placed-block') : null);
    if (!src) return;
    source = src;
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY;
    longPressTimer = setTimeout(() => {
      if (!source) return;
      try { if (navigator.vibrate) navigator.vibrate(12); } catch(e){}
      dragEl = source.cloneNode(true);
      dragEl.style.cssText = `
        position: fixed;
        left: ${startX - 40}px; top: ${startY - 20}px;
        width: ${Math.min(source.offsetWidth, 200)}px;
        pointer-events: none; opacity: 0.88; z-index: 10000;
        transform: rotate(-2deg) scale(1.05);
        box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        border: 2px solid var(--accent3); background: var(--card);
        border-radius: 10px; transition: none;
      `;
      document.body.appendChild(dragEl);
      source.classList.add('dragging');
      if (source.classList.contains('palette-block')) {
        fireDragEvent('dragstart', source, startX, startY);
      }
    }, LONG_PRESS);
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (longPressTimer && !dragEl) {
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - startX), dy = Math.abs(t.clientY - startY);
      if (dx > 10 || dy > 10) {
        clearTimeout(longPressTimer); longPressTimer = null;
        source = null;
      }
      return;
    }
    if (!dragEl) return;
    const t = e.touches[0];
    e.preventDefault();
    dragEl.style.left = (t.clientX - 40) + 'px';
    dragEl.style.top  = (t.clientY - 20) + 'px';
    const under = elementUnderFinger(t.clientX, t.clientY);
    const drop  = findDropTarget(under);
    if (currentTarget !== drop) {
      if (currentTarget) {
        currentTarget.classList.remove('drag-over');
        fireDragEvent('dragleave', currentTarget, t.clientX, t.clientY);
      }
      if (drop) {
        drop.classList.add('drag-over');
        fireDragEvent('dragenter', drop, t.clientX, t.clientY);
      }
      currentTarget = drop;
    }
    if (currentTarget) fireDragEvent('dragover', currentTarget, t.clientX, t.clientY);
  }, { passive: false });

  function endDrag(e) {
    clearTimeout(longPressTimer); longPressTimer = null;
    if (!dragEl) { source = null; return; }
    const t = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]);
    const x = t ? t.clientX : 0, y = t ? t.clientY : 0;
    const under = elementUnderFinger(x, y);
    const drop  = findDropTarget(under);
    if (drop) fireDragEvent('drop', drop, x, y);
    if (currentTarget) currentTarget.classList.remove('drag-over');
    if (source) {
      source.classList.remove('dragging');
      fireDragEvent('dragend', source, x, y);
    }
    if (dragEl) dragEl.remove();
    dragEl = null; source = null; currentTarget = null;
  }
  document.addEventListener('touchend',   endDrag, { passive: true });
  document.addEventListener('touchcancel',endDrag, { passive: true });
})();

/* iOS Safari: dynamic viewport height fix */
(function iOSFullscreen(){
  if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
  function setVH() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }
  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', () => setTimeout(setVH, 100));
})();

/* ═══════════════════════════════════════════════════════════════
   FULLSCREEN MODE + EXIT BUTTON (только на мобильном)
═══════════════════════════════════════════════════════════════ */
(function initFullscreenAndExit(){
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  // ── Fullscreen API — cross-browser ──
  function getFullscreenElement() {
    return document.fullscreenElement
        || document.webkitFullscreenElement
        || document.msFullscreenElement
        || null;
  }
  function requestFS(el) {
    const req = el.requestFullscreen
             || el.webkitRequestFullscreen
             || el.webkitRequestFullScreen
             || el.msRequestFullscreen;
    if (req) {
      try { return req.call(el); } catch(e) { return Promise.reject(e); }
    }
    return Promise.reject(new Error('Fullscreen API not available'));
  }
  function exitFS() {
    const ex = document.exitFullscreen
            || document.webkitExitFullscreen
            || document.webkitCancelFullScreen
            || document.msExitFullscreen;
    if (ex) {
      try { return ex.call(document); } catch(e) { return Promise.reject(e); }
    }
    return Promise.reject(new Error('No exit FS'));
  }

  // ── toggleFullscreen — global ──
  window.toggleFullscreen = function() {
    if (getFullscreenElement()) {
      exitFS().catch(()=>{});
    } else {
      requestFS(document.documentElement).catch(err => {
        // Safari on iPhone не поддерживает нативный Fullscreen API для body —
        // скрываем адресную строку через scrollTo trick
        if (/iPhone|iPod/.test(navigator.userAgent)) {
          // Скролл на 1px вниз скрывает адресную строку
          setTimeout(() => window.scrollTo(0, 1), 50);
          // Показываем уведомление
          showFSHint('На iPhone используйте кнопку «Добавить на главный экран» в Safari для полноэкранного режима');
        } else {
          console.warn('Fullscreen failed:', err);
        }
      });
    }
  };

  // Обновить иконку fullscreen кнопки
  function updateFSButton() {
    const btn = document.getElementById('m-fs-btn');
    const icon = document.getElementById('m-fs-icon');
    if (!btn || !icon) return;
    const isFs = !!getFullscreenElement();
    icon.textContent = isFs ? '⛶' : '⛶';
    btn.classList.toggle('active', isFs);
    btn.title = isFs ? 'Выйти из полноэкранного режима' : 'На весь экран';
  }

  // Слушаем изменения fullscreen
  ['fullscreenchange','webkitfullscreenchange','mozfullscreenchange','MSFullscreenChange'].forEach(ev => {
    document.addEventListener(ev, updateFSButton);
  });

  // ── Автоматический fullscreen при первом тапе после загрузки ──
  // На мобильных, после splash-screen, первое касание canvas запускает fullscreen
  let autoFSTriggered = false;
  function autoEnterFullscreen() {
    if (autoFSTriggered) return;
    if (!isMobile()) return;
    // Не автозапускать на iOS (Safari не поддерживает и это пугает пользователей)
    if (/iPhone|iPod/.test(navigator.userAgent)) return;
    // Не запускать если уже в fullscreen
    if (getFullscreenElement()) return;
    // Не запускать если пользователь раньше вышел из fullscreen сам
    try {
      if (localStorage.getItem('kg-fs-dismissed') === '1') return;
    } catch(e){}
    autoFSTriggered = true;
    requestFS(document.documentElement).catch(err => {
      // Тихо игнорируем — пользователь может нажать кнопку вручную
    });
  }

  // Ждём hide splash, потом при первом interaction — входим в fullscreen
  function setupAutoFS() {
    const splash = document.getElementById('splash-screen');
    // Когда splash скрывается — подключаем обработчик первого касания
    function armFirstTouch() {
      const handler = () => {
        autoEnterFullscreen();
        document.removeEventListener('click', handler, true);
        document.removeEventListener('touchstart', handler, true);
      };
      document.addEventListener('click', handler, { capture: true, once: true });
      document.addEventListener('touchstart', handler, { capture: true, once: true });
    }
    // Если splash уже скрыт — сразу
    if (!splash || splash.classList.contains('hiding') || getComputedStyle(splash).display === 'none') {
      armFirstTouch();
    } else {
      // Следим за скрытием splash через MutationObserver
      const obs = new MutationObserver(() => {
        if (splash.classList.contains('hiding')) {
          obs.disconnect();
          setTimeout(armFirstTouch, 700); // после transition
        }
      });
      obs.observe(splash, { attributes: true, attributeFilter: ['class'] });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupAutoFS);
  } else {
    setupAutoFS();
  }

  // ── Запомнить что пользователь сам вышел из fullscreen ──
  document.addEventListener('fullscreenchange', () => {
    if (!getFullscreenElement() && autoFSTriggered) {
      try { localStorage.setItem('kg-fs-dismissed', '1'); } catch(e){}
    }
  });

  // ── Уведомление-подсказка для iOS ──
  function showFSHint(text) {
    const hint = document.createElement('div');
    hint.style.cssText = `
      position: fixed; top: 60px; left: 12px; right: 12px;
      background: var(--panel); border: 1px solid var(--accent3);
      border-radius: 12px; padding: 12px 16px;
      color: var(--text); font-size: 13px; font-weight: 600;
      z-index: 9999; box-shadow: 0 8px 24px rgba(0,0,0,.5);
      animation: fadeUp .25s ease;
    `;
    hint.textContent = text;
    document.body.appendChild(hint);
    setTimeout(() => {
      hint.style.opacity = '0';
      hint.style.transition = 'opacity .4s';
      setTimeout(() => hint.remove(), 400);
    }, 3500);
  }

  // ═══════════════════════════════════════════
  // EXIT GAME (возврат на главную)
  // ═══════════════════════════════════════════
  window.exitGame = function() {
    const modal = document.getElementById('m-exit-modal');
    if (!modal) {
      // fallback — сразу на главную
      confirmExit();
      return;
    }
    modal.classList.add('open');
    // Вибрация для тактильного отклика
    try { if (navigator.vibrate) navigator.vibrate(8); } catch(e){}
  };

  window.closeExitModal = function() {
    const modal = document.getElementById('m-exit-modal');
    if (modal) modal.classList.remove('open');
  };

  window.confirmExit = function() {
    // Выйти из fullscreen перед переходом
    if (getFullscreenElement()) {
      exitFS().catch(()=>{});
    }
    // Небольшая задержка чтобы fullscreen успел закрыться на некоторых браузерах
    setTimeout(() => {
      // Предпочитаем history.back если пользователь пришёл с нашего сайта
      const ref = document.referrer;
      const sameOrigin = ref && (() => {
        try { return new URL(ref).origin === window.location.origin; } catch(e){ return false; }
      })();
      if (sameOrigin && history.length > 1) {
        history.back();
      } else {
        window.location.href = '/index.html';
      }
    }, 100);
  };

  // ESC для закрытия модалки
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('m-exit-modal');
      if (modal && modal.classList.contains('open')) {
        closeExitModal();
      }
    }
  });
})();


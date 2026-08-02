// ════════════════════════════════════════════════════
// VOICE ASSISTANT
// ════════════════════════════════════════════════════
let voiceEnabled = false;
const voiceBtn = document.getElementById('voice-btn');

function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  voiceBtn.classList.toggle('voice-active', voiceEnabled);
  voiceBtn.innerHTML = voiceEnabled ? '🔊 Голос' : '🔇 Голос';
  voiceBtn.title = voiceEnabled ? 'Голосовой помощник (вкл) — нажмите чтобы выключить' : 'Голосовой помощник (выкл)';
  if (voiceEnabled) {
    speak('Голосовой помощник включён');
  } else {
    window.speechSynthesis && window.speechSynthesis.cancel();
  }
}

function speak(text) {
  if (!voiceEnabled) return;
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'ru-RU';
  utt.rate = 1.0;
  utt.pitch = 1.1;
  utt.volume = 0.9;
  window.speechSynthesis.speak(utt);
}

// Hook into panel toggles
const _origToggleBlock = window.toggleBlock;
window.toggleBlock = function(id) {
  _origToggleBlock(id);
  const panelNames = {
    'editor-block': 'Редактор кода',
    'files-block': 'Файлы',
    'errors-block': 'Ошибки',
    'tools-block': 'Инструменты',
    'missions-block': 'Задания',
    'settings-block': 'Настройки',
    'music-block': 'Музыка',
  };
  if (panelNames[id]) {
    const b = document.getElementById(id);
    const header = b && b.querySelector('.panel-header');
    const isCollapsed = header && header.classList.contains('collapsed');
    speak((isCollapsed ? 'Свернули: ' : 'Открыли: ') + panelNames[id]);
  }
};

// Hook into tool selection
const _origSetTool = window.setTool;
window.setTool = function(tool) {
  _origSetTool(tool);
  const toolNames = {
    cursor: 'Курсор',
    magnifier: 'Лупа',
    hand: 'Рука',
    cross: 'Удалить',
    stamp: 'Штамп',
    eyedropper: 'Пипетка',
    fill: 'Заливка',
  };
  if (toolNames[tool]) speak('Инструмент: ' + toolNames[tool]);
};

// Hook into studio tabs
const _origSwitchStudioTab = window.switchStudioTab;
window.switchStudioTab = function(tab, btn) {
  _origSwitchStudioTab(tab, btn);
  const tabNames = {
    blocks: 'Блоки',
    code: 'Редактор кода',
    background: 'Фон',
    animate: 'Анимации',
  };
  if (tabNames[tab]) speak('Вкладка: ' + tabNames[tab]);
};

// Hook into openStudio / closeStudio
const _origOpenStudio = window.openStudio;
window.openStudio = function(tab) {
  _origOpenStudio(tab);
  speak('Открыта Визуальная Студия');
};

const _origOpenRef = window.openRef;
window.openRef = function() {
  _origOpenRef();
  speak('Открыт Справочник');
};

// Hook into runCode for feedback
const _origRunCode = window.runCode;
window.runCode = function() {
  _origRunCode();
  setTimeout(() => {
    const errCount = document.getElementById('error-count-badge');
    if (errCount && errCount.style.display !== 'none') {
      speak('Есть ошибки: ' + errCount.textContent);
    } else {
      speak('Код запущен успешно');
    }
  }, 100);
};

// Hook into toolbar buttons via hover for voice hints
document.querySelectorAll('.tb-btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    if (!voiceEnabled) return;
    const title = btn.title || btn.textContent.trim();
    if (title && btn.id !== 'voice-btn') speak(title);
  });
});


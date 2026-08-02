// ════════════════════════════════════════════════════
// SYNTAX HIGHLIGHTING
// ════════════════════════════════════════════════════
const ANIM_CMDS = new Set(['ДВИГАТЬ','ПРЫГАТЬ','ПУЛЬС','ВРАЩАТЬ','МИГАТЬ','ПЛЫТЬ','MOVE','BOUNCE','PULSE','SPIN','FADE','DRIFT']);

function escHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function highlightLine(raw) {
  const allCmds   = new Set([...Object.keys(CMD_RU), ...Object.keys(CMD_EN)]);
  const allColors = new Set([...Object.keys(COLOR_MAP_RU), ...Object.keys(COLOR_MAP_EN)]);

  // Separate code from inline comment
  let codePart = raw, commentPart = '';
  const ci = raw.indexOf('//');
  if (ci >= 0) { codePart = raw.slice(0, ci); commentPart = raw.slice(ci); }

  // Pure comment line
  if (!codePart.trim()) {
    return escHtml(codePart) + (commentPart ? `<span class="hl-comment">${escHtml(commentPart)}</span>` : '');
  }

  // Split preserving whitespace tokens
  const parts = codePart.split(/(\s+)/);
  let isFirst = true;
  const result = parts.map(tok => {
    if (/^\s+$/.test(tok) || tok === '') return tok;
    const up = tok.toUpperCase();
    let out;
    if (isFirst) {
      isFirst = false;
      if (ANIM_CMDS.has(up))   out = `<span class="hl-anim-cmd">${escHtml(tok)}</span>`;
      else if (allCmds.has(up)) out = `<span class="hl-cmd">${escHtml(tok)}</span>`;
      else                      out = escHtml(tok);
    } else if (allColors.has(up)) {
      const hex = COLOR_MAP_RU[up] || COLOR_MAP_EN[up] || '#888';
      out = `<span class="hl-str" style="color:${hex};text-shadow:0 0 10px ${hex}55;">${escHtml(tok)}</span>`;
    } else if (/^-?\d+(\.\d+)?$/.test(tok)) {
      out = `<span class="hl-num">${escHtml(tok)}</span>`;
    } else {
      out = escHtml(tok);
    }
    return out;
  }).join('');

  return result + (commentPart ? `<span class="hl-comment">${escHtml(commentPart)}</span>` : '');
}

function highlightCode(code) {
  return code.split('\n').map(highlightLine).join('\n');
}

function updateHighlight() {
  const hl = document.getElementById('highlight-layer');
  if (!hl) return;
  hl.innerHTML = highlightCode(editor.value);
  hl.scrollTop = editor.scrollTop;
  hl.scrollLeft = editor.scrollLeft;
}

// Studio editor highlight
function updateStudioHighlight() {
  const se = document.getElementById('studio-editor');
  const hl = document.getElementById('studio-highlight');
  if (!hl || !se) return;
  hl.innerHTML = highlightCode(se.value);
  hl.scrollTop = se.scrollTop;
  hl.scrollLeft = se.scrollLeft;
}

// Hook studio editor scroll
document.getElementById('studio-editor').addEventListener('scroll', updateStudioHighlight);

function showContextHint(code){
  if(state.mode!=='novice') return;
  const line=code.split('\n').pop().trim().toUpperCase();
  const hints={'ПРЯМОУГОЛЬНИК':'ПРЯМОУГОЛЬНИК x y ширина высота ЦВЕТ','КРУГ':'КРУГ x y радиус ЦВЕТ','КВАДРАТ':'КВАДРАТ x y сторона ЦВЕТ','ТРЕУГОЛЬНИК':'ТРЕУГОЛЬНИК x y основание высота ЦВЕТ','ЛИНИЯ':'ЛИНИЯ x1 y1 x2 y2 ЦВЕТ','ЭЛЛИПС':'ЭЛЛИПС x y rx ry ЦВЕТ','ЗВЕЗДА':'ЗВЕЗДА x y радиус ЦВЕТ [лучи]','ДУГА':'ДУГА x y радиус начало конец ЦВЕТ','ТЕКСТ':'ТЕКСТ x y слово размер ЦВЕТ','ПРОЗРАЧНОСТЬ':'ПРОЗРАЧНОСТЬ % (0-100)','ДВИГАТЬ':'ДВИГАТЬ № ось амплитуда секунды','ПРЫГАТЬ':'ПРЫГАТЬ № высота секунды','ПУЛЬС':'ПУЛЬС № мин макс секунды','ВРАЩАТЬ':'ВРАЩАТЬ № скорость','МИГАТЬ':'МИГАТЬ № мин макс секунды','RECT':'RECT x y w h COLOR','CIRCLE':'CIRCLE x y r COLOR','SQUARE':'SQUARE x y s COLOR','TRIANGLE':'TRIANGLE x y base h COLOR','LINE':'LINE x1 y1 x2 y2 COLOR','STAR':'STAR x y r COLOR [spikes]','MOVE':'MOVE # axis amp sec','BOUNCE':'BOUNCE # height sec','PULSE':'PULSE # min max sec','SPIN':'SPIN # speed','FADE':'FADE # min max sec'};
  for(const[k,v] of Object.entries(hints)){if(line.startsWith(k)){showHint(v);return;}}
}

// ════════════════════════════════════════════════════
// SETTINGS
// ════════════════════════════════════════════════════
function setMode(m){state.mode=m;document.getElementById('mode-novice').classList.toggle('active',m==='novice');document.getElementById('mode-beginner').classList.toggle('active',m==='beginner');saveState();}
function setLang(l){state.lang=l;document.getElementById('lang-ru').classList.toggle('active',l==='ru');document.getElementById('lang-en').classList.toggle('active',l==='en');saveState();}
function setTheme(t){state.theme=t;document.body.dataset.theme=t;document.getElementById('theme-light').classList.toggle('active',t==='light');document.getElementById('theme-dark').classList.toggle('active',t==='dark');render();saveState();}
function toggleBlock(id){const b=document.getElementById(id);if(!b)return;const header=b.querySelector('.panel-header'),body=b.querySelector('.panel-body');if(!body)return;header.classList.toggle('collapsed');body.classList.toggle('collapsed');}
function resetProgress(){if(!confirm('Сбросить весь прогресс?'))return;localStorage.removeItem('yca-state-v3');location.reload();}


import { compose } from './prompt-compose.js?v=20261217a';

const el = id => document.getElementById('pc-' + id);
const archive = el('archive');
const tasks = Array.from(archive.querySelectorAll('[data-id]'), node => ({
  ...node.dataset,
  title: node.querySelector('summary').textContent,
  text: node.querySelector('p').textContent.trim()
}));
const models = {
  any: '先交代要交給誰、哪個條件不能改。',
  gpt: '先說成果怎樣才算好，讓模型選做法。',
  literal: '把要求和交付標準分開，格式固定時可加一筆範例。',
  claude: '把要做到哪裡、何時停下來寫在最後。',
  gemini: '先放規則和材料，最後下任務。這是把 Gemini 3 的寫法沿用到 4。'
};
const levels = { fast: '快答', auto: '一般', deep: '深思' };
const buttons = [...el('filters').querySelectorAll('button')];
const choices = [...document.querySelectorAll('.pc-levels button')];
const list = el('list');
const narrow = window.matchMedia('(max-width: 800px)');
const byId = id => tasks.find(t => t.id === id);
const storeKey = 'swanky.prompt-cards.v1';
const drafts = new Map(); // Never save a reader's material in storage or a URL.
// Keep titles people remember from the article searchable after shortening a menu label.
const aliases = {
  next: '想看 AI 多做一步',
  angles: '通用型：研究、文章、簡報和一般創作',
  ship: '工程型：交給 Claude Code、Codex 這類寫程式的 agent',
  edge: '對抗驗證型：重構、複雜功能、品質改善和測試'
};
const paused = new Set();
const normalized = s => s.normalize('NFKC').toLowerCase().replace(/臺/g, '台').replace(/[\s、,:：]/g, '');
let favorites = new Set(), recent = [], active, model, level, filter = '全部';
let expanded = false, timer;
try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (Array.isArray(saved?.favorites)) favorites = new Set(saved.favorites.filter(byId));
  if (Array.isArray(saved?.recent)) recent = saved.recent.filter(byId).slice(0, 4);
} catch { /* Private browsing can disable storage. */ }

function notify(message) {
  clearTimeout(timer);
  el('feedback').textContent = message;
  timer = setTimeout(() => { el('feedback').textContent = ''; }, 4000);
}

function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify({ favorites: [...favorites], recent }));
    return true;
  } catch { return false; }
}

function link() {
  const url = new URL(location.pathname, location.origin);
  url.hash = new URLSearchParams({ pick: active.id, model, level }).toString();
  return url.href;
}

function sync() {
  // Preserve a visitor's campaign parameters, but don't forward them when sharing.
  const url = new URL(location.href);
  url.hash = new URL(link()).hash;
  history.replaceState(history.state, '', url);
}

function setOpen(open) {
  expanded = open;
  list.hidden = narrow.matches && !expanded;
  el('menu').setAttribute('aria-expanded', String(!list.hidden));
  el('menu').textContent = expanded ? '收起清單' : '換一張小抄　⌄';
}

function renderList() {
  const query = normalized(el('search').value);
  const matches = tasks.filter(task => {
    const group = filter === '全部' || (filter === '收藏' && favorites.has(task.id)) ||
      (filter === '原文' && task.source) || filter === task.group;
    return group && normalized([task.title, aliases[task.id], task.keys, task.group, task.hint, task.text, task.example].join(' ')).includes(query);
  });
  const rank = task => favorites.has(task.id) ? -1 : recent.includes(task.id) ? recent.indexOf(task.id) : 5;
  if (filter === '全部' && !query) matches.sort((a, b) => rank(a) - rank(b));
  buttons.forEach(b => b.setAttribute('aria-pressed', String(filter === b.textContent)));
  el('count').textContent = matches.length + ' 張';
  el('empty').hidden = matches.length > 0;
  el('empty').querySelector('p').textContent = filter === '收藏' && !favorites.size ?
    '還沒有收藏。按小抄右上角的「收藏」，下次就能在這裡找到它。' : '找不到符合的提示詞，換個說法或清除篩選試試。';
  el('menu').hidden = !matches.length;
  list.replaceChildren();
  for (const task of matches) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.key = task.id;
    b.setAttribute('aria-pressed', String(active.id === task.id));
    const label = document.createElement('span');
    label.textContent = (favorites.has(task.id) ? '★ ' : '') + task.title;
    const hint = document.createElement('small');
    hint.textContent = task.hint;
    b.append(label, hint);
    list.append(b);
  }
  setOpen(expanded);
}

function showBrief(open) {
  el('inputs').hidden = !open;
  el('edit').setAttribute('aria-expanded', String(open));
  el('edit').textContent = open ? '收起編輯' : paused.has(active.id) ? '放回我的任務' : el('brief').value ? '編輯我的任務' : '加上我的任務';
}

function updateText() {
  const brief = el('brief').value;
  const raw = model === 'any' && level === 'auto' && !brief.trim();
  el('text').textContent = compose(active, model, level, brief);
  el('variant').textContent = raw ? (active.source ? '專欄原句' : '完整提示詞') :
    (level === 'fast' ? '精簡版' : level === 'deep' ? '附查驗要求' : '完整提示詞') + (brief.trim() ? ' · 已加任務' : '');
  el('reset').hidden = raw;
  el('manual').hidden = true;
  el('copy').querySelector('span').textContent = brief.trim() ? '複製整份' : '複製提示詞';
  el('feedback').textContent = '';
  el('example').textContent = paused.has(active.id) || (brief && brief !== active.example) ? '先看範例' : '試填一個例子';
}

function renderCard() {
  el('label').textContent = active.group + (active.source ? '　／　專欄選句' : '　／　日常情境');
  el('title').textContent = active.title;
  el('model').value = model;
  choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
  const marked = favorites.has(active.id);
  el('fav').setAttribute('aria-pressed', String(marked));
  el('fav').querySelector('span').textContent = marked ? '已收藏' : '收藏';
  el('rec').textContent = '這題建議先用' + levels[active.level] + '。';
  el('advice').textContent = models[model] + '這裡只改文字，不會改模型設定。';
  updateText();
}

function pick(task, focus = false) {
  active = task;
  el('brief').value = paused.has(task.id) ? '' : drafts.get(task.id) || '';
  showBrief(Boolean(el('brief').value));
  el('sample').hidden = true;
  expanded = false;
  renderList();
  renderCard();
  if (focus) {
    el('title').focus({ preventScroll: true });
    if (narrow.matches || el('sheet').getBoundingClientRect().top < 70) {
      el('sheet').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
}

function readLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  model = Object.hasOwn(models, params.get('model')) ? params.get('model') : 'any';
  level = Object.hasOwn(levels, params.get('level')) ? params.get('level') : 'auto';
  const chosen = byId(params.get('pick'));
  pick(chosen || tasks[0]);
  if (chosen && narrow.matches) requestAnimationFrame(() => el('sheet').scrollIntoView({ block: 'start', behavior: 'instant' }));
}

function filterBy(value) {
  filter = value;
  expanded = true;
  list.scrollTop = 0;
  renderList();
}

buttons.forEach(b => b.addEventListener('click', () => filterBy(b.textContent)));
el('search').addEventListener('input', () => filterBy(filter));
el('search').addEventListener('keydown', e => {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter') list.querySelector('button')?.click();
  if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); list.querySelector('button')?.focus(); }
});
el('menu').addEventListener('click', () => setOpen(!expanded));
el('empty').querySelector('button').addEventListener('click', () => {
  el('search').value = '';
  filterBy('全部');
  el('search').focus();
});
narrow.addEventListener('change', () => setOpen(false));
list.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  pick(byId(b.dataset.key), true);
  sync();
});

el('fav').addEventListener('click', () => {
  const id = active.id;
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  renderList();
  renderCard();
  notify(save() ? (favorites.has(id) ? '已收藏，下次會排在前面。' : '已取消收藏。') : '目前瀏覽器只能暫存到這頁關閉。');
});
el('model').addEventListener('change', e => {
  model = e.target.value;
  renderCard();
  sync();
});
choices.forEach(b => b.addEventListener('click', () => {
  level = b.dataset.level;
  renderCard();
  sync();
}));

function changeBrief(value) {
  paused.delete(active.id);
  el('brief').value = value;
  drafts.set(active.id, value);
  el('sample').hidden = true;
  updateText();
}
el('brief').addEventListener('input', e => {
  drafts.set(active.id, e.target.value);
  el('sample').hidden = true;
  updateText();
});
el('edit').addEventListener('click', () => {
  if (!el('brief').value && drafts.get(active.id)) changeBrief(drafts.get(active.id));
  showBrief(el('inputs').hidden);
  if (!el('inputs').hidden) el('brief').focus();
});
el('example').addEventListener('click', () => {
  if (paused.has(active.id) || (el('brief').value && el('brief').value !== active.example)) {
    el('sample').textContent = active.example;
    el('sample').hidden = !el('sample').hidden;
    return;
  }
  changeBrief(active.example);
  showBrief(true);
  el('text').scrollIntoView({ block: 'nearest' });
});
el('clear').addEventListener('click', () => { changeBrief(''); el('brief').focus(); });
el('reset').addEventListener('click', () => {
  model = 'any';
  level = 'auto';
  const previous = drafts.get(active.id);
  if (previous && previous !== active.example) paused.add(active.id);
  else drafts.delete(active.id);
  el('brief').value = '';
  el('sample').hidden = true;
  showBrief(false);
  renderCard();
  sync();
});

async function copy(share) {
  const taskId = active.id;
  const value = share ? link() : el('text').textContent;
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    if (share) {
      const field = el('manual');
      field.hidden = false;
      field.value = value;
      field.focus();
      field.select();
    } else {
      const range = document.createRange();
      range.selectNodeContents(el('text'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    notify('已選取，請手動複製。');
    return;
  }
  if (share) {
    notify('已複製連結，不含你填的內容。');
  } else {
    recent = [taskId, ...recent.filter(id => id !== taskId)].slice(0, 4);
    renderList();
    const stored = save();
    notify('已複製，可以貼給 AI 了。' + (stored ? '' : '目前無法記住常用順序。'));
  }
}
el('copy').addEventListener('click', () => copy(false));
el('share').addEventListener('click', () => copy(true));
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#pick=')) readLink();
});
if (tasks.every(t => t.text && t.check && t.quick)) {
  readLink();
  archive.hidden = true;
  el('board').hidden = false;
}

import { compose } from './prompt-compose.js?v=20261217b';
import { modelKey, shareKey } from './prompt-models.js?v=20261217b';
import { connectPicker, showModel } from './prompt-picker.js?v=20261217b';
import { nicknames, roles, rankTasks } from './prompt-library.js?v=20261218a';
import { findTasks } from './prompt-situations.js?v=20261218a';

const el = id => document.getElementById('pc-' + id);
const archive = el('archive');
const tasks = Array.from(archive.querySelectorAll('[data-id]'), node => ({
  ...node.dataset,
  title: node.querySelector('summary').textContent,
  inspect: node.querySelector('.pc-look span').textContent,
  question: node.querySelector('a')?.textContent,
  url: node.querySelector('a')?.getAttribute('href'),
  text: node.querySelector('p').textContent.trim()
}));
const levels = { fast: '精簡', auto: '完整', deep: '加查核' };
const directions = [...el('shortcuts').querySelectorAll('[data-key]')];
const personal = el('personal');
const views = [...personal.querySelectorAll('button')];
const search = el('search');
for (const name of Object.keys(roles)) el('role').append(new Option(name, name));
const counts = new Map();
const choices = [...document.querySelectorAll('.pc-levels button')];
const list = el('list');
const byId = id => tasks.find(t => t.id === id);
const storeKey = 'swanky.prompt-cards.v1';
const drafts = new Map(); // Never save a reader's material in storage or a URL.
const paused = new Set();
let favorites = new Set(), recent = [], active, model, level, lastCopy, view = '', timer;
// A browser may allow reads but reject writes (for example, a full quota).
// Keep subsequent changes in this tab instead of reloading stale data.
let memoryOnly = false;
function readHistory() {
  if (memoryOnly) return;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storeKey)); }
  catch { return; } // Browsers can disable storage. Keep this tab's in-memory data.
  counts.clear();
  favorites.clear();
  recent = [];
  lastCopy = undefined;
  for (const { id } of tasks) {
    const n = saved?.counts?.[id];
    if (Number.isSafeInteger(n) && n > 0) counts.set(id, n);
  }
  const last = saved?.lastCopy;
  if (byId(last?.id) && Object.hasOwn(levels, last.level)) {
    lastCopy = { id: last.id, model: modelKey(last.model), level: last.level };
  }
  if (Array.isArray(saved?.favorites)) favorites = new Set(saved.favorites.filter(byId));
  if (Array.isArray(saved?.recent)) recent = saved.recent.filter(byId).slice(0, 4);
}

readHistory();
window.addEventListener('storage', event => {
  if (event.key !== null && event.key !== storeKey) return;
  readHistory();
  renderList();
  renderBookmark();
});

function notify(message) {
  clearTimeout(timer);
  el('feedback').textContent = message;
  timer = setTimeout(() => { el('feedback').textContent = ''; }, 4000);
}

function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify({ favorites: [...favorites], recent, counts: Object.fromEntries(counts), lastCopy }));
    return true;
  } catch {
    memoryOnly = true;
    return false;
  }
}

function link() {
  const url = new URL(location.pathname, location.origin);
  url.hash = new URLSearchParams({ pick: active.id, model: shareKey(model), level }).toString();
  return url.href;
}

function sync() {
  // Preserve a visitor's campaign parameters, but don't forward them when sharing.
  const url = new URL(location.href);
  url.hash = new URL(link()).hash;
  history.replaceState(history.state, '', url);
}

function setOpen(open) {
  el('results').hidden = !open;
  el('menu').setAttribute('aria-expanded', String(open));
  el('menu').textContent = open ? '收起清單' : '全部小抄';
  if (!open) {
    view = '';
    search.value = '';
    el('filter').value = '全部';
    el('manual-task').hidden = true;
    for (const button of views) button.setAttribute('aria-pressed', 'false');
  }
}

for (const button of directions) {
  const task = byId(button.dataset.key);
  button.querySelector('span').textContent = task.title;
  button.querySelector('small').textContent = nicknames[task.id];
}

// The four choices never move. Apply copy history only in the personal lists.
function renderList() {
  for (const button of views) {
    const key = button.dataset.view;
    button.hidden = !(key === '收藏' ? favorites.size : key === '最近複製' ? recent.length : counts.size > 1);
    if (button.hidden && key === view) view = '';
    button.setAttribute('aria-pressed', String(view === key));
  }
  personal.hidden = views.every(b => b.hidden);
  el('forget').hidden = personal.hidden && !lastCopy && !counts.size;
  const filter = view && view !== '常用' ? view : el('filter').value;
  const order = rankTasks(tasks, {
    role: el('role').value, favorites: view === '收藏' ? favorites : new Set(),
    recent: view ? recent : [], counts: view ? counts : new Map()
  });
  const matches = findTasks(order, { query: search.value, filter, favorites, recent });
  el('manual-task').hidden = true;
  el('count').textContent = matches.length + ' 張';
  el('empty').hidden = matches.length > 0;
  list.replaceChildren();
  for (const task of matches) {
    const row = document.createElement('div');
    row.className = 'pc-row';
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.key = task.id;
    b.setAttribute('aria-pressed', String(active.id === task.id));
    const label = document.createElement('span');
    label.textContent = (favorites.has(task.id) ? '★ ' : '') + task.title;
    const hint = document.createElement('small');
    hint.textContent = task.hint;
    b.append(label, hint);
    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.dataset.copy = task.id;
    copyButton.textContent = '複製';
    copyButton.setAttribute('aria-label', '複製「' + task.title + '」，不含你的材料');
    copyButton.setAttribute('aria-describedby', 'pc-speed');
    row.append(b, copyButton);
    list.append(row);
  }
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
  el('text').scrollTop = 0;
  el('hint').textContent = brief.trim() === active.example ? active.inspectExample : active.inspect;
  el('variant').textContent = levels[level] + (brief.trim() ? ' · 已加任務' : raw && active.source ? ' · 原句' : '');
  el('reset').hidden = raw;
  el('manual').hidden = true;
  el('copy').querySelector('span').textContent = brief.trim() ? '複製整份' : '複製提示詞';
  el('feedback').textContent = '';
  el('example').textContent = paused.has(active.id) || (brief && brief !== active.example) ? '先看範例' : '試填一個例子';
}

function renderBookmark() {
  const marked = favorites.has(active.id);
  el('fav').setAttribute('aria-pressed', String(marked));
  el('fav').querySelector('span').textContent = marked ? '已收藏' : '收藏這張';
}

function renderCard() {
  const universal = active.id === 'universal';
  el('label').hidden = !universal;
  el('universal').hidden = universal;
  for (const button of directions) button.setAttribute('aria-pressed', String(button.dataset.key === active.id));
  el('title').textContent = active.title;
  const related = el('related');
  related.parentElement.hidden = !active.url;
  if (active.url) {
    related.href = active.url;
    related.textContent = active.question;
  }
  showModel(model, active);
  const modelName = el('model-name').textContent;
  el('current').textContent = modelName;
  el('speed').textContent = '清單只複製「' + modelName + ' · ' + levels[level] + '」，不含你的材料。';
  choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
  renderBookmark();
  el('rec').textContent = active.level === level ? '' : '這題可試「' + levels[active.level] + '」。';
  updateText();
}

function loadBrief() {
  el('brief').value = paused.has(active.id) ? '' : drafts.get(active.id) || '';
  showBrief(Boolean(el('brief').value));
  el('sample').hidden = true;
}
function pick(task, focus = false) {
  active = task;
  loadBrief();
  setOpen(false);
  renderList();
  renderCard();
  if (focus) {
    el('title').focus({ preventScroll: true });
    if (el('sheet').getBoundingClientRect().top < 76 || el('copy').getBoundingClientRect().bottom > innerHeight) {
      el('sheet').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
}

function readLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  model = modelKey(params.get('model'));
  level = Object.hasOwn(levels, params.get('level')) ? params.get('level') : 'auto';
  const chosen = byId(params.get('pick'));
  if (chosen && drafts.get(chosen.id)) paused.add(chosen.id);
  const restore = !params.has('pick') && !params.has('level') && !params.has('model') && lastCopy;
  if (restore) {
    model = lastCopy.model;
    level = lastCopy.level;
  }
  pick(chosen || (restore && byId(restore.id)) || byId('universal'));
  if (params.has('model') && model === 'any' && params.get('model') !== 'any') notify('找不到這個版本，已改用不限模型。');
}

function openList(nextView = '') {
  view = nextView;
  setOpen(true);
  renderList();
  list.scrollTop = 0;
}

el('filter').addEventListener('change', () => openList());
el('role').addEventListener('change', () => openList(view));
personal.addEventListener('click', e => {
  const key = e.target.closest('button')?.dataset.view;
  if (!key) return;
  if (key === view) return setOpen(false);
  search.value = '';
  el('filter').value = '全部';
  el('role').selectedIndex = 0;
  openList(key);
});

el('shortcuts').addEventListener('click', e => {
  const b = e.target.closest('button[data-key]');
  if (!b) return;
  pick(byId(b.dataset.key));
  sync();
});
function backToDefault() {
  pick(byId('universal'), true);
  sync();
}
el('universal').addEventListener('click', backToDefault);
function runSearch() {
  // A new phrase searches every card, even right after browsing a personal list.
  if (view) el('filter').value = '全部';
  openList();
}
search.addEventListener('input', e => { if (!e.isComposing) runSearch(); });
search.addEventListener('compositionend', runSearch);
search.addEventListener('keydown', e => {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === 'Enter' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (el('results').hidden) openList();
    const results = list.querySelectorAll('[data-key]');
    if (e.key === 'Enter' && results.length === 1) results[0].click();
    else (results[0] || el('empty').querySelector('button')).focus();
  }
});
el('menu').addEventListener('click', () => {
  if (el('results').hidden) openList();
  else setOpen(false);
});
el('board').addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.isComposing || e.keyCode === 229 || el('results').hidden) return;
  e.preventDefault();
  setOpen(false);
  search.focus();
});
const [emptyDefault, emptyAll] = el('empty').querySelectorAll('button');
emptyDefault.addEventListener('click', backToDefault);
emptyAll.addEventListener('click', () => {
  search.value = '';
  el('filter').value = '全部';
  openList();
  search.focus();
});

list.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.copy) {
    copy(false, false, byId(b.dataset.copy));
    return;
  }
  pick(byId(b.dataset.key), true);
  sync();
});

el('fav').addEventListener('click', () => {
  const id = active.id;
  readHistory();
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  renderList();
  renderCard();
  notify(save() ? (favorites.has(id) ? '已加入這個瀏覽器的「我的收藏」。' : '已取消收藏。') : '目前瀏覽器只能暫存到這頁關閉。');
});
function setAdjust(open) {
  el('adjust').hidden = !open;
  el('configure').setAttribute('aria-expanded', String(open));
}
function showGuide() {
  setAdjust(true);
  el('guide').open = true;
  requestAnimationFrame(() => el('guide').scrollIntoView({block: 'nearest'}));
}
el('configure').addEventListener('click', () => setAdjust(el('adjust').hidden));
el('source').addEventListener('click', e => {
  if (el('source').getAttribute('href') !== '#guide') return;
  e.preventDefault();
  showGuide();
});

connectPicker(() => model, key => {
  model = modelKey(key);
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

el('forget').addEventListener('click', () => {
  if (!window.confirm('要清除這個瀏覽器裡的小抄收藏、複製紀錄和上次設定嗎？本頁正在編輯的內容會保留。')) return;
  try {
    localStorage.removeItem(storeKey);
    memoryOnly = false;
  } catch { memoryOnly = true; }
  favorites.clear();
  counts.clear();
  recent = [];
  lastCopy = undefined;
  setOpen(false);
  renderList();
  renderCard();
  notify(memoryOnly ? '已清除本頁暫存，無法存取瀏覽器的紀錄。' : '這個瀏覽器的小抄紀錄已清除。');
});

async function copy(share, intro = false, quickTask = null) {
  const taskId = quickTask?.id || active.id;
  const settings = { id: taskId, model, level };
  let value = el('text').textContent;
  if (share) value = intro ? active.intro + '\n' + link() : link();
  // A list action always copies the template, even if this card has a draft.
  if (quickTask) value = compose(quickTask, model, level);
  el('manual-task').hidden = true;
  el('manual').hidden = true;
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    if (share || quickTask) {
      const field = el(quickTask ? 'manual-task' : 'manual');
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
    notify(intro ? '已複製介紹和連結，不含你的材料。' : '已複製連結，不含你填的內容。');
  } else {
    readHistory();
    lastCopy = settings;
    counts.set(taskId, (counts.get(taskId) || 0) + 1);
    recent = [taskId, ...recent.filter(id => id !== taskId)].slice(0, 4);
    const keepFocus = quickTask && document.activeElement?.dataset.copy === taskId;
    renderList();
    if (keepFocus) list.querySelector('[data-copy="' + taskId + '"]')?.focus({preventScroll: true});
    const stored = save();
    const message = '已複製' + (quickTask ? '模板，不含材料' : '') + '。';
    notify(message + (stored ? '這個瀏覽器下次會開啟「' + byId(taskId).title + '」。' : '這個瀏覽器無法儲存紀錄。'));
  }
}
el('copy').addEventListener('click', () => copy(false));
el('share').addEventListener('click', () => copy(true));
el('intro').addEventListener('click', () => copy(true, true));
window.addEventListener('hashchange', () => {
  if (location.hash === '#guide') showGuide();
  else if (!location.hash || new URLSearchParams(location.hash.slice(1)).has('pick')) readLink();
});
if (tasks.every(t => t.text && t.check && t.quick)) {
  readLink();
  archive.hidden = true;
  el('board').hidden = false;
  if (location.hash === '#guide') showGuide();
}

// Each paragraph is independent. Two editions can reuse a paragraph number,
// and saving in another tab must not replace this tab's other clippings.
const prefix = 'bk-clip-v1:';
// 長篇是 /書/text/007/，回數要和段落編號一致；短篇集是 /書/篇名/，篇名以字母開頭
const address = /^\/(?:[\w-]+\/)*[a-z][a-z0-9-]*\/(?:text\/(?:[a-z0-9-]+\/)?(\d{3})\/#p-\1-\d{4}|(?!text\/)[a-z][a-z0-9-]*\/#p-\d{3}-\d{4})$/;

function valid(row) {
  return row && typeof row.href === 'string' && address.test(row.href) &&
    typeof row.source === 'string' && row.source.trim() &&
    typeof row.text === 'string' && row.text.trim() && Number.isFinite(row.time);
}

export function readClips(storage) {
  const rows = [];
  let skipped = false;
  try {
    for (const key of Object.keys(storage())) {
      if (!key.startsWith(prefix)) continue;
      try {
        const row = JSON.parse(storage().getItem(key));
        if (valid(row) && key === prefix + row.href) rows.push(row);
        else skipped = true;
      } catch { skipped = true; }
    }
  } catch { return { rows, warning: '這個瀏覽器無法讀取書摘。' }; }
  rows.sort((a, b) => b.time - a.time);
  return { rows, warning: skipped ? '有些書摘無法讀取，這裡只列出能開啟的段落。' : '' };
}

export function writeClip(storage, row, remove = false) {
  if (!valid(row)) return false;
  try {
    const key = prefix + row.href;
    if (remove) storage().removeItem(key);
    else storage().setItem(key, JSON.stringify(row));
    return true;
  } catch { return false; }
}

const storage = () => window.localStorage;
const reference = row => row.source + '・第 ' + Number(row.href.slice(-4)) + ' 段';

export function clipText(rows, origin) {
  return rows.map(row => [reference(row), row.text, new URL(row.href, origin).href].join('\n')).join('\n\n');
}

function shelf(root) {
  const list = root.querySelector('[data-clip-list]');
  const status = root.querySelector('[data-clip-status]');
  const undo = root.querySelector('[data-clip-undo]');
  const save = root.querySelector('[data-clip-export]');
  let removed = null;
  let rows = [];
  function node(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }
  function draw(message = '') {
    const reading = readClips(storage);
    rows = reading.rows;
    root.hidden = !rows.length && !removed && location.hash !== '#book-clips';
    save.disabled = !rows.length;
    undo.hidden = !removed;
    root.querySelector('[data-clip-count]').textContent = rows.length + ' 段';
    status.textContent = message || reading.warning || (rows.length ? '' : '在原文裡點一段文字，就能加入書摘。');
    list.replaceChildren();
    rows.forEach((row, index) => {
      const item = document.createElement('li');
      const link = node('a', reference(row) + ' →');
      link.href = row.href;
      link.title = '回到原文';
      const remove = node('button', '移除');
      remove.type = 'button';
      remove.setAttribute('aria-label', '移除' + reference(row));
      remove.onclick = () => {
        if (!writeClip(storage, row, true)) {
          status.textContent = '無法移除，請檢查瀏覽器的儲存設定。';
          return;
        }
        removed = row;
        draw('已移除' + reference(row) + '。');
        (list.children[index] || list.lastElementChild)?.querySelector('button').focus();
        if (!rows.length) undo.focus();
      };
      const quote = node('blockquote', row.text);
      item.append(link, remove);
      if (row.text.length > 130) {
        const details = document.createElement('details');
        const summary = node('summary', [...row.text.trim()].slice(0, 60).join('') + '…');
        details.append(summary, quote);
        item.append(details);
      } else item.append(quote);
      list.append(item);
    });
  }
  undo.onclick = () => {
    if (!writeClip(storage, removed)) {
      status.textContent = '無法復原，請檢查瀏覽器的儲存設定。';
      return;
    }
    removed = null;
    draw('已放回書摘。');
    root.querySelector('h2').focus();
  };
  save.onclick = () => {
    const file = new Blob(['\uFEFF', clipText(rows, location.origin)], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = '古典小說書摘.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  draw();
  return draw;
}

// 原生選單會在每次按方向鍵時觸發 change。鍵盤可連續預覽，按 Enter 才離開選單。
export function bindPicker(picker, preview, toggle) {
  let pointing = false;
  const confirm = () => toggle.focus({ preventScroll: true });
  picker.onpointerdown = () => { pointing = true; };
  picker.onkeydown = event => {
    pointing = false;
    if (event.key === 'Enter' && !event.isComposing && picker.value) {
      event.preventDefault();
      confirm();
    }
  };
  picker.onchange = () => {
    preview(picker.value);
    if (pointing && picker.value) confirm();
    pointing = false;
  };
}

function reader(root) {
  const body = document.getElementById('chapter-body');
  const picker = root.querySelector('select');
  const tray = root.querySelector('.clip-tray');
  const status = root.querySelector('[data-clip-status]');
  const toggle = root.querySelector('[data-clip-toggle]');
  const paragraphs = new Map();
  let active = null;
  let saved = new Set();
  for (const p of body.querySelectorAll('p[id^="p-"]')) {
    const href = location.pathname + '#' + p.id;
    if (!address.test(href) || !p.textContent.trim()) continue;
    paragraphs.set(p.id, p);
    const label = Number(p.id.slice(-4)) + '　' + [...p.textContent.trim()].slice(0, 14).join('');
    picker.add(new Option(label, p.id));
  }
  if (!paragraphs.size) return;
  root.hidden = false;
  function sync(message = '') {
    const { rows, warning } = readClips(storage);
    saved = new Set(rows.map(row => row.href));
    root.querySelector('[data-clip-count]').textContent = '（' + saved.size + '）';
    root.querySelectorAll('[data-clip-link]').forEach(link => { link.hidden = !saved.size; });
    for (const p of paragraphs.values()) {
      p.classList.toggle('clip-saved', saved.has(location.pathname + '#' + p.id));
    }
    if (!active) return;
    toggle.textContent = active.classList.contains('clip-saved') ? '移除書摘' : '加入書摘';
    status.textContent = message || warning || (document.activeElement === picker
      ? '按方向鍵換段，按 Enter 移到書摘按鈕。'
      : '整段原文和出處只存在這個瀏覽器。');
  }
  function dismiss() {
    active?.classList.remove('clip-active');
    active = null;
    picker.value = '';
    tray.hidden = true;
  }
  function choose(p, fromPicker) {
    if (!p) return dismiss();
    active?.classList.remove('clip-active');
    active = p;
    active.classList.add('clip-active');
    picker.value = p.id;
    const preview = [...p.textContent.trim()];
    root.querySelector('[data-clip-preview]').textContent =
      '第 ' + Number(p.id.slice(-4)) + ' 段　' + preview.slice(0, 20).join('') + (preview.length > 20 ? '…' : '');
    tray.hidden = false;
    sync();
    if (fromPicker) p.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  bindPicker(picker, id => choose(paragraphs.get(id), true), toggle);
  picker.onblur = () => {
    if (active) sync();
  };
  const pair = document.getElementById('book-pair');
  if (pair) new MutationObserver(() => { if (!pair.hidden) dismiss(); })
    .observe(pair, { attributes: true, attributeFilter: ['hidden'] });
  body.addEventListener('click', event => {
    if (pair && !pair.hidden) return dismiss();
    if (event.defaultPrevented || event.target.closest('a,button,summary') || !getSelection().isCollapsed) return;
    const p = event.target.closest('p[id^="p-"]');
    if (p && paragraphs.has(p.id)) choose(p, false);
  });
  toggle.onclick = () => {
    const href = location.pathname + '#' + active.id;
    const remove = saved.has(href);
    const copy = active.cloneNode(true);
    copy.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    const row = { href, text: copy.textContent, source: root.dataset.clipSource, time: Date.now() };
    if (!writeClip(storage, row, remove)) {
      status.textContent = '無法更新書摘，請先複製原文，再檢查瀏覽器的儲存空間。';
      return;
    }
    sync(remove ? '已移除，按「加入書摘」可放回。' : '已加入書摘，可回書房下載。');
  };
  function close() {
    const returnFocus = tray.contains(document.activeElement) || document.activeElement === picker;
    dismiss();
    if (returnFocus) {
      picker.focus({ preventScroll: true });
      picker.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }
  root.querySelector('[data-clip-dismiss]').onclick = close;
  document.addEventListener('keydown', event => {
    if (active && event.key === 'Escape') close();
  });
  // The separate sentence notebook must remain usable when a selection starts.
  document.addEventListener('selectionchange', () => {
    if (active && !getSelection().isCollapsed) dismiss();
  });
  sync();
  return sync;
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.book-clips');
  if (root) {
    const refresh = root.id === 'book-clips' ? shelf(root) : reader(root);
    window.addEventListener('storage', e => { if (!e.key || e.key.startsWith(prefix)) refresh?.(); });
    window.addEventListener('pageshow', e => { if (e.persisted) refresh?.(); });
  }
}

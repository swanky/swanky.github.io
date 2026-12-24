import { findEntries, rememberSearch } from './book-finder.js?v=20261223-1';

// 僅檢索現有回目，保留缺回提示和轉往其他版本的連結。不要帶入防雷模式遮住的摘要。
const root = document.querySelector('.bk-jump');
if (root) {
  const chapters = [];
  const missing = new Set();
  for (const a of document.querySelectorAll('.bk-chapter-list a, .jpm-chapter-list a')) {
    const number = a.dataset.number || new URL(a.href).pathname.match(/\/(\d{3})\/$/)?.[1];
    if (!number) continue;
    if (a.hasAttribute('data-missing')) missing.add(a.href);
    if (a.closest('.bk-chapter-list')?.previousElementSibling?.id === 'with-guide') continue;   // 這幾篇在卷次裡還會再列一次
    const label = a.dataset.group || a.querySelector('.no')?.textContent || '卷首';
    const caption = a.querySelector('.ttl,.cp')?.textContent || '';
    chapters.push([Number(number), label, label + '　' + caption, a.href, null, []]);
  }
  const input = root.querySelector('input');
  const list = root.querySelector('ol');
  const full = root.querySelector('[data-jump-full]');
  const feedback = root.querySelector('[role=status]');
  function filter() {
    const q = input.value.trim();
    const dest = new URL(full.href);
    if (q) dest.searchParams.set('q', q);
    else dest.searchParams.delete('q');
    full.href = dest;
    list.replaceChildren();
    feedback.textContent = '';
    if (!q) return;
    const found = findEntries(chapters, [], q);
    if (!found.length) {
      feedback.textContent = (root.dataset.unit === '篇' ? '篇名裡' : '回目中') + '找不到，試試別的字或查全文。';
      return;
    }
    const available = found.filter(({ chapter }) => !missing.has(chapter[3])).length;
    feedback.textContent = available ? '找到 ' + available + ' 篇' : '這一版沒有這一回，可改讀下方連結的版本。';
    for (const { chapter } of found) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = chapter[3];
      link.textContent = chapter[2];
      li.append(link);
      list.append(li);
    }
  }
  input.addEventListener('input', () => {
    filter();
    rememberSearch(input);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) (list.querySelector('a') || full).focus();
  });
  root.hidden = chapters.length === 0;
  input.value = history.state?.bookSearch?.term ?? '';
  filter();
}

export function incidentExample(parts, repeat) {
  const merged = 800 * parts;
  const rate = 4 / merged * 10000;
  return { merged, rate, reduction: (1 - rate / 50) * 100, notifications: repeat ? 12 : 4 };
}

export const runs = [
  Array.from({length: 60}, (_, i) => i % 6 === 5 ? 40 : 12),
  Array.from({length: 60}, (_, i) => i >= 25 && i < 35 ? 40 : 12)
];

// Half-open time intervals. A slow frame can straddle either end of the window.
export function overlap(run, start, length = 200) {
  let time = 0;
  let total = 0;
  for (const ms of run) {
    const end = time + ms;
    if (ms === 40) total += Math.max(0, Math.min(end, start + length) - Math.max(time, start));
    time = end;
  }
  return total;
}

function init(section) {
  const el = selector => section.querySelector(selector);
  const all = selector => section.querySelectorAll(selector);
  const range = el('input[type=range]');
  const repeat = el('#ev-repeat');
  const message = el('[data-message]');
  const result = el('[data-result]');
  const isPR = section.dataset.lab === 'pr';
  const key = isPR ? 'parts' : 'turn';
  const params = new URLSearchParams(location.search);
  const url = new URL(document.querySelector('link[rel=canonical]').href);
  url.hash = section.dataset.lab + '-lab';
  if (params.has(key) && /^\d{1,3}$/.test(params.get(key))) {
    const value = Number(params.get(key));
    if (value >= +range.min && value <= +range.max && value % +range.step === 0) range.value = value;
  }
  if (repeat) repeat.checked = params.get('repeat') === '1';
  all('[data-timeline]').forEach((row, i) => {
    for (const ms of runs[i]) {
      const frame = document.createElement('i');
      frame.style.flexGrow = ms;
      if (ms === 40) frame.className = 'ev-slow';
      row.append(frame);
    }
  });
  const fmt = number => Number(number.toFixed(1)).toLocaleString('zh-TW');
  function update() {
    const n = range.valueAsNumber;
    message.replaceChildren();
    el('[data-count]').textContent = n;
    url.searchParams.set(key, n);
    if (isPR) {
      const {merged, rate, reduction, notifications} = incidentExample(n, repeat.checked);
      const val = fmt(rate);
      el('[data-rate]').textContent = val + ' 起';
      el('[data-bar]').style.width = (rate * 2) + '%';
      result.textContent = '4 ÷ ' + fmt(merged) + ' × 10,000 ' + (n === 3 ? '≈ ' : '＝ ') + val +
        '。' + (n === 1 ? '這是原來的比率' : '比原來少 ' + fmt(reduction) + '%') + '，實際事故仍有 4 起。';
      el('[data-events]').textContent = '通知 ' + notifications + ' 次，事故 4 起，須立即處理的部署 2 次。變更失敗率仍是 2 ÷ 40 ＝ 5%。';
      if (repeat.checked) url.searchParams.set('repeat', '1');
      else url.searchParams.delete('repeat');
    } else {
      const values = runs.map(run => overlap(run, n));
      all('[data-ms]').forEach((ms, i) => { ms.textContent = values[i]; });
      all('[data-window]').forEach(marker => { marker.style.left = (n / 10) + '%'; });
      result.textContent = '第 ' + n + ' 到 ' + (n + 200) + ' 毫秒，甲有 ' + values[0] +
        ' 毫秒落在慢格內，乙有 ' + values[1] + ' 毫秒。';
    }
  }
  let counted = false;
  section.addEventListener('input', e => {
    if (!e.target.matches('input')) return;
    const before = result.textContent;
    update();
    if (counted || e.target !== range || !e.isTrusted || before === result.textContent || !window.gtag) return;
    counted = true;
    const topic = isPR ? 'all-code-is-slop' : 'game-feel';
    const flag = 'exercise_adjust:' + topic;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, '1');
    } catch { /* With storage disabled, count once on this page. */ }
    window.gtag('event', 'exercise_adjust', { topic });
  });
  el('[data-reset]').addEventListener('click', () => {
    range.value = range.defaultValue;
    if (repeat) repeat.checked = false;
    update();
  });
  el('[data-share]').addEventListener('click', async () => {
    const note = isPR
      ? '模擬同樣 800 項修改，每項拆成 ' + range.value + ' 筆 PR。每萬筆 PR 的事故數怎麼變？' + result.textContent + el('[data-events]').textContent
      : '兩組模擬都每秒 60 格，耗時 40 毫秒的慢格排法不同。' + result.textContent + '這段時間不能當成操作延遲。';
    const text = note + '\n' + url.href;
    try {
      await navigator.clipboard.writeText(text);
      message.textContent = '已複製數字和連結';
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.setAttribute('aria-label', '請複製數字和連結');
      message.replaceChildren(field);
      field.focus();
      field.select();
    }
  });
  update();
  for (const control of all('[data-controls]')) control.hidden = false;
}
if (typeof document !== 'undefined') document.querySelectorAll('[data-lab]').forEach(init);

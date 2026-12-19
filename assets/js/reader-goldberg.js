// The linked players stay independent. Times and impressions belong to the listener.
export function reading(raw, limit) {
  const value = raw.trim().replace('．', '.');
  if (!value) return { label: '未記秒數', error: '' };
  const max = Math.round(limit * 10);
  if (!/^(?:\d+(?:\.\d)?|\.\d)$/.test(value) || Number(value) <= 0 || Number(value) > limit) {
    return { label: '請核對秒數', error: '請填大於 0、最多 ' + (max / 10) + ' 秒的數字，可留一位小數。' };
  }
  const ticks = Math.round(Number(value) * 10);
  return { ticks, label: (ticks / 10) + ' 秒', error: '' };
}

export function difference(a, b) {
  if (a.error || b.error) return '請先更正上方標出的秒數，再比較兩次停頓。';
  if (a.ticks === undefined || b.ticks === undefined) return '兩張都記下秒數，就能比較你在哪一次較早停下來。';
  if (a.ticks === b.ticks) return '兩次記下的秒數相同。再聽一次，旋律也停在同一個音嗎？';
  const earlier = a.ticks < b.ticks ? '甲比乙' : '乙比甲';
  return earlier + '早 ' + Math.abs(a.ticks - b.ticks) / 10 + ' 秒到達你選的逗點。';
}

// Five taps delimit four intervals. The second spacing fits three taps into two beats.
export function beatSpacing(taps) {
  if (taps.length !== 5 || !taps.every((n, i) => Number.isFinite(n) && (!i || n > taps[i-1]))) return null;
  const original = (taps[4] - taps[0]) / 4000;
  return [original, original * 2 / 3];
}

function setup(root) {
  const reset = root.querySelector('[data-rg-reset]');
  const columns = ['a', 'b'].map((id, i) => ({
    seconds: root.querySelector('#rg-' + id),
    note: root.querySelector('#rg-note-' + id),
    error: root.querySelector('#rg-error-' + id),
    slip: root.querySelector('[data-rg-slip="' + id + '"]'),
    output: root.querySelector('[data-rg-result="' + id + '"]'),
    // Durations of the two linked YouTube videos, not the Apple compilation.
    limit: i === 0 ? 113 : 186
  }));
  const update = () => {
    const entries = columns.map(({ seconds, note, error, slip, output, limit }) => {
      const entry = reading(seconds.value, limit);
      seconds.setAttribute('aria-invalid', String(Boolean(entry.error)));
      error.textContent = entry.error;
      slip.textContent = entry.ticks === undefined ? '＿＿ 秒' : entry.label;
      output.textContent = entry.label + '\n' + (note.value.trim() || '還沒寫下聽感。');
      return entry;
    });
    root.querySelector('.rg-difference').textContent = difference(...entries);
  };
  reset.addEventListener('click', () => {
    for (const {seconds, note} of columns) {
      seconds.value = '';
      note.value = '';
    }
    root.querySelector('#rg-reveal').open = false;
    update();
    columns[0].seconds.focus();
  });
  root.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
  reset.hidden = false;

  const tap = root.querySelector('[data-rg-tap]');
  const message = tap.querySelector('[role="status"]');
  const taps = [];
  tap.querySelector('button').addEventListener('click', () => {
    const now = performance.now();
    if (taps.length === 5 || now - taps.at(-1) > 3000) taps.length = 0;
    taps.push(now);
    if (taps.length < 5) {
      message.textContent = '已敲 ' + taps.length + ' 下。停超過三秒會從頭算。';
      return;
    }
    const result = beatSpacing(taps);
    message.textContent = result && result[0] >= .05
      ? '平均每拍 ' + result[0].toFixed(2) + ' 秒。換成三拍，每拍約 ' + result[1].toFixed(2) + ' 秒。再敲可重算。'
      : '太快了，請放慢一點再敲五下。';
  });
  tap.hidden = false;
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.wr-goldberg');
  if (root) setup(root);
}

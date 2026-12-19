import { linkPractice } from './inline-practice.js';

const labels = {10: '十月', 11: '十一月'};
const months = [10, 11];
const swapped = {10: 11, 11: 10};

export function newTrial() {
  return {revision: 1, full: false, inspectedFull: false, opened: {}, preview: null};
}

export function trialStep(state, action) {
  if (action === 'reset') return newTrial();
  if (action === 'swap') return {...newTrial(), revision: state.revision + 1, full: state.full, inspectedFull: state.full};
  if (action === 'full') return {...state, full: !state.full, inspectedFull: true, preview: null};
  if (!months.includes(action) || (action === 10 && state.full)) return state;
  const target = state.revision % 2 === 1 ? swapped[action] : action;
  return {...state, opened: {...state.opened, [action]: target}, preview: target};
}

export function nextCheck(state) {
  const missing = months.filter(m => !state.opened[m]);
  if (missing.length) {
    if (state.full && missing.includes(10)) return '先取消十月場額滿，再核對十月場的表單標題。';
    return '待驗的表單還有' + missing.map(m => labels[m] + '場').join('、') + '。';
  }
  if (months.some(m => state.opened[m] !== m)) return '兩個月對調了。把網址換回來，再驗兩場。';
  if (!state.inspectedFull) return '兩個標題都對。再試試十月場額滿時，哪個按鈕會消失。';
  return '兩個標題都對，也試過額滿畫面了。想想看，你最初寫的條件涵蓋了哪幾項？';
}

export function initCoding(root) {
  const find = selector => root.querySelector(selector);
  const rule = find('#code-rule');
  const updateRule = () => {
    find('[data-rule-copy]').textContent = rule.value.trim();
    find('.code-rule-note').hidden = !rule.value.trim();
  };
  let state = newTrial();
  function render() {
    find('#code-full').checked = state.full;
    find('[data-open="10"]').hidden = state.full;
    find('[data-month="10"] span').hidden = !state.full;
    find('[data-preview]').textContent = state.preview
      ? '週末工作坊・' + labels[state.preview] + '場報名表'
      : '先選一場，核對表單標題。';
    find('[data-revision]').textContent = '第 ' + state.revision + ' 版' +
      (state.revision === 1 ? '　原始連結' : '　已換網址，舊結果不沿用');
    for (const m of months) {
      const actual = state.opened[m];
      find('[data-check="' + m + '"]').textContent = labels[m] + '場 → ' +
        (!actual ? '待驗' : labels[actual] + '場表單，' + (actual === m ? '相符' : '月份不符'));
    }
    find('[data-check="full"]').textContent = state.inspectedFull
      ? '額滿時，十月場保留，只有十一月場可點。'
      : '十月場額滿 → 待驗';
    find('[data-next]').textContent = nextCheck(state);
  }
  function step(action) {
    state = trialStep(state, action);
    render();
  }
  rule.addEventListener('input', updateRule);
  find('#code-full').addEventListener('change', () => step('full'));
  root.querySelectorAll('[data-open]').forEach(button => {
    button.addEventListener('click', () => step(Number(button.dataset.open)));
  });
  find('[data-swap]').addEventListener('click', () => step('swap'));
  find('[data-start-over]').addEventListener('click', () => step('reset'));
  updateRule();
  render();
  find('[data-code-paper]').hidden = true;
  find('.code-lab').hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('.wr-coding').forEach(initCoding);
  document.querySelectorAll('.wr-coding').forEach(linkPractice);
}

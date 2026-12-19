import { linkPractice } from './inline-practice.js';

const guesses = { wait: '在等人', notice: '剛發現了什麼', unsure: '還看不出來' };
const clues = {
  eyes: '順著她看的方向，下一步找找畫面左邊有什麼。',
  mouth: '用手指遮一下嘴唇，光看雙眼，你還會選一樣的答案嗎？',
  light: '留意她臉頰的亮處。下一步把全幅調暗，再看一次。'
};

export function compareLooks(first, second) {
  if (!guesses[second]) return '第二次看到的細節，有讓你改口嗎？';
  if (!guesses[first]) return '這次你選「' + guesses[second] + '」。回到第一步，看看只露出臉時你會選什麼。';
  if (first === second) return '兩次都選「' + guesses[first] + '」。如果你得換個說法，畫面裡哪個細節幫得上忙？';
  return '第一次你選「' + guesses[first] + '」，現在選「' + guesses[second] + '」。試著只改回畫框，看看你還會不會改口。';
}

export function secondsBetween(start, stop) {
  return ((stop - start) / 1000).toFixed(1);
}

const page = typeof document !== 'undefined' && document.querySelector('.wr-gaze');
if (page) {
  const picked = name => page.querySelector('input[name="' + name + '"]:checked')?.value;
  const hint = page.querySelector('[data-gaze-clue]');
  const result = page.querySelector('[data-gaze-result]');
  function update() {
    hint.textContent = clues[picked('clue')] || '';
    hint.hidden = !hint.textContent;
    result.textContent = compareLooks(picked('first'), picked('second'));
    result.hidden = !picked('second');
  }
  update();
  page.addEventListener('change', update);

  const watch = page.querySelector('[data-gaze-watch]');
  const elapsed = page.querySelector('[data-gaze-time]');
  let start = null;
  watch.parentElement.hidden = false;
  watch.addEventListener('click', () => {
    if (start === null) {
      start = performance.now();
      watch.textContent = '停下計時';
      elapsed.textContent = '目光離開眼睛時，按一下停下來。';
    } else {
      elapsed.textContent = '兩次按鍵相隔 ' + secondsBetween(start, performance.now()) + ' 秒，包含反應時間。';
      start = null;
      watch.textContent = '再計一次';
    }
  });
  linkPractice(page);
}

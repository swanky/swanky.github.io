import { linkPractice } from './inline-practice.js';

// The order is a teaching example in the HTML, not inference output.
export function assessGuess(ranked, answer, cutoff) {
  const position = ranked.indexOf(answer) + 1;
  return { position, hit: position > 0 && position <= cutoff };
}

export function describeGuess(ranked, answer, cutoff) {
  const { position, hit } = assessGuess(ranked, answer, cutoff);
  const where = position ? '排第 ' + position + ' 名' : '不在前五名';
  const rule = cutoff === 1 ? '只看第一名' : '看前五名';
  return '「' + answer + '」' + where + '。' + rule + '，這次' + (hit ? '算對。' : '算錯。');
}

const tags = {
  '人物': '你把人物放在最前面。即使看不到臉，馬尾和背影也讓人找得到主角。',
  '自行車': '你選了交通工具。車身大半被擋住，還能從車把、輪子和踏板辨認。',
  '樹': '你注意到路旁兩排樹。要找綠蔭下的照片，這個詞可能比「人物」更有用。'
};
const lines = {
  story: '「遲到」讓這張照片有了情節。她要去哪裡、幾點要到，得另外問她才能確定。',
  seen: '背影、黃色單車、兩排樹，都能在圖中指出來。換成「趕著上課」，你還找得到證據嗎？'
};

export function initVision(root) {
  const find = selector => root.querySelector(selector);
  const word = find('#rv-word');
  const answer = find('#rv-key');
  const items = [...root.querySelectorAll('.rv-ranking li')];
  const ranked = items.map(el => el.textContent.trim());
  function refreshRank() {
    const cutoff = Number(find('[name="rv-cut"]:checked').value);
    const key = answer.value;
    items.forEach((item, i) => {
      item.classList.toggle('rv-counted', i < cutoff);
      item.classList.toggle('rv-answer', ranked[i] === key);
    });
    find('[data-rank-response]').textContent = describeGuess(ranked, key, cutoff);
  }
  function refreshWord() {
    const value = word.value.trim();
    find('[data-word-response]').textContent = !value
      ? '寫給自己看，這個詞會留在這一頁。'
      : Object.hasOwn(tags, value)
        ? '選單裡已有這個詞。換個角度，試著寫下動作或場景。'
        : '你多寫了「' + value + '」。回頭看看，照片裡哪個細節讓你想到它？';
  }
  function refreshChoices() {
    const tag = find('[name="rv-tag"]:checked');
    const line = find('[name="rv-line"]:checked');
    if (tag) find('[data-tag-response]').textContent = tags[tag.value];
    if (line) find('[data-line-response]').textContent = lines[line.value];
  }
  word.addEventListener('input', refreshWord);
  root.addEventListener('change', event => {
    if (event.target === answer || event.target.name === 'rv-cut') refreshRank();
    else refreshChoices();
  });
  refreshRank();
  refreshWord();
  refreshChoices();
  find('.rv-live').hidden = false;
}

if (typeof document !== 'undefined') {
  const study = document.querySelector('[data-vision]');
  if (study) {
    initVision(study);
    linkPractice(study);
  }
}

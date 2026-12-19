import { linkPractice } from './inline-practice.js';

export function compareJobs([wings, pose, framing]) {
  const guesses = [
    wings && '翅膀設計選了「' + wings + '」',
    pose && '姿勢選了「' + pose + '」',
    framing && '取景選了「' + framing + '」'
  ].filter(Boolean);
  if (!guesses.length) return '先看訪談也行。讀完回頭試著分工，哪一題你最有把握？';
  const check = wings === '兩人一起' ? '翅膀這題和訪談相符。' : '三題裡，訪談只明說了誰設計翅膀。';
  return '你在' + guesses.join('，') + '。' + check;
}

export function readWall(view) {
  if (view === 'left') return '一道。右邊的影子只剩伸進畫框的一小段，左邊的影子還留著整個身體。';
  if (view === 'center') return '看不見影子的頭了。再往指尖上方找，左右各有一截影子的手臂。';
  return '兩道。先比較三雙手的高度，牆上的兩雙手都比舞者的手高。';
}

const page = typeof document !== 'undefined' && document.querySelector('.wr-jump');
if (page) {
  const picked = name => page.querySelector('input[name="' + name + '"]:checked')?.value;
  const result = page.querySelector('[data-jump-result]');
  const wall = page.querySelector('[data-jump-wall]');
  function update() {
    result.textContent = compareJobs(['job-1', 'job-2', 'job-3'].map(picked));
    wall.textContent = readWall(picked('wall'));
  }
  update();
  result.hidden = wall.hidden = false;
  page.addEventListener('change', update);
  linkPractice(page);
}

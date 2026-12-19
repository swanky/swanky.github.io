import { linkPractice } from './inline-practice.js';

export function matches(kinds, filter) {
  return filter === 'all' || kinds.split(' ').includes(filter);
}

export function tally(answers, guesses) {
  return {
    total: answers.length,
    tried: answers.filter((_, i) => guesses[i]).length,
    correct: answers.filter((v, i) => v === guesses[i]).length,
    solo: answers.filter(v => v === 'solo').length
  };
}

function press(buttons, active) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
}

function setup(root) {
  const all = selector => [...root.querySelectorAll(selector)];
  const filters = all('.ur [data-filter]');
  const cards = all('[data-ur-kind]');
  const books = all('.ur-book');
  const score = root.querySelector('[data-ur-score]');
  const intro = score.textContent;

  for (const button of filters) button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    press(filters, button);
    for (const card of cards) card.hidden = !matches(card.dataset.urKind, filter);
    for (const group of all('[data-ur-group]')) group.hidden = !group.querySelector('[data-ur-kind]:not([hidden])');
    root.querySelector('[data-ur-count]').textContent = '共 ' + cards.filter(c => !c.hidden).length + ' 張';
  });

  for (const card of books) {
    const choices = card.querySelectorAll('[data-guess]');
    for (const button of choices) button.addEventListener('click', () => {
      card.dataset.choice = button.dataset.guess;
      press(choices, button);
      const right = card.dataset.choice === card.dataset.answer;
      card.querySelector('.ur-feedback').textContent = (right ? '猜對了，' : '再看署名，') +
        (card.dataset.answer === 'solo' ? '個人作品書。' : '合作出版。');
      card.querySelector('details').open = true;
      const { total, tried, correct, solo } = tally(books.map(b => b.dataset.answer), books.map(b => b.dataset.choice));
      score.textContent = tried === total
        ? '答對 ' + correct + ' 本。共 ' + solo + ' 本個人作品書，另有 ' + (total - solo) + ' 本合作出版。'
        : '已猜 ' + tried + '／' + total + ' 本，答對 ' + correct + ' 本。';
    });
  }
  root.querySelector('[data-ur-reset]').addEventListener('click', () => {
    for (const card of books) {
      delete card.dataset.choice;
      press(card.querySelectorAll('[data-guess]'), null);
      card.querySelector('.ur-feedback').textContent = '';
      card.querySelector('details').open = false;
    }
    score.textContent = intro;
  });

  const picks = all('.ur [data-pick]');
  for (const button of picks) button.addEventListener('click', () => {
    press(picks, button);
    root.querySelector('[data-ur-verdict]').textContent = button.dataset.pick === 'front'
      ? '乙符合要求。兩顆點眉都看得見，光環也完整。'
      : '甲只能看見一顆點眉。換到正面，再數一次。';
    root.querySelector('.ur-reason').open = true;
  });

  const source = root.querySelector('#ur-copy-text');
  const output = root.querySelector('[data-ur-copied]');
  root.querySelector('[data-ur-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      output.textContent = '已複製，可以貼到繪圖工具。';
    } catch {
      output.textContent = '請手動複製上方文字。';
      source.focus();
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  });
  for (const control of all('[data-ur-control]')) control.hidden = false;
  linkPractice(root);
}

if (typeof document !== 'undefined') {
  const frame = document.querySelector('.wr-uniform');
  if (frame) setup(frame);
}

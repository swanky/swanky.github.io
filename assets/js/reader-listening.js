import { linkPractice } from './inline-practice.js';

// Dragging and the three ordinary buttons share the same classification path.
export function classify(answers, index, kind) {
  const updated = answers.slice();
  updated[index] = kind;
  return updated;
}

export function totals(kinds, answers) {
  return kinds.map(kind => answers.filter(choice => choice === kind).length);
}

function setup(game) {
  const key = game.closest('#listening').querySelector('.rl-key');
  const cards = [...key.querySelectorAll('li[data-kind]')];
  const buttons = [...game.querySelectorAll('[data-rl-kind]')];
  const kinds = buttons.map(button => button.dataset.rlKind);
  const clue = game.querySelector('[data-rl-clue]');
  const status = game.querySelector('.rl-feedback');
  const next = game.querySelector('[data-rl-next]');
  const index = game.querySelector('[data-rl-index]');
  let cursor = 0;
  let answers = [];
  let drag = null;

  function updateButtons() {
    const counts = totals(kinds, answers);
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(kinds[i] === answers[cursor]));
      button.querySelector('span').textContent = '已放 ' + counts[i] + ' 句';
    });
  }

  function showCard() {
    index.textContent = '第 ' + (cursor + 1) + ' 句，共 ' + cards.length + ' 句';
    for (const tag of ['small', 'blockquote']) {
      clue.querySelector(tag).textContent = cards[cursor].querySelector(tag).textContent;
    }
    updateButtons();
    status.replaceChildren();
    next.hidden = true;
  }

  function place(kind) {
    answers = classify(answers, cursor, kind);
    const card = cards[cursor];
    updateButtons();
    const answer = card.querySelector('p').cloneNode(true);
    answer.prepend(kind === card.dataset.kind ? '對得上。' : '你選了「' + kind + '」。本站分在');
    const source = card.querySelector('a').cloneNode(true);
    status.replaceChildren(answer, source);
    const finished = answers.length === cards.length;
    if (finished) {
      const summary = document.createElement('p');
      const matches = answers.filter((choice, i) => cards[i].dataset.kind === choice).length;
      summary.textContent = '分完了，和本站分法相同的有 ' + matches + ' 句。可以展開下方對照，逐句查原文。';
      status.append(summary);
    }
    next.hidden = finished;
  }

  buttons.forEach(button => button.addEventListener('click', () => place(button.dataset.rlKind)));
  next.addEventListener('click', () => {
    if (cursor + 1 >= cards.length) return;
    cursor++;
    showCard();
    clue.focus();
  });
  game.querySelector('[data-rl-reset]').addEventListener('click', () => {
    cursor = 0;
    answers = [];
    key.open = false;
    showCard();
    clue.focus();
  });

  // Hit-test the release position, including a final move outside the card.
  function hit(event) {
    return buttons.find(button => {
      const r = button.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right &&
        event.clientY >= r.top && event.clientY <= r.bottom;
    });
  }

  function cancel() {
    drag = null;
    clue.classList.remove('is-moving');
    clue.style.removeProperty('transform');
    buttons.forEach(button => button.classList.remove('is-target'));
  }

  clue.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || !event.isPrimary) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    clue.setPointerCapture(event.pointerId);
  });
  clue.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const target = hit(event);
    buttons.forEach(button => button.classList.toggle('is-target', button === target));
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    clue.classList.add('is-moving');
    clue.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.72)';
  });
  clue.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const target = hit(event);
    cancel();
    if (target) place(target.dataset.rlKind);
  });
  for (const type of ['pointercancel', 'lostpointercapture']) clue.addEventListener(type, cancel);
  showCard();
  key.open = false;
  game.hidden = false;
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('listening');
  if (root) {
    setup(root.querySelector('[data-rl-game]'));
    linkPractice(root);
  }
}

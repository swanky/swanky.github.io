import { linkPractice } from './inline-practice.js';

// Only the simulated address changes. The illustrations are static site assets.
export function updateExhibit({moves, edits}, action) {
  if (action === 'move') return {moves: moves + 1, edits};
  if (action === 'edit') return {moves, edits: edits + 1};
  return {moves: 0, edits: 0};
}

export function exhibitNote({moves, edits}) {
  if (!moves && !edits) return '先搬網址，盯著畫面看。';
  const gap = Math.abs(moves - edits);
  if (gap === 3) return '剛好差三次！試著只改一邊，讓兩邊再度相等。';
  if (!edits) return '圖還是原來那張。現在可以留在這個網址換圖。';
  if (!moves) return '網址沒動過，畫面卻已經換了。';
  if (!gap) return '次數一樣，卻是分開做的兩件事。';
  return '相差 ' + gap + ' 次。換回原圖也算一次切換。';
}

export function initArtwork(root) {
  const images = root.querySelectorAll('img');
  let state = {moves: 0, edits: 0};
  function render() {
    const frame = state.edits % 2;
    images.forEach((image, i) => { image.hidden = i !== frame; });
    root.querySelector('[data-address]').textContent = 'gallery.example/' + (state.moves + 1) + '　·　' + ['黃牆', '跑步機'][frame];
    root.querySelector('[data-moves]').textContent = state.moves + ' 次';
    root.querySelector('[data-edits]').textContent = state.edits + ' 次';
    root.querySelector('[data-art-note]').textContent = exhibitNote(state);
  }
  root.querySelectorAll('[data-art]').forEach(button => {
    button.addEventListener('click', () => {
      state = updateExhibit(state, button.dataset.art);
      render();
    });
  });
  render();
  root.querySelector('.art-board').hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-art-simulator]').forEach(initArtwork);
  document.querySelectorAll('.art-practice').forEach(linkPractice);
}

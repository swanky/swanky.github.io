import { initFinder } from './book-finder.js?v=20261223-1';

initFinder();
const query = document.getElementById('query');
for (const link of document.querySelectorAll('[data-character]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    query.value = link.dataset.character;
    query.dispatchEvent(new Event('input'));
    query.focus();
  });
}

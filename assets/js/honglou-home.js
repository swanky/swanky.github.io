import { initFinder } from './book-finder.js?v=20261223-1';
export { findEntries } from './book-finder.js?v=20261223-1';

function initReadings() {
  const links = [...document.querySelectorAll('[data-pair]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  function choose() {
    const active = links.findIndex(link => link.hash === location.hash);
    if (active === -1 && sections.some(el => el.hidden)) return;
    sections.forEach((section, i) => {
      const current = i === Math.max(0, active);
      section.hidden = !current;
      if (current) links[i].setAttribute('aria-current', 'location');
      else links[i].removeAttribute('aria-current');
    });
    if (active >= 0) sections[active].scrollIntoView({ block: 'start' });
  }
  choose();
  window.addEventListener('hashchange', choose);
  const notice = document.getElementById('notice');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  let timer;
  document.querySelectorAll('[data-share]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const section = button.closest('article');
      const title = '紅樓夢・' + section.querySelector('h2').textContent;
      const text = button.dataset.share;
      const url = canonical + '#' + section.id;
      if (navigator.share) {
        try {
          await navigator.share({ title, text, url });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      const message = text + '\n' + url;
      try {
        await navigator.clipboard.writeText(message);
        notice.textContent = '已複製這段話和連結';
        clearTimeout(timer);
        timer = setTimeout(() => { notice.textContent = ''; }, 2600);
      } catch {
        const dialog = document.getElementById('share-box');
        const field = dialog.querySelector('textarea');
        field.value = message;
        dialog.showModal();
        field.select();
      }
    });
  });
}

if (typeof document !== 'undefined') {
  initReadings();
  initFinder();
}

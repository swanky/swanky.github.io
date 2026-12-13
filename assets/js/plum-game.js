(() => {
  const menu = document.querySelector('.menu-toggle');
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  // Each profile remains a working fragment target with or without JavaScript.
  const cast = document.querySelector('#cast');
  const tabs = [...cast.querySelectorAll('.cast-index a')];
  const profiles = [...cast.querySelectorAll('.profile')];
  function selectProfile(index) {
    profiles.forEach((profile, i) => {
      profile.hidden = i !== index;
      tabs[i].setAttribute('aria-current', String(i === index));
    });
    cast.dataset.person = profiles[index].id;
  }
  function readFragment() {
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    if (index === -1) return;
    selectProfile(index);
    cast.querySelector('.cast-index').scrollIntoView();
  }
  tabs.forEach((tab, index) => tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectProfile(index);
    history.replaceState(null, '', tab.hash);
  }));
  cast.querySelectorAll('[data-person-step]').forEach(button => {
    button.addEventListener('click', () => {
      const active = profiles.findIndex(profile => !profile.hidden);
      const next = (active + Number(button.dataset.personStep) + tabs.length) % tabs.length;
      tabs[next].click();
      tabs[next].focus({ preventScroll: true });
      cast.querySelector('.cast-index').scrollIntoView();
    });
  });
  selectProfile(0);
  readFragment();
  window.addEventListener('hashchange', readFragment);

  const dialog = document.querySelector('.lightbox');
  const image = dialog.querySelector('img');
  const frame = image.parentElement;
  const caption = dialog.querySelector('p');
  const zoom = dialog.querySelector('.zoom-size');
  const gallery = [...document.querySelectorAll('.screens button')];
  let slides = [];
  let current = 0;
  function resize(full) {
    frame.classList.toggle('full', full);
    zoom.setAttribute('aria-pressed', String(full));
    zoom.textContent = full ? '縮回' : '原尺寸';
    frame.scrollTo((frame.scrollWidth - frame.clientWidth) / 2, 0);
  }
  function show(index) {
    current = (index + slides.length) % slides.length;
    const item = slides[current].dataset;
    image.src = item.lightboxSrc;
    image.alt = item.lightboxAlt;
    caption.textContent = (current + 1) + ' / ' + slides.length + '　' + image.alt;
    resize(false);
  }
  document.querySelectorAll('[data-lightbox-src]').forEach(button => {
    button.addEventListener('click', () => {
      const group = button.closest('.profile, .runtime-gallery');
      slides = group ? [...group.querySelectorAll('[data-lightbox-src]')] : gallery;
      const index = slides.findIndex(slide => slide.dataset.lightboxSrc === button.dataset.lightboxSrc);
      if (index < 0) slides = [button];
      else if (button.matches('.shot')) {
        slides = gallery.slice();
        slides[index] = button;
      }
      dialog.querySelectorAll('[data-step]').forEach(b => b.hidden = slides.length < 2);
      show(Math.max(0, index));
      dialog.showModal();
    });
  });
  dialog.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  dialog.addEventListener('keydown', event => {
    if (frame.classList.contains('full') || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  zoom.addEventListener('click', () => resize(!frame.classList.contains('full')));
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => image.removeAttribute('src'));
  document.documentElement.classList.add('plum-ready');
})();

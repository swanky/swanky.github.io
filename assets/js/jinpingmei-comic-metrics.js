'use strict';

(() => {
  if (location.origin !== 'https://swanky.github.io' ||
      !location.pathname.startsWith('/jinpingmei/comic/') ||
      typeof window.gtag !== 'function') return;

  window.observeComicReading = ({ chapter, edition, sections, sourcePath, returnPage, returnPanel }) => {
    const original = new URL(sourcePath, location.href);
    const stickyNav = document.querySelector('.reader-links');
    const report = (name, page, panel) => window.gtag?.('event', name, {
      comic_version: 'redraw_a', comic_edition: edition, comic_chapter: chapter,
      comic_page: page, comic_panel: panel
    });

    function originalClick(event) {
      if (event.defaultPrevented || (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0)) return;
      const link = event.target.closest('a[href]');
      if (!link) return;
      const url = new URL(link.href);
      if (url.origin !== original.origin || url.pathname !== original.pathname || !/^#p-\d+-\d+$/.test(url.hash)) return;
      const page = Number(url.searchParams.get('comicPage'));
      const panel = Number(url.searchParams.get('panel'));
      if (page > 0 && panel > 0) report('comic_source_click', page, panel);
    }
    const main = document.querySelector('main');
    main.addEventListener('click', originalClick);
    main.addEventListener('auxclick', originalClick);

    const pending = new Map();
    function watch(name, page, panel) {
      const image = sections[page - 1]?.querySelectorAll('.frame .image img')[panel - 1];
      if (image) pending.set(name, { image, page, panel, timer: 0 });
    }
    watch('comic_chapter_start', 1, 1);
    const lastPage = sections.length;
    watch('comic_chapter_end', lastPage, sections[lastPage - 1].querySelectorAll('.frame').length);

    // A direct link, reload or a jump from another paragraph is not a return to this panel.
    if (returnPage > 0 && returnPanel > 0 && document.referrer &&
        performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
      const previous = new URL(document.referrer);
      if (previous.origin === original.origin && previous.pathname === original.pathname &&
          Number(previous.searchParams.get('comicPage')) === returnPage &&
          Number(previous.searchParams.get('panel')) === returnPanel &&
          (previous.searchParams.get('edition') === 'three') === (edition === 'three')) {
        watch('comic_panel_return', returnPage, returnPanel);
      }
    }

    function isVisible(image) {
      if (document.visibilityState !== 'visible' || !image.complete || !image.naturalWidth) return false;
      const rect = image.getBoundingClientRect();
      const top = Math.max(0, stickyNav.getBoundingClientRect().bottom);
      const height = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, top);
      const width = Math.min(rect.right, innerWidth) - Math.max(rect.left, 0);
      return height > 0 && width > 0 &&
        height >= Math.min(innerHeight - top, rect.height) / 2 &&
        width >= Math.min(innerWidth, rect.width) / 2;
    }
    function cancel(item) {
      clearTimeout(item.timer);
      item.timer = 0;
    }
    function check() {
      for (const [name, item] of pending) {
        if (!isVisible(item.image)) {
          cancel(item);
        } else if (!item.timer) {
          item.timer = setTimeout(() => {
            item.timer = 0;
            if (!isVisible(item.image)) return;
            pending.delete(name);
            report(name, item.page, item.panel);
            if (!pending.size) {
              observer.disconnect();
              listeners.abort();
            }
          }, 2000);
        }
      }
    }

    // Only the first, last and (when applicable) returning image can start a timer.
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    const observer = new IntersectionObserver(check, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    for (const image of new Set([...pending.values()].map(item => item.image))) {
      observer.observe(image);
      image.addEventListener('load', check, options);
    }
    window.addEventListener('scroll', check, options);
    window.addEventListener('resize', check, options);
    window.addEventListener('pagehide', () => pending.forEach(cancel), options);
    window.addEventListener('pageshow', check, options);
    document.addEventListener('visibilitychange', check, options);
    check();
  };
})();

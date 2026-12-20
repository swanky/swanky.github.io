// Shared by the text and comic readers. Read the published frame order and
// edition-specific links from each book's existing source of truth.
(() => {
  'use strict';
  const script = document.currentScript || document.querySelector('script[src*="assets/js/book-comic-data.js"]');
  const root = script?.src ? new URL('../../', script.src) : new URL('/', location.href);
  const site = path => new URL(path, root).href;
  const serial = n => String(Number(n)).padStart(3, '0');
  const chapters = new Map();
  const routes = new Map();

  function cached(cache, key, read) {
    if (!cache.has(key)) {
      cache.set(key, read().catch(error => {
        cache.delete(key);
        throw error;
      }));
    }
    return cache.get(key);
  }

  async function request(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Comic data HTTP ' + response.status);
    return response.text();
  }

  async function publishedPage(url) {
    // Keep the fetched page inert. Its images, scripts and styles must not load.
    const template = document.createElement('template');
    template.innerHTML = await request(url);
    return template.content;
  }

  function lines(text) {
    return (text || '').split(/\n+/).map(s => s.trim()).filter(Boolean).map(line => {
      const voice = line.match(/^([^：:「『]{1,8})[：:]\s*[「『](.+)[」』]$/);
      return voice ? {speaker: voice[1], text: voice[2]} : {speaker: '', text: line};
    });
  }

  // Honglou publishes lettering and collation in the comic HTML.
  // A frame may cite several passages from a single edition. Keep every link.
  async function honglou(chapter) {
    const url = site('honglou/comic/' + chapter + '/');
    const selector = '.episode[data-number="' + chapter + '"] .strip figure.panel[id^="frame-"]';
    let panels = document.querySelectorAll(selector);
    if (!panels.length) panels = (await publishedPage(url)).querySelectorAll(selector);
    if (!panels.length) throw new Error('Missing Honglou comic ' + chapter);
    return Array.from(panels, (figure, index) => {
      const image = figure.querySelector('.art img[src]');
      const sources = Array.from(figure.querySelectorAll('.collate a[href]'), link => {
        const ref = new URL(link.getAttribute('href'), url);
        const path = ref.pathname.match(/\/honglou\/text\/(gengchen-78\/)?(\d{3})\/$/);
        if (!path || !/^#p-\d{3}-\d{4}$/.test(ref.hash) || ref.hash.slice(3, 6) !== path[2]) {
          return null;
        }
        return {
          edition: path[1] ? 'gengchen-78' : 'wikisource-120',
          chapter: path[2], id: ref.hash.slice(1), href: ref.href,
          quote: ref.searchParams.get('quote') || link.parentElement.querySelector('blockquote')?.textContent,
          relation: link.dataset.relation, review: link.dataset.review, note: link.dataset.note
        };
      }).filter(Boolean);
      const narration = figure.querySelector('.narration');
      const parts = narration.querySelectorAll(':scope > .speech, :scope > .voice, :scope > .tune');
      const caption = parts.length ? Array.from(parts, node => ({
        speaker: '', text: node.textContent.trim(),
        bubble: node.classList.contains('speech'), tune: node.classList.contains('tune')
      })) : lines(narration.textContent);
      return {
        id: figure.id.slice(6), chapter, panel: index + 1, href: url + '#' + figure.id,
        src: new URL(image.getAttribute('src'), url).href, alt: image.alt,
        width: Number(image.getAttribute('width')), height: Number(image.getAttribute('height')),
        lines: caption, sources
      };
    });
  }

  // Jinpingmei text pages already include exactly the chapters listed in
  // jinpingmei_comic_routes, including frames from other comic chapters.
  const scripts = new Map();
  let gallery;
  function indexScripts(page, url) {
    const base = page.querySelector('#illustrate[data-images]')?.dataset.images ||
      page.querySelector('#reader[data-image-base]')?.dataset.imageBase;
    if (base) gallery = new URL(base, url);
    const numbers = new Set();
    for (const tag of page.querySelectorAll('script[src*="jinpingmei-comic/ch"]')) {
      const src = new URL(tag.getAttribute('src'), url);
      const match = src.pathname.match(/\/assets\/jinpingmei-comic\/ch(\d+)\/book\.js$/);
      if (!match || src.origin !== root.origin) continue;
      const chapter = serial(match[1]);
      scripts.set(chapter, src.href);
      numbers.add(chapter);
    }
    return [...numbers].sort();
  }

  function textUrl(edition, chapter) {
    return site('jinpingmei/text/' + (edition === 'chongzhen' ? 'chongzhen/' : '') + chapter + '/');
  }

  async function textRoutes(edition, chapter) {
    const entry = document.querySelector('#comic-entry');
    const url = textUrl(edition, chapter);
    const current = entry?.dataset.edition === edition && serial(entry.dataset.chapter) === chapter;
    const numbers = indexScripts(current ? document : await publishedPage(url), url);
    if (!numbers.length) throw new Error('Missing Jinpingmei comic routes ' + url);
    return numbers;
  }

  async function chapterData(chapter) {
    const data = window.comicChapters?.[Number(chapter)];
    if (!gallery || (!data && !scripts.has(chapter))) indexScripts(document, location.href);
    if (!gallery || (!data && !scripts.has(chapter))) {
      const url = site('jinpingmei/comic/' + chapter + '/');
      indexScripts(await publishedPage(url), url);
    }
    if (!gallery) throw new Error('Missing Jinpingmei image base');
    if (data) return data;
    const src = scripts.get(chapter);
    if (!src) throw new Error('Missing Jinpingmei comic ' + chapter);
    // Off-page navigation may need another book.js. Only read its JSON.
    const raw = await request(src);
    const match = raw.match(/window\.comicChapters\[(\d+)\]\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
    if (!match || serial(match[1]) !== chapter) throw new Error('Invalid Jinpingmei comic ' + chapter);
    return JSON.parse(match[2]);
  }

  function references(frame, pageSource, page, panel) {
    const refs = frame.sources || {
      wanli: [frame.source || pageSource, frame.extraSource].filter(Boolean), review: 'candidate'
    };
    const query = new URLSearchParams({comicPage: page, panel, frame: frame.id});
    return ['wanli', 'chongzhen'].flatMap(edition => (refs[edition] || []).map(id => {
      const chapter = id.slice(2, 5);
      return {
        edition, chapter, id, href: textUrl(edition, chapter) + '?' + query + '#' + id,
        // Quotes belong to the frame and edition. A frame can cite several
        // paragraphs, so only highlight a quote where the text matches.
        quote: refs.quotes?.[edition], lead: refs.lead?.[edition],
        relation: edition === (refs.contextEdition || 'chongzhen') ? refs.relation : undefined,
        review: refs.review, note: refs.note
      };
    }));
  }

  async function jinpingmei(chapter) {
    const data = await chapterData(chapter);
    const url = site('jinpingmei/comic/' + chapter + '/');
    return data.pages.flatMap((entry, i) => entry.panels.map((frame, j) => {
      const page = i + 1, panel = j + 1;
      const query = new URLSearchParams({panel, frame: frame.id});
      return {
        id: frame.id, chapter, page, panel,
        href: url + '?' + query + '#ch' + Number(chapter) + '-p' + page,
        src: new URL(frame.image.replace(/\.jpg$/, '.webp'), gallery).href,
        alt: frame.alt || '', width: frame.width, height: frame.height,
        dialogueSide: frame.dialogueSide, role: frame.role, insetCaption: frame.insetCaption,
        lines: lines(frame.text), sources: references(frame, entry.source, page, panel)
      };
    }));
  }

  function supported(book, chapter) {
    if (!/^\d{1,3}$/.test(chapter) || Number(chapter) === 0) return false;
    if (book === 'jinpingmei') return Number(chapter) <= 100;
    if (book !== 'honglou') return false;
    const available = document.querySelector('#book-pair[data-available]')?.dataset.available;
    return available === undefined || available.split(',').includes(serial(chapter));
  }

  async function load(book, chapter) {
    if (!supported(book, chapter)) return [];
    chapter = serial(chapter);
    return cached(chapters, book + chapter, () => book === 'honglou' ? honglou(chapter) : jinpingmei(chapter));
  }

  async function forText(book, edition, chapter) {
    if (!supported(book, chapter)) return [];
    chapter = serial(chapter);
    let numbers = [chapter];
    if (book === 'jinpingmei') {
      if (edition !== 'wanli' && edition !== 'chongzhen') return [];
      numbers = await cached(routes, edition + chapter, () => textRoutes(edition, chapter));
    } else if (edition !== 'wikisource-120' && edition !== 'gengchen-78') return [];
    const groups = await Promise.allSettled(numbers.map(number => load(book, number)));
    const matches = groups.flatMap(g => g.status === 'fulfilled' ? g.value : [])
      .filter(frame => frame.sources.some(ref => ref.edition === edition && ref.chapter === chapter));
    if (groups.some(g => g.status === 'rejected')) matches.incomplete = true;
    return matches;
  }

  let reload = '';
  async function plates(book, edition, chapter) {
    if (book !== 'jinpingmei') return [];
    indexScripts(document, location.href);
    if (!gallery) throw new Error('Missing gallery');
    const {platesFor} = await import('./jinpingmei-verse.js?v=3' + reload).catch(e => {
      reload = '&retry=' + Date.now();
      throw e;
    });
    return platesFor(edition, serial(chapter)).map(p => ({...p, src:new URL(p.file, gallery).href}));
  }

  window.BookComicData = {load, forText, plates};
})();

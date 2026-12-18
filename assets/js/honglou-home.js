// 回數可用底本的「第一二零回」、通用寫法「第一百二十回」，或鍵盤上的 120。
function written(n) {
  const digits = '零一二三四五六七八九';
  if (n < 10) return digits[n];
  if (n < 100) return (n >= 20 ? digits[Math.floor(n / 10)] : '') + '十' + (n % 10 ? digits[n % 10] : '');
  if (n === 100) return '一百';
  return '一百' + (n < 110 ? '零' : n < 120 ? '一' : '') + written(n - 100);
}

const normalize = text => text.normalize('NFKC').replace(/\s/g, '').replaceAll('湘云', '湘雲');
// 稱謂可能指不同人物。可用來找到名冊，但不能拿來推定一個情節屬於誰。
const generic = new Set(['老爺', '二爺', '雲兒', '老太太', '三姑娘', '三妹妹', '姥姥', '鸚哥', '珍珠']);

export function findEntries(chapters, people, term) {
  const raw = normalize(term);
  if (!raw) return [];
  const number = raw.match(/^第?([0-9零〇一二三四五六七八九十百兩]+)回?$/);
  if (number) {
    const key = number[1].replaceAll('〇', '零').replace('兩', '二');
    return chapters.filter(([n, label]) => Number(key) === n || key === written(n) ||
      '第' + key + '回' === label || String(n).split('').map(d => '零一二三四五六七八九'[d]).join('') === key
    ).map(chapter => ({ chapter }));
  }
  const keys = new Set([raw]);
  const entries = [];
  for (const person of people) {
    const [name, aliases] = person;
    const names = [name, ...aliases].map(normalize).sort((a, b) => b.length - a.length);
    const match = names.find(alias => raw.startsWith(alias));
    if (match) {
      if (raw === match) entries.push({ person });
      for (const alias of names) {
        if (!generic.has(alias)) keys.add(alias + raw.slice(match.length));
      }
    }
  }
  if (keys.has('寶黛初見')) keys.add('寶黛初會');
  if ([...keys].some(k => /^(黛玉葬花[吟詞]?|葬花吟)$/.test(k))) keys.add('黛玉吟葬花詞');
  const terms = [...keys];
  const matches = text => {
    const title = normalize(text);
    return terms.some(key => title.includes(key));
  };
  for (const chapter of chapters) {
    if (matches(chapter[2]) || (chapter[6] && matches(chapter[6]))) entries.push({ chapter });
    for (const scene of chapter[5]) {
      if (matches(scene[1])) entries.push({ chapter, scene });
    }
  }
  return entries;
}

function initFinder() {
  const id = name => document.getElementById(name);
  const query = id('query');
  const chapters = JSON.parse(id('chapters').textContent);
  const people = JSON.parse(id('people').textContent);
  const full = id('full-search');
  const feedback = id('feedback');
  const list = id('matches');
  const more = id('more');
  let entries = [];
  let visible = 0;

  function link(href, text) {
    const el = document.createElement('a');
    el.href = href;
    el.textContent = text;
    return el;
  }

  function makeRow({ person, chapter, scene }) {
    const row = document.createElement('li');
    if (person) {
      row.append(link(person[2], person[0] + '・看別名與定妝照 →'));
      return row;
    }
    const [number, label, title, url, alternate, otherTitle] = chapter;
    if (scene) {
      const anchor = '#p-' + String(number).padStart(3, '0') + '-' + String(scene[0]).padStart(4, '0');
      row.append(link(url + anchor, label + '　' + scene[1] + ' →'));
    } else {
      const caption = document.createElement('span');
      caption.textContent = label + '　' + title;
      if (otherTitle) {
        const variant = document.createElement('small');
        variant.textContent = '庚辰本回目　' + otherTitle;
        caption.append(variant);
      }
      row.append(caption, link(url, '一百二十回本 →'));
      if (alternate) row.append(link(alternate, '庚辰本 →'));
      else row.append(number === 67 ? '本站庚辰本缺此回' : '本站庚辰本收至第七十八回');
    }
    return row;
  }

  function showNext(focus) {
    const start = visible;
    const end = Math.min(start + 6, entries.length);
    for (; visible < end; visible++) list.append(makeRow(entries[visible]));
    feedback.textContent = '找到 ' + entries.length + ' 筆' + (end < entries.length ? '，已顯示 ' + end + ' 筆' : '');
    more.hidden = end >= entries.length;
    if (focus) list.children[start].querySelector('a').focus();
  }

  function search() {
    const value = query.value.trim();
    const url = new URL(full.href);
    if (value) url.searchParams.set('q', value);
    else url.searchParams.delete('q');
    full.href = url;
    list.replaceChildren();
    feedback.replaceChildren();
    more.hidden = true;
    visible = 0;
    if (!value) return;
    entries = findEntries(chapters, people, value);
    if (entries.length) showNext(false);
    else if (/^第?[0-9零〇一二三四五六七八九十百兩]+回?$/.test(value.normalize('NFKC'))) {
      feedback.textContent = '本站收錄第一回到第一百二十回，請換個回數。';
    } else {
      feedback.append('回目與情節裡找不到。', link(url, '改查一百二十回本全文 →'));
    }
  }
  query.addEventListener('input', search);
  query.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) {
      const first = list.querySelector('a') || feedback.querySelector('a');
      if (first) first.focus();
    }
  });
  more.addEventListener('click', () => showNext(true));
  document.querySelectorAll('.hl-samples button').forEach(button => {
    button.addEventListener('click', () => {
      query.value = button.textContent;
      search();
    });
  });
  const slug = new URLSearchParams(location.search).get('person');
  const picked = people.find(person => new URL(person[2], location.href).hash === '#' + slug);
  if (picked) query.value = picked[0];
  id('finder').hidden = false;
  search();
  window.addEventListener('pageshow', e => { if (e.persisted) search(); });
}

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

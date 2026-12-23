// 回數可用底本的「第一二零回」、通用寫法「第一百二十回」，或鍵盤上的 120。
function written(n) {
  const digits = '零一二三四五六七八九';
  if (n < 10) return digits[n];
  if (n < 100) return (n >= 20 ? digits[Math.floor(n / 10)] : '') + '十' + (n % 10 ? digits[n % 10] : '');
  if (n === 100) return '一百';
  return '一百' + (n < 110 ? '零' : n < 120 ? '一' : '') + written(n - 100);
}

const normalize = text => text.normalize('NFKC').replace(/\s/g, '').replaceAll('○', '〇').replaceAll('湘云', '湘雲');
// 稱謂可能指不同人物。可用來找到名冊，但不能拿來推定一個情節屬於誰。
const generic = new Set(['老爺', '二爺', '雲兒', '老太太', '三姑娘', '三妹妹', '姥姥', '鸚哥', '珍珠']);

export function findEntries(chapters, people, term, book) {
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
    const [name, aliases = []] = person;
    const names = [name, ...(aliases || [])].map(normalize).sort((a, b) => b.length - a.length);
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
  // 只有情節搜尋用俗稱。回目篩選與逐字全文搜尋仍依各自的原文。
  const popular = {
    shuihu: { 武松打虎: ['景陽岡打虎'], 林沖夜奔: ['林沖雪夜東逃'], 魯提轄拳打鎮關西: ['拳打鎮關西'] },
    sanguo: { 三顧茅廬: ['一顧茅廬', '二顧茅廬', '玄德議再訪孔明', '孔明草堂夢醒'], 草船借箭: ['孔明立狀限造十萬箭', '孔明船隊夜逼曹寨', '孔明滿載十萬箭歸'], 長坂橋: ['長板橋'] },
    xiyou: { 三打白骨精: ['妖精變作美貌女子', '妖精再變老婦人', '妖精三變老公公'], 三借芭蕉扇: ['芭蕉洞', '行者騙得真扇', '行者揮扇熄滅火焰山'] }
  };
  const extra = popular[book]?.[raw];
  if (Array.isArray(extra)) extra.forEach(title => keys.add(title));
  const terms = [...keys];
  const matches = text => {
    const title = normalize(text || '');
    return terms.some(key => title.includes(key));
  };
  for (const chapter of chapters) {
    if (matches(chapter[1]) || matches(chapter[2]) || (chapter[6] && matches(chapter[6]))) entries.push({ chapter });
    for (const scene of chapter[5]) {
      if (matches(scene[1])) entries.push({ chapter, scene });
    }
  }
  return entries;
}

// 只隨這一筆瀏覽紀錄還原。新分頁和分享網址不帶上前一次搜尋。
export function rememberSearch(input, visible = 0) {
  try {
    history.replaceState({ ...history.state, bookSearch: { term: input.value, visible } }, '');
  } catch { /* 瀏覽器限制頻繁寫入時，仍可搜尋。 */ }
}

export function initFinder() {
  const id = name => document.getElementById(name);
  const query = id('query');
  const chapters = JSON.parse(id('chapters').textContent);
  const people = JSON.parse(id('people').textContent);
  const { primary, secondary, limit, missing, actors, unit } = id('chapters').dataset;
  const stories = unit === '篇';
  const first = chapters[0][1];
  const last = chapters[chapters.length - 1][1];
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
      row.append(link(person[2], person[0] + '・看' + (actors || '別名與定妝照') + ' →'));
      return row;
    }
    const [number, label, title, url, alternate, , otherTitle] = chapter;
    if (scene) {
      const anchor = '#p-' + String(number).padStart(3, '0') + '-' + String(scene[0]).padStart(4, '0');
      row.append(link(url + anchor, label + '　' + scene[1] + ' →'));
    } else {
      const caption = document.createElement('span');
      caption.textContent = title ? label + '　' + title : label;
      if (otherTitle) {
        const variant = document.createElement('small');
        variant.textContent = secondary + '回目　' + otherTitle;
        caption.append(variant);
      }
      row.append(caption, link(url, (secondary ? primary : '讀原文') + ' →'));
      if (alternate) row.append(link(alternate, secondary + ' →'));
      else if (secondary) row.append(String(number) === missing ? '本站' + secondary + '缺此回' : '本站' + secondary + '收至第 ' + limit + ' 回');
    }
    return row;
  }

  function showNext(focus, count = 6) {
    const start = visible;
    const end = Math.min(start + count, entries.length);
    for (; visible < end; visible++) list.append(makeRow(entries[visible]));
    feedback.textContent = '找到 ' + entries.length + ' 筆' + (end < entries.length ? '，已顯示 ' + end + ' 筆' : '');
    more.hidden = end >= entries.length;
    if (focus) list.children[start].querySelector('a').focus();
  }

  function search(count = 6) {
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
    entries = findEntries(chapters, people, value, document.body.dataset.book);
    if (entries.length) showNext(false, count);
    else if (/^第?[0-9零〇一二三四五六七八九十百兩]+回?$/.test(normalize(value))) {
      feedback.textContent = stories ? '本站收錄 ' + chapters.length + ' 篇，請改打篇名。' : '本站收錄' + first + '到' + last + '，請換個回數。';
    } else {
      feedback.append(stories ? '篇名與情節裡找不到。' : '回目與情節裡找不到。', link(url, '改查' + primary + '全文 →'));
    }
  }
  function update() {
    search();
    rememberSearch(query, visible);
  }
  query.addEventListener('input', update);
  query.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) {
      const first = list.querySelector('a') || feedback.querySelector('a');
      if (first) first.focus();
    }
  });
  more.addEventListener('click', () => {
    showNext(true);
    rememberSearch(query, visible);
  });
  document.querySelectorAll('.hl-samples button').forEach(button => {
    button.addEventListener('click', () => {
      query.value = button.textContent;
      update();
    });
  });
  const params = new URLSearchParams(location.search);
  const slug = params.get('person');
  const picked = people.find(person => new URL(person[2], location.href).hash === '#' + slug);
  const saved = history.state?.bookSearch;
  if (saved) query.value = saved.term;
  else if (picked) query.value = picked[0];
  else if (params.get('find')) query.value = params.get('find').slice(0, 80);
  id('finder').hidden = false;
  search(saved?.visible || 6);
}

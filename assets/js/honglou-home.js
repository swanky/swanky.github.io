/* 首頁補強。人物、引文、底本與章回入口不依賴 JavaScript。 */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const share = document.querySelector('[data-share]');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  const text = '寶玉說「這個妹妹我曾見過的。」你有沒有發現，先覺得眼熟的其實是黛玉？';
  let timer;
  share.hidden = false;
  share.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: '紅樓夢・寶黛初見', text, url: canonical });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }
    const message = text + '\n' + canonical;
    try {
      await navigator.clipboard.writeText(message);
      const notice = byId('notice');
      notice.hidden = false;
      notice.textContent = '已複製這段話和連結';
      clearTimeout(timer);
      timer = setTimeout(() => { notice.hidden = true; }, 2600);
    } catch {
      const dialog = byId('share-box');
      const field = dialog.querySelector('textarea');
      field.value = message;
      dialog.showModal();
      field.select();
    }
  });

  const chapters = JSON.parse(byId('chapters').textContent);
  const query = byId('query');
  const matches = byId('matches');
  const more = byId('more');
  const feedback = byId('feedback');
  const pageSize = 6;
  let results = [];
  let visible = 0;

  function link(url, caption, className) {
    const el = document.createElement('a');
    el.href = url;
    el.textContent = caption;
    if (className) el.className = className;
    return el;
  }

  function showNext() {
    const end = Math.min(visible + pageSize, results.length);
    for (; visible < end; visible++) {
      const { chapter, scene } = results[visible];
      const [number, label, title, url, alternate] = chapter;
      const row = document.createElement('li');
      row.className = 'row';
      const heading = document.createElement('span');
      const no = document.createElement('span');
      no.textContent = label;
      no.className = 'no';
      heading.append(no, ' ', scene ? scene[1] : title);
      if (scene) {
        const id = '#p-' + String(number).padStart(3, '0') + '-' + String(scene[0]).padStart(4, '0');
        const entry = link(url + id, '');
        entry.append(heading, ' →');
        row.append(entry);
      } else {
        row.append(heading, link(url, '一百二十回本 →', 'path'));
        if (alternate) {
          row.append(link(alternate, '庚辰本 →', 'path'));
        } else {
          const reason = document.createElement('span');
          reason.className = 'note';
          reason.textContent = number === 67 ? '本站庚辰本缺此回' : '本站庚辰本只收到第七十八回';
          row.append(reason);
        }
      }
      matches.append(row);
    }
    feedback.textContent = '找到 ' + results.length + ' 筆' + (visible < results.length ? '，已顯示 ' + visible + ' 筆' : '');
    more.hidden = visible >= results.length;
  }

  function search() {
    const raw = query.value.trim().normalize('NFKC').replace(/\s/g, '');
    matches.replaceChildren();
    more.hidden = true;
    feedback.textContent = '';
    results = [];
    visible = 0;
    if (!raw) return;
    const numeric = raw.match(/^第?(\d+)回?$/);
    const chinese = raw.match(/^第?([零〇一二三四五六七八九十百兩]+)回?$/);
    const key = raw.replace(/^林黛玉/, '黛玉').replace(/^賈寶玉/, '寶玉')
      .replace(/^薛寶釵/, '寶釵').replace(/^王熙鳳/, '鳳姐').replace(/^寶黛初見$/, '寶黛初會')
      .replace(/^(?:黛玉葬花(?:吟|詞)?|葬花吟)$/, '黛玉吟葬花詞');
    for (const chapter of chapters) {
      const [n, label, title, , , scenes] = chapter;
      if (numeric || chinese) {
        if (numeric ? n === Number(numeric[1]) :
            label === '第' + chinese[1] + '回' || chinese[1] === chineseNumber(n)) results.push({ chapter });
        continue;
      }
      if (title.includes(raw) || title.includes(key)) results.push({ chapter });
      for (const scene of scenes) {
        if (scene[1].includes(raw) || scene[1].includes(key)) results.push({ chapter, scene });
      }
    }
    if (results.length) {
      showNext();
    } else if (numeric || chinese) {
      feedback.textContent = '本站收錄第一回到第一百二十回，請換個回數。';
    } else {
      const url = new URL(document.querySelector('#lookup .all').href);
      url.searchParams.set('q', query.value.trim());
      url.searchParams.set('in', 'honglou-wikisource-120');
      feedback.append('回目與情節裡找不到。', link(url, '改查一百二十回本全文 →', 'path'));
    }
  }

  // 保留底本原有的「第一二零回」回標，也接受「第一百二十回」。
  function chineseNumber(n) {
    const digits = '零一二三四五六七八九';
    if (n < 10) return digits[n];
    if (n < 100) return (n >= 20 ? digits[Math.floor(n / 10)] : '') + '十' + (n % 10 ? digits[n % 10] : '');
    if (n === 100) return '一百';
    return '一百' + (n < 110 ? '零' : n < 120 ? '一' : '') + chineseNumber(n - 100);
  }

  query.addEventListener('input', search);
  more.addEventListener('click', showNext);
  document.querySelectorAll('.pick button').forEach(button => {
    button.addEventListener('click', () => {
      query.value = button.textContent;
      search();
    });
  });
  byId('finder').hidden = false;
  search();
})();

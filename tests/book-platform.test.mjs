/**
 * 古典小說多書平台的契約測試（PLAN.md §13 測試策略）。
 *
 * 分三層：
 *   1. 內容驗證——schema、註冊表一致性、原文完整性（委派 tools/validate_content.mjs）
 *   2. 抽象契約——通用 layout 不得硬編碼任何書名或單一作品路徑
 *   3. 工具本身——mini-yaml 與 mini-schema 是自製的，必須有自己的測試
 */
import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { validate } from '../tools/lib/mini-schema.mjs';
import { validateContent, parseFrontMatter } from '../tools/validate_content.mjs';
import { splitHeading } from '../tools/lib/heading.mjs';

const books = parseYamlSequence(readFileSync('_data/books.yml', 'utf8'));
const BOOK_TITLES = books.flatMap((b) => [b.title, ...(b.alternate_titles || [])]);

// ── 1. 內容驗證 ────────────────────────────────────────────────
test('內容驗證：schema、註冊表一致性、原文完整性全數通過', () => {
  const { problems } = validateContent();
  assert.deepEqual(problems, [], `發現 ${problems.length} 項問題：\n${problems.join('\n')}`);
});

test('註冊表的前五部順序固定，後加的書接在後面，id 不重複', () => {
  assert.deepEqual(books.slice(0, 5).map((b) => b.id), ['jinpingmei', 'shuihu', 'sanguo', 'xiyou', 'honglou']);
  assert.equal(new Set(books.map((b) => b.id)).size, books.length);
  assert.equal(books.find((b) => b.id === 'jinpingmei').status, 'published');
});

test('status 必須與實際收錄量一致，不能自稱全書上線卻只收一半', () => {
  for (const b of books) {
    const primary = b.editions.find((e) => e.id === b.primary_edition);
    const missing = (primary.missing_chapters || []).length;
    // 卷首／楔子讓 imported 可以比 chapter_count 多一篇
    const complete = primary.imported_chapters + missing >= primary.chapter_count;
    if (b.status === 'published') {
      assert.ok(complete, `${b.id} 標 published，但主要版本只收 ${primary.imported_chapters}/${primary.chapter_count}`);
    }
    if (b.status === 'planned') {
      assert.equal(primary.imported_chapters, 0, `${b.id} 標 planned，卻已收 ${primary.imported_chapters} 篇`);
    }
    if (b.status === 'pilot') {
      assert.ok(primary.imported_chapters > 0 && !complete, `${b.id} 標 pilot，收錄量卻不是「部分」`);
    }
  }
});

test('短篇集收齊：聊齋十二卷加附錄 496 篇，唐傳奇照《唐宋傳奇集》32 篇再加 4 篇', () => {
  const rows = (b) => JSON.parse(readFileSync(`content/${b}/editions/wikisource/chapter_index.json`, 'utf8'));
  const count = (list) => list.reduce((o, r) => ({ ...o, [r.group]: (o[r.group] || 0) + 1 }), {});
  const lz = rows('liaozhai');
  assert.deepEqual(count([...lz].sort((a, b) => a.order - b.order)), { 卷一: 42, 卷二: 40, 卷三: 44, 卷四: 40, 卷五: 43, 卷六: 45,
    卷七: 39, 卷八: 43, 卷九: 49, 卷十: 26, 卷十一: 39, 卷十二: 42, 附錄: 4 });
  assert.deepEqual(count(rows('tang-chuanqi')), { 單篇流傳的傳奇: 32, 出自小說集的傳奇: 4 });
  for (const list of [lz, rows('tang-chuanqi')]) {
    assert.deepEqual(list.map((r) => r.order).sort((a, b) => a - b), list.map((_, i) => i + 1), '排序要連號');
  }
  // 補全本之前就上線的 12 篇，編號與網址不能變
  assert.deepEqual(lz.filter((r) => r.chapter <= 12).map((r) => r.slug), ['zhong-li', 'laoshan-daoshi', 'hua-pi', 'lu-pan', 'ying-ning',
    'nie-xiaoqian', 'cu-zhi', 'xiao-xie', 'meiren-shou', 'xi-fangping', 'su-qiu', 'longfei-xianggong']);
});

test('短篇集要說清楚是選篇，館藏卡不能寫成全書上線', () => {
  // 短篇集的 chapter_count 是站上選了幾篇，光看收錄量會永遠是「齊」的
  for (const b of books.filter((x) => x.unit === '篇')) {
    assert.equal(typeof b.selection, 'boolean', `${b.id} 要在 selection 寫明是不是只選了一部分`);
    if (b.selection) assert.match(`${b.blurb}${b.lineage}`, /選/, `${b.id} 的介紹沒有提到只選了幾篇`);
  }
  const library = readFileSync('books/index.html', 'utf8');
  assert.ok(library.indexOf('b.selection') < library.indexOf('全書上線') && library.includes('選篇上線'), '館藏卡要先判斷選篇');
});

test('底本忠實度必須誠實標示，且頁面說法要跟著不同', () => {
  // 這道防線取代了原本「紅樓夢不得標成已上線」的硬規則。作品可以上線，
  // 但用字經過轉換的底本不能冒充逐字原文——說法必須跟著忠實度變。
  for (const b of books) {
    for (const ed of b.editions) {
      assert.ok(ed.text_fidelity, `${b.id}/${ed.id} 缺 text_fidelity`);
      if (ed.text_fidelity !== 'verbatim') {
        assert.ok(ed.note && ed.note.length > 20,
          `${b.id}/${ed.id} 不是逐字忠實的底本（${ed.text_fidelity}），必須在 note 對讀者說明`);
      }
    }
  }
  const layout = readFileSync('_layouts/book-chapter.html', 'utf8');
  for (const f of ['verbatim', 'transcribed', 'converted']) {
    assert.ok(layout.includes(`when '${f}'`), `book-chapter.html 沒有處理 text_fidelity=${f}`);
  }
  // 站上會更正謄錄錯字，所以只能說「一字未刪」，不能說沒改過；改了哪些要逐條列給讀者看
  for (const f of ['_layouts/book-chapter.html', '_layouts/book-index.html', '_layouts/book-home.html', '_includes/book/chapter-guide.html', '_includes/chapter-anchors.html']) {
    const rendered = readFileSync(f, 'utf8').replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '');
    assert.doesNotMatch(rendered, /一字未刪改|一字未改|沒有改字|不改字|不改動文字|文字站上不改動/, f);
  }
  assert.match(layout, /for f in page\.corrections/);
});

test('紅樓夢一百二十回本的用字說明與逐段重數相符', () => {
  const ed = books.find(b => b.id === 'honglou').editions.find(e => e.id === 'wikisource-120');
  const files = readdirSync('_books').filter(name => /^honglou-wikisource-120-\d{3}\.html$/.test(name));
  assert.equal(files.length, 120);
  // 說明裡的兩個數字要和更正清單相同，而且改過的字不能再回到正文
  const list = JSON.parse(readFileSync('content/honglou/editions/wikisource-120/corrections.json', 'utf8'));
  const fixes = Object.values(list.chapters).flatMap((c) => c.fixes).filter((f) => f[3] === '殘留簡體');
  const inner = fixes.filter(([, from, to]) => [...from].some((c, i) => c === '里' && [...to][i] === '裡')).length;
  const say = (n) => `${n.toLocaleString('en-US')} 處`;
  assert.ok(ed.note.includes(say(fixes.length)), `殘留簡體共 ${fixes.length} 處`);
  assert.ok(ed.note.includes(say(inner)), `里→裡共 ${inner} 處`);
  const text = files.map((name) => parseFrontMatter(readFileSync('_books/' + name, 'utf8')).body).join('');
  assert.doesNotMatch(text, /[宁复胜体极种赶怜异坏怀机庄圣网优惊两张谁]/);
});

test('庚辰本八十回齊全；用別本補的回，頁面要寫明來歷', () => {
  const gc = books.find((b) => b.id === 'honglou').editions.find((e) => e.id === 'gengchen-78');
  assert.equal(gc.missing_chapters, undefined);
  assert.deepEqual([gc.chapter_count, gc.imported_chapters], [80, 80]);
  for (const [n, from] of [['022', '戚序本'], ['064', '列藏本'], ['067', '列藏本'], ['080', '沒有回目']]) {
    const { data } = parseFrontMatter(readFileSync(`_books/honglou-gengchen-78-${n}.html`, 'utf8'));
    assert.ok(data.source_note.includes(from), `第 ${n} 回沒有註明${from}`);
  }
});

test('每本書的 blurb 是給讀者看的白話，不含工程術語', () => {
  const jargon = ['schema', 'JSON', 'Markdown', 'edition_id', 'paragraph', 'localStorage', 'manifest', 'hash', 'render'];
  for (const b of books) {
    assert.ok(b.blurb.length >= 20, `${b.id} 的 blurb 太短`);
    for (const w of jargon) {
      assert.ok(!b.blurb.includes(w), `${b.id} 的 blurb 出現術語「${w}」`);
    }
  }
});

// ── 2. 抽象契約 ────────────────────────────────────────────────
const GENERIC_FILES = [
  '_layouts/book-chapter.html',
  '_layouts/book-index.html',
  '_layouts/book-home.html',
  '_includes/book/head.html',
  '_includes/book/topbar.html',
  '_includes/book/footer.html',
  'books/index.html',
  'assets/js/book-reader.js',
  'assets/css/book-reader.css',
];

test('通用層檔案全部存在', () => {
  for (const f of GENERIC_FILES) assert.ok(existsSync(f), `缺檔：${f}`);
});

test('書房總覽 Hero 符合 hub 撐屏基線，窄螢幕仍退回內容高度', () => {
  const css = readFileSync('assets/css/book-reader.css', 'utf8');
  assert.match(css, /\.bk-atlas-hero\s*{[\s\S]*?min-height:\s*max\(640px, 85svh\)/);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.bk-atlas-hero\s*{\s*min-height:\s*0/);
});

test('通用 layout 不硬編碼任何書名——加一本書只需改資料', () => {
  for (const f of GENERIC_FILES) {
    const src = readFileSync(f, 'utf8');
    // 註解區塊允許提及金瓶梅（說明為何兩套並存），先剝掉再驗
    const code = src
      .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    for (const title of BOOK_TITLES) {
      assert.ok(!code.includes(title), `${f} 硬編碼了書名「${title}」——應改為從 _data/books.yml 查表`);
    }
  }
});

test('通用層不指向旗艦子站的專屬路徑', () => {
  for (const f of GENERIC_FILES) {
    const src = readFileSync(f, 'utf8')
      .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    assert.ok(!/\/jinpingmei\//.test(src), `${f} 出現 /jinpingmei/ 路徑`);
    assert.ok(!/jpm-/.test(src), `${f} 出現金瓶梅專屬的 jpm- 命名`);
  }
});

test('通用 head 帶社群分享圖、Twitter 卡與 GA（退回站台預設圖）', () => {
  const src = readFileSync('_includes/book/head.html', 'utf8');
  for (const tag of ['og:image', 'og:image:width', 'og:image:height', 'og:image:alt',
    'twitter:card', 'twitter:site', 'twitter:image']) {
    assert.ok(src.includes(`"${tag}"`), `book/head.html 缺 ${tag}`);
  }
  assert.match(src, /twitter:card" content="summary_large_image"/);
  assert.match(src, /\/assets\/img\/og-default\.jpg/);
  assert.match(src, /\{% include gtag\.html %\}/, 'book/head.html 應載入共用 GA（含正式網域守門）');
  const gtag = readFileSync('_includes/gtag.html', 'utf8');
  assert.match(gtag, /location\.hostname === 'swanky\.github\.io'/);
});

test('每本書、書架和搜尋頁都有自己的分享圖，圖說的角色在名冊裡', () => {
  const jpegSize = (f) => { // 讀 JPEG 的尺寸欄位
    const b = readFileSync(f);
    for (let i = 2; i < b.length;) {
      if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  };
  const names = {};
  const check = (where, image, alt, ids) => {
    assert.ok(image, `${where} 沒有分享圖，會退回站主的預設圖`);
    assert.deepEqual(jpegSize(image.slice(1)), [1200, 630], `${where} 分享圖要 1200×630`);
    const people = alt.split('：')[1].replace('六位角色定妝照', '').split('、');
    assert.equal(people.length, 6, where);
    for (const id of ids) names[id] ??= JSON.parse(readFileSync(`_data/book_characters/${id}.json`, 'utf8')).map((c) => c.name);
    for (const p of people) assert.ok(ids.some((id) => names[id].includes(p)), `${where} 圖說的「${p}」不在角色名冊`);
  };
  const own = books.filter((b) => b.status !== 'planned' && !b.flagship_url);
  for (const b of own) check(b.id, b.og_image, b.og_image_alt, [b.id]);
  for (const f of ['books/index.html', 'books/search/index.html']) {
    const { og_image: image, og_image_alt: alt } = parseFrontMatter(readFileSync(f, 'utf8')).data;
    check(f, image, alt, own.map((b) => b.id));
  }
});

test('有白話導讀的書，首頁的搜尋標題要寫出來', () => {
  for (const b of books) {
    if (!existsSync(`_data/book_guides/${b.id}.json`)) continue;
    assert.match(readFileSync(`${b.id}/index.html`, 'utf8'), /^title: .*白話導讀/m, b.id);
  }
});

test('非主底本章回的 <title> 加上底本簡稱，避免與主底本同回重複', () => {
  const src = readFileSync('_layouts/book-chapter.html', 'utf8');
  assert.match(src, /page\.edition_id != book\.primary_edition[\s\S]*?edition\.label \| split: '（' \| first/);
  // 每部作品各底本的簡稱必須互不相同，否則補了也還是重複
  for (const b of books) {
    const shorts = b.editions.map((e) => e.label.split('（')[0]);
    assert.equal(new Set(shorts).size, shorts.length, `${b.id} 底本簡稱重複：${shorts.join('、')}`);
  }
});

test('每個非 planned 且無專屬子站的作品，都有作品頁與回目頁', () => {
  for (const b of books) {
    if (b.status === 'planned' || b.flagship_url) continue;
    assert.ok(existsSync(`${b.id}/index.html`), `缺 books/${b.id}/index.html`);
    for (const ed of b.editions) {
      if (ed.imported_chapters === 0) continue;
      const dir = ed.id === b.primary_edition ? `${b.id}/text` : `${b.id}/text/${ed.id}`;
      assert.ok(existsSync(`${dir}/index.html`), `缺 ${dir}/index.html`);
    }
  }
});

test('book id 不得與站上既有頂層路徑相撞', () => {
  // 每部作品各佔一個頂層路徑（/shuihu/、/jinpingmei/…），所以 id 一旦撞到既有
  // 區塊就會蓋掉那一區。新增作品時這個測試會先擋下來。
  const reserved = new Set(['books', 'games', 'press', 'nft', 'education', 'tarot', 'story',
    'about', 'services', 'contact', 'blog', 'posts', 'assets', 'feed', 'sitemap', 'search',
    'photography', 'portfolio', 'explore', 'tools', 'schema', 'content']);
  for (const b of books) {
    if (b.flagship_url) {
      // 旗艦作品本來就佔著自己的頂層路徑，只要確認宣告的網址與 id 一致
      assert.equal(b.flagship_url, `/${b.id}/`, `${b.id} 的 flagship_url 應為 /${b.id}/ 才與通用層同形`);
      continue;
    }
    assert.ok(!reserved.has(b.id), `book id "${b.id}" 與站上既有頂層路徑相撞`);
  }
});

test('作品頁與回目頁只放 front matter，不重複實作版面', () => {
  for (const b of books) {
    if (b.status === 'planned' || b.flagship_url) continue;
    const { body } = parseFrontMatter(readFileSync(`${b.id}/index.html`, 'utf8'));
    assert.equal(body.trim(), '', `books/${b.id}/index.html 應只有 front matter`);
  }
});

test('有專屬子站的作品，註冊表宣告的收錄數必須與實際 collection 檔數相符', () => {
  // 這類作品不走 _books/，validate_content.mjs 查不到它們——沒有這個測試，
  // books.yml 就可能默默說謊（宣告 101 篇，實際 collection 只有 99 篇）。
  const flagshipCollections = { jinpingmei: { dir: '_jinpingmei', prefix: { wanli: '', chongzhen: 'chongzhen-' } } };
  for (const b of books) {
    if (!b.flagship_url) continue;
    const map = flagshipCollections[b.id];
    assert.ok(map, `${b.id} 有 flagship_url 但這個測試不知道它的 collection 在哪——請補進 flagshipCollections`);
    const files = readdirSync(map.dir).filter((f) => f.endsWith('.html'));
    for (const ed of b.editions) {
      const prefix = map.prefix[ed.id];
      assert.notEqual(prefix, undefined, `${b.id} 的 edition "${ed.id}" 沒有對應的檔名前綴`);
      const actual = files.filter((f) => (prefix === '' ? /^\d{3}\.html$/.test(f) : f.startsWith(prefix))).length;
      assert.equal(actual, ed.imported_chapters, `books.yml[${b.id}/${ed.id}] 宣告 ${ed.imported_chapters} 篇，${map.dir} 實際 ${actual} 篇`);
    }
  }
});

test('段落 ID 格式正確且連號從 0002 起（回目不進正文）', () => {
  const files = readdirSync('_books').filter((f) => f.endsWith('.html'));
  assert.ok(files.length > 0, '_books/ 是空的');
  for (const f of files) {
    const { data, body } = parseFrontMatter(readFileSync(`_books/${f}`, 'utf8'));
    const pad = String(data.chapter).padStart(3, '0');
    const ids = [...body.matchAll(/<p id="([^"]+)">/g)].map((m) => m[1]);
    assert.ok(ids.length > 0, `${f} 沒有任何段落`);
    ids.forEach((id, i) => {
      assert.match(id, /^p-\d{3}-\d{4}$/, `${f} 段落 id 格式錯誤：${id}`);
      assert.equal(id, `p-${pad}-${String(i + 2).padStart(4, '0')}`, `${f} 段落 id 不連號：${id}`);
    });
  }
});

test('水滸傳收錄楔子與全七十回', () => {
  const chapters = readdirSync('_books')
    .filter((f) => f.startsWith('shuihu-gutenberg-23863-'))
    .map((f) => Number(f.match(/-(\d{3})\.html$/)[1]))
    .sort((a, b) => a - b);
  // 楔子（000）是正文開篇，素材包把它誤歸進 preamble 沒收，不可再漏
  assert.deepEqual(chapters, Array.from({ length: 71 }, (_, i) => i));
  const wedge = parseFrontMatter(readFileSync('_books/shuihu-gutenberg-23863-000.html', 'utf8'));
  assert.equal(wedge.data.label, '楔子');
});

test('水滸傳一百二十回本收引首與全部一百二十回，和七十回本整整差一回', () => {
  const read = (ed, n) => parseFrontMatter(readFileSync(`_books/shuihu-${ed}-${String(n).padStart(3, '0')}.html`, 'utf8')).data;
  const chapters = readdirSync('_books').filter((f) => f.startsWith('shuihu-wikisource-120-'))
    .map((f) => Number(f.match(/-(\d{3})\.html$/)[1])).sort((a, b) => a - b);
  assert.deepEqual(chapters, Array.from({ length: 121 }, (_, i) => i));
  assert.equal(read('wikisource-120', 0).label, '引首');
  // 「換讀」照 story_offset 對：每一組回目至少要有連續四個字相同，差一回就會對不上
  const { story_offset: offset } = books.find((b) => b.id === 'shuihu').editions.find((e) => e.id === 'wikisource-120');
  const grams = (s) => new Set(Array.from({ length: s.length - 3 }, (_, i) => s.slice(i, i + 4)));
  for (let n = 0; n <= 70; n++) {
    const a = read('gutenberg-23863', n).couplet, b = grams(read('wikisource-120', n + offset).couplet);
    assert.ok([...grams(a)].some((g) => b.has(g)), `第 ${n} 回回目對不上：${a}`);
  }
});

test('回目一律拆成回數＋對句，不得整條塞進 label（回目列表會印兩次）', () => {
  // 正式站 bug：三國演義那份底本的回目寫成「第一回：上聯，下聯」，切割器只認空白，
  // 於是 120 篇的 couplet 全空、label 是整條回目，回目列表把同一句印了兩次。
  assert.deepEqual(splitHeading('第一回：宴桃園豪傑三結義，斬黃巾英雄首立功'),
    { label: '第一回', couplet: '宴桃園豪傑三結義，斬黃巾英雄首立功' });
  assert.deepEqual(splitHeading('楔子　張天師祈禳瘟疫　洪太尉誤走妖魔'),
    { label: '楔子', couplet: '張天師祈禳瘟疫　洪太尉誤走妖魔' });
  assert.deepEqual(splitHeading('第一○回     老龍王拙計犯天條　魏丞相遺書託冥吏'),
    { label: '第一○回', couplet: '老龍王拙計犯天條　魏丞相遺書託冥吏' });
  assert.deepEqual(splitHeading('第三十九回'), { label: '第三十九回', couplet: '' });

  // 實際產物：只有回數、沒有對句的篇章不該存在（有的話代表底本或轉換又漏了下聯）。短篇集只有篇名，不在此限。
  const stories = new Set(books.filter((b) => b.unit === '篇').map((b) => b.id));
  const noCouplet = readdirSync('_books').filter((f) => f.endsWith('.html')).filter((f) => {
    const { data } = parseFrontMatter(readFileSync(`_books/${f}`, 'utf8'));
    // 《水滸傳》一百二十回本的引首，來源本來就只有這兩個字
    return data.couplet === '' && !stories.has(data.book_id) && data.label !== '引首';
  });
  assert.deepEqual(noCouplet, [], `這些篇章沒有對句：${noCouplet.join('、')}`);
});

test('回目列表的對句欄位不得退回 label（否則同一行印兩次回數）', () => {
  const layout = readFileSync('_layouts/book-index.html', 'utf8');
  assert.ok(!/couplet\s*\|\s*default/.test(layout), 'book-index.html 又用了 couplet | default 退回 label');
});

// ── 3. 自製工具的測試 ──────────────────────────────────────────
test('mini-yaml：解析 books.yml 的巢狀結構與各種純量', () => {
  const jpm = books[0];
  assert.equal(jpm.id, 'jinpingmei');
  assert.deepEqual(jpm.alternate_titles, ['金瓶梅詞話', '新刻繡像批評金瓶梅']);   // flow sequence
  assert.equal(jpm.editions.length, 2);                                          // 巢狀 mapping 序列
  assert.equal(jpm.editions[0].chapter_count, 100);                              // 整數
  assert.equal(typeof jpm.editions[0].retrieved_at, 'string');                   // 單引號字串不轉數字
  assert.equal(jpm.editions[0].source_page.startsWith('https://'), true);        // URL 的 :// 不被誤切
});

test('mini-yaml：不支援的語法要丟錯，不默默解錯', () => {
  assert.throws(() => parseYamlSequence('- a: |\n    block\n'), /區塊字串/);
  assert.throws(() => parseYamlSequence('- a: "x"\n'), /雙引號/);
  assert.throws(() => parseYamlSequence('a: 1\n'), /頂層必須是/);
});

test('mini-schema：該過的過、該擋的擋', () => {
  const s = {
    type: 'object',
    required: ['id', 'n'],
    additionalProperties: false,
    properties: {
      id: { type: 'string', pattern: '^[a-z]+$' },
      n: { type: 'integer', minimum: 1 },
      tag: { enum: ['a', 'b'] },
      list: { type: 'array', minItems: 1, items: { type: 'string' } },
      maybe: { type: ['integer', 'null'] },
    },
  };
  assert.deepEqual(validate(s, { id: 'ok', n: 2, tag: 'a', list: ['x'], maybe: null }), []);
  assert.match(validate(s, { n: 1 })[0], /缺必填欄位 "id"/);
  assert.match(validate(s, { id: 'Bad', n: 1 })[0], /pattern/);
  assert.match(validate(s, { id: 'ok', n: 0 })[0], /小於最小值/);
  assert.match(validate(s, { id: 'ok', n: 1.5 })[0], /型別應為 integer/);
  assert.match(validate(s, { id: 'ok', n: 1, tag: 'z' })[0], /不在允許清單/);
  assert.match(validate(s, { id: 'ok', n: 1, list: [] })[0], /少於 1/);
  assert.match(validate(s, { id: 'ok', n: 1, extra: 1 })[0], /未定義欄位/);
});

test('mini-schema：遇到未支援的關鍵字要丟錯，避免規則寫了卻沒在驗', () => {
  assert.throws(() => validate({ type: 'string', maxLength: 3 }, 'abcd'), /不支援關鍵字 "maxLength"/);
});

test('所有 schema 檔都是合法 JSON 且有 title 與 description', () => {
  const files = readdirSync('schema').filter((f) => f.endsWith('.schema.json'));
  assert.ok(files.length >= 9, `schema/ 只有 ${files.length} 檔`);
  for (const f of files) {
    const s = JSON.parse(readFileSync(`schema/${f}`, 'utf8'));
    assert.ok(s.title, `${f} 缺 title`);
    assert.ok(s.description, `${f} 缺 description`);
    assert.equal(s.$schema, 'https://json-schema.org/draft/2020-12/schema', `${f} 的 $schema 不一致`);
  }
});

test('AI 產生的實體 schema 一律要求 evidence 或 review_status（PLAN.md §16/§17）', () => {
  for (const f of ['character', 'relationship', 'event', 'location', 'term', 'canonical-character']) {
    const s = JSON.parse(readFileSync(`schema/${f}.schema.json`, 'utf8'));
    assert.ok(s.properties.review_status, `${f} 缺 review_status`);
    assert.deepEqual(s.properties.review_status.enum, ['unreviewed', 'ai-reviewed', 'human-reviewed', 'verified'], `${f} 的 review_status 選項不一致`);
    assert.ok((s.required || []).includes('review_status'), `${f} 的 review_status 應為必填`);
  }
  // 關係與事件必須指得回原文段落
  for (const f of ['relationship', 'event']) {
    const s = JSON.parse(readFileSync(`schema/${f}.schema.json`, 'utf8'));
    const key = f === 'relationship' ? 'evidence' : 'paragraphs';
    assert.ok((s.required || []).includes(key), `${f} 的 ${key} 應為必填`);
    assert.equal(s.properties[key].minItems, 1, `${f} 的 ${key} 至少要一筆`);
  }
});

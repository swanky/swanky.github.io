import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { parseFrontMatter } from '../tools/validate_content.mjs';

const read = path => readFileSync(path, 'utf8');
const books = parseYamlSequence(read('_data/books.yml'));
const serial = chapter => String(chapter).padStart(3, '0');
const folder = '_data/honglou_full';
const stories = readdirSync(folder).filter(f => f.endsWith('.json')).sort().map(file => {
  const story = JSON.parse(read(`${folder}/${file}`));
  assert.equal(file, `c${story.number}.json`);
  return story;
});

// 只查指定版本的正文段落。批語、導讀或同回別段出現相同文字，都不能算命中。
const texts = new Map();
function checkQuote(book, edition, chapter, paragraph, quote, source) {
  const number = serial(chapter);
  const file = book === 'jinpingmei'
    ? `_jinpingmei/${edition === 'wanli' ? '' : edition + '-'}${number}.html`
    : `_books/${book}-${edition}-${number}.html`;
  if (!texts.has(file)) {
    const { data, body } = parseFrontMatter(read(file));
    assert.equal(data.chapter, Number(chapter), file);
    assert.equal(data.edition_id ?? data.edition, edition, file);
    const paragraphs = new Map();
    for (const [, id, html] of body.matchAll(/<p id="(p-\d{3}-\d{4})"[^>]*>([\s\S]*?)<\/p>/g)) {
      assert.ok(!paragraphs.has(id), `${file} 重複段號 ${id}`);
      paragraphs.set(id, html.replace(/<[^>]+>/g, '').replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>').replaceAll('&amp;', '&')
        .replaceAll('-{', '').replaceAll('}-', '').replaceAll('[[葬花吟]]', '葬花吟'));
    }
    texts.set(file, paragraphs);
  }
  const id = `p-${number}-${paragraph}`;
  const context = `${source} → ${file}#${id}`;
  assert.ok(texts.get(file).has(id), `${context} 缺段`);
  assert.ok(typeof quote === 'string' && quote.trim(), `${context} 缺引句`);
  assert.ok(texts.get(file).get(id).includes(quote), `${context} 找不到「${quote}」`);
}

test('紅樓夢詳版前五回共 315 格，兩底本的 1,047 則引文逐段吻合', () => {
  assert.deepEqual(stories.slice(0,5).map(s => [s.number, s.frames.length]),
    [['001', 60], ['002', 60], ['003', 62], ['004', 55], ['005', 78]]);
  let references = 0;
  for (const [index, { number, frames }] of stories.entries()) {
    assert.equal(number, serial(index + 1), '依原著回次連續刊出');
    const { data } = parseFrontMatter(read(`honglou/comic/${number}.html`));
    assert.equal(data.layout, 'honglou-comic');
    assert.equal(data.chapter, Number(number));
    assert.equal(data.permalink, `/honglou/comic/${number}/`);
    for (const frame of frames) {
      const label = `${number}-${frame.id}`;
      for (const [field, edition] of [['main', 'wikisource-120'], ['early', 'gengchen-78']]) {
        const extra = frame[field + 'More'] ?? [];
        if (!textsAvailable(edition, number)) {
          assert.ok(!frame[field] && !extra.length, label + ' 不得為缺回提供引文');
          continue;
        }
        assert.ok(Array.isArray(extra), label);
        for (const ref of [frame[field], ...extra]) {
          assert.ok(Array.isArray(ref) && ref.length === 2, `${label} 缺 ${edition} 引文`);
          assert.match(ref[0], /^\d{4}$/, label);
          checkQuote('honglou', edition, number, ref[0], ref[1], label);
          if (index < 5) references++;
        }
      }
    }
  }
  assert.equal(references, 1047);
});

function textsAvailable(edition, number) {
  const entry = books.find(b => b.id === 'honglou').editions.find(e => e.id === edition);
  return +number <= entry.chapter_count && !entry.missing_chapters?.includes(+number);
}

test('紅樓夢回目用完整的三比二首圖，前五回保留寬景，後續各格採用完整單幅', () => {
  for (const { number, frames } of stories) {
    for (const [position, { id, width, height }] of frames.entries()) {
      const name = `${number}-${id}`;
      if (!position || +number >= 6 || name === '003-49') {
        assert.ok(width >= 1536 && height >= 1024 && width * 2 === height * 3, name);
      } else {
        assert.ok(width / height <= 2.1, `${name} 過窄，請檢查原稿是否被裁切`);
      }
    }
  }
});

test('詳版每格各有一張圖，固定格號含補格，標示寬高符合圖庫驗收清單', () => {
  const gallery = JSON.parse(read('_data/comic_gallery.json')).honglou;
  const { base, frames: records } = JSON.parse(read('tests/fixtures/honglou-gallery.json'));
  assert.equal(gallery.image_base, 'https://raw.githubusercontent.com/swanky/comic-gallery/books/honglou/');
  assert.equal(base, gallery.image_base);
  const verified = new Map(), hashes = new Set();
  for (const [path, width, height, hash] of records) {
    assert.match(hash, /^[a-f0-9]{64}$/, path);
    assert.ok(!hashes.has(hash), `不同畫格重複使用同一張圖 ${path}`);
    hashes.add(hash);
    verified.set(path, [width, height]);
  }
  assert.equal(verified.size, records.length, '圖庫清單有重複路徑');
  const files = new Set();
  for (const { number, frames } of stories) {
    for (const { id, width, height, alt, line } of frames) {
      const name = `${number}/${number}-${id}.webp`;
      assert.match(id, /^\d+[a-z]?$/, name);
      assert.ok(!files.has(name), `重複格號 ${name}`);
      files.add(name);
      assert.ok(alt?.trim() && line?.trim(), `${name} 缺圖說或敘事`);
      assert.deepEqual(verified.get(name), [width, height], name);
    }
  }
  assert.equal(files.size, stories.reduce((sum,s) => sum + s.frames.length, 0));
  assert.equal(verified.size, files.size, '圖庫數目與分鏡不符');
  const tracked = execFileSync('git', ['ls-files', '--', 'assets/img/books/honglou/full'], { encoding: 'utf8' });
  assert.ok(!tracked.trim(), '漫畫原圖應歸專用圖庫，主站仍追蹤 ' + tracked.split('\n')[0]);
});

test('每則初讀提示都能沿各版連結找到原句，沒有把同回段號照搬到另一版本', () => {
  // book_questions.yml 採「書名 → 回次 → 單行線索」格式，遇到未知語法必須報錯。
  const questions = new Map();
  let book, current;
  for (const line of read('_data/book_questions.yml').split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    if (/^[\w-]+:$/.test(line)) {
      book = books.find(b => b.id === line.slice(0, -1));
      assert.ok(book, `書目中沒有 ${line}`);
      current = null;
    } else if (/^  c\d+:$/.test(line)) {
      const chapter = Number(line.slice(3, -1));
      const key = `${book.id}-${chapter}`;
      assert.ok(!questions.has(key), `重複問題 ${key}`);
      current = { chapter, clues: 0 };
      questions.set(key, current);
    } else if (/^    (question|hint): \S/.test(line)) {
      current[line.trim().split(':')[0]] = true;
    } else if (line === '    clues:') {
      current.hasClues = true;
    } else {
      const clue = /^      - \{ label: ([^,]+), quote: ([^,]+), (.+) \}$/.exec(line);
      assert.ok(clue && current?.hasClues, `無法辨認線索 ${line}`);
      const [, label, quote, refs] = clue;
      const targets = refs.split(', ').map(pair => pair.split(': '));
      const listed = targets.map(([ed]) => ed);
      // 回數錯開的版本（story_offset）用字不同，同一題的線索要嘛全都找得到原句，要嘛整題不出
      const editions = book.editions.filter(e => current.chapter <= e.chapter_count &&
        !e.missing_chapters?.includes(current.chapter) && (!e.story_offset || listed.includes(e.id)));
      assert.deepEqual([...listed].sort(), editions.map(e => e.id).sort(), label);
      current.listed ??= listed.join();
      assert.equal(listed.join(), current.listed, `${label}：同一題的線索版本不一致`);
      for (const [edition, paragraph] of targets) {
        assert.match(paragraph, /^\d{1,4}$/, line);
        const offset = book.editions.find(e => e.id === edition).story_offset || 0;
        checkQuote(book.id, edition, current.chapter + offset, paragraph.padStart(4, '0'), quote, label);
      }
      current.clues++;
    }
  }
  // 有漫畫或有導讀的每一回都要有問題
  const guided = readdirSync('_data/book_guides').flatMap(f => Object.values(JSON.parse(read(`_data/book_guides/${f}`)))
    .flatMap(entries => Object.keys(entries).map(k => `${f.slice(0, -5)}-${k.slice(1)}`)));
  const missing = [...stories.map(s => 'honglou-' + Number(s.number)), ...guided].filter(key => !questions.has(key));
  assert.deepEqual(missing, [], '這幾回缺少問題');
  // 長段落裡，點提示或難詞要捲到那一句，不能只停在段落開頭
  assert.match(read('_includes/book/reading-entry.html'), /data-quote="\{\{ clue\.quote \| escape \}\}"/);
  assert.ok(read('assets/js/book-quote.js').includes(".reading-entry a[data-quote], .bk-words a"));
  for (const [key, q] of questions) assert.ok(q.question && q.hint && q.clues > 0, key);
});

test('小說章回共用閱讀版型及完整正文，漫畫與小說共用對讀欄', () => {
  for (const layout of ['book-chapter', 'jinpingmei-chapter']) {
    const html = read(`_layouts/${layout}.html`);
    for (const part of ['reading-heading', 'reading-entry', 'reading-pager', 'parallel']) {
      assert.ok(html.includes(`include book/${part}.html`), `${layout} 缺 ${part}`);
    }
    assert.match(html, /book-reading\.css[\s\S]*book-parallel\.css[\s\S]*<\/head>/);
    assert.match(html, /<main [^>]*data-reading-main/);
    // 標籤屬性內的 Liquid 判斷也會有「>」。
    // 金瓶梅原文先收進 body_text，在有刻本影像的句子後面補「看刻本」，再輸出
    const body = layout === 'jinpingmei-chapter' ? '\\{\\{ body_text \\}\\}' : '\\{% include book\\/chapter-text\\.html %\\}';
    assert.match(html, new RegExp(`<article id="chapter-body"[^<]*?>\\s*${body}\\s*<\\/article>`));
    if (layout === 'jinpingmei-chapter') assert.match(html, /capture body_text -%\}\{% include book\/chapter-text\.html %\}\{%- endcapture/);
  }
  const shared = read('_includes/book/comic-reader.html');
  assert.match(shared, /include book\/parallel\.html [^%]*comic=true/);
  for (const id of ['chapter-progress','options','tools','reading-width','chapter','page','scroll-mode',
    'page-mode','favorites','dark','large','more','preferences','focus-mode','fullscreen','speed','auto-next']) {
    assert.equal(shared.split('id="' + id + '"').length, 2, id);
  }
  for (const layout of ['honglou-comic','jinpingmei-comic']) {
    assert.match(read('_layouts/' + layout + '.html'), /include book\/comic-head\.html/);
  }
  for (const template of ['_includes/honglou-comic/reader.html', '_layouts/jinpingmei-comic.html']) {
    assert.match(read(template), /include book\/comic-reader\.html/);
    assert.doesNotMatch(read(template), /class="reader-links"|id="options"|id="preferences"/);
  }
});

test('無漫畫回次仍能直讀原文，不顯示對照按鈕，也不載入漫畫資料與對讀腳本', () => {
  const book = read('_layouts/book-chapter.html');
  assert.match(book, /comic_source = book\.id \| append: '_full'/);
  assert.match(book, /comic_story = site\.data\[comic_source\]\[comic_key\]/);
  assert.match(book, /if comic_story\.frames -%\}\s*\{% include book\/comic-return\.html %\}/);
  const entry = read('_includes/book/reading-entry.html');
  const [before, after] = entry.split('{% if comic_story.frames or comic %}');
  assert.match(before, /href="#chapter-body"/);
  assert.match(after, /^\s*<button [^>]*data-pair-open[^>]*>[^<]+<\/button>\s*\{% endif %\}/);
  assert.equal(entry.match(/data-pair-open/g)?.length, 1);
  const pane = read('_includes/book/parallel.html');
  assert.match(pane, /if include\.comic or comic_story\.frames or comic -%\}[\s\S]*<aside id="book-pair"/);
  assert.match(pane, /book-comic-data\.js[\s\S]*book-parallel\.js[^<]*<\/script>\s*\{%- endif -%\}\s*$/);
});

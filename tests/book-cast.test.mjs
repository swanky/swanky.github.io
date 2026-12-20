import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const scenes = JSON.parse(read('_data/book_cast/honglou.json'));

test('紅樓夢認人選景對應實際畫格及兩版段落，頭像取景不越界', () => {
  const seen = new Set();
  for (const { name, chapter, frame, focus, scene } of scenes) {
    const key = [name, chapter, frame].join('/');
    assert.ok(name && scene && !seen.has(key), key);
    seen.add(key);
    const chapterData = JSON.parse(read('_data/honglou_full/c' + chapter + '.json'));
    const shot = chapterData.frames.find(f => f.id === frame);
    assert.ok(shot, key);
    for (const [field, edition] of [['main', 'wikisource-120'], ['early', 'gengchen-78']]) {
      const [id, quote] = shot[field];
      const html = read('_books/honglou-' + edition + '-' + chapter + '.html');
      assert.ok(quote && html.includes('id="p-' + chapter + '-' + id + '"'), key);
    }
    if (!focus) continue;
    const [x, y, scale] = focus;
    const dx = 5000 / scale;
    const dy = dx * shot.width / shot.height;
    assert.ok(Math.min(x, 100-x) >= dx - .02 && Math.min(y, 100-y) >= dy - .02, key);
  }
});

test('角色館寫真所引原句可在指定回目與段落找回', () => {
  const page = read('honglou/characters/index.html');
  const refs = [...page.matchAll(/source: \/honglou\/text\/(\d+)\/#(p-\d+-\d+)\s+quote: (.+)/g)];
  assert.ok(refs.length >= 6);
  for (const [, n, id, quote] of refs) {
    const paragraph = read('_books/honglou-wikisource-120-' + n + '.html').split('id="' + id + '">')[1].split('</p>')[0];
    assert.ok(paragraph.includes(quote), quote);
  }
});

test('四位主角保留劇照，黛玉排第一，設定集和角色館共用同一份名單', () => {
  const profiles = JSON.parse(read('_data/book_characters/honglou.json'));
  const leads = profiles.filter(p => p.importance === 'protagonist').map(p => p.name);
  const portraits = [...read('honglou/characters/index.html').matchAll(/- name: (.+)\r?\n    file: (.+)/g)];
  assert.equal(portraits[0][1], '林黛玉');
  assert.deepEqual(portraits.slice(0, leads.length).map(m => m[1]).sort(), leads.sort());
  for (const [, , path] of portraits) {
    for (const size of ['', '-480']) {
      const bytes = readFileSync('.' + path + size + '.webp');
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    }
  }
  const designs = JSON.parse(read('_data/book_design/honglou.json'));
  assert.equal(designs[0].name, '林黛玉');
  assert.deepEqual(designs.slice(0, leads.length).map(d => d.name).sort(), leads.sort());
  assert.deepEqual(designs.map(d => d.name).sort(), profiles.map(p => p.name).sort());
  for (const d of designs) {
    const profile = profiles.find(p => p.name === d.name);
    assert.ok(d.scale > 100 && d.scale < 160, d.name);
    assert.ok(readFileSync('assets/img/books/honglou/characters/' + profile.image).length, d.name);
    if (scenes.some(item => item.name === d.name)) continue;
    // 漫畫還沒有畫到的角色，保留定裝圖，接回確有此句的原文。
    const [, n, id] = d.source.match(/^\/honglou\/text\/(\d+)\/#(p-\d+-\d+)$/);
    const text = read('_books/honglou-wikisource-120-' + n + '.html');
    assert.ok(text.split('id="' + id + '">')[1]?.split('</p>')[0].includes(d.quote), d.name);
  }
});

for (const book of ['jinpingmei', 'honglou']) {
  test(book + ' 關係圖每個人物都有入口，頭像有取景資料，設定集可直接讀圖', () => {
    const jpm = book === 'jinpingmei';
    const designs = JSON.parse(read(jpm ? '_data/jinpingmei_profile_scenes.json' : '_data/book_design/honglou.json'));
    const directory = jpm ? JSON.parse(read('_data/jinpingmei_comic_cast.json')) : scenes;
    const pages = JSON.parse(read('_data/book_relations/' + book + '.json'));
    const names = new Set(designs.map(d => d.name));
    for (const {name, design, center, face: [x, y, zoom], detail, in_frame} of designs) {
      if (jpm || scenes.some(scene => scene.name === name)) assert.ok(in_frame, name);
      if (jpm) {
        const [label, cx, cy, scale] = detail;
        assert.ok(label && scale > 100 && Math.min(cx, cy, 100 - cx, 100 - cy) * scale >= 5000, name);
      }
      assert.ok(design && center > 0 && center < 100, name);
      assert.ok(x > 0 && y > 0 && x < 100 && y < 100 && zoom > 100, name);
      assert.ok(Math.min(x, 100 - x) * zoom >= 5000, name);
    }
    assert.equal(pages[0].name, jpm ? '西門慶' : '林黛玉');
    const covered = new Set();
    assert.equal(pages.length, 4);
    for (const {name, people, routes} of pages) {
      covered.add(name);
      assert.ok(names.has(name), name);
      assert.equal(people.length, 6);
      for (const [who, relation, others] of people) {
        covered.add(who);
        for (const [person] of others) covered.add(person);
        assert.ok(names.has(who) && relation, who);
        for (const [person, role] of others) assert.ok(names.has(person) && role, person);
      }
      for (const [, left, label, right] of routes) {
        assert.ok(label);
        for (const who of [left, right]) {
          covered.add(who);
          assert.ok(names.has(who) || directory.some(person => person.name === who), who);
        }
      }
    }
    for (const name of names) assert.ok(covered.has(name), name + ' 沒出現在關係圖');
    const page = read(book + '/comic/cast/index.html');
    assert.match(page, /include book\/cast-atlas\.html/);
    assert.doesNotMatch(page + read('_includes/book/cast-atlas.html'), /看圖猜人|揭曉|改看黑白/);
  });
}

/**
 * 金瓶梅角色索引（T6a）——tools/build_jinpingmei_character_index.mjs 的機械驗證。
 *
 * 結構性斷言直接對「重新抽取一次 _jinpingmei_characters/*.html」的結果做（不引入 yaml
 * 套件解析 _data/jinpingmei_characters.yml），這樣跟 tests/book-anchors.test.mjs 對
 * build_book_anchor_index.mjs 的驗證方式一致；檔案本身另外用輕量 grep 做一次「產出跟抽取
 * 結果一致」的健檢，抓的是「跑過腳本但忘記重新寫檔」這類漂移。
 */
import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { SRC_DIR, extractOne } from '../tools/build_jinpingmei_character_index.mjs';

const files = readdirSync(SRC_DIR).filter((f) => f.endsWith('.html')).sort();
const characters = files.map((f) => extractOne(path.join(SRC_DIR, f)));

test('既有側寫和新增的五位人物皆可從 collection 抽取', () => {
  assert.ok(characters.length >= 36);
  for (const name of ['卓丟兒', '餘氏', '鄆哥', '何九', '孝哥兒']) {
    assert.ok(characters.some(c => c.name === name), name);
  }
});

test('slug 唯一（等於檔名，不重複）', () => {
  const slugs = characters.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length, '有重複的 slug');
});

test('order 從 1 起連續無缺', () => {
  const orders = characters.map((c) => c.order).sort((a, b) => a - b);
  assert.deepEqual(orders, Array.from({ length: characters.length }, (_, i) => i + 1));
});

test('每筆 name 與 tier 非空，tier 只能是主角或要角', () => {
  for (const c of characters) {
    assert.ok(c.name.length > 0, `${c.slug}: name 為空`);
    assert.ok(['主角', '要角'].includes(c.tier), `${c.slug}: tier 為「${c.tier}」`);
  }
});

test('relationships 每人至少 1 條，且 name／description 都非空', () => {
  for (const c of characters) {
    assert.ok(c.relationships.length >= 1, `${c.slug}: 人物關係 0 條`);
    for (const r of c.relationships) {
      assert.ok(r.name.length > 0, `${c.slug}: 有一條關係 name 為空`);
      assert.ok(r.description.length > 0, `${c.slug}: 有一條關係 description 為空`);
    }
  }
});

test('life_stages 恰好只有 3 人有資料（ximenqing／lijiaoer／mengyulou），其餘留空陣列', () => {
  const withStages = characters.filter((c) => c.life_stages.length > 0).map((c) => c.slug).sort();
  assert.deepEqual(withStages, ['lijiaoer', 'mengyulou', 'ximenqing']);
  for (const c of characters) {
    if (!withStages.includes(c.slug)) {
      assert.deepEqual(c.life_stages, [], `${c.slug}: 預期空陣列（無書中年齡時間線資料）`);
    }
  }
});

test('aliases 是陣列，且不含空字串元素', () => {
  for (const c of characters) {
    assert.ok(Array.isArray(c.aliases), `${c.slug}: aliases 不是陣列`);
    for (const a of c.aliases) {
      assert.ok(typeof a === 'string' && a.length > 0, `${c.slug}: aliases 含空字串元素`);
    }
  }
});

test('quotes 至少有 1 條，且每條 text 非空', () => {
  for (const c of characters) {
    assert.ok(c.quotes.length >= 1, `${c.slug}: 原文依據 0 條`);
    for (const q of c.quotes) {
      assert.ok(q.text.length > 0, `${c.slug}: 有一條引文 text 為空`);
    }
  }
});

test('_data/jinpingmei_characters.yml 存在，內容含「請勿手動編輯」提醒，且 slug 集合與現抽取結果一致', () => {
  const yml = readFileSync('_data/jinpingmei_characters.yml', 'utf8');
  assert.ok(yml.startsWith('# _data/jinpingmei_characters.yml'), '缺少檔頭註解');
  assert.ok(/請勿手動編輯本檔/.test(yml), '缺少「請勿手動編輯」提醒');
  assert.ok(/build_jinpingmei_character_index\.mjs/.test(yml), '缺少產生工具的路徑說明');
  const slugsInFile = [...yml.matchAll(/- slug: "([^"]+)"/g)].map((m) => m[1]).sort();
  const slugsExtracted = characters.map((c) => c.slug).sort();
  assert.deepEqual(slugsInFile, slugsExtracted, '_data/jinpingmei_characters.yml 跟原始檔已不同步，需重跑 node tools/build_jinpingmei_character_index.mjs');
});

test('人物引文逐條核對詞話本段落或回目', () => {
  for (const c of characters) {
    if (c.order >= 20) assert.ok(c.quotes.length >= 3, c.name);
    for (const q of c.quotes) {
      assert.ok(q.chapters.length, c.name + q.text);
      if (c.order >= 20) assert.equal(q.chapters.length, 1, c.name);
      for (const {permalink} of q.chapters) {
        const [, n, id] = permalink.match(/^\/jinpingmei\/text\/(\d{3})\/(?:#(p-\1-\d{4}))?$/);
        const source = readFileSync(path.join('_jinpingmei', n + '.html'), 'utf8');
        const target = id ? source.split('<p id="' + id + '">')[1]?.split('</p>')[0]
                          : source.match(/^couplet: (.*)$/m)?.[1];
        assert.ok(target?.includes(q.text), c.name + ' ' + permalink + ' ' + q.text);
        if (c.order >= 20) assert.ok(id, c.name);
        if (c.slug === 'huazixu' && q.text === '亡年二十四歲') assert.equal(n, '014');
        if (c.slug === 'wangliuer' && q.text === '排行六姐') assert.equal(n, '033');
      }
    }
  }
});

test('漫畫名錄每筆都能回到固定畫格，圖說點名和正文提及分開核對', async () => {
  const { runInNewContext } = await import('node:vm');
  const entries = JSON.parse(readFileSync('_data/jinpingmei_comic_cast.json', 'utf8'));
  const { chapters } = JSON.parse(readFileSync('_data/jinpingmei_comic.json', 'utf8'));
  const window = {};
  const frames = new Map();
  for (const { number } of chapters) {
    runInNewContext(readFileSync('assets/jinpingmei-comic/ch' + number + '/book.js', 'utf8'), { window });
    for (const page of window.comicChapters[number].pages) {
      for (const panel of page.panels) frames.set(panel.id, panel);
    }
  }
  const choices = JSON.parse(readFileSync('_data/jinpingmei_profile_scenes.json', 'utf8'));
  assert.deepEqual(choices.map(c => c.name).sort(), characters.map(c => c.name).sort());
  for (const { name, frame, who, image, alt, quote_index = 0 } of choices) {
    const c = characters.find(c => c.name === name);
    const panel = frames.get(frame);
    const sheet = c.visuals.turnaround;
    assert.equal(sheet.image, '/assets/img/jinpingmei/turnaround-live/' + c.slug + '.jpg', name);
    const bytes = readFileSync('.' + sheet.image);
    assert.equal(bytes.readUInt16BE(), 0xffd8, name);
    assert.ok(sheet.width > sheet.height && sheet.height > 0, name);
    assert.ok(c.quotes[quote_index]?.chapters[0]?.permalink, name);
    assert.equal(image, panel.image.replace(/\.jpg$/, '.webp'), name);
    assert.equal(alt, panel.alt, name);
    assert.ok(who && panel && [name, ...c.aliases].some(n =>
      panel.alt.includes(n) || panel.text.includes(n)), name + ' ' + frame);
  }
  const seen = new Set();
  for (const { name, aliases, group, frame, scene, in_alt, image, focus } of entries) {
    const panel = frames.get(frame);
    const key = name + ' ' + frame;
    assert.ok(name && group && scene && panel && !seen.has(key), key);
    seen.add(key);
    const names = [name, ...aliases.split('、').filter(Boolean)];
    assert.equal(names.some(n => panel.alt.includes(n)), in_alt, key);
    if (!in_alt) assert.ok(names.some(n => panel.text.includes(n)), key);
    if (focus || image) {
      assert.ok(in_alt, key);
      assert.equal(image, panel.image.replace(/\.jpg$/, '.webp'), key);
      assert.equal(focus.length, 3);
      const [x, y, zoom] = focus;
      assert.ok(x > 0 && x < 100 && y > 0 && y < 100 && zoom >= 100, key);
    }
  }
  for (const c of characters) {
    const html = readFileSync(path.join(SRC_DIR, c.slug + '.html'), 'utf8');
    for (const [, chapter, id] of html.matchAll(/comic\/(\d{3})\/\?frame=(jpm-\d{3}-\d{4})/g)) {
      const panel = frames.get(id);
      assert.equal(id.slice(4, 7), chapter);
      assert.ok(panel && [c.name, ...c.aliases].some(n => panel.text.includes(n) || panel.alt.includes(n)), id);
    }
  }
  assert.ok(characters.find(c => c.name === '卓丟兒').aliases.includes('卓二姐'));
  assert.ok(entries.some(c => c.name === '白玉蓮'));
  assert.ok(seen.has('李桂卿 jpm-011-0027'));
  assert.equal(entries.filter(c => c.name === '琴童').length, 2);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { findEntries } from '../assets/js/book-finder.js';
import { parseYamlSequence } from '../tools/lib/mini-yaml.mjs';
import { parseFrontMatter } from '../tools/validate_content.mjs';

const read = path => readFileSync(path, 'utf8');
const books = parseYamlSequence(read('_data/books.yml'));
test('每個版本的每篇原文，照底本輸入回次和回目都能取回原篇', () => {
  const byEdition = new Map();
  for (const dir of ['_books', '_jinpingmei']) {
    for (const file of readdirSync(dir).filter(name => name.endsWith('.html'))) {
      const { data } = parseFrontMatter(read(dir + '/' + file));
      const key = data.permalink.replace(/[^/]+\/$/, '');
      if (!byEdition.has(key)) byEdition.set(key, []);
      byEdition.get(key).push([data.chapter, data.label, data.couplet, data.permalink, null, []]);
    }
  }
  const editions = books.flatMap(book => book.editions).filter(ed => ed.imported_chapters > 0);
  assert.equal(byEdition.size, editions.length);
  for (const chapters of byEdition.values()) {
    for (const row of chapters) {
      for (const input of [row[1], row[2]].filter(Boolean)) {
        assert.ok(findEntries(chapters, [], input).some(hit => hit.chapter === row), row[3] + input);
      }
    }
  }
});
const checks = {
  shuihu: { 武松打虎: 22, 林沖夜奔: 9, 魯提轄拳打鎮關西: 2 },
  sanguo: { 三顧茅廬: 38, 草船借箭: 46, 長坂橋: 42 },
  xiyou: { 三打白骨精: 27, 三借芭蕉扇: 61 }
};
for (const [id, terms] of Object.entries(checks)) {
  test(id + ' 入口人物、別名、熱門情節、全形回數均連到本書', () => {
    const book = books.find(b => b.id === id);
    const people = JSON.parse(read('_data/book_characters/' + id + '.json')).map(c => [c.name, c.aliases, c.slug]);
    const anchors = JSON.parse(read('_data/book_anchors/' + id + '-' + book.primary_edition + '.json'));
    const data = Object.entries(anchors).map(([key, items]) =>
      [Number(key.slice(1)), '', '', '', null, items.map(a => [a.p, a.t])]);
    const search = q => findEntries(data, people, q, id);
    for (const [term, chapter] of Object.entries(terms)) {
      assert.ok(search(term).some(x => x.scene && x.chapter[0] === chapter), term);
      assert.ok(!findEntries(data, [], term).some(x => x.scene), '俗稱不可混入純回目搜尋');
    }
    for (const p of people) for (const name of [p[0], ...(p[1] || [])])
      assert.ok(search(name).some(x => x.person === p), name);
    const page = read(id + '/index.html');
    const prompts = page.match(/^examples: '(.+)'/m)[1].split(',');
    for (const q of prompts) assert.ok(search(q).length, q);
    for (const face of page.match(/^faces: \[(.+)\]/m)[1].split(', '))
      assert.ok(people.some(([name]) => face === name), face);
    assert.deepEqual(search('第０４２回').map(r => r.chapter[0]), [42]);
    assert.deepEqual(search('第一百三十回'), []);
    assert.deepEqual(search('  '), []);
  });
}

test('卷首與缺回仍可從原有回目選取，回數不做部分相符', () => {
  const data = [[0,'楔子','楔子'],[6,'第六回','第六回'],[67,'第六十七回','第六十七回　此版本缺這一回']];
  for (const row of data) row.push('', null, []);
  for (const [q, n] of [['楔子',0],['0',0],['第六回',6],['６',6],['六七',67]])
    assert.deepEqual(findEntries(data, [], q).map(r => r.chapter[0]), [n]);
});

test('傳統回數的圓圈、楔子、序和另版回目也可直接輸入', () => {
  const chapters = [
    [0, '序', '', '', null, []],
    [10, '第一○回', '主本', '', '/alt/', [[1,'情節']], '另版回目'],
    [120, '第一二○回', '', '', null, []]
  ];
  for (const [text, n] of [['序', 0], ['第一○回', 10], ['第一二○回', 120], ['一二〇', 120], ['另版回目', 10]])
    assert.deepEqual(findEntries(chapters, [], text).map(r => r.chapter[0]), [n]);
  assert.equal(findEntries([[0, '楔子', '', '', null, []]], [], '楔子').length, 1);
});

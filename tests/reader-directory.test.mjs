import test from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(f,'utf8');
const index = JSON.parse(read('_data/work_readers.json'));
const page = read('readers/index.html').replaceAll('\r\n','\n');
test('按主題收齊人物與作品讀本，各出現一次，入口文字與網站脈絡一致', () => {
  const keys = [...page.matchAll(/books: \[([^\]]+)\]/g)].flatMap(m => m[1].split(', '));
  assert.deepEqual(keys.sort(), Object.keys(index).sort());
  assert.ok(keys.every(key=>index[key].action && index[key].subject));
  assert.ok(read('llms.txt').includes('[人物與作品讀本](https://swanky.github.io/readers/): '+page.match(/^description: (.+)$/m)[1]));
});
test('六個主題對應圖鑑，可以從主題找讀本，也能保留舊分組書籤', () => {
  const atlas = read('readers/atlas/index.html');
  const topics = [...page.matchAll(/^  - id: (\w+)\n(?:    previous: (\w+)\n)?    title: (.+)\n    example: (.+)\n    books: \[([^\]]+)\]/gm)];
  assert.deepEqual(topics.map(m=>m[1]).sort(), ['art','books','crypto','music','photo','tech']);
  assert.deepEqual(topics.map(m=>m[2]).filter(Boolean).sort(), ['photos','records','voices']);
  for (const [,id,,title,,books] of topics) {
    assert.ok(atlas.includes('id: '+id+', title: '+title+','), title);
    const suggested = atlas.match(new RegExp('id: '+id+', title: .*reader: (\\w+)'))?.[1];
    assert.ok(books.split(', ').includes(suggested), title);
  }
  assert.match(page, /<details name="topic" id="{{ topic.id }}">/);
  assert.match(page, /<summary.*{{ topic.previous }}/);
  assert.ok(page.includes("'/readers/atlas/' | relative_url }}#{{ topic.id }}"));
  assert.ok(page.indexOf('/readers/atlas/') > page.indexOf('<summary'));
});
test('讀本的延伸閱讀能到其他篇，從任一本出發都能走遍全套', () => {
  for (const [key, book] of Object.entries(index)) {
    assert.equal(new Set(book.related).size,3,key);
    assert.ok(!book.related.includes(key));
    const seen = new Set([key]);
    for (const id of seen) {
      assert.ok(index[id], id);
      for (const candidate of index[id].related) seen.add(candidate);
    }
    assert.equal(seen.size,Object.keys(index).length,key);
  }
});
test('攝影、書房和兩個學習區提供各自讀本入口', () => {
  for (const [entry, keys] of Object.entries({
    'photography/learn/index.html':['jump','gaze','sequence'],
    'photography/for-your-safety.html':['sequence'],
    'education/crypto/index.html':['artwork'],
    'education/ai/index.html':['coding'],
    'books/index.html':['listening','goldberg'],
  })) for(const id of keys) assert.ok(read(entry).includes(index[id].url),entry+' / '+id);
});

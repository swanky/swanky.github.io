import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const index = JSON.parse(read('_data/work_readers.json'));
const readers = Object.entries(index).filter(([key]) => key !== 'bitcoin');
const llms = read('llms.txt');

test('每本讀本的標題、搜尋說明、分享圖及目錄都能找到對應內容', () => {
  assert.equal(new Set(Object.values(index).map(r => r.url)).size, Object.keys(index).length);
  for (const [key, r] of readers) {
    const page = read(r.url.slice(1) + 'index.html');
    const field = name => page.split(/\r?\n/).find(line => line.startsWith(name + ': '))?.slice(name.length + 2);
    assert.equal(field('layout'), 'work-reader');
    assert.equal(field('reader'), key);
    assert.equal(field('permalink'), r.url);
    assert.equal(field('title'), r.title);
    assert.ok(r.title.endsWith(r.second));
    assert.ok(llms.includes('[' + r.title + '](https://swanky.github.io' + r.url + '): ' + field('description')));
    const cover = readFileSync(new URL('..' + field('og_image'), import.meta.url));
    assert.ok(cover.length > 0 && field('og_image_alt'));
    assert.ok(page.includes('include reader-scenes/' + key + '.html'));
    const body = read('_includes/reader-scenes/' + key + '.html');
    assert.equal(r.steps[0][0], 'try');
    for (const [anchor, label] of r.steps) {
      assert.ok(label);
      assert.equal(body.split('id="' + anchor + '"').length, 2, key + ' #' + anchor);
    }
    assert.ok(read('assets/css/reader-' + key + '.css').length);
    assert.ok(read('assets/js/reader-' + key + '.js').length);
  }
});

test('新讀本和比特幣圖鑑互相連通，原文與學習區保留入口', () => {
  const atlas = read(index.bitcoin.url.slice(1) + 'index.html');
  assert.ok(atlas.includes('site.data.work_readers'));
  assert.ok(read('_layouts/work-reader.html').includes('site.data.work_readers'));
  assert.ok(read('books/index.html').includes('site.data.work_readers.fiction'));
  assert.ok(read('education/ai/index.html').includes(index.vision.url));
  assert.ok(read('photography/uniform-girl.html').includes(index.uniform.url));
  assert.ok(read('education/ai/learn/ai-basics/history/index.html').includes(index.vision.url));
});

test('詞話本回敘還有另一種說法，讀者能從落點解說跳回該句', () => {
  const article = read('_includes/reader-scenes/fiction.html');
  assert.ok(article.includes('#p-002-0017'));
  assert.ok(read('_jinpingmei/002.html').match(/id="p-002-0017">\s*這個人被叉竿打在頭上/));
});

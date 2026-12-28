import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const locations = {
  uniform: 'photography/uniform-girl.html',
  sequence: 'photography/for-your-safety.html',
  jump: 'photography/learn/collaboration/ko-si-chi-fan-chieh-hsi/index.html',
  gaze: 'photography/portrait-style/index.html',
  fiction: 'books/index.html',
  listening: 'books/index.html',
  goldberg: '_includes/atlas-gould.html',
  vision: 'education/ai/learn/ai-basics/history/index.html',
  coding: 'education/ai/learn/coding-agent-basics/handoff/index.html',
  artwork: '_posts/2026-11-10-beeple-human-one-five-years.md',
};

test('十個練習都在原來的主題內，入口不再引用已撤下的讀本', () => {
  for (const [id, file] of Object.entries(locations)) {
    const page = read(file);
    assert.ok(page.includes('include reader-scenes/' + id + '.html'), file);
    assert.doesNotMatch(page, /work_readers|\/readers\/['"]|-reader\//);
    const body = read('_includes/reader-scenes/' + id + '.html');
    assert.doesNotMatch(body, /page\.og_image|site\.data\.work_readers/);
    for (const ext of ['css','js']) assert.ok(read('assets/'+ext+'/reader-'+id+'.'+ext).length);
  }
  assert.ok(read('readers/atlas/index.html').includes('include atlas-gould.html'));
});

test('比特幣專題與圖鑑都能從總覽和搜尋抵達', () => {
  const { links, overview } = JSON.parse(read('_data/navigation.json'));
  assert.ok(overview.includes('more') && links.more.children.includes('readers'));
  assert.ok(overview.includes('education') && links.education.children.includes('crypto') && links.crypto.children.includes('bitcoin'));
  const targets = [links.bitcoin.url, links.readers.url];
  for (const path of ['/education/crypto/bitcoin-atlas/','/readers/atlas/']) {
    assert.ok(targets.includes(path));
    assert.ok(read('llms.txt').includes('https://swanky.github.io'+path+')'));
  }
  assert.ok(read('education/crypto/bitcoin-atlas/index.html').includes('比特幣人物'));
  assert.ok(read('assets/data/site-pages.json').includes('site.data.atlas_music'));
  assert.ok(read('education/crypto/index.html').includes('/education/crypto/bitcoin-atlas/'));
});

test('詞話本回敘還有另一種說法，讀者能從落點解說跳回該句', () => {
  const article = read('_includes/reader-scenes/fiction.html');
  assert.ok(article.includes('#p-002-0017'));
  assert.ok(read('_jinpingmei/002.html').match(/id="p-002-0017">\s*這個人被叉竿打在頭上/));
});

import test from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(f,'utf8');
const moved = {
  '/photography/uniform-reader/': '/photography/uniform-girl/#uniform-practice',
  '/photography/jump-reader/': '/photography/learn/collaboration/ko-si-chi-fan-chieh-hsi/#jump-practice',
  '/photography/gaze-reader/': '/photography/portrait-style/#gaze-practice',
  '/photography/sequence-reader/': '/photography/for-your-safety/#sequence-practice',
  '/books/readers/first-look/': '/books/#first-look',
  '/books/readers/listening/': '/books/#listening',
  '/music/goldberg-reader/': '/readers/atlas/#gould-study',
  '/education/ai/vision-reader/': '/education/ai/learn/ai-basics/history/#try',
  '/education/ai/coding-reader/': '/education/ai/learn/coding-agent-basics/handoff/#try',
  '/education/crypto/artwork-reader/': '/technical/beeple-human-one-five-years/#switch',
  '/readers/': '/readers/atlas/',
};

test('舊書籤連回對應主題，搜尋、網站地圖與 llms.txt 不再列出舊入口', () => {
  const map = read('llms.txt');
  for (const [path,destination] of Object.entries(moved)) {
    const page = read(path.slice(1)+'index.html');
    assert.match(page, /^layout: moved-topic$/m);
    assert.ok(page.includes('destination: "' + destination + '"'), path);
    assert.ok(page.includes('permalink: ' + path));
    assert.match(page, /^sitemap: false$/m);
    assert.match(page, /^noindex: true$/m);
    assert.ok(!map.includes('https://swanky.github.io'+path+')'));
  }
  const layout = read('_layouts/moved-topic.html');
  assert.ok(layout.includes('target.search = location.search'));
  assert.ok(layout.includes('location.replace('));
  assert.ok(layout.includes('<noscript>'));
});

test('早期分類、寶黛初見、圖鑑卡及試讀連結仍有落點', () => {
  const directory = read('readers/index.html');
  for (const [old,area] of [['photos','photo'],['voices','books'],['records','crypto']]) {
    assert.ok(directory.includes(old+': "/readers/atlas/#'+area+'"'));
  }
  assert.ok(read('books/readers/first-look/index.html').includes('/honglou/#first-meeting'));
  for (const path of ['_data/atlas_picks.json','_data/atlas_music.json']) {
    for (const card of JSON.parse(read(path))) {
      assert.ok(!Object.hasOwn(moved,card.url.split('#')[0]),card.id);
    }
  }
});

test('分段書籤保留在各自的練習，重新命名的段落要能在新頁找到', () => {
  const scenes = {
    uniform:'photography/uniform-reader', sequence:'photography/sequence-reader',
    gaze:'photography/gaze-reader', jump:'photography/jump-reader',
    vision:'education/ai/vision-reader', coding:'education/ai/coding-reader',
    artwork:'education/crypto/artwork-reader', goldberg:'music/goldberg-reader',
    listening:'books/readers/listening', fiction:'books/readers/first-look',
  };
  for (const [id, prefix] of Object.entries(scenes)) {
    const page = read(prefix+'/index.html');
    const body = read('_includes/reader-scenes/'+id+'.html');
    const retained = page.match(/^fragments: \[(.*)\]$/m)[1].split(', ').filter(Boolean);
    for (const anchor of retained) assert.ok(body.includes('id="'+anchor+'"'),id+' #'+anchor);
    if (id === 'goldberg') {
      for (const step of ['try','compare','again']) {
        assert.ok(page.includes(step+': "/readers/atlas/#rg-'+step+'"'));
        assert.ok(body.includes('id="rg-'+step+'"'));
      }
    }
  }
});

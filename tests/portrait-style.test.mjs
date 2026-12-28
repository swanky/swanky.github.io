import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const study = JSON.parse(read('_data/navigation.json')).links.portrait.url;
const home = JSON.parse(read('_data/companion_sites.json')).portrait.home;
const atlas = Object.fromEntries(read('_data/portrait_style.yml').split(/\r?\n/)
  .filter(line => /^\w+: /.test(line)).map(line => line.split(': ')));

test('圖鑑以公開的主題直接進入比較或觀察，分享不攜帶讀者收藏', () => {
  for (const [name, search] of Object.entries({
    hands: '?view=compare&series=hands', blue: '?view=compare&focus=blue',
    pearl: '?view=compare&focus=pearl', line: '?view=compare&focus=line',
    light: '?view=explore&focus=pearl'
  })) {
    assert.equal(atlas[name], search);
    assert.equal(new URL(atlas[name], home).href, home + search);
    assert.match(read('photography/portrait-style/index.html'), new RegExp('companion_sites\\.portrait\\.home \\| append: atlas\\.' + name + ' \\| escape'));
  }
});

test('不同作品帶讀者到對應的觀察題，保留主站導覽和原作入口', () => {
  const landing = read('photography/portrait-style/index.html');
  assert.ok(landing.includes('permalink: ' + study));
  assert.match(landing, /show_home_return: true/);
  assert.match(read('_includes/header.html'), /relative_url }}">回主站/);
  assert.ok(JSON.parse(read('_data/navigation.json')).links.reading.children.includes('portrait'));
  for (const [path, topic, hash] of [
    ['photography', 'study'], ['photography/learn', 'blue'], ['photography/models', 'line'],
    ['photography/swanky-ji-open-worlds', 'line', 'photo-14'], ['jinpingmei', 'study'],
    ['jinpingmei/comic/cast', 'hands', 'jinlian'], ['games/plum', 'hands', 'cast-pan'],
    ['jinpingmei/photobook/pan-jinlian-she-sees-it-first', 'pearl', 'chapter-1']
  ]) {
    assert.ok(read(path + '/index.html').includes(topic === 'study' ? 'navigation.links.portrait.url' : 'portrait_style.' + topic), path);
    if (hash) assert.ok(landing.includes("/" + path + "/' | relative_url }}#" + hash));
  }
});

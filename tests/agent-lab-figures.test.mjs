import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const course = 'agent-payments-and-prediction';
const page = read('education/crypto/learn/' + course + '/index.html');
const chapter = read('_includes/agent-lab-chapter.html');
const ids = (text, expression) => [...text.matchAll(expression)].map(match => match[1]);
const story = read('_data/agent_lab_story.yml');
const panels = ids(story, /^- id: (\S+)$/gm);

test('23 張圖皆可從目錄直達，一張只在一個章節顯示', () => {
  const catalog = page.match(/assign directory = "([^"]+)"/)[1].split(',');
  assert.equal(new Set(catalog).size, 23);
  const visuals = ids(page + chapter, /include agent-lab-figure\.html id="([\w-]+)"/g);
  visuals.push(...ids(read('_includes/agent-lab-score.html'), /<figure[^>]*id="diagram-([\w-]+)"/g));
  assert.deepEqual(visuals.sort(), catalog.sort());
});

test('教材圖解的兩種畫布尺寸與替代文字都有來源', () => {
  const metadata = ['ledger', 'industry', 'market', 'flows', 'examples']
    .flatMap(name => read('_data/agent_lab_' + name + '.yml').split(/^- id: /m).slice(1));
  assert.equal(metadata.length, 24);
  for (const record of metadata) {
    const id = record.split(/\s/)[0];
    assert.match(record, /^  alt: .+/m);
    for (const [suffix, key] of [['', 'd'], ['-mobile', 'm']]) {
      const svg = read('assets/img/diagrams/' + course + '/' + id + suffix + '.svg');
      const [,w,h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
      assert.ok(record.includes(key + ': [' + w + ', ' + h + ']'), id + suffix);
      assert.match(svg, /<desc id="[^"]+">/);
    }
  }
});

test('封面和十四段故事均有兩種圖檔，角色與畫面不脫節', () => {
  assert.equal(new Set(panels).size, 14);
  assert.deepEqual(ids(page + chapter, /include agent-lab-story\.html id="([\w-]+)"/g).sort(), panels.sort());
  assert.equal(ids(story, /^  alt: (.+)/gm).length, panels.length);
  for (const character of ['史旺基', '史旺姬', '小赫']) assert.ok(story.includes(character));
  assert.match(story, /笑臉大帽/);
  assert.match(story, /銀色機器人/);
  for (const id of ['cover', ...panels]) {
    for (const suffix of ['', '-768']) {
      const file = readFileSync(new URL('../assets/img/agent-lab/' + id + suffix + '.webp', import.meta.url));
      assert.ok(file.length <= 500000, id);
      assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    }
  }
});

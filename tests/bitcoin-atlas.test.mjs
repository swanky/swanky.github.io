import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { simulatePayment } from '../assets/js/bitcoin-atlas.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const { people, topics, refs, order } = JSON.parse(read('_data/bitcoin_atlas.json'));
const page = read('education/crypto/bitcoin-atlas/index.html');
const cards = Object.values(people);

test('每張作品卡只有一個固定網址、分級位置與圖格', () => {
  assert.equal(cards.length, 30);
  assert.equal(order.length, cards.length);
  assert.deepEqual([...order].sort(), Object.keys(people).sort());
  assert.deepEqual(cards.map(p => p.idx).sort((a, b) => a - b), Array.from({length: 30}, (_, i) => i + 1));
  const tiers = {};
  for (const [id, p] of Object.entries(people)) {
    assert.equal(p.id, id);
    assert.match(id, /^[a-z0-9-]+$/);
    assert.ok(p.tierTitle && p.name && p.work && p.body && p.q && p.topics.length, id);
    assert.ok(p.topics.every(key => key !== 'all' && topics[key]), id);
    assert.ok(people[p.next] && p.next !== id, id);
    assert.equal(Boolean(p.lesson), Boolean(p.label), id);
    if (p.lesson) assert.match(p.lesson, /^\/education\/crypto\//);
    tiers[p.tier] = (tiers[p.tier] || 0) + 1;
  }
  assert.deepEqual(tiers, { SSS: 1, SS: 4, S: 5, A: 4, B: 5, C: 6, COMMUNITY: 5 });
  assert.equal(people['wei-dai'].idx, 5);
  assert.match(read('_includes/bitcoin-atlas/portrait.html'), /'wei-dai'[\s\S]*ba-wordmark/);
});

test('圖像、導讀與人物卡指向有效人物和公開資料', () => {
  const used = new Set();
  for (const card of cards) {
    assert.ok(card.refs.length, card.id);
    card.refs.forEach(id => used.add(id));
  }
  for (const [, type, ids] of page.matchAll(/bitcoin-atlas\/(faces|sources)\.html ids="([^"]+)"/g)) {
    for (const id of ids.split(',')) {
      if (type === 'faces') assert.ok(people[id], id);
      else used.add(id);
    }
  }
  assert.deepEqual([...used].sort(), Object.keys(refs).sort());
  for (const id of used) {
    assert.ok(refs[id].name);
    assert.equal(new URL(refs[id].url).protocol, 'https:');
  }
  const description = page.match(/^description: (.+)$/m)[1];
  assert.ok(read('llms.txt').includes(description));
});

test('兩段通道同時完成，店家入帳且中間人餘額守恆', () => {
  for (const n of [1, 100, 299, 300]) {
    const { ok, first, second } = simulatePayment(n);
    assert.ok(ok);
    assert.deepEqual(first, [800 - n, 200 + n]);
    assert.deepEqual(second, [300 - n, 700 + n]);
    assert.equal(first[1] + second[0], 500);
  }
});

test('第二段資金不足或金額無效時，兩段都維持起始餘額', () => {
  for (const n of [301, 400, 801, 0, -1, 0.5, NaN]) {
    assert.deepEqual(simulatePayment(n), { ok: false, first: [800, 200], second: [300, 700] });
  }
});

test('開場的牆列出全部 30 人，證據圖上的署名與答案說的一致', () => {
  assert.match(page, /id="mosaic">\s*\{% for pid in guide\.order %\}/);
  const hidden = [...page.matchAll(/class="ba-hide">([^<]+)</g)].map(match => match[1]);
  assert.deepEqual(hidden, ['Satoshi Nakamoto', 'W. Dai, “b-money”', 'A. Back, “Hashcash”', 'Thaddeus Dryja', 'Olaoluwa Osuntokun']);
  const references = page.match(/References<\/b><ol>([\s\S]*?)<\/ol>/)[1].match(/<li>[\s\S]*?<\/li>/g);
  assert.equal(references.length, 8);
  assert.deepEqual(references.map(item => item.includes('ba-hide')), [true, false, false, false, false, true, false, false]);
});

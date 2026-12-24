// 《金瓶梅》連到《水滸傳》的入口：根據要真的在原文裡，寫出來的比例要能從兩邊原文重算出來。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const data = JSON.parse(read('_data/jinpingmei_shuihu.json'));
const p3 = (n) => String(n).padStart(3, '0');
const FILE = { shuihu: (n) => `_books/shuihu-gutenberg-23863-${p3(n)}.html`, wanli: (n) => `_jinpingmei/${p3(n)}.html`, chongzhen: (n) => `_jinpingmei/chongzhen-${p3(n)}.html` };
const VARIANT = Object.fromEntries('囬回囘回喫吃裏裡纔才牀床衹只祗只麽麼衆眾粧妝隂陰吿告敎教拏拿爲為着著炤照系係擡抬却卻甚什淸清舖鋪凈淨'.match(/../gu).map((s) => [...s]));
const cache = new Map();
const text = (book, n) => {
  const key = book + n;
  if (!cache.has(key)) cache.set(key, read(FILE[book](n)).split('---').slice(2).join('---').replace(/<[^>]+>/g, '').replace(/\s/g, ''));
  return cache.get(key);
};
const plain = (s) => [...s.replace(/[^\u3400-\u9fff]/g, '')].map((c) => VARIANT[c] ?? c).join('');
const K = 9;
const grams = (s) => { const g = new Set(); for (let i = 0; i + K <= s.length; i++) g.add(s.slice(i, i + K)); return g; };
const share = (s, g) => { // 落在連續九個字以上相同句子裡的字，佔全回多少
  const hit = new Uint8Array(s.length);
  for (let i = 0; i + K <= s.length; i++) if (g.has(s.slice(i, i + K))) hit.fill(1, i, i + K);
  return (100 * hit.reduce((a, b) => a + b, 0)) / s.length;
};
const entries = ['common', 'wanli', 'chongzhen'].flatMap((ed) => Object.entries(data[ed]).map(([k, v]) => ({ ed, n: Number(k.slice(1)), ...v })));

test('每一條根據都逐字在原文裡，連過去的回也都存在', () => {
  assert.equal(entries.length, 10);
  for (const e of entries) {
    for (const [book, n, quote] of e.quotes) assert.ok(text(book, n).includes(quote.replace(/\s/g, '')), `${e.ed} 第 ${e.n} 回：${book} ${n}「${quote}」`);
    for (const n of e.to) assert.ok(text('shuihu', n).length > 1000 && n >= 1 && n <= 70);
    assert.ok(e.quotes.some(([book, n]) => book === 'shuihu' && e.to.includes(n)), `第 ${e.n} 回沒有水滸傳的根據`);
  }
});

test('兩個版本都有入口的回，不是共用就是兩邊都寫', () => {
  const own = (ed) => Object.keys(data[ed]).sort();
  assert.deepEqual(own('wanli'), own('chongzhen'));
  for (const k of own('wanli')) assert.ok(!data.common[k]);
});

test('文案寫的比例，從兩邊原文重算對得上', () => {
  const book = grams(Array.from({ length: 70 }, (_, i) => plain(text('shuihu', i + 1))).join('#'));
  const all = Object.fromEntries(['wanli', 'chongzhen'].map((ed) => [ed, Array.from({ length: 100 }, (_, i) => share(plain(text(ed, i + 1)), book))]));
  for (const e of entries.filter((x) => /成/.test(x.note) && x.share)) {
    const tenth = '零一兩三四五六七八九'.indexOf(e.note.match(/(?:超過)?([一兩三四五六七八九])成/)[1]);
    for (const ed of ['wanli', 'chongzhen']) {
      const one = share(plain(text(ed, e.n)), grams(plain(text('shuihu', e.to[0]))));
      assert.ok(Math.abs(one - e.share[ed]) < 1, `${ed} 第 ${e.n} 回重算 ${one.toFixed(1)}，資料 ${e.share[ed]}`);
      assert.equal(Math.floor(one / 10), tenth, `${ed} 第 ${e.n} 回 ${one.toFixed(1)}% 不是「${tenth} 成多」`);
    }
  }
  for (const e of entries) if (/[一兩三四五六七八九]成/.test(e.note)) assert.ok(e.share, `第 ${e.n} 回寫了比例卻沒有 share`);
  for (const ed of ['wanli', 'chongzhen']) assert.equal(all[ed].indexOf(Math.max(...all[ed])) + 1, 5, '「全書最像的是第五回」');
});

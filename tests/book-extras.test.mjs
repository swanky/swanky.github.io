// 章回頁的延伸連結與課堂學習單
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const at = (f) => new URL(`../${f}`, import.meta.url);
const read = (f) => readFileSync(at(f), 'utf8').replace(/\r\n/g, '\n');
const chapters = new Map(readdirSync(at('_books/')).filter((f) => f.endsWith('.html')).map((f) => {
  const raw = read(`_books/${f}`);
  return [raw.match(/^permalink: "(.+)"$/m)?.[1], raw];
}));

test('延伸連結掛在真的存在的章回，連到真的存在的頁', () => {
  for (const [url, list] of Object.entries(JSON.parse(read('_data/book_extras.json')))) {
    assert.ok(chapters.has(url), `沒有這一回：${url}`);
    for (const x of list) {
      assert.ok(x.text && x.label && x.url.startsWith('/') && x.url.endsWith('/'), `欄位不完整：${url}`);
      assert.ok(existsSync(at(`${x.url.slice(1)}index.html`)) || existsSync(at(`${x.url.slice(1, -1)}.html`)), `沒有這一頁：${x.url}`);
    }
  }
});

test('學習單：原文從收錄的那一篇取，參考答案引的句子也在原文裡', () => {
  const page = read('liaozhai/laoshan-daoshi/worksheet/index.html');
  const url = page.match(/^chapter_url: (.+)$/m)[1];
  const raw = chapters.get(url);
  assert.ok(raw, `沒有這一篇：${url}`);
  const paras = [...page.matchAll(/quote-paragraph\.html p='(p-[\d-]+)'/g)].map((m) => m[1]);
  assert.ok(paras.length >= 1);
  for (const p of paras) assert.ok(raw.includes(`<p id="${p}">`), `${p} 不存在`);
  const text = raw.replace(/<[^>]+>/g, '');
  const teacher = page.slice(page.indexOf('ws-sheet--teacher'));
  const quotes = [...teacher.matchAll(/「([^」]{4,})」/g)].map((m) => m[1].replace(/。$/, ''));
  assert.ok(quotes.length >= 5);
  for (const q of quotes) assert.ok(text.includes(q), `參考答案的引句不在原文：${q}`);
  const words = [...page.matchAll(/<ol>((?:<li>[^<]+<\/li>)+)<\/ol>/g)][0][1].match(/[^<>/li]+(?=<\/li>)/g);
  const picked = paras.map((p) => raw.split(`<p id="${p}">`)[1].split('</p>')[0]).join('');
  for (const w of words) assert.ok(picked.includes(w), `選段裡沒有「${w}」`);
});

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

const worksheets = [...chapters.keys()].filter((u) => u && existsSync(at(`${u.slice(1)}worksheet/index.html`)));

test('學習單：原文從收錄的那一篇取，參考答案引的句子也在原文裡', () => {
  assert.ok(worksheets.length >= 3, `只找到 ${worksheets.length} 張學習單`);
  for (const url of worksheets) {
    const page = read(`${url.slice(1)}worksheet/index.html`);
    assert.equal(page.match(/^chapter_url: (.+)$/m)[1], url);
    assert.equal(page.match(/^permalink: (.+)$/m)[1], `${url}worksheet/`);
    const raw = chapters.get(url);
    // 選段可以是整段（p），也可以是一段裡的幾句（p、from、to）
    const picks = [...page.matchAll(/quote-paragraph\.html p='(p-[\d-]+)'(?: from='([^']+)' to='([^']+)')? %/g)];
    assert.ok(picks.length >= 1);
    assert.equal(picks.length, page.split('quote-paragraph.html').length - 1, `${url} 有選段寫法不對`);
    const picked = picks.map(([, p, from, to]) => {
      assert.ok(raw.includes(`<p id="${p}">`), `${url} ${p} 不存在`);
      const para = raw.split(`<p id="${p}">`)[1].split('</p>')[0];
      if (!from) return para;
      const start = para.indexOf(from);
      const end = para.indexOf(to, start);
      assert.ok(start >= 0 && end > start, `${url} ${p} 找不到選段的開頭或結尾`);
      return para.slice(start, end + to.length);
    }).join('');
    const text = raw.replace(/<[^>]+>/g, '');
    const teacher = page.slice(page.indexOf('ws-sheet--teacher'));
    const quotes = [...teacher.matchAll(/「([^「」]{4,})」/g)].map((m) => m[1].replace(/。$/, ''));
    assert.ok(quotes.length >= 5);
    for (const q of quotes) assert.ok(text.includes(q), `${url} 參考答案的引句不在原文：${q}`);
    const words = page.match(/<ol>((?:<li>[^<]+<\/li>)+)<\/ol>/)[1].match(/[^<>/li]+(?=<\/li>)/g);
    assert.equal(words.length, 5);
    for (const w of words) assert.ok(picked.includes(w), `${url} 選段裡沒有「${w}」`);
    const qr = page.match(/\/assets\/img\/books\/[\w/-]+-qr\.svg/)[0];
    assert.ok(existsSync(at(qr.slice(1))), `${url} 缺 QR code`);
  }
});

test('課本篇目：章回、起點段落、學習單與人物圖都存在，每篇都附得出出處', () => {
  const items = JSON.parse(read('_data/book_textbook.json'));
  const desc = read('books/textbook/index.html').match(/^description: (.+)$/m)[1];
  assert.ok(desc.includes(`${'〇一二三四五六七八九十'[items.length]}篇`), '描述寫的篇數和資料不一致');
  for (const x of items) {
    const raw = chapters.get(x.url);
    assert.ok(raw, `沒有這一回：${x.url}`);
    if (x.start) assert.ok(raw.includes(`<p id="${x.start}">`), `${x.name} 的起點 ${x.start} 不存在`);
    for (const n of x.next) assert.ok(chapters.has(n.url), `${x.name} 接著讀的 ${n.url} 不存在`);
    assert.equal(x.worksheet, worksheets.includes(x.url) ? `${x.url}worksheet/` : undefined, `${x.name} 的學習單沒有對上`);
    assert.ok(existsSync(at(`assets/img/books/textbook/${x.slug}.jpg`)), `${x.name} 缺人物圖`);
    assert.ok(['國中', '高中'].includes(x.stage) && desc.includes(x.name), x.name);
    assert.ok(x.seen.length >= 1, `${x.name} 沒有出處`);
    for (const s of x.seen) assert.ok(s.text && /民國|學年度/.test(s.year) && s.url.startsWith('https://') && s.label, `${x.name} 的出處不完整`);
  }
});

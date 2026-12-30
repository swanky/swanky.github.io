// 軟體工程經濟學（/education/software-engineering/economics/）：照片店九格的證據，和八題、收據、逐項例子、示範答案、練習裡的每一個數字，
// 都由程式再算一次，跟頁面上寫的字核對。改了一邊、忘了另一邊，這裡會擋。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BILLS, ask, cat, cloud, even, film, later, lemon, sale } from '../assets/js/se-topic-economics.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const fmt = (n) => n.toLocaleString('en-US');
const yml = read('_data/se_topics/economics.yml'), items = read('_data/se_topics/items.yml');
const part = (k) => yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${k}:`)) ?? '';
const list = (s) => [...s.matchAll(/\s*('[^']*'|[^,]+)/g)].map((m) => m[1].trim().replace(/^'|'$/g, ''));
const tries = part('tries').split(/\n(?=- id: )/).slice(1).map((c) => {
  const g = (k) => (c.match(new RegExp(`^ {2}${k}: (.+)$`, 'm')) ?? [])[1];
  return { id: c.match(/^- id: (\w+)/)[1], o: list(g('o').slice(1, -1)), a: +g('a'), ...Object.fromEntries(['d', 'q', 'n', 'u', 'say', 'how', 'knob'].map((k) => [k, g(k) ?? ''])) };
});
const T = Object.fromEntries(tries.map((t) => [t.id, t]));
const item = (k) => items.split(/\n(?=\S)/).find((b) => b.startsWith(`e:${k}:\n`)) ?? '';
const eg = (k) => item(k).match(/\n {2}eg: (.+)/)[1];
/* 這段話裡要找得到這些數字或字，前後不能接著別的數字 */
const says = (text, ...want) => { for (const w of want) { const s = typeof w === 'number' ? fmt(w) : w; assert.match(text, new RegExp(`(?<![\\d,.])${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\d]|[,.]\\d)`), `「${text.slice(0, 40)}…」裡找不到 ${s}`); } };

test('照片店九格：三格有證據、三格一半、三格還在猜，有證據的都是東西做不做得出來的事', () => {
  const cells = [...part('cells').matchAll(/^- \{k: (\w+), n: ([^,]+), .*, e: ([012]), w: (.+)\}$/gm)].map(([, k, n, e, w]) => ({ k, n, e: +e, w }));
  assert.deepEqual(cells.map((c) => c.n), ['夥伴', '活動', '資源', '價值主張', '關係', '通路', '客群', '成本', '收入']);
  const by = (e) => cells.filter((c) => c.e === e).map((c) => c.k);
  assert.deepEqual([by(2), by(1), by(0)], [['kp', 'ka', 'kr'], ['cr', 'co', 'rv'], ['vp', 'ch', 'cs']]);
  assert.equal(T.nine.o[T.nine.a], '三格'); assert.equal(T.nine.n, `${by(2).length} 格`);
  assert.ok(T.nine.say.startsWith('三格有證據，三格只有一半，三格還在猜。') && T.nine.say.endsWith('查過收款紀錄，到 2026 年 12 月 30 日只有一筆，是我自己買的。'));
});

test('照片店只寫公開看得到的事：金額、日期和「我沒走過」都在專欄裡', () => {
  const post = read('_posts/2026-12-26-gmf-live-x402-store.md');
  for (const s of ['PayAI', 'workers.dev', '0.0014 美元', '530', '5 美元', '1 USDC', '這條我沒走過', '印成明信片賣過', '自動測試過了', '買家和店家都是我']) assert.ok(post.includes(s), `專欄裡沒有「${s}」`);
  const gaps = [...part('gaps').matchAll(/^- \{a: ([^,]+(?:，[^,]+)?), b: (.+), ok: (true|false)\}$/gm)].map((m) => [m[1], m[2], m[3]]);
  assert.equal(gaps.length, 3); assert.deepEqual(gaps.map((g) => g[2]), ['true', 'true', 'false']);
  assert.deepEqual(gaps.map((g) => g[0]), T.gap.o); assert.equal(T.gap.a, 2); assert.equal(T.gap.n, '530 元'); says(gaps[2][1], 530); says(gaps[1][1], 5);
});

test('檸檬水 40 杯賠 180 元，賣到 50 杯打平', () => {
  const r = lemon(40), t = T.lemon;
  assert.deepEqual([r.sold, r.mat, r.net, r.even], [1200, 480, -180, 50]); assert.equal(t.o[t.a], '賠錢'); assert.equal(t.n, `賠 ${-r.net} 元`);
  says(t.q, 900, 30, 12, 40); says(t.u, r.even); says(t.say, 18, 720, 900, r.even); says(t.how, 18, 720, '−180', 50);
  assert.equal(lemon(r.even).net, 0); assert.ok(lemon(r.even - 1).net < 0 && lemon(r.even + 1).net > 0);
});

test('AI 月費 99 元，問 300 次賠 51 元；第 199 次開始賠', () => {
  const r = ask(300), t = T.ask;
  assert.deepEqual([r.out, r.net, r.even], [150, -51, 198]); assert.equal(t.o[t.a], `賠 ${-r.net} 元`); assert.equal(t.n, t.o[t.a]);
  says(t.q, 99, '0.5', 300); says(t.u, r.even); says(t.say, 300, 150, 99, 198); says(t.how, 150, '−51', 198);
  assert.equal(ask(198).net, 0); assert.ok(ask(199).net < 0); says(eg('tokens'), 99, '0.5', 300, 150, 51, 199);
});

test('打八折要多賣一半：10 件變 15 件', () => {
  const r = sale(8), t = T.sale;
  assert.deepEqual([r.now, r.win, r.goal, r.need], [80, 40, 600, 15]); assert.equal(t.o[t.a], '多賣一半'); assert.equal(r.need / r.base, 1.5); assert.equal(t.n, `${r.need} 件`);
  says(t.q, 100, 40, 10); says(t.say, 20, 60, 40, 600, 15); says(t.how, 60, 600, 40, 15); says(eg('price'), 100, 40, 60, 10, 15);
  assert.deepEqual([9, 8, 7, 6].map((k) => [sale(k).need, BILLS.sale.make(k).s]), [[12, '多兩成'], [15, '多一半'], [20, '多一倍'], [30, '多兩倍']]);
});

test('免費的貓第一年要 16,200 元；忘了乘 12 會算成 4,100', () => {
  const r = cat(1), t = T.cat;
  assert.deepEqual([r.food, r.litter, r.vet, r.sum], [9600, 3600, 3000, 16200]); assert.equal(t.o[t.a], `${fmt(r.sum)} 元`); assert.equal(t.n, t.o[t.a]);
  assert.ok(t.o.includes(`${fmt(800 + 300 + 3000)} 元`)); says(t.how, 13200, 3000, 16200, 4100); says(eg('tco'), 800, 300, 13200, 3000, 16200);
  for (const n of BILLS.cat.at) assert.equal(cat(n).sum, r.sum * n);
});

test('電影：兩邊的票錢永遠一樣，只差九十分鐘', () => {
  for (const p of BILLS.film.at) { const r = film(p); assert.equal(r.stay.price, r.go.price); assert.equal(r.stay.minutes - r.go.minutes, 90); }
  assert.equal(T.film.o[T.film.a], '現在就走'); assert.equal(T.film.n, `${film(300).stay.price} 元`); assert.match(T.film.say, /一個半小時/);
});

test('一萬元存三年變 10,612 元，比三年後的 10,500 多 112；利率 1% 就反過來', () => {
  const r = later(2), t = T.later;
  assert.deepEqual(r.y, [10000, 10200, 10404, 10612]); assert.equal(r.gap, 112); assert.equal(t.o[t.a], '今天的 10,000 元'); assert.equal(t.n, `${fmt(r.y[3])} 元`);
  says(t.q, 10000, 10500, '2%'); says(t.say, 10612, 10500, 112, '1%', later(1).y[3]); says(t.how, (10000 * 1.02 ** 3).toLocaleString('en-US', { maximumFractionDigits: 2 }));
  assert.ok(later(1).gap < 0 && later(3).gap > 0); says(eg('later'), '2%', 10612, 10500, 112);
});

test('收據每一檔都印得出來，合計、印章和顏色說的是同一件事', () => {
  assert.deepEqual(Object.keys(BILLS), tries.filter((t) => t.knob).map((t) => t.id));
  for (const [id, b] of Object.entries(BILLS)) {
    assert.ok(b.at.includes(b.is), id);
    for (const n of b.at) {
      const r = b.make(n), flat = JSON.stringify(r); assert.doesNotMatch(flat, /NaN|undefined|Infinity|null|−0(?!\.)|\d\.\d{3}/, `${id} ${n}：${flat}`);
      assert.ok(r.h && r.t.length === 2 && r.s && r.w && ['bad', 'ok', 'even'].includes(r.c), `${id} ${n}`);
    }
  }
  for (const [id, f] of [['lemon', lemon], ['ask', ask]]) for (const n of BILLS[id].at) { const r = BILLS[id].make(n), v = f(n).net; assert.equal(r.c, v < 0 ? 'bad' : v ? 'ok' : 'even'); assert.equal(r.s, v < 0 ? '賠' : v ? '賺' : '打平'); assert.equal(r.t[1], `${fmt(Math.abs(v))} 元`); }
  /* 收據一行一行加起來，要等於最後那個合計 */
  const sum = (id, n) => BILLS[id].make(n).l.reduce((s, [, , v]) => s + +v.replace('−', '-').replaceAll(',', ''), 0);
  for (const n of BILLS.lemon.at) assert.equal(sum('lemon', n), lemon(n).net); for (const n of BILLS.ask.at) assert.equal(sum('ask', n), ask(n).net); for (const n of BILLS.cat.at) assert.equal(sum('cat', n), cat(n).sum);
  assert.match(read('_includes/se-topic/map-economics.html'), /數字是設的/, '收據機上要寫明數字是設的');
});

test('八題的選項數和答案；亂猜平均對不到三題', () => {
  assert.deepEqual(tries.map((t) => t.id), ['nine', 'gap', 'lemon', 'ask', 'sale', 'cat', 'film', 'later']);
  for (const t of tries) { assert.ok(t.a >= 0 && t.a < t.o.length, t.id); assert.equal(new Set(t.o).size, t.o.length, t.id); }
  const luck = tries.reduce((s, t) => s + 1 / t.o.length, 0); assert.ok(luck > 2.5 && luck < 3, `亂猜平均 ${luck}`);
});

test('兩家雲端：10 萬次甲比較省，16 萬次一樣貴；怎麼調都說得出話', () => {
  const a = { fix: 100, per: 80 }, b = { fix: 900, per: 30 };
  assert.deepEqual([cloud(10, a), cloud(10, b), even(a, b)], [900, 1200, 16]); assert.equal(cloud(16, a), cloud(16, b));
  for (let af = 0; af <= 500; af += 50) for (let ap = 40; ap <= 120; ap += 10) for (let bf = 500; bf <= 1500; bf += 100) for (let bp = 10; bp <= 60; bp += 10) {
    const x = { fix: af, per: ap }, y = { fix: bf, per: bp }, e = even(x, y);
    if (e === null) { assert.ok(ap <= bp && af <= bf); continue; } // 甲兩樣都沒有比乙貴，用多少都選甲
    assert.ok(e >= 0 && Math.abs(cloud(e, x) - cloud(e, y)) < 1e-6); assert.ok(cloud(e + 1, x) > cloud(e + 1, y), '用得比打平的那一點多，要選乙');
    if (e >= 1) assert.ok(cloud(e - 1, x) < cloud(e - 1, y), '用得比打平的那一點少，要選甲');
  }
  const js = read('assets/js/se-topic-economics.js'); assert.match(js, /A = \{ fix: 100, per: 80 \}, B = \{ fix: 900, per: 30 \}/);
  assert.match(js, /'a\.fix': \[0, 500, 50\], 'a\.per': \[40, 120, 10\], 'b\.fix': \[500, 1500, 100\], 'b\.per': \[10, 60, 10\]/, '可以調的範圍改了，上面的迴圈要跟著改');
});

test('逐項例子裡的數字，都算得回來', () => {
  assert.deepEqual([lemon(0).even, lemon(0, { cost: 15 }).even], [50, 60]); says(eg('breakeven'), 900, 30, 12, 18, 50, 15, 60);
  assert.deepEqual([lemon(0, { price: 30 * 0.8 }).even, lemon(0, { rent: 900 * 1.2 }).even, Math.ceil(lemon(0, { cost: 12 * 1.2 }).even)], [75, 60, 58]); says(eg('flip'), 50, 75, 60, 58);
  assert.equal(200 * 200 / 25000, 1.6); says(eg('worth'), 200, 40000, 25000, '1.6');
  assert.equal((0.3 * 4).toFixed(1), '1.2'); assert.equal((0.3 * 4 - 0.99).toFixed(2), '0.21'); says(eg('result'), '0.99', '0.3', '1.2', '0.21');
  assert.equal(18000 / 6000, 3); says(eg('retire'), 6000, 18000); assert.match(eg('retire'), /超過三年/);
  assert.equal(45 - 30, 15); says(eg('case'), 30, 45, 15); assert.equal(30 - 20, 10); says(eg('cash'), 30, 20, 10);
  assert.equal(59 + 57, 116); says(item('canvas'), 116, 59, 19, 57, 11); assert.ok(2 * 52 > 100); assert.match(item('tco'), /一年就是一百多個小時/);
  let left = 60, m = 0, income = 4; assert.equal(left / (10 - income), 10); do { m++; left += income - 10; if (income < 10) income++; else break; } while (m < 20); // 手上 60 萬，每個月花 10 萬，收入從 4 萬起，每個月多 1 萬
  assert.deepEqual([m, left], [7, 39]); says(eg('runway'), 60, 10, 4, 6, 39); assert.match(eg('runway'), /第七個月就打平/);
  for (const k of ['case', 'again', 'loop', 'price', 'tco', 'tokens', 'retire', 'breakeven', 'worth', 'cash', 'later', 'flip', 'runway']) assert.match(eg(k), /是設的/, `${k} 的例子沒寫數字是設的`);
  assert.match(eg('result'), /設每試一次/);
});

test('香雞排那筆帳：扣掉攤租剩 102,000，只賣一半剩 43,500', () => {
  const left = (n) => n * 13 * 30 - 15000, s = part('stories'); assert.deepEqual([left(300), left(150)], [102000, 43500]); says(s, 300, 13, 102000, 43500);
  assert.match(read('_se_library/events/chicken.md'), /每份賺 13 元，扣掉一個月 15,000 元的攤租/);
});

test('先看的三項和三份做完的樣子：格數對，數字彼此對得起來', () => {
  const go = [...part('go').matchAll(/^- \{i: 'e:(\w+)', w: (.+)\}$/gm)]; assert.deepEqual(go.map((m) => m[1]), ['four', 'canvas', 'narrow']); for (const m of go) assert.ok(m[2].length <= 60, m[2]);
  const levels = part('levels').split(/\n(?=- who: )/).slice(1); assert.equal(levels.length, 3);
  for (const l of levels) { const rows = l.match(/\n {2}eg:\n {4}t: .+\n {4}r:\n((?: {4}- \[.+\]\n)+)/)[1].trim().split('\n'); assert.ok(rows.length >= 4 && rows.length <= 5); for (const r of rows) assert.equal(list(r.trim().slice(3, -1)).length, 2, r); }
  assert.equal(35 - 10, 25); says(levels[0], 35, 10, 25, 40);
  assert.equal(10 / 40, 0.25); says(levels[1], 40, 10, 8, 20, 7); assert.match(levels[1], /40 人裡有 10 人，兩成五，還不到四成/);
  const now = 200 * 200 * 3 / 10000, make = 15 + 2 * 3, buy = (2 + 25 * 200 / 10000) * 3; assert.deepEqual([now, make, buy, +(buy * 1.2).toFixed(1)], [12, 21, 7.5, 9]); assert.ok(buy * 1.2 < Math.min(now, make), '加兩成以後還是最便宜');
  says(levels[2], 200, `${now} 萬元`, `${make} 萬元`, `${buy} 萬元`, `${+(buy * 1.2).toFixed(1)} 萬元`);
});

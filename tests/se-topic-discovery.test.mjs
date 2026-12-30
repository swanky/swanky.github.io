// 需求與成效（/education/software-engineering/discovery/）：八個案例的數字要和原文換算出來的一樣，
// 頁面上「誰贏」要和數字對得上；練習的抽籤要接近統計上該有的比例。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RAW, show, rng, zed, once, hundred, need, klass } from '../assets/js/se-topic-discovery.js';

const text = readFileSync(new URL('../_data/se_topics/discovery.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const tries = text.split('\ntries:\n')[1].split('\nmap:\n')[0].split(/^- id: /m).slice(1).map((c) => {
  const get = (re) => (c.match(re) || [])[1];
  return { id: get(/^(\w+)/), kind: get(/^ {2}kind: (\w+)/m), low: /^ {2}low: true/m.test(c), win: get(/^ {2}win: ([ab])/m), a: +get(/^ {2}a: \{.*n: (\d+)\}/m), b: +get(/^ {2}b: \{.*n: (\d+)\}/m), c };
});

test('八題都在，畫面上的數字等於原文換算的結果', () => {
  assert.deepEqual(tries.map((t) => t.id), Object.keys(RAW));
  for (const t of tries) for (const s of ['a', 'b']) assert.equal(t[s], show(RAW[t.id][s], t.kind), `${t.id} ${s}`);
});

test('誰贏要和數字、和「越少越好」對得上', () => {
  for (const t of tries) assert.equal(t.win, (t.low ? t.a < t.b : t.a > t.b) ? 'a' : 'b', t.id);
  assert.deepEqual(tries.filter((t) => t.low).map((t) => t.id), ['sms', 'metr']);
});

test('每一題都寫了怎麼做、怎麼算、限制和出處；頁面寫的人數和原文一致', () => {
  for (const t of tries) for (const k of ['how', 'calc', 'limit', 'src']) assert.match(t.c, new RegExp(`^ {2}${k}:`, 'm'), `${t.id} 缺 ${k}`);
  for (const id of ['obama', 'organ', 'sms']) for (const s of ['a', 'b']) for (const n of RAW[id][s]) assert.ok(tries.find((t) => t.id === id).c.includes(n.toLocaleString('en-US')), `${id} ${n}`);
});

/* 做很多次，算有幾成被判成「有差」 */
const rate = (p, q, n, looks, times = 1500) => { const r = rng(20261224); let k = 0; for (let i = 0; i < times; i++) if (once(r, p, q, n, looks).hit) k++; return k / times; };
const near = (x, lo, hi) => assert.ok(x >= lo && x <= hi, `${x} 不在 ${lo} 到 ${hi} 之間`);

test('從 11% 變 8%：每邊 500 人看得出四成，1,500 人看得出八成，30 人幾乎看不出來', () => {
  near(rate(0.11, 0.08, 500, 1), 0.31, 0.43);
  near(rate(0.11, 0.08, 1500, 1), 0.76, 0.85);
  near(rate(0.11, 0.08, 30, 1), 0, 0.1);
});

test('兩版一樣：最後看一次，看走眼大約 5%；分 20 次看、有差就停，變成四倍以上', () => {
  const one = rate(0.11, 0.11, 500, 1), many = rate(0.11, 0.11, 500, 20);
  near(one, 0.03, 0.07); near(many, 0.18, 0.31); assert.ok(many > one * 3.5, `${many} / ${one}`);
});

test('一個班分兩邊、看到的一樣：大約每十次有三次差到 3 個以上，頁面和條目的說法一致', () => {
  const r = rng(29); let far = 0; const T = 20000;
  for (let i = 0; i < T; i++) { const [a, b] = klass(r).map((x) => x.filter(Boolean).length); if (Math.abs(a - b) >= 3) far++; }
  assert.ok(far / T > 0.29 && far / T < 0.35, `${far / T}`); assert.deepEqual(klass(rng(1)).map((x) => x.length), [15, 15]);
});
test('要幾個人：11% 變 8% 大約 1,500 人；差一半，人數大約變四倍', () => {
  near(need(0.11, 0.08), 1450, 1550);
  near(need(0.11, 0.095) / need(0.11, 0.08), 3.7, 4.4);
  assert.equal(need(0.08, 0.11), need(0.11, 0.08));
});

/* 把兩邊所有可能的人數都算一遍，得到「看對方向」的真正機率，不靠抽籤 */
const lf = [0]; for (let i = 1; i <= 500; i++) lf[i] = lf[i - 1] + Math.log(i);
const pmf = (n, p) => Array.from({ length: n + 1 }, (_, k) => Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p)));
const exact = (p, q, n) => { const A = pmf(n, p), B = pmf(n, q); let ok = 0; for (let a = 0; a <= n; a++) if (A[a] > 1e-9) for (let b = 0; b <= n; b++) if (B[b] > 1e-9 && zed(a, b, n) < -1.96) ok += A[a] * B[b]; return ok; };
test('算出來的人數真的夠：每邊 400 人以內的每一種設定，看得出來的機率都在七成六以上', () => {
  for (let p = 2; p <= 60; p++) for (let q = 1; q < p; q++) { const n = need(p / 100, q / 100); assert.ok(n >= 30); if (n <= 400) { const x = exact(p / 100, q / 100, n); assert.ok(x > 0.76, `${p} → ${q}，每邊 ${n} 人，只有 ${x}`); } }
});

test('看對、看反、看不出來分開算：人少的時候，真的會看反', () => {
  const { real } = hundred(20261224, { p: 0.11, q: 0.08, n: 30, looks: 1 }, 1000), n = (v) => real.filter((x) => x === v).length;
  assert.equal(n(1) + n(-1) + n(0), 1000); near(n(1), 35, 90); near(n(-1), 2, 25);
});

test('同一個種子抽出來一樣；一百次就是一百格；全部都沒來也不會算壞', () => {
  const set = { p: 0.11, q: 0.08, n: 200, looks: 1 };
  assert.deepEqual(hundred(7, set), hundred(7, set));
  assert.equal(hundred(7, set).real.length, 100); assert.equal(hundred(7, set).same.length, 100);
  assert.equal(zed(0, 0, 30), 0); assert.equal(zed(30, 30, 30), 0); assert.ok(zed(10, 20, 100) > 0);
});

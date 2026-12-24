// 效能與容量頁：把同一批人真的排一次隊，核對頁面上寫的秒數；再換三百批人，確認「哪一種比較快」不是碰巧
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CASES, NOW, SEED, cap, crowd, plan, rank, run } from '../assets/js/se-topic-performance.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const yml = read('_data/se_topics/performance.yml'), items = read('_data/se_topics/items.yml');
const part = (key) => yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${key}:`));
const ORDER = Object.keys(CASES), list = part('cases').split(/\n(?=- id: )/).slice(1);
const text = (id) => list.find((x) => x.startsWith(`- id: ${id}\n`));
const slow = (seed, o) => rank(run(crowd(seed), o), 0.95).all;

test('頁面資料檔寫的秒數，和真的排一次算出來的一樣', () => {
  assert.deepEqual(list.map((x) => x.match(/id: (\w+)/)[1]), ORDER);
  for (const id of ORDER) for (const s of ['a', 'b']) {
    const [, n] = text(id).match(new RegExp(`\\n {2}${s}: \\{.*n: ([\\d.]+)\\}`)) ?? assert.fail(`${id} 的 ${s} 沒有寫秒數`);
    assert.equal(slow(SEED, CASES[id][s]).toFixed(1), n, `${id} ${s}`);
  }
});

test('說明裡的人數、次數和算式對得起來', () => {
  const says = (id, ...t) => t.forEach((x) => assert.ok(text(id).includes(String(x)), `${id} 沒有寫到 ${x}`));
  assert.equal(cap(NOW), 100); assert.equal(NOW.rate * 60, 90); says('crowd', '接得住 100 人', '平均只來 90 人');
  says('later', `變成接 ${cap(CASES.later.b)} 人`); says('desk', `從 100 變成 ${cap(CASES.desk.b)}`, `3 × 60 ÷ 1.2 ＝ ${cap(CASES.desk.b)} 人`);
  assert.equal(Math.round(CASES.shed.a.rate * 60), 117); says('shed', '來的比接得住的多', `有 ${run(crowd(SEED), CASES.shed.b).filter((x) => x.away).length} 個第一次進不來`, `排滿 ${CASES.shed.b.max} 個人`);
  const { a, b } = CASES.report; assert.deepEqual([a.desks, b.desks + 1, a.big.hold, a.big.n], [3, 3, 20, 2]); says('report', '兩份，各占 20 秒', '三個窗口剩一個');
  const two = { ...NOW, big: a.big }; assert.ok(slow(SEED, { ...two, desks: 1, own: true }) > slow(SEED, two), '只有兩個窗口時，硬撥一個出去要比較慢'); says('report', '硬撥一個出去，報名會更慢');
  assert.equal(slow(SEED, { ...NOW, ask: NOW.ask / 2 }).toFixed(1), '3.1'); assert.equal((NOW.code / 2).toFixed(2), '0.05'); says('wrong', '每個人只少 0.05 秒', '會變成 3.1 秒');
  for (const id of ['batch', 'later']) { const n = slow(SEED, CASES[id].b); assert.ok(n < slow(SEED, CASES.desk.b)); says('desk', `${n.toFixed(1)} 秒`); }
  /* 每個人的快慢是 0.5 到 1.5 倍，所以第 95% 是 1.45 倍 */ assert.equal((NOW.ask * 1.45).toFixed(1), String(CASES.slowest.b.hedge)); says('slowest', '0.9 秒怎麼來的：平常第 95% 大約就是這麼久');
  assert.equal(30 * 0.02, NOW.ask); assert.equal(Math.round((1 - 0.99 ** 5) * 100), 5); says('slowest', '大約有五個碰到');
  assert.equal(run(crowd(SEED), NOW).sent, 100); assert.ok(run(crowd(SEED), CASES.again.a).sent > 300, '連重按的，要比人數多很多');
});

test('換三百批人，哪一種比較快還是一樣', () => {
  for (const id of ORDER) {
    let win = 0; for (let s = 1; s <= 300; s++) win += slow(s, CASES[id].b) <= slow(s, CASES[id].a);
    assert.ok(win >= 270, `${id}：三百批裡只有 ${win} 批是改了以後比較快`);
  }
});

test('沒有 JavaScript 時顯示的那個人，就是一開始先看的第 95 個', () => {
  for (const s of ['a', 'b']) {
    const row = part('trace').match(new RegExp(`\\n {2}${s}: \\[(.+)\\]`))[1].split(', '), r = rank(run(crowd(SEED), CASES.crowd[s]), 0.95);
    assert.deepEqual(row, Object.values(r.seg).map((v) => v.toFixed(2))); assert.match(part('trace'), new RegExp(`who: \\{.*${s}: ${r.i + 1}\\b`));
  }
  const { wait, code, ask, mail } = rank(run(crowd(SEED), NOW), 0.95).seg;
  assert.equal((code + ask + mail).toFixed(1), '1.8'); assert.equal(wait.toFixed(0), '3');
  assert.match(items, /那個人等了 6 秒。窗口裡的三段加起來只有 1\.8 秒，看程式的紀錄，會以為很快；另外 3 秒在門口/);
});

test('隊伍排得對：先來先進，窗口不會同時接兩個人', () => {
  for (const o of [NOW, CASES.desk.b, CASES.shed.b, CASES.report.a]) {
    const people = crowd(3), out = run(people, o); let t = 0;
    const jobs = people.map((p, i) => { t += p.gap / o.rate; const x = out[i]; return x.away ? null : { t, s: t + x.seg.wait, e: t + x.seg.wait + x.seg.code + x.seg.ask + x.seg.mail }; }).filter(Boolean);
    jobs.forEach((j, i) => { if (i) assert.ok(j.s >= jobs[i - 1].s - 1e-9, '後來的人先進去了'); assert.ok(jobs.filter((k) => k.s <= j.s + 1e-9 && k.e > j.s + 1e-9).length <= o.desks, '同時在窗口裡的人，比窗口還多'); });
  }
});

test('練習：平均剛好就是不夠，多開一個差很多', () => {
  for (const [n, min, hold, need] of [[300, 3, 1.2, 2], [600, 3, 1.2, 4], [1200, 3, 1.2, 8], [600, 1, 0.6, 6]]) {
    const r = plan({ n, min, hold });
    assert.equal(r.need, need); assert.equal(r.rows[0].desks, need); assert.ok(r.rows[0].busy > 0.99);
    assert.ok(r.rows[0].wait > 2 && r.rows[1].wait < r.rows[0].wait / 3, `${n}/${min}/${hold}`);
    r.rows.slice(1).forEach((x, i) => assert.ok(x.wait <= r.rows[i].wait && x.line <= r.rows[i].line, '窗口變多，反而排更久'));
  }
  const { rows } = plan({ n: 300, min: 3, hold: 1.2 });
  assert.ok(rows[0].wait > 9 && rows[0].wait < 10 && rows[2].wait < 0.5);
  assert.match(items, /300 個人擠在三分鐘，每人占窗口 1\.2 秒，平均剛好兩個窗口。照這一頁的練習跑，只開兩個，慢的那些人要排九秒多；開四個，不到半秒/);
});

test('每一組寫的站別數量，加起來就是那一組的項目', () => {
  const sum = [];
  assert.equal([...part('stops').matchAll(/\n- \{t: /g)].length, 6);
  for (const g of part('map').split(/\n(?=- name: )/).slice(1)) {
    const at = g.match(/at: \[(.+)\]/)[1].split(', ').map(Number), n = g.match(/items: \[(.+)\]/)[1].split(', ').length;
    assert.equal(at.length, 6); assert.equal(at.reduce((a, b) => a + b, 0), n, g.match(/name: (.+)/)[1]); at.forEach((v, i) => { sum[i] = (sum[i] ?? 0) + v; });
  }
  /* 「要改的在哪一站」要指得到東西 */
  for (const id of ORDER) { const to = +text(id).match(/\n {2}to: (\d)\n/)[1]; assert.ok(sum[to] > 0, `${id} 指到的那一站沒有做法`); }
});

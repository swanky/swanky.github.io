// 「從零開始學軟體工程」的動手練習和故事裡的數字：頁面上寫的，要跟算出來的一樣。
// 起因：2026-12-27 請 Codex 扮訪客試讀，指出漏斗、比例、測試結果的數字前後要對得起來；改內容時最容易漏改其中一處。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { calc } from '../assets/js/from-zero.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url)), BASE = 'education/software-engineering/learn/from-zero/';
const read = (p) => readFileSync(ROOT + p, 'utf8').replace(/\r\n/g, '\n');
const acts = readdirSync(ROOT + BASE).filter((f) => statSync(ROOT + BASE + f).isDirectory());
const page = Object.fromEntries(acts.map((a) => [a, read(`${BASE}${a}/index.html`)]));
const entry = read(`${BASE}index.html`), js = read('assets/js/from-zero.js');
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const text = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const nums = (s) => all(s, /(\d+)/g).map(Number);
/* 從 data-fz="名字" 取到這個練習結束（下一個同層的區塊之前） */
const part = (src, name) => { const i = src.indexOf(`data-fz="${name}"`); assert.ok(i > 0, `找不到練習 ${name}`); return src.slice(i, src.indexOf('\n    </div>', i)); };

test('每個動手練習都有程式，頁面也載入了那支程式', () => {
  const have = new Set(all(js, /^ {4}(\w+)\(w\) \{$/gm));
  const used = [...all(entry, /data-fz="(\w+)"/g), ...acts.flatMap((a) => all(page[a], /data-fz="(\w+)"/g))];
  assert.deepEqual([...used].sort(), [...have].sort());
  for (const a of acts.filter((x) => page[x].includes('data-fz='))) assert.match(page[a], /^chapter_js: from-zero\.js$/m, `${a} 沒有載入 from-zero.js`);
  assert.match(entry, /assets\/js\/from-zero\.js/); assert.match(read('_layouts/ai-learn-chapter.html'), /page\.chapter_js/);
});

test('入口的報名頁：剩 3 個，下一位是第 28 個人，第 31 個人報不進去', () => {
  const seats = +entry.match(/名額 (\d+) 人，還剩 <b data-left>/)[1]; let left = +entry.match(/data-left>(\d+)</)[1];
  assert.equal(seats, 30); assert.equal(+js.match(/left = (\d), again/)[1], left, '頁面和程式的剩餘名額要一樣');
  const got = [];
  for (let i = 0; i < 4; i++) { const r = calc.send(left, false); left = r.left; got.push([r.say, seats - r.left]); }
  assert.deepEqual(got, [['ok', 28], ['ok', 29], ['ok', 30], ['full', 30]]);
  assert.deepEqual(calc.send(2, true), { left: 2, say: 'again' }, '同一個信箱再按一次，名額不變');
  assert.equal(all(js, /\['[^']+', '([\w.]+@example\.com)'\]/g).length, 4, '要有第四個人，才看得到額滿');
});

test('第三幕：四處修改，只有第 1 處是交代過的', () => {
  const li = all(part(page['writing-code'], 'diff'), /(<li[ >][\s\S]*?<\/li>)/g), bad = li.map((x) => !x.startsWith('<li data-ok'));
  assert.deepEqual(bad, [false, true, true, true]);
  assert.match(li[2], /現在看不出來/, '程式的回饋說第 3 處最難');
  assert.deepEqual(calc.diff(bad, new Set([1, 2, 3])), { all: 3, got: 3, miss: 0, wrong: 0 });
  assert.deepEqual(calc.diff(bad, new Set([0, 1])), { all: 3, got: 1, miss: 2, wrong: 1 });
});

test('第四幕：Python 的兩種寫法，印出來的結果和算的一樣', () => {
  const p = part(page.testing, 'py');
  const cases = [...p.matchAll(/\("(第 \d+ 個人)", (\d+), (True|False)\)/g)].map((m) => [m[1], +m[2], m[3] === 'True']);
  assert.equal(cases.length, 3);
  const T = (b) => (b ? 'True' : 'False');
  for (const op of ['le', 'lt']) {
    const want = cases.map(([who, n, should]) => { const real = calc.open(n, 30, op); return `${real === should ? '過' : '沒過'} ${who} 應該 ${T(should)} 實際 ${T(real)}`; });
    const out = p.match(new RegExp(`data-for="${op}"><pre[^>]*>([\\s\\S]*?)</pre>`))[1].replace(/<[^>]+>/g, '').split('\n').map((s) => s.replace(/\s+/g, ' ').trim());
    assert.deepEqual(out, want, op);
  }
});

test('第四幕：第一張結果表七條，加了取消通知以後八條，合計都寫對', () => {
  const runs = all(page.testing, /(<div class="fz-run"[\s\S]*?<p class="fz-run__sum">[^<]*<\/p>)/g); assert.equal(runs.length, 2);
  for (const [i, r] of runs.entries()) {
    const li = all(r, /<li( class="[^"]*")?>/g), fail = li.filter((c) => c?.includes('is-fail')).length, todo = li.filter((c) => c?.includes('is-todo')).length;
    assert.equal(li.length, 7 + i); assert.deepEqual(nums(r.match(/fz-run__sum">([^<]*)</)[1]), [li.length - fail - todo, fail, todo]);
  }
});

test('第五幕：四步、四個地方、五句話，做到第幾步就有幾個地方是新的', () => {
  const p = part(page.shipping, 'ship');
  assert.deepEqual(all(p, /data-step="(\d)"/g), ['1', '2', '3', '4']); assert.deepEqual(all(p, /data-at="(\d)"/g), ['1', '2', '3', '4']); assert.deepEqual(all(p, /data-say="(\d)"/g), ['0', '1', '2', '3', '4']);
  for (let s = 0; s <= 4; s++) assert.equal(calc.fresh(s).filter(Boolean).length, s);
  assert.deepEqual(calc.fresh(3), [true, true, true, false], '合進主線了，朋友看到的還是舊的');
});

test('第六幕：漏斗、兩天的比例、兩個月的比較，數字前後一致', () => {
  const p = page['after-launch'], rows = [...p.matchAll(/fz-funnel__bar" style="--w:(\d+)%"[\s\S]*?fz-funnel__num">(\d+) 人/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(rows.map((r) => r[1]), [40, 36, 34, 20]);
  for (const [w, n] of rows) assert.equal(w, calc.rate(n, 40), `${n} 人的長條`);
  assert.deepEqual(nums(p.match(/fz-funnel__lost" style="([^"]*)"/)[1]), [calc.rate(20, 40), calc.rate(14, 40)], '走掉的那一段，接在 20 人後面');
  const lab = p.match(/aria-label="改之前和改之後[^"]*"/)[0], [a, la, ra, b, lb, rb] = nums(lab);
  assert.deepEqual([a, la, b, lb], [34, 14, 11, 1]); assert.equal(ra, calc.rate(la, a)); assert.equal(rb, calc.rate(lb, b));
  assert.equal(34 - 14, 20); assert.equal(20 + (b - lb), 30, '第一天 20 人，加上第二天報成功的，剛好額滿');
  const people = [...p.matchAll(/\(1\.\.(\d+)\) %\}<i\{% if i > (\d+) %\}/g)].map((m) => [+m[1], +m[2]]); assert.deepEqual(people, [[34, 20], [11, 10]]);
  const club = [...p.matchAll(/(\d+) 次壞了 (\d+) 次，(?:大約 )?(?:<b>)?(\d+)%/g)].map((m) => m.slice(1).map(Number)); assert.equal(club.length, 2);
  for (const [n, bad, pct] of club) assert.equal(pct, calc.rate(bad, n));
});

test('第六幕：四條測試裡只有一條的答案寫錯，而且跟主辦人說的話對不上', () => {
  const p = part(page['after-launch'], 'fake'), li = all(p, /(<li[ >][\s\S]*?<\/li>)/g);
  assert.equal(li.length, 4); assert.deepEqual(li.map((x) => x.startsWith('<li data-bad')), [false, false, true, false]);
  assert.match(text(p), /候補的人我自己打電話確認/); assert.match(li[2], /自動進名單/);
});

test('寫著「時間軸」的連結，都連到時間軸那一頁', () => {
  for (const [name, src] of [['入口', entry], ...Object.entries(page)]) {
    const wrong = [...src.matchAll(/'(\/education\/software-engineering\/[^']*)' \| relative_url \}\}">([^<]*時間軸[^<]*)</g)].filter((m) => !m[1].startsWith('/education/software-engineering/timeline/')).map((m) => m[2]);
    assert.deepEqual(wrong, [], name);
  }
});

// 資料一致性頁：把每一種先後真的跑完，核對頁面上的種數，也確認「加了保護」那一邊一種都不會錯
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CASES, GUARDS, count, explore, lead, tryOut } from '../assets/js/se-topic-consistency.js';

const yml = readFileSync(new URL('../_data/se_topics/consistency.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const part = (key) => yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${key}:`));
const ORDER = Object.keys(CASES);

test('頁面資料檔寫的種數，和真的跑一遍算出來的一樣', () => {
  const list = part('cases').split(/\n(?=- id: )/).slice(1);
  assert.deepEqual(list.map((x) => x.match(/id: (\w+)/)[1]), ORDER);
  for (const x of list) {
    const id = x.match(/id: (\w+)/)[1];
    for (const s of ['a', 'b']) {
      const [, n, of] = x.match(new RegExp(`\\n {2}${s}: \\{.*n: (\\d+), of: (\\d+)`)) ?? assert.fail(`${id} 的 ${s} 沒有寫種數`);
      assert.deepEqual(count(explore(CASES[id][s])), { bad: +n, all: +of }, `${id} ${s}`);
    }
  }
});

test('照一般的寫法都有出錯的先後，加了保護一種都沒有', () => {
  for (const id of ORDER) {
    assert.ok(count(explore(CASES[id].a)).bad > 0, `${id} 沒有保護也不會錯，這個例子不成立`);
    assert.equal(count(explore(CASES[id].b)).bad, 0, `${id} 加了保護還是會錯`);
  }
});

test('先後沒有漏掉、也沒有重複', () => {
  const key = (r) => r.log.map((x) => x.who + x.text).join('|');
  for (const id of ORDER) for (const s of ['a', 'b']) { const k = explore(CASES[id][s]).map(key); assert.equal(new Set(k).size, k.length, `${id} ${s} 有重複`); }
  /* 兩個人各兩步是 4 選 2 ＝ 6 種；三則通知是 3! ＝ 6 種；兩份副本加上她自己，是 12 種 */
  assert.deepEqual([CASES.last.a, CASES.twice.a, CASES.edit.a, CASES.move.a, CASES.late.a, CASES.stale.a].map((c) => explore(c).length), [6, 6, 6, 6, 6, 12]);
  /* 換一種走法再數一次：隨便亂走三千次，不會走出清單以外的先後 */
  let seed = 7; const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  for (const id of ORDER) for (const s of ['a', 'b']) {
    const c = CASES[id][s], known = new Set(explore(c).map(key)), got = new Set();
    for (let t = 0; t < 3000; t++) {
      const st = c.start(), who = c.who(st).map(([n, it]) => ({ n, it })), log = []; let live = [...who];
      for (;;) {
        const can = live.filter((w) => !c.can || c.can(st, w.n, log)); if (!can.length) break;
        const w = can[rnd(can.length)]; let r = w.it.next(); while (r.value?.pick) r = w.it.next(rnd(r.value.pick.length));
        if (r.done) live = live.filter((x) => x !== w); else log.push({ who: w.n, text: r.value });
      }
      got.add(key({ log }));
    }
    assert.deepEqual([...got].sort(), [...known].sort(), `${id} ${s}`);
  }
});

test('沒有 JavaScript 時顯示的那四步，就是一開始先看的那一種', () => {
  const steps = (s) => all(part('trace').split(/\n {2}(?=[ab]:)/).find((x) => x.startsWith(`${s}:`)), /- \[(.+?), (.+?), (.+?), "(.*)"\]/g);
  const all = (t, re) => [...t.matchAll(re)].map((m) => m.slice(1));
  for (const s of ['a', 'b']) {
    const c = CASES.last[s], runs = explore(c), r = runs[lead(c, runs)], rows = steps(s);
    assert.deepEqual(rows.map((x) => x.slice(0, 3)), r.log.map((x) => [x.who, x.text, x.see]));
    assert.equal(rows.at(-1)[3], r.end); assert.equal(r.ok, s === 'b');
  }
  for (const id of ORDER) { const c = CASES[id].a, runs = explore(c); assert.equal(runs[lead(c, runs)].ok, false, `${id} 一開始看到的，要是會出錯的那一種`); }
});

test('練習：兩件事都擋得住，最少要兩道', () => {
  const sets = Array.from({ length: 2 ** GUARDS.length }, (_, m) => GUARDS.filter((_, i) => m & (1 << i)));
  const safe = sets.filter((s) => { const r = tryOut(s); return !count(r.two).bad && !count(r.self).bad; });
  const min = Math.min(...safe.map((s) => s.length));
  assert.equal(min, 2);
  assert.deepEqual(safe.filter((s) => s.length === 2), [['atomic', 'key'], ['key', 'lock']]);
  assert.ok(safe.every((s) => s.includes('key') && (s.includes('atomic') || s.includes('lock'))), '少了單號，或少了一步做完／鎖，都擋不住');
  for (const s of sets.filter((x) => !x.includes('atomic') && !x.includes('lock'))) assert.ok(count(tryOut(s).two).bad, `${s} 不該擋得住兩個人搶`);
  assert.equal(count(tryOut(['grey']).self).bad, count(tryOut([]).self).bad, '按鈕變灰，擋不掉自動重送那幾種');
});

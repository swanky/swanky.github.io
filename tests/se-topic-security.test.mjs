// 資安頁：每個人只拿到看得到的那幾格，真的去做他的事，確認「夠用」和「少一欄就不行」不是編的
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CASES, FIELDS, JOBS, LEAST, LIST, LOOK, MONTH, PART, RULES, WHO, everything, look, month, view } from '../assets/js/se-topic-security.js';

test('畫面上印出來的那段規則，就是真的在跑的那一段', () => {
  const shown = new Function(`return ${LOOK}`)();
  for (const c of CASES) for (const r of LIST) for (const f of FIELDS) assert.equal(shown(RULES[c.rule], c.me, r, f, c.now), look(RULES[c.rule], c.me, r, f, c.now));
});

test('沒寫到的人、欄位、到期之後，一律看不到', () => {
  for (const r of LIST) for (const f of FIELDS) {
    assert.equal(look(undefined, '', r, f, '2027-03-01 09:00'), '不給');
    assert.equal(look({}, '', r, f, '2027-03-01 09:00'), '不給');
    assert.equal(look(RULES.報到志工, '', r, f, '2027-03-07 09:00'), '不給', '隔天撿到志工的手機，什麼都看不到');
  }
  assert.equal(view(look, RULES.訂便當的同事, '', '2027-03-07 09:00').sums.飲食, undefined, '到期以後，連數字也拿不到');
  assert.deepEqual(['17:59', '18:00'].map((t) => view(look, RULES.報到志工, '', `2027-03-06 ${t}`).n), [60, 0], '六點整就收回，不是六點零一分');
  assert.deepEqual(['17:59', '18:00'].map((t) => view(look, RULES.訂便當的同事, '', `2027-03-06 ${t}`).sums.飲食 !== undefined), [true, false], '數字也一樣');
});

test('只給這幾格，事情做得成；再少給任何一欄，就做不成', () => {
  for (const c of CASES.filter((x) => x.job !== false)) {
    assert.ok(JOBS[c.rule](c.a) && JOBS[c.rule](c.b), `${c.rule} 做不成`);
    const rule = RULES[c.rule];
    for (const k of ['看', '遮', '數字']) for (const f of rule[k] ?? []) assert.equal(JOBS[c.rule](view(look, { ...rule, [k]: rule[k].filter((x) => x !== f) }, c.me, c.now)), '', `${c.rule} 少了 ${f} 也做得成，不該給`);
  }
  assert.equal(CASES.find((c) => c.id === 'self').b.rows.length, 1, '小金只看得到自己那一筆');
  assert.ok(!JSON.stringify(CASES.find((c) => c.id === 'door').b.rows).includes('0990000333'), '遮住的電話，整支號碼沒有送出去');
});

test('頁面資料檔寫的格數和欄位，和程式算的一樣', () => {
  const yml = readFileSync(new URL('../_data/se_topics/security.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const part = yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith('looks:')).split(/\n(?=- id: )/).slice(1);
  assert.deepEqual(part.map((x) => x.match(/id: (\w+)/)[1]), CASES.map((c) => c.id));
  part.forEach((x, k) => {
    const c = CASES[k], mine = c.b.cells[0];
    assert.deepEqual([+x.match(/\n {2}a: (\d+)/)[1], +x.match(/\n {2}b: (\d+)/)[1]], [c.a.n, c.b.n], c.id);
    assert.deepEqual(x.match(/\n {2}see: \[(.*)\]/)[1].split(', ').map(Number), mine.map((s) => ({ 不給: 0, 後三碼: 1, 整格: 2 })[s]), c.id);
  });
  assert.match(yml, /\nfields: \[姓名, 電話, 信箱, 飲食, 緊急聯絡人\]\n/);
});

test('練習：全部打開會外流 600 格，最少 60 格，而且四件事都做得成', () => {
  const all = month(everything()), min = month(LEAST);
  assert.deepEqual([all.n, min.n], [600, 60]);
  assert.ok([...all.jobs, ...min.jobs].every((j) => j.ok));
  /* 把每一種填法都試過：做得成四件事的，沒有一種少於 60 格 */
  const opts = (f) => (PART[f] ? [0, 1, 2] : [0, 2]);
  const rows = FIELDS.reduce((acc, f) => acc.flatMap((r) => opts(f).map((v) => ({ ...r, [f]: v }))), [{ end: true }]);
  const least = WHO.map((w) => { const e = MONTH.find((m) => m.who === w); return Math.min(...rows.filter((r) => month({ ...LEAST, [w]: r }).jobs.find((j) => j.w === w).ok).map((r) => month({ ...LEAST, [w]: r }).leaks.find((l) => l.t === e.t).n)); });
  assert.deepEqual(least, [60, 0, 0, 0]);
  const open = month(Object.fromEntries(WHO.map((w) => [w, { ...LEAST[w], end: false }])));
  assert.equal(open.n, 120, '欄位給得剛好、但忘了收回，會多丟寄信廠商那 60 格');
});

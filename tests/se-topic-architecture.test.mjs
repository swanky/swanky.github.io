// 架構頁的兩棟房子：兩版報名程式真的跑一遍，確認畫面上「動幾間」不是編的
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HOUSES, CHANGES, OWNER, READ, bet, best } from '../assets/js/se-topic-architecture.js';

/* 外面的世界：檔案、資料庫、兩家寄信廠商。每一間只能透過這幾樣做事 */
const world = () => {
  const w = { files: { 'list.csv': '' }, table: [], sent: [], noFile: false, noA: false };
  const file = (f) => { if (w.noFile) throw new Error('檔案已經不在了'); return f(); };
  w.disk = { read: (n) => file(() => w.files[n]), write: (n, t) => file(() => { w.files[n] = t; }), append: (n, t) => file(() => { w.files[n] += t; }) };
  w.db = {
    insert: (r) => { w.table.push({ ...r }); },
    select: () => w.table.map((r) => ({ ...r })),
    update: (mail, r) => { w.table[w.table.findIndex((x) => x.mail === mail && x.state === 'ok')] = { ...r }; },
  };
  w.post = (url, b) => {
    if (url === 'https://a-mail.example/send' && !w.noA && b.to) w.sent.push({ by: 'A', to: b.to, title: b.subject, text: b.text });
    else if (url === 'https://b-mail.example/v2/messages' && b.key === 'K' && b.recipient) w.sent.push({ by: 'B', to: b.recipient, title: b.title, text: b.body });
    else throw new Error('廠商不收');
  };
  return w;
};
/* 使用者從哪一間進去 */
const DOOR = {
  a: { asks: '報名', join: '報名', leave: '取消', mine: '查報名', left: '剩幾位', remind: '前一天提醒', move: '改期通知', door: '報到名單', host: '主辦人後台' },
  b: { asks: '報名者的畫面', join: '報名者的畫面', leave: '報名者的畫面', mine: '報名者的畫面', left: '報名者的畫面', remind: '提醒和改期', move: '提醒和改期', door: '主辦人的畫面', host: '主辦人的畫面' },
};
/* 把八間蓋起來；walk＝這一次走過哪幾間，照順序 */
const build = (side, code, w) => {
  const walk = [], seen = {};
  for (const [k, src] of Object.entries(code)) {
    const room = new Function('disk', 'db', 'post', 'rooms', `return (${src});`)(w.disk, w.db, w.post, seen);
    seen[k] = new Proxy(room, { get: (o, p) => { if (!walk.includes(k)) walk.push(k); return typeof o[p] === 'function' ? o[p].bind(o) : o[p]; } });
  }
  return { walk, app: Object.fromEntries(Object.entries(DOOR[side]).map(([fn, k]) => [fn, (...a) => { walk.length = 0; return seen[k][fn](...a); }])) };
};
const kim = { name: '小金', phone: '0911222333', mail: 'kim@example.com' };
const lee = { name: '小李', phone: '0944555666', mail: 'lee@example.com' };
const crowd = (n) => Array.from({ length: n }, (_, k) => ({ name: `第${k}位`, phone: '0900000000', mail: `p${k}@example.com` }));

/* 不管怎麼改都要做得到的事 */
const works = (app, w, cap = 30) => {
  assert.ok(['姓名', '電話', '信箱'].every((q) => app.asks().includes(q)));
  assert.equal(app.join({ name: '', phone: '', mail: '' }), '姓名和信箱要填');
  assert.equal(app.left(), cap);
  assert.equal(app.join(kim), '報名成功');
  assert.equal(app.join(lee), '報名成功');
  assert.equal(app.left(), cap - 2);
  assert.match(app.mine(kim.mail), /^小金 /);
  assert.equal(app.door().length, 2);
  assert.equal(app.host().left, cap - 2);
  app.remind(); app.move('週五');
  assert.equal(app.leave(kim.mail, '加班'), '已取消');
  assert.equal(app.leave(kim.mail, '加班'), '找不到這筆報名');
  assert.equal(app.mine(kim.mail), '找不到這筆報名');
  assert.equal(app.left(), cap - 1);
  const to = (m) => w.sent.filter((x) => x.to === m).map((x) => x.title);
  assert.deepEqual(to(kim.mail), ['報名成功', '明天見', '改期', '已取消']);
  assert.deepEqual(to(lee.mail), ['報名成功', '明天見', '改期']);
  assert.equal(w.sent.find((x) => x.title === '改期').text, '小金，改到週五');
  crowd(cap - 1).forEach((p) => assert.equal(app.join(p), '報名成功'));
  assert.equal(app.join({ ...kim, mail: 'late@example.com' }), '額滿了');
  assert.equal(app.left(), 0);
};
/* 每一個改變：先把外面的世界換掉，再檢查新的要求 */
const WANT = {
  mail: { before: (w) => { w.noA = true; }, check: (app, w) => { works(app, w); assert.ok(w.sent.every((x) => x.by === 'B')); } },
  store: { before: (w) => { w.noFile = true; }, check: works },
  seat: { check: (app, w) => works(app, w, 27) },
  phone: { check: (app, w) => {
    works(app, w); app.join({ ...kim, mail: 'k2@example.com' }); app.leave('p0@example.com'); app.join(kim);
    assert.equal(app.mine(kim.mail), '小金 ***333');
    assert.ok(app.door().every((l) => /\*\*\*\d{3}$/.test(l)));
    assert.ok(app.host().list.includes('小金 0911222333 kim@example.com'));
  } },
  veg: { check: (app, w) => {
    works(app, w); app.leave('p0@example.com'); app.leave('p1@example.com');
    assert.ok(app.asks().includes('吃素嗎'));
    app.join({ ...kim, veg: true }); app.leave('p2@example.com');
    assert.deepEqual(app.door().filter((l) => /素/.test(l)), ['小金 0911222333 素']);
    assert.equal(app.host().veg, 1);
  } },
  why: { check: (app, w) => { works(app, w); app.leave(lee.mail); assert.deepEqual(w.sent.filter((x) => x.to === 'host@example.com').map((x) => x.text), ['小金：加班', '小李：沒有寫原因']); } },
};
const run = (side, code, want) => { const w = world(); if (want.before) want.before(w); want.check(build(side, code, w).app, w); };
const swap = (side, id) => CHANGES.find((c) => c.id === id)[side];

test('兩版現在做的事一模一樣，而且一樣是八間', () => {
  for (const s of ['a', 'b']) { assert.equal(Object.keys(HOUSES[s]).length, 8); run(s, HOUSES[s], { check: works }); assert.deepEqual(Object.keys(OWNER[s]).sort(), Object.keys(HOUSES[s]).sort()); }
});

test('每一個改變：改之前做不到，改完做得到，少改任何一間就會出事', () => {
  assert.deepEqual(CHANGES.map((c) => c.id), Object.keys(WANT));
  for (const c of CHANGES) for (const s of ['a', 'b']) {
    const want = WANT[c.id], after = { ...HOUSES[s], ...c[s] };
    assert.throws(() => run(s, HOUSES[s], want), undefined, `${c.t}：${s} 還沒改就做得到了`);
    run(s, after, want);
    for (const k of Object.keys(c[s])) {
      assert.notEqual(c[s][k], HOUSES[s][k], `${c.t}：${k} 其實沒有改`);
      assert.throws(() => run(s, { ...after, [k]: HOUSES[s][k] }, want), undefined, `${c.t}：${s} 的「${k}」不改也沒事，不該算進去`);
    }
  }
});

test('畫面上寫的間數，和程式真的動到的一樣', () => {
  const rooms = Object.fromEntries(CHANGES.map((c) => [c.id, [Object.keys(c.a).length, Object.keys(c.b).length]]));
  assert.deepEqual(rooms, { mail: [4, 1], store: [8, 1], seat: [3, 1], phone: [2, 1], veg: [3, 3], why: [1, 2] });
  const teams = (s, ks) => new Set(ks.map((k) => OWNER[s][k])).size;
  assert.deepEqual(CHANGES.map((c) => [teams('a', Object.keys(c.a)), teams('b', Object.keys(c.b))]), [[2, 1], [3, 1], [2, 1], [2, 1], [2, 2], [1, 1]]);
});

test('看懂一次報名，左邊走一間，右邊走五間', () => {
  for (const s of ['a', 'b']) { const { app, walk } = build(s, HOUSES[s], world()); app.join(kim); assert.deepEqual(walk, READ[s]); }
});

test('頁面資料檔寫的房間、歸誰顧、動哪幾間，和程式一樣', () => {
  const yml = readFileSync(new URL('../_data/se_topics/architecture.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const part = (k) => yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${k}:`)).split(/\n(?=- id: )/).slice(1);
  const list = (s, k) => s.match(new RegExp(`\\n {2}${k}: \\[(.*)\\]`))[1].split(', ');
  for (const h of part('houses')) {
    const rooms = Object.fromEntries([...h.matchAll(/\{n: (.+?), o: (.+?)\}/g)].map((m) => [m[1], m[2]]));
    assert.deepEqual(rooms, OWNER[h.match(/id: (\w)/)[1]]);
  }
  const tries = part('tries').map((t) => ({ id: t.match(/id: (\w+)/)[1], t: t.match(/\n {2}t: (.+)/)[1], a: list(t, 'a'), b: list(t, 'b'), g: list(t, 'g').map(Number) }));
  assert.deepEqual(tries.map((t) => t.id), [...CHANGES.map((c) => c.id), 'read']);
  const teams = (s, ks) => new Set(ks.map((k) => OWNER[s][k])).size;
  tries.forEach((t, k) => {
    const c = CHANGES[k] ?? { a: Object.fromEntries(READ.a.map((r) => [r])), b: Object.fromEntries(READ.b.map((r) => [r])) };
    for (const s of ['a', 'b']) assert.deepEqual([...t[s]].sort(), Object.keys(c[s]).sort(), `${t.t}：${s}`);
    assert.deepEqual(t.g, [teams('a', t.a), teams('b', t.b)], t.t);
  });
});

test('練習「牆先蓋在哪裡」：用一年、三年、五年，最省的蓋法不一樣', () => {
  assert.deepEqual([1, 3, 5].map((y) => [best(y).b, best(y).days, bet([], y).days, bet(['mail', 'store', 'seat', 'phone'], y).days]), [
    [['seat'], 6.5, 7.5, 10.5], [['mail', 'seat'], 13, 22.5, 15.5], [['mail', 'seat', 'phone'], 18.5, 37.5, 20.5],
  ]);
});

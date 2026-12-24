// 「超級智慧時代的軟體工程」（/education/software-engineering/superintelligence/）：頁面上寫出來的數字都由 calc 重算一次，用到的連結、圖示、範例都要存在
// 文字在 _data/after_ai/page.yml，案子的數據在 _data/after_ai/case.json；npm test 不裝套件，yml 用規則直接抓
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { calc } from '../assets/js/after-ai.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const c = JSON.parse(read('_data/after_ai/case.json'));
const yml = read('_data/after_ai/page.yml');
const part = (key) => yml.split(/\n(?=[a-z]+:)/).find((x) => x.startsWith(`${key}:`)) ?? '';
const qs = part('qs').split(/\n(?=- id: )/).slice(1);
const tries = part('tries').split(/\n(?=- q: )/).slice(1);
const URL_ = '/education/software-engineering/superintelligence/';
const page = read(`${URL_.slice(1)}index.html`);
const inc = Object.fromEntries(readdirSync(join(ROOT, '_includes/after-ai')).map((f) => [f, read(`_includes/after-ai/${f}`)]));
const js = read('assets/js/after-ai.js');
const on = (...x) => new Set(x);

test('八題各有完整的內容，前四題在交給 AI 之前、後四題在之後', () => {
  assert.deepEqual(qs.map((q) => q.match(/id: (\S+)/)[1]), ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8']);
  assert.deepEqual(qs.map((q) => q.match(/\n {2}side: (\S+)/)[1]), ['a', 'a', 'a', 'a', 'b', 'b', 'b', 'b']);
  const icons = new Set(all(read('assets/img/se-topic/icons.svg'), /<symbol id="([^"]+)"/g));
  for (const q of qs) {
    const id = q.match(/id: (\S+)/)[1];
    for (const k of ['s', 'd', 'how', 'icon', 'h', 'a', 'fig', 'steps', 'ai', 'me', 'real', 'old', 'tpl', 'more']) assert.match(q, new RegExp(`\\n {2}${k}:`), `${id} 少了 ${k}`);
    assert.equal(all(q.slice(q.indexOf('\n  steps:'), q.indexOf('\n  ai:')), /\n {2}- (.+)/g).length, 3, `${id} 的做法要剛好三步`);
    assert.ok(icons.has(q.match(/icon: (\S+)/)[1]), `${id} 的圖示不存在`);
    assert.ok(inc[`${id}.html`], `${id} 沒有互動圖`);
    assert.match(inc['pic.html'], new RegExp(`when '${id}'`), `${id} 沒有插圖`);
  }
  for (const [f, s] of [...Object.entries(inc), ['index.html', page]]) for (const n of all(s, /ic\.html n="([a-z0-9-]+)"/g)) assert.ok(icons.has(n), `${f} 用了不存在的圖示 ${n}`);
  for (const n of ['door-open', 'megaphone', 'hand']) assert.ok(icons.has(n) && inc['q5.html'].includes(n));
});

test('站內連結都有對應的頁面和項目', () => {
  const items = read('_data/se_topics/items.yml');
  const extra = JSON.parse(read('_data/se_library/index.json'));
  const urls = new Set(Object.values(extra).flat().map((r) => r.u));
  const links = [...all(yml, /\bu: '?([a-z][a-z-]+\/[^\s'},]*)/g), ...all(yml, /\bu: '?(\/[^\s'},]*)/g)];
  assert.ok(links.length >= 30, `只抓到 ${links.length} 條連結`);
  for (const u of links) {
    const [path, hash] = u.split('#');
    const full = path.startsWith('/') ? path : `/education/software-engineering/${path}`;
    if (hash) assert.ok(/^t-\d\d$/.test(hash) ? read('_data/se_topics/checks.yml').includes(`'${hash.slice(2)}':`) : new RegExp(`^[a-z]:${hash}:`, 'm').test(items), `${u} 沒有這個項目`);
    const ok = urls.has(full) || existsSync(join(ROOT, full, 'index.html')) || (full.startsWith('/technical/') && readdirSync(join(ROOT, '_posts')).some((f) => f.includes(full.split('/')[2])));
    assert.ok(ok, `${u} 找不到頁面`);
  }
  for (const u of all(yml, /\bu: '?(https?:[^\s'},]*)/g)) assert.match(u, /^https:/);
});

test('第 1 題：開關組合算出來的空位，和畫面上的話一樣', () => {
  const m = c.impact, words = { '': 9, wait: 9, remind: 7, 'remind,wait': 2 };
  for (const [k, n] of Object.entries(words)) {
    assert.equal(calc.gap(m, on(...k.split(',').filter(Boolean))), n);
    assert.ok(m.say[k].includes(`空 ${n} 個`) || m.say[k].includes(`空 ${n}`), `「${m.say[k]}」和算出來的 ${n} 不一樣`);
  }
  assert.equal(calc.gap(m, on('remind', 'wait', 'auto')), 2);
  assert.ok(m.say['remind,wait'].includes(`提早說的 ${m.gap - m.forgot} 個位子，補上了 ${m.moved} 個`));
  assert.ok(calc.gap(m, on('remind', 'wait')) <= m.target && calc.gap(m, on('remind')) > m.target);
  assert.equal(all(inc['seats.html'], /assign _o = '([^']+)'/g)[0].split(',').length, m.gap);
  assert.deepEqual(m.rows.filter((r) => r.on).map((r) => r.id), ['wait'], '一開始只打開里長要的那一件');
});

test('第 2 題：便利貼和二十天', () => {
  const seen = c.wall.filter((w) => w.seen).length;
  assert.deepEqual([c.wall.length, seen], [7, 3]);
  assert.ok(c.wall.filter((w) => w.stuck).every((w) => !w.seen), '卡住的地方都在程式看不到的地方，按鈕那句話才成立');
  const base = calc.days(c.days);
  assert.deepEqual([base.sum, base.wait], [20, 14]);
  assert.ok(inc['q2.html'].includes(`${base.sum} 天裡有 ${base.wait} 天在等（斜線的部分），真正動手的只有 ${base.sum - base.wait} 天。`));
  assert.deepEqual([calc.days(c.days, 10).sum, calc.days(c.days, 0).sum, calc.days(c.days, 1, true).sum, calc.days(c.days, 10, true).sum], [17.3, 17, 16, 13.3]);
  assert.match(inc['q2.html'], /快 10 倍，一共 17\.3 天；完全不花時間，一共 17 天。不加快寫程式，只把等開會從 5 天縮成 1 天，一共 16 天/);
  const side = (s) => c.days.filter((d) => d.side === s).reduce((a, d) => a + d.d, 0);
  assert.deepEqual([side('a'), side('code'), side('b')], [9, 3, 8]);
  assert.match(page, /style="--d:9"><b>9 天<\/b>前四題/); assert.match(page, /style="--d:8"><b>8 天<\/b>後四題/);
  for (const m of c.modes) assert.ok(m.say.includes(String(calc.days(c.days, m.x).sum)), `${m.t}：${m.say}`);
  assert.match(yml, /二十天裡，寫程式只占三天。就算不花時間，也要十七天/);
  const out = c.days.filter((d) => d.side !== 'code');
  assert.ok(yml.includes(`這個案子的 ${out.reduce((x, d) => x + d.d, 0)} 天裡有 ${out.filter((d) => d.wait).reduce((x, d) => x + d.d, 0)} 天在等`));
});

test('第 3 題：照重要程度拿會斷在第三步，每步一張走得到底', () => {
  const list = calc.pick(c.story, 'list'), map = calc.pick(c.story, 'map');
  assert.deepEqual([list.got, list.at], [[1, 2, 3, 4, 5, 6], 1]);
  assert.deepEqual([map.got, map.at], [[1, 2, 7, 8, 9, 10], 5]);
  assert.deepEqual(c.story.cards.map((x) => x.p).sort((a, b) => a - b), Array.from({ length: 14 }, (_, i) => i + 1), '重要程度要連號、不重複');
  assert.equal(map.got.length, c.story.take);
  assert.match(inc['q3.html'], /--at:5/);
});

test('第 4 題：八種組合剛好寫滿，三格在半夜發簡訊', () => {
  const cells = c.rules.cells;
  assert.equal(new Set(cells.map((x) => x.c)).size, 8);
  assert.equal(cells.filter((x) => x.say).length, 3);
  const gaps = cells.filter((x) => x.guess);
  assert.equal(gaps.length, 5);
  assert.equal(gaps.filter((x) => x.never).length, 3);
  assert.ok(gaps.filter((x) => x.never).every((x) => x.c[2] === 'n'), '半夜發簡訊的都在晚上那幾格');
  assert.match(inc['q4.html'], /五格裡，三格會在半夜發簡訊；另外兩格，一格等不到回覆活動就開始了，一格跳過排第一的人/);
  // 談完以後：八格都有答案，而且沒有一格違反「絕對不能發生」
  const say = Object.fromEntries(cells.map((x) => [x.c, x.say ?? x.fix]));
  assert.ok(Object.values(say).every(Boolean), '八格都要有答案');
  for (const [k, v] of Object.entries(say)) {
    if (k[2] === 'n') assert.match(v, /早上八點/, `${k} 在晚上，要等到早上八點`);
    if (k[0] === 'n') { assert.match(v, /打電話/, `${k} 不到一天，要打電話`); assert.doesNotMatch(v, /簡訊|24 小時/); }
    else assert.match(v, /24 小時/, `${k} 超過一天，留 24 小時`);
    if (k[0] === 'n') assert.match(v, /沒接到就問下一位/, `${k} 不到一天，等不了回覆`);
    if (k[1] === 'n') assert.match(v, /問第一位要不要剩下的位子/, `${k} 位子不夠，要先問排第一的人要不要剩下的`);
  }
  // 「只多談了兩件事」要成立：把那兩件事套到談過的三格上，就推得出其餘五格
  assert.match(inc['q4.html'], /五格其實只多談了兩件事：晚上空出來的，一律等到早上八點；位子不夠，先問第一位要不要剩下的位子/);
  assert.ok(cells.filter((x) => x.fix).every((x) => x.c[1] === 'n' || x.c[2] === 'n'));
  assert.deepEqual(c.rules.read.map((x) => x.k), ['晚上', '離活動', '位子', '第一位', '問下一位']);
  for (const x of c.rules.read.slice(-2)) assert.ok(Object.values(say).some((v) => v.includes(x.k)), `表上沒有用到「${x.k}」，就不用解釋`);
  assert.deepEqual(all(inc['q4.html'], /data-fill="(\w+)" aria-pressed/g), ['none', 'ai', 'us']);
  assert.equal(cells.filter((x) => x.c[2] === 'n').length, 4);
  assert.match(c.proof.items.find((x) => x.id === 'cells').say, /八格裡有四格在晚上/);
});

test('第 5 題：三種管法的次數，和加了保險以後', () => {
  const h = c.hands, total = h.reduce((a, x) => a + x.n, 0);
  assert.equal(total, 110); assert.match(yml, new RegExp(`寫程式的 AI 一天做 ${total} 個動作`));
  assert.deepEqual(calc.hands(h, 'risk').n, { do: 98, tell: 9, ask: 3 });
  assert.match(inc['q5.html'], /一天只問 3 次，另外 9 次做完說一聲/);
  assert.equal(calc.hands(h, 'risk').blind, 0);
  assert.deepEqual([calc.hands(h, 'ask').n.ask, calc.hands(h, 'free').blind], [110, 3]);
  const safe = new Set(h.map((x, i) => (x.safe ? i : -1)).filter((i) => i >= 0));
  assert.equal(safe.size, 2);
  assert.ok(h.every((x) => !x.safe === !x.then), '加了保險的，要寫出加了以後變成怎樣');
  assert.deepEqual(calc.hands(h, 'risk', safe).n, { do: 98, tell: 11, ask: 1 });
});

test('第 6 題：四件事都要有證據，最少三樣，而且只有一種挑法', () => {
  const m = c.proof, ids = m.items.map((x) => x.id).filter((x) => x !== 'pass');
  const picks = Array.from({ length: 1 << ids.length }, (_, k) => ids.filter((_, i) => k >> i & 1)).filter((p) => p.length <= m.max);
  const full = picks.filter((p) => calc.proof(m, new Set(p)).length === m.claims.length);
  assert.deepEqual(full, [['cells', 'race', 'view']]);
  assert.match(js, /best = \['cells', 'race', 'view'\]/);
  assert.equal(calc.proof(m, on('pass')).length, 0, '「全部通過」的畫面不算任何一件事的證據');
});

test('第 7 題：警報和停止鈕少一樣，三百封都會寄完', () => {
  const s = c.stop, r = (a, b) => calc.sent(s, a, b);
  assert.deepEqual([r(true, true).sent, r(true, false).sent, r(false, true).sent, r(false, false).sent], [50, 300, 300, 300]);
  assert.deepEqual([calc.clock(r(true, true).see), calc.clock(r(true, true).stop), calc.clock(r(true, false).stop), calc.clock(r(false, true).see), calc.clock(s.total / s.rate)], ['8:03', '8:05', '8:48', '11:10', '8:30']);
  assert.match(inc['q7.html'], /8:03 警報響，8:05 停下來。50 個人收到錯的日期，另外 250 個人不會收到/);
  assert.equal(s.total / s.rate, 30); assert.match(inc['q7.html'], /for i in \(1\.\.30\)/);
});

test('第 1 題和第 7 題：空白範本的每一行，頁面上都有填好的範例', () => {
  const tpl = (id) => all(qs.find((q) => q.startsWith(`- id: ${id}\n`)).split('\n  tpl: |\n')[1].split('\n  more:')[0], /^ {4}([^【\s].*?)(?:（[^）]*）)?：$/gm);
  assert.deepEqual(c.launch.map((x) => x.k), tpl('q7'));
  assert.deepEqual(['目標', '誰', '他現在怎麼做', '希望他改成怎麼做', '我們做什麼', '誰會擋住這件事', '最可能猜錯的一步', '多久以後回來看'], tpl('q1'));
  assert.ok(c.impact.more.every((x) => tpl('q1').includes(x.k)) && c.impact.more.length === 4);
});

test('練習：八份各對一題，放行三份、退回五份', () => {
  assert.deepEqual(tries.map((t) => t.match(/^- q: (\S+)/)[1]), ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8']);
  assert.equal(tries.filter((t) => /\n {2}ok: true/.test(t)).length, 3);
  const ans = tries.map((t) => ({ ok: /\n {2}ok: true/.test(t) }));
  assert.deepEqual(calc.score(ans.map((a) => ({ ...a, v: true }))), { right: 3, let: 5, held: 0 });
  assert.deepEqual(calc.score(ans.map((a) => ({ ...a, v: a.ok }))), { right: 8, let: 0, held: 0 });
  for (const t of tries) assert.ok(t.match(/\n {2}why: (.+)/)[1].length > 20);
});

test('交給 AI 的那張紙，和前四題的答案對得上', () => {
  const b = part('brief'), six = calc.pick(c.story, 'map').got.length;
  assert.match(b, new RegExp(`從 ${c.impact.gap} 個降到 ${c.impact.target} 個以下`));
  assert.equal(six, 6); assert.match(b, /六張卡片/);
  for (const f of [b, JSON.stringify(c)]) assert.match(f, /三天前早上傳簡訊/, '要留 24 小時給候補的人，提醒就得早一點寄');
  for (const n of c.rules.never) assert.ok(b.includes(n), `那張紙漏了「${n}」`);
  assert.match(b, /八格決策表/);
  assert.match(inc['brief.html'], /for x in cs\.rules\.cells[\s\S]*x\.say \| default: x\.fix/, '複製的時候要附上談完的八格');
  assert.match(inc['brief.html'], /for x in cs\.rules\.read/, '複製的時候要附上這張表怎麼讀');
});

test('頁面：樣式版本一致、閱讀時間照字數算、沒有不該出現的字', () => {
  const ver = all(page, /assign ver = '([^']+)'/g)[0];
  assert.equal(ver, all(read('_layouts/se-topic.html'), /assign ver = '([^']+)'/g)[0], '共用樣式的版本號要和主題頁一起換');
  assert.ok(page.match(/^description: (.+)$/m)[1].length <= 80);
  const text = [yml.replace(/^#.*$/gm, '').replace(/ {2}tpl: \|\n(?: {4}.*\n|\n)+/g, ''), JSON.stringify(c), ...Object.values(inc), page.replace(/^keywords: .*$/m, '')].join('\n');
  const han = (yml.replace(/^#.*$/gm, '').replace(/ {2}tpl: \|\n(?: {4}.*\n|\n)+/g, '').match(/[\u4e00-\u9fff]/g) ?? []).length + (JSON.stringify(c).match(/[\u4e00-\u9fff]/g) ?? []).length;
  const min = +page.match(/照順序讀完大約 (\d+) 分鐘/)[1];
  assert.ok(Math.abs(min - han / 400) <= 4, `寫 ${min} 分鐘，照字數算是 ${(han / 400).toFixed(1)} 分鐘`);
  assert.doesNotMatch(text, /待補|整理中|TODO|真實世界資產|SI 時代/);
  assert.deepEqual(text.match(/[\u4e00-\u9fff][,;?!](?=[\u4e00-\u9fff])/g) ?? [], [], '中文之間要用全形標點');
  assert.match(page.replace(/<\/?span[^>]*>/g, ''), /<h1>超級智慧時代的軟體工程<small>/, '主標題（站主 2026-12-24 指定）');
});

test('有人動手、複製、做完練習，都會記一次', () => {
  assert.match(js, /'se_topic_play', k/); assert.match(js, /'se_topic_copy', \{ brA: 'brief', brE: 'brief_blank' \}/); assert.match(js, /'se_topic_play', 'try', \{ right: r\.right \}/);
  assert.match(js, /topic: 'after_ai'/);
});

test('入口都接上了', () => {
  const head = read('_includes/header.html');
  assert.equal(head.split(`'${URL_}'`).length - 1, 2, '導覽列和總覽面板各一條');
  const sub = head.slice(head.indexOf('<span>軟體工程學習分享</span>')); assert.ok(sub.slice(0, sub.indexOf('</ul>')).includes(`'${URL_}'`), '導覽列要放在「軟體工程學習分享」下面一層');
  assert.match(page, /^redirect_from:\n  - \/education\/after-ai\/$/m, '舊網址要轉過來');
  for (const f of ['education/index.html', 'education/ai/index.html', 'education/software-engineering/index.html', '_includes/se-lib/more.html', '_layouts/se-topic.html', '_layouts/se-item.html']) { assert.ok(read(f).includes(URL_), `${f} 沒有連到這一頁`); assert.ok(!read(f).includes('/education/after-ai/'), `${f} 還連到舊網址`); }
  assert.ok(read('llms.txt').includes(`(https://swanky.github.io${URL_}): ${page.match(/^description: (.+)$/m)[1]}`));
  for (const f of ['og.jpg', 'map.webp']) assert.ok(existsSync(join(ROOT, 'assets/img/after-ai', f)));
});

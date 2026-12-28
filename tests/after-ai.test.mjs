// 「超級智慧時代的軟體工程」（/education/software-engineering/superintelligence/）：總覽一頁加八課。頁面上寫出來的數字都由 calc 重算一次，用到的連結、圖示、範例都要存在
// 八課的道理、做法和小測驗在 _data/after_ai/lessons.json，題目和範本在 page.yml，案子的數據在 case.json；npm test 不裝套件，yml 用規則直接抓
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
const files = (dir) => Object.fromEntries(readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.html')).map((f) => [f, read(`${dir}/${f}`)]));
const inc = files('_includes/after-ai'), th = files('_includes/after-ai/th'), how = files('_includes/after-ai/how');
const les = JSON.parse(read('_data/after_ai/lessons.json')), layout = read('_layouts/si-lesson.html');
const lesson = Object.fromEntries(les.lessons.map((x) => [x.slug, read(`${URL_.slice(1)}${x.slug}/index.html`)]));
const fm = (s, k) => s.match(new RegExp(`^${k}: (.+)$`, 'm'))?.[1];
const han = (s) => (s.match(/[\u4e00-\u9fff]/g) ?? []).length;
const js = read('assets/js/after-ai.js');
const on = (...x) => new Set(x);

test('八題各有完整的內容，前四題在交給 AI 之前、後四題在之後', () => {
  assert.deepEqual(qs.map((q) => q.match(/id: (\S+)/)[1]), ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8']);
  assert.deepEqual(qs.map((q) => q.match(/\n {2}side: (\S+)/)[1]), ['a', 'a', 'a', 'a', 'b', 'b', 'b', 'b']);
  const icons = new Set(all(read('assets/img/se-topic/icons.svg'), /<symbol id="([^"]+)"/g));
  for (const q of qs) {
    const id = q.match(/id: (\S+)/)[1], { slug } = les.lessons.find((x) => x.id === id);
    for (const k of ['t', 'en', 'alt', 'w', 's', 'd', 'how', 'icon', 'h', 'a', 'fig', 'ai', 'me', 'real', 'old', 'tpl', 'more']) assert.match(q, new RegExp(`\\n {2}${k}:`), `${id} 少了 ${k}`);
    assert.ok(icons.has(q.match(/icon: (\S+)/)[1]), `${id} 的圖示不存在`);
    assert.ok(inc[`${id}.html`], `${id} 沒有互動圖`);
    /* 站主 2026-12-24：「整區新加入的圖示我覺得看不出有我個人品牌的風格，其他區都有我的CloneX 17152與史旺姬」 */
    for (const f of [`fig-${slug}.webp`, `fig-${slug}-s.webp`, `og-${slug}.jpg`]) assert.ok(existsSync(join(ROOT, 'assets/img/after-ai', f)), `${id} 少了 ${f}，做法在 tools/se-covers/README.md`);
    const fig = readFileSync(join(ROOT, `assets/img/after-ai/fig-${slug}.webp`)); assert.equal(+q.match(/\n {2}w: (\d+)/)[1], 1 + fig.readUIntLE(24, 3), `${id} 的 w 和 fig-${slug}.webp 的寬不一樣`);
    const alt = q.match(/\n {2}alt: (.+)/)[1]; assert.ok(alt.includes('史旺基的化身') && alt.includes('史旺姬'), `${id} 的首圖要兩個人都在，說明也要寫到`);
  }
  for (const [f, s] of [...Object.entries(inc), ...Object.entries(th), ...Object.entries(how), ['index.html', page], ['si-lesson.html', layout]]) for (const n of all(s, /(?:ic|fl)\.html (?:i=\d )?n="([a-z0-9-]+)"/g)) assert.ok(icons.has(n), `${f} 用了不存在的圖示 ${n}`);
  for (const x of c.env) assert.ok(icons.has(x.i), `${x.t} 的圖示 ${x.i} 不存在`);
  for (const n of ['door-open', 'megaphone', 'hand']) assert.ok(icons.has(n) && inc['q5.html'].includes(n));
});

/* 站主 2026-12-24：「目前的內容我沒有感覺有在教學，理論都沒有說明到就直接舉例子了」。原本八題的第一樣東西都是案子的圖，講概念的文字 0 段；下面五條把順序和內容都固定下來 */
test('每一課先教道理：三個都有定義、為什麼、換成 AI、不適用的時候、一句話、出處和一張圖', () => {
  assert.deepEqual(les.lessons.map((x) => x.id), qs.map((q) => q.match(/id: (\S+)/)[1]));
  for (const x of les.lessons) {
    assert.equal(x.cs.length, 3, `${x.id} 要剛好三個道理`); assert.equal(x.can.length, 3); assert.match(x.link, /①.+②.+③/, `${x.id} 要說三個道理各管什麼`);
    assert.ok(x.back.q && x.back.a.length === 3 && x.back.a.every((a) => han(a) >= 15), `${x.id} 走完案子，要回頭連到三個道理`);
    x.cs.forEach((c, i) => {
      const at = `${x.id} 的第 ${i + 1} 個道理`;
      for (const k of ['t', 's', 'en', 'def', 'ai', 'limit', 'one']) assert.ok(c[k]?.trim(), `${at}少了 ${k}`);
      assert.ok(han(c.def) >= 15 && han(c.def) <= 70, `${at}：定義要一兩句講完（現在 ${han(c.def)} 個字）`);
      assert.equal(c.why.length, 2, `${at}：為什麼成立，要兩段`); assert.ok(c.why.join('').length >= 90, `${at}：為什麼成立，講得太短`);
      assert.ok(c.deep.length >= 1 && c.src.length >= 1, `${at}要有往深一層和出處`);
      assert.ok(th[`${x.id}${'abc'[i]}.html`], `${at}沒有圖`);
    });
  }
  assert.equal(les.pr.rows.length, 3);
  for (const r of les.pr.rows) { for (const k of ['t', 'en', 'def', 'so', 'limit']) assert.ok(r[k]?.trim(), `總覽的道理 ${r.id} 少了 ${k}`); assert.ok(r.why.length === 2 && r.src.length && th[`${r.id}.html`]); }
  assert.equal(Object.keys(th).length, 27, '_includes/after-ai/th/ 是 24 張加總覽的 3 張，沒有用到的要刪');
});

test('順序固定：先猜一題、道理、做法、案子、回頭看道理、小測驗、帶走，道理排在例子前面', () => {
  const at = ['{{ L.ask }}', 'id="gs"', 'class="can"', 'id="ideas"', 'c.def', 'c.why', 'c.limit', 'id="method"', 'L.way.eg', 'include {{ howf }}', 'id="case"', 'after-ai/cast.html', 'include {{ figf }}', 'L.back.a', 'id="quiz"', 'id="take"', 'L.today'].map((x) => [x, layout.indexOf(x)]);
  for (const [x, i] of at) assert.ok(i > 0, `版型裡找不到 ${x}`);
  assert.deepEqual(at.map((x) => x[0]), [...at].sort((a, b) => a[1] - b[1]).map((x) => x[0]));
  const home = ['id="map"', 'class="who"', 'class="sup"', 'id="why"', 'id="story"', 'after-ai/cast.html', 'id="lessons"', 'after-ai/try.html'].map((x) => page.indexOf(x));
  assert.ok(home.every((i) => i > 0)); assert.deepEqual(home, [...home].sort((a, b) => a - b), '總覽：全貌、從哪裡開始、超級智慧是什麼、為什麼是這八個問題、案子的前情、課表、練習');
});

test('做法的每一步都說得出用到哪個道理，每個道理都有步驟和一題小測驗', () => {
  for (const x of les.lessons) {
    const { frame, steps } = x.way; assert.equal(frame.length, 4); assert.ok(steps.length >= 3 && steps.length <= 4);
    for (const s of steps) assert.ok(s.by.length && s.by.every((n) => n >= 1 && n <= 3), `${x.id}「${s.t}」沒有寫是哪個道理`);
    assert.deepEqual([...new Set(steps.flatMap((s) => s.by))].sort(), [1, 2, 3], `${x.id} 有道理沒有用在步驟裡`);
    if (/\d{4} 年/.test(x.way.from)) assert.ok(x.way.src?.length, `${x.id} 的做法寫了哪一年，要附出處`);
    assert.deepEqual(x.quiz.map((q) => q.by), [1, 2, 3], `${x.id} 的三題要各考一個道理`);
    for (const q of x.quiz) { assert.equal(new Set(q.o).size, 3); assert.ok(q.o[q.a] && q.w.length >= 25, `${x.id}「${q.q}」要有正確答案和理由`); }
  }
  const spot = [0, 1, 2].map((n) => les.lessons.flatMap((x) => x.quiz).filter((q) => q.a === n).length);
  assert.ok(Math.min(...spot) >= 6, `正確答案集中在同一個位置：${spot}`);
});

/* 2026-12-27 請 Codex 扮懂資訊的高二生試讀：道理大多看懂了，卡在「做法只有框和字，沒看過實際做一次」和「不知道誰是誰、在講誰的什麼事」。下面兩條把補上的東西固定下來 */
test('每一課開頭先發生一件事、猜一題；做法真的做一次給人看；最後有一件今天就能試的事', () => {
  assert.equal(Object.keys(how).length, 8);
  for (const x of les.lessons) {
    for (const k of ['ask', 'hook', 'set', 'today']) assert.ok(x[k]?.trim(), `${x.id} 少了 ${k}`); assert.ok(han(x.ask) >= 30 && han(x.ask) <= 95, `${x.id} 的開頭 ${han(x.ask)} 個字：手機第一個畫面要看得到猜題`);
    const g = x.guess; assert.equal(new Set(g.o).size, 3); assert.ok(g.q && g.o[g.a] && g.w.length >= 25, `${x.id} 的猜題要有答案和理由`); assert.ok(x.way.eg, `${x.id} 的做法沒有說拿什麼當例子`);
    const s = how[`${x.id}.html`]; for (let i = 1; i <= x.way.steps.length; i += 1) assert.match(s, new RegExp(`when ${i}\\b`), `${x.id} 的第 ${i} 步沒有圖`);
    assert.deepEqual([...new Set(all(s, /fl\.html i=(\d)/g))].sort(), ['0', '1', '2', '3'], `${x.id} 的四個欄位都要出現在圖裡`);
  }
  assert.ok(new Set(les.lessons.map((x) => x.guess.a)).size === 3, '猜題的答案不要都在同一個位置');
});

test('案子裡的人和那天的事：六個人都有圖，數字和別的地方一樣，總覽和每一課都看得到', () => {
  const { who, day } = c.cast; assert.deepEqual(who.map((w) => w.id), ['you', 'ai', 'chief', 'clerk', 'wang', 'chen']); assert.equal(day.length, 4);
  for (const w of who.slice(0, 5)) assert.ok(inc['who.html'].includes(`'${w.id}'`), `${w.n} 沒有圖`);
  const at = inc['cast.html']; for (let i = 1; i <= 4; i += 1) assert.match(at, new RegExp(`when ${i}\\b`)); assert.ok(day[0].t.includes('名額 30 個') && day[3].t.includes(`沒來的有 ${c.impact.gap} 個人`));
  assert.deepEqual(c.story.whos.length, c.story.steps.length); for (const w of c.story.whos.flatMap((x) => x.split('、'))) assert.ok(who.some((x) => x.n === w), `「${w}」沒有介紹過`);
});

test('道理裡寫出來的數字，重算一次都一樣', () => {
  const c_ = Object.fromEntries(les.lessons.map((x) => [x.id, x])), text = (id, i) => JSON.stringify(c_[id].cs[i]);
  const p1 = JSON.stringify(les.pr.rows[0]), code = c.days.find((d) => d.side === 'code').d, sum = calc.days(c.days).sum;
  assert.ok(p1.includes(`${sum} 天裡寫程式只占 ${code} 天，所以寫得再快，也還要 ${calc.days(c.days, 0).sum} 天`)); assert.ok(p1.includes('把拉桿拉到 80%：就算寫程式完全不花時間，最多也只快 5 倍')); assert.equal(calc.speedup(0.8), 5); assert.match(th['p1.html'], /<input[^>]*type="range"[^>]*max="(8\d|9\d|100)"/, '拉桿拉得到 80%');
  const rest = sum - code; assert.deepEqual([rest / sum * 100, Math.round(rest / calc.days(c.days, 10).sum * 100)], [85, 98]); assert.ok(p1.includes('從八成五變成九成八')); assert.match(th['p1.html'], new RegExp(`${sum} 天的事，還要 ${rest} 天`));
  assert.equal(calc.speedup(code / sum), 1.18); assert.match(th['p1.html'], new RegExp(`value="${code / sum * 100}"`)); assert.match(th['p1.html'], />1\.18<\/em>/);
  assert.ok(text('q1', 1).includes('0.7 × 0.7 ＝ 0.49') && text('q1', 1).includes('大約 70 次他真的會提早還；這 70 次裡，又只有七成讓排隊的人少等，剩下 49 次')); assert.equal(Math.round(0.7 * 0.7 * 100), 49); assert.ok(c_.q1.quiz[1].w.includes('0.8 × 0.8 ＝ 0.64') && c_.q1.quiz[1].o[c_.q1.quiz[1].a].startsWith('六成四')); assert.equal(Math.round(0.8 * 0.8 * 100), 64); assert.equal(Math.round((1 - 0.2 * 0.2) * 100), 96, '錯的選項「九成六」是至少猜對一個');
  assert.deepEqual(['g', 'f', 'r'].map((k) => all(th['q1b.html'], /kinds = '([^']+)'/g)[0].split(',').filter((x) => x === k).length), [3, 3, 3]);
  const lane = (k) => all(th['q2a.html'], new RegExp(`assign ${k} = '([^']+)'`, 'g'))[0].split(',');
  assert.deepEqual([lane('paper').length, lane('real').length], [3, 8]); assert.deepEqual(lane('real').filter((x) => !x.startsWith('+')), lane('paper'), '實際八步裡，有三步和紙上一樣'); assert.match(th['q2a.html'], /<small>3 步<\/small>[\s\S]*<small>8 步<\/small>/);
  const know = all(th['q2b.html'], /ks = '([^']+)'/g)[0].split(',').map((k) => k.split('|')[1]); assert.deepEqual([know.length, know.filter((k) => k === '系統').length], [12, 3]); assert.match(th['q2b.html'], /AI 讀得到的：3 塊[\s\S]*只在人的腦袋裡：9 塊/);
  assert.ok(text('q2', 2).includes('桌上有 12 份，每週改完 3 份。你剛交，排第 12 個，每週往前走 3 個，第 4 週才輪到你') && text('q2', 2).includes('一週五天改完 3 份，真正花在你那份上的不到兩天')); assert.equal(calc.wait(12, 3), 4); assert.ok(5 / 3 < 2, '一週五天改完 3 份，每份動手不到兩天'); { const pile = [12, 9, 6, 3], avg = pile.reduce((a, b) => a + b) / pile.length; assert.ok(text('q2', 2).includes(`${pile.join('、')}，平均 ${avg} 份，${avg} ÷ 3 ＝ ${avg / 3} 週，不是 4 週`)); }; assert.equal([1, 2, 3, 4].reduce((a, w) => a + w * 3, 0) / 12, 2.5); assert.match(th['q2c.html'], />12 ÷ 3 ＝ 4<[\s\S]*平均一件要 4 週才做完/);
  assert.ok(c_.q2.quiz[2].w.includes('6 ÷ 3 ＝ 2')); assert.equal(calc.wait(6, 3), 2); assert.match(c_.q2.quiz[2].o[c_.q2.quiz[2].a], /降到 6 件/);
  assert.ok(text('q4', 1).includes(`2 × 2 × 2 ＝ ${calc.combos(3)} 種，五個 ${calc.combos(5)} 種，十個 ${calc.combos(10).toLocaleString('en-US')} 種`) && text('q4', 1).includes(`3 × 2 × 5 ＝ ${3 * 2 * 5} 種`));
  assert.equal(c_.q4.quiz[1].o[c_.q4.quiz[1].a], `${calc.combos(5)} 種`); assert.match(th['q4b.html'], new RegExp(`>${calc.combos(3)}</b>種情況`));
  assert.ok(text('q5', 2).includes('一百次裡有 93 次')); assert.match(th['q5c.html'], /if i > 93/); assert.equal(all(th['q5b.html'], /lv = '([^']+)'/g)[0].split(',').length, 9);
  const p = (n) => 1 - 0.05 ** (1 / n); assert.ok(Math.abs(p(100) - 0.03) < 0.001 && Math.abs(p(3000) - 0.001) < 0.00001); assert.ok(text('q6', 1).includes('0.97 連乘 100 次，大約只有 5%；出錯率要是比 3% 還高，機會就更小。所以試 100 次沒事，只能說出錯率大概不超過 3%；想壓到千分之一，要連續 3,000 次沒事')); assert.equal(Math.round(0.97 ** 100 * 100), 5);
  // Knight、Leveson 1986 論文表 1：27 份程式各跑一百萬次，各自錯了幾次
  const fail = [2, 0, 2297, 0, 0, 1149, 71, 323, 53, 0, 554, 427, 4, 1368, 0, 62, 269, 115, 264, 936, 92, 9656, 80, 260, 97, 883, 0].map((x) => x / 1e6), none = fail.reduce((a, x) => a * (1 - x), 1), both = 1e6 * (1 - none - fail.reduce((a, x) => a + none * x / (1 - x), 0));
  assert.equal(fail.length, 27); assert.equal(Math.round(both), 127); assert.ok(1255 / both > 9.5 && 1255 / both < 10); assert.ok(text('q6', 2).includes('大約是 127 道；實際是 1,255 道，將近十倍')); assert.equal(fail.filter((x) => x < 0.001).length, 23);
  assert.match(th['q7a.html'], /自己就少了 60 通[\s\S]*一共少了 120 通[\s\S]*功勞是 60 通/); assert.equal((300 - 180) - (300 - 240), 60); assert.equal((300 - 180) / 300, 0.4, '課一開始說的「少了四成」'); for (const [n, y] of [[300, 50], [240, 86], [180, 122]]) assert.equal(230 - 0.6 * n, y);
  const luck = (a, b) => { const n = a + b; let p = 0.5 ** n * 1, s = 0; for (let k = 0; k <= n; k += 1) { if (k >= a) s += p; p *= (n - k) / (k + 1); } return 2 * s; }; assert.ok(luck(24, 18) > 0.4 && luck(24, 18) < 0.5 && luck(240, 180) < 0.01, `碰巧的機會：${luck(24, 18)}、${luck(240, 180)}`); assert.match(th['q7a.html'], /42 通電話，一條是一通，每一通都丟銅板[\s\S]*for i in \(1\.\.42\)/); assert.match(js, /far \+= gap >= 6/, '丟銅板數的，就是往深一層寫的「差到 6 通以上」'); assert.ok(text('q7', 0).includes('四成多') && text('q7', 0).includes('不到百分之一'));
  assert.ok(c_.q7.quiz[0].w.includes('60 − 40 ＝ 20') && c_.q7.quiz[0].o[c_.q7.quiz[0].a] === '20 個');
  assert.match(th['q7b.html'], /開放 30 個名額[\s\S]*if i > 21[\s\S]*空位 9 個<\/b>來了 21 個人[\s\S]*只開放 10 個名額[\s\S]*if i > 10[\s\S]*elsif i > 7[\s\S]*空位 3 個，達標！<\/b>只來了 7 個人/); assert.equal(30 - 21, c.impact.gap); assert.equal(c.impact.gap / 30, 3 / 10, '兩邊一樣有三成沒來'); assert.ok(3 <= c.impact.target && 7 < 21); assert.ok(text('q7', 1).includes('從 30 個砍成 10 個：一樣有三成的人沒來，空位剩 3 個，達標了；來的人卻從 21 個掉到 7 個'));
  assert.deepEqual([calc.harm(10, 60, 30), calc.harm(10, 3, 2), calc.harm(10, 5, 10)], [900, 50, 150]); assert.match(th['q7c.html'], /<b>900<\/b>[\s\S]*<b>50<\/b>/); assert.deepEqual([calc.harm(10, 5, 2), calc.harm(10, 2, 10), calc.harm(8, 5, 10)], [70, 120, 120]); assert.ok(c_.q7.quiz[2].w.includes('10 ×（5 ＋ 10）＝ 150') && c_.q7.quiz[2].w.includes('剩 70 封；發現得快、寄慢一點，都還有 120 封') && c_.q7.quiz[2].o[c_.q7.quiz[2].a].startsWith('停下來'));
  for (const [v, y] of [[81, 46], [54, 154], [42, 202], [75, 70], [68, 98], [56, 146]]) { assert.equal(250 - (v - 30) * 4, y); assert.ok(th['q8c.html'].includes(`>${v}%</text>`) && new RegExp(`cy="${y}"`).test(th['q8c.html']), `第 8 課的圖，${v}% 畫錯高度`); }
  assert.ok(text('q8', 2).includes('寫過的記得 56%，重讀的剩 42%')); assert.match(th['q8c.html'], new RegExp(`多記得 ${56 - 42} 個百分點`));
});

test('八課各有一頁，題目、課號和總覽對得上', () => {
  assert.deepEqual(readdirSync(join(ROOT, URL_)).filter((f) => f !== 'index.html').sort(), les.lessons.map((x) => x.slug).sort());
  les.lessons.forEach((x, i) => {
    const s = lesson[x.slug];
    assert.equal(fm(s, 'layout'), 'si-lesson'); assert.equal(fm(s, 'q'), x.id); assert.equal(fm(s, 'permalink'), `${URL_}${x.slug}/`);
    assert.equal(fm(s, 'title'), qs[i].match(/\n {2}t: (.+)/)[1].replaceAll('｜', ''), `${x.slug} 的標題要和總覽的課名一樣`);
    assert.ok(fm(s, 'description').length <= 80 && fm(s, 'seo_title').length <= 40); assert.equal(fm(s, 'crumb').replaceAll('"', ''), `第 ${i + 1} 課：${fm(s, 'title')}`, `${x.slug} 麵包屑最後一層要帶課號`);
    assert.ok(read('llms.txt').includes(`[第 ${i + 1} 課：${fm(s, 'title')}](https://swanky.github.io${URL_}${x.slug}/): ${fm(s, 'description')}`), `llms.txt 少了第 ${i + 1} 課，或說明不一樣`);
    const q = qs[i].replace(/ {2}tpl: \|\n(?: {4}.*\n|\n)+/g, ''), min = (han(JSON.stringify(x)) + han(q) + han(inc[`${x.id}.html`]) + han(how[`${x.id}.html`])) / 400;
    assert.ok(min > 4 && min < 9, `${x.slug} 光讀字要 ${min.toFixed(1)} 分鐘，加上動手和小測驗，總覽寫一課大約 10 到 15 分鐘`);
  });
  assert.match(page, /一課大約 10 到 15 分鐘/);
});

test('站內連結都有對應的頁面和項目', () => {
  const items = read('_data/se_topics/items.yml');
  const extra = JSON.parse(read('_data/se_library/index.json'));
  const urls = new Set(Object.values(extra).flat().map((r) => r.u));
  const src = [...les.sup.src, ...les.pr.rows.flatMap((r) => r.src), ...les.lessons.flatMap((x) => [...x.cs.flatMap((c) => c.src), ...(x.way.src ?? [])])];
  for (const s of src) assert.ok(s.t && (/^https:\/\//.test(s.u) || !s.u.includes(':')), `出處「${s.t}」的網址不對`);
  const links = [...all(yml, /\bu: '?([a-z][a-z-]+\/[^\s'},]*)/g), ...all(yml, /\bu: '?(\/[^\s'},]*)/g), ...src.map((s) => s.u).filter((u) => !u.startsWith('https:'))];
  assert.ok(links.length >= 30, `只抓到 ${links.length} 條連結`);
  for (const u of links) {
    const [path, hash] = u.split('#');
    const full = path.startsWith('/') ? path : `/education/software-engineering/${path}`;
    if (hash) assert.ok(/^t-\d\d$/.test(hash) ? read('_data/se_topics/checks.yml').includes(`'${hash.slice(2)}':`) : new RegExp(`^[a-z]:${hash}:`, 'm').test(items), `${u} 沒有這個項目`);
    const ok = urls.has(full) || ['index.html', 'index.md'].some((f) => existsSync(join(ROOT, full, f))) || (full.startsWith('/technical/') && readdirSync(join(ROOT, '_posts')).some((f) => f.includes(full.split('/')[2])));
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
  assert.match(page, /style="--d:9"><b>9 天<\/b>寫程式之前/); assert.match(page, /style="--d:8"><b>8 天<\/b>寫完以後/);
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
  assert.deepEqual([[], [4], [1, 2, 7], [1, 2, 7, 8, 9], [1, 2, 7, 8, 9, 10], [1, 2, 7, 8, 9, 11], [2, 7, 8, 9, 10], [3, 4, 12, 13, 14, 11], [1, 2, 12, 8, 9, 10]].map((g) => calc.reach(c.story, g)), [-1, -1, 2, 4, 5, 5, -1, -1, 1], '自己拿：每一步要拿到少了它就走不下去的那張');
  for (const s of c.story.steps.keys()) assert.equal(Math.min(...c.story.cards.filter((x) => x.s === s).map((x) => x.p)), c.story.cards.find((x) => x.s === s && x.must).p, `第 ${s + 1} 步最重要的那張，要是少了它就走不下去的那張`);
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
    assert.match(v, k[2] === 'n' ? /^等到早上八點，十分鐘內/ : /^十分鐘內/, `${k} 要寫上期限（道理③），晚上的等到早上八點`);
    if (k[0] === 'n') { assert.match(v, /打電話/, `${k} 不到一天，要打電話`); assert.doesNotMatch(v, /簡訊|24 小時/); }
    else assert.match(v, /24 小時/, `${k} 超過一天，留 24 小時`);
    if (k[0] === 'n') assert.match(v, /沒接到就問下一位/, `${k} 不到一天，等不了回覆`);
    if (k[1] === 'n') assert.match(v, /問第一位要不要剩下的位子/, `${k} 位子不夠，要先問排第一的人要不要剩下的`);
  }
  // 「只多談了兩件事」要成立：把那兩件事套到談過的三格上，就推得出其餘五格
  assert.match(inc['q4.html'], /五格其實只多談了兩件事：晚上空出來的，一律等到早上八點；位子不夠，先問第一位要不要剩下的位子/);
  assert.ok(cells.filter((x) => x.fix).every((x) => x.c[1] === 'n' || x.c[2] === 'n'));
  assert.equal(2 ** c.rules.examples.length, cells.length, '一個例子問出一個條件，三個條件就是八格');
  assert.deepEqual(c.rules.read.map((x) => x.k), ['晚上', '離活動', '位子', '第一位', '問下一位']);
  for (const x of c.rules.read.slice(-2)) assert.ok(Object.values(say).some((v) => v.includes(x.k)), `表上沒有用到「${x.k}」，就不用解釋`);
  assert.deepEqual(all(inc['q4.html'], /data-fill="(\w+)" aria-pressed/g), ['none', 'ai', 'us']);
  assert.equal(cells.filter((x) => x.c[2] === 'n').length, 4);
  assert.match(c.proof.items.find((x) => x.id === 'cells').say, /八格裡有四格在晚上/);
});

test('後來加的四段：王伯伯按下取消以後、那兩分鐘、前後各四場的空位、24 改成 6', () => {
  const f = c.filled.map((x) => x.at); assert.deepEqual([f[1], f[3]], ['前一天下午三點', '當天早上十點'], '和第 4 課的例子同一個時間'); assert.equal(f[2], '十分鐘內', '不到一天、白天：十分鐘內打電話'); assert.match(inc['q1.html'], /cs\.filled/);
  const st = c.stop, mail = (s) => +s.d.match(/寄出 (\d+) 封/)[1], [a, b, d] = c.phones; assert.equal(a.at, calc.clock(st.alarm.on)); assert.equal(d.at, calc.clock(st.alarm.on + st.button.on));
  assert.ok(a.say.includes(`寄出 ${st.rate * st.alarm.on} 封`)); assert.equal(mail(b), st.rate * 4); assert.equal(mail(d), calc.harm(st.rate, st.alarm.on, st.button.on)); assert.ok(d.d.includes(`留著 ${st.total - mail(d)} 封`)); assert.ok(c.launch.some((x) => x.v.includes(`「${b.b}」`)), '停止的按鈕，上線前那張表寫的是同一顆');
  const e = c.eight, avg = (l) => l.reduce((s, x) => s + x.e, 0) / l.length, say = e.say.join(''), low = Math.min(...e.before.map((x) => x.e)); assert.deepEqual([e.before.length, e.after.length], [4, 4]);
  assert.deepEqual([avg(e.before), avg(e.after)], [8.5, 3]); assert.ok(say.includes('平均從 8.5 個降到 3 個，少了 5.5 個') && say.includes(`最好的那一場（${low} 個）`)); assert.ok(e.after.every((x) => x.e < low)); assert.ok(avg(e.after) <= c.impact.target, '第 1 課的目標是最多空 3 個');
  assert.deepEqual([e.before, e.after].map((l) => l.find((x) => x.w === '雨').e), [10, 4]); assert.ok(say.includes('從 10 個變成 4 個')); assert.match(les.lessons[6].ask, /9 個.*2 個|2 個/); assert.equal(e.after[0].e, 2, '開頭那一場'); assert.equal(e.before[3].e, c.impact.gap, '上一場就是空 9 個的那一場'); assert.equal(e.before[3].e - e.after[0].e, 7, '里長看到的那 7 個');
  assert.ok(les.lessons[6].back.a.some((x) => x.includes('平均從 8.5 個降到 3 個')));
  assert.deepEqual(c.six.map((x) => [!!x.na, !!x.nb]), [[false, false], [true, false], [true, true]]); assert.deepEqual(c.six.map((x) => x.r.includes('打電話')), [true, true, false]); assert.equal(14 + 6, 20, '下午兩點傳出去，給六小時，就是晚上八點'); assert.ok(c.six[2].ok && c.six[2].r.includes('晚上八點以前'));
});

test('總覽：三種讀者的入口連得到常見問題', () => {
  const k = all(part('about'), /\n    k: (\w+)/g), used = all(yml, /\{k: (\w+), t:/g); assert.deepEqual(k, ['job', 'learn', 'spot']); assert.deepEqual([...used].sort(), [...k].sort());
  assert.match(inc['about.html'], /id="faq-\{\{ f\.k \}\}"/); assert.match(page, /href="#faq-\{\{ f\.k \}\}"/); assert.match(js, /about\(\) \{/);
  assert.ok(les.lessons.every((x) => !/還是空 9|響了。|沒地方取消。/.test(x.hook)), '課表的一句話不能先說出猜題的答案');
});

test('題目裡寫的時間，算回去要落在它說的那一格；練接手要等四場看完', () => {
  const left = +c.talk.q.match(/只剩 (\d+) 小時/)[1], at = (((10 - left) % 24) + 24) % 24; // 活動早上十點開場
  assert.equal(at, 14); assert.match(c.talk.q, /前一天下午兩點/);
  assert.ok(left < 24 && at >= 8 && at < 22, '不到一天、白天，才是打電話的那一格；晚上要等到早上八點');
  assert.ok(c.talk.rows.some((r) => r.t.includes(`${left} 小時等不了 24 小時`)));
  assert.match(c.rules.examples[0].t, /前一天下午三點/, '離開場 19 小時：不到一天、白天');
  const when = (s) => { const [, d, h, m] = s.match(/^星期(.) (\d+):(\d\d)$/); return '一二三四五六天'.indexOf(d) * 24 + +h + m / 60; }, [a, b, d, h, e] = c.rules.run.map((x) => when(x.at));
  assert.ok(a % 24 >= 22 && b % 24 === 8, '第一格是晚上，等到早上八點'); assert.equal(e - b, 26); assert.ok(c.rules.run[1].d.includes('還有 26 小時')); assert.equal(d - b, 24); assert.equal(e - d, 2); assert.ok(c.rules.run[2].d.includes('只剩兩小時')); assert.ok(h > d && h < e, '電話在開場以前打通'); assert.match(c.rules.run[3].d, /加進名單/);
  assert.match(c.drill, /先辦四場，比過空位有沒有變少；有了結論，之後每四場留一場不開網站/); assert.ok(c.launch.some((x) => x.v.includes('辦完四場再下結論')));
  assert.deepEqual(c.rules.examples.map((x) => !!x.open), [false, true, false], '三個例子裡，只有林太太那個還沒談完'); assert.ok(c.rules.examples[2].r.includes('早上八點再傳'));
  assert.ok(c.story.cards.find((x) => x.p === 2).t.includes('額滿就排進候補') && part('brief').includes('（額滿就排進候補）'), '通知候補第一位以前，要先有人排進候補');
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
  assert.deepEqual(c.log.map((x) => x.g), ['do', 'do', 'do', 'do', 'do', 'ask'], '改一個按鈕的六個動作：只有傳簡訊要先問'); assert.match(inc['q5.html'], new RegExp(`一天下來是 ${total} 個`));
});

test('第 6 題：四件事要有證據，最少三樣，而且只有一種挑法；第五件要請人試', () => {
  const m = c.proof, ids = m.items.map((x) => x.id).filter((x) => x !== 'pass');
  const picks = Array.from({ length: 1 << ids.length }, (_, k) => ids.filter((_, i) => k >> i & 1)).filter((p) => p.length <= m.max);
  const full = picks.filter((p) => calc.proof(m, new Set(p)).length === m.claims.length);
  assert.deepEqual(full, [['cells', 'race', 'view']]);
  assert.match(js, /best = \['cells', 'race', 'view'\]/);
  const [A, B] = c.code; assert.ok(A.c.includes('return 已報 < 名額') && A.c.includes('assert 還能報名(29, 30)') && A.c.includes('assert not 還能報名(30, 30)') && A.c.includes(A.o)); assert.equal(29 + (29 < 30) + (29 < 30), 31); assert.equal(B.o, '名單上有 31 個人', '兩個人都在寫進名單以前看，就都進去了'); /* 兩段都用 Python 3.14 跑過 */
  assert.equal(calc.proof(m, on('pass')).length, 0, '「全部通過」的畫面不算任何一件事的證據');
  assert.equal(m.claims.length + 1, 5); assert.match(inc['q6.html'], /要有證據的五件事[\s\S]*id="pfM"/); assert.match(m.human.say, /AI 附不出這一件/); for (const s of [js, inc['q6.html']]) assert.ok(s.includes('24 條測試全過，五件事一件也還沒有證據。')); assert.match(js, /還差 \$\{miss\.length \+ 1\} 件/);
});

test('第 7 題：警報和停止鈕少一樣，三百封都會寄完', () => {
  const s = c.stop, r = (a, b) => calc.sent(s, a, b);
  assert.deepEqual([r(true, true).sent, r(true, false).sent, r(false, true).sent, r(false, false).sent], [50, 300, 300, 300]);
  assert.deepEqual([calc.clock(r(true, true).see), calc.clock(r(true, true).stop), calc.clock(r(true, false).stop), calc.clock(r(false, true).see), calc.clock(s.total / s.rate)], ['8:03', '8:05', '8:48', '11:10', '8:30']);
  const auto = calc.sent(s, true, true, true); assert.deepEqual([auto.sent, calc.clock(auto.stop)], [30, '8:03']); assert.match(inc['q7.html'], /警報一響就自己停，只寄出 30 封/); assert.equal(calc.sent(s, false, true, true).sent, 300, '沒有警報，它不知道該停'); assert.ok(c.after[0].t.includes('50 個人') && c.after[2].d.includes('250 封'));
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
  const rows = all(b, /\n {2}- k: (.+)/g); assert.equal(rows.length, 7); assert.match(b, /寫成七行/); assert.match(page, /七行，有填好的/); assert.deepEqual(rows.slice(-2), ['要先問我', '做完要附']); assert.match(b, /先別交出去。最後兩行還沒教：「要先問我」在第 5 課，「做完要附」在第 6 課/);
  assert.ok(b.includes(`要先問我\n    v: ${c.hands.filter((h) => !h.back).map((h) => h.t).join('、')}。`), '要先問的，就是第 5 課收不回來的那幾件');
  assert.match(inc['brief.html'], /for x in cs\.rules\.cells[\s\S]*x\.say \| default: x\.fix/, '複製的時候要附上談完的八格');
  assert.match(inc['brief.html'], /for x in cs\.rules\.read/, '複製的時候要附上這張表怎麼讀');
});

test('頁面：樣式版本一致、沒有不該出現的字、標點用全形', () => {
  const ver = all(page, /assign ver = '([^']+)'/g)[0];
  for (const f of ['_layouts/se-topic.html', '_layouts/si-lesson.html']) assert.equal(ver, all(read(f), /assign ver = '([^']+)'/g)[0], `${f}：共用樣式的版本號要一起換`);
  assert.ok(fm(page, 'description').length <= 80);
  const strip = (s) => s.replace(/^(keywords|aliases): .*$/gm, '');
  const text = [yml.replace(/^#.*$/gm, '').replace(/ {2}tpl: \|\n(?: {4}.*\n|\n)+/g, ''), JSON.stringify(c), JSON.stringify(les), layout, ...Object.values(inc), ...Object.values(th), ...Object.values(how), strip(page), ...Object.values(lesson).map(strip)].join('\n');
  assert.doesNotMatch(text, /待補|整理中|TODO|真實世界資產|SI 時代/);
  assert.deepEqual(text.replace(/= '[^']*' \| split/g, '').match(/[\u4e00-\u9fff][,;?!](?=[\u4e00-\u9fff])/g) ?? [], [], '中文之間要用全形標點');
  assert.deepEqual(text.match(/第 ?[0-9]+ ?題提過|八題的|前四題|後四題/g) ?? [], [], '一樣東西一個名字：第幾課、八個問題');
  assert.match(page.replace(/<\/?span[^>]*>/g, ''), /<h1>超級智慧時代的軟體工程<\/h1><p class="hdb__s">AI 會寫程式以後，人要學的八件事<\/p>/, '主標題（站主 2026-12-24 指定）和副標題（12-25 核可）');
});

test('拆頁以後，互動只在有那一塊的頁面執行，資料也只給用得到的', () => {
  const ids = all(js.slice(js.indexOf('const parts = {'), js.indexOf('Object.entries(parts)')), /^ {4}([a-z]+)\(\) \{/gm), html = [layout, page, ...Object.values(inc), ...Object.values(th)].join('\n');
  assert.ok(ids.length >= 14, `只抓到 ${ids}`); for (const id of ids) assert.ok(html.includes(`id="${id}"`), `沒有一頁有 #${id}，這一段不會執行`);
  assert.match(js, /if \(\$\(id\)\) run\(\)/);
  for (const [q, k] of Object.entries({ q1: 'impact', q2: 'days', q3: 'story', q5: 'hands', q6: 'proof', q7: 'stop' })) assert.match(layout, new RegExp(`when '${q}' %}\\{"${k}":`), `${q} 的頁面沒有帶到 ${k}`);
  for (const k of all(js, /\bc\.([a-z]+)\b/g).filter((k) => c[k])) assert.ok(new RegExp(`"${k}":\\{\\{ cs\\.${k} \\| jsonify`).test(layout + page), `程式用到 c.${k}，頁面沒有給`);
});

test('有人動手、複製、做完練習，都會記一次', () => {
  assert.match(js, /'se_topic_play', here/); assert.match(js, /`\$\{here\}_quiz`, \{ right \}/); assert.match(js, /`\$\{here\}_guess`, \{ right \}/); assert.match(layout, /data-q="\{\{ q\.id \}\}"/); assert.match(js, /'se_topic_copy', \{ brA: 'brief', brE: 'brief_blank', brF: 'brief_ask', pyA: 'code_test', pyB: 'code_race' \}/); assert.match(js, /'se_topic_play', 'try', \{ right: r\.right \}/);
  assert.match(js, /topic: 'after_ai'/);
});

test('入口都接上了', () => {
  const nav = JSON.parse(read('_data/navigation.json'));
  for (const list of [nav.primary, nav.overview]) assert.ok(list.includes('education'));
  assert.ok(nav.links.education.children.includes('software'));
  assert.ok(nav.links.software.children.includes('superintelligence'));
  assert.equal(nav.links.superintelligence.url, URL_);
  assert.match(page, /^redirect_from:\n  - \/education\/after-ai\/$/m, '舊網址要轉過來');
  for (const f of ['education/index.html', 'education/ai/index.html', 'education/software-engineering/index.html', '_includes/se-lib/more.html', '_layouts/se-topic.html', '_layouts/se-item.html']) { assert.ok(read(f).replaceAll('{{ S }}', '/education/software-engineering/').includes(URL_), `${f} 沒有連到這一頁`); assert.ok(!read(f).includes('/education/after-ai/'), `${f} 還連到舊網址`); }
  assert.ok(read('llms.txt').includes(`(https://swanky.github.io${URL_}): ${fm(page, 'description')}`));
  assert.match(read('_layouts/se-item.html'), /after_ai\.lessons\.lessons\[forloop\.index0\]/, '做法條目要連到那一課，不是總覽');
  assert.match(read('assets/data/site-pages.json'), /item\.layout == 'si-lesson'/, '站內搜尋的標題要帶課程名稱');
  for (const f of ['map.html', 'try.html']) assert.ok(inc[f].includes('ls.lessons[k].slug'), `${f} 要連到單課頁`);
  for (const f of ['og.jpg', 'course.webp', 'belt-ai.webp', 'belt-self.webp', 'avatar-17152.webp', 'avatar-ji.webp']) assert.ok(existsSync(join(ROOT, 'assets/img/after-ai', f)), f); assert.ok(read('education/ai/index.html').includes('/assets/img/edu/si-course')); // 2026-12-25 起大廳主圖用整張插畫，不放大去背拼貼
});

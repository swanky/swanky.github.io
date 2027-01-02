// survey.test.mjs — 技術顧問線（/technical/、AI Agent 導入、Web3 技術顧問、給企業、洽詢）2026-12-26 改版後的守門。
// 守的是「看畫面不容易發現」的錯：判斷邏輯、錨點、圖檔、洽詢頁認不認得來源、地形的 JS 與 GLSL 是不是同一條式子。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { briefChain, briefWork, judgeChain, judgeWork } from '../assets/js/survey/routes.js';
import { line, queueText } from '../assets/js/survey/flow.js';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const read = (p) => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const yml = read('_data/advisory.yml');
const [aiText, rest] = [yml.slice(yml.indexOf('\nai:\n'), yml.indexOf('\nweb3:\n')), yml.slice(yml.indexOf('\nweb3:\n'))];
const web3Text = rest.slice(0, rest.indexOf('\n# 合作流程'));
const all = (text, re) => [...text.matchAll(re)];
const quizOf = (text) => text.slice(text.indexOf('\n  quiz:'), text.indexOf('\n  verdicts:'));
const PAGES = { '/technical/': 'technical/index.html', '/technical/ai-agent-consulting/': 'technical/ai-agent-consulting/index.html', '/technical/web3-consulting/': 'technical/web3-consulting/index.html', '/enterprise/': 'enterprise/index.html', '/contact/': 'contact/index.html' };
// 頁面加上它引用的片段，才看得到完整的錨點與連結
const full = (p) => read(p).replace(/\{%-?\s*include\s+(survey\/[\w-]+\.html)[^%]*%\}/g, (_, f) => read(`_includes/${f}`));

const ai = {
  quiz: all(quizOf(aiText), /\n {6}q: (.+)\n(?: {6}tip: .+\n)? {6}o:\n((?: {8}- .+\n?)+)/g).map(([, q, o]) => ({ q, o: all(o, /\{ t: (.+?), s: (.+?) \}/g).map(([, t, s]) => ({ t, s })) })),
  jobs: all(aiText, /- \{ t: (.+?), a: \[([\d, ]+)\], as: (.+?) \}/g).map(([, t, a, as]) => ({ t, as, a: a.split(',').map(Number) })),
  verdicts: Object.fromEntries(all(aiText.slice(aiText.indexOf('\n  verdicts:')), /\n {4}(\w+):\n {6}t: (.+)\n {6}s: (.+)/g).map(([, k, t, s]) => [k, { t, s }])),
};
const web3 = {
  quiz: all(quizOf(web3Text), /\n {6}q: (.+)\n(?: {6}keep: (.+)\n {6}halt: (.+)\n {6}when: (.+)\n)? {6}use: (.+)\n {6}why: (.+)/g).map(([, q, keep, halt, when, use, why]) => ({ q, keep, halt, when, use, why })),
  jobs: all(web3Text, /- \{ t: (.+?), stop: (-?\d), as: (.+?) \}/g).map(([, t, s, as]) => ({ t, as, stop: +s })),
  verdicts: { maybe: { t: web3Text.match(/maybe:\n {6}t: (.+)/)[1] }, stop: { t: web3Text.match(/stop:\n {6}t: (.+)/)[1] } },
};

test('四題量一件工作：題目齊全，六個例子得到該有的結論', () => {
  assert.equal(ai.quiz.length, 4);
  for (const q of ai.quiz) assert.equal(q.o.length, 3, q.q);
  const got = Object.fromEntries(ai.jobs.map((j) => [j.t, judgeWork(j.a).level]));
  assert.deepEqual(got, { 補測試: 'go', 修可以重現的錯誤: 'go', 寫每週報告: 'prep', 升級套件: 'prep', 改正式環境的設定: 'fix', 回客戶的信: 'skip' });
  for (const k of ['go', 'prep', 'fix', 'skip']) assert.ok(ai.verdicts[k]?.t && ai.verdicts[k]?.s, k);
  assert.equal(judgeWork([0, null, 2, 2]).level, 'open', '還有沒答的題目，不能先下結論');
  for (const j of ai.jobs) assert.ok(j.as && !/[。，]$/.test(j.as), `${j.t} 要寫明這樣填的前提`);
});

// 結論寫著「有答案可以對，錯了也收得回來」，就不能出現在答了相反答案的人面前（2026-12-26 審稿抓到的矛盾）
test('四題的 81 種答案：結論不會和訪客剛選的答案打架', () => {
  for (let k = 0; k < 81; k++) {
    const a = [0, 1, 2, 3].map((i) => Math.floor(k / 3 ** i) % 3); const r = judgeWork(a); const risky = a.slice(0, 3).filter((v) => v === 2).length;
    if (r.level === 'go') assert.ok(a[0] === 0 && a[1] === 0 && a[2] < 2, a.join());
    assert.equal(r.level === 'fix', risky === 1, `${a.join()}：只有前三題算風險，次數少不能單獨擋下來`); assert.equal(r.level === 'skip', risky > 1, a.join());
    if (r.level === 'fix') assert.ok(r.big.length === 1 && r.big[0] < 3, '「下面第一件事」要對得到那一道大坡');
    if (r.level === 'prep') assert.ok(r.small.length > 0, `${a.join()}：說要先講好，下面就要列得出東西`);
  }
});

test('六道題：碰到第一個可以停的地方才停，前面有沒答的就不下結論', () => {
  assert.equal(web3.quiz.length, 6);
  assert.deepEqual(web3.jobs.map((j) => j.stop).sort((a, b) => a - b), [-1, 0, 1, 2, 3, 4]);
  for (const j of web3.jobs) {
    const a = web3.quiz.map((_, i) => (j.stop < 0 || i < j.stop ? true : i === j.stop ? false : null));
    const r = judgeChain(a);
    assert.equal(r.stop, j.stop, j.t); assert.equal(r.maybe, j.stop < 0, j.t);
  }
  assert.equal(judgeChain([true, null, false, null, null, null]).stop, -1);
  assert.equal(judgeChain([true, null, false, null, null, null]).next, 1);
  for (const q of web3.quiz) assert.match(q.use, /[\u4e00-\u9fff]$/, `「先考慮${q.use}」要接得順，結尾用中文`);
  for (const q of web3.quiz) assert.match(q.use, /^[\u4e00-\u9fff]/, `「先考慮${q.use}」要接得順，開頭用中文`);
  for (const j of web3.jobs) assert.ok(j.as && !/[。，]$/.test(j.as), `${j.t} 要寫明這樣答的前提`);
  // 反問句（喬不攏嗎）配「是／不是」容易選反：題目正著問，選項不是「是／不是」的那一題，三個字要一起寫齊
  for (const q of web3.quiz) { assert.doesNotMatch(q.q, /不攏|談不|不能.*嗎/, q.q); assert.ok([q.keep, q.halt, q.when].every(Boolean) || ![q.keep, q.halt, q.when].some(Boolean), q.q); }
  assert.match(briefChain(web3, '', [true, true, true, true, false, null]), /停在第 5 題：.+保管嗎？可以\n頁面給的方向：先考慮找一方代管的資料庫/);
  assert.equal(web3.verdicts.stop.t, '先考慮', '出處的流程圖寫的是 CONSIDER，不能寫成「就夠了」');
});

test('帶到洽詢頁的文字：沒有 undefined，不是例子就留空讓訪客填，不替人下定論', () => {
  for (const j of ai.jobs) { const t = briefWork(ai, j.t, j.a); assert.ok(t.startsWith(`我參考的例子：${j.t}\n我想先試的工作：\n`), '例子不能當成訪客自己的需求'); assert.doesNotMatch(t, /undefined|null/); assert.equal(t.split('\n').filter((l) => l.includes('？')).length, 4); }
  assert.match(briefWork(ai, '', [1, 1, 1, 1]), /^我想先試的工作：\n/);
  assert.equal(briefWork(ai, '', [1, 1, 1, null]), '');
  assert.match(briefChain(web3, '', [false, null, null, null, null, null]), /^我想評估的情況：\n停在第 1 題：.+不是\n頁面給的方向：先考慮.+/);
  assert.match(briefChain(web3, '跨公司的產品履歷', Array(6).fill(true)), /六題都過關\n頁面給的方向：可能值得往下評估/);
});

test('首頁六題對到六座山頭，帶過去的錨點都在', () => {
  const hub = read('assets/js/survey/hub.js');
  const peaks = JSON.parse(hub.match(/const PEAKS = (\[.+\]);/)[1].replace(/(^|[^\d])\./g, '$10.').replace(/-\./g, '-0.'));
  const ways = [...all(aiText, /\n {6}stuck: .+[\s\S]*?go: "(#[\w-]+)"/g).map((m) => ['/technical/ai-agent-consulting/', m[1]]), ...all(web3Text, /\n {6}stuck: .+[\s\S]*?go: "(#[\w-]+)"/g).map((m) => ['/technical/web3-consulting/', m[1]])];
  assert.equal(ways.length, 6); assert.equal(peaks.length, 7, '前六座是六種合作方式，最後一座只當背景');
  for (const [url, go] of ways) assert.ok(full(PAGES[url]).includes(`id="${go.slice(1)}"`), `${url}${go} 沒有對應的段落`);
});

test('別頁連過來的錨點都保留著', () => {
  const need = { '/technical/': ['talks', 'build-record', 'contact', 'services'], '/technical/ai-agent-consulting/': ['starting-points', 'workshop', 'evidence', 'faq', 'contact'], '/technical/web3-consulting/': ['starting-points', 'evidence', 'faq', 'contact'], '/enterprise/': ['answer', 'evidence', 'workshop', 'quote', 'faq', 'contact'] };
  for (const [url, ids] of Object.entries(need)) { const html = full(PAGES[url]); for (const id of ids) assert.ok(html.includes(`id="${id}"`), `${url}#${id}`); }
});

test('資料檔的鍵名不會被 YAML 讀成布林值', () => {
  for (const line of yml.split('\n')) assert.doesNotMatch(line, /^\s*-?\s*(?:yes|no|on|off|true|false|y|n):/i, line);
});

test('洽詢頁：認得兩個顧問頁帶來的答案，每種主題都有對應的畫面，圖檔都在', () => {
  const src = read('contact/index.html'); const css = read('assets/css/survey.css');
  const pick = new Function('position', 'sessionStorage', `${src.match(/var brief = .+?;/)[0]} return brief;`); const saved = { 'brief:ai_route': '甲', 'brief:web3_route': '乙', edu_brief: '丙', 'brief:tarot_tool': '丁' }; const box = { getItem: (k) => saved[k] ?? null };
  for (const [from, want] of [['ai_route', '甲'], ['web3_route', '乙'], ['edu_planner', '丙'], ['edu_format', '丙'], ['tarot_tool', '丁'], ['xtarot_tool', ''], ['model_coaching_card', '丙'], ['contact_page', ''], ['xai_route', ''], ['ai_route2', '']]) assert.equal(pick(from, box), want, from);
  assert.ok(read('assets/js/survey/walk.js').includes('sessionStorage.setItem(`brief:${kind}_route`, note)'));
  // 程式沒跑起來時，不能讓瀏覽器自己把姓名和信箱送進網址
  assert.match(src, /<form [^>]*id="contact-form"[^>]*method="post"/); assert.match(src, /id="cf-submit" disabled>/); assert.ok(src.lastIndexOf('button.disabled = false;') > src.indexOf("form.addEventListener('submit'"));
  const topics = JSON.parse(read('_data/contact_topics.json'));
  assert.deepEqual(topics.filter(t => t.hide_safety_note).map(t => t.id), ['model_coaching', 'commission_photography', 'photography', 'press', 'ai_visual_production', 'hd_report', 'reading', 'notify']);
  assert.equal(topics.filter(t => t.pic).length, 12);
  for (const k of new Set(topics.map(t => t.pic || 'table'))) { const rule = css.match(new RegExp(`\\.ct\\[data-pic=${k}\\] \\{ --pic: url\\("\\.\\./(.+?)"\\)`)); assert.ok(rule && existsSync(at(`assets/${rule[1]}`)), k); }
  // 欄位名稱是表單服務商認的，改名會整封被退件
  for (const n of ['fi-text-name', 'fi-sender-email', 'fi-select-topic', 'fi-text-message', '_gotcha', 'fi-text-from_page', 'fi-text-source']) assert.ok(src.includes(`name="${n}"`), n);
});

test('每一頁首屏都有洽詢入口，帶著服務與來源；不寫價格數字', () => {
  for (const [url, p] of Object.entries(PAGES)) {
    const html = full(p); if (url !== '/contact/') { const first = html.slice(html.indexOf('<main'), html.indexOf('</h1>') + 2600); assert.match(first, /\?service=[a-z0-9_]+&from=|_href \}\}&from=/, url); assert.match(html, /[?&]from=/, url); }
    assert.doesNotMatch(html, /NT\$|新台幣|USDC|萬元/, url);
  }
  assert.doesNotMatch(yml, /NT\$|新台幣|USDC|萬元/);
  assert.match(full(PAGES['/technical/ai-agent-consulting/']), /沒有(?:可以)?公開的 AI 導入客戶案例|沒有可以公開的客戶案例/);
});

test('樣式與頁面引用的圖檔、程式都存在', () => {
  const css = read('assets/css/survey.css');
  for (const [, u] of all(css, /url\("\.\.\/(.+?)"\)/g)) assert.ok(existsSync(at(`assets/${u}`)), u);
  for (const p of Object.values(PAGES)) for (const [, u] of all(full(p), /['"(](\/assets\/(?:img|css|js)\/[\w./-]+\.(?:webp|jpe?g|png|svg|css|js))/g)) assert.ok(existsSync(at(u.slice(1))), `${p} → ${u}`);
  for (const f of readdirSync(at('assets/js/survey'))) for (const [, u] of all(read(`assets/js/survey/${f}`), /from '\.\/([\w-]+\.js)/g)) assert.ok(existsSync(at(`assets/js/survey/${u}`)), `${f} → ${u}`);
});

test('八頁共用同一個 survey.css 版本，頁面只指定是否載入', () => {
  const head = read('_includes/head.html');
  assert.match(head, /if page\.use_survey %\}<link href="\{\{ '\/assets\/css\/survey\.css' \| relative_url \}\}\?v=[\w-]+"/);
  for (const file of [...Object.values(PAGES), 'technical/articles.html', 'technical/agentic-engineering/index.html', 'press/index.html']) {
    assert.match(read(file), /^use_survey: true$/m, file);
    assert.doesNotMatch(read(file), /survey\.css\?v=/, file);
  }
});

test('同一支共用檔在五頁用同一個版本號', () => {
  const seen = {};
  for (const p of [...Object.values(PAGES).map(full), ...readdirSync(at('assets/js/survey')).map((f) => read(`assets/js/survey/${f}`))]) for (const [, f, v] of all(p, /((?:survey|terrain|routes|hub|page|walk|flow)\.(?:css|js))(?:' \| relative_url \}\})?\?v=([\w-]+)/g)) (seen[f] ||= new Set()).add(v);
  for (const [f, v] of Object.entries(seen)) assert.equal(v.size, 1, `${f} 有 ${[...v].join('、')}`);
});

// 標籤要貼準山頭，靠的是 JS 的 height() 和顯示卡上的 land() 同一條式子；改一邊忘了另一邊，標籤會浮在空中
test('地形的兩份式子用同一組數字', () => {
  const src = read('assets/js/survey/terrain.js'); const nums = (t) => all(t, /(?<![\w.])(\d*\.\d+|\d+\.?)(?![\w])/g).map((m) => Number(m[1]));
  const glsl = nums(src.slice(src.indexOf('vec2 warp'), src.indexOf('if (uDisc > 0.) h *='))).filter((n) => ![0, 1].includes(n));
  const js = new Set(nums(src.slice(src.indexOf('  height(x, y)'), src.indexOf('  summit(i)'))));
  assert.ok(glsl.length > 40); for (const n of glsl) assert.ok(js.has(n), `GLSL 的 ${n} 在 height() 裡找不到`);
});

// 兩邊速度一樣就不該越排越長：計時少算零頭，時間一久就會堆起來（2026-12-26 審稿抓到的錯）
test('排隊動畫：同速不會堆積，寫得比查得快才會', () => {
  for (const fps of [30, 60, 144]) for (const rate of [[1, 1], [3, 3]]) {
    const q = line(rate); let most = 0; for (let i = 0; i < fps * 600; i++) { q.step(1 / fps); most = Math.max(most, q.waiting().length); }
    assert.ok(most <= 1, `每秒 ${fps} 格、速度 ${rate.join('／')} 跑十分鐘，最多排到 ${most} 件`);
  }
  const q = line([3, 1]); for (let i = 0; i < 60 * 20; i++) q.step(1 / 60); assert.ok(q.waiting().length > 20);
  assert.equal(queueText(0), '沒有人排隊'); assert.equal(queueText(5), '排隊等檢查 5 件');
});

test('大標整句設了不換行，就不能靠 <wbr> 換行：只有 Chrome 會換，Safari、Firefox 會衝出畫面', () => {
  const css = read('assets/css/survey.css'), nowrap = [...css.matchAll(/^\s*(\.[a-z]+) h1 \{[^}]*white-space: nowrap/gm)].map((m) => m[1].slice(1)); assert.deepEqual(nowrap, ['sh'], '新增整句不換行的大標時，把它的頁面也加進下面檢查');
  const h1 = read('technical/index.html').match(/<h1 id="sv-h1">[\s\S]*?<\/h1>/)[0]; for (const m of h1.matchAll(/<wbr>/g)) assert.ok(h1.lastIndexOf('class="sh__w"', m.index) > 0, '<wbr> 要放在 .sh__w 裡');
  assert.match(css, /\.sh h1 \.sh__w \{ white-space: normal; } \.sh__w i \{ font-style: normal; white-space: nowrap; }/);
});

test('程式沒載入時，題目是停用的例子，不會答案改了、結論不動', () => {
  for (const p of ['technical/ai-agent-consulting/index.html', 'technical/web3-consulting/index.html']) { const html = read(p); assert.doesNotMatch(html, /<fieldset>/, p); assert.doesNotMatch(html, /<button type="button" data-job/, p); assert.match(html, /data-out="as">例子：/, p); assert.match(html, /role="status" aria-atomic="true">/, p); }
});

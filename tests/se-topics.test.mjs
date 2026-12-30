// 軟體工程主題頁（_data/se_topics/index.yml 列的每一頁）：全貌圖、三個程度、手上的事、故事和專欄總表，彼此要對得起來
// npm test 不裝套件，資料檔用規則直接抓：項目代號只有兩種樣子，'01' 或一個字母加冒號開頭（t: 做法、g: DevOps、a: 敏捷、r: 架構、s: 資安、d: 需求與成效、c: 資料一致性、f: 效能與容量、e: 經濟學）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { calc } from '../assets/js/se-topic.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const DATA = '_data/se_topics/';
const BASE = '/education/software-engineering/';
const REF = /'(\d\d)'|(?<![\w:/])([a-z]:[a-z][a-z-]*)/g;
const refs = (s) => [...s.matchAll(REF)].map((m) => m[1] ?? m[2]);
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
/* 最外層的一段，例如 levels: 到下一個最外層欄位之前 */
const part = (s, key) => s.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${key}:`)) ?? '';
const anchor = (ref) => (/^\d/.test(ref) ? `t-${ref}` : ref.slice(2));

const topics = read(`${DATA}index.yml`).split(/\n(?=- id: )/).slice(1).map((x) => ({
  id: x.match(/id: (\S+)/)[1], n: +x.match(/\n {2}n: (\d+)/)[1], t: x.match(/\n {2}t: (.+)/)[1],
})).map((x) => {
  const yml = read(`${DATA}${x.id}.yml`);
  const levels = part(yml, 'levels').split(/\n(?=- who: )/).slice(1);
  return { ...x, yml, levels, map: [...(part(yml, 'values') ? ['a:manifesto'] : []), ...refs(part(yml, 'map')), ...refs(part(yml, 'roles'))], page: `education/software-engineering/${x.id}/index.html` };
});
const checks = read(`${DATA}checks.yml`);
const checkIds = all(checks, /^'(\d\d)':/gm);
const items = read(`${DATA}items.yml`);
const itemIds = all(items, /^([a-z]:[a-z-]+):$/gm);
const lib = Object.values(JSON.parse(read('_data/se_library/index.json'))).flat();
const keys = new Set(lib.map((r) => r.key));
const urls = new Set(lib.map((r) => r.u));
/* 版面自己用掉的代號，不能和項目的網址代號一樣 */
const parts = ['_layouts/se-topic.html', ...readdirSync(join(ROOT, '_includes/se-topic')).map((f) => `_includes/se-topic/${f}`)].flatMap((f) => all(read(f), /\sid="([\w-]+)"/g));
/* 去背圖的寬。圖換過、index.yml 的 w 沒跟著改，頁面載入時會跳一下 */
const webpWidth = (f) => { const b = readFileSync(join(ROOT, f)); assert.equal(b.toString('latin1', 12, 16), 'VP8X', `${f} 不是有透明底的 WebP`); return 1 + b.readUIntLE(24, 3); };
const column = read('_posts/2026-11-15-all-code-is-slop-verification-evidence.md');

test('主題照做一件事的先後排，項數和全貌圖一致，沒有重複', () => {
  assert.deepEqual(topics.map((x) => x.id), ['discovery', 'agile', 'architecture', 'consistency', 'testing', 'devops', 'performance', 'security', 'economics']);
  for (const x of topics) {
    assert.equal(x.map.length, x.n, `${x.id} 的全貌圖有 ${x.map.length} 項，index.yml 寫 ${x.n}`);
    assert.equal(new Set(x.map.map(anchor)).size, x.n, `${x.id} 有兩項用到同一個網址代號`);
    const taken = parts.filter((id) => x.map.map(anchor).includes(id));
    assert.deepEqual(taken, [], `${x.id} 的版面用了和項目一樣的代號，網址 # 會跳錯地方`);
  }
});

test('每個主題都有書封、去背圖和分享圖，兩個人都在，名稱和說明對得上', () => {
  /* 站主 2026-12-24：名稱要像教科書的標題；圖要看得出個人品牌（CloneX 17152 和史旺姬）。圖用 tools/se-covers/build.py 畫 */
  for (const x of read(`${DATA}index.yml`).split(/\n(?=- id: )/).slice(1)) {
    const g = (k) => (x.match(new RegExp(`\\n {2}${k}: (.+)`)) ?? [])[1], id = x.match(/id: (\S+)/)[1], dir = 'assets/img/se-topic/';
    for (const f of [`cover-${id}.webp`, `cover-${id}-480.webp`, `fig-${id}.webp`, `og-${id}.jpg`]) assert.ok(existsSync(join(ROOT, dir + f)), `少了 ${dir + f}，做法在 tools/se-covers/README.md`);
    assert.equal(g('b').replaceAll('｜', ''), g('t'), `${id} 封面上的書名和名稱不一樣`);
    assert.ok(g('en') && g('one'), `${id} 少了英文名或副標`);
    assert.ok(g('alt').startsWith(`${g('t')}：`) && g('alt').includes('史旺基的化身') && g('alt').includes('史旺姬'), `${id} 的圖片說明要寫到兩個人`);
    assert.equal(+g('w'), webpWidth(`${dir}fig-${id}.webp`), `${id} 的 w 和 fig-${id}.webp 的寬不一樣`);
  }
});

test('三個程度剛好把全貌圖分完，文字裡的項數沒有寫錯', () => {
  for (const x of topics) {
    assert.equal(x.levels.length, 3);
    const got = x.levels.map((l) => refs(l.slice(l.indexOf('\n  items:'))));
    assert.deepEqual(got.flat().sort(), [...x.map].sort(), `${x.id} 的三個程度沒有剛好分完`);
    x.levels.forEach((l, k) => assert.equal(+l.match(/goal: .*?(\d+)/)[1], got[k].length, `${x.id} 第 ${k + 1} 個程度的項數和文字對不上`));
  }
});

test('每個主題都告訴讀者先點哪三項；三個程度都有一份做完的樣子', () => {
  for (const x of topics) {
    const go = [...(x.yml.match(/\ngo:\n((?:- .*\n)+)/)?.[1] ?? '').matchAll(/^- \{i: '([^']+)', w: (.+)\}\r?$/gm)]; assert.equal(go.length, 3, `${x.id} 的 go 要剛好三項`);
    for (const [, i, w] of go) { assert.ok(x.map.includes(i), `${x.id} 的 go 有 ${i}，全貌圖上沒有`); assert.ok(w.length <= 60, `${x.id} 的 ${i} 太長`); }
    assert.match(x.yml, /\ngo_note: .+/, x.id);
    const eg = [...x.yml.matchAll(/\n {2}eg:\n {4}t: .+\n {4}r:\n((?: {4}- .+\n)+)/g)]; assert.equal(eg.length, 3, `${x.id} 要有三份做完的樣子`);
    for (const [, rows] of eg) for (const r of rows.trim().split('\n')) { const v = r.trim().replace(/"[^"]*"|'[^']*'/g, '○'); assert.match(v, /^- \[[^,\[\]]+, [^,\[\]]+\]$/, `${x.id}：${r.trim()} 不是剛好兩格，數字有逗號要加引號`); }
  }
});

test('用到的項目、條目、圖示和閱讀連結都存在', () => {
  const known = new Set([...checkIds, ...itemIds]);
  const icons = new Set(all(read('assets/img/se-topic/icons.svg'), /<symbol id="([^"]+)"/g));
  for (const x of topics) {
    for (const r of refs(x.yml)) assert.ok(known.has(r), `${x.id} 用到不存在的項目 ${r}`);
    for (const p of ['jobs', 'stories']) for (const r of refs(part(x.yml, p))) assert.ok(x.map.includes(r), `${x.id} 的 ${p} 用到 ${r}，但全貌圖上沒有`);
    for (const k of [...all(part(x.yml, 'stories'), /key: (\S+)/g), ...all(part(x.yml, 'books'), /(book-[\w-]+)/g)]) assert.ok(keys.has(k), `${x.id} 用到不存在的條目 ${k}`);
    for (const u of all(x.yml, /\n {4}u: (?!https?:)(\S+)/g)) assert.ok(urls.has(BASE + u) || ['html', 'md'].some((e) => existsSync(join(ROOT, `education/software-engineering/${u}index.${e}`))), `${x.id} 的閱讀連結打不開：${u}`);
  }
  for (const r of itemIds.filter((i) => i.startsWith('t:'))) assert.ok(keys.has(`tech-${r.slice(2)}`), `${r} 沒有對應的做法條目`);
  for (const i of all(checks + items, /^ {2}icon: (\S+)/gm)) assert.ok(icons.has(i), `圖示檔裡沒有 ${i}`);
});

test('欄位不取名 first、last、size：在 Liquid 裡會變成取第一個、最後一個、數量', () => {
  for (const f of readdirSync(join(ROOT, DATA))) assert.doesNotMatch(read(DATA + f), /^[ -]*(first|last|size):/m, f);
});

test('圖上每一項該有的說明都寫了；有「誰能開始」這個角度的頁，每一項都分好了', () => {
  const body = (r) => (/^\d/.test(r) ? checks : items).split(/\n(?=\S)/).find((b) => b.startsWith(/^\d/.test(r) ? `'${r}':` : `${r}:\n`)) ?? '';
  for (const x of topics.filter((y) => /\n- id: who\n/.test(y.yml))) for (const r of x.map) {
    assert.match(body(r), /\n {2}who: [012](\n|$)/, `${x.id} 的 ${r} 沒有寫誰能開始`);
    if (!/^(t:|\d)/.test(r)) for (const f of ['what', 'eg', 'when', 'start', 'proof', 'myth', 'sources']) assert.match(body(r), new RegExp(`\n {2}${f}:`), `${r} 少了 ${f}`);
  }
});

test('每一種情況都寫了怎麼判斷、先做哪幾項、做到哪裡可以停', () => {
  for (const x of topics) for (const j of part(x.yml, 'jobs').split(/\n(?= {2}- t: )/).slice(1)) {
    const name = j.match(/- t: (.+)/)[1];
    for (const f of ['why', 'items', 'stop']) assert.match(j, new RegExp(`\\n {4}${f}: `), `${x.id}「${name}」少了 ${f}`);
  }
});

test('42 種檢查的階段和 AI 分工，與專欄總表一致', () => {
  const count = (f) => all(checks, new RegExp(`^ {2}${f}: (\\d)$`, 'gm')).reduce((o, k) => ({ ...o, [k]: (o[k] ?? 0) + 1 }), {});
  assert.deepEqual(count('stage'), { 0: 20, 1: 6, 2: 5, 3: 11 });
  assert.deepEqual(count('ai'), { 0: 16, 1: 21, 2: 5 });
  const cells = [...column.matchAll(/<td id="t-(\d\d)"><a href="\{\{ '\/education\/software-engineering\/testing\/' \| relative_url \}\}#t-(\d\d)">/g)];
  assert.deepEqual(cells.map((m) => m[1]).sort(), checkIds, '專欄總表要留著 #t-01 到 #t-42，外面的舊連結才不會斷');
  for (const m of cells) assert.equal(m[1], m[2]);
});

test('頁面、分享圖、導覽、入口頁和 llms.txt 都接上了', () => {
  const llms = read('llms.txt');
  for (const x of topics) {
    const fm = read(x.page), desc = fm.match(/^description: (.+)$/m)[1];
    assert.match(fm, /^layout: se-topic$/m);
    assert.ok(desc.length <= 80, `${x.id} 的說明有 ${desc.length} 字`);
    assert.ok(existsSync(join(ROOT, fm.match(/^og_image: \/(.+)$/m)[1])), `${x.id} 的分享圖不存在`);
    assert.ok(llms.includes(`- [${x.t}](https://swanky.github.io${BASE}${x.id}/): ${desc}`), `llms.txt 少了 ${x.t}，或說明和頁面不同`);
  }
  assert.equal(read('_includes/header.html').split('site.data.se_topics.index').length - 1, 2, '導覽列和網站總覽各要有一份');
  for (const f of ['education/software-engineering/index.html', '_includes/se-lib/more.html', 'education/index.html']) assert.ok(read(f).includes('site.data.se_topics.index'), `${f} 沒有主題頁入口`);
});

test('三題練習的計算，和畫面上寫死的數字一樣', () => {
  const every = calc.every();
  assert.deepEqual([every.length, every.filter((e) => e.lines === 5).length, every.filter((e) => e.got === 6).length], [70, 40, 2]);
  assert.ok(calc.BUGS.every(([b]) => calc.TESTS.some((t) => calc.catches(t, b))), '有一個錯，八條測試都抓不到');
  const hurt = (r) => calc.canary(r).map((x) => Math.round(x.hurt)), wait = (r) => calc.canary(r).map((x) => calc.mins(x.wait));
  assert.deepEqual([hurt(10)[0], hurt(10)[3], wait(10)[3]], [1005, 15, '5 分鐘']);
  assert.deepEqual([hurt(200)[0], hurt(200)[2], wait(200)[0], wait(200)[2], wait(200)[3]], [55, 10, '1 分鐘', '10 分鐘', '1 小時 40 分']);
  assert.deepEqual([hurt(5000)[0], hurt(5000)[3], wait(5000)[3]], [7, 5, '41 小時 40 分']);
  assert.deepEqual([1, 2, 3].map((w) => calc.plan(w).end), [[5, 10, 15], [9, 10, 15], [13, 14, 15]]);
});

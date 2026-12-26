// 軟體工程學習分享：241 個單則頁、九個總覽頁和入口頁，資料要對得起來
// 單則頁由 tools/se-library/import.py 產生，每個欄位都是 JSON 值，所以不用 YAML 套件也讀得到。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const BASE = '/education/software-engineering/';
const KINDS = { event: 'events', person: 'people', tech: 'techniques', book: 'books', art: 'articles', play: 'play' };

const front = (p) => Object.fromEntries(
  read(p).split(/\r?\n---\r?\n?/)[0].replace(/^---\r?\n/, '').split(/\r?\n/).filter(Boolean)
    .map((l) => [l.slice(0, l.indexOf(':')), JSON.parse(l.slice(l.indexOf(':') + 1))]),
);
const pages = Object.values(KINDS).flatMap((sec) => readdirSync(join(ROOT, '_se_library', sec)).map((f) => {
  const file = `_se_library/${sec}/${f}`;
  return { file, sec, url: `${BASE}${sec}/${f.replace(/\.md$/, '')}/`, ...front(file) };
}));
const index = json('_data/se_library/index.json');
const rows = Object.values(index).flat();
const byKey = new Map(rows.map((r) => [r.key, r]));
const urls = new Set(pages.map((p) => p.url));
const sections = [...read('_data/se_sections.yml').matchAll(/^- id: (\S+)/gm)].map((m) => m[1]);
const overview = (id) => `education/software-engineering/${id}/index.html`;
const entryYml = read('_data/se_entry.yml');
const entryPage = read('education/software-engineering/index.html');

test('每一則條目都有單則頁，索引和頁面數量一致', () => {
  assert.equal(rows.length, pages.length);
  assert.equal(new Set(rows.map((r) => r.key)).size, rows.length, '代號重複');
  for (const r of rows) assert.ok(urls.has(r.u), `${r.key} 的網址沒有對應頁面：${r.u}`);
});

test('單則頁的必要欄位齊全，出處至少一筆而且是網址', () => {
  for (const p of pages) {
    for (const f of ['title', 'seo_title', 'description', 'line', 'sources']) {
      if (f === 'line' && p.kind === 'play') continue;
      assert.ok(p[f]?.length, `${p.file} 缺 ${f}`);
    }
    assert.ok(p.description.length <= 80, `${p.file} 的說明超過 80 字（${p.description.length}）`);
    for (const s of p.sources ?? []) assert.match(s.u, /^https?:\/\//, `${p.file} 出處不是網址：${s.u}`);
  }
});

test('頁面之間的連結都連得到', () => {
  const bad = [];
  const seen = (v, p) => {
    if (Array.isArray(v)) v.forEach((x) => seen(x, p));
    else if (v && typeof v === 'object') {
      if (typeof v.u === 'string' && v.u.startsWith(BASE) && !urls.has(v.u.split('#')[0])) bad.push(`${p.file} → ${v.u}`);
      Object.values(v).forEach((x) => seen(x, p));
    }
  };
  pages.forEach((p) => seen(p, p));
  assert.deepEqual(bad, []);
  /* 連結的顏色跟內文一樣，少了底線就看不出能點（2026-12-26 站主同意補上） */
  for (const [f, root] of [['se-library', '.sel'], ['se-topic', '.tpc']]) assert.ok(read(`assets/css/${f}.css`).includes(`:where(${root} :is(p, li, dd, small, figcaption, `) && /> a:where\(:not\(\[class\]\)\) \{ text-decoration: underline;/.test(read(`assets/css/${f}.css`)), `${f}.css 少了內文連結的底線`);
});

test('事故、人物、做法每一則都有照片；每張照片都有檔案、替代文字、作者、授權和來源頁', () => {
  for (const p of pages.filter((x) => ['event', 'person', 'tech'].includes(x.kind))) assert.ok(p.photo, `${p.file} 沒有照片`);
  const reg = json('tools/se-library/photos.json');
  for (const [k, r] of Object.entries(reg)) {
    for (const f of ['l', 's']) assert.ok(existsSync(join(ROOT, r[f])), `${k} 缺檔 ${r[f]}`);
    for (const f of ['alt', 'by', 'lic', 'page']) assert.ok(r[f], `${k} 缺 ${f}`);
    assert.match(r.lic, /^(公有領域|作者允許自由使用|本站拍攝|CC0|CC BY(-SA)? \d\.\d( \w+)?)$/, `${k} 的授權不在允許清單：${r.lic}`);
    if (r.lic === '本站拍攝') assert.match(r.page, /^https:\/\/www\.flickr\.com\/photos\/swanky-hsiao\//, `${k} 要連回站主自己的相簿`);
    if (r.lic.startsWith('CC')) assert.match(r.lic_url ?? '', /^https:\/\/creativecommons\.org\//, `${k} 缺授權連結`);
    assert.match(r.page, /^https:\/\//);
  }
});

test('拿東西代替本人的人物照，圖說要寫出那是什麼', () => {
  for (const p of pages.filter((x) => x.kind === 'person' && x.photo?.obj)) assert.ok(p.photo.cap, `${p.file} 用了物件照，沒有圖說`);
});

test('標題的分段拿掉分隔號就是原標題，標誌類的縮圖不裁切', () => {
  const kt = pages.filter((p) => p.kt);
  assert.ok(kt.length >= 15);
  for (const p of kt) assert.equal(p.kt.replaceAll('｜', ''), p.title, p.file);
  for (const k of ['event-log4shell', 'event-heartbleed', 'event-xz']) assert.equal(byKey.get(k).img.fit, true, `${k} 的標誌會被裁到`);
});

test('每件事故都有一條今天就用得上的做法', () => {
  for (const p of pages.filter((x) => x.kind === 'event')) assert.ok(p.use?.length, `${p.file} 缺「今天就用得上」`);
});

test('台灣中文版的書名都有書店書目可以查', () => {
  const zh = pages.filter((p) => p.zh);
  assert.ok(zh.length > 0);
  for (const p of zh) {
    assert.equal(p.sec, 'books', p.file);
    assert.match(p.zh.u, /^https:\/\//, `${p.file} 的中文版沒有書目連結`);
    assert.equal(byKey.get(p.key).zh, p.zh.t, `${p.file} 的中文版書名和書單不一致`);
  }
});

test('世代推薦的每一則都帶得出來，名詞頁查得到入口頁的關鍵詞', () => {
  for (const g of json('_data/se_library/generations.json').items) {
    assert.ok(g.read.length >= 3, `${g.name} 只剩 ${g.read.length} 則推薦`);
    for (const r of g.read) assert.ok(urls.has(r.u) && r.t, `${g.name} 的推薦連不到：${r.u}`);
  }
  const words = json('_data/se_library/glossary.json').map((g) => `${g.t} ${g.d}`.toLowerCase());
  for (const w of ['DevOps', 'DORA', 'Transformer', 'vibe coding', 'agent', 'MCP', '銀彈', '軟體危機', '敏捷宣言', '補完', '技術雷達', '測試金字塔']) {
    assert.ok(words.some((x) => x.includes(w.toLowerCase())), `名詞頁查不到「${w}」`);
  }
});

test('互動題的頁面和程式一一對得上', () => {
  const js = read('assets/js/se-play.js');
  for (const r of index.play) assert.match(js, new RegExp(`(^|[^\\w])${r.w}\\s*[(:]`, 'm'), `se-play.js 沒有「${r.w}」`);
});

test('十個總覽頁都在，標題、說明和分享圖齊全，也寫進 llms.txt', () => {
  const llms = read('llms.txt');
  assert.equal(sections.length, 10);
  for (const id of sections) {
    const s = read(overview(id));
    const g = (k) => (s.match(new RegExp(`^${k}: (.*)$`, 'm')) || [])[1];
    assert.equal(g('permalink'), `${BASE}${id}/`);
    assert.ok(g('seo_title') && g('description'), `${id} 缺標題或說明`);
    assert.ok(g('description').length <= 80, `${id} 的說明超過 80 字`);
    assert.ok(existsSync(join(ROOT, g('og_image') ?? 'x')), `${id} 的分享圖不存在`);
    assert.ok(llms.includes(`https://swanky.github.io${BASE}${id}/`), `llms.txt 沒有 ${id}`);
  }
});

test('導覽列的搜尋全站找得到每一則，中文譯名和英文名都算', () => {
  assert.match(read('assets/data/site-pages.json'), /concat: site\.se_library/);
  const has = (key, word) => assert.ok(pages.find((p) => p.key === key).aliases?.join(' ').includes(word), `${key} 搜尋不到「${word}」`);
  has('person-turing', '圖靈');
  has('tech-idempotency', 'Idempotency');
  has('book-refactoring', '重構');
});

test('入口頁用到的條目都存在，照片帶每一則都有照片和數字', () => {
  const real = entryYml.match(/^real: \[(.+)\]$/m)[1].split(',').map((x) => x.trim());
  for (const k of real) {
    assert.ok(byKey.get(k)?.img?.lw, `照片帶的 ${k} 沒有大圖`);
    assert.ok(byKey.get(k).fact?.n, `照片帶的 ${k} 沒有數字`);
  }
  const years = real.map((k) => parseInt(byKey.get(k).y, 10));
  assert.deepEqual(years, [...years].sort((a, b) => a - b), '照片帶要由早到晚');
  const doors = [...entryYml.matchAll(/^ {2}([a-z-]+): \{(.+)\}$/gm)];
  assert.deepEqual(doors.map((m) => m[1]).sort(), [...sections].sort(), '各區入口和各區名單不一致');
  const extra = json('_data/se_library/doors.json');
  for (const [, id, body] of doors) {
    const img = body.match(/img: ([\w-]+)/)?.[1];
    const file = body.match(/file: ([\w.-]+)/)?.[1];
    if (img) assert.ok(extra[img] || byKey.get(img)?.img, `入口 ${id} 的照片 ${img} 不存在`);
    if (file) assert.ok(existsSync(join(ROOT, 'assets/img/se-library', file)), `入口 ${id} 缺檔 ${file}`);
  }
});

test('技術偶像：每一位的內容齊全，連到的頁面和照片都存在', () => {
  const yml = read('_data/se_idols.yml').replace(/\r/g, ''), part = (k) => (yml.split(`\n${k}:\n`)[1] ?? '').split(/\n(?=\w+:)/)[0].split(/\n(?= {2}- id: )/).filter((x) => /^ {2}- id: /.test(x));
  const val = (b, k) => b.match(new RegExp(`^ {4}${k}: (.+)$`, 'm'))?.[1], id = (b) => b.match(/^ {2}- id: (\S+)/)[1];
  const people = part('people'), groups = part('groups'), routes = part('routes'), ids = new Set(people.map(id)), page = read('education/software-engineering/idols/index.html');
  assert.equal(people.length, 54); assert.equal(ids.size, 54); assert.equal(groups.length, 7);
  for (const b of people) {
    const who = id(b);
    for (const k of ['g', 'n', 's', 'r', 'l', 'w', 'go', 'vs', 'src', 'f', 'x', 'y', 'd']) assert.ok(val(b, k), `${who} 缺 ${k}`);
    assert.match(val(b, 'go'), /u: "https?:\/\/[^"]+", d: /, `${who} 的「從這裡開始」沒有網址或說明`);
    const T = '(?:"[^"]+"|[^,{}"][^,{}]*)'; assert.match(val(b, 'go'), new RegExp(`^\\{t: ${T}, u: "[^"]+", d: ${T}\\}$`), `${who} 的「從這裡開始」有沒加引號的半形逗號，會被切成兩半`);
    for (const k of ['in', 'src']) if (val(b, k)) assert.match(val(b, k), new RegExp(`^\\[(?:\\{t: ${T}, u: (?:"[^"]+"|/[^,{}"]+)\\}(?:, )?)*\\]$`), `${who} 的 ${k} 有沒加引號的半形逗號，標題會被切成兩半`);
    const [, kind, to] = val(b, 'vs').match(/^\{(k|p): ([\w-]+), w: (?:"[^"]+"|[^,{}"]+)\}$/) ?? []; assert.ok(kind === 'k' ? byKey.has(to) : ids.has(to) && to !== who, `${who} 對照的 ${to} 不存在`);
    for (const [, u] of (val(b, 'in') ?? '').matchAll(/u: "?(\/[^}"]+)"?\}/g)) {
      const slug = u.match(/^\/technical\/([^/]+)\/$/)?.[1];
      assert.ok(slug ? readdirSync(join(ROOT, '_posts')).some((f) => f.endsWith(`-${slug}.md`)) : urls.has(u) || existsSync(join(ROOT, u, 'index.html')), `${who} 連的 ${u} 不存在`);
    }
    const ph = val(b, 'ph');
    if (ph) { for (const k of ['alt', 'by', 'lic', 'lu', 'page']) assert.match(ph, new RegExp(`${k}: `), `${who} 的照片缺 ${k}`); assert.ok(existsSync(join(ROOT, 'assets/img/se-library', `${ph.match(/s: ([\w-]+)/)[1]}.webp`)), `${who} 缺照片檔`); }
  }
  assert.deepEqual(people.filter((b) => /(?<![其吉])[他她]/.test(['l', 'w', 'vs'].map((k) => val(b, k)).join())).map(id), ['buolamwini'], '出處沒有寫的，不用「他」「她」');
  for (const b of groups) { const n = people.filter((p) => val(p, 'g') === id(b)).length; assert.ok(n && JSON.parse(val(b, 'links')).flat().every((i) => i < n), `${id(b)} 的連線超出人數`); }
  assert.equal(people.filter((p) => groups.some((b) => id(b) === val(p, 'g'))).length, 54, '有人的 g 不在七群裡，星圖和名錄都看不到');
  assert.equal(routes.length, 7); for (const b of routes) assert.equal(new Set([...val(b, 'go').matchAll(/\{p: ([\w-]+),/g)].map((m) => m[1])).size, 3, `「${id(b)}」要剛好推薦三位，頁面上寫的是「先讀這三位」`);
  for (const b of routes) for (const [, p] of val(b, 'go').matchAll(/\{p: ([\w-]+),/g)) assert.ok(people.some((x) => id(x) === p && val(x, 'f').slice(1, -1).split(', ').includes(id(b))), `「${val(b, 't')}」推薦 ${p}，但那一位的 f 沒有寫 ${id(b)}`);
  for (const [, p, m] of yml.split('\nread:\n')[1].split('\npeople:\n')[0].matchAll(/\{p: ([\w-]+), m: "(\d+)"/g)) assert.ok(ids.has(p) && /^[0-3]{5,12}$/.test(m), `五格尺的 ${p} 有問題`);
  assert.match(page, /p\.ph\.by[\s\S]+p\.ph\.lic/, '照片要寫作者和授權');
  assert.match(page, /data-list>[\s\S]+type="search"[\s\S]+data-group[\s\S]+data-g="[\s\S]+data-s="[^>]*p\.a [\s\S]+se-library\.js/, '名錄要能搜尋，別名（李飛飛、antirez）也找得到');
  assert.match(read('_layouts/se-item.html'), /in site\.data\.se_idols\.people[\s\S]+x\.u == page\.url[\s\S]+idols\//, '圖書館的單則頁要能走到有關的那幾位');
});

test('五張圖解結尾的「接著看」都連到存在的條目，每張三則', () => {
  const lists = [...read('_data/se_learn.yml').matchAll(/^    more: \[([^\]]+)\]/gm)].map((m) => m[1].split(',').map((x) => x.trim()));
  assert.equal(lists.length, (read('_data/se_learn.yml').match(/^    status: published/gm) ?? []).length);
  for (const l of lists) {
    assert.equal(l.length, 3);
    for (const k of l) assert.ok(byKey.has(k), `_data/se_learn.yml 的 more 找不到 ${k}`);
  }
});

test('時間軸十個年份各配一則真實故事', () => {
  const tl = read('_data/se_timeline.yml');
  const want = [...tl.matchAll(/^\s+(?:- )?year: "?(\d{4})"?/gm)].map((m) => m[1]).sort();
  const got = [...entryYml.matchAll(/^ {2}- y: (\d{4})/gm)].map((m) => m[1]).sort();
  assert.equal(want.length, 10);
  assert.deepEqual(got, want);
  for (const m of entryYml.matchAll(/^ {4}lead: (\S+)/gm)) assert.ok(byKey.has(m[1]), `主故事 ${m[1]} 不存在`);
  for (const m of entryYml.matchAll(/^ {4}more: \[(.+)\]/gm)) {
    for (const k of m[1].split(',').map((x) => x.trim())) assert.ok(byKey.has(k), `延伸 ${k} 不存在`);
  }
});

test('入口頁說明裡的數量和實際數量一致', () => {
  const d = entryPage.match(/^description: (.*)$/m)[1];
  assert.ok(d.length <= 80, `入口頁說明超過 80 字（${d.length}）`);
  const num = (re) => Number(d.match(re)?.[1]);
  assert.equal(num(/(\d+) 件/), index.events.length);
  assert.equal(num(/(\d+) 則人物/), index.people.length);
  assert.equal(num(/(\d+) 個做法/), index.techniques.length);
  assert.equal(num(/(\d+) 題/), index.play.length);
});

test('中文行文用全形標點，沒有工作用的字眼', () => {
  const bad = [];
  const half = /[\u4e00-\u9fff][,;!?](?=[\u4e00-\u9fff\s]|$)|[\u4e00-\u9fff]:(?=[\u4e00-\u9fff])/;
  const words = /簡報|講者|待補|整理中|TODO|真實世界資產/;
  const seen = (v, where) => {
    if (Array.isArray(v)) v.forEach((x) => seen(x, where));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!['u', 'u2', 'page', 'lic_url', 'l', 's'].includes(k)) seen(x, where); });
    else if (typeof v === 'string' && (half.test(v) || words.test(v))) bad.push(`${where}：${v.match(half)?.[0] ?? v.match(words)[0]} ← ${v.slice(0, 60)}`);
  };
  pages.forEach((p) => seen(p, p.file));
  for (const f of ['ai_views', 'generations', 'industry', 'glossary']) seen(json(`_data/se_library/${f}.json`), f);
  entryYml.split(/\r?\n/).filter((l) => !l.trim().startsWith('#')).forEach((l) => { if (words.test(l)) bad.push(`se_entry.yml：${l}`); });
  assert.deepEqual(bad, []);
});

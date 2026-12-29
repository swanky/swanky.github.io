// 教育訓練區（/education/ 底下每一頁）的共用規則：同一套導覽、用詞、標題長度、互連、企業培訓入口、結構化資料、分享圖、給 AI 讀的目錄、事件觀測、版面穩定。
// 站主 2026-12-25：「後來多了蠻多子區域, 需要試著統一整區的風格樣式」「變現絕對是本區的最主要目標」。
// npm test 不裝套件，yml 用規則直接抓；畫面本身另外用瀏覽器看（.agents/skills/site-verify）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const walk = (d) => readdirSync(join(ROOT, d), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath ?? e.path, e.name).slice(ROOT.length).replaceAll('\\', '/'));
const val = (fm, k) => fm.match(new RegExp(`^${k}: *(.+?) *$`, 'm'))?.[1].replace(/^(["'])(.*)\1$/, '$2');
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);

/* 每一頁：檔案、內容、front matter、版型、網址。轉址頁（layout: null）和搬走的頁（moved-topic）不算 */
const urlOf = (f, fm) => val(fm, 'permalink') ?? (f.startsWith('_web3_wiki/') ? `/education/crypto/wiki/${val(fm, 'wiki_id')}/` : f.startsWith('_se_library/') ? `/education/software-engineering/${f.slice(12, -3)}/` : `/${f.replace(/index\.(html|md)$/, '').replace(/\.html$/, '/')}`);
const pages = [...walk('education').filter((f) => /\.(html|md)$/.test(f)), ...walk('_web3_wiki'), ...walk('_se_library')].map((f) => {
  const s = read(f), fm = s.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  return { f, s, fm, url: urlOf(f, fm), layout: f.startsWith('_web3_wiki/') ? 'wiki-entry' : f.startsWith('_se_library/') ? 'se-item' : val(fm, 'layout') };
}).filter((p) => p.layout && p.layout !== 'null' && p.layout !== 'moved-topic');
const byUrl = new Map(pages.map((p) => [p.url, p]));
const layouts = Object.fromEntries([...new Set(pages.map((p) => p.layout))].map((l) => [l, read(`_layouts/${l}.html`)]));
const own = pages.filter((p) => !['se-item', 'wiki-entry'].includes(p.layout)); // 自己寫內文的頁，圖書館與知識庫條目以外

const zone = read('_data/edu_zone.yml'), links = read('_data/edu_links.yml'), learn = read('_data/ai_learn.yml');
const agentic = read('_data/courses/agentic_engineering.yml'), web3c = read('_data/courses/web3_enterprise.yml');
const part = (yml, key) => yml.split(/\n(?=[a-z_]+:)/).find((x) => x.startsWith(`${key}:`) || x.includes(`\n${key}:`)) ?? '';
const band = [...part(zone, 'band').matchAll(/^ {2}- \{u: (\S+?),(?: (l|f|p): "?(\w+)"?,) h: "(.+)"\}$/gm)].map((m) => ({ u: m[1], k: m[2], v: m[3], h: m[4] }));
const lists = [...part(zone, 'lists').matchAll(/^ {2}(\/\S+): \[(.+)\]$/gm)].map((m) => [m[1], m[2].split(', ')]);
const resources = all(part(zone, 'resources'), /^ {2}(\/\S+): /gm);
const titles = new Map([...part(links, 'titles').matchAll(/^ {2}(\/\S+): "(.+)"$/gm)].map((m) => [m[1], m[2]]));
const og = JSON.parse(read('_data/edu_og.json'));

test('抓得到整區的頁面', () => {
  assert.ok(pages.length > 430, `只抓到 ${pages.length} 頁，規則可能失效了`);
  assert.equal(byUrl.size, pages.length, '有兩頁用同一個網址');
  assert.ok(band.length > 50 && titles.size > 100 && lists.length === 4 && resources.length > 10);
});

test('路徑和麵包屑只有一份，根節點叫「主頁」，第二層叫「教育訓練」', () => {
  const nav = read('_includes/education/zone-nav.html');
  assert.match(nav, /assign bn = '主頁' \| split/); assert.match(zone, /^ {2}\/education\/: 教育訓練$/m);
  assert.match(read('_layouts/default.html'), /include education\/zone-nav\.html/);
  assert.match(read('_includes/breadcrumbs-jsonld.html'), /if page\.breadcrumbs and bc_top\[1\] != 'education'/, '其他區共用的那一份，在教育訓練區不能輸出');
  const twice = [...Object.entries(layouts), ...pages.map((p) => [p.f, p.s])].filter(([, s]) => /BreadcrumbList/.test(s)).map(([n]) => n);
  assert.deepEqual(twice, [], '這幾頁自己又輸出一次麵包屑。整區共用 _includes/education/zone-nav.html，短名用 front matter 的 crumb');
});

test('中間層的名稱都找得到，路徑不會少一層', () => {
  const names = new Set([...all(part(zone, 'names'), /^ {2}(\/\S+): /gm), ...all(learn, /^ {4}url: (\S+)$/gm)]);
  const noPage = new Set(['/education/ai/learn/', '/education/crypto/learn/', '/education/software-engineering/learn/', '/education/modeling/cases/']); // 只是資料夾，沒有自己的頁
  const miss = new Set();
  for (const p of pages) { const seg = p.url.split('/').filter(Boolean); for (let i = 1; i < seg.length; i += 1) { const u = `/${seg.slice(0, i).join('/')}/`; if (!names.has(u) && !noPage.has(u)) miss.add(u); } }
  assert.deepEqual([...miss], [], '到 _data/edu_zone.yml 的 names 補上名稱');
});

/* 搜尋結果大約顯示 30 個中文字，後面會被截掉。英數字約半個字寬 */
const width = (t) => [...t].reduce((n, c) => n + (c.codePointAt(0) > 0x2e7f ? 1 : 0.52), 0);
test('標題不會長到被搜尋結果截掉，品牌只出現一次', () => {
  const head = read('_includes/head.html'); assert.match(head, /｜史旺基/);
  const full = (p) => { const t = val(p.fm, 'seo_title') ?? val(p.fm, 'title') ?? ''; return /史旺基|Swanky/.test(t) ? t : `${t}｜史旺基`; };
  const long = pages.filter((p) => width(full(p)) > (p.layout === 'se-item' ? 38.5 : 36.5)).map((p) => `${width(full(p)).toFixed(0)}　${p.f}　${full(p)}`);
  assert.deepEqual(long, [], `在 front matter 寫一個短一點的 seo_title：關鍵字放前面，單元名稱放不下就不放\n${long.join('\n')}`);
  const seen = new Map(); for (const p of pages) { const t = full(p); assert.ok(!seen.has(t), `${p.f} 和 ${seen.get(t)} 的標題一樣`); seen.set(t, p.f); }
  assert.deepEqual(pages.filter((p) => /^(史旺基|Swanky)/.test(full(p))).map((p) => p.f), [], '主題放前面，站名放最後');
  const act = pages.filter((p) => /第[一二三四五六七八0-9 ]+幕/.test(val(p.fm, 'seo_title') ?? '')).map((p) => p.f);
  assert.deepEqual(act, [], '搜尋的人不知道「第三幕」是什麼，標題寫題目就好');
});

test('跳著讀也看得懂：小標不用前文才懂的代號', () => {
  const src = [...own.map((p) => [p.f, p.s]), ...walk('_includes').filter((f) => /^_includes\/(se-|after-ai|education|ai-learn|wiki)/.test(f) && f.endsWith('.html')).map((f) => [f, read(f)]), ...['_data/se_timeline.yml', '_data/se_figs.yml', '_data/edu_links.yml'].map((f) => [f, read(f)])];
  const bad = src.filter(([, s]) => /金點|亮著的那一格|往後挪了一格/.test(s)).map(([n]) => n);
  assert.deepEqual(bad, [], '從搜尋結果直接點進來的人沒看過前面那張圖。寫「最難的階段」「第 N 階段」');
});

test('每一頁讀到一半和讀完，都看得到企業培訓', () => {
  const none = { '/education/': '自己有配課表', '/education/agentic-engineering/': '這一頁就是企業培訓', '/education/crypto/enterprise/': '這一頁就是企業培訓', '/education/modeling/': '模特兒的一對一課程，不推企業培訓', '/education/modeling/cases/selfie-to-camera/': '模特兒的案例', '/education/modeling/second-shot/': '模特兒的互拍練習' };
  const miss = pages.filter((p) => !none[p.url] && !/education\/team-band\.html/.test(p.s) && !/education\/team-band\.html/.test(layouts[p.layout])).map((p) => p.f);
  assert.deepEqual(miss, [], '在兩個段落之間加 {% include education/team-band.html %}');
  assert.match(read('_layouts/default.html'), /include education\/zone-end\.html/);
  const off = Object.fromEntries(pages.filter((p) => val(p.fm, 'zone_end')).map((p) => [p.url, val(p.fm, 'zone_end')]));
  assert.deepEqual(off, { '/education/agentic-engineering/': 'false', '/education/crypto/enterprise/': 'false', '/education/modeling/': 'next', '/education/modeling/cases/selfie-to-camera/': 'next', '/education/modeling/second-shot/': 'next' }, '只有企業課程與模特兒區不放頁尾的企業培訓');
  assert.match(read('education/index.html'), /'\/contact\/\?service=agentic_engineering_training&from=edu_hub_hero' \| relative_url/);
});

test('培訓帶對到的課都存在，每一句都不一樣', () => {
  const lesson = new Set(all(part(agentic, 'lessons'), /^ {2}- id: "(\d+)"$/gm)), formats = all(part(agentic, 'formats'), /^ {2}- (?:id|name): (.+)$/gm).length, paths = new Set(all(part(web3c, 'paths'), /^ {2}- id: "?(\w)"?$/gm));
  assert.equal(lesson.size, 9); assert.ok(formats >= 3); assert.deepEqual([...paths], ['A', 'B', 'C']);
  for (const b of band) {
    assert.ok(pages.some((p) => p.url.startsWith(b.u)), `${b.u} 底下沒有任何一頁`);
    if (b.k === 'l') assert.ok(lesson.has(b.v), `${b.u} 的第 ${b.v} 堂不存在`); else if (b.k === 'p') assert.ok(paths.has(b.v), b.u); else assert.ok(+b.v <= 2, b.u);
  }
  assert.equal(new Set(band.map((b) => b.h)).size, band.length, '有兩頁寫了同一句話'); assert.equal(new Set(band.map((b) => b.u)).size, band.length);
  assert.doesNotMatch(band.map((b) => b.h).join(), /元|折扣|優惠|限時|保證/, '培訓帶不寫價格和保證');
});

test('頁尾的相鄰主題：頁面存在、有名字、同一列理由不重複，三個區互相連得到', () => {
  const rows = part(links, 'links').split(/\n(?= {2}- for:)/).slice(1).map((r) => ({ for: r.match(/for: \[(.+?)\]/)?.[1].split(', ') ?? all(r, /^ {6}- (\/\S+)$/gm), to: [...r.matchAll(/^ {6}- \[(\/[^,]+), "(.+)"\]$/gm)].map((m) => [m[1], m[2]]) }));
  assert.ok(rows.length > 40, `只抓到 ${rows.length} 列`);
  for (const u of titles.keys()) assert.ok(byUrl.has(u) || existsSync(join(ROOT, u, 'index.html')), `titles 裡的 ${u} 沒有這一頁`);
  const cross = new Set(), z = (u) => u.split('/')[2];
  for (const r of rows) {
    assert.ok(r.for.length && r.to.length >= 2, `${r.for} 至少要兩個去處`);
    for (const f of r.for) assert.ok(pages.some((p) => p.url.startsWith(f)), `${f} 底下沒有任何一頁`);
    for (const [u, why] of r.to) { assert.ok(titles.has(u), `${u} 沒有名字`); assert.ok(why.length >= 8, `${u} 的理由太短`); for (const f of r.for) cross.add(`${z(f)}→${z(u)}`); }
    assert.equal(new Set(r.to.map((x) => x[1])).size, r.to.length, `${r.for} 有兩個理由一樣`); assert.equal(new Set(r.to.map((x) => x[0])).size, r.to.length, `${r.for} 連了同一頁兩次`);
  }
  for (const a of ['ai', 'software-engineering', 'crypto']) for (const b of ['ai', 'software-engineering', 'crypto']) if (a !== b) assert.ok(cross.has(`${a}→${b}`), `${a} 沒有連到 ${b}`);
  const covered = pages.filter((p) => p.url !== '/education/' && val(p.fm, 'zone_end') !== 'false' && !rows.some((r) => r.for.some((f) => p.url.startsWith(f)))).map((p) => p.url);
  assert.deepEqual(covered, [], '這幾頁讀完沒有相鄰主題');
});

test('每一頁都說得出自己是什麼：結構化資料不能只有麵包屑', () => {
  const byLayout = (l) => /ld\+json|-jsonld\.html/.test(layouts[l]) || ['ai-learn-chapter', 'ai-wiki', 'se-diagram'].includes(l);
  const listed = new Set([...lists.map(([u]) => u), ...resources]);
  const bare = pages.filter((p) => !byLayout(p.layout) && !listed.has(p.url) && !/ld\+json|-jsonld\.html/.test(p.s) && !val(p.fm, 'course_name') && !val(p.fm, 'course_name_full')).map((p) => p.f);
  assert.deepEqual(bare, [], '到 _data/edu_zone.yml 的 lists 或 resources 加一行');
  for (const [u, to] of lists) { assert.ok(byUrl.has(u)); for (const x of to) assert.ok(byUrl.has(x) && titles.has(x), `${u} 列了 ${x}，頁面或名稱不存在`); }
  for (const u of resources) assert.ok(byUrl.has(u), u);
});

test('分享出去每一頁都有自己的圖，大廳那張和首屏同一句標題', () => {
  const has = (p) => val(p.fm, 'og_image') ?? val(p.fm, 'cover_image') ?? og[p.url]?.i;
  const none = pages.filter((p) => !has(p)).map((p) => p.url);
  assert.deepEqual(none, [], '重跑 python -X utf8 tools/build-edu-og.py（新頁面要先在腳本裡挑一張插畫）');
  const lost = pages.filter((p) => !existsSync(join(ROOT, has(p)))).map((p) => `${p.url} ${has(p)}`); assert.deepEqual(lost, [], '圖檔不存在');
  for (const [u, x] of Object.entries(og)) { assert.ok(byUrl.has(u), `edu_og.json 有 ${u}，但沒有這一頁`); assert.ok(x.a.length > 4, `${u} 沒有替代文字`); }
  assert.deepEqual(walk('assets/img/edu/og').filter((f) => !Object.values(og).some((x) => x.i === `/${f}`)), [], '沒有人用的分享圖');
  const tool = read('tools/build-edu-og.py');
  for (const m of tool.matchAll(/^ {4}'(\/education\/\S*)': \('[\w-]+', '\w+', '\w+', '.+?', '(.+?)', /gm)) assert.ok(byUrl.get(m[1]).s.replaceAll('｜', '').includes(`title="${m[2].replaceAll('｜', '')}"`), `${m[1]} 的首屏標題改了，分享圖要重做`); // 斷行可以不同，字要一樣
});

test('給 AI 讀的目錄涵蓋每一頁', () => {
  const groups = [...part(zone, 'llms').matchAll(/\{t: (.+?), in: \[(.+?)\], not: \[(.*?)\]\}/g)].map((m) => ({ t: m[1], in: m[2].split(', '), not: m[3] ? m[3].split(', ') : [] }));
  assert.equal(groups.length, 5);
  const inGroups = (u) => groups.filter((g) => g.in.some((x) => u.includes(x)) && !g.not.some((x) => u.includes(x))).length;
  assert.deepEqual(pages.filter((p) => p.url !== '/education/' && inGroups(p.url) !== 1).map((p) => p.url), [], '每一頁剛好屬於一組');
  assert.match(read('llms.txt'), /https:\/\/swanky\.github\.io\/education\/llms\.txt/, '總目錄要連到教育區的完整清單');
  assert.match(read('education/llms.txt'), /^permalink: \/education\/llms\.txt$/m);
  for (const [u] of lists) assert.ok(read('llms.txt').includes(`(https://swanky.github.io${u})`), `llms.txt 少了 ${u}`);
});

test('頁面上寫的數量和實際內容一樣', () => {
  const mods = learn.split(/\n(?= {2}- slug: )/).slice(1).map((m) => ({ slug: m.match(/slug: (\S+)/)[1], url: m.match(/^ {4}url: (\S+)$/m)?.[1], n: all(m, /^ {6}- slug: (\S+)$/gm).length }));
  const acts = Object.fromEntries(mods.map((m) => [m.slug, m.n])), sum = (...x) => x.reduce((n, k) => n + acts[k], 0);
  const d = (u) => val(byUrl.get(u).fm, 'description');
  const ai = sum('ai-basics', 'prompt-writing', 'skill-tour', 'coding-agent-basics'), web3 = sum('money-wallet-exchange', 'bitcoin-and-cryptography', 'ethereum-tokens-nft', 'defi-and-stablecoins', 'rwa-prediction-web3');
  assert.match(d('/education/ai/'), new RegExp(`四站免費教材共 ${ai} 幕`)); assert.match(d('/education/ai/'), new RegExp(`${pages.filter((p) => p.layout === 'ai-wiki').length} 題 AI 知識庫`));
  assert.match(d('/education/crypto/'), new RegExp(`五站 ${web3} 幕`)); assert.match(d('/education/crypto/'), new RegExp(`${pages.filter((p) => p.layout === 'wiki-entry').length} 條 Web3 知識庫`));
  const hub = read('education/index.html'), names = { 'learn/from-zero': 'from-zero', 'ai-basics': 'ai-basics', 'prompt-writing': 'prompt-writing', 'skill-tour': 'skill-tour', 'money-wallet-exchange': 'money-wallet-exchange', 'bitcoin-and-cryptography': 'bitcoin-and-cryptography', 'ethereum-tokens-nft': 'ethereum-tokens-nft', 'defi-and-stablecoins': 'defi-and-stablecoins', 'rwa-prediction-web3': 'rwa-prediction-web3' };
  for (const [k, slug] of Object.entries(names)) { const m = hub.match(new RegExp(`\\}\\}${k}/"><b>[^<]+</b><span>(\\d+) 幕`)); assert.ok(m, `總入口的地圖少了 ${k}`); assert.equal(+m[1], acts[slug], `總入口寫 ${slug} 有 ${m[1]} 幕，實際 ${acts[slug]} 幕`); }
});

test('大廳每一幕的圖，就是那一頁開頭的插畫', () => {
  const rows = learn.split(/\n(?= {2}- slug: )/).slice(1).flatMap((m) => { const u = m.match(/^ {4}url: (\S+)$/m)?.[1]; return m.split(/\n(?= {6}- slug: )/).slice(1).filter((c) => /status: published/.test(c)).map((c) => [`${u}${c.match(/slug: (\S+)/)[1]}/`, c.match(/^ {8}img: (\S+)$/m)?.[1]]); });
  assert.ok(rows.length >= 53, `只抓到 ${rows.length} 幕`);
  for (const [u, img] of rows) { assert.ok(byUrl.has(u), u); assert.ok(byUrl.get(u).fm.includes(`src: ${img}.webp`), `${u} 的開場插畫不是 ${img}`); assert.ok(existsSync(join(ROOT, `${img}-768.webp`)), `${img}-768.webp`); }
});

test('標了斷點的大標題，拿掉「｜」和原本的標題一字不差', () => {
  const rows = [...learn.matchAll(/^ +(?:- )?title: (.+)\n +kt: (.+)$/gm)].map((m) => [m[1], m[2]]); assert.ok(rows.length >= 15, `只抓到 ${rows.length} 個`);
  for (const p of pages) { const k = val(p.fm, 'kt'); if (k && p.layout !== 'se-item') rows.push([val(p.fm, 'title'), k]); }
  assert.ok(rows.length >= 26, `只抓到 ${rows.length} 個`);
  for (const [t, k] of rows) assert.equal(k.replaceAll('｜', ''), t);
});

test('標題不把詞拆成兩行：全區共用同一條規則，標了斷點的版型都有接上', () => {
  const css = read('assets/css/edu-zone.css');
  assert.match(css, /main :is\(h1, h2\) \{ word-break: keep-all; overflow-wrap: break-word; \}/, 'h3 不要套，窄欄裡的英文名字會變成一個字母一行');
  assert.match(css, /\.kt \{ display: inline-block; max-width: 100%; \}/, '沒有 max-width，手機上長一點的段落會超出畫面');
  for (const l of ['ai-wiki', 'wiki-entry', 'se-diagram', 'ai-learn-chapter']) assert.match(layouts[l], /<h1>\{% include education\/kt\.html t=\w+\.kt plain=\w+\.title %\}<\/h1>/, l);
});

test('中段企業培訓帶的圖不裁切，字底下淡出', () => {
  // 原本寫 52%，被 .education-page img 的 100% 蓋掉：四百多頁的字壓在圖上，平板最差對比只有 1.2（12-29 改成淡出）
  const i = read('assets/css/edu-zone.css').match(/\n\.ez-band__i \{([^}]*)\}/)[1]; assert.match(read('assets/css/education.css'), /\.education-page img \{ max-width: 100%; \}/);
  assert.match(i, /max-width: 100%;/, '寫別的值，有 education-page 的頁和沒有的頁會長得不一樣');
  assert.match(i, / mask: linear-gradient\(270deg, #000 min\(54%, var\(--in\)\), transparent min\(100%, var\(--out\)\)\);/); assert.match(i, /--in: .*cqw.*--out: .*cqw/);
});

test('不在字間換行的標題，在 Safari 也會換行', () => {
  // Safari 遇到 word-break: keep-all 只在空格換行，標點後面要由程式補斷點；沒補的時候，培訓帶 58 句有 40 句、五個入口頁共五十處在手機上衝出畫面（12-29 修）
  const js = read('assets/js/edu-zone.js'); const list = js.match(/if \(stuck\) document\.querySelectorAll\('([^']+)'\)/)[1]; for (const k of ['.ez-band__h', '.pl__q label span', '.one :is(b, small)', '.st__a a', '.tx a', '.lx-h__f b']) assert.ok(list.includes(k), k); assert.ok(js.indexOf('if (stuck)') < js.indexOf('if (dict) { tidy()'), '要先補標點後面的斷點，再處理比一行還長的段落');
  assert.match(js, /'main :is\([^)]*, \.ez-band__h\)'/, '一段比一行還長時，要補詞和詞中間的斷點');
  assert.match(read('assets/css/edu-zone.css').match(/\n\.ez-band__h \{([^}]*)\}/)[1], /word-break: keep-all; overflow-wrap: break-word;/, '程式沒跑時也不能衝出畫面');
  assert.doesNotMatch(read('_includes/education/team-band.html'), /<wbr>/, '斷點不要寫進 HTML：Firefox 會改斷在不自然的地方');
  assert.match(read('assets/js/edu-hub.js'), /textContent\.replace\(\/\\u200b\/g, ''\)/, '補進去的零寬空格不能跟著帶進洽詢內容');
  assert.match(read('assets/css/edu-hall.css'), /\n\.tx \{[^}]*\} \.tx a \{[^}]*word-break: keep-all; overflow-wrap: anywhere;/, '文章標題很長，欄位要縮得下去');
});

test('章節頁的段落不套疊，培訓帶才插得進中間', () => {
  for (const p of pages.filter((x) => x.layout === 'ai-learn-chapter')) { let depth = 0; for (const m of p.s.matchAll(/<(\/?)section\b/g)) { depth += m[1] ? -1 : 1; assert.ok(depth <= 1 && depth >= 0, `${p.f} 的 <section> 裡面又有 <section>`); } assert.equal(depth, 0, p.f); }
});

test('總入口「用課堂上教的方法做的」每一句都查得到', () => {
  const y = read('_data/edu_proof.yml'), items = y.split(/\n(?= {2}- l: )/).slice(1); assert.equal(items.length, 9);
  for (const it of items) {
    const q = it.match(/^ {4}quote: (.+)$/m)[1], file = it.match(/^ {4}file: (\S+)$/m)?.[1], sha = it.match(/^ {4}commit: (\S+)$/m)?.[1];
    if (file) assert.ok(read(file).includes(q), `${file} 裡找不到「${q}」`);
    else { let msg; try { msg = execFileSync('git', ['show', '-s', '--format=%B', sha], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { continue; } assert.ok(msg.includes(q), `${sha} 的紀錄裡找不到「${q}」`); } // 只抓最新一版的環境沒有舊紀錄，跳過
  }
});

test('企業培訓頁那四份檔案，每一行都在原檔裡', () => {
  const items = read('_data/edu_files.yml').split(/\n(?=- id: )/).slice(1); assert.deepEqual(items.map((x) => x.match(/^- id: (\S+)/)[1]), ['rules', 'bar', 'checks', 'log']);
  const plain = (t) => t.replaceAll('**', '').replaceAll('`', ''), agents = plain(read('AGENTS.md')), me = read('tests/edu-zone.test.mjs');
  for (const it of items) {
    const id = it.match(/^- id: (\S+)/)[1], lines = all(it.slice(it.indexOf('\n  lines:')), /^ {4}- (.+)$/gm), at = ['x', 'y'].map((k) => Number(it.match(new RegExp(`^  ${k}: ([\\d.]+)$`, 'm'))[1]));
    assert.equal(lines.length, 5, id); assert.ok(at.every((v) => v > 5 && v < 95), `${id} 的位置在圖外面`);
    for (const t of lines) {
      if (id === 'rules') assert.ok(agents.includes(t), `AGENTS.md 裡找不到「${t}」`);
      if (id === 'bar') assert.ok(agents.includes(`| ${t.replace('｜', ' | ')} |`), `十項標準的表裡找不到「${t}」`);
      if (id === 'checks') assert.ok(me.includes(`test('${t}'`), `沒有「${t}」這道檢查`);
      if (id === 'log') { const [when, sha, msg] = t.split('｜'); let real; try { real = execFileSync('git', ['show', '-s', '--date=format:%m/%d %H:%M', '--format=%cd｜%s', sha], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { continue; } assert.ok(real.startsWith(`${when}｜`) && real.includes(msg), `${sha} 實際是「${real}」`); } // 只抓最新一版的環境沒有舊紀錄，跳過
    }
  }
});

test('給客人看的頁面不連到規則檔 AGENTS.md（站主 2026-12-25 決定：裡面有內部規則）', () => {
  const at = ['_data/edu_proof.yml', '_data/edu_files.yml', 'enterprise/index.html', 'technical/ai-agent-consulting/index.html', ...walk('education'), ...walk('_includes/education')].filter((f) => /\.(html|yml|md)$/.test(f) && /swanky\.github\.io\/blob\/[^"'\s]*(AGENTS|CLAUDE)\.md/.test(read(f)));
  assert.deepEqual(at, []);
  for (const it of read('_data/edu_proof.yml').split(/\n(?= {2}- l: )/).slice(1)) assert.ok(/^ {4}u: /m.test(it) !== /^ {4}from: /m.test(it), `有連結就寫 u、沒有就寫 from：${it.slice(0, 40)}`);
});

test('兩個企業培訓頁都寫了能不能到公司上課，也都有高通競賽', () => {
  const PLACE = '可以到公司上課，雙北為主，外縣市另外談。上課時段需要另外討論。';
  for (const [page, data] of [['education/agentic-engineering/index.html', agentic], ['education/crypto/enterprise.html', read('_data/courses/web3_enterprise.yml')]]) { assert.ok(read(page).includes(PLACE), page); assert.ok(data.includes(`a: "${PLACE}"`), `${page} 的常見問題`); assert.match(read(page), /include education\/who-award\.html/); }
  const ev = read('_data/enterprise_evidence.yml'); assert.match(ev, /title: 高通台灣創新競賽 2019 第二名（團隊）\n {2}desc: 把資料上鏈做進晶片層級的物聯網應用。/); assert.ok(read('technical/index.html').includes('高通台灣創新競賽'), '技術頁的出處不見了');
});

/* yml 裡「  - key: 值」這種清單，一列一個物件 */
const rowsOf = (yml, key) => part(yml, key).split(/\n(?= {2}- )/).slice(1).map((r) => Object.fromEntries([...r.matchAll(/^ {2}(?:- | {2})(\w+): "?(.*?)"?$/gm)].map((m) => [m[1], m[2]])));

/* 2026-12-27 把 AI 教學移到第一列，大廳用「第幾列」取的年資就變成「在大學教了 Web3 主題 年區塊鏈」（12-29 修） */
test('企業證據用 id 找那一列，不用第幾列；大廳的授課年資取自東吳', () => {
  const at = [...walk('education'), ...walk('enterprise'), ...walk('technical'), ...walk('_includes'), ...walk('_layouts'), 'index.html'].filter((f) => /\.(html|md)$/.test(f) && /enterprise_evidence\.rows\s*(\[|\.(first|last)\b|\|\s*(first|last)\b)/.test(read(f)));
  assert.deepEqual(at, []);
  assert.match(rowsOf(read('_data/enterprise_evidence.yml'), 'rows').find((r) => r.id === 'soochow').meta, /^\d+ 年$/);
  assert.match(read('education/index.html'), /enterprise_evidence\.rows \| where: 'id', 'soochow' \| first/);
});

test('九堂課都有白話的說法，交付線每一道門都對得到一堂課', () => {
  const lessons = rowsOf(agentic, 'lessons'), gates = rowsOf(agentic, 'gates'); assert.equal(lessons.length, 9); assert.equal(gates.length, 5);
  for (const l of lessons) { assert.ok(l.plain && l.plain_take, `第 ${l.id} 堂少了 plain 或 plain_take`); assert.doesNotMatch(l.plain + l.plain_take, /[a-z]{4,}/i, `第 ${l.id} 堂的白話說法還有英文術語`); }
  for (const f of rowsOf(agentic, 'formats')) assert.ok(f.plain, `${f.name} 少了 plain`);
  for (const g of gates) { assert.ok(lessons.some((l) => l.id === g.l), `「${g.name}」對到的第 ${g.l} 堂不存在`); assert.ok(g.name.split('｜').length === 2 && g.miss && g.say, g.name); }
  assert.equal(new Set(gates.map((g) => g.l)).size, 5, '兩道門對到同一堂課');
  /* 門的位置寫在兩個地方（按鈕用百分比、動畫用像素），要對得上，不然方塊會從門柱穿過去 */
  const css = read('_includes/education/line.html').match(/assign dl_x = '([\d.,]+)'/)[1].split(',').map(Number), js = read('assets/js/edu-line.js').match(/CX = \[([\d., ]+)\]/)[1].split(',').map(Number);
  assert.equal(css.length, 5); css.forEach((x, i) => assert.ok(Math.abs((x * 1672) / 100 - js[i]) < 1.5, `第 ${i + 1} 道門：按鈕在 ${((x * 1672) / 100).toFixed(1)}，動畫在 ${js[i]}`));
});

test('課程建議單的 96 種答案都排得出來，短的方案不寫九堂課才有的成果', () => {
  const js = read('assets/js/edu-hub.js'), cut = (a, b) => { const i = js.indexOf(a); assert.ok(i > 0, a); return js.slice(i, js.indexOf(b, i)); };
  const D = { formats: rowsOf(agentic, 'formats'), lessons: rowsOf(agentic, 'lessons'), paths: rowsOf(web3c, 'paths'), shorts: rowsOf(web3c, 'formats'), modules: rowsOf(web3c, 'modules') };
  assert.equal(D.formats.length, 3); assert.equal(D.paths.length, 3); assert.ok(D.modules.length >= 13);
  const make = new Function('D', 'val', 'least', `${cut('const PICK', 'const val')}${cut('const plan', 'const brief')}return plan();`), hub = read('education/index.html');
  const who = ['主管與決策者', 'PM、企劃、行銷', '工程與技術團隊', '跨部門團隊'], why = ['tool', 'ship', 'keep', 'A', 'B', 'C'], time = ['0', '1', '2', ''];
  for (const x of [...who.map((w) => `${w}:`), ...why.map((w) => `${w}:`)]) assert.ok(hub.includes(x), `頁面上沒有「${x}」這個選項`);
  for (const a of who) for (const b of why) for (const c of time) {
    const p = make(D, (k) => ({ who: a, why: b, time: c })[k], (d) => parseInt(d, 10)), t = `${a}／${b}／${c || '還不確定'}`;
    assert.doesNotMatch(JSON.stringify(p), /undefined|null|NaN/, t); assert.ok(p.key.length && p.key.every(Boolean) && p.name && p.text && p.note, t);
    if (p.service === 'agentic_engineering_training') { const f = D.formats[2], full = p.name.endsWith(f.duration); assert.equal(p.take.length, full ? 3 : 0, `${t}：只有九堂才列帶走的成果`); assert.equal(p.state, full ? '企業試辦方案' : '', t); assert.equal(p.text, D.formats.find((x) => p.name.endsWith(x.duration)).plain, t); if (c === '' && a === '主管與決策者') assert.ok(p.name.startsWith(D.formats[0].name), `${t}：主管先從導入工作坊開始（常見問題的說法）`); }
    else if (c === '0') assert.ok(p.name.includes(D.shorts[0].duration), `${t}：只排得出 2–3 小時，就不能排十幾小時的路徑`);
    if (c === '0' || c === '1') assert.doesNotMatch(p.name, /九|9 堂/, t);
  }
});

test('共用元件不會蓋掉頁面的變數', () => {
  // Jekyll 的 include 和頁面共用同一組變數，元件裡 assign 了同名的，頁面後半段讀到的就是元件的值，而且不會報錯。2026-12-25 企業培訓頁的常見問題因此整段消失。元件的變數一律加自己的前綴（tf_、dl_、tv_…）
  const sets = (s) => all(s, /\{%-?\s*(?:assign|capture)\s+([\w-]+)/g), calls = (s) => all(s, /\{%-?\s*include\s+([\w./-]+\.html)/g).map((x) => `_includes/${x}`).filter((x) => existsSync(join(ROOT, x)));
  const deep = (f, seen = new Set()) => { for (const c of calls(read(f))) if (!seen.has(c)) { seen.add(c); deep(c, seen); } return seen; };
  const bad = [];
  for (const f of [...own.map((p) => p.f), ...Object.keys(layouts).map((l) => `_layouts/${l}.html`), '_layouts/default.html']) { const mine = new Set(sets(read(f))); for (const c of deep(f)) if (c.startsWith('_includes/education/')) for (const v of sets(read(c))) if (mine.has(v)) bad.push(`${f} 和 ${c} 都用了 ${v}`); }
  assert.deepEqual([...new Set(bad)], []);
  assert.match(read('education/software-engineering/timeline/index.html'), /assign diagrams = site\.data\.se_learn\.diagrams/, '時間軸的五張圖解連結要先有這一份清單，少了它連結會整排不見');
});

test('插畫和小圖的檔案都在', () => {
  const src = [...own.map((p) => [p.f, p.s]), ...walk('_includes/education').map((f) => [f, read(f)]), ...['assets/css/edu-zone.css', 'assets/css/edu-hall.css', 'assets/css/edu-course.css'].map((f) => [f, read(f)])];
  const lost = src.flatMap(([f, s]) => all(s, /(\/assets\/img\/edu\/[\w./-]+\.(?:webp|jpg|png|svg))/g).filter((u) => !existsSync(join(ROOT, u))).map((u) => `${f} ${u}`));
  assert.deepEqual([...new Set(lost)], []);
});

test('洽詢連結帶的主題，洽詢頁都認得', () => {
  const form = read('contact/index.html'), known = new Set(JSON.parse(read('_data/contact_topics.json')).map(t => t.id)); assert.ok(known.size >= 8, `只抓到 ${known.size} 種`);
  const src = [...own.map((p) => [p.f, p.s]), ...walk('_includes/education').map((f) => [f, read(f)])], bad = src.flatMap(([f, s]) => all(s, /\/contact\/[^"]*?service=([a-z0-9_]+)/g).filter((x) => !known.has(x)).map((x) => `${f} ${x}`));
  assert.deepEqual(bad, []);
  assert.match(form, /edu_\(planner\|format\)/, '總入口的建議單和企業培訓頁的「談這一種」，都要把內容帶到洽詢頁');
  const paid = read('education/agentic-engineering/index.html'); assert.match(paid, /data-brief=/); assert.match(paid, /from=edu_format/);
});

test('圖片都先留好位置，載入時版面不會跳', () => {
  const src = [...own.map((p) => [p.f, p.s]), ...Object.entries(layouts), ...walk('_includes').filter((f) => /^_includes\/(se-|after-ai|education|ai-learn|wiki|bitcoin-atlas|agent-lab)/.test(f) && f.endsWith('.html')).map((f) => [f, read(f)])];
  const ok = { 'education/crypto/learn/agent-payments-and-prediction/index.html': /<img alt="">/, '_includes/education/living.html': /^<img>$/ }; // 放大圖的對話框，打開才載入；living.html 是註解裡的說明文字
  const bad = src.flatMap(([f, s]) => all(s, /(<img\b(?:\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}|[^>"'{]|"[^"]*"|'[^']*')*>)/g).filter((t) => !(/\bwidth=/.test(t) && /\bheight=/.test(t)) && !/dims=true|education\/cover\.html/.test(t) && !ok[f]?.test(t)).map((t) => `${f}　${t.slice(0, 110)}`));
  assert.deepEqual(bad, [], `<img> 要寫 width 和 height（或 flickr/source.html 加 dims=true）\n${bad.join('\n')}`);
  assert.doesNotMatch(read('assets/css/edu-hall.css'), /\.has-hall/, '大廳的樣式不能等腳本加了 class 才生效，節點會從左上角跳過來（2026-12-25 量到 CLS .042）');
  assert.match(read('assets/css/edu-hall.css'), /\.hh::after \{ inset: 0 0 auto; width: 100%/, '有 max-height 又有 aspect-ratio 的絕對定位元素會被等比縮窄，平板右側會露出一條沒淡出的直邊');
  assert.match(read('_includes/head.html'), /classList\.add\('ae-js'\)/, '教材頁要在畫面出現之前就標記有腳本，翻牌卡才不會換一次排法（CLS .29）');
});

test('互動元件都有人記，事件對照表沒有失效的選擇器', () => {
  const js = read('assets/js/edu-zone.js'), map = js.slice(js.indexOf('const MAP'), js.indexOf('const note'));
  const inc = readdirSync(join(ROOT, '_includes')).filter((f) => /^(agent-lab|ai-|faq).*\.html$/.test(f)).map((f) => `_includes/${f}`);
  const files = [...['ai-learn', 'se-topic', 'se-learn', 'se-lib', 'after-ai', 'wiki', 'education', 'bitcoin-atlas'].flatMap((d) => walk(`_includes/${d}`)), ...inc, ...own.map((p) => p.f), ...Object.keys(layouts).map((l) => `_layouts/${l}.html`)].filter((f) => /\.(html|md)$/.test(f));
  const names = all(map, /\.([a-zA-Z][\w-]*)/g), attrs = all(map, /\[(data-[\w-]+)/g), heads = all(map, /class[\^*]="? ?([a-z]+-)/g), has = (s, c) => new RegExp(`(?<![\\w-])${c}(?![\\w-])`).test(s);
  assert.ok(names.length > 60, `只抓到 ${names.length} 個`);
  assert.match(js, /closest\('button, summary, \[role=tab\], \[role=button\]/, '圖書館內文的名詞是 span[role=button]，漏掉它兩百多頁都記不到');
  assert.ok(map.indexOf("'word_card'") < map.indexOf("'deeper'"), '名詞常常放在「往深一層」裡，要先比對名詞卡');
  const src = files.map(read).join('\n') + readdirSync(join(ROOT, 'assets/js')).filter((f) => f.endsWith('.js') && f !== 'edu-zone.js').map((f) => read(`assets/js/${f}`)).join('\n');
  assert.deepEqual([...new Set([...names, ...attrs])].filter((c) => !has(src, c)), [], 'assets/js/edu-zone.js 的 MAP 有找不到的元件');
  const miss = files.filter((f) => { const s = read(f); return /<button|<input|<select|<textarea/.test(s) && !names.some((c) => has(s, c)) && !attrs.some((a) => has(s, a)) && !heads.some((h) => new RegExp(`class="(?:[^"]* )?${h}`).test(s)) && !/data-ez-|type="?search/.test(s); });
  assert.deepEqual(miss, [], '這幾個檔有按鈕或輸入欄，卻沒有任何一種元件會記事件；到 assets/js/edu-zone.js 的 MAP 加一列');
});

test('對外文字不寫價格、不寫公司名，照品牌規則', () => {
  const src = [zone, links, agentic, read('_data/edu_proof.yml'), read('_data/edu_files.yml'), read('_data/edu_art.yml'), read('education/index.html'), read('education/agentic-engineering/index.html'), ...walk('_includes/education').map(read)].join('\n');
  assert.doesNotMatch(src, /真實世界資產|整理中|待補|TODO|SI 時代|橙皮書/);
  assert.doesNotMatch(read('_includes/education/zone-jsonld.html'), /worksFor/);
});

test('Web3 知識庫：沒有先備名詞的條目，不會印出只有標題的空框', () => {
  // 空的陣列在 Liquid 的 if 裡也算有值；2026-12-29 發現 6 條印出空的「先懂這幾個詞」
  assert.doesNotMatch(layouts['wiki-entry'], /if page\.prereq/, '先排好清單，有內容才放框'); assert.match(layouts['wiki-entry'], /\{% if pre != '' %\}\s*<div class="wk-prereq">/);
  const wiki = pages.filter((p) => p.layout === 'wiki-entry'), ids = new Set(wiki.map((p) => val(p.fm, 'wiki_id')));
  const lost = wiki.flatMap((p) => (val(p.fm, 'prereq') ?? '').replace(/[[\]]/g, '').split(',').map((x) => x.trim()).filter((x) => x && !ids.has(x)).map((x) => `${p.f} ${x}`)); assert.deepEqual(lost, [], '先備名詞對不到條目');
});

test('句子中間用的小元件，檔尾不能多一個換行', () => {
  // 檔尾的換行會變成連結後面的空格，手機上「，」「。」就會掉到下一行行首（2026-12-25 全區 117 處）
  for (const f of ['_includes/ai-learn/chref.html', '_includes/education/kt.html']) assert.match(read(f), /-%\}\s*$/, `${f}：最後一個標籤要寫成 -%}`);
});

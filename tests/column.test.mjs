// column.test.mjs — 技術專欄列表頁（夜裡的城市）與 Agentic Engineering 系列頁（上山的路）2026-12-26 改版後的守門。
// 守的是「發新文章時容易忘」的事：歸主題、做小圖，還有兩頁引用的檔案對不對得上。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const read = (p) => readFileSync(at(p), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const all = (text, re) => [...text.matchAll(re)];
const front = (text) => text.split(/^---$/m)[1] ?? '';

const posts = readdirSync(at('_posts')).filter((f) => /\.(md|html)$/.test(f)).map((f) => { const fm = front(read(`_posts/${f}`)); return { file: f, slug: f.replace(/^\d{4}-\d\d-\d\d-/, '').replace(/\.\w+$/, ''), cats: fm.match(/^categories:(.*)$/m)?.[1] ?? '', cover: fm.match(/^cover_image:\s*["']?([^"'\n]+)/m)?.[1]?.trim(), off: /^published:\s*false/m.test(fm) }; });
const technical = posts.filter((p) => /\btechnical\b/.test(p.cats) && !p.off);
const yml = read('_data/column.yml'); const [topicText, seriesText] = yml.split(/^series:$/m);
const topics = topicText.split(/^ {2}- id: /m).slice(1).map((t) => ({ id: t.match(/^\S+/)[0], name: t.match(/^ {4}name: (.+)$/m)[1], label: t.match(/^ {4}label: (.+)$/m)?.[1], line: t.match(/^ {4}line: (.+)$/m)?.[1], posts: t.match(/^ {4}posts: \[(.+)\]$/m)[1].split(',').map((s) => s.trim()), first: all(t, /\{slug: ([\w-]+), why: (.+?)\}/g).map(([, slug, why]) => ({ slug, why })) }));
const series = read('technical/agentic-engineering/index.html'); const seriesFront = front(series);
const stops = all(seriesFront.split(/^agentic_groups:$/m)[1], /^ {6}- (\S+)$/gm).map((m) => m[1]);

test('每篇技術專欄剛好歸在一個主題', () => {
  assert.equal(topics.length, 9);
  for (const p of technical) { const hit = topics.filter((t) => t.posts.includes(p.slug)); assert.equal(hit.length, 1, hit.length ? `${p.slug} 同時放在 ${hit.map((t) => t.name).join('、')}，只留一個` : `${p.slug} 還沒歸主題：把它加進 _data/column.yml 最合適的一個主題的 posts，列表頁那座城市才會為它亮一扇窗`); }
  for (const t of topics) for (const s of t.posts) assert.ok(technical.some((p) => p.slug === s), `_data/column.yml 的「${t.name}」列了 ${s}，但沒有這篇技術專欄`);
});

test('每個主題都有一句話說明，先讀的三篇在自己的主題裡、寫了為什麼先讀', () => {
  for (const t of topics) {
    assert.ok(t.line, t.name); assert.equal(t.first.length, 3, t.name); assert.equal(new Set(t.first.map((f) => f.slug)).size, 3, t.name);
    for (const f of t.first) { assert.ok(t.posts.includes(f.slug), `${t.name}：${f.slug}`); assert.match(f.why, /[。？]$/, f.slug); }
    if (t.label) assert.equal(t.label.replace(/<wbr>/g, '').replace(/&nbsp;/g, ' '), t.name, 'label 只是加了斷行位置，字要和 name 一樣');
  }
});

test('每張封面都有列表頁用的小圖', () => {
  const need = [...technical, ...posts.filter((p) => stops.includes(p.slug))];
  for (const p of need) if (p.cover) { const mini = p.cover.replace(/\.\w+$/, '-mini.webp'); assert.ok(existsSync(at(mini.slice(1))), `${p.slug} 缺小圖 ${mini}：執行 pwsh -File tools/make-cover-thumbs.ps1（或 python -X utf8 tools/make-cover-minis.py）`); }
});

test('四個系列的頁面與圖都在', () => {
  const rows = all(seriesText, /\{url: (\S+), name: (.+?), line: (.+?), image: (\S+?)\}/g); assert.equal(rows.length, 4);
  for (const [, url, , , image] of rows) { assert.ok(existsSync(at(image.slice(1))), image); assert.ok(existsSync(at(`${url.slice(1)}index.html`)), url); }
});

test('Agentic 系列：四種工作各先挑四篇，都在系列名單裡，並標出全系列的站號', () => {
  const block = seriesFront.split(/^agentic_starts:$/m)[1].split(/^agentic_groups:$/m)[0]; const roles = block.split(/^ {2}- who: /m).slice(1);
  assert.equal(roles.length, 4); assert.equal(stops.length, new Set(stops).size);
  for (const r of roles) { const list = all(r, /\{slug: ([\w-]+), why: (.+?)\}/g); assert.equal(list.length, 4, r.split('\n')[0]); for (const [, slug, why] of list) { assert.ok(stops.includes(slug), `${slug} 不在 agentic_groups`); assert.match(why, /[。？]$/, slug); } }
  assert.match(series, /第 \{\{ at \| plus: 1 \}\} 站/, '先讀的四篇要標出全系列第幾站');
  for (const id of ['#pr-lab', '#frame-lab']) assert.ok(series.includes(id), id);
  assert.match(series, /include poteto-reading\.html entry="agentic-engineering"/); assert.match(series, /越懂軟體工程、越有專案管理底子的人，越能把 AI 用出價值/);
});

test('清單的搜尋字留在瀏覽器裡，不送去統計', () => {
  const js = read('assets/js/survey/column.js'); assert.doesNotMatch(js, /search_term/); for (const [, args] of all(js, /\bsay\(([^;]*?)\);/g)) assert.doesNotMatch(args.replace(/word\.trim\(\)\.length/g, ''), /\bword\b|box2\.value/, args);
});

test('兩頁引用的樣式、程式、圖檔都在，同一支檔案同一個版本號', () => {
  const src = { 'technical/articles.html': read('technical/articles.html'), 'technical/agentic-engineering/index.html': series }; const seen = {};
  for (const [p, html] of Object.entries(src)) for (const [, u] of all(html, /['"](\/assets\/(?:img|css|js)\/[\w./-]+\.(?:webp|jpe?g|svg|css|js))/g)) assert.ok(existsSync(at(u.slice(1))), `${p} → ${u}`);
  for (const html of [...Object.values(src), ...readdirSync(at('assets/js/survey')).map((f) => read(`assets/js/survey/${f}`))]) for (const [, f, v] of all(html, /((?:survey|column|city|climb|terrain)\.(?:css|js))(?:' \| relative_url \}\})?\?v=([\d-]+)/g)) (seen[f] ||= new Set()).add(v);
  for (const [f, v] of Object.entries(seen)) assert.equal(v.size, 1, `${f} 有 ${[...v].join('、')}`);
  for (const f of ['column.css', 'city.js', 'climb.js', 'column.js']) assert.ok(seen[f], `${f} 沒有被引用`);
});

test('全站樣式：連結和按鈕不可以用 display:contents（鍵盤按 Tab 會整個跳過）', () => {
  const bad = [];
  for (const f of readdirSync(at('assets/css')).filter((n) => n.endsWith('.css'))) for (const [, sel] of all(read(`assets/css/${f}`).replace(/\/\*[\s\S]*?\*\//g, ''), /([^{}]+)\{[^{}]*display:\s*contents[^{}]*\}/g)) for (const one of sel.split(',')) if (/^(a|button|summary|input)\b/.test(one.trim().split(/[\s>+~]+/).pop())) bad.push(`${f}：${one.trim()}`);
  assert.deepEqual(bad, [], '把連結放進標題裡，再用 a::after 鋪滿整塊（參考 assets/css/column.css 的 .ca__l h3 a）');
});

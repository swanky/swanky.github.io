// press-layout.test.mjs — 媒體報導頁（/press/）2026-12-26 改版後的守門：報導資料、連結標示、照片尺寸、媒體名牆與檔案對不對得上。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url)); const read = (p) => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const page = read('press/index.html'); const css = read('assets/css/press.css'); const js = read('assets/js/press.js'); const yml = read('_data/press.yml'); const [wallText, yearsText] = yml.split(/^years:$/m);
const one = (t, k) => t.match(new RegExp(`^(?: {8})?${k}: (.+)$`, 'm'))?.[1];
const items = yearsText.split(/^ {6}- id: /m).slice(1).map((t) => ({ id: t.match(/^\S+/)[0], text: t, links: [...t.matchAll(/\{t: ([^,}]+)((?:, \w+: (?:"[^"]*"|[^,}]+))*)\}/g)].map(([, label, rest]) => ({ label, gone: /gone: true/.test(rest), kept: /kept: true/.test(rest), url: rest.match(/url: "([^"]+)"/)?.[1] })) }));

// jpg 的寬高直接讀檔頭，不需要另外裝套件
function jpg(file) { const b = readFileSync(at(file)); let i = 2; while (i < b.length) { const m = b[i + 1]; const n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; i += 2 + n; } throw new Error(file); }

test('每一則都有媒體、類型、標題和說明，代號不重複', () => {
  assert.ok(items.length >= 21, `只剩 ${items.length} 則`); assert.equal(new Set(items.map((e) => e.id)).size, items.length);
  for (const e of items) for (const k of ['source', 'kind', 'title', 'text']) assert.ok(one(e.text, k), `${e.id} 少了 ${k}`);
});

test('打得開的附網址，打不開的標「原文已失效」，連到網路存檔的要標出來', () => {
  for (const e of items) for (const l of e.links) {
    assert.ok(l.url || l.gone, `${e.id}：${l.label} 沒有網址，也沒有標 gone: true`);
    if (l.url) assert.match(l.url, /^(https:\/\/|\/)/, `${e.id}：${l.url}`); assert.equal(/web\.archive\.org/.test(l.url ?? ''), l.kept, `${e.id}：網路存檔要標 kept: true`);
  }
});

test('站內存檔頁都在，照片都在、寬高和檔案一致', () => {
  for (const e of items) { const save = one(e.text, 'save'); if (save) assert.ok(existsSync(at(`${save.slice(1, -1)}.html`)), `${e.id} 的存檔頁 ${save} 不在`); }
  const photos = [...yml.matchAll(/\{src: (\S+), w: (\d+), h: (\d+), alt: (.+?), cap: (.+?)\}/g)]; assert.ok(photos.length >= 5);
  for (const [, src, w, h, alt] of photos) { assert.deepEqual(jpg(src.slice(1)), { h: +h, w: +w }, src); assert.ok(alt.length > 10, src); }
});

test('媒體名牆的每個名字都連得到報導，每一家媒體也都在牆上', () => {
  const names = [...wallText.matchAll(/\{t: (.+?), to: ([\w-]+)\}/g)].map(([, t, to]) => ({ t, to })); assert.ok(names.length >= 15);
  for (const n of names) { const e = items.find((x) => x.id === n.to); assert.ok(e, `${n.t} 連到不存在的 ${n.to}`); assert.ok(one(e.text, 'source').startsWith(n.t.split(' ')[0]), `${n.t} 連到的是 ${one(e.text, 'source')}`); }
  const on = new Set(names.map((n) => one(items.find((x) => x.id === n.to).text, 'source'))); for (const e of items) if (one(e.text, 'source') !== '攝影雜誌') assert.ok(on.has(one(e.text, 'source')), `${one(e.text, 'source')} 不在名牆上：加進 wall，並重新量那一列的 n`);
});

test('滾筒讀得到要印的字；沒有 JavaScript、減少動態時內容照樣看得到', () => {
  assert.match(page, /<h1 id="pr-h" data-ink>/); assert.ok((page.match(/data-ink/g) || []).length >= 5); assert.match(js, /\[data-ink\]/);
  assert.match(css, /@media \(scripting: enabled\) and \(prefers-reduced-motion: no-preference\) \{[^@]*pr-feed/, '進場只在有程式、沒有要求減少動態時才跑'); assert.match(css, /\.pr\.is-live \.pp__i::after/, '四色疊印只在程式跑起來後才蓋上去');
  assert.match(css, /html:has\(\.pr\) \{ scroll-padding-bottom:/, '鍵盤走到的地方不能被滾筒蓋住'); for (const f of ['paper.webp', 'ink.webp', 'og-press.jpg']) assert.ok(existsSync(at(`assets/img/press/${f}`)), f);
});

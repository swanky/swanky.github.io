// 軟體工程學習區的圖：把字遮掉，還要看得出在講什麼。只有框、字、長條的不算圖。
// 起因：2026-12-25 站主指出「測試金字塔」那張只有三條黑色長條和幾行字。畫法見 .agents/skills/site-diagram/SKILL.md「本站的底線」。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const walk = (d) => readdirSync(join(ROOT, d)).flatMap((f) => { const p = `${d}/${f}`; return statSync(join(ROOT, p)).isDirectory() ? walk(p) : /\.(html|md)$/.test(f) ? [p] : []; });
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);

const pages = [...walk('education/software-engineering'), ...walk('_includes/se-learn'), ...walk('_includes/se-topic'), '_layouts/se-diagram.html', '_layouts/se-topic.html', '_layouts/si-lesson.html'];
/* 算「真的有圖」：圖檔、向量圖、小圖示、共用的圖解版型；sd-1000（一千個點）、fz-funnel__track 和 fz-ppl（一排人像）是用樣式畫的 */
const GRAPHIC = /<img|<svg|<picture|<canvas|<video|class="bi |sd-1000|fz-funnel__track|class="fz-ppl"|include (se-learn\/(k|fig)|\{\{|education\/illus|flickr\/)/;
/* 從帶 data-dg 的開頭標籤，抓到同一層的結尾 */
const figures = (src) => [...src.matchAll(/<(\w+)\b[^>]*\bdata-dg\b[^>]*>/g)].map((m) => {
  let depth = 0;
  for (const t of src.slice(m.index).matchAll(new RegExp(`<(/?)${m[1]}\\b`, 'g'))) { depth += t[1] ? -1 : 1; if (!depth) return src.slice(m.index, m.index + t.index); }
  return src.slice(m.index);
});

test('每張圖都有真的圖形，不是只有框、字、長條', () => {
  const bad = pages.flatMap((p) => figures(read(p)).filter((b) => !GRAPHIC.test(b)).map((b) => `${p}：${(b.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1] ?? b.slice(0, 90)).replace(/<[^>]+>|\s+/g, ' ').trim().slice(0, 50)}`));
  assert.deepEqual(bad, [], `這幾張把字遮掉就看不懂在講什麼。換成數得出來、認得出來的東西：小圖示用 {% include se-learn/k.html n="名字" %}，場景用 tools/se-covers/figs.py\n${bad.join('\n')}`);
});

test('時間軸主圖和五篇圖解頁用同一份場景圖', () => {
  const names = all(read('_data/se_figs.yml'), /^(\w+):$/gm); assert.equal(names.length, 5);
  for (const n of names) assert.match(read(`_includes/se-learn/fig/${n}.html`), /<img/, `${n} 沒有場景圖`);
  const used = pages.filter((p) => /\/index\.md$/.test(p)).map((p) => read(p).match(/^fig:\n {2}name: (\w+)$/m)?.[1]).filter(Boolean);
  assert.deepEqual(used.sort(), [...names].sort());
  assert.match(read('education/software-engineering/timeline/index.html'), /site\.data\.se_figs\[n\.fig\]/); assert.match(read('_layouts/se-diagram.html'), /site\.data\.se_figs\[page\.fig\.name\]/);
});

test('用到的小圖示都在 kit.svg 裡', () => {
  const have = new Set(all(read('assets/img/se-learn/kit.svg'), /<symbol id="([\w-]+)"/g));
  const data = ['_data/se_figs.yml', '_data/se_timeline.yml'].flatMap((f) => all(read(f), /(?:^\s+|[{,]\s*)(?:i|w|m): ([a-z][\w-]*)(?=[,}\n])/gm));
  const used = [...pages.flatMap((p) => all(read(p), /se-learn\/k\.html n="([\w-]+)"/g)), ...data];
  assert.ok(data.length > 20 && used.length > 100, '沒抓到小圖示的名字，規則可能失效了');
  assert.deepEqual([...new Set(used)].filter((n) => !have.has(n)), [], 'kit.svg 沒有這些名字：到 tools/se-covers/kit.py 補畫再重跑');
});

/* WebP 三種格式的尺寸 */
const webp = (f) => { const b = readFileSync(join(ROOT, f)); const k = b.toString('latin1', 12, 16); if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; };
test('場景圖都在，網頁上寫的寬高跟檔案一樣', () => {
  const dir = 'assets/img/se-learn/';
  const wh = (f) => read(`_includes/se-learn/fig/${f}.html`).match(/width="(\d+)" height="(\d+)"/).slice(1).map(Number);
  for (const f of ['essence', 'pyramid']) { assert.deepEqual(webp(`${dir}fig-${f}.webp`), wh(f), f); assert.equal(webp(`${dir}fig-${f}-720.webp`)[0], 720); }
  for (const f of ['pipeline', 'shrink']) for (const n of [1, 2, 3, 4]) assert.deepEqual(webp(`${dir}fig-${f}-${n}.webp`), wh(f), `${f}-${n}`);
  for (const n of [1, 2]) assert.deepEqual(webp(`${dir}fig-checking-${n}.webp`), wh('checking'));
  for (const [n, w] of [['1', 480], ['2', 480], ['3', 480], ['17', 480], ['sj', 480], ['4', 720], ['5', 720]]) assert.deepEqual(webp(`${dir}fig-dora-${n}.webp`), [w, 380], `dora-${n}`);
  for (const u of ['clock-base', 'clock-blue', 'clock-red', 'man-blue', 'man-green', 'man-red', 'man-rest', 'seat']) assert.ok(existsSync(join(ROOT, `${dir}unit-${u}.svg`)), u);
});

test('圖上數得出來的數量，跟旁邊的文字一樣', () => {
  const figs = read('_data/se_figs.yml'); const py = read('tools/se-covers/figs.py');
  const blocks = all(figs, /n: 20 塊裡的 (\d+) 塊/g).map(Number);
  assert.deepEqual(blocks, [2, 4, 14]); assert.equal(blocks.reduce((a, b) => a + b), 20);
  const rows = Object.groupBy([...py.match(/def pyramid[\s\S]*?\ndef /)[0].matchAll(/\((\d+),'(ui|api|unit)'\)/g)], (m) => m[2]);
  assert.deepEqual(['ui', 'api', 'unit'].map((k) => rows[k].reduce((a, m) => a + +m[1], 0)), blocks, '積木塊數和文字不同：figs.py 的 pyramid()');
  const days = py.match(/def dora2[\s\S]*?\ndef /)[0].match(/in \((\(\d,\d\)(?:,\(\d,\d\))*)\)/)[1].match(/\(/g).length;
  assert.equal(days, +figs.match(/四週 (\d+) 次/)[1], '月曆上的箱子數和「四週幾次」不同');
  const tl = read('_data/se_timeline.yml');
  const time = [...tl.matchAll(/\{ ?l: [^,}]+, v: (\d+) 分鐘, n: (\d+)/g)]; assert.equal(time.length, 4); for (const m of time) assert.equal(m[1], m[2]);
  const people = [...tl.matchAll(/\{ ?n: (\d+), c: \w+, t: (\d+) 人/g)]; assert.equal(people.length, 3); for (const m of people) assert.equal(m[1], m[2]);
  assert.ok(+people[1][1] + +people[2][1] <= 100);
});

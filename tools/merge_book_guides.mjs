// 把 codex 初稿資料夾（每回一個 cNNN.json）合併進 _data/book_guides/<book>.json。
// 用法：node tools/merge_book_guides.mjs <book> <edition> <staging-dir>
// 只收通過 check_book_guides 的回；欄位順序固定，chapter 欄位不寫入（鍵已含回數）。
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkGuides } from './check_book_guides.mjs';

const [book, edition, dir] = process.argv.slice(2);
const target = `_data/book_guides/${book}.json`;
const data = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : {};
data[edition] ??= {};
const incoming = {};
for (const f of readdirSync(dir).filter((f) => /^c\d+\.json$/.test(f))) {
  const e = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  incoming[`c${Number(f.slice(1, -5))}`] = {
    text_sha256: e.text_sha256, brief: e.brief, intro: e.intro,
    highlights: e.highlights.map((h) => ({ text: h.text, p: h.p })),
    cast: e.cast.map((c) => ({ name: c.name, note: c.note, p: c.p })),
  };
}
const merged = { ...data[edition], ...incoming };
const errors = checkGuides(book, merged);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
data[edition] = Object.fromEntries(Object.entries(merged).sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1))));
mkdirSync('_data/book_guides', { recursive: true });
writeFileSync(target, JSON.stringify(data, null, 1) + '\n');
console.log(`合併 ${Object.keys(incoming).length} 筆，共 ${Object.keys(data[edition]).length} 筆 → ${target}`);

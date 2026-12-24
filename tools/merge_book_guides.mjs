// 把初稿資料夾（每回一個 cNNN.json）合併進正式資料。
// 用法：node tools/merge_book_guides.mjs <book> <staging-dir>
//   brief／intro／highlights／cast／words → _data/book_guides/<book>.json
//   anchors（有才寫）→ _data/book_anchors/<book>-<edition>.json，k 由本工具從原文算
//   question（有才寫）→ _data/book_questions.yml，只換這本書這幾回的條目。
//     有第二個版本的書，引句在那個版本的段落編號由本工具找；找不到或不只一處就不寫檔
// 整批通過 check_book_guides 才寫檔。合併後要重跑 import_book_chapters（有導讀的回才進 sitemap）。
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { BOOKS, checkGuides, guideEdition, loadChapters, readStaging } from './check_book_guides.mjs';
import { prefix10 } from './merge_book_anchors.mjs';

const [book, dir] = process.argv.slice(2);
if (!book || !dir) { console.error('用法：node tools/merge_book_guides.mjs <book> <staging-dir>'); process.exit(1); }
const edition = guideEdition(book);
const staging = readStaging(dir);
const readJson = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {});
const byChapter = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1))));

const guideFile = `_data/book_guides/${book}.json`;
const guides = readJson(guideFile);
const incoming = Object.fromEntries(Object.entries(staging).map(([k, e]) => [k, {
  text_sha256: e.text_sha256, brief: e.brief.replace(/。$/, ''), intro: e.intro,
  highlights: e.highlights.map((h) => ({ text: h.text, p: h.p })),
  cast: e.cast.map((c) => ({ name: c.name, note: c.note, p: c.p })),
  ...(e.words ? { words: e.words.map((w) => ({ w: w.w, note: w.note, p: w.p })) } : {}),
}]));
const merged = { ...guides[edition], ...incoming };
const errors = [...checkGuides(book, staging), ...checkGuides(book, merged)];
const others = BOOKS.find((b) => b.id === book).editions.map((e) => e.id).filter((id) => id !== edition)
  .map((id) => [id, loadChapters(book, id)]);
const clueRefs = {};
for (const [k, e] of Object.entries(staging)) for (const c of e.question?.clues ?? []) {
  const refs = [`${edition}: ${Number(c.p.slice(-4))}`];
  for (const [id, chapters] of others) {
    const chapter = chapters.get(Number(k.slice(1)));
    if (!chapter) continue; // 那個版本沒有這一回
    const hits = [...chapter.paras].filter(([, text]) => text.includes(c.quote));
    if (hits.length === 1) refs.push(`${id}: ${Number(hits[0][0].slice(-4))}`);
    else errors.push(`${k}: 提問線索「${c.quote}」在 ${id} 找到 ${hits.length} 段（需剛好 1 段）`);
  }
  clueRefs[`${k}/${c.p}/${c.quote}`] = refs.join(', ');
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
guides[edition] = byChapter(merged);
mkdirSync('_data/book_guides', { recursive: true });
writeFileSync(guideFile, `${JSON.stringify(guides, null, 1)}\n`);
console.log(`導讀：合併 ${Object.keys(incoming).length} 筆，共 ${Object.keys(guides[edition]).length} 筆`);

const withAnchors = Object.entries(staging).filter(([, e]) => e.anchors);
if (withAnchors.length) {
  const file = `_data/book_anchors/${book}-${edition}.json`;
  const chapters = loadChapters(book, edition);
  const anchors = readJson(file);
  for (const [k, e] of withAnchors) {
    const { paras } = chapters.get(Number(k.slice(1)));
    anchors[k] = e.anchors.map((a) => ({ p: Number(a.p.slice(-4)), k: prefix10(paras.get(a.p).replace(/\s+/g, '')), t: a.t }));
  }
  writeFileSync(file, `${JSON.stringify(byChapter(anchors), null, 2)}\n`);
  console.log(`情節節點：${withAnchors.length} 筆`);
}

const withQuestion = Object.entries(staging).filter(([, e]) => e.question);
if (withQuestion.length) {
  // 這份 YAML 固定「書 → 回 → 單行欄位」，照行切就好，不必真的解析
  const file = '_data/book_questions.yml';
  const blocks = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split(/^(?=[\w-]+:\n)/m);
  let i = blocks.findIndex((b) => b.startsWith(`${book}:\n`));
  if (i < 0) { blocks[blocks.length - 1] = blocks.at(-1).replace(/\n*$/, '\n'); i = blocks.push(`${book}:\n`) - 1; }
  const rows = {};
  for (const part of blocks[i].split(/^(?= {2}c\d+:\n)/m).slice(1)) rows[/c\d+/.exec(part)[0]] = part.replace(/\n*$/, '\n');
  for (const [k, { question: q }] of withQuestion) {
    rows[k] = `  ${k}:\n    question: ${q.question}\n    hint: ${q.hint}\n    clues:\n${q.clues
      .map((c) => `      - { label: ${c.label}, quote: ${c.quote}, ${clueRefs[`${k}/${c.p}/${c.quote}`]} }\n`).join('')}`;
  }
  blocks[i] = `${book}:\n${Object.values(byChapter(rows)).join('')}`;
  writeFileSync(file, blocks.join(''));
  console.log(`提問：${withQuestion.length} 筆`);
}

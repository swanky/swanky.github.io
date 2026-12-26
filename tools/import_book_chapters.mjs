/**
 * 通用章回匯入器：content/<book>/editions/<edition>/ → _books/<book>-<edition>-<NNN>.html
 *
 * 與 tools/build_jinpingmei_chapters.py 的差別（刻意改掉的三件事）：
 *   1. 來源在 repo 內（content/），不是本機外部路徑——可重建、可版本控制
 *   2. 寫入段落 ID（PLAN.md §10／TASK-005），金瓶梅目前沒有
 *   3. front matter 帶 text_sha256，讓 npm test 能驗「頁面和 content/ 的原文逐字相同」（PLAN.md §56）
 *
 * 用法：node tools/import_book_chapters.mjs <book_id> [edition_id]
 * --check 只比對產物，不寫檔。批語由 append_chapter_annotations.mjs --check 另驗。
 * 冪等：重跑輸出相同。輸出檔一律整批覆寫——**_books/ 底下的檔案不可手改**。
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { parseYamlSequence } from './lib/mini-yaml.mjs';
import { shownPairs } from './apply_text_corrections.mjs';
import { splitHeading, normalizeHeading } from './lib/heading.mjs';
import { withSoftBreaks } from './lib/soft-breaks.mjs';
import { stripBlocks } from './append_chapter_annotations.mjs';

const checkOnly = process.argv.includes('--check');
const [bookId, editionArg] = process.argv.slice(2).filter(arg => arg !== '--check');
if (!bookId) { console.error('用法：node tools/import_book_chapters.mjs <book_id> [edition_id]'); process.exit(1); }

const books = parseYamlSequence(readFileSync('_data/books.yml', 'utf8'));
const book = books.find((b) => b.id === bookId);
if (!book) throw new Error(`_data/books.yml 沒有 id=${bookId}`);
const editionId = editionArg || book.primary_edition;
const edition = book.editions.find((e) => e.id === editionId);
if (!edition) throw new Error(`${bookId} 沒有 edition=${editionId}`);
const isPrimary = editionId === book.primary_edition;

const srcDir = join('content', bookId, 'editions', editionId);
const index = JSON.parse(readFileSync(join(srcDir, 'chapter_index.json'), 'utf8'));

const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const pad3 = (n) => String(n).padStart(3, '0');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const yq = (s) => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

/** 段落切割：以空行為界（與 tools/stage_shuihu_pilot.mjs 同規則，段數已交叉驗證過）。 */
export const splitParagraphs = (text) =>
  text.replace(/\r\n/g, '\n').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/**
 * 把一個原文段落拆成「語意行」。
 *
 * 素材的換行有兩種，必須分開處理，否則詩詞會被壓成一行：
 *   - 硬換行：Gutenberg 固定行寬造成，續行頂格（無縮排）→ 接回上一行
 *   - 語意換行：詩句、唱詞，每行都有縮排 → 各自成行
 * 中文無詞間空格，接合不產生語意變化；儲存層（content/）逐位元組不動。
 */
export function logicalLines(block) {
  const out = [];
  block.split('\n').forEach((line, i) => {
    if (i === 0 || /^[\s　]/.test(line)) out.push(line.trim());
    else out[out.length - 1] += line.trim();
  });
  return out.filter(Boolean);
}

// 素材原檔在句子中間多了空行、把一句話切成兩段的地方（逐處人工核對 Gutenberg 原檔）。
// 段落編號照素材包不動（搜尋、導讀、錨點都靠它），只在畫面上把下一段接回來：
// 兩個 <p id> 外包一層 .bk-joined，由 CSS 排成同一段。key＝前段 id。
const JOIN_NEXT = {
  'shuihu/gutenberg-23863': new Set([
    'p-024-0015', // 「武大叫道：『我也」｜「氣悶！』」（pg23863.txt 第 5925–5927 行）
    'p-064-0020', // 「對王定六」｜「道：『賢弟恩義…』」（pg23863.txt 第 15551–15553 行）
  ]),
}[`${bookId}/${editionId}`] || new Set();

// 來源把批語或整理者的按語排成獨立一段、混在正文裡的地方。段落編號不能動，
// 所以留在原位，外面包一層 .bk-source-note，標明這一段不是小說正文。
const SOURCE_NOTES = {
  'honglou/gengchen-78': {
    'p-013-0002': '整理者按語', 'p-017-0002': '整理者按語', 'p-019-0002': '整理者按語',
    'p-041-0008': '整理者按語', 'p-041-0009': '整理者按語', 'p-022-0043': '回末批語', 'p-022-0044': '整理者按語',
    ...Object.fromEntries([15, 16].flatMap((c) => [2, 3, 4, 5, 6].map((p) => [`p-${pad3(c)}-${String(p).padStart(4, '0')}`, '回前批語']))),
  },
  // 原檔把回目切成兩截，下半句排在正文開頭；標題已接回完整的回目
  'xiyou/gutenberg-23962': { 'p-047-0002': '回目下半句' },
}[`${bookId}/${editionId}`] || {};

// 有本站自寫導讀的回才進 sitemap：其他回是公有領域原文，與他站重複，由 _config.yml 的 collection
// 預設排除。標記寫在每一回自己的 front matter，不在 _config.yml 用「*」路徑樣式放行（建置會變很慢）。
const guideFile = join('_data', 'book_guides', `${bookId}.json`);
const guides = (existsSync(guideFile) && JSON.parse(readFileSync(guideFile, 'utf8'))[editionId]) || {};

// 站上更正過的謄錄錯字：頁尾逐條列出「原本寫成／改成／原因」，標點只記處數。
// 清單正本在 content/<book>/editions/<edition>/corrections.json（tools/apply_text_corrections.mjs）
const listFile = join(srcDir, 'corrections.json');
const fixes = existsSync(listFile) ? JSON.parse(readFileSync(listFile, 'utf8')).chapters : {};
const brief = (s) => {
  const t = Array.from(s.replace(/\s+/g, ' ').trim());
  return t.length > 30 ? `${t.slice(0, 16).join('')}……${t.slice(-10).join('')}` : t.join('');
};
// 同一個字在一回裡改了三處以上（例如里→裡），頁尾併成一列寫處數；逐處的紀錄仍在清單正本
const swapOf = ([, from, to, kind]) => {
  const a = Array.from(from), b = Array.from(to);
  const at = a.length === b.length ? a.flatMap((c, i) => (c === b[i] ? [] : [i])) : [];
  return at.length === 1 ? JSON.stringify([a[at[0]], b[at[0]], kind]) : '';
};
const fixLines = (pad, text) => {
  const all = fixes[pad]?.fixes || [];
  const words = all.filter((f) => f[3] !== '標點');
  const times = new Map();
  for (const f of words) times.set(swapOf(f), (times.get(swapOf(f)) || 0) + 1);
  const many = [...times].filter(([k, n]) => k && n >= 3).sort((x, y) => y[1] - x[1]).map(([k, n]) => [...JSON.parse(k), n]);
  const few = shownPairs(text, all, (f) => f[3] !== '標點' && (!swapOf(f) || times.get(swapOf(f)) < 3))
    .map(([from, to, kind, n]) => [brief(from), brief(to), kind, ...(n > 1 ? [n] : [])]);
  const rows = [...many, ...few];
  const marks = all.length - words.length;
  return [
    ...(rows.length ? [`corrections: ${JSON.stringify(rows)}`] : []),
    ...(words.length > rows.length ? [`corrections_total: ${words.length}`] : []),
    ...(marks ? [`punctuation_fixes: ${marks}`] : []),
  ];
};

if (!checkOnly) mkdirSync('_books', { recursive: true });
// 清掉本 (book, edition) 的舊輸出，避免縮小匯入範圍時留下孤兒檔
const prefix = `${bookId}-${editionId}-`;
const obsolete = new Set(readdirSync('_books').filter(f => f.startsWith(prefix)));

const written = [];
for (const entry of index) {
  const pad = pad3(entry.chapter);
  const text = readFileSync(join(srcDir, entry.path), 'utf8').replace(/\r\n/g, '\n');

  const hash = sha256(text);
  if (hash !== entry.text_sha256) throw new Error(`${entry.path} hash 不符 chapter_index.json——原文可能被改動`);

  const paras = splitParagraphs(text);
  if (paras.length !== entry.paragraph_count) throw new Error(`${entry.path} 段數 ${paras.length} ≠ index 記錄 ${entry.paragraph_count}`);
  if (paras[0].replace(/[\s　]/g, '') !== entry.heading.replace(/[\s　]/g, '')) {
    throw new Error(`${entry.path} 第一段不是回目 heading，匯入規則（p0001＝回目、不進正文）不成立`);
  }

  const { label, couplet } = splitHeading(entry.heading);
  // p0001 是回目本身，由 layout 當標題渲染，不重複進正文；正文從 p0002 起，
  // 編號沿用素材包的正典序號，才對得回 content/ 與未來的段落級引用。
  const tags = paras.slice(1).map((p, i) => {
    const id = `p-${pad}-${String(i + 2).padStart(4, '0')}`;
    return { id, html: `<p id="${id}">${withSoftBreaks(logicalLines(p).map(esc).join('<br>'))}</p>` };
  });
  const lines = [];
  for (let i = 0; i < tags.length; i++) {
    if (JOIN_NEXT.has(tags[i].id)) {
      if (!tags[i + 1]) throw new Error(`${tags[i].id} 是本回最後一段，沒有下一段可接`);
      lines.push(`<div class="bk-joined">${tags[i].html}${tags[i + 1].html}</div>`);
      i++;
    } else if (SOURCE_NOTES[tags[i].id]) lines.push(`<div class="bk-source-note" data-note="${SOURCE_NOTES[tags[i].id]}">\n${tags[i].html}\n</div>`);
    else lines.push(tags[i].html);
  }
  const body = lines.join('\n');

  // 短篇集每篇有自己的網址代號（chapter_index.json 的 slug），不用回號
  const urlEd = isPrimary ? '' : `${editionId}/`;
  const permalink = entry.slug ? `/${bookId}/${entry.slug}/` : `/${bookId}/text/${urlEd}${pad}/`;
  const desc = `《${book.title}》${entry.group && /^(卷|附錄)/.test(entry.group) ? entry.group : ''}${entry.slug ? `〈${label}〉` : label}原文全文（${edition.label.replace(/（(.+)）$/, '，$1')}）${couplet ? `：${couplet}` : ''}。`;

  const fm = [
    '---',
    'layout: book-chapter',
    `book_id: ${bookId}`,
    `edition_id: ${editionId}`,
    `chapter: ${entry.chapter}`,
    `label: ${yq(label)}`,
    `couplet: ${yq(couplet)}`,
    `title: ${yq(normalizeHeading(entry.heading))}`,
    `permalink: ${yq(permalink)}`,
    `description: ${yq(desc)}`,
    `paragraph_count: ${entry.paragraph_count}`,
    `text_sha256: ${entry.text_sha256}`,
    `source_url: ${yq(entry.source_url || edition.source_page)}`,
    ...(entry.author ? [`author: ${yq(entry.author)}`] : []),
    ...(entry.source_note ? [`source_note: ${yq(entry.source_note)}`] : []),
    ...(entry.order ? [`group: ${yq(entry.group)}`, `order: ${entry.order}`] : []),
    ...fixLines(pad, text),
    ...(guides[`c${entry.chapter}`] ? ['sitemap: true'] : []),
    '---',
  ].join('\n');

  const out = join('_books', `${prefix}${pad}.html`);
  obsolete.delete(prefix + pad + '.html');
  const expected = fm + '\n' + body + '\n';
  if (checkOnly) {
    const actual = readFileSync(out, 'utf8').replace(/\r\n/g, '\n');
    if ((editionId === 'gengchen-78' ? stripBlocks(actual) : actual) !== expected) throw new Error(out + ' 與匯入結果不符');
  } else {
    writeFileSync(out, expected, 'utf8');
  }
  written.push({ out, chapter: entry.chapter, label, paras: paras.length - 1, permalink });
}

if (checkOnly && obsolete.size) throw new Error('發現多餘的章回檔：' + [...obsolete].join('、'));
for (const f of obsolete) unlinkSync(join('_books', f));

console.log(`${checkOnly ? '核對' : '匯入'} ${written.length} 篇 → _books/（${book.title}・${edition.label}）`);
for (const w of written) console.log(`  ${w.permalink}  ${w.label}  正文 ${w.paras} 段`);
const declared = edition.imported_chapters;
if (declared !== written.length) {
  console.error(`\n✗ _data/books.yml 的 imported_chapters=${declared} 與實際匯入 ${written.length} 篇不符——請更新註冊表`);
  process.exit(1);
}
console.log(`imported_chapters=${declared} 與實際一致`);

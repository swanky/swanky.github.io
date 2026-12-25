/**
 * 把「謄錄錯誤的更正清單」套進 content/ 的原文檔。
 *
 * 為什麼要有清單、不直接改檔：來源（維基文庫、Project Gutenberg）的謄錄有轉字錯誤、
 * 打不出來的字、殘留的排版代碼和後人按語。站上改了哪些、改成什麼、為什麼，要一條一條查得到；
 * 日後重新抓來源，也能照同一份清單再套一次。
 *
 * 清單：content/<book>/editions/<edition>/corrections.json
 *   chapters.<NNN>.source_sha256  更正前整回的校驗碼
 *   chapters.<NNN>.text_sha256    更正後的校驗碼（本工具寫入）
 *   chapters.<NNN>.fixes          [段號, 原文片段, 更正後片段, 類別]，依序套用，片段在該段剛好出現一次
 *   annotations.<id>              批語的更正，同樣是 [原文片段, 更正後片段, 類別]
 *
 * 用法：node tools/apply_text_corrections.mjs <book_id> <edition_id> [--check]
 *   可重跑：已經套過的回目會跳過。--check 只檢查，不寫檔。
 *   --add 檔.json：補新的更正。檔案內容是 { "NNN": [[段號, 現在的片段, 更正後片段, 類別], …], "kinds": { 類別: 說明 }, "annotations": { 批語編號: [[現在的片段, 更正後片段], …] } }，
 *   接在清單後面，只動新的這幾條；清單裡還沒有的類別要附說明。
 *   套用後要再跑 import_book_chapters.mjs（庚辰本還要補跑 append_chapter_annotations.mjs）。
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { anchorFor } from './fetch_wikisource.mjs';

const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const paragraphs = (t) => t.replace(/\r\n/g, '\n').split(/\n\s*\n/).map((p) => p.replace(/\s+$/, '')).filter((p) => p.trim());

/** 前後文相同的部分不算變動，只取真正換掉的那一小段。 */
const core = (from, to) => {
  let a = 0; while (a < from.length && a < to.length && from[a] === to[a]) a += 1;
  let b = 0; while (b < from.length - a && b < to.length - a && from.at(-1 - b) === to.at(-1 - b)) b += 1;
  return { a, b, cut: from.length - a - b, put: to.length - a - b };
};

/** 換掉一個片段；片段必須剛好出現一次，否則代表清單和原文對不上。 */
export function replaceOnce(text, from, to, where = '') {
  const parts = text.split(from);
  if (parts.length !== 2) throw new Error(`${where}「${from}」出現 ${parts.length - 1} 次，必須剛好 1 次`);
  return { text: parts.join(to), at: parts[0].length };
}

/**
 * 套用一回的更正。段落只能整段清掉最後一段，中間的段落不能消失——段落編號是公開網址的一部分。
 * @returns {{ text: string, moved: {para: number, at: number, cut: number, delta: number}[] }}
 */
export function correctChapter(text, fixes, where = '') {
  const paras = paragraphs(text);
  const moved = [];
  for (const [para, from, to] of fixes) {
    const p = paras[para - 1];
    if (p === undefined) throw new Error(`${where}沒有第 ${para} 段`);
    const lead = p.length - p.trimStart().length;
    const r = replaceOnce(p, from, to, `${where}第 ${para} 段 `);
    paras[para - 1] = r.text;
    // 只記真正換掉的那一小段，批語位置才移得準
    const { a, cut } = core(from, to);
    moved.push({ para, at: r.at + a, cut, delta: to.length - from.length, lead });
  }
  const last = paras.length - 1;
  const kept = paras.filter((p, i) => p.trim() || i !== last);
  const blank = kept.findIndex((p) => !p.trim());
  if (blank !== -1) throw new Error(`${where}第 ${blank + 1} 段會變成空的，段落編號會跟著跑掉`);
  return { text: `${kept.join('\n\n')}\n`, moved };
}

/**
 * 頁尾「原本寫成／改成」的對照：左邊是來源那一頁的字，右邊是現在站上的字。
 * 清單一條接一條套用，兩處離得近時，後一條的原文已經帶著前一條改好的字，照列會變成來源沒有的寫法。
 * 所以先從成品一條條退回來源，再往前走一遍，記住每個字原來在哪裡；前後文相疊的併成一列，附處數。
 * @param {string} text 更正後的整回文字
 * @param {(fix: Array) => boolean} want 哪些更正要列出來（其餘只用來算位置）
 * @returns {[string, string, string, number][]} [原本寫成, 改成, 類別, 處數]
 */
export function shownPairs(text, fixes, want = () => true) {
  const paras = paragraphs(text);
  const rows = [];
  for (const para of [...new Set(fixes.map((f) => f[0]))].sort((x, y) => x - y)) {
    const own = fixes.filter((f) => f[0] === para);
    // 整段話拿掉的沒有留下位置，照清單原樣列
    for (const [, from, to, kind] of own.filter((f) => !f[2] && want(f))) rows.push([from, to, kind, 1]);
    const steps = own.filter((f) => f[2]);
    const final = paras[para - 1] ?? '';
    // 更正後的片段可能不只一處，退錯地方後面就接不上，所以要能換一處再試
    const undo = (k, now) => {
      if (k < 0) return { source: now, at: [] };
      const [, from, to] = steps[k];
      for (let i = now.indexOf(to); i !== -1; i = now.indexOf(to, i + 1)) {
        const back = now.slice(0, i) + from + now.slice(i + to.length);
        const rest = back.split(from).length === 2 && undo(k - 1, back);
        if (rest) return { source: rest.source, at: [...rest.at, i] };
      }
      return null;
    };
    const { source, at } = undo(steps.length - 1, final) ?? {};
    if (source === undefined) throw new Error(`第 ${para} 段退不回來源的樣子`);
    const cells = Array.from({ length: source.length }, (_, k) => [k, k + 1]);
    const spans = [];
    for (const [k, f] of steps.entries()) {
      const { a, b, cut, put } = core(f[1], f[2]);
      const p = at[k] + a;
      const lo = cells[p]?.[0] ?? source.length;
      const hi = cut ? cells[p + cut - 1][1] : lo;
      if (cut !== put) cells.splice(p, cut, ...Array.from({ length: put }, (_, k) => (k ? [hi, hi] : [lo, hi])));
      if (!put && a) cells[p - 1] = [cells[p - 1][0], hi];
      else if (!put) cells[p] = [lo, cells[p][1]];
      for (const s of spans) {
        if (p >= s.end) continue;
        if (p + cut <= s.start) s.start += put - cut; else s.start = Math.min(s.start, p);
        s.end = Math.max(s.end, p + cut) + put - cut;
      }
      spans.push({ start: p - a, end: p + put + b, kinds: [f[3]], n: 1, shown: want(f) });
    }
    const merged = [];
    for (const s of spans.filter((x) => x.shown).sort((x, y) => x.start - y.start)) {
      const last = merged.at(-1);
      if (last && s.start < last.end) Object.assign(last, { end: Math.max(last.end, s.end), kinds: [...last.kinds, ...s.kinds], n: last.n + 1 });
      else merged.push(s);
    }
    for (const s of merged) rows.push([source.slice(cells[s.start][0], cells[s.end - 1][1]), final.slice(s.start, s.end), [...new Set(s.kinds)].join('、'), s.n]);
  }
  return rows;
}

/** 正文改過字之後，把批語的段內位置與引文跟著移。 */
export function shiftNote(note, moved, fixes) {
  const out = { ...note };
  moved.forEach((m, i) => {
    if (m.para !== out.para || out.offset < 0) return;
    if (out.offset >= m.at + m.cut) out.offset += m.delta;
    else if (out.offset > m.at) out.offset = m.at + Math.max(0, m.cut + m.delta);
    const [, from, to] = fixes[i];
    if (out.anchor?.includes(from)) out.anchor = out.anchor.replace(from, to);
  });
  return out;
}

/** 清單存檔：一處更正占一行。一本書可能上萬處，每處攤成六行會沒辦法看。 */
export const listJson = (list) => `${JSON.stringify(list, null, 1)
  .replace(/\[\n\s+([^[\]{}]*?)\n\s+\]/g, (_, s) => `[${s.split(/\n\s+/).join(' ')}]`)}\n`;

/** 改一回：回傳更正後的文字與要寫的檔案，並更新目錄上的段數與校驗碼。 */
function correctFile(dir, row, text, fixes) {
  const pad = String(row.chapter).padStart(3, '0');
  const { text: next, moved } = correctChapter(text, fixes, `第 ${pad} 回`);
  const paras = paragraphs(next);
  const files = [[join(dir, row.path), next]];
  Object.assign(row, { heading: paras[0].trim(), paragraph_count: paras.length, text_sha256: sha256(next) });
  const notesPath = row.annotation_path && join(dir, row.annotation_path);
  if (notesPath && existsSync(notesPath)) {
    const notes = readFileSync(notesPath, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    const shifted = notes.map((n) => shiftNote(n, moved, fixes));
    const before = paragraphs(text);
    const fits = (n, all) => (all[n.para - 1] || '').slice(0, n.offset).trimEnd().endsWith((n.anchor || '').replace(/^…/, ''));
    shifted.forEach((n, i) => {
      if (n.offset < 0 || !fits(notes[i], before) || fits(n, paras)) return;
      // 引文裡的字剛好被更正：照抓取時的同一套規則重新切一次
      const prev = shifted[i - 1];
      n.anchor = anchorFor(paras[n.para - 1], n.offset, prev?.para === n.para ? prev.offset : 0);
      if (!fits(n, paras)) throw new Error(`批語 ${n.id} 的引文「${n.anchor}」對不回第 ${n.para} 段`);
    });
    files.push([notesPath, `${shifted.map((n) => JSON.stringify(n)).join('\n')}\n`]);
  }
  return files;
}

function openEdition(bookId, editionId) {
  const dir = join('content', bookId, 'editions', editionId);
  const listPath = join(dir, 'corrections.json');
  const indexPath = join(dir, 'chapter_index.json');
  return { dir, listPath, indexPath, list: JSON.parse(readFileSync(listPath, 'utf8')), index: JSON.parse(readFileSync(indexPath, 'utf8')) };
}

/** 批語本身的錯字：清單裡有、批語裡還是舊寫法的才改。 */
function correctNotes(dir, list) {
  if (!list.annotations || !existsSync(join(dir, 'annotations'))) return;
  for (const f of readdirSync(join(dir, 'annotations'))) {
    const path = join(dir, 'annotations', f);
    let touched = false;
    const lines = readFileSync(path, 'utf8').trim().split('\n').map((l) => {
      const n = JSON.parse(l);
      for (const [from, to] of list.annotations[n.id] || []) {
        if (!n.note.includes(from)) continue;
        n.note = replaceOnce(n.note, from, to, n.id).text; touched = true;
      }
      return JSON.stringify(n);
    });
    if (touched) writeFileSync(path, `${lines.join('\n')}\n`, 'utf8');
  }
}

/** 已經套用過的清單再補幾條：接在後面，只動新的這幾條。 */
export function addFixes(bookId, editionId, { kinds = {}, annotations = {}, ...adds }) {
  const { dir, listPath, indexPath, list, index } = openEdition(bookId, editionId);
  const pending = [];
  let count = 0;
  for (const [pad, fixes] of Object.entries(adds)) {
    if (!fixes.length) continue;
    const row = index.find((e) => e.chapter === Number(pad));
    if (!row) throw new Error(`${bookId}/${editionId} 沒有第 ${pad} 回`);
    const text = readFileSync(join(dir, row.path), 'utf8').replace(/\r\n/g, '\n');
    const entry = list.chapters[pad] ??= { source_sha256: sha256(text), fixes: [] };
    if (sha256(text) !== (entry.text_sha256 ?? entry.source_sha256)) throw new Error(`第 ${pad} 回的校驗碼和清單對不上，先把清單套用完`);
    pending.push(...correctFile(dir, row, text, fixes));
    entry.fixes.push(...fixes);
    entry.text_sha256 = row.text_sha256;
    count += fixes.length;
  }
  Object.assign(list.kinds, kinds);
  list.chapters = Object.fromEntries(Object.entries(list.chapters).sort(([a], [b]) => a - b));
  const all = Object.values(list.chapters).flatMap((c) => c.fixes.map((f) => f[3]));
  const missing = [...new Set(all)].filter((k) => !list.kinds[k]);
  if (missing.length) throw new Error(`類別沒有說明：${missing.join('、')}`);
  list.counts = Object.fromEntries([...new Set([...Object.keys(list.counts || {}), ...all])].map((k) => [k, all.filter((x) => x === k).length]).filter(([, n]) => n));
  for (const [id, fixes] of Object.entries(annotations)) ((list.annotations ??= {})[id] ??= []).push(...fixes);
  for (const [file, body] of pending) writeFileSync(file, body, 'utf8');
  correctNotes(dir, list);
  writeFileSync(listPath, listJson(list), 'utf8');
  writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  return { count, total: all.length };
}

export function applyEdition(bookId, editionId, { check = false } = {}) {
  const { dir, listPath, indexPath, list, index } = openEdition(bookId, editionId);
  let changed = 0;
  let count = 0;
  const pending = [];
  for (const [pad, entry] of Object.entries(list.chapters)) {
    const row = index.find((e) => e.chapter === Number(pad));
    if (!row) throw new Error(`${bookId}/${editionId} 沒有第 ${pad} 回`);
    const file = join(dir, row.path);
    const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    const hash = sha256(text);
    count += entry.fixes.length;
    if (entry.text_sha256 && hash === entry.text_sha256) continue;
    if (hash !== entry.source_sha256) throw new Error(`第 ${pad} 回的校驗碼和清單對不上，先確認來源有沒有更新`);
    pending.push(...correctFile(dir, row, text, entry.fixes));
    entry.text_sha256 = row.text_sha256;
    changed += 1;
  }
  if (check) return { changed, count, pending: pending.length };
  for (const [file, body] of pending) writeFileSync(file, body, 'utf8');
  correctNotes(dir, list);
  if (changed) {
    writeFileSync(listPath, listJson(list), 'utf8');
    writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  }
  return { changed, count, pending: 0 };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [bookId, editionId] = process.argv.slice(2);
  if (!bookId || !editionId) { console.error('用法：node tools/apply_text_corrections.mjs <book_id> <edition_id> [--check]'); process.exit(1); }
  const check = process.argv.includes('--check');
  const add = process.argv.indexOf('--add');
  if (add !== -1) {
    const r = addFixes(bookId, editionId, JSON.parse(readFileSync(process.argv[add + 1], 'utf8')));
    console.log(`${bookId}/${editionId}：補了 ${r.count} 處，清單共 ${r.total} 處`);
    process.exit(0);
  }
  const r = applyEdition(bookId, editionId, { check });
  console.log(`${bookId}/${editionId}：清單 ${r.count} 處，${check ? `還沒套用 ${r.changed} 回` : `這次改了 ${r.changed} 回`}`);
  if (check && r.changed) process.exit(1);
}

// 檢查 _data/book_guides/<book>.json（每回白話導讀）的機械規則。
// 用法：node tools/check_book_guides.mjs [book] [--staging <dir>] [--require-all]
//   不帶 --staging：檢查正式資料檔；帶 --staging：檢查 codex 初稿資料夾（每回一個 cNNN.json）。
// 規則（2026-12-13 水滸試點，Fable 審規劃意見）：
//   1. 欄位齊全、字數在範圍內
//   2. highlights／cast 附的段落編號存在於該回原文，cast 人名出現在所附段落
//   3. 全書人名字典（各回 cast＋角色館）中的名字出現在導讀，就必須出現在本回原文
//   4. 禁詞：底本沒有的情節詞（征遼、方臘…）；「招安」只准出現在原文含招安的回
//   5. text_sha256 與章節 front matter 一致（原文變動 → 導讀過期）
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const BOOK_RULES = {
  shuihu: {
    edition: 'gutenberg-23863',
    banned: ['征遼', '方臘', '征田虎', '征王慶', '田虎', '王慶'],
    gated: ['招安'],
  },
};

export function loadChapters(book, edition) {
  const dir = join(ROOT, '_books');
  const prefix = `${book}-${edition}-`;
  const out = new Map();
  for (const f of readdirSync(dir)) {
    if (!f.startsWith(prefix)) continue;
    const raw = readFileSync(join(dir, f), 'utf8').replace(/\r\n/g, '\n'); // Windows 簽出可能是 CRLF
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
    const n = Number(fm[1].match(/^chapter: (\d+)/m)[1]);
    const sha = fm[1].match(/^text_sha256: (\w+)/m)?.[1];
    const body = raw.slice(fm[0].length);
    const paras = new Map();
    for (const m of body.matchAll(/<p id="(p-[\d-]+)">([\s\S]*?)<\/p>/g)) paras.set(m[1], m[2].replace(/<[^>]+>/g, ''));
    const text = [...paras.values()].join('') + (fm[1].match(/^couplet: "(.*)"/m)?.[1] ?? '');
    out.set(n, { sha, paras, text });
  }
  return out;
}

const len = (s) => [...(s ?? '')].length;

export function checkGuides(book, entries, { requireAll = false } = {}) {
  const rule = BOOK_RULES[book];
  const chapters = loadChapters(book, rule.edition);
  const errors = [];
  const err = (k, msg) => errors.push(`${k}: ${msg}`);

  // 人名字典：所有回的 cast 名＋角色館名＋別名
  const dict = new Set();
  for (const e of Object.values(entries)) for (const c of e.cast ?? []) dict.add(c.name);
  const charFile = join(ROOT, '_data/book_characters', `${book}.json`);
  if (existsSync(charFile)) for (const c of JSON.parse(readFileSync(charFile, 'utf8'))) { dict.add(c.name); for (const a of c.aliases ?? []) dict.add(a); }
  for (const n of [...dict]) if (len(n) < 2) dict.delete(n);

  if (requireAll) for (const n of chapters.keys()) if (!entries[`c${n}`]) err(`c${n}`, '缺導讀');

  for (const [k, e] of Object.entries(entries)) {
    const n = Number(k.slice(1));
    const ch = chapters.get(n);
    if (!ch) { err(k, '找不到對應章節'); continue; }
    if (e.text_sha256 !== ch.sha) err(k, 'text_sha256 與原文不符（原文變動或填錯）');
    if (len(e.brief) < 10 || len(e.brief) > 40) err(k, `brief 字數 ${len(e.brief)}（需 10–40）`);
    if (len(e.intro) < 120 || len(e.intro) > 320) err(k, `intro 字數 ${len(e.intro)}（需 120–320）`);
    if (!Array.isArray(e.highlights) || e.highlights.length < 2 || e.highlights.length > 4) err(k, 'highlights 需 2–4 條');
    if (!Array.isArray(e.cast) || e.cast.length < 1 || e.cast.length > 8) err(k, 'cast 需 1–8 人');
    for (const h of e.highlights ?? []) {
      if (!h.text || !Array.isArray(h.p) || !h.p.length) { err(k, `highlight 缺 text 或段落編號：${JSON.stringify(h)}`); continue; }
      for (const p of h.p) if (!ch.paras.has(p)) err(k, `highlight 段落 ${p} 不存在`);
    }
    for (const c of e.cast ?? []) {
      if (!ch.text.includes(c.name)) err(k, `cast「${c.name}」不在本回原文`);
      if (!c.p || !ch.paras.has(c.p)) err(k, `cast「${c.name}」段落 ${c.p} 不存在`);
      else if (!ch.paras.get(c.p).includes(c.name)) err(k, `cast「${c.name}」不在所附段落 ${c.p}`);
    }
    const prose = [e.brief, e.intro, ...(e.highlights ?? []).map((h) => h.text)].join('\n');
    for (const name of dict) if (prose.includes(name) && !ch.text.includes(name)) err(k, `導讀提到「${name}」，本回原文沒有這個稱呼`);
    for (const w of rule.banned) if (prose.includes(w)) err(k, `禁詞「${w}」（底本沒有的情節）`);
    for (const w of rule.gated) if (prose.includes(w) && !ch.text.includes(w)) err(k, `「${w}」不在本回原文`);
  }
  return errors;
}

if (process.argv[1] && process.argv[1].endsWith('check_book_guides.mjs')) {
  const args = process.argv.slice(2);
  const book = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--staging') ?? 'shuihu';
  const si = args.indexOf('--staging');
  let entries;
  if (si >= 0) {
    entries = {};
    const dir = args[si + 1];
    for (const f of readdirSync(dir).filter((f) => /^c\d+\.json$/.test(f))) entries[`c${Number(f.slice(1, -5))}`] = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  } else {
    entries = JSON.parse(readFileSync(join(ROOT, '_data/book_guides', `${book}.json`), 'utf8'))[BOOK_RULES[book].edition];
  }
  const errors = checkGuides(book, entries, { requireAll: args.includes('--require-all') });
  console.log(errors.length ? errors.join('\n') : `OK：${Object.keys(entries).length} 筆全過`);
  process.exit(errors.length ? 1 : 0);
}

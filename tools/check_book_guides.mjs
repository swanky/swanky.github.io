// 檢查 _data/book_guides/<book>.json（每回白話導讀與難詞小註）的機械規則。
// 用法：node tools/check_book_guides.mjs <book> [--staging <dir>] [--require-all]
//   不帶 --staging：檢查正式資料檔；帶 --staging：檢查初稿資料夾（每回一個 cNNN.json，可另含 anchors、question）。
// 規則：
//   1. 欄位齊全、字數在範圍內
//   2. highlights／cast／words 附的段落編號存在於該回原文；人名與難詞逐字出現在所附段落
//   3. 全書人名字典（各回 cast＋角色館）中的名字出現在導讀，本回原文就要有這個人（名字或任一別名）
//   4. 禁詞：底本沒有的情節詞（征遼、方臘…）；gated 的詞只准出現在原文有這個詞的回
//   5. text_sha256 與章節 front matter 一致（原文變動 → 導讀過期）
//   6. 初稿的情節節點與提問線索：段落存在、不重複、引句逐字在該段
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseYamlSequence } from './lib/mini-yaml.mjs';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
export const BOOKS = parseYamlSequence(readFileSync(join(ROOT, '_data/books.yml'), 'utf8'));

// 各書的特別規則。沒列的書只套通用規則，版本用 books.yml 的 primary_edition。
// generic：某回拿來當人名的泛稱，不列入全書人名字典；also：原文換了稱呼的同一人。
const BOOK_RULES = {
  shuihu: { banned: ['征遼', '方臘', '征田虎', '征王慶', '田虎', '王慶'], gated: ['招安'] },
  sanguo: { also: { 周瑜: ['周郎', '公瑾'] } },
  xiyou: { gated: ['白骨精'] },
  honglou: { banned: ['獄神廟', '脂硯齋', '探佚'] },
  rulin: {
    generic: ['女婿', '老六', '母親', '小廝', '二先生', '知縣'],
    also: {
      婁三公子: ['三公子'], 張靜齋: ['張師陸'], 嚴監生: ['嚴大育', '嚴致和'], 嚴貢生: ['嚴大位'], 馬二先生: ['馬純上'],
      范進: ['張、范二位'], 蘧公孫: ['蘧駪夫'], 莊紹光: ['莊徵君', '莊尚志'], 余大先生: ['余有達'], 余二先生: ['余有重', '余持'],
    },
  },
  fengshen: { generic: ['千年狐狸'], also: { 燃燈道人: ['燃燈'], 周武王: ['武王'], 姜子牙: ['子牙', '姜尚'] } },
};
export const guideEdition = (book) => BOOKS.find((b) => b.id === book).primary_edition;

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
    for (const m of body.matchAll(/<p id="(p-[\d-]+)">([\s\S]*?)<\/p>/g)) {
      paras.set(m[1], m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
    }
    const text = [...paras.values()].join('') + (fm[1].match(/^couplet: "(.*)"/m)?.[1] ?? '');
    out.set(n, { sha, paras, text });
  }
  return out;
}

const len = (s) => [...(s ?? '')].length;
const between = (s, a, b) => len(s) >= a && len(s) <= b;

export function checkGuides(book, entries, { requireAll = false } = {}) {
  const { banned = [], gated = [], generic = [], also = {} } = BOOK_RULES[book] ?? {};
  const story = BOOKS.find((b) => b.id === book).unit === '篇';
  const chapters = loadChapters(book, guideEdition(book));
  const errors = [];
  const err = (k, msg) => errors.push(`${k}: ${msg}`);

  // 人名字典：同一個人的所有稱呼放一組（角色館的名字＋別名）；各回 cast 的名字自成一組
  const dict = new Map();
  for (const e of Object.values(entries)) for (const c of e.cast ?? []) dict.set(c.name, [c.name]);
  const charFile = join(ROOT, '_data/book_characters', `${book}.json`);
  if (existsSync(charFile)) {
    for (const c of JSON.parse(readFileSync(charFile, 'utf8'))) {
      const all = [c.name, ...(c.aliases ?? [])];
      for (const a of all) dict.set(a, all);
    }
  }
  for (const [n, more] of Object.entries(also)) dict.set(n, [n, ...more]);
  for (const n of [...dict.keys()]) if (len(n) < 2 || generic.includes(n)) dict.delete(n);
  // 謄本裡少數人名夾著簡體字（香怜）。導讀寫正體，比對人名時當成同一個字
  const plain = (s) => s.replaceAll('怜', '憐');

  if (requireAll) for (const n of chapters.keys()) if (!entries[`c${n}`]) err(`c${n}`, '缺導讀');

  for (const [k, e] of Object.entries(entries)) {
    const ch = chapters.get(Number(k.slice(1)));
    if (!ch) { err(k, '找不到對應章節'); continue; }
    const at = (p) => ch.paras.get(p);
    if (e.text_sha256 !== ch.sha) err(k, 'text_sha256 與原文不符（原文變動或填錯）');
    if (!between(e.brief, 10, 45)) err(k, `brief 字數 ${len(e.brief)}（需 10–45）`);
    if (!between(e.intro, story ? 80 : 120, 340)) err(k, `intro 字數 ${len(e.intro)}（需 120–340，短篇 80 起）`);
    if (!Array.isArray(e.highlights) || e.highlights.length < 2 || e.highlights.length > 4) err(k, 'highlights 需 2–4 條');
    if (!Array.isArray(e.cast) || e.cast.length < 1 || e.cast.length > 8) err(k, 'cast 需 1–8 人');
    for (const h of e.highlights ?? []) {
      if (!h.text || !Array.isArray(h.p) || !h.p.length) { err(k, `highlight 缺 text 或段落編號：${JSON.stringify(h)}`); continue; }
      for (const p of h.p) if (!at(p)) err(k, `highlight 段落 ${p} 不存在`);
    }
    for (const c of e.cast ?? []) {
      if (!c.note) err(k, `cast「${c.name}」沒有說明`);
      if (!at(c.p)) err(k, `cast「${c.name}」段落 ${c.p} 不存在`);
      else if (![c.name, ...(also[c.name] ?? [])].some((n) => plain(at(c.p)).includes(plain(n)))) err(k, `cast「${c.name}」不在所附段落 ${c.p}`);
    }
    const seen = new Set();
    for (const w of e.words ?? []) {
      if (!between(w.w, 1, 8) || !between(w.note, 2, 40)) err(k, `難詞「${w.w}」長度不對：${w.note}`);
      if (seen.has(w.w)) err(k, `難詞「${w.w}」重複`);
      seen.add(w.w);
      if (!at(w.p)) err(k, `難詞「${w.w}」段落 ${w.p} 不存在`);
      else if (!at(w.p).includes(w.w)) err(k, `難詞「${w.w}」不在所附段落 ${w.p}`);
    }
    if (e.words && (e.words.length < 3 || e.words.length > 20)) err(k, `難詞 ${e.words.length} 個（需 3–20）`);
    if (e.anchors) {
      const ps = e.anchors.map((a) => a.p);
      if (ps.length > 8 || ps.length < Math.min(3, ch.paras.size)) err(k, `情節節點 ${ps.length} 條（需 3–8，段落不足時每段一條）`);
      if (ps.some((p, i) => i && p <= ps[i - 1])) err(k, '情節節點沒有依段落順序排，或同段重複');
      for (const a of e.anchors) {
        if (!at(a.p)) err(k, `情節節點段落 ${a.p} 不存在`);
        if (!between(a.t, 1, 12)) err(k, `情節節點「${a.t}」超過 12 字`);
      }
    }
    if (e.question) {
      const q = e.question;
      if (!q.question || !q.hint || !q.clues?.length) err(k, '提問缺問題、提示或線索');
      for (const c of q.clues ?? []) {
        if (!at(c.p)?.includes(c.quote)) err(k, `提問線索「${c.quote}」不在 ${c.p}`);
        if (/[,{}[\]#:]/.test(c.label + c.quote)) err(k, `提問線索含半形符號：${c.label}／${c.quote}`);
      }
      for (const s of [q.question, q.hint]) if (/\n|: | #|^[-?:,[\]{}#&*!|>'"%@`]/.test(s ?? '')) err(k, `提問文字有不能直接寫進 YAML 的符號：${s}`);
    }
    const prose = [e.brief, e.intro, ...(e.highlights ?? []).map((h) => h.text)].join('\n');
    for (const [name, all] of dict) {
      if (prose.includes(name) && !all.some((x) => plain(ch.text).includes(plain(x)))) err(k, `導讀提到「${name}」，本回原文沒有這個人`);
    }
    for (const w of banned) if (prose.includes(w)) err(k, `禁詞「${w}」（底本沒有的情節）`);
    for (const w of gated) if (prose.includes(w) && !ch.text.includes(w)) err(k, `「${w}」不在本回原文`);
    const half = `${prose}${(e.words ?? []).map((w) => w.note).join('')}`.match(/[一-鿿][,;:!?]|[,;:!?][一-鿿]/);
    if (half) err(k, `半形標點「${half[0]}」`);
  }
  return errors;
}

export function readStaging(dir) {
  const entries = {};
  for (const f of readdirSync(dir).filter((x) => /^c\d+\.json$/.test(x))) entries[`c${Number(f.slice(1, -5))}`] = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  return entries;
}

if (process.argv[1] && process.argv[1].endsWith('check_book_guides.mjs')) {
  const args = process.argv.slice(2);
  const book = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--staging') ?? 'shuihu';
  const si = args.indexOf('--staging');
  const entries = si >= 0 ? readStaging(args[si + 1])
    : JSON.parse(readFileSync(join(ROOT, '_data/book_guides', `${book}.json`), 'utf8'))[guideEdition(book)];
  const errors = checkGuides(book, entries, { requireAll: args.includes('--require-all') });
  console.log(errors.length ? errors.join('\n') : `OK：${Object.keys(entries).length} 筆全過`);
  process.exit(errors.length ? 1 : 0);
}

/**
 * 套用更正清單後，在 repo 根目錄執行 node tools/sync_text_corrections.mjs。
 * 預設比較 HEAD 與工作目錄（含已暫存），已提交可指定 --base <更正前的 commit>。
 * --check 只檢查。遇到沒有把握的引文就停下，不改寫導讀、圖說或其他文章。
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, isDeepStrictEqual } from 'node:util';
import { correctChapter } from './apply_text_corrections.mjs';
import { prefix10 } from './merge_book_anchors.mjs';
import { parseYamlSequence } from './lib/mini-yaml.mjs';

const read = path => readFileSync(path, 'utf8');
const sha = text => createHash('sha256').update(text).digest('hex');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const flat = text => text.trim().replace(/\r?\n\s*/g, '');
const paragraphs = text => text.split(/\n\s*\n/).filter(p => p.trim()).map(flat);
const pad = n => String(n).padStart(3, '0');

// 一段可能有幾處更正。逐次套用，每次只記最小改動的範圍，包含句中的補字。
export function changes(before, after, fixes, label) {
  if (correctChapter(before, fixes, label).text !== after) {
    throw new Error(label + ' 更正清單無法重現原文，請確認 --base 與更正順序');
  }
  const raw = before.trimEnd().split(/\n\s*\n/);
  const rows = paragraphs(before).map(text => ({ old: text, text, edits: [] }));
  for (const [p, from, to] of fixes) {
    const row = rows[p - 1];
    const a = [...row.text];
    raw[p - 1] = raw[p - 1].replace(from, () => to);
    row.text = flat(raw[p - 1]);
    const b = [...row.text];
    let i = 0, end = a.length, next = b.length;
    while (i < end && i < next && a[i] === b[i]) i++;
    while (end > i && next > i && a[end - 1] === b[next - 1]) { end--; next--; }
    if (end !== next || i !== end) row.edits.push({ i, end, next });
  }
  return rows;
}

export function syncQuote(row, quote, label) {
  if (!row) throw new Error(label + ' 找不到原段落');
  const fail = () => { throw new Error(label + ' 引文需人工核對「' + quote + '」'); };
  if (!quote) fail();
  const first = row.old.indexOf(quote);
  if (first < 0) return row.text.includes(quote) ? quote : fail();
  if (row.old === row.text) return quote;
  const result = new Set();
  for (let at = first; at !== -1; at = row.old.indexOf(quote, at + 1)) {
    let start = [...row.old.slice(0, at)].length;
    let stop = start + [...quote].length;
    for (const { i, end, next } of row.edits) {
      // 引文邊界外新增的字不算進去。邊界落在不等長的換字中間，無法推算。
      if (i >= stop) continue;
      if (end <= start) start += next - end;
      else if (next !== end && (i < start || end > stop)) fail();
      stop += next - end;
    }
    result.add([...row.text].slice(start, stop).join(''));
  }
  const [mapped] = result;
  // 舊句只在別處出現，或同一句有不同改法，重跑時會認錯位置。
  if (!mapped || result.size !== 1 || (mapped !== quote && row.text.includes(quote))) fail();
  return mapped;
}

// 若舊清單把原先正確的字改錯，撤掉那一條。只接受能由舊文唯一反推、重現新文的更動。
export function deltaFixes(before, after, label) {
  let i = 0;
  const removed = [];
  for (const old of before) {
    if (isDeepStrictEqual(old, after[i])) i++;
    else {
      const [p, from, to] = old;
      if (!to) throw new Error(label + ' 無法反推先前刪除的字');
      removed.push([p, to, from]);
    }
  }
  return [...removed.reverse(), ...after.slice(i)];
}

// 逐欄改字串，保留原檔的縮排、換行與相同內容的其他欄位。
export function rewriteJson(source, edit) {
  const data = JSON.parse(source);
  const before = structuredClone(data);
  edit(data);
  if (isDeepStrictEqual(before, data)) return source;
  // 用相同的 JSON 結構記住每個值的原始位置。數字鍵經 JS 列舉後可能換序。
  const string = /"(?:\\.|[^"\\])*"(\s*:)?/g;
  const spans = [];
  const offsets = JSON.parse(source.replace(string, (token, key) =>
    key ? token : String(spans.push(token) - 1)));
  function replaceValues(old, updated, offset) {
    if (old === updated) return;
    if (typeof old === 'string' && typeof updated === 'string') {
      spans[offset] = JSON.stringify(updated);
    } else if (old && typeof old === 'object' && updated && typeof updated === 'object') {
      for (const k of Object.keys(old)) replaceValues(old[k], updated[k], offset[k]);
    } else {
      throw new Error('只能更正原有的字串欄位');
    }
  }
  replaceValues(before, data, offsets);
  let i = 0;
  const result = source.replace(string, (token, key) => key ? token : spans[i++]);
  if (!isDeepStrictEqual(JSON.parse(result), data)) throw new Error('資料欄位已變，請人工核對');
  return result;
}

export function syncFrames(data, field, rows, label) {
  const visit = node => {
    if (!node || typeof node !== 'object') return;
    const first = node[field];
    const refs = Array.isArray(first) && typeof first[0] === 'string' ? [first] : [];
    for (const ref of [...refs, ...(node[field + 'More'] ?? [])]) {
      const [p, quote] = ref;
      ref[1] = syncQuote(rows[Number(p) - 1], quote, label + ' ' + field + ' p' + p);
    }
    Object.values(node).forEach(visit);
  };
  visit(data);
}

export function syncQuestions(source, books, lookup) {
  let book, chapter;
  return source.replace(/[^\r\n]+/g, line => {
    if (/^[\w-]+:$/.test(line)) book = books.find(b => b.id === line.slice(0, -1));
    const key = line.match(/^  c(\d+):$/);
    if (key) chapter = Number(key[1]);
    const clue = line.match(/^      - \{ label: [^,]+, quote: ([^,]+), (.+) \}$/);
    if (!clue) {
      if (line.includes('quote:') && !line.trimStart().startsWith('#')) throw new Error('無法辨識提問 ' + line);
      return line;
    }
    const [, quote, refs] = clue;
    const results = refs.split(', ').map(pair => {
      const [id, p] = pair.split(': ');
      const edition = book.editions.find(e => e.id === id);
      const n = chapter + (edition.story_offset || 0);
      const rows = lookup(book.id, id, n);
      return rows ? syncQuote(rows[Number(p) - 1], quote, book.id + '/' + id + ' ' + n + '-' + p) : quote;
    });
    if (new Set(results).size > 1 || /[,{}[\]#:]/.test(results[0])) {
      throw new Error(book.id + ' c' + chapter + ' 請核對各版共用的提問「' + quote + '」');
    }
    return line.replace('quote: ' + quote, () => 'quote: ' + results[0]);
  });
}

function loadChanges(base) {
  const rev = git('rev-parse', '--verify', '--end-of-options', base + '^{commit}').trim();
  const old = path => git('show', rev + ':' + path).replace(/\r\n/g, '\n');
  const editions = new Map();
  for (const path of git('diff', '--name-only', rev, '--', 'content/').split('\n')) {
    const m = path.match(/^(content\/([^/]+)\/editions\/([^/]+))\/(?:chapter_index\.json|corrections\.json|chapters\/|annotations\/)/);
    if (!m || editions.has(m[1])) continue;
    const [, dir, book, id] = m;
    const index = dir + '/chapter_index.json';
    const list = dir + '/corrections.json';
    const previous = new Map(JSON.parse(old(index)).map(e => [e.chapter, e]));
    const prior = JSON.parse(old(list)).chapters;
    const current = JSON.parse(read(list)).chapters;
    const chapters = new Map();
    for (const entry of JSON.parse(read(index))) {
      const { chapter: n, path, text_sha256: hash } = entry;
      const before = previous.get(n);
      const where = dir + '/' + path;
      if (!before || before.path !== path) throw new Error(where + ' 並非原回更正');
      const text = read(where).replace(/\r\n/g, '\n');
      if (sha(text) !== hash) throw new Error(where + ' 校驗碼不符');
      if (before.text_sha256 === hash) continue;
      const prev = prior[pad(n)]?.fixes ?? [];
      const fixes = current[pad(n)]?.fixes ?? [];
      const delta = deltaFixes(prev, fixes, where);
      if (!delta.length) throw new Error(where + ' 缺少對應的更正清單');
      const rows = changes(old(where), text, delta, where);
      chapters.set(n, { hash, rows });
    }
    editions.set(dir, { book, id, chapters });
  }
  return editions;
}

function plan(editions) {
  const books = parseYamlSequence(read('_data/books.yml'));
  const files = new Map();
  const json = (path, edit) => {
    if (!existsSync(path)) return;
    const source = files.get(path) ?? read(path);
    const updated = rewriteJson(source, edit);
    if (updated !== source) files.set(path, updated);
  };
  for (const { book, id, chapters } of editions.values()) {
    const key = book + '-' + id;
    json('_data/book_guides/' + book + '.json', data => {
      for (const [n, { hash, rows }] of chapters) {
        const guide = data[id]?.['c' + n];
        if (!guide) continue;
        guide.text_sha256 = hash;
        for (const word of guide.words ?? []) {
          word.w = syncQuote(rows[Number(word.p.split('-').at(-1)) - 1], word.w, key + ' ' + word.p);
        }
      }
    });
    json('_data/book_anchors/' + key + '.json', data => {
      for (const [n, { rows }] of chapters) {
        for (const anchor of data['c' + n] ?? []) {
          const text = rows[anchor.p - 1]?.text;
          if (!text) throw new Error(key + ' 節點失去原段落 ' + n + '-' + anchor.p);
          if (!text.replace(/\s/g, '').startsWith(anchor.k.replace(/\s/g, ''))) {
            anchor.k = prefix10(text.replace(/\s/g, ''));
          }
        }
      }
    });
    if (book === 'honglou') {
      const field = { 'wikisource-120': 'main', 'gengchen-78': 'early' }[id];
      if (field) for (const [n, { rows }] of chapters) {
        json('_data/honglou_full/c' + pad(n) + '.json', data => syncFrames(data, field, rows, key + ' ' + n));
      }
    }
    const primary = books.find(b => b.id === book).primary_edition;
    const updateLine = (line, ref) => {
      const match = ref.match(/p-(\d+)-(\d+)$/);
      if (!match) return;
      const chapter = chapters.get(Number(match[1]));
      if (!chapter) return;
      const row = chapter.rows[Number(match[2]) - 1];
      const period = line.quote.endsWith('。') && !row.old.includes(line.quote) ? '。' : '';
      const q = period ? line.quote.slice(0, -1) : line.quote;
      line.quote = syncQuote(row, q, key + ' ' + ref) + period;
    };
    if (id === primary) json('_data/book_people/' + book + '.json', data => {
      for (const person of Object.values(data)) for (const line of person.lines) updateLine(line, line.p);
    });
    if (id === primary) {
      json('_data/reader_listening.json', data => {
        for (const line of data) if (line.url.startsWith('/' + book + '/text/')) updateLine(line, line.id);
      });
      json('_data/book_design/' + book + '.json', data => {
        for (const line of data) if (line.source && line.quote) updateLine(line, line.source);
      });
      if (book === 'honglou') {
        const file = 'honglou/characters/index.html';
        const source = read(file);
        const next = source.replace(/(source: \/honglou\/text\/\d+\/#(p-\d+-\d+)\s+quote: )([^\r\n]+)/g,
          (_, prefix, id, quote) => {
            const line = { quote };
            updateLine(line, id);
            return prefix + line.quote;
          });
        if (next !== source) files.set(file, next);
      }
    }
    json('_data/book_scenes.json', data => {
      for (const scene of data[book] ?? []) for (const line of scene.lines) {
        const ed = line.url.match(/\/text\/([^/]+)\/\d+\//)?.[1] ?? primary;
        if (ed === id) updateLine(line, line.url);
      }
    });
  }
  const lookup = (book, id, n) => editions.get('content/' + book + '/editions/' + id)?.chapters.get(n)?.rows;
  const main = lookup('honglou', 'wikisource-120', 3);
  const early = lookup('honglou', 'gengchen-78', 3);
  if (main || early) json('_data/honglou_readings.json', data => {
    for (const story of data) {
      const label = '紅樓夢第三回 ' + story.id;
      if (main && story.bridge) story.bridge = syncQuote(main[Number(story.lines[0].main) - 1], story.bridge, label);
      for (const line of story.lines) {
        const q = main ? syncQuote(main[Number(line.main) - 1], line.quote, label) : line.quote;
        const other = line.earlyQuote ?? line.quote;
        const e = early ? syncQuote(early[Number(line.early) - 1], other, label) : other;
        if (line.earlyQuote) line.earlyQuote = e;
        else if (q !== e) throw new Error(label + ' 兩版引文不同，請補 earlyQuote');
        line.quote = q;
      }
    }
  });
  const path = '_data/book_questions.yml';
  const source = read(path);
  const next = syncQuestions(source, books, lookup);
  if (source !== next) files.set(path, next);
  return files;
}

function main() {
  const { values: { base, check } } = parseArgs({ options: {
    base: { type: 'string', default: 'HEAD' }, check: { type: 'boolean' },
  } });
  const editions = loadChanges(base);
  const files = plan(editions);
  for (const path of files.keys()) console.log((check ? '待同步 ' : '同步 ') + path);
  if (check && files.size) throw new Error('尚有 ' + files.size + ' 份資料未同步');
  for (const [path, body] of files) writeFileSync(path, body, 'utf8');
  const run = (tool, ...args) => {
    const output = execFileSync(process.execPath, ['tools/' + tool + '.mjs', ...args, ...(check && !args.includes('--check') ? ['--check'] : [])],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
    const lines = output.trim().split('\n');
    console.log(tool === 'build_search_index' ? lines.at(-1) : lines[0]);
  };
  for (const { book, id } of editions.values()) {
    run('apply_text_corrections', book, id, '--check');
    run('import_book_chapters', book, id);
    if (book === 'honglou' && id === 'gengchen-78') run('append_chapter_annotations', book, id);
  }
  run('build_search_index');
  console.log((check ? '已核對 ' : '已同步 ') + editions.size + ' 版，' + files.size + ' 份引用資料');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();

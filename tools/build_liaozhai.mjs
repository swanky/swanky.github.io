/**
 * 《聊齋志異》短篇匯入：維基文庫 wikitext → content/liaozhai/stories/*.txt → _data/liaozhai_text.json
 *
 *   node tools/build_liaozhai.mjs <放 01.txt、02.txt 的資料夾>   從 wikitext 重新產生 content/
 *   node tools/build_liaozhai.mjs                               只由 content/ 重產 _data/
 *
 * 取字規則（頁面上也要照實說明）：
 *   {{另|甲|乙}}、{{僻字|字|組字式}} 取第一個；{{*|…}} 評語與 <ref> 註解不收；其餘用字一律照錄。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

export const STORIES = [
  { slug: 'laoshan-daoshi', title: '勞山道士', volume: '01' },
  { slug: 'lu-pan', title: '陸判', volume: '02' },
  { slug: 'nie-xiaoqian', title: '聶小倩', volume: '02' },
];

export function cleanWikitext(raw) {
  let s = raw.replace(/\r\n/g, '\n').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<\/?u>/g, '');
  s = s.replace(/\{\{\*\|[^{}]*\}\}/g, '').replace(/\{\{(?:另|僻字)\|([^{}|]*)\|[^{}]*\}\}/g, '$1');
  if (/[{}<>[\]]/.test(s)) throw new Error(`還有沒處理的標記：${s.match(/.{0,20}[{}<>[\]].{0,20}/)[0]}`);
  // 空行分段；段落中間的單一換行是原始檔折行
  return s.split(/\n\s*\n/).map((p) => p.replace(/\n/g, '').replace(/^[\s　]+|[\s　]+$/g, '')).filter(Boolean);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('tools/build_liaozhai.mjs')) {
  const dir = 'content/liaozhai/stories';
  mkdirSync(dir, { recursive: true });
  const src = process.argv[2];
  const out = {};
  for (const { slug, title, volume } of STORIES) {
    const file = join(dir, `${slug}.txt`);
    if (src) {
      const wiki = readFileSync(join(src, `${volume}.txt`), 'utf8').replace(/\r\n/g, '\n');
      const heading = new RegExp(`^=+\\s*${title}\\s*=+[ \\t]*$`, 'm').exec(wiki);
      if (!heading) throw new Error(`找不到 ${title}`);
      const rest = wiki.slice(heading.index + heading[0].length);
      const end = rest.search(/^==/m);
      writeFileSync(file, cleanWikitext(end < 0 ? rest : rest.slice(0, end)).join('\n\n') + '\n');
    }
    const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    out[slug] = { sha256: createHash('sha256').update(text).digest('hex'), paragraphs: text.trim().split('\n\n') };
  }
  writeFileSync('_data/liaozhai_text.json', JSON.stringify(out, null, 1) + '\n');
  for (const [k, v] of Object.entries(out)) console.log(k, v.paragraphs.length, '段');
}

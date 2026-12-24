/**
 * 從中文維基文庫抓章回原文，轉成 content/ 的 staged 純文字格式。
 *
 * 為什麼需要這條管道：素材包的紅樓夢底本是簡→繁機器轉換的劣本（繁體形完全
 * 不存在、73% 句末用「．」、多數回無分段），不能當原文用。站上《金瓶梅》正是
 * 從維基文庫收錄的，品質良好——同一條路走給其餘作品。
 *
 * 用法：
 *   node tools/fetch_wikisource.mjs --book honglou --edition wikisource-120 \
 *     --page "紅樓夢/第{NNN}回" --from 1 --to 120 [--dry 3]
 *
 *   --page   維基文庫頁名樣板。{NNN}＝補零三位（第001回）；{NN}＝補零兩位；{CN}＝中文數字（第一回）
 *   --stories <json>  短篇集：改讀清單 {"entries":[{chapter,slug,title,page,section?,author?,source_note?,breaks?,group?,order?,keep_notes?}]}，
 *            每篇一個檔，第一段是篇名。清單放在 content/<book>/editions/<edition>/sources.json。
 *            breaks 是「從這幾個字開始另起一段」的清單，給整篇不分段的來源用，只加分段、不動文字
 *            group／order 是目錄的分組與排序（chapter 一旦上線就不能改，後補的篇章靠 order 排進原書的位置）
 *            keep_notes：{{*|（…）}} 在這一篇是原書的小字註，照樣留在正文裡
 *   --front <頁名>    第一回之前另有一篇（水滸一百二十回本的「引首」）：存成第 000 回，後面的回號不動
 *   --cache <json>    已抓好的頁面（{頁名:{text}}），有就不再連線
 *   --dry N  只抓前 N 回並印出結果，不寫檔（用來確認轉換規則）
 *
 * 輸出：content/<book>/editions/<edition>/
 *   chapters/NNN.txt        正文（下游 import_book_chapters.mjs 吃這個）
 *   annotations/NNN.jsonl   抄本夾註（脂批等），與正文分離保存
 *   chapter_index.json / metadata.json
 *
 * 轉換原則：**只移除維基文庫的排版與編者附加物，不動原文一個字。**
 * 抄本夾註（庚辰本的脂批）不是小說正文，但也不是現代編者添加的——所以不丟掉，
 * 另存 annotations/ 供日後當輔助層用（PLAN.md §6：原文與輔助資訊分層）。
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf(`--${k}`); return i > -1 ? argv[i + 1] : d; };
const BOOK = arg('book');
const EDITION = arg('edition');
const PAGE_TPL = arg('page');
const FRONT = arg('front');
const FROM = Number(arg('from', 1));
const TO = Number(arg('to', 1));
const DRY = argv.includes('--dry') ? Number(arg('dry', 3)) : 0;
const STORIES = arg('stories') ? JSON.parse(readFileSync(arg('stories'), 'utf8')).entries : null;
const CACHE = arg('cache') ? JSON.parse(readFileSync(arg('cache'), 'utf8')) : {};
// 這個檢查與底下的抓取流程只在「直接用 node 跑這支檔案」時才執行——測試要 import
// wikitextToPlain／extractMarks／anchorFor 這些純函式來驗對位，不能一 import 就 exit。
const RUN_AS_CLI = (process.argv[1] || '').replace(/\\/g, '/').endsWith('tools/fetch_wikisource.mjs');
if (RUN_AS_CLI && (!BOOK || !EDITION || !(PAGE_TPL || STORIES))) {
  console.error('用法：node tools/fetch_wikisource.mjs --book <id> --edition <id> --page "書名/第{NNN}回" --from 1 --to 120 [--dry 3]');
  process.exit(1);
}

const UA = 'classic-novel-reader/1.0 (non-commercial reading page)';
const pad3 = (n) => String(n).padStart(3, '0');
const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 阿拉伯數字 → 中文數字（維基文庫有些書的分頁名用「第七十八回」而非「第078回」）。 */
export function toChineseNumeral(n) {
  const d = '零一二三四五六七八九';
  if (n <= 10) return n === 10 ? '十' : d[n];
  if (n < 20) return `十${d[n % 10]}`;
  if (n < 100) return `${d[Math.floor(n / 10)]}十${n % 10 ? d[n % 10] : ''}`;
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (rest === 0) return `${d[h]}百`;
  if (rest < 10) return `${d[h]}百零${d[rest]}`;
  return `${d[h]}百${toChineseNumeral(rest)}`;
}

const pageNameFor = (n) => PAGE_TPL.replace('{NNN}', pad3(n)).replace('{NN}', String(n).padStart(2, '0')).replace('{CN}', toChineseNumeral(n));

/** 標題行的純文字：去掉連結與模板。廣記的標題寫成 ===[[謝小娥傳]]　{{*|（李公佐撰）}}=== */
const headingText = (line) => replaceTemplates(line.replace(/^=+|=+\s*$/g, '').replace(/\{\{ProperNoun\|([^{}|]*)\}\}/g, '$1'), () => '')
  .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/^[\s　]+|[\s　]+$/g, '');

/** 短篇集的一頁常收很多篇：切出「== 篇名 ==」到下一個標題為止。沒指定 section 就是整頁一篇。 */
export function sectionOf(wikitext, title) {
  if (!title) return wikitext;
  const s = wikitext.replace(/\r\n/g, '\n');
  for (const m of s.matchAll(/^==+[^\n]*==+[ \t]*$/gm)) {
    if (headingText(m[0]) !== title) continue;
    const rest = s.slice(m.index + m[0].length);
    const end = rest.search(/^==/m);
    return end < 0 ? rest : rest.slice(0, end);
  }
  throw new Error(`找不到標題「${title}」`);
}

/** 在指定的字串前面另起一段。每個字串必須剛好出現一次；除了分段，文字一個字都不能變。 */
export function addBreaks(text, breaks = []) {
  let out = text;
  for (const b of breaks) {
    if (out.split(b).length !== 2) throw new Error(`分段點「${b}」出現 ${out.split(b).length - 1} 次，必須剛好 1 次`);
    out = out.replace(b, () => `\n\n${b}`);
  }
  const bare = (x) => x.replace(/\s/g, '');
  if (bare(out) !== bare(text)) throw new Error('分段後文字有變動');
  return out.replace(/\n{3,}/g, '\n\n');
}

async function fetchRaw(pageName) {
  if (CACHE[pageName]) return CACHE[pageName].text;
  const url = `https://zh.wikisource.org/w/index.php?title=${encodeURIComponent(pageName)}&action=raw`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res.text();
    if (res.status === 404) throw new Error(`404 找不到頁面：${pageName}`);
    if (attempt === 3) throw new Error(`${pageName} 取得失敗：HTTP ${res.status}`);
    await sleep(1200 * attempt);
  }
  throw new Error('unreachable');
}

/**
 * 批語位置標記（Unicode 私用區）。
 *
 * 為什麼用標記搬運、不記字元位移：批語被挖掉的當下雖然知道位移，但正文接著還要
 * 經過 <poem>／<br>／繁簡標記／導覽行／連結／段落邊界／空白收斂一連串 replace，
 * 位移全部失效。改成插一個標記讓它**跟著正文走完整條管線**，最後在段落切好之後
 * 才掃描標記所在位置——位移會被破壞，標記不會。
 *
 * 選字條件：不是空白（不受 trim 與空白收斂影響）、不含 `{{`／`[[`／`<`／`【`
 * （不被任何轉換規則匹配）、對 `^　　` 段落邊界判斷的行為與 `{{` 一致（皆為非空白）。
 */
const MARK_OPEN = '\uE000';
const MARK_CLOSE = '\uE001';
export const MARK_RE = /[\uE000\uE001]/;
const mark = (i) => `${MARK_OPEN}${i}${MARK_CLOSE}`;

/**
 * 從一個段落裡取出所有批語標記，回傳去掉標記後的乾淨文字與每條的位置。
 * offset 是**移除全部標記後**的段內字元位置，所以前面標記的寬度不會累積成誤差。
 */
export function extractMarks(paraText) {
  let clean = '';
  const hits = [];
  let i = 0;
  while (i < paraText.length) {
    if (paraText[i] === MARK_OPEN) {
      const close = paraText.indexOf(MARK_CLOSE, i);
      if (close === -1) { clean += paraText[i]; i += 1; continue; }
      hits.push({ idx: Number(paraText.slice(i + 1, close)), offset: clean.length });
      i = close + 1;
      continue;
    }
    clean += paraText[i];
    i += 1;
  }
  return { clean, hits };
}

/** 錨點引文回溯的邊界：中文句讀。 */
const ANCHOR_STOP = /[，。？！；：、「」『』（）〈〉《》…—　\s]/;
/** 引文裡至少要有一個這種「實質字元」，不然就等於沒有資訊 */
const ANCHOR_SUBSTANCE = /[^，。？！；：、「」『』（）〈〉《》…—　\s]/;
const ANCHOR_MAX = 14;

/**
 * 錨點引文＝批語插入點前面那一句正文，讀者靠它一眼看出這條批在批什麼。
 *
 * 三條規則都是實測逼出來的：
 *   1. **緊鄰批語的標點要整群收進引文**。脂批大量是句末側批（「…之熟套起法。」後面
 *      直接接批語），只要遇標點就停，引文會是空字串——第 5 回有一半的批語踩到這個。
 *      而且**必須跳過整群標點、不是只跳一個**：對話收尾是「。」」兩個標點連著，
 *      只跳一個就會停在引號上，引文變成孤零零一個「」」——盲測抽樣時發現全庫有
 *      851 條（23.7%）這樣退化，讀者看到會以為對位壞了。
 *   2. **不跨過前一條批語的位置**。否則「無稽也」的引文會把「於大荒山」一起吃進來，
 *      那是前一條批的地盤。
 *   3. **引文全是標點就當沒有引文**（前一條批語剛好緊貼在標點之間的情形）。
 *      寧可只顯示批語本文，也不要掛一個沒有資訊的符號上去。
 * 超過 14 字就從尾端截取（離批語最近的部分最有用），並在前面補「…」表示還有前文。
 */
export function anchorFor(clean, offset, prevOffset = 0) {
  const lo = Math.max(prevOffset, 0);
  let start = offset;
  while (start > lo && ANCHOR_STOP.test(clean[start - 1])) start -= 1;
  while (start > lo && !ANCHOR_STOP.test(clean[start - 1])) start -= 1;
  let text = clean.slice(start, offset);
  const truncated = text.length > ANCHOR_MAX;
  if (truncated) text = text.slice(text.length - ANCHOR_MAX);
  text = text.replace(/^[\s　]+|[\s　]+$/g, '');
  if (!ANCHOR_SUBSTANCE.test(text)) return '';
  return truncated ? `…${text}` : text;
}

/**
 * 逐字掃描處理 {{模板}}，用堆疊配對括號。
 *
 * 為什麼不用正則：脂批裡有巢狀模板（【蒙、戚回前：…以冒{{~|蒙作「帽」}}之…】），
 * 非貪婪比對會停在內層的 }}，導致批語沒被抽乾淨、又被後續規則跨行吃掉，把整回
 * 段落黏成一團。庚辰本第 2、3 回就是這樣只切出 4 段的。
 *
 * @param {string} s wikitext
 * @param {(inner: string) => string|null} handler 收到模板內容，回傳替代字串；回傳 null 表示丟掉
 */
export function replaceTemplates(s, handler) {
  let out = '';
  let i = 0;
  while (i < s.length) {
    const start = s.indexOf('{{', i);
    if (start === -1) { out += s.slice(i); break; }
    out += s.slice(i, start);
    // 找配對的 }}
    let depth = 0;
    let j = start;
    let end = -1;
    while (j < s.length - 1) {
      if (s[j] === '{' && s[j + 1] === '{') { depth += 1; j += 2; continue; }
      if (s[j] === '}' && s[j + 1] === '}') { depth -= 1; j += 2; if (depth === 0) { end = j; break; } continue; }
      j += 1;
    }
    if (end === -1) { out += s.slice(start); break; }   // 括號沒收尾，原樣保留讓殘留檢查抓
    const inner = s.slice(start + 2, end - 2);
    const rep = handler(inner);
    out += rep === null ? '' : rep;
    i = end;
  }
  return out;
}

/**
 * -{…}- 裡的文字：平常是「這個字不要轉換」，原樣取用；也可能是各地寫法並列
 * （-{zh:甲;zh-hans:乙;zh-hant:丙;}-，取正體）或帶旗標（-{A|云}-，取 | 之後）。
 */
export function variantText(body) {
  const forms = Object.fromEntries([...body.matchAll(/(zh(?:-[a-z]+)?)\s*:\s*([^;]*)/gi)].map((m) => [m[1].toLowerCase(), m[2].trim()]));
  for (const k of ['zh-tw', 'zh-hant', 'zh-hk', 'zh']) if (forms[k]) return forms[k];
  return body.replace(/^\s*[A-Za-z]\s*\|/, '');
}

/**
 * wikitext → { text, heading, annotations }
 * 順序重要：先拆掉會包住正文的結構（header、ref、夾註、模板、連結），最後才處理空白。
 */
export function wikitextToPlain(wt) {
  // 零寬字元看不見，留著會讓全文搜尋對不到那個詞（聊齋〈種梨〉來源夾了四個）
  let s = wt.replace(/\r\n/g, '\n').replace(/[\u200B-\u200F\uFEFF]/g, '');
  const annotations = [];
  const headingAnnIdx = new Set();
  let headerHeading = '';

  // 2) 編者註腳與註釋段——現代附加物，不是小說原文
  s = s.replace(/<ref[^>]*\/>/g, '');
  s = s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '');
  // 標題用字兩岸混雜（註釋／注釋／注释／註解…），一律涵蓋；這一段到檔尾全部丟掉
  s = s.replace(/^==+\s*[註注][釋释解][^=\n]*==+[\s\S]*$/m, '');
  s = s.replace(/^==+\s*(?:参考|參考|外部[链連][结結]|參見|参见)[^=\n]*==+[\s\S]*$/m, '');
  s = s.replace(/<references\s*\/?>/g, '');

  // 3) 一次掃完所有模板（堆疊配對，巢狀安全）。三種處理：
  //      header      → 回目藏在 section 參數，取出來當標題，其餘丟掉
  //      內容是【…】 → 抄本夾註（脂批），抽出另存，**不進正文**
  //      其他有 |    → 取第一個 | 之後的內容當正文（{{center|X}}、{{~~|X}}）
  //      其他無 |    → 樣式／授權／Footer 之類，整個丟掉
  const handleTemplate = (inner) => {
    const name = inner.split('|')[0].trim().toLowerCase();
    if (name.startsWith('header')) {
      // 先把巢狀模板攤平再取 section。庚辰本第 3 回的回目裡就夾著一條脂批，
      // 模板內含 |，任何 [^|]* 的正則都會在那裡斷掉、把回目切一半
      //（曾產生「第三回　金陵城起復賈雨村　榮國府收養{{~~」這種標題）。
      const flat = replaceTemplates(inner, (x) => {
        const b = x.indexOf('|');
        const body = b === -1 ? '' : x.slice(b + 1);
        // 回目裡夾的批語（庚辰本第 3 回）：headerHeading 之後會被清掉，插標記沒有意義，
        // 直接記成「掛在回目下」。
        if (/^\s*【/.test(body)) {
          annotations.push(body.replace(/\s+/g, ' ').trim());
          headingAnnIdx.add(annotations.length - 1);
        }
        return '';
      });
      // section 的值可能跨行：庚辰本第 39 回把回目下聯寫在下一行的 '''…''' 裡，
      // 用 [^\n|]* 會斷在換行，只留「第三十九回」半截標題。巢狀模板上面已攤平、
      // 連結這裡先拿掉，剩下的 | 就一定是參數分隔；有的頁把整個表頭寫在同一行
      // （〈離魂記〉），以行首的 | 為界會把 |times=唐 一起當成回目。
      const m = /\|\s*section\s*=([^|]*)/i.exec(`|${flat.replace(/\[\[[^\]]*\]\]/g, '')}`);
      if (m) {
        headerHeading = m[1]
          .replace(/'''/g, '')
          .replace(/-\{([^{}]*)\}-/g, (_, x) => variantText(x))   // 回目裡也有 -{广}-（第 50 回）
          .replace(/【[^】]*】/g, '')
          // 只把跨行接回來（換行前後的空白一起吃掉，換成單一全形空白）。
          // 刻意不收斂行內的連續空白——那是底本的排版，儲存層盡量不動；
          // 顯示層的寬度統一由 tools/import_book_chapters.mjs 處理。
          .replace(/[ \t　]*\n[ \t　]*/g, '　')
          .trim();
      }
      return null;
    }
    // {{Novel|書名|第一回　回目|上一頁|下一頁|}}：回目在第二個參數
    if (name === 'novel' || name === 'novel-f') {
      if (name === 'novel') headerHeading = (inner.split('|')[2] || '').replace(/'''|<br\s*\/?>/g, '').trim();
      return null;
    }
    // {{另|甲|乙}} 並列異文、{{僻字|字|組字式}}、{{!|字|字形說明}}、{{YL|年號|西元}}：取第一個。
    // {{?|字形說明}} 是打不出來的字，來源頁顯示成 □，照樣用 □。{{*|…}} 是評語或注音，不收。
    if (['另', '僻字', '!', 'yl', 'propernoun'].includes(name)) return replaceTemplates(inner.split('|')[1] || '', handleTemplate);
    if (name === '?' || name === 'pua') return '□';   // PUA：來源用自造字，沒有字碼，任何字型都顯示不出來
    // {{gap|4em}} 是留白寬度，不是字
    if (['*', 'gap', 'footer', 'further', 'wikipedia', '檢索', 'textquality'].includes(name)) return null;
    const bar = inner.indexOf('|');
    if (bar === -1) return null;                               // 無參數模板：丟掉
    // {{ppoem|start=follow|詩句|end=follow}}：具名參數是排版設定，不是正文，前面後面都可能出現
    const body = inner.slice(bar).replace(/\|\s*(?:start|end|class|style|align|width)\s*=[^|{}]*(?=\||$)/gi, '').replace(/^\|/, '');
    // 判準是內容被【】包住。同一個 {{~~}} 在紅樓夢 120 回本是用來包正文，
    // 所以只能看內容判斷，不能看模板名。
    if (/^\s*【/.test(body)) {
      annotations.push(replaceTemplates(body, (x) => {         // 夾註內的巢狀模板取其內容
        const b = x.indexOf('|');
        return b === -1 ? '' : x.slice(b + 1);
      }).replace(/\s+/g, ' ').trim());
      return mark(annotations.length - 1);                     // 留下標記，位置隨正文一起走
    }
    // 回傳的內容可能還有巢狀模板（例：{{~~|正文…{{~|校記}}…}}），要再掃一次，
    // 否則會留下未處理的 {{ 被殘留檢查擋下（庚辰本第 4 回就是這樣）。
    return replaceTemplates(body, handleTemplate);
  };
  s = replaceTemplates(s, handleTemplate);

  // 3b) 裸露的抄本夾註：有些批語沒有包在模板裡，直接以【庚辰批語　…】的形式寫在正文中
  //     （第 22 回）。判準與模板內一致：【】內出現 批／側／眉／夾／雙 這類批語標記。
  s = s.replace(/【[^】]{0,10}[批側眉夾雙][\s\S]{0,4000}?】/g, (note) => {
    annotations.push(note.replace(/\s+/g, ' ').trim());
    return mark(annotations.length - 1);
  });

  // 4) <poem> 內每一行都是語意行（詩詞、唱詞），標上縮排讓下游的
  //    logicalLines() 不把它們接成一行；同一個 poem 區塊視為一個段落。
  s = s.replace(/<poem>([\s\S]*?)<\/poem>/g, (_, inner) => {
    const lines = inner.split('\n').map((l) => l.trim()).filter(Boolean);
    return `\n\n${lines.map((l) => `    ${l}`).join('\n')}\n\n`;
  });
  // <br> 也是語意換行（詩句），轉成縮排新行而不是直接刪掉。
  // 後面**只能吃掉空格與定位字元，不能吃換行**——原本寫 \s* 會把 <br> 之後的空行
  // 一起吞掉，段落分隔就沒了（庚辰本第 2、3 回因此整回只切出 4 段）。
  s = s.replace(/<br\s*\/?>[ \t]*/g, '\n    ');

  // 5) 繁簡轉換抑制標記 -{...}- ：保留內文
  s = s.replace(/-\{([^{}]*)\}-/g, (_, x) => variantText(x));
  // MediaWiki 的 :: 縮排標記（用來排詩句）→ 轉成語意行的縮排
  s = s.replace(/^:+[ \t]*/gm, '    ');

  // 7) 行內圖：打不出來的字，來源有時放一張字圖。留下看得懂的記號，讓殘留檢查擋下來，
  //    由人決定寫成什麼字（曾經只剩「46px|」混進正文）。
  s = s.replace(/\[\[(?:File|Image|文件|檔案|档案|圖像|图像):([^\]|]*)[^\]]*\]\]/gi, '〔圖：$1〕');

  // 8) 導覽行——**按結構判斷**：整行只由 [[...]] 連結與空白組成就整行刪掉。
  //    不要比對顯示文字：紅樓夢第 80 回的下一回寫成「高續下一回」，
  //    任何固定字樣清單都會漏掉這種在地變體。
  s = s.replace(/^(?:[\s　]*\[\[[^\]]*\]\])+[\s　]*$/gm, '');

  // 9) 內部連結：[[目標|顯示]] → 顯示；[[目標]] → 目標
  s = s.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1');
  s = s.replace(/\[\[([^\]]*)\]\]/g, '$1');
  s = s.replace(/\[https?:\/\/\S+\s+([^\]]*)\]/g, '$1');

  // 10) 粗體斜體、分隔線、HTML 註解、已知標籤
  s = s.replace(/'''''|'''|''/g, '');
  s = s.replace(/^-{4,}\s*$/gm, '');
  s = s.replace(/__[A-Z]+__/g, '');                                          // __TOC__ 之類的版面指令
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  // 已知標籤逐類處理。**刻意不寫「剝除所有標籤」**——那樣下面的殘留檢查就永遠
  // 不會再響，等於自廢武功；遇到沒見過的標籤要被擋下來、人工判斷怎麼處理。
  s = s.replace(/<卷[一二三四五六七八九十]+完>/g, '');                              // 〈卷一完〉是頁面分隔，不是正文
  s = s.replace(/<section[^>]*\/?>/g, '');                                   // 區段轉錄標記，無內容
  s = s.replace(/<\/?(?:noinclude|includeonly|onlyinclude)[^>]*>/g, '');
  s = s.replace(/<li[^>]*>/g, '\n').replace(/<\/li>/g, '');                  // 列表項各自成行
  s = s.replace(/<\/?[uo]l[^>]*>/g, '\n\n');
  s = s.replace(/<hr\s*\/?>/g, '\n\n');
  s = s.replace(/<\/?(?:small|big|span|div|center|p|sup|sub|i|b|u|s|tt|code|em|strong|font|abbr)[^>]*>/g, '');

  // 10b) 段落邊界：以全角雙空格「　　」開頭的行是新段落的起頭（中文排版慣例）。
  //      有些頁面用空行分段，有些頁面每段各自一行、彼此不空行（庚辰本第 12 回），
  //      統一補上空行，段落切割才不會把整回黏成一團。
  //      只認「恰好兩個全角空格＋非空白」，避免動到詩句那種更深的縮排。
  s = s.replace(/^　　(?=[^\s　])/gm, '\n　　');

  // 11) 空白收尾：有縮排的行保留縮排（語意行），其餘去頭尾空白
  s = s.split('\n').map((l) => (/^[\s　]+\S/.test(l) ? l.replace(/\s+$/, '') : l.trim())).join('\n');
  s = s.replace(/\n{3,}/g, '\n\n').trim();

  // 12) 批語對位（分三步，順序不能顛倒）。
  //
  //     標記已經隨正文走完整條管線、段落也切好了，現在才掃描標記落在哪裡，記下
  //     「第幾段、段內第幾個字、前面那一小段正文」，然後把標記從正文移除。
  //     **正文必須與「從來沒有插過標記」的結果逐字相同**——重抓後 chapters/*.txt
  //     的 git diff 為空就是這件事的證明。前三版都在這裡寫錯，各是一種不同的錯：
  //       a. 整段只有批語的段落（回前總批）在原版是變成空行、被上一步的 trim 連著
  //          下一段的段首縮排一起吃掉。所以要先把這種段落抽掉、再收斂首尾，
  //          否則第一個正文段會多出「　　」（58 個檔案的假差異）。
  //       b. 回目的有無也要看**抽掉之後**的第一段，否則第 5 回會被誤判成「內文沒有
  //          回目」而多補一行「第五回」。
  //       c. 批語**獨占一行**時（詩句段落裡常見），把標記拿掉會留下一個空行、
  //          把那一段劈成兩段，後面所有段號跟著位移（第 5 回 a0023 的 offset
  //          就大過了它所指的那一段）。所以先把獨占一行的標記併回前一行末尾——
  //          語意上它本來就是批在前一行。
  s = s.replace(/([^\n])\n[ \t\u3000]*(\uE000\d+\uE001)/g, '$1$2');
  const positions = [];

  // 12a) 先抽掉「整段只有批語」的段落，記下它們掛在第幾段之後，然後收斂首尾。
  //      para === 0 表示連前一段都還沒有，就是回首。
  const kept = [];
  let seen = 0;
  for (const raw of s.split(/\n\s*\n/)) {
    const { clean, hits } = extractMarks(raw);
    if (!clean.trim()) {
      for (const h of hits) positions[h.idx] = { para: seen, offset: -1, anchor: '' };
      continue;
    }
    seen += 1;
    kept.push(raw);                       // 原樣保留（段內標記留著），位置下一步才算
  }
  s = kept.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();

  // 12b) 段內對位：offset 是移除全部標記後的段內字元位置，所以前面標記的寬度
  //      不會累積成誤差。para 與頁面段落 id `p-{回}-{para}` 對齊。
  //      ⚠ 段尾空白要在這裡就裁掉（下游 splitParagraphs 也會裁）——否則批語剛好
  //      落在段尾空白之後時，offset 會大過最終段落的長度一格（第 6 回 a0088）。
  const clean = [];
  s.split(/\n\s*\n/).forEach((raw, k) => {
    const got = extractMarks(raw);
    const body = got.clean.replace(/\s+$/, '');
    let prevOffset = 0;
    for (const h of got.hits) {
      const offset = Math.min(h.offset, body.length);
      positions[h.idx] = { para: k + 1, offset, anchor: anchorFor(body, offset, prevOffset) };
      prevOffset = offset;
    }
    clean.push(body);
  });
  s = clean.join('\n\n');

  // 13) 回目：內文沒有時用 header 的 section 補上（庚辰本的回目只在 header 裡）。
  //     補了就多一段，前面算好的段號要跟著往後推一位。
  const firstPara = s.split(/\n\s*\n/)[0] || '';
  const looksLikeHeading = /^(第[一二三四五六七八九十百零〇\d]+回|楔子|引首|引子|卷首|凡例)/.test(firstPara.trim());
  if (!looksLikeHeading && headerHeading) {
    s = `${headerHeading}\n\n${s}`;
    for (const pos of positions) if (pos) pos.para += 1;
  }
  // 回目裡夾的批語（庚辰本第 3 回）沒有走標記那條路，直接掛在回目下
  for (const i of headingAnnIdx) positions[i] = { para: 1, offset: -1, anchor: '' };

  // 保命檢查：每一條批語都要有落點。少了就是標記被某條轉換規則吃掉了——那是 bug，
  // 不能靜靜地把批語變成「沒有位置」混過去。
  const lost = annotations.map((_, i) => i).filter((i) => !positions[i]);
  if (lost.length) {
    throw new Error(`${lost.length} 條批語的位置標記在轉換過程中遺失（第 ${lost.slice(0, 5).map((i) => i + 1).join('、')} 條）`);
  }

  return { text: `${s}\n`, heading: headerHeading, annotations, positions };
}

const splitParagraphs = (t) => t.split(/\n\s*\n/).map((p) => p.replace(/\s+$/, '')).filter((p) => p.trim());

// ── 以下是 CLI 流程（直接執行才跑）；刻意不縮排，以免整段 diff 只為了空白 ──
if (RUN_AS_CLI) {
const outDir = join('content', BOOK, 'editions', EDITION);
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s, 'utf8'); };

const index = [];
const problems = [];
let annTotal = 0;
const total = STORIES ? STORIES.length : TO - FROM + 1 + (FRONT ? 1 : 0);
const limit = DRY ? Math.min(DRY, total) : total;
const wikiUrl = (page, section) => `https://zh.wikisource.org/wiki/${page}${section ? `#${section}` : ''}`;

for (let i = 0; i < limit; i += 1) {
  const story = STORIES?.[i];
  const isFront = !story && FRONT && i === 0;
  const n = story ? story.chapter : isFront ? 0 : FROM + i - (FRONT ? 1 : 0);
  const pageName = story ? story.page : isFront ? FRONT : pageNameFor(n);
  let conv;
  try {
    const section = sectionOf(await fetchRaw(pageName), story?.section);
    conv = wikitextToPlain(story?.keep_notes ? section.replace(/\{\{\*\|/g, '{{小字註|') : section);
    // 篇名當第一段（下游規則：第一段是標題，不進正文）
    if (story) conv.text = `${story.title}\n\n${addBreaks(conv.text, story.breaks)}`;
  } catch (e) {
    problems.push(`第 ${n} 回：${e.message}`);
    continue;
  }
  const plain = conv.text;

  // 多版本並列的頁面（庚辰本第 67 回是「==列藏本==／==程高本==」）：不能整頁收進來。
  // 報出來、跳過不寫；要收哪一種由人決定，切好那一段後用 --cache 交進來，並在索引寫 source_note。
  if (/^==\s*[^=\n]*本\s*==/m.test(plain)) {
    problems.push(`第 ${n} 回：頁面並列多個版本（${(plain.match(/^==\s*([^=\n]*本)\s*==/gm) || []).join('、')}），不屬單一底本，已跳過`);
    await sleep(350);
    continue;
  }

  // 殘留檢查：轉換規則沒涵蓋到的維基標記會被這裡擋下來，不必靠肉眼看
  const residue = [
    [/^==+/m, '章節標題 =='], [/\{\{/, '模板 {{'], [/\[\[/, '連結 [['],
    [/<ref/i, '註腳 <ref'], [/<\/?[a-z]+[^>]*>/i, 'HTML 標籤'], [/-\{/, '轉換標記 -{'], [/[|=]/, '模板參數 | 或 ='],
    [/【[^】]{0,8}[側眉夾雙批]/, '未抽出的抄本夾註'],
    [MARK_RE, '批語位置標記（應在對位後全部移除）'], [/__[A-Z]+__/, '版面指令 __TOC__'], [/〔圖：/, '行內字圖（要人工決定寫成什麼字）'],
  ].filter(([re]) => re.test(plain)).map(([, name]) => name);
  if (residue.length) problems.push(`第 ${n} 回：轉換後仍殘留 ${residue.join('、')}`);

  const paras = splitParagraphs(plain);
  const heading = (paras[0] || '').trim();

  // 品質閘門：第一段必須是回目，且整回要有足夠內容
  if (!story && !/^(第[一二三四五六七八九十百零〇\d]+回|楔子|引首|引子|卷首|凡例)/.test(heading)) {
    problems.push(`第 ${n} 回：第一段不像回目 →「${heading.slice(0, 30)}」`);
  }
  if (paras.length < (story ? 2 : 5)) problems.push(`第 ${n} 回：只切出 ${paras.length} 段，疑似抓到空頁或轉換失敗`);

  const text = `${paras.join('\n\n')}\n`;
  annTotal += conv.annotations.length;
  index.push({
    chapter: n,
    heading,
    paragraph_count: paras.length,
    text_sha256: sha256(text),
    path: `chapters/${pad3(n)}.txt`,
    ...(story ? { slug: story.slug, source_url: wikiUrl(story.page, story.section) } : {}),
    ...(story?.author ? { author: story.author } : {}),
    ...(story?.source_note ? { source_note: story.source_note } : {}),
    ...(story?.order ? { group: story.group, order: story.order } : {}),
    ...(conv.annotations.length ? { annotation_count: conv.annotations.length, annotation_path: `annotations/${pad3(n)}.jsonl` } : {}),
  });
  if (!DRY) {
    write(join(outDir, 'chapters', `${pad3(n)}.txt`), text);
    if (conv.annotations.length) {
      write(join(outDir, 'annotations', `${pad3(n)}.jsonl`),
        `${conv.annotations.map((a, k) => JSON.stringify({ id: `${BOOK}-${pad3(n)}-a${String(k + 1).padStart(4, '0')}`, chapter: n, order: k + 1, note: a, ...conv.positions[k] })).join('\n')}\n`);
    }
  }

  console.log(`  ${pad3(n)}  ${heading.slice(0, 32)}  ${paras.length} 段  ${text.length} 字${conv.annotations.length ? `  夾註 ${conv.annotations.length}` : ''}`);
  if (DRY) {
    console.log(`      首段：${(paras[1] || '').slice(0, 44)}…`);
    console.log(`      末段：${(paras[paras.length - 1] || '').slice(0, 44)}…`);
    if (conv.annotations.length) console.log(`      夾註樣本：${conv.annotations[0].slice(0, 44)}…`);
    // 對位抽驗：印出前八條落在哪一段的哪個字後面，並就地核對錨點引文真的是那段的子字串。
    // 這是「位置對不對」最便宜的檢查手段——不必等資料寫進站上才發現對錯。
    for (const [k2, a] of conv.annotations.slice(0, 8).entries()) {
      const pos = conv.positions[k2];
      const seg = paras[pos.para - 1] || '';
      const where = pos.offset >= 0 ? `第${pos.offset}字後` : '（掛在段後）';
      const ok = pos.offset < 0 || pos.anchor === ''
        || seg.slice(0, pos.offset).endsWith(pos.anchor);
      console.log(`      #${k2 + 1} 第${pos.para}段 ${where} 引文「${pos.anchor}」${ok ? '' : '  ✗ 引文與正文對不上'} → ${a.slice(0, 36)}`);
    }
  }
  if (!CACHE[pageName]) await sleep(350);   // 對維基文庫客氣一點
}

if (!DRY) {
  write(join(outDir, 'chapter_index.json'), `${JSON.stringify(index, null, 2)}\n`);
  write(join(outDir, 'metadata.json'), `${JSON.stringify({
    book_id: BOOK,
    edition_id: EDITION,
    source_type: '中文維基文庫（Wikisource）',
    ...(STORIES ? { sources: 'sources.json' } : { source_page: wikiUrl(PAGE_TPL.split('/')[0]), page_template: wikiUrl(PAGE_TPL) }),
    retrieved_at: new Date().toISOString().slice(0, 10),
    chapter_count: index.length,
    annotation_count: annTotal,
    normalization: [
      'wikitext → 純文字',
      '移除 <ref> 編者註腳與註釋段（現代附加物，非小說內容）',
      '抄本夾註（【甲側：…】等脂批）抽出到 annotations/，不混進正文',
      '移除導覽連結、header／樣式／授權模板、分隔線',
      '{{另|甲|乙}} 並列異文與 {{僻字}} 取第一個寫法；來源打不出來的字照來源顯示成 □；{{*|…}} 後人評語與注音不收',
      '保留 -{...}- 繁簡轉換抑制標記的內文',
      '移除看不見的零寬字元',
      '<poem> 與 <br> 的換行保留為語意行（縮排標記）',
      ...(STORIES?.some((x) => x.breaks) ? ['來源整篇不分段或段落太長的，在句子結尾另外分段（sources.json 的 breaks），文字與標點不變'] : []),
    ],
    text_changes: '未做繁簡轉換、未改字、未改標點、未經 AI 改寫。',
    license: '原文屬公共領域；維基文庫的校對與排版層為 CC BY-SA 4.0／GFDL',
  }, null, 2)}\n`);
  console.log(`\n寫出 ${index.length} 篇 → ${outDir}${annTotal ? `（另存 ${annTotal} 條抄本夾註）` : ''}`);
}

if (problems.length) {
  console.error(`\n${problems.length} 項問題：`);
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`\n${DRY ? '試抓' : '抓取'}完成，段落與回目檢查全過`);

}
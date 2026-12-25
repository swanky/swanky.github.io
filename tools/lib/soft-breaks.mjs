/**
 * 特別長的段落，只在畫面上分成幾塊來讀。
 *
 * 段落編號（p-<回>-<段>）是公開網址，上線後不能重新分段；來源又常把兩千字寫成一段，手機上要滑好幾個螢幕。
 * 所以段落照舊是一個 <p>，只在句尾插入一個空的 <span class="bk-soft"></span>，由 CSS 顯示成一小段空白。
 * 文字、標點、段落編號都不動：把這個空標籤拿掉，就是原來的段落。
 *
 * 切點只放在句子結尾，優先放在換時間、換場面、換人說話的地方；整段都是一個人的長篇說話時，才在引號裡面換行。
 */
export const SOFT_BREAK = '<span class="bk-soft"></span>';
export const LIMIT = 420;

const size = (s) => (s.match(/[\u3400-\u9fff\u{20000}-\u{3ffff}]/gu) || []).length;
const OPEN = { '「': '」', '『': '』', '“': '”', '‘': '’', '（': '）', '〈': '〉', '《': '》' };
const CLOSE = new Set(Object.values(OPEN));

/** 換時間、換場面、換話題的開頭 */
const SCENE = /^(話說|且說|卻說|再說|如今且說|今且說|單說|話分兩頭|不說|不題|原來|當下|當日|當夜|當晚|是日|是夜|這日|那日|一日|一夕|一夜|一時|次日|次早|次晨|明日|翌日|翼日|異日|他日|隔日|至次日|到次日|到了次日|到晚|至晚|晚間|早間|早飯|吃畢|飯畢|過了|過不|不一時|不一會|不多時|不多幾|少時|少頃|須臾|頃刻|移時|既而|已而|俄而|俄|未幾|無何|居無何|先是|初，|後|及至|及|比至|比|至|時|會|適|忽|忽然|忽見|忽聽|只見|但見|只聽|正說|正在|正自|正是|正要|說話|說著|說畢|說罷|言畢|言訖|言罷|誰知|不想|不料|不期|豈知|於是|由是|自此|自是|從此|如是|因此|遂|乃|方|又|這裡|這裏|那裡|那裏|這邊|那邊|黎明|天明|天色|日已|日將|日暮|日晚|薄暮|向晚|向曙|質明|詰旦|五更|三更|二更|一更|異史氏)/u;
/** 換人說話：句子開頭到第一個引號之間有「道／說／曰／問」 */
const SPEAKER = /^[^「『“，。！？；]{1,12}[，]?[^「『“。！？；]{0,14}(道|說|曰|云|問|答|喝|叫|罵|稟|奏|呼)[：，]/u;
/** 緊接著上一句話的收尾，和前面分不開 */
const TAIL = /^([^「『“。！？]{0,4}(聞言|聽了|聽說|聽罷|聞之|點頭|搖頭)|言未|話未|說猶)/u;

/**
 * 切成句子；inside 記的是「從這句開始換行，會落在引號裡面」。
 * 前一個引號漏了收尾時，遇到同一種開引號就當成重新開始。
 */
export function sentences(text) {
  const out = [];
  let inside = false;
  let stack = [];
  let from = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (OPEN[c]) {
      const again = stack.indexOf(OPEN[c]);
      if (again !== -1) stack = stack.slice(0, again);
      stack.push(OPEN[c]);
    } else if (CLOSE.has(c)) {
      const k = stack.lastIndexOf(c);
      if (k !== -1) stack = stack.slice(0, k);
    }
    if (!'。？！'.includes(c)) continue;
    let end = i + 1;
    while (end < text.length && (CLOSE.has(text[end]) || '。？！…'.includes(text[end]))) {
      const k = stack.lastIndexOf(text[end]);
      if (k !== -1) stack = stack.slice(0, k);
      end += 1;
    }
    i = end - 1;
    out.push({ text: text.slice(from, end), inside });
    from = end;
    inside = stack.length > 0;
  }
  if (from < text.length) out.push({ text: text.slice(from), inside });
  return out;
}

const AIM = 230; const LOW = 110; const HIGH = 370;

/** 把一行長文字切成幾塊；接起來和原文一字不差。短的、找不到句尾的，原樣回傳一塊。 */
export function softBreaks(text) {
  if (size(text) <= LIMIT) return [text];
  const parts = sentences(text);
  const n = parts.length;
  const at = [0];
  for (const p of parts) at.push(at.at(-1) + size(p.text));
  const best = Array(n + 1).fill(Infinity);
  const prev = Array(n + 1).fill(0);
  best[0] = 0;
  for (let j = 1; j <= n; j += 1) {
    for (let i = j - 1; i >= 0; i -= 1) {
      const w = at[j] - at[i];
      if (w > HIGH * 2.4 && i < j - 1) break;
      let cost = ((w - AIM) / 95) ** 2 + (w < LOW ? 7 : 0) + (w > HIGH ? ((w - HIGH) / 45) ** 2 : 0);
      if (i > 0) {
        const s = parts[i].text.replace(/^[\s　]+/, '');
        // 整段都是一個人的長篇說話時，才在引號裡面換行
        cost += parts[i].inside ? 14 : SCENE.test(s) ? 0 : SPEAKER.test(s) ? 1.1 : 3.4;
        if (TAIL.test(s)) cost += 2.2;
      }
      if (best[i] + cost < best[j]) { best[j] = best[i] + cost; prev[j] = i; }
    }
  }
  const cuts = [];
  for (let j = n; j > 0; j = prev[j]) cuts.push(prev[j]);
  cuts.reverse();
  return cuts.map((i, k) => parts.slice(i, cuts[k + 1] ?? n).map((p) => p.text).join(''));
}

/** 一段正文（行與行之間是 <br>）加上換行標記。可重跑：先拿掉舊的再放。 */
export function withSoftBreaks(html) {
  return html.split(SOFT_BREAK).join('').split('<br>').map((l) => softBreaks(l).join(SOFT_BREAK)).join('<br>');
}

// routes.js — 技術顧問線兩段互動的判斷（純函式，頁面和測試共用）。題目、選項與結論文字在 _data/advisory.yml。

// 四題量一件工作：每題 0 平地、1 小坡、2 大坡，還沒答是 null。最後一題問多久做一次，次數少不是風險，最多算小坡
export const slopes = (picks) => picks.map((v, i) => (i === picks.length - 1 && v === 2 ? 1 : v));
export function judgeWork(picks) {
  const s = slopes(picks); const at = (n) => s.flatMap((v, i) => (v === n ? [i] : []));
  const big = at(2); const small = at(1); const left = picks.filter((v) => v == null).length;
  // 「可以當第一個試點」說的是：有答案可以對、收得回來。這兩題只要有一段坡，就先講好再動手
  const level = left ? 'open' : big.length > 1 ? 'skip' : big.length ? 'fix' : s[0] || s[1] || picks[3] === 2 || small.length > 1 ? 'prep' : 'go';
  return { level, big, small, left };
}

// 六道題：true＝往下走、false＝這裡就能停（按鈕上的字在 _data/advisory.yml 的 keep、halt）；stop＝停在第幾題，-1＝還沒停；maybe＝六題都往下走
export function judgeChain(picks) {
  const stop = picks.findIndex((v) => v === false); const open = picks.findIndex((v) => v == null);
  return { stop: stop >= 0 && (open < 0 || stop < open) ? stop : -1, maybe: picks.every((v) => v === true), next: stop >= 0 && (open < 0 || stop < open) ? -1 : open };
}

const tail = (rows) => rows.join('\n');

// 帶到洽詢表單的那一段（只留在這個分頁，訪客可以改）。看的是例子就寫明是例子，自己的那一行留空給訪客填
const mine = (job, ask) => [...(job ? [`我參考的例子：${job}`] : []), `${ask}：`];
export function briefWork(data, job, picks) {
  const r = judgeWork(picks); if (r.left) return '';
  const need = [...r.big, ...r.small].map((i) => data.quiz[i].o[picks[i]].s);
  return tail([...mine(job, '我想先試的工作'), ...data.quiz.map((q, i) => `${q.q}${q.o[picks[i]].t}`), `頁面給的方向：${data.verdicts[r.level].t}`, ...(need.length ? [`動手前先做：${need.join('；')}`] : []), '', '組織／團隊：', '目前最想解決的問題：', '預計時程：']);
}

export function briefChain(data, job, picks) {
  const r = judgeChain(picks); if (r.stop < 0 && !r.maybe) return '';
  const q = data.quiz[r.stop];
  return tail([...mine(job, '我想評估的情況'), ...(r.maybe ? ['六題都過關'] : [`停在第 ${r.stop + 1} 題：${q.q}${q.halt || '不是'}`]), `頁面給的方向：${r.maybe ? data.verdicts.maybe.t : `${data.verdicts.stop.t}${q.use}`}`, '', '組織／團隊：', '目前階段（概念／評估／PoC／既有專案）：', '最想解決的問題：', '預計時程：']);
}

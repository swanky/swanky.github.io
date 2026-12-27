// bazi-page.js — 八字頁：表單一改，首屏的四柱和讀盤段跟著重算。
// 排盤用 bazi-ui 的 collect／chartOf（和按下按鈕後的結果同一條路），這裡只管把結果說出來、畫出來。
// 頁面只載這一支，bazi-ui 由這裡帶進來；改 bazi-ui 要連下面的 ?v= 一起換。
import { collect, chartOf } from '../bazi/bazi-ui.js?v=20261227-1';
import { analyzeChart } from '../bazi/bazi-shishen.js';
import { WUXING_COLOR, GAN, GAN_WUXING, ZHI_ANIMAL } from '../bazi/bazi-ganzhi.js';
import { DAY_MASTER, seasonOf } from '../bazi/bazi-data-texts.js';
import { mountRead, mountSex } from './read.js?v=20261227-1';

const KEYS = ['year', 'month', 'day', 'hour'];
const NAMES = { year: '年柱', month: '月柱', day: '日柱', hour: '時柱' };
const WU = ['木', '火', '土', '金', '水'];
const two = (n) => String(n).padStart(2, '0');
const gz = (p) => p.ganName + p.zhiName;
const pc = (n) => `${Math.round(n * 10) / 10}%`; // 和命式卡一樣到小數一位，55%、35% 的分界才不會看起來矛盾

// 四柱、五行、十神不受性別影響，還沒選性別也能先排；只有大運的順序要等選了才算數，之前用男性的排法示範
export function stateOf(inp, today = new Date()) {
  const chart = chartOf({ ...inp, gender: inp.gender || 'male' }); const analysis = analyzeChart(chart.pillars);
  const { steps, startAge } = chart.luck; const lived = (today - new Date(inp.y, inp.mo - 1, inp.d)) / (365.2425 * 864e5); // 實歲，含不滿一年的部分
  const nth = startAge ? Math.floor((lived - startAge.decimal) / 10) : -1; const now = inp.gender && nth < steps.length ? Math.max(-1, nth) : -1; const before = !!inp.gender && !!startAge && nth < 0;
  const when = `${inp.y} 年 ${inp.mo} 月 ${inp.d} 日${inp.timeUnknown ? '' : ` ${two(inp.h)}:${two(inp.mi)} `}`;
  return { inp, chart, analysis, now, before, when, rank: WU.map((w) => [w, analysis.wuxing.percent[w] || 0]).sort((a, b) => b[1] - a[1]) };
}

export function caption(s) {
  const a = s.analysis; const n = s.rank[0][1]; const top = s.rank.filter((r) => r[1] === n).map((r) => r[0]);
  return `<b>${s.when}${s.inp.timeUnknown ? '（不算時柱）' : '的四柱'}</b><span>日主${a.dayGanName}${a.dayWuxing}，${s.chart.meta.jieName}之後出生，五行${top.join('、')}${top.length > 1 ? '並列最多，各占' : '最多，占'} ${pc(n)}</span>`;
}

// 名詞後面的答案，全部從排出來的盤讀
export function answer(key, s) {
  const { chart, analysis: a } = s; const P = chart.pillars; const luck = chart.luck;
  switch (key) {
    case 'pillars': return KEYS.filter((k) => P[k]).map((k) => `${gz(P[k])}${NAMES[k][0]}`).join('、') + (P.hour ? '' : '；沒有填時辰，所以不算時柱');
    case 'ganzhi': return `年支是${P.year.zhiName}，生肖屬${ZHI_ANIMAL[P.year.zhi]}`;
    case 'daymaster': return `${DAY_MASTER[a.dayGanName].split('。')[0]}`;
    case 'month': return `${P.month.zhiName}月，${chart.meta.jieName}之後出生，算${seasonOf(P.month.zhi)}天`;
    case 'wuxing': return s.rank.map(([w, n]) => `${w} ${pc(n)}`).join('、');
    case 'hidden': return `日支${P.day.zhiName}裡面藏著${P.day.hidden.map((h) => GAN[h]).join('、')}`;
    case 'strength': return `${a.strength.tendency}，和日主同類或生它的力量占 ${pc(a.strength.support)}`;
    case 'shishen': { const n = Object.entries(a.tenGodCount).sort((x, y) => y[1] - x[1]); const top = n.filter((x) => x[1] === n[0][1]).map((x) => x[0]); return `最多的是${top.join('、')}，${top.length > 1 ? '各 ' : ''}${n[0][1]} 個`; }
    case 'luck': {
      if (!s.inp.gender) return '選好性別，這裡就會寫出幾歲起運、現在走到哪一格';
      const st = luck.startAge; const head = `${luck.forward ? '順排' : '逆排'}${st ? `，約 ${st.years} 歲${st.months ? ` ${st.months} 個月` : ''}起運` : ''}`; const c = luck.steps[s.now];
      return c ? `${head}；現在走${c.ganName}${c.zhiName}，大約 ${c.startAge} 到 ${c.startAge + 10} 歲` : `${head}${s.before ? '，現在還沒到' : ''}`;
    }
    case 'nayin': return `日柱${gz(P.day)}是${P.day.nayin}`;
    default: return '';
  }
}

const SAY = {
  pillars: (s) => `四根柱子從左到右是年、月、日${s.chart.pillars.hour ? '、時' : '；沒有時辰就只看三根'}。`,
  ganzhi: () => '上面一排是天干，下面一排是地支。',
  daymaster: (s) => `金框裡的「${s.analysis.dayGanName}」就是你，其他字都拿來和它比。`,
  month: (s) => `金框裡的「${s.chart.pillars.month.zhiName}」是月令，八字用它看季節。`,
  wuxing: () => '字的顏色就是它的五行，下面是加起來的比例。',
  hidden: () => '地支下面的小字，是藏在裡面的天干。',
  strength: (s) => `和日主${s.analysis.dayWuxing}同類的，加上會生${s.analysis.dayWuxing}的，合起來看力量夠不夠。`,
  shishen: () => '天干上面、藏干下面的兩個字，是它和日主的關係；最多的標成金色。',
  luck: (s) => (!s.inp.gender ? '還沒選性別，先用男性的排法示範；選好之後會換成你的順序。' : s.now >= 0 ? '亮著的那一格，是現在走的十年。' : `從月柱往下排，一格走十年${s.before ? '，現在還沒起運' : ''}。`),
  nayin: () => '每一柱底下的三個字，是這組干支的名字。',
};
export const say = (key, s) => (SAY[key] ? SAY[key](s) : `這是 ${s.when}的命盤。<a href="#bazi-form">換成你的生日</a>，它會跟著變。`);

// 讀盤用的圖：四柱表＋五行比例＋大運。每個零件寫好自己屬於哪些名詞
export function figure(s, small = false) {
  const { chart, analysis: a } = s; const P = chart.pillars; const X0 = small ? 16 : 104; const cw = (884 - X0) / 4; const cx = (i) => X0 + cw * (i + 0.5);
  const f = small ? { sub: 34, tag: 30, hid: 44, bar: 34, luck: 30 } : { sub: 25, tag: 21, hid: 34, bar: 25, luck: 22 };
  const count = Object.values(a.tenGodCount); const often = (g) => a.tenGodCount[g] === Math.max(...count); // 最多的十神，並列都算
  const t = (x, y, size, txt, { k = '', c = '#232020', w = 600, a: an = 'middle', serif } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${an}" fill="${c}"${k ? ` data-k="${k}"` : ''}${serif ? ' class="sf"' : ''}>${txt}</text>`;
  const Y = small ? { name: 44, god: 92, gan: 208, zhi: 344, hid: 412, hgod: 452, nayin: 510, bar: 560, pct: 660, lab: 722, luck: 760 } : { name: 34, god: 74, gan: 184, zhi: 318, hid: 380, hgod: 410, nayin: 460, bar: 508, pct: 592, lab: 648, luck: 688 };
  const muted = '#6d6557'; const out = [];
  if (!small) for (const [y, txt, k] of [[Y.god, '十神', 'shishen'], [Y.gan - 34, '天干', 'pillars ganzhi'], [Y.zhi - 34, '地支', 'pillars ganzhi'], [Y.hid, '藏干', 'hidden'], [Y.nayin, '納音', 'nayin']]) out.push(t(0, y, 23, txt, { k, c: muted, a: 'start', w: 400 }));
  KEYS.forEach((key, i) => {
    const p = P[key]; const x = cx(i); const day = key === 'day';
    if (i) out.push(`<path d="M${X0 + cw * i} ${Y.name - 22}V${Y.nayin + 14}" stroke="#d9d0bd" stroke-width="1.5"/>`);
    out.push(t(x, Y.name, f.sub + 3, NAMES[key], { k: 'pillars', w: 700 }));
    if (!p) { out.push(t(x, (Y.gan + Y.zhi) / 2, 60, '—', { c: '#b8ab92' })); return; }
    const god = a.tenGods[key].ganGod; const gold = day || often(god); out.push(t(x, Y.god, f.sub, god, { k: `shishen${day ? ' daymaster' : ''}`, c: gold ? '#8a5d00' : muted, w: gold ? 700 : 400 }));
    out.push(t(x, Y.gan, 108, p.ganName, { k: `pillars ganzhi wuxing${day ? ' daymaster strength' : ''}`, c: WUXING_COLOR[p.ganWuxing], serif: 1 }));
    out.push(t(x, Y.zhi, 108, p.zhiName, { k: `pillars ganzhi wuxing${key === 'month' ? ' month strength' : ''}`, c: WUXING_COLOR[p.zhiWuxing], serif: 1 }));
    const hs = a.tenGods[key].hiddenGods; const gap = small ? 70 : 58;
    hs.forEach((h, j) => { const hx = x + (j - (hs.length - 1) / 2) * gap; out.push(t(hx, Y.hid, f.hid, h.gan, { k: 'hidden wuxing', c: WUXING_COLOR[GAN_WUXING[GAN.indexOf(h.gan)]], serif: 1 })); out.push(t(hx, Y.hgod, f.tag, h.god, { k: 'shishen', c: often(h.god) ? '#8a5d00' : muted, w: often(h.god) ? 700 : 400 })); });
    out.push(t(x, Y.nayin, f.sub, p.nayin, { k: 'nayin', c: '#4a463f', w: 400 }));
  });
  const frame = (i, y, k) => `<rect class="fr" data-k="${k}" x="${cx(i) - cw / 2 + 12}" y="${y - 104}" width="${cw - 24}" height="126" rx="16"/>`;
  out.push(frame(2, Y.gan, 'daymaster strength'), frame(1, Y.zhi, 'month strength'));
  // 五行比例：長條看大小，下面五欄看數字（再少也讀得到）
  let x = 0; const W = 900; const bh = small ? 56 : 46; const list = WU.map((w) => [w, a.wuxing.percent[w] || 0]).filter((v) => v[1] > 0.4); const sum = list.reduce((n, v) => n + v[1], 0);
  const same = { 木: ['木', '水'], 火: ['火', '木'], 土: ['土', '火'], 金: ['金', '土'], 水: ['水', '金'] }[a.dayWuxing]; // 同類，和生它的
  for (const [w, n] of list) { const wd = (W * n) / sum; const k = `wuxing${same.includes(w) ? ' strength' : ''}`; out.push(`<g data-k="${k}"><rect x="${x + 1.5}" y="${Y.bar}" width="${wd - 3}" height="${bh}" fill="${WUXING_COLOR[w]}"/>${wd > 44 ? t(x + wd / 2, Y.bar + bh / 2 + f.bar * 0.36, f.bar, w, { c: '#fff', w: 700 }) : ''}</g>`); x += wd; }
  WU.forEach((w, i) => { const k = `wuxing${same.includes(w) ? ' strength' : ''}`; out.push(t(W * (i + 0.5) / 5, Y.pct, f.bar, `<tspan class="sf" fill="${WUXING_COLOR[w]}">${w}</tspan> ${pc(a.wuxing.percent[w] || 0)}`, { k, w: 700 })); });
  // 大運：一格十年
  out.push(t(0, Y.lab, f.tag, s.inp.gender ? '大運，一格十年' : '大運，一格十年（男性的排法示範，選好性別會重排）', { k: 'luck', a: 'start', c: muted, w: 400 }));
  const all = chart.luck.steps; const show = small ? 5 : 9; const from = Math.max(0, Math.min(all.length - show, small ? s.now - 1 : s.now - show + 1)); const steps = all.slice(from, from + show); const lw = W / steps.length;
  out.push(`<path data-k="luck" d="M0 ${Y.luck}H${W}" stroke="#a89465" stroke-width="2.5"/>`);
  steps.forEach((st, j) => { const on = from + j === s.now; const lx = lw * (j + 0.5); out.push(`<g data-k="luck">${on ? `<rect x="${lx - lw / 2 + 5}" y="${Y.luck + 16}" width="${lw - 10}" height="${small ? 128 : 104}" rx="12" fill="#232020"/>` : ''}<circle cx="${lx}" cy="${Y.luck}" r="${on ? 10 : 7}" fill="${on ? '#e5a300' : '#fffdf8'}" stroke="#8a5d00" stroke-width="2.5"/>${t(lx, Y.luck + (small ? 78 : 64), small ? 50 : 40, st.ganName + st.zhiName, { serif: 1, c: on ? '#fff' : '#232020' })}${t(lx, Y.luck + (small ? 122 : 100), f.luck, `${st.startAge} 歲`, { c: on ? '#ffd97a' : muted, w: 400 })}</g>`); });
  const H = Y.luck + (small ? 150 : 126);
  return `<svg viewBox="0 0 900 ${H}" role="img" aria-label="${s.when}的八字命盤">${out.join('')}</svg>`;
}

async function start() {
  const root = document.querySelector('[data-page="bazi"]'); if (!root) return;
  const [{ Pillars }, { fontReady }] = await Promise.all([import('./pillars.js'), import('./stage.js')]);
  const show = mountRead(root.querySelector('[data-read]'), { draw: figure, say, answer }); mountSex(root, 'bazi-gender');
  const skies = [...root.querySelectorAll('[data-obs]')].map((b) => new Pillars(b)); const cap = root.querySelector('[data-obs-say]'); let key = '';
  const update = () => {
    const inp = collect(); const k = JSON.stringify([inp.y, inp.mo, inp.d, inp.h, inp.mi, inp.timeUnknown, inp.city?.zh, inp.gender, inp.dayBoundary, inp.trueSolarTime]); if (k === key || !inp.city) return;
    let s; try { s = stateOf(inp); } catch { return; } key = k;
    skies.forEach((v) => v.set(s.chart, s.analysis)); cap.innerHTML = caption(s); show(s);
  };
  const form = root.querySelector('[data-form]'); ['change', 'input'].forEach((ev) => form.addEventListener(ev, () => setTimeout(update, 30)));
  await fontReady(); update();
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); }

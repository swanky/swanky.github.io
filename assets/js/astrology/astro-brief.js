// astro-brief.js — 星座命盤 → 「給 AI 的完整提問」資料（交給 core-ai-brief.buildAiBrief）。純函式。
import { POINT_IDS, POINT_ZH } from './astro-chart.js';
import { astroOutlook, segText } from './astro-outlook.js';
import { todayStr } from '../core/core-ai-brief.js';

const HOUSE_SYS_ZH = { whole: '整宮制', equal: '等宮制' };
const degStr = (d) => {
  let deg = Math.floor(d);
  let min = Math.round((d - deg) * 60);
  if (min === 60) { deg += 1; min = 0; }
  return `${deg}°${String(min).padStart(2, '0')}′`;
};
const ROLE = { jupiter: '木星（機會、擴張）', saturn: '土星（責任、考驗）', uranus: '天王星（突變、自由）', neptune: '海王星（理想、迷惘）', pluto: '冥王星（徹底翻新）' };
const HOUSE_ZH = ['', '自己', '錢與價值感', '溝通與學習', '家庭與住處', '戀愛、創作與孩子', '日常工作與健康', '伴侶與合夥', '共同財務與深層關係', '遠方、進修與信念', '事業與名聲', '朋友與社群', '獨處與內在'];

function outlookOf(chart, today) {
  const o = astroOutlook(chart, today);
  const years = o.years.map((y) => {
    const cyc = y.cycles; const big = y.hits.filter((h) => h.id !== 'jupiter'); const jup = y.hits.filter((h) => h.id === 'jupiter');
    const say = (list) => list.map((h) => `${POINT_ZH[h.id]}${h.zh}本命${POINT_ZH[h.aim]}（${h.months}）`).join('、');
    return {
      year: y.year, title: `${y.year} 年${cyc.length ? `【${cyc.join('；')}】` : ''}`,
      lines: [
        ...y.path.filter((p) => p.id === 'jupiter' || p.id === 'saturn').map((p) => `${ROLE[p.id]}：${segText(p.seg)}`),
        `走得更慢的三顆：${y.path.filter((p) => p.id !== 'jupiter' && p.id !== 'saturn').map((p) => `${ROLE[p.id]}${segText(p.seg)}`).join('；')}`,
        `考驗與轉變：${say(big) || '列出的相位裡，這一年沒有'}`, `機會：${say(jup) || '列出的相位裡，這一年沒有'}`,
        ...(y.moon ? [`這段時間的心情重心（推運月亮）：${y.moon.from}${y.moon.to ? `，${y.moon.month} 月前後換到${y.moon.to}` : ''}`] : []),
      ],
      short: `${y.path.filter((p) => p.id === 'jupiter' || p.id === 'saturn').map((p) => `${POINT_ZH[p.id]}走${segText(p.seg)}`).join('；')}${big.length ? `；${say(big.slice(0, 5))}` : ''}${cyc.length ? `；${cyc.join('、')}` : ''}`,
    };
  });
  const aims = `行運相位只列慢行星對上本命太陽${chart.houseCusps ? '、月亮' : ''}、水星、金星、火星${chart.houseCusps ? '、上升、天頂' : ''}的合、刑、拱、沖，日期是台灣時間`;
  return { ...o, rule: chart.houseCusps ? `宮位的意思：${HOUSE_ZH.slice(1).map((z, i) => `${i + 1} ${z}`).join('、')}；${aims}` : `沒有出生時間，只列星座不列宮位；${aims}`, years };
}

// birth: { y, mo, d, h, mi, cityName, timeUnknown, name, gender? }
export function astroBriefData(chart, birth, { hidePersonal = false, today } = {}) {
  const basic = [];
  if (!hidePersonal) basic.push(`國曆 ${birth.y}-${String(birth.mo).padStart(2, '0')}-${String(birth.d).padStart(2, '0')}${birth.timeUnknown ? '（時間不確定）' : ` ${String(birth.h).padStart(2, '0')}:${String(birth.mi).padStart(2, '0')} `}出生${birth.cityName ? `，${birth.cityName}` : ''}`);
  basic.push(chart.meta.withTime ? `宮位制：${HOUSE_SYS_ZH[chart.meta.houseSystem] || chart.meta.houseSystem}` : '沒有出生時間：上升、天頂與宮位無法計算');
  const counts = { 火: 0, 土: 0, 風: 0, 水: 0 };
  for (const id of ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn']) counts[chart.points[id].element] += 1;
  basic.push(`太陽到土星 7 顆的元素：火 ${counts.火}、土 ${counts.土}、風 ${counts.風}、水 ${counts.水}`);
  const rows = [];
  for (const id of ['asc', 'mc', ...POINT_IDS]) {
    const p = chart.points[id]; if (!p) continue;
    rows.push([POINT_ZH[id], p.signZh, degStr(p.degInSign), ...(chart.meta.withTime ? [p.house ? `第 ${p.house} 宮` : '—'] : []), p.retro ? '逆行' : '']);
  }
  const aspects = chart.aspects.slice(0, 16).map((a) => `${POINT_ZH[a.a] || a.a}${a.name}${POINT_ZH[a.b] || a.b}（差 ${a.orb}°）`);
  const asc = chart.points.asc; const near = asc ? Math.min(asc.degInSign, 30 - asc.degInSign) : 99; // 上升大約四分鐘走一度
  return {
    system: '西洋占星', teacher: '占星師', lens: '看盤的方法由你決定，宮主星、相位圖形、行運和推運都可以用。', basis: '哪顆行星、哪個星座或宮位、哪個相位',
    title: `${birth.name && !hidePersonal ? birth.name + '的' : '我的'}星座命盤`,
    source: '排盤：swanky.github.io/astrology/，行星位置採高精度天文星曆計算',
    name: (!hidePersonal && birth.name) || '', person: birth.name && !hidePersonal ? [`請叫我${birth.name}`] : [],
    sections: [
      { heading: '命盤（排盤：swanky.github.io/astrology/，行星位置採高精度天文星曆）', lines: basic },
      { heading: '行星與四軸', table: { head: ['點', '星座', '度數', ...(chart.meta.withTime ? ['宮位'] : []), '逆行'], rows } },
      { heading: '主要相位（由緊到鬆）', lines: [aspects.join('、') || '沒有在容許範圍內的主要相位'] },
    ],
    outlook: outlookOf(chart, today || todayStr()),
    caveats: chart.meta.withTime ? (near < 2 ? [`上升在${asc.signZh}座 ${degStr(asc.degInSign)}，靠近星座交界；出生時間差個十分鐘左右，上升和宮位就可能整個換掉。請給我兩三個可以對照的特徵或經歷，幫我確認時間準不準。`] : []) : ['沒有出生時間，月亮以當天中午估算；靠近星座交界時，實際可能在隔壁星座。跟月亮、上升、宮位有關的說法請保留一點，並告訴我哪些會因為出生時間改變。'],
  };
}

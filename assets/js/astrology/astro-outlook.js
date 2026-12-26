// astro-outlook.js — 星座的今年和未來三個完整年度：木星、土星走到哪一宮，慢行星什麼時候和本命行星對上角度（純函式）。
import { norm360 } from '../core/core-astro.js';
import { hits, stays, cycles, cyclesZh, inYear, monthsZh, whenZh, yearStart, moonLon, calendarSpan } from '../core/core-transits.js';
import { SIGNS, signOf } from './astro-chart.js';
import { houseOf } from './astro-houses.js';

const MOVERS = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const ANGLES = [[0, '合'], [90, '刑'], [-90, '刑'], [120, '拱'], [-120, '拱'], [180, '沖']];
const TARGETS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'asc', 'mc'];

export function astroOutlook(chart, today) {
  const span = calendarSpan(today); const G = span.thisYear; const pts = chart.points; const cusps = chart.houseCusps; const withTime = !!cusps;
  const place = (lon) => (withTime ? `第 ${houseOf(lon, cusps)} 宮（${SIGNS[signOf(lon)]}）` : `${SIGNS[signOf(lon)]}座`);
  const aims = TARGETS.filter((id) => pts[id] && (withTime || id !== 'moon')); // 沒有出生時間，月亮可能差到一個星座，不拿來對角度
  const events = []; const birth = chart.meta.utcMs; // 出生前的不算
  for (const id of MOVERS) for (const aim of aims) for (const [ang, zh] of ANGLES) {
    if (id === 'jupiter' && zh === '刑') continue; // 木星的刑相影響小，不佔篇幅
    for (const ms of hits(id, norm360(pts[aim].lon + ang), G, G + 3)) if (ms > birth) events.push({ ms, id, aim, zh, key: `${id}-${zh}-${aim}` });
  }
  const cyc = cycles(Object.fromEntries(MOVERS.map((id) => [id, pts[id].lon])), G, G + 3, birth);
  // 推運月亮：出生後第 N 天的月亮代表 N 歲那年的心情重心，約兩年半換一個星座
  const prog = (ms) => moonLon(birth + (ms - birth) / 365.2425);
  const years = [];
  for (let y = G; y <= G + 3; y++) {
    const path = MOVERS.map((id) => ({ id, seg: stays(id, y, G, G + 3, place, birth).map((s) => ({ p: s.p, when: whenZh(s.t) })) }));
    const group = [];
    for (const e of events.filter((x) => inYear(x.ms, y)).sort((a, b) => a.ms - b.ms)) { const g = group.find((x) => x.key === e.key); if (g) g.list.push(e.ms); else group.push({ key: e.key, id: e.id, aim: e.aim, zh: e.zh, list: [e.ms] }); }
    let moon = null;
    if (withTime && birth < yearStart(y)) { const s = Array.from({ length: 13 }, (_, m) => place(prog(Date.UTC(y, m, 1)))); const i = s.findIndex((p, k) => k && p !== s[k - 1]); moon = { from: s[0], to: i > 0 ? s[i] : null, month: i }; }
    years.push({ year: y, path, hits: group.map((g) => ({ ...g, months: monthsZh(g.list) })), cycles: cyclesZh(cyc, y), moon });
  }
  return { ...span, years };
}
export const segText = (seg) => seg.map((s, i) => (i ? `${s.when}起${s.p}` : s.p)).join('，');

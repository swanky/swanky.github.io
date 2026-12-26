// core-transits.js — 慢行星在某段年份走到哪裡、什麼時候對上本命的某個位置（星座與人類圖的「接下來幾年」共用）。
// 位置用 core-astro 的同一套天文計算，日期一律換成台灣時間。木星、土星、交點每 5 天取一點，更慢的每 10 天，
// 順行轉逆行、逆行轉順行的那一刻另外找出來補進去：轉折前後若剛好碰到同一個角度，只看固定間隔的點會整段漏掉。
// 換星座、換閘門、對上角度的日期都用二分法找，和逐日計算比對過（tests/core/outlook.test.mjs）。
import { astro, norm360, wrapPM180, meanNodeLonAt } from './core-astro.js';

export const DAY = 86400000;
const TW = 8 * 3600000;
const BODY = { jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto' };
const stepOf = (id) => (id === 'uranus' || id === 'neptune' || id === 'pluto' ? 10 : 5) * DAY;
export const yearStart = (y) => Date.UTC(y, 0, 1) - TW;
export const inYear = (ms, y) => ms >= yearStart(y) && ms < yearStart(y + 1);
export const monthOf = (ms) => new Date(ms + TW).getUTCMonth() + 1;
const dayOf = (ms) => new Date(ms + TW).getUTCDate();

export function lonOf(id, ms) {
  if (id === 'northNode') return meanNodeLonAt(ms); // 年度尺度用平均交點，免得在交界來回跳
  if (id === 'southNode') return norm360(meanNodeLonAt(ms) + 180);
  const A = astro(); return norm360(A.Ecliptic(A.GeoVector(A.Body[BODY[id]], A.MakeTime(new Date(ms)), true)).elon);
}
export const moonLon = (ms) => { const A = astro(); return norm360(A.EclipticGeoMoon(A.MakeTime(new Date(ms))).lon); };

const TRACK = new Map(); // 同一段年份只算一次，和誰的命盤無關
export function track(id, from, to) {
  const k = `${id}-${from}-${to}`; if (TRACK.has(k)) return TRACK.get(k);
  const a = yearStart(from); const step = stepOf(id); const n = Math.ceil((yearStart(to + 1) - a) / step) + 1;
  const L = Array.from({ length: n }, (_, i) => ({ t: a + i * step, lon: lonOf(id, a + i * step) })); const out = [];
  L.forEach((q, i) => {
    out.push(q); const p = L[i - 1]; const r = L[i + 1]; if (!p || !r) return; const u = wrapPM180(q.lon - p.lon); const v = wrapPM180(r.lon - q.lon);
    if (u * v < 0) out.push(station(id, p.t, r.t, q.lon, u > 0 ? 1 : -1));
  });
  out.sort((x, y) => x.t - y.t); TRACK.set(k, out); return out;
}
const PHI = (Math.sqrt(5) - 1) / 2;
function station(id, lo, hi, base, dir) { // 黃金分割找最高點（dir 1）或最低點（dir -1）
  const f = (t) => dir * wrapPM180(lonOf(id, t) - base); let a = lo; let b = hi; let c = b - PHI * (b - a); let d = a + PHI * (b - a); let fc = f(c); let fd = f(d);
  while (b - a > DAY / 20) { if (fc > fd) { b = d; d = c; fd = fc; c = b - PHI * (b - a); fc = f(c); } else { a = c; c = d; fc = fd; d = a + PHI * (b - a); fd = f(d); } }
  const t = (a + b) / 2; return { t, lon: lonOf(id, t) };
}
// 走到黃經 target 的時刻（逆行時同一個角度最多會對上三次）
export function hits(id, target, from, to) {
  const L = track(id, from, to); const out = []; let p = wrapPM180(L[0].lon - target);
  for (let i = 1; i < L.length; i++) {
    const q = wrapPM180(L[i].lon - target);
    if (Math.abs(p) < 40 && Math.abs(q) < 40 && (p < 0) !== (q < 0)) {
      let lo = L[i - 1].t; let hi = L[i].t; while (hi - lo > DAY / 8) { const m = (lo + hi) / 2; if ((wrapPM180(lonOf(id, m) - target) < 0) === (p < 0)) lo = m; else hi = m; }
      out.push((lo + hi) / 2);
    }
    p = q;
  }
  return out;
}
// 某一年依序待過哪些地方；place 把黃經換成星座、宮位或閘門。回傳 [{ p, t }]，t 是進到那裡的時刻
// （第一段從年初算起；since 是出生時刻，出生那一年就從出生算起）
export function stays(id, y, from, to, place, since = -Infinity) {
  const a = Math.max(yearStart(y), Math.min(since, yearStart(y + 1) - DAY)); const b = yearStart(y + 1) - 1; const at = (t) => ({ t, lon: lonOf(id, t) });
  const pts = [at(a), ...track(id, from, to).filter((x) => x.t > a && x.t < b), at(b)]; const out = [{ p: place(pts[0].lon), t: a }];
  for (let i = 1; i < pts.length; i++) {
    const was = out[out.length - 1].p; const p = place(pts[i].lon); if (p === was) continue;
    let lo = pts[i - 1].t; let hi = pts[i].t; while (hi - lo > DAY / 8) { const m = (lo + hi) / 2; if (place(lonOf(id, m)) === was) lo = m; else hi = m; }
    out.push({ p, t: hi });
  }
  return out;
}

// 每個人差不多年紀都會遇到的週期：行星走回自己的本命位置、走到對面或成直角。
// 最後一欄是「出生後至少幾年才算數」：剛出生那一兩年，行星逆行也會來回經過本命位置，那不是走完一圈。
const CYCLES = [
  ['jupiter', [0], '木星回到本命位置，約十二年一次', 6], ['saturn', [0], '土星回歸，約二十九年一次', 15], ['saturn', [180], '土星走到本命土星的對面，約在土星回歸前後十四五年', 7],
  ['uranus', [180], '天王星走到本命天王星的對面，通常在四十歲上下', 20], ['neptune', [90, -90], '海王星和本命海王星成直角，通常在四十歲上下', 20], ['pluto', [90, -90], '冥王星和本命冥王星成直角，通常在三十五到四十五歲之間', 20],
];
export function cycles(natal, from, to, birth) {
  return CYCLES.filter(([id]) => natal[id] != null).flatMap(([id, angs, zh, min]) => angs.flatMap((a) => hits(id, norm360(natal[id] + a), from, to)).filter((ms) => ms - birth > min * 365.2425 * DAY).map((ms) => ({ ms, zh })));
}
export const monthsZh = (list) => [...new Set(list.map(monthOf))].sort((a, b) => a - b).map((m) => `${m} 月`).join('、');
export const whenZh = (ms) => { const d = dayOf(ms); return `${monthOf(ms)} 月${d <= 10 ? '初' : d <= 20 ? '中' : '底'}`; };
export function cyclesZh(all, y) {
  const mine = all.filter((c) => inYear(c.ms, y)); return [...new Set(mine.map((c) => c.zh))].map((zh) => `${zh}（${monthsZh(mine.filter((c) => c.zh === zh).map((c) => c.ms))}）`);
}
// 國曆年的「今年和未來三年」
export function calendarSpan(today) {
  const [y, m, d] = String(today).split('-').map(Number);
  return { today, thisYear: y, now: y, end: `${y}-12-31`, daysLeft: Math.round((Date.UTC(y + 1, 0, 1) - Date.UTC(y, m - 1, d)) / DAY), months: true };
}

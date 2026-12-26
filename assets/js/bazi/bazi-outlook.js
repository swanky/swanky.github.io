// bazi-outlook.js — 八字的今年和未來三個完整年度：流年干支、十神、和四柱的沖合刑害、大運（純函式）。
// 換年以立春（太陽黃經 315°）為準，日期以台灣時間表示；跨年那幾週怎麼算「今年」，做法和 ziwei-outlook.js 相同。
import { GAN, ZHI, ZHI_HIDDEN, ZHI_ANIMAL, gzName, ganOf, zhiOf } from './bazi-ganzhi.js';
import { lichunOfYear } from './bazi-solar.js';
import { tenGod } from './bazi-shishen.js';

const DAY = 86400000; const YEAR = 365.2425 * DAY; const TW = 8 * 3600000;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const dayMs = (str) => { const [y, m, d] = String(str).split('-').map(Number); return Date.UTC(y, m - 1, d); };
export const yearGz = (y) => (((y - 4) % 60) + 60) % 60;

const START = new Map();
export function lichunDay(y) { // 立春那一天（台灣日期，以 UTC 0 點表示）
  if (!START.has(y)) START.set(y, dayMs(iso(lichunOfYear(y) + TW)));
  return START.get(y);
}
const lichunTime = (y) => new Date(lichunOfYear(y) + TW).toISOString().slice(11, 16); // 立春的台灣時間，換年當天要看時刻

// ── 干支之間的關係（傳統通行表）────────────────────────────────────
const GAN_HE = ['土', '金', '水', '木', '火']; // 甲己、乙庚、丙辛、丁壬、戊癸
const LIU_HE = { '0-1': '土', '2-11': '木', '3-10': '火', '4-9': '金', '5-8': '水', '6-7': '土' };
const SAN_HE = { 水: [8, 0, 4], 木: [11, 3, 7], 火: [2, 6, 10], 金: [5, 9, 1] }; // 中間那支是「旺支」
const SAN_HUI = { 木: [2, 3, 4], 火: [5, 6, 7], 金: [8, 9, 10], 水: [11, 0, 1] };
const HAI = ['0-7', '1-6', '2-5', '3-4', '8-11', '9-10'];
const XING = ['2-5', '5-8', '2-8', '1-10', '7-10', '1-7', '0-3']; const SELF_XING = [4, 6, 9, 11];
const key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

export function ganRelation(a, b) {
  if (a === b) return '';
  if (Math.abs(a - b) === 5) return `合（化${GAN_HE[Math.min(a, b)]}）`;
  if (Math.abs(a - b) === 6 && Math.min(a, b) <= 3) return '沖'; // 甲庚、乙辛、丙壬、丁癸
  return '';
}
export function zhiRelation(a, b) {
  const k = key(a, b); const out = [];
  if ((a - b + 12) % 12 === 6) out.push('沖');
  if (LIU_HE[k]) out.push(`六合（${LIU_HE[k]}）`);
  if (XING.includes(k) || (a === b && SELF_XING.includes(a))) out.push('刑');
  if (HAI.includes(k)) out.push('害');
  return out.join('、');
}
// 流年地支加上其他地支，湊不湊得成三合、三會；缺一支但有旺支的算半合
export function zhiGroups(z, others) {
  const all = new Set([z, ...others]); const out = [];
  for (const [w, g] of Object.entries(SAN_HE)) {
    if (!g.includes(z)) continue; const have = g.filter((x) => all.has(x));
    if (have.length === 3) out.push(`${g.map((x) => ZHI[x]).join('')}三合${w}局`); else if (have.length === 2 && have.includes(g[1])) out.push(`${have.map((x) => ZHI[x]).join('')}半合${w}`);
  }
  for (const [w, g] of Object.entries(SAN_HUI)) if (g.includes(z) && g.every((x) => all.has(x))) out.push(`${g.map((x) => ZHI[x]).join('')}三會${w}`);
  return out;
}

const PILLARS = [['year', '年柱，長輩與大環境'], ['month', '月柱，工作與父母'], ['day', '日柱，自己與伴侶'], ['hour', '時柱，子女與往後的打算']];

// birthDay：出生日 'YYYY-MM-DD'，用來把「幾歲起運」換成年月
export function baziOutlook(chart, { today, birthDay }) {
  const P = chart.pillars; const me = P.day.gan; const t = dayMs(today); const thisYear = new Date(t).getUTCFullYear(); const now = t >= lichunDay(thisYear) ? thisYear : thisYear - 1;
  const luck = chart.luck; const birth = dayMs(birthDay); const first = luck.startAge ? birth + luck.startAge.decimal * YEAR : null;
  const steps = first == null ? [] : luck.steps.map((s, i) => ({ ...s, from: first + i * 10 * YEAR, to: first + (i + 1) * 10 * YEAR }));
  const stepAt = (ms) => steps.find((s) => ms >= s.from && ms < s.to) || null;
  const natal = PILLARS.map(([k]) => P[k] && P[k].zhi).filter((x) => x != null); const years = [];
  for (let y = now; y <= thisYear + 3; y++) {
    const gz = yearGz(y); const g = ganOf(gz); const z = zhiOf(gz); const from = lichunDay(y); const to = lichunDay(y + 1) - DAY; const a = stepAt(from); const b = stepAt(to);
    // 這年中途換大運的話，換之前和換之後各自和流年比一次
    const next = b && (!a || a.gz !== b.gz) ? b : null; const links = [];
    for (const [p, zh] of [...PILLARS.map(([k, name]) => [P[k], name]), [a, next ? '換運前的大運' : '正在走的大運'], [next, '換運後的大運']]) {
      if (!p) continue; const same = p.gz === gz ? '同一組干支（伏吟）' : '';
      const gr = ganRelation(g, p.gan); const zr = zhiRelation(z, p.zhi); const bits = [same, gr && `${GAN[g]}${gr.startsWith('合') ? '和' : ''}${GAN[p.gan]}${gr.startsWith('合') ? '相' : ''}${gr}`, zr && `${ZHI[z]}和${ZHI[p.zhi]}${zr}`].filter(Boolean);
      if (bits.length) links.push(`${bits.join('，')}（${zh}）`);
    }
    const before = zhiGroups(z, a ? [...natal, a.zhi] : natal); const after = next ? zhiGroups(z, [...natal, next.zhi]) : before;
    const groups = [...before.map((t) => (after.includes(t) ? t : `${t}（換運前）`)), ...after.filter((t) => !before.includes(t)).map((t) => `${t}（換運後）`)];
    const flags = []; if (z === P.year.zhi) flags.push('本命年（值太歲）'); if ((z - P.year.zhi + 12) % 12 === 6) flags.push('沖太歲');
    if (next) flags.unshift(a ? '這年換大運' : '這年起進入第一步大運');
    years.push({
      year: y, gz, ganzhi: gzName(gz), animal: ZHI_ANIMAL[z], from: iso(from), at: lichunTime(y), to: iso(to), god: tenGod(me, g), hidden: ZHI_HIDDEN[z].map((h) => ({ gan: GAN[h], god: tenGod(me, h) })),
      luck: a, early: first != null && from < first, next: next ? { ...next, month: iso(next.from).slice(0, 7) } : null, links, groups, flags,
    });
  }
  return { today, thisYear, now, daysLeft: Math.round((lichunDay(now + 1) - t) / DAY), end: iso(lichunDay(now + 1) - DAY), years, steps };
}

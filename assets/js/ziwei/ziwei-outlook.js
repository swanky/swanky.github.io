// ziwei-outlook.js — 今年和未來三個完整年度的流年（純函式，頁面與給 AI 的提問共用）。
// 流年、大限、小限、流曜、四化全部取自 iztro（遵循該命盤的流派設定），不在本站手寫對照表。
//
// 跨年那幾週要分清楚兩件事：
//   thisYear＝一般人說的「今年」（國曆年）；now＝命盤現在走的流年。1 月 1 日到除夕之間 now 會比 thisYear 少 1，
//   這時多給一列「快走完的去年」，未來仍然是 thisYear 之後三個完整年度。
import * as Engine from './ziwei-engine.js'; // 整包匯入：訪客若還留著舊版引擎的快取，少一個名稱也不會整頁失效

const { MUTAGEN_KEYS, BRANCHES } = Engine;
const DAY = 86400000;
const lib = () => (typeof self !== 'undefined' && self.iztro) || (Engine.iztroLib ? Engine.iztroLib() : globalThis.iztro);
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
export const dayMs = (str) => { const [y, m, d] = String(str).split('-').map(Number); return Date.UTC(y, m - 1, d); };
export const palaceZh = (name) => (name.endsWith('宮') ? name : `${name}宮`);

const NEW_YEAR = new Map();
// 農曆 y 年正月初一的國曆日期（只看日期，以 UTC 0 點表示）
export function lunarNewYear(y) {
  if (!NEW_YEAR.has(y)) NEW_YEAR.set(y, dayMs(lib().astro.byLunar(`${y}-1-1`, 0, '男', false, true, 'zh-TW').solarDate));
  return NEW_YEAR.get(y);
}

// 看哪幾年：today 'YYYY-MM-DD' → { thisYear, now, years:[…] }
export function yearsFor(today, startOf) {
  const t = dayMs(today); const thisYear = new Date(t).getUTCFullYear();
  const now = t >= startOf(thisYear) ? thisYear : thisYear - 1; const years = [];
  for (let y = now; y <= thisYear + 3; y++) years.push(y);
  return { thisYear, now, years, daysLeft: Math.round((startOf(now + 1) - t) / DAY) };
}

// 一年裡大家最想問的幾件事，各看流年的哪一宮
export const YEAR_TOPICS = [['感情', '夫妻'], ['工作', '官祿'], ['錢', '財帛'], ['身體', '疾厄'], ['家與房子', '田宅'], ['出外與變動', '遷移']];

const CACHE = new WeakMap();
export function ziweiOutlook(chart, today) {
  const hit = CACHE.get(chart); if (hit && hit.today === today) return hit;
  const { year, month, day, gender, timeIndex } = chart.input; const P = chart.palaces;
  const span = yearsFor(today, lunarNewYear); const birthBranch = chart.chineseDate.trim()[1];
  const where = (star) => P.findIndex((p) => [...p.major, ...p.minor].some((s) => s.name === star));
  const firstAge = Math.min(...P.map((p) => (p.decadal ? p.decadal[0] : Infinity)));
  const run = Engine.withIztroConfig
    ? (fn) => Engine.withIztroConfig(chart.rules, (l) => fn(l))
    : (fn) => fn(lib());

  const years = run((izLib) => {
    const fixLeap = !(chart.rules && chart.rules.fixLeap === 'current');
    const a = izLib.astro.bySolar(`${year}-${month}-${day}`, timeIndex, gender === 'male' ? '男' : '女', fixLeap, 'zh-TW');
    return span.years.map((y) => {
      const h = a.horoscope(`${y}-7-1`, timeIndex); const Y = h.yearly; const age = h.age ? h.age.nominalAge : null; const dp = P[h.decadal.index];
      const range = dp ? dp.decadal : null; const childhood = !!range && age != null && age < range[0];
      const four = (names, layer) => (names || []).map((star, i) => ({ star, mutagen: MUTAGEN_KEYS[i], index: where(star), layer }));
      const mutagen = four(Y.mutagen, '流年'); const dec = dp ? four(h.decadal.mutagen, childhood ? '童限' : '大限') : [];
      const at = (name) => Y.palaceNames.indexOf(name);
      // 同一宮疊到兩層以上的祿或忌：這一年最有事的地方
      const layers = [...chart.birthMutagen.map((m) => ({ mutagen: m.mutagen, index: m.palaceIndex, layer: '生年', star: m.star })), ...dec, ...mutagen]; const stack = [];
      for (let i = 0; i < 12; i++) {
        const on = layers.filter((m) => m.index === i && (m.mutagen === '祿' || m.mutagen === '忌')); if (on.length < 2 || !on.some((m) => m.layer === '流年')) continue;
        stack.push({ index: i, items: on, kind: on.every((m) => m.mutagen === '祿') ? '祿' : on.every((m) => m.mutagen === '忌') ? '忌' : '祿忌' });
      }
      const branch = Y.earthlyBranch; const flags = [];
      if (branch === birthBranch) flags.push('本命年（值太歲）');
      if ((BRANCHES.indexOf(branch) - BRANCHES.indexOf(birthBranch) + 12) % 12 === 6) flags.push('沖太歲');
      if (P[Y.index].isSoul) flags.push('流年走進本命命宮，十二年一次');
      return {
        year: y, ganzhi: Y.heavenlyStem + branch, from: iso(lunarNewYear(y)), to: iso(lunarNewYear(y + 1) - DAY), age,
        decadal: { index: h.decadal.index, range, childhood, firstAge, ganzhi: h.decadal.heavenlyStem + h.decadal.earthlyBranch, mutagen: dec },
        index: Y.index, small: h.age ? h.age.index : -1, mutagen, stars: Y.stars.map((l) => l.map((s) => s.name)), palaceNames: Y.palaceNames, at, stack, flags,
      };
    });
  });

  // 換大限的那一年就是最大的轉折。童限每年都換宮位，那不算換大限，走完童限那年才標
  years.forEach((r, i) => {
    const b = years[i - 1]; if (!b || r.decadal.childhood) return;
    if (b.decadal.childhood) r.flags.unshift('這年起進入第一個大限'); else if (b.decadal.index !== r.decadal.index) r.flags.unshift('這年起換大限');
  });
  const out = { today, ...span, end: iso(lunarNewYear(span.now + 1) - DAY), years };
  CACHE.set(chart, out); return out;
}

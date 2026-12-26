// hd-outlook.js — 人類圖的今年和未來三個完整年度（純函式）。
// 人類圖沒有「流年」：這裡用慢行星實際走到的閘門，看它和本命的閘門湊成哪些平常沒有的通道、讓哪些平常空白的中心暫時接通。
import { DAY, stays, cycles, cyclesZh, yearStart, monthOf, calendarSpan } from '../core/core-transits.js';
import { lonToGateLine } from './hd-mandala.js';
import { CHANNELS } from './hd-data-channels.js';

const MOVERS = [['jupiter', '木星'], ['saturn', '土星'], ['uranus', '天王星'], ['neptune', '海王星'], ['pluto', '冥王星'], ['northNode', '北交點'], ['southNode', '南交點']];
const MIN_DAYS = 25; // 一年裡加起來不到這個天數的，影響太短，不列
// 兩顆行星同時停在同一個閘門時，那幾天只算一次
const unionDays = (list) => { let sum = 0; let end = -Infinity; for (const [a, b] of [...list].sort((x, y) => x[0] - y[0])) { if (b <= end) continue; sum += b - Math.max(a, end); end = b; } return sum / DAY; };
const gateAt = (lon) => lonToGateLine(lon).gate;

const spanZh = (list) => { // [1,2,3,9,10] → 「1～3 月、9～10 月」
  const out = []; for (const m of [...new Set(list)].sort((a, b) => a - b)) { const last = out[out.length - 1]; if (last && m === last[1] + 1) last[1] = m; else out.push([m, m]); }
  return out.map(([a, b]) => (a === b ? `${a} 月` : `${a}～${b} 月`)).join('、');
};

export function hdOutlook(chart, today) {
  const span = calendarSpan(today); const G = span.thisYear; const natal = new Set(); const birth = chart.tzInfo.utcMs;
  for (const side of ['personality', 'design']) for (const p of Object.values(chart[side])) natal.add(p.gate);
  const have = new Set(chart.definedChannels.map((c) => c.id)); const blank = new Set([...chart.undefinedCenters, ...chart.fullyOpenCenters]);
  // 差一個閘門就成立的通道
  const need = CHANNELS.filter((c) => !have.has(c.id)).flatMap((c) => { const [a, b] = c.gates; return natal.has(a) && !natal.has(b) ? [{ gate: b, own: a, c }] : natal.has(b) && !natal.has(a) ? [{ gate: a, own: b, c }] : []; });
  const cyc = cycles(Object.fromEntries(['saturn', 'uranus'].map((id) => [id, chart.personality[id].lon])), G, G + 3, birth);
  const years = [];
  for (let y = G; y <= G + 3; y++) {
    const got = new Map(); const end = yearStart(y + 1);
    for (const [id, zh] of MOVERS) {
      const seg = stays(id, y, G, G + 3, gateAt, birth);
      seg.forEach((s, i) => {
        const to = i + 1 < seg.length ? seg[i + 1].t : end;
        for (const n of need) {
          if (n.gate !== s.p) continue; const k = n.c.id; if (!got.has(k)) got.set(k, { ...n, on: [], by: new Map() });
          const g = got.get(k); g.on.push([s.t, to]); if (!g.by.has(zh)) g.by.set(zh, []);
          for (let m = monthOf(s.t); m <= monthOf(to - 1); m++) g.by.get(zh).push(m);
        }
      });
    }
    const channels = [...got.values()].map((g) => ({ ...g, days: unionDays(g.on) })).filter((g) => g.days >= MIN_DAYS).sort((a, b) => b.days - a.days).map((g) => ({
      id: g.c.id, nameZh: g.c.nameZh, own: g.own, gate: g.gate, centers: g.c.centers, opens: g.c.centers.filter((x) => blank.has(x)), days: Math.round(g.days), when: [...g.by].map(([zh, m]) => `${zh} ${spanZh(m)}`).join('、'),
    }));
    years.push({ year: y, channels, opens: [...new Set(channels.flatMap((c) => c.opens))], cycles: cyclesZh(cyc, y) });
  }
  return { ...span, years };
}

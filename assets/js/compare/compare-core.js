// compare-core.js — 四套地圖對照（人類圖／西洋占星／八字／紫微斗數）。純函式，瀏覽器與 Node 共用。
//
// 對照規則是本站自己整理的「大方向分類」，只取各系統裡傳統上意思最接近的指標，頁面與給 AI 的提問都會
// 附上依據原文，讓訪客與 AI 能自行判斷；有傾向的不到兩套時標「線索不夠」，不硬湊一致。
// 判定看票數（幾套偏哪邊），不採一票否決；只有票數相同才叫分歧。
// 「同一主題，四套各自怎麼說」不做判定，只並排各系統原生指標與站上既有白話說明。
import { computeChart as computeHd } from '../human-design/hd-engine.js';
import { hdBriefData } from '../human-design/hd-brief.js';
import { TYPES, PROFILES } from '../human-design/hd-data-texts.js';
import { computeChartFromBirth, POINT_ZH } from '../astrology/astro-chart.js';
import { SIGN_TEXTS } from '../astrology/astro-text-signs.js';
import { astroBriefData } from '../astrology/astro-brief.js';
import { computePillarsFromBirth } from '../bazi/bazi-pillars.js';
import { analyzeChart } from '../bazi/bazi-shishen.js';
import { baziBriefData } from '../bazi/bazi-brief.js';
import { TEN_GOD } from '../bazi/bazi-data-texts.js';
import { computeZiwei, soulPalace } from '../ziwei/ziwei-engine.js';
import { ziweiBriefData } from '../ziwei/ziwei-brief.js';
import { MAJOR_TEXT } from '../ziwei/ziwei-texts.js';
import { todayStr } from '../core/core-ai-brief.js';

const PERSONAL = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];

// birth: { y, mo, d, h, mi, gender:'male'|'female', city:{ zh, tz, lat, lon }, name, refDate? }
export function computeAll(birth) {
  const { y, mo, d, h, mi, gender, city } = birth;
  const hd = computeHd({ year: y, month: mo, day: d, hour: h, minute: mi, tz: city.tz });
  const astro = computeChartFromBirth({ year: y, month: mo, day: d, hour: h, minute: mi, tz: city.tz, lat: city.lat, lon: city.lon, houseSystem: 'whole' });
  const baziChart = computePillarsFromBirth({ year: y, month: mo, day: d, hour: h, minute: mi, tz: city.tz, gender });
  const baziAnalysis = analyzeChart(baziChart.pillars);
  const ziwei = computeZiwei({ year: y, month: mo, day: d, hour: h, minute: mi, gender, refDate: birth.refDate });
  return { birth, hd, astro, bazi: { chart: baziChart, analysis: baziAnalysis }, ziwei };
}

// 某宮主星（空宮借對宮），回傳 { stars:[名], borrowed:boolean, palace }
export function palaceStars(chart, palace) {
  if (!palace) return { stars: [], borrowed: false, palace };
  if (palace.major.length) return { stars: palace.major.map((s) => s.name), borrowed: false, palace };
  const opp = chart.palaces.find((p) => p.index === (palace.index + 6) % 12);
  return { stars: opp ? opp.major.map((s) => s.name) : [], borrowed: true, palace };
}
export function ziweiSoulStars(chart) { return palaceStars(chart, soulPalace(chart)); }
const officerPalace = (chart) => chart.palaces.find((p) => p.name === '官祿');

function countBy(astro, fn) {
  return PERSONAL.reduce((n, id) => n + (fn(astro.points[id]) ? 1 : 0), 0);
}

// 每個面向：各系統回傳 { pole: 'a'|'b'|null, value, basis }；pole null＝這套系統在此面向沒有明確傾向或沒有對應。
export const DIMENSIONS = [
  {
    id: 'initiative',
    title: '行動起點',
    poles: { a: '主動開創', b: '先觀察、等時機' },
    hint: '你比較習慣自己先出手，還是先看清楚、等對的時機再動？',
    read: {
      hd(r) {
        const t = r.hd.type;
        // 只有顯示者的策略是主動發起；顯示生產者策略仍是先等回應（回應後動作快），歸觀察
        const pole = t === 'manifestor' ? 'a' : 'b';
        const extra = t === 'mg' ? '（先等回應，回應後動作快）' : '';
        return { pole, value: TYPES[t].nameZh, basis: `類型是${TYPES[t].nameZh}，策略「${TYPES[t].strategy}」${extra}` };
      },
      astro(r) {
        const n = countBy(r.astro, (p) => p.element === '火' || p.element === '風');
        const pole = n >= 5 ? 'a' : n <= 2 ? 'b' : null;
        return { pole, value: `火風 ${n}／7`, basis: `太陽到土星 7 顆行星裡，落在火象與風象（傳統上的陽性星座，偏外放）共 ${n} 顆（5 顆以上偏主動、2 顆以下偏觀察，3～4 顆不歸類）` };
      },
      bazi(r) {
        const t = r.bazi.analysis.strength.tendency;
        const pole = t === '偏強' ? 'a' : t === '偏弱' ? 'b' : null;
        return { pole, value: `日主${t}`, basis: `日主${r.bazi.analysis.dayGanName}（${r.bazi.analysis.dayWuxing}）強弱傾向「${t}」（偏強較習慣靠自己扛、照自己的步調；偏弱較擅長借力與配合；中和不歸類。強弱是粗估）` };
      },
      ziwei(r) {
        const { stars, borrowed } = ziweiSoulStars(r.ziwei);
        const sha = stars.filter((s) => ['七殺', '破軍', '貪狼'].includes(s));
        const ji = stars.filter((s) => ['天機', '太陰', '天同', '天梁'].includes(s));
        const pole = sha.length && !ji.length ? 'a' : ji.length && !sha.length ? 'b' : null;
        const label = stars.join('、') || '無主星';
        return { pole, value: `命宮${borrowed ? '借' : ''}${label}`, basis: `命宮${borrowed ? '空宮、借對宮' : ''}主星是${label}（傳統上「殺破狼」主開創變動，「機月同梁」主穩定與服務，其餘不歸類）` };
      },
    },
  },
];

export const SYSTEMS = [
  { id: 'hd', name: '人類圖' },
  { id: 'astro', name: '星座' },
  { id: 'bazi', name: '八字' },
  { id: 'ziwei', name: '紫微' },
];

// 票數判定：有傾向的不到 2 套→線索不夠；全同向→一致；多數決→偏向（顯示票數）；票數相同→分歧。
export function verdictOf(rows, poles = { a: '傾向 A', b: '傾向 B' }) {
  const ps = rows.map((x) => x.pole).filter(Boolean);
  const a = ps.filter((p) => p === 'a').length;
  const b = ps.length - a;
  if (ps.length < 2) return { kind: 'weak', label: '線索不夠，先不下結論', a, b };
  if (!a || !b) { const pole = a ? 'a' : 'b'; return { kind: 'agree', label: `說法一致：${ps.length} 套都偏「${poles[pole]}」`, pole, a, b }; }
  if (a !== b) {
    const pole = a > b ? 'a' : 'b'; const other = pole === 'a' ? 'b' : 'a';
    return { kind: 'lean', label: `多數偏「${poles[pole]}」（${Math.max(a, b)} 套對 ${Math.min(a, b)} 套）`, pole, other, a, b };
  }
  return { kind: 'split', label: `說法分歧（${a} 套對 ${b} 套）`, a, b };
}

export function compareDimensions(r) {
  return DIMENSIONS.map((dim) => {
    const rows = SYSTEMS.map((s) => ({ system: s.id, name: s.name, ...dim.read[s.id](r) }));
    return { id: dim.id, title: dim.title, poles: dim.poles, hint: dim.hint, rows, verdict: verdictOf(rows, dim.poles) };
  });
}

const firstSentence = (t) => (t ? t.split('。')[0] + '。' : '');
const WORK_GODS = ['正官', '七殺', '食神', '傷官'];

// 同一主題，四套各自怎麼說（目前主題：工作）。只並排原生指標與站上既有白話，不判定一致或矛盾。
export function workTopic(r) {
  const t = TYPES[r.hd.type];
  const mc = r.astro.points.mc;
  const tenth = PERSONAL.filter((id) => r.astro.points[id] && r.astro.points[id].house === 10);
  const cnt = r.bazi.analysis.tenGodCount;
  const gods = WORK_GODS.filter((g) => cnt[g] > 0).sort((x, y) => cnt[y] - cnt[x]);
  const off = palaceStars(r.ziwei, officerPalace(r.ziwei));
  const offLabel = off.stars.join('、') || '無主星';
  return {
    title: '工作',
    rows: [
      { system: 'hd', name: '人類圖', indicator: `${t.nameZh}・策略「${t.strategy}」`, text: firstSentence(t.desc) },
      { system: 'astro', name: '星座', indicator: mc ? `天頂${mc.signZh}${tenth.length ? `，第 10 宮有${tenth.map((id) => POINT_ZH[id]).join('、')}` : ''}` : '—',
        text: mc ? `天頂代表事業與社會角色的方向。${mc.signZh}的關鍵字是「${SIGN_TEXTS[mc.sign].keyword}」：${firstSentence(SIGN_TEXTS[mc.sign].trait)}` : '' },
      { system: 'bazi', name: '八字', indicator: gods.length ? gods.map((g) => `${g}×${cnt[g]}`).join('、') : '四柱沒有官殺食傷',
        text: gods.length ? `四柱裡最多的是${gods[0]}：${TEN_GOD[gods[0]]}` : '代表規範（正官、七殺）與表現（食神、傷官）的十神都沒出現，工作傾向請看完整八字的其他十神。' },
      { system: 'ziwei', name: '紫微', indicator: `官祿宮${off.borrowed ? '空宮、借對宮' : ''}：${offLabel}`,
        text: off.stars.slice(0, 2).map((n) => (MAJOR_TEXT[n] ? `${n}（${MAJOR_TEXT[n].key}）：${MAJOR_TEXT[n].text}` : n)).join(' ') },
    ],
  };
}

// 各系統的三個重點（給頁面卡片）
export function keyFacts(r) {
  const hd = r.hd; const a = r.astro.points; const bz = r.bazi.analysis;
  const { stars, borrowed } = ziweiSoulStars(r.ziwei);
  const mt = MAJOR_TEXT[stars[0]];
  return {
    hd: [['類型', TYPES[hd.type].nameZh], ['策略', TYPES[hd.type].strategy], ['人生角色', PROFILES[hd.profile] ? PROFILES[hd.profile].nameZh : hd.profile]],
    astro: [['太陽', a.sun.signZh], ['月亮', a.moon.signZh], ['上升', a.asc ? a.asc.signZh : '—']],
    bazi: [['日主', `${bz.dayGanName}（${bz.dayWuxing}）`], ['強弱傾向', STRENGTH_SHORT[bz.strength.tendency] || bz.strength.tendency], ['五行最多', topWuxing(bz)]],
    ziwei: [['命宮主星', (stars.join('、') || '無主星') + (borrowed ? '（借對宮）' : '')], ['主星關鍵字', mt ? mt.key : '—'], ['事業宮主星', palaceStars(r.ziwei, officerPalace(r.ziwei)).stars.join('、') || '無主星']],
  };
}

const STRENGTH_SHORT = { 偏強: '偏強（習慣靠自己扛）', 偏弱: '偏弱（擅長借力配合）', 中和: '中和（能攻能守）' };

function topWuxing(bz) {
  const pct = bz.wuxing.percent;
  const k = Object.keys(pct).sort((x, y) => pct[y] - pct[x])[0];
  return `${k} ${Math.round(pct[k])}%`;
}

const pad = (n) => String(n).padStart(2, '0');

// 合併成一份「給 AI 的完整提問」資料：四套的命盤各留重點，今年和未來三年改成「同一年四套並排」，AI 才比得起來
const SKIP_COLS = ['雜曜', '對宮；三合', '宮干飛化', '納音', '逆行']; // 一次放四套，次要的欄位先拿掉
export function compareBriefData(r, { hidePersonal = false, today } = {}) {
  const b = r.birth; const day = today || todayStr(); const G = +day.slice(0, 4);
  const basic = [`${hidePersonal ? '' : `國曆 ${b.y}-${pad(b.mo)}-${pad(b.d)} ${pad(b.h)}:${pad(b.mi)} 出生，${b.city.zh}，`}${b.gender === 'female' ? '女' : '男'}${hidePersonal ? '（生日已隱去）' : ''}`];
  const opt = { hidePersonal: true, today: day };
  const subs = [
    ['人類圖', hdBriefData(r.hd, opt)],
    ['星座', astroBriefData(r.astro, { y: b.y, mo: b.mo, d: b.d, h: b.h, mi: b.mi, cityName: b.city.zh }, opt)],
    ['八字', baziBriefData(r.bazi.chart, r.bazi.analysis, { y: b.y, mo: b.mo, d: b.d, h: b.h, mi: b.mi, city: b.city, gender: b.gender }, opt)],
    ['紫微', ziweiBriefData(r.ziwei, opt)],
  ];
  const slim = (t) => { const keep = t.head.map((h, i) => (SKIP_COLS.includes(h) ? -1 : i)).filter((i) => i >= 0); return { head: keep.map((i) => t.head[i]), rows: t.rows.map((row) => keep.map((i) => row[i])) }; };
  const sections = [{ heading: '出生資料', lines: basic }];
  for (const [name, data] of subs) for (const sec of data.sections) {
    const heading = `${name}：${sec.heading.replace(/（.*$/, '').replace(name, '基本')}`; const lines = sec.lines && sec.lines.filter((l) => !l.includes('生日已隱去') || l.includes('時辰')).map((l) => l.replace('（生日已隱去）', ''));
    sections.push({ ...sec, heading, ...(lines ? { lines } : {}), ...(sec.table ? { table: slim(sec.table) } : {}) });
  }
  const dims = compareDimensions(r);
  sections.push({
    heading: '網站整理的對照（只取每套最接近的一個指標，當線索看，以上面的資料為準）',
    table: {
      head: ['面向', ...SYSTEMS.map((s) => s.name), '結果'],
      rows: dims.map((d) => [d.title, ...d.rows.map((x) => (x.pole ? `${d.poles[x.pole]}（${x.value}）` : `沒有明顯傾向（${x.value}）`)), d.verdict.label]),
    },
  });

  const out = subs.filter(([, d]) => d.outlook).map(([name, d]) => [name, d.outlook]); const late = out.filter(([, o]) => o.now < G);
  const outlook = out.length ? {
    today: day, thisYear: G, now: G, daysLeft: Math.round((Date.UTC(G + 1, 0, 1) - Date.UTC(G, +day.slice(5, 7) - 1, +day.slice(8, 10))) / 86400000), end: `${G}-12-31`, months: true,
    rule: '紫微從農曆正月初一換年，八字從立春換年，星座和人類圖用國曆年；人類圖沒有流年，看的是慢行星走到的閘門',
    years: [0, 1, 2, 3].map((k) => ({ year: G + k, title: `${G + k} 年`, lines: out.map(([name, o]) => { const y = o.years.find((v) => v.year === G + k); return y ? `${name}：${y.short}` : ''; }).filter(Boolean) })),
    turns: [...late.map(([name, o]) => `${name}的 ${G - 1} 年還沒走完，走到 ${o.end} 為止：${o.years[0].short}`), ...out.flatMap(([name, o]) => (o.turns || []).map((t) => `${name}：${t}`))],
  } : null;
  const caveats = subs.flatMap(([name, data]) => (data.caveats || []).map((c) => `${name}：${c}`));
  return {
    system: '四套系統對照', role: '看過上千張盤、同時熟悉人類圖、西洋占星、八字和紫微斗數的老師', basis: '哪一套系統的哪個指標',
    lens: '四套各自怎麼看由你決定，不必宣布哪一套比較準。', lead: ['cross'],
    title: `${b.name && !hidePersonal ? b.name + '的' : '我的'}四套命盤（人類圖、星座、八字、紫微斗數）`,
    source: '排盤：swanky.github.io/explore/compare/，四套系統都在同一份出生資料上計算',
    name: (!hidePersonal && b.name) || '', person: b.name && !hidePersonal ? [`請叫我${b.name}`] : [],
    sections, outlook, caveats,
  };
}

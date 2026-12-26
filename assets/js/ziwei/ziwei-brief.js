// ziwei-brief.js — 紫微命盤 → 「給 AI 的完整提問」資料（交給 core-ai-brief.buildAiBrief）。純函式。
import * as Engine from './ziwei-engine.js';
import { ziweiOutlook, palaceZh, YEAR_TOPICS } from './ziwei-outlook.js';
import { todayStr } from '../core/core-ai-brief.js';

const { sanFangSiZheng, soulPalace, minutesToTimeBoundary } = Engine;
const GENDER_ZH = { male: '男', female: '女' };
const M = ['祿', '權', '科', '忌'];
const starStr = (s) => s.name + (s.brightness ? `(${s.brightness})` : '') + (s.mutagen ? `生年化${s.mutagen}` : '');

// 今年和未來三年：一年一段，先講大家想問的事看哪一宮，再列四化
function outlookOf(chart, today, hide) {
  const o = ziweiOutlook(chart, today); const P = chart.palaces; const name = (i) => (P[i] ? `本命${palaceZh(P[i].name)}` : '');
  const inside = (i, y) => { // 這一宮有什麼：主星、輔星、流曜；空宮把對宮主星帶進來
    const p = P[i]; const opp = P[sanFangSiZheng(i).opposite]; const main = p.major.length ? p.major.map(starStr).join('、') : `空宮，借對宮${opp.major.map(starStr).join('、')}`;
    return [main, p.minor.map(starStr).join('、'), y.stars[i].join('、')].filter(Boolean).join('；');
  };
  const beside = (m, y) => { // 同宮或對宮還有哪些祿、忌
    const all = [...chart.birthMutagen.map((b) => ({ star: b.star, mutagen: b.mutagen, index: b.palaceIndex, layer: '生年' })), ...y.decadal.mutagen, ...y.mutagen].filter((x) => x !== m && (x.mutagen === '祿' || x.mutagen === '忌'));
    const say = (i) => all.filter((x) => x.index === i).map((x) => `${x.layer}${x.star}化${x.mutagen}`).join('、'); const opp = sanFangSiZheng(m.index).opposite; const a = say(m.index); const b = say(opp);
    return `${a ? `，同宮還有${a}` : ''}${b ? `，對宮有${b}` : ''}`;
  };
  const decadal = (d) => (d.childhood ? `童限（虛歲 ${d.firstAge} 歲起才進入第一個大限），看${name(d.index)}` : d.range ? `${d.range.join('–')} 歲大限，在${name(d.index)}` : '');
  const years = o.years.map((y) => ({
    year: y.year,
    title: `${y.year} ${y.ganzhi}年（${y.from}～${y.to}${y.age != null && !hide ? `，虛歲 ${y.age}` : ''}）${y.flags.length ? `【${y.flags.join('；')}】` : ''}`,
    lines: [
      [decadal(y.decadal), P[y.small] ? `小限在${name(y.small)}` : ''].filter(Boolean).join('；'),
      `這一年的主軸（流年命宮）：${name(y.index)}（${inside(y.index, y)}）`,
      ...YEAR_TOPICS.map(([zh, pal]) => { const i = y.at(pal); return `${zh}（流年${palaceZh(pal)}）：${name(i)}（${inside(i, y)}）`; }),
      `流年四化：${y.mutagen.map((m) => (m.index < 0 ? `${m.star}化${m.mutagen}` : `${m.star}化${m.mutagen}→${name(m.index)}（流年${palaceZh(y.palaceNames[m.index])}）${m.mutagen === '祿' || m.mutagen === '忌' ? beside(m, y) : ''}`)).join('；')}`,
    ],
    short: `${y.ganzhi}年（${y.from.slice(5).replace('-', '/')} 起），流年命宮在${name(y.index)}（${P[y.index].major.map((s) => s.name).join('、') || '空宮'}）；${y.mutagen.filter((m) => m.index >= 0 && (m.mutagen === '祿' || m.mutagen === '忌')).map((m) => `${m.star}化${m.mutagen}到${name(m.index)}`).join('、')}${y.flags.length ? `；${y.flags.join('、')}` : ''}`,
  }));
  const seen = new Set(); const turns = [];
  for (const y of o.years) {
    const d = y.decadal; if (seen.has(d.index) || !P[d.index]) continue; seen.add(d.index);
    turns.push(`${d.childhood ? '童限' : `${d.range ? d.range.join('–') : ''} 歲大限`}（${d.ganzhi}，${name(d.index)}${P[d.index].major.length ? `，主星${P[d.index].major.map((s) => s.name).join('、')}` : ''}）的四化：${d.mutagen.map((m) => `${m.star}化${m.mutagen}${m.index >= 0 ? `→${name(m.index)}` : ''}`).join('、')}`);
  }
  if (seen.size === 1 && !o.years.some((y) => y.decadal.childhood)) turns.push(`${o.years[0].year}～${o.years[o.years.length - 1].year} 年都在同一個大限裡，沒有換運`);
  return { ...o, rule: '紫微從農曆正月初一換年', years, turns };
}

export function ziweiBriefData(chart, { name = '', trueSolar = null, hidePersonal = false, today } = {}) {
  const soul = soulPalace(chart); const P = chart.palaces; const h = chart.horoscope;
  const day = today || (h && h.refDate) || todayStr();
  const basic = [
    hidePersonal ? `出生時辰：${chart.timeName}，${GENDER_ZH[chart.input.gender]}（生日已隱去）` : `國曆 ${chart.solarDate} ${chart.timeName}（${chart.timeRange}）出生，${GENDER_ZH[chart.input.gender]}；農曆${chart.lunarDate}；四柱 ${chart.chineseDate}`,
    `${chart.fiveElementsClass}，命主${chart.soul}，身主${chart.body}；命宮在${chart.soulBranch}，身宮在${chart.bodyBranch}（${palaceZh(P.find((p) => p.isBody).name)}）`,
    `生年四化：${chart.birthMutagen.map((m) => `${m.star}化${m.mutagen}在${palaceZh(m.palace)}`).join('、')}`,
  ];
  if (trueSolar) basic.push(`出生時間已換算成真太陽時（${trueSolar.correctionMin >= 0 ? '+' : ''}${trueSolar.correctionMin} 分鐘）`);

  const where = (star) => P.find((p) => [...p.major, ...p.minor].some((s) => s.name === star)); const fly = (stem) => {
    const lib = Engine.iztroLib ? Engine.iztroLib() : self.iztro; const four = lib.util.getMutagensByHeavenlyStem ? lib.util.getMutagensByHeavenlyStem(stem) : []; const to = (k) => { const star = four[M.indexOf(k)]; const p = star && where(star); return p ? `${star}化${k}→${p.name}` : ''; };
    return [to('祿'), to('忌')].filter(Boolean).join('、');
  };
  const order = Array.from({ length: 12 }, (_, i) => (soul.index - i + 12) % 12); // 命宮起逆排：兄弟、夫妻…
  const rows = order.map((i) => { const p = P[i]; const f = sanFangSiZheng(i); return [
    p.name + (p.isBody ? '〔身宮〕' : ''), p.stem + p.branch, p.major.map(starStr).join('、') || '空宮', p.minor.map(starStr).join('、') || '—', (p.adjective || []).join('、') || '—',
    `${P[f.opposite].name}；${P[f.trineA].name}、${P[f.trineB].name}`, fly(p.stem), p.decadal ? `${p.decadal[0]}–${p.decadal[1]}` : '']; });

  const edge = trueSolar || chart.input.minute == null ? 99 : minutesToTimeBoundary(chart.input.hour, chart.input.minute);
  return {
    system: '紫微斗數', teacher: '紫微斗數老師', basis: '哪幾顆星、哪個宮位、哪一年的流年', lens: '看盤的方法由你決定，三方四正、宮干飛化、把本命和大限流年疊起來看都可以。',
    title: `${name && !hidePersonal ? name + '的' : '我的'}紫微斗數命盤`,
    source: '排盤：swanky.github.io/ziwei/，依開源 iztro 演算法（全書通行排法）',
    name: hidePersonal ? '' : name, person: name && !hidePersonal ? [`請叫我${name}`] : [],
    sections: [
      { heading: '命盤（排盤：swanky.github.io/ziwei/，全書通行排法）', lines: basic },
      { heading: '十二宮', table: { head: ['宮位', '干支', '主星', '輔星', '雜曜', '對宮；三合', '宮干飛化', '大限（虛歲）'], rows } },
    ],
    outlook: outlookOf(chart, day, hidePersonal),
    caveats: edge <= 15 ? [`出生時間離時辰交界只有 ${edge} 分鐘，記錄差一點就會是另一張盤。如果你說的個性不像我，請提醒我用隔壁的時辰再排一次。`] : [],
  };
}

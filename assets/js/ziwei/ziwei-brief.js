// ziwei-brief.js — 紫微命盤 → 「給 AI 的完整提問」資料（交給 core-ai-brief.buildAiBrief）。純函式。
// 支援三種解讀深度：
//   - plain（預設，與既有測試完全相容）：白話生活解讀
//   - pro：專業三合＋飛星解盤（補齊十二神、全盤離心／向心自化、十二宮完整四化飛星、來因宮、格局線索與目前疊盤）
//   - cross：紫微×八字跨體系合參（在 pro 基礎上併入節氣八字四柱、十神、五行傾向與八步大運）
import * as Engine from './ziwei-engine.js';
import { describeRules } from './ziwei-rules.js';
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

// 依據目前命盤與點選狀態，提供智慧一鍵快選問題（給介面顯示）
export function ziweiQuickQuestions(chart, { selectedPalaceIndex = null, activeHoroscope = null, bazi = null, depth = 'plain' } = {}) {
  const out = [];
  const P = chart.palaces;
  const p = selectedPalaceIndex != null ? P[selectedPalaceIndex] : null;
  if (p) {
    out.push(`幫我深入看「${palaceZh(p.name)}」（${p.stem}${p.branch}）的三方四正、宮干飛化和實際生活建議。`);
  }
  if (chart.allSelfHua && (chart.allSelfHua.outward.length || chart.allSelfHua.inward.length)) {
    out.push('這張盤的離心自化與向心自化，在現實互動裡會怎麼表現？我該怎麼拿捏？');
  }
  if (activeHoroscope) {
    const h = activeHoroscope;
    const tag = `${h.decadal.childhood ? '童限' : `${h.decadal.stemBranch}大限`} × ${h.yearly.stemBranch}流年${h.monthly ? ` × ${h.monthly.stemBranch}流月` : ''}`;
    out.push(`把「${tag}」疊在本命盤上，這段時間最該先做和最該避開的事是什麼？`);
  }
  if (bazi) {
    out.push('把紫微命盤和八字四柱、大運一起對照，兩套系統說法一致與互補的地方在哪裡？');
  }
  if (depth === 'pro' || depth === 'cross') {
    out.push('請同時用三合格局與飛星四化（含來因宮）交叉拆解我的事業與財務節奏。');
  }
  return out;
}

export function ziweiBriefData(chart, {
  name = '', trueSolar = null, hidePersonal = false, today,
  depth = 'plain', bazi = null, activeHoroscope = null, selectedPalaceIndex = null,
} = {}) {
  const soul = soulPalace(chart); const P = chart.palaces; const h = activeHoroscope || chart.horoscope;
  const day = today || (h && h.refDate) || todayStr();
  const isPro = depth === 'pro' || depth === 'cross';
  const isCross = depth === 'cross' && !!bazi;
  const ruleLabel = chart.rules ? describeRules(chart.rules) : '全書通行排法';

  const basic = [
    hidePersonal
      ? `出生時辰：${chart.timeName}，${GENDER_ZH[chart.input.gender]}（生日已隱去）`
      : `國曆 ${chart.solarDate} ${chart.timeName}（${chart.timeRange}）出生，${GENDER_ZH[chart.input.gender]}（${chart.yinYangGender || GENDER_ZH[chart.input.gender]}）；農曆${chart.lunarDate}；四柱 ${chart.chineseDate}`,
    `${chart.fiveElementsClass}，命主${chart.soul}，身主${chart.body}${chart.ziDou ? `，子斗${chart.ziDou}` : ''}${chart.originalPalaceName ? `，來因宮在${palaceZh(chart.originalPalaceName)}` : ''}；命宮在${chart.soulBranch}，身宮在${chart.bodyBranch}（${palaceZh(P.find((p) => p.isBody).name)}）`,
    `生年四化：${chart.birthMutagen.map((m) => `${m.star}化${m.mutagen}在${palaceZh(m.palace)}`).join('、')}`,
  ];
  if (trueSolar) basic.push(`出生時間已換算成真太陽時（${trueSolar.correctionMin >= 0 ? '+' : ''}${trueSolar.correctionMin} 分鐘）`);
  if (isPro && chart.ruleCode) basic.push(`流派與排盤規則：${ruleLabel}（規則碼 ${chart.ruleCode}）`);

  const where = (star) => P.find((p) => [...p.major, ...p.minor].some((s) => s.name === star));
  const flySimple = (p) => {
    if (p.flying && p.flying.targets) {
      return p.flying.targets
        .filter((t) => t.mutagen === '祿' || t.mutagen === '忌')
        .map((t) => `${t.star}化${t.mutagen}→${t.palaceName}`)
        .join('、');
    }
    const lib = Engine.iztroLib ? Engine.iztroLib() : self.iztro;
    const four = lib.util.getMutagensByHeavenlyStem ? lib.util.getMutagensByHeavenlyStem(p.stem) : [];
    const to = (k) => { const star = four[M.indexOf(k)]; const tp = star && where(star); return tp ? `${star}化${k}→${tp.name}` : ''; };
    return [to('祿'), to('忌')].filter(Boolean).join('、');
  };
  const flyFull = (p) => (p.flying && p.flying.targets
    ? p.flying.targets.map((t) => `${t.mutagen}:${t.star}→${t.palaceName}${t.isSelf ? '(自)' : t.isOpposite ? '(對)' : ''}`).join('；')
    : flySimple(p));

  const order = Array.from({ length: 12 }, (_, i) => (soul.index - i + 12) % 12); // 命宮起逆排：兄弟、夫妻…
  const head = isPro
    ? ['宮位', '干支', '主星', '輔星', '雜曜', '十二神（長生／博士／將前／歲前）', '對宮；三合', '宮干飛化（祿權科忌）', '大限（虛歲）']
    : ['宮位', '干支', '主星', '輔星', '雜曜', '對宮；三合', '宮干飛化', '大限（虛歲）'];

  const rows = order.map((i) => {
    const p = P[i]; const f = sanFangSiZheng(i);
    const marks = [p.isBody && '身宮', isPro && p.isOriginal && '來因'].filter(Boolean);
    const nameCell = p.name + (marks.length ? `〔${marks.join('・')}〕` : '');
    if (isPro) {
      return [
        nameCell, p.stem + p.branch, p.major.map(starStr).join('、') || '空宮', p.minor.map(starStr).join('、') || '—',
        (p.adjective || []).join('、') || '—',
        `${p.changsheng12}／${p.boshi12}／${p.jiangqian12}／${p.suiqian12}`,
        `${P[f.opposite].name}；${P[f.trineA].name}、${P[f.trineB].name}`,
        flyFull(p), p.decadal ? `${p.decadal[0]}–${p.decadal[1]}` : '',
      ];
    }
    return [
      nameCell, p.stem + p.branch, p.major.map(starStr).join('、') || '空宮', p.minor.map(starStr).join('、') || '—',
      (p.adjective || []).join('、') || '—',
      `${P[f.opposite].name}；${P[f.trineA].name}、${P[f.trineB].name}`, flySimple(p), p.decadal ? `${p.decadal[0]}–${p.decadal[1]}` : '',
    ];
  });

  const sections = [
    { heading: `命盤（排盤：swanky.github.io/ziwei/，${isPro ? ruleLabel : '全書通行排法'}）`, lines: basic },
    { heading: '十二宮', table: { head, rows } },
  ];

  // 專業／跨體系模式：附上全盤離心與向心自化、結構格局、目前檢視的多層運限疊盤與焦點宮位
  if (isPro) {
    const shLines = [];
    const outList = chart.allSelfHua ? chart.allSelfHua.outward : [];
    const inList = chart.allSelfHua ? chart.allSelfHua.inward : [];
    shLines.push(`離心自化（本宮化出）：${outList.map((x) => `${x.stemBranch}${palaceZh(x.palaceName)}・${x.star}自化${x.mutagen}`).join('；') || '無'}`);
    shLines.push(`向心自化（對宮牽引）：${inList.map((x) => `${x.stemBranch}${palaceZh(x.palaceName)}→${palaceZh(x.targetPalaceName)}・${x.star}向心${x.mutagen}`).join('；') || '無'}`);
    if (chart.patterns && chart.patterns.length) {
      shLines.push(`星系結構線索：${chart.patterns.map((pt) => `${pt.name}（${pt.basis}）`).join('；')}`);
    }
    if (selectedPalaceIndex != null && P[selectedPalaceIndex]) {
      const sp = P[selectedPalaceIndex];
      shLines.push(`使用者目前聚焦宮位：${sp.stem}${sp.branch} ${palaceZh(sp.name)}（宮干飛化：${flyFull(sp)}）`);
    }
    sections.push({ heading: '自化、來因宮與結構線索', lines: shLines });

    if (activeHoroscope) {
      const ah = activeHoroscope;
      const ahLines = [
        `檢視時間點：${ah.solarDate}（農曆${ah.lunarDate}${ah.nominalAge != null && !hidePersonal ? `，虛歲 ${ah.nominalAge}` : ''}）`,
        `大限：${ah.decadal.childhood ? `童限（虛歲 ${ah.decadal.firstAge} 歲起第一個大限）` : `${ah.decadal.range ? ah.decadal.range.join('–') : ''} 歲大限`}，大命在${palaceZh(ah.decadal.palace)}（${ah.decadal.stemBranch}），四化：${ah.decadal.mutagen.map((m) => `${m.star}化${m.mutagen}→${palaceZh(m.palace)}`).join('、')}`,
        `流年：${ah.yearly.stemBranch}年，流命在${palaceZh(ah.yearly.palace)}（流年斗君在${ah.flowDouJun}），四化：${ah.yearly.mutagen.map((m) => `${m.star}化${m.mutagen}→${palaceZh(m.palace)}`).join('、')}`,
      ];
      if (ah.age) ahLines.push(`小限：在${palaceZh(ah.age.palace)}（${ah.age.stemBranch}）`);
      if (ah.monthly) ahLines.push(`流月：${ah.monthly.stemBranch}月，在${palaceZh(ah.monthly.palace)}，四化：${ah.monthly.mutagen.map((m) => `${m.star}化${m.mutagen}→${palaceZh(m.palace)}`).join('、')}`);
      if (ah.daily) ahLines.push(`流日：${ah.daily.stemBranch}日，在${palaceZh(ah.daily.palace)}`);
      if (ah.hourly) ahLines.push(`流時：${ah.hourly.stemBranch}（${ah.hourly.timeName}），在${palaceZh(ah.hourly.palace)}`);
      if (ah.mutagenStack && ah.mutagenStack.length) {
        ahLines.push(`多層四化疊聚宮位：${ah.mutagenStack.map((s) => `${palaceZh(s.palaceName)}【${s.tag}】(${s.items.map((x) => `${x.layer}${x.star}化${x.mutagen}`).join('＋')})`).join('；')}`);
      }
      sections.push({ heading: '目前點選的多層運限疊盤', lines: ahLines });
    }
  }

  // 跨體系合參：併入經 golden 驗證的天文節氣八字四柱、十神、五行傾向與大運
  if (isCross) {
    const bp = bazi.pillars; const an = bazi.analysis;
    const pRows = ['year', 'month', 'day', 'hour'].map((k, idx) => {
      const p = bp[k]; const tg = an.tenGods[k];
      return [['年柱', '月柱', '日柱', '時柱'][idx], p ? p.ganName + p.zhiName : '—', tg ? tg.ganGod : '—', tg ? tg.hiddenGods.map((x) => `${x.gan}(${x.god})`).join('、') : '—', p ? p.nayin : '—'];
    });
    sections.push({
      heading: '八字節氣四柱與大運（與紫微同一份出生時間精算）',
      lines: [
        `節氣四柱：${bazi.solarStr}${bazi.pillarsDiffer ? `（非節氣農曆四柱為 ${bazi.nonJieqiStr}）` : ''}`,
        `日主：${an.dayGanName}（${an.dayWuxing}）；五行分布：${Object.entries(an.wuxing.percent).map(([w, pct]) => `${w} ${pct}%`).join('、')}；強弱傾向：${an.strength.tendency}`,
        `起運：出生後 ${bazi.luck.years}年 ${bazi.luck.months}月 ${bazi.luck.days}天（${bazi.luck.forward ? '順排' : '逆排'}）`,
        `八步大運：${bazi.luck.steps.map((s) => `${s.gzName}[${s.tenGod}]${hidePersonal ? '' : `(${s.nominalAge}歲/${s.startYear})`}`).join(' → ')}`,
      ],
      table: { head: ['柱別', '干支', '天干十神', '地支藏干（十神）', '納音'], rows: pRows },
    });
  }

  const edge = trueSolar || chart.input.minute == null ? 99 : minutesToTimeBoundary(chart.input.hour, chart.input.minute);
  const role = isCross
    ? '看過上千張盤、同時精通紫微斗數（三合＋飛星）與子平八字的資深老師'
    : (isPro ? '看過上千張盤、同時精通三合星曜格局與北派宮干飛星自化的資深紫微斗數老師' : undefined);
  const lens = isCross
    ? '請把紫微斗數（三方四正、星曜亮度、宮干飛化、自化與運限疊盤）和八字（日主、十神、五行流轉與大運）交叉對照，指出兩邊互相印證和互補的地方。'
    : (isPro
      ? '請結合三合星曜亮度、四組十二神、來因宮、宮干飛化、離心與向心自化，以及多層運限疊盤一起判讀；講清楚先看結構再看引動的層次。'
      : '看盤的方法由你決定，三方四正、宮干飛化、把本命和大限流年疊起來看都可以。');

  return {
    system: isCross ? '紫微斗數 × 八字合參' : '紫微斗數',
    teacher: '紫微斗數老師',
    ...(role ? { role } : {}),
    basis: isCross ? '紫微的哪幾顆星、宮位飛化或自化，以及八字的哪個十神與大運' : '哪幾顆星、哪個宮位、哪一條飛化或哪一年的流年',
    lens,
    title: `${name && !hidePersonal ? name + '的' : '我的'}${isCross ? '紫微斗數與八字命盤' : '紫微斗數命盤'}`,
    source: `排盤：swanky.github.io/ziwei/，${ruleLabel}`,
    name: hidePersonal ? '' : name,
    person: name && !hidePersonal ? [`請叫我${name}`] : [],
    sections,
    outlook: outlookOf(chart, day, hidePersonal),
    caveats: edge <= 15 ? [`出生時間離時辰交界只有 ${edge} 分鐘，記錄差一點就會是另一張盤。如果你說的個性不像我，請提醒我用隔壁的時辰再排一次。`] : [],
  };
}

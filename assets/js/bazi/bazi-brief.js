// bazi-brief.js — 八字命盤 → 「給 AI 的完整提問」資料（交給 core-ai-brief.buildAiBrief）。純函式。
import { tenGod } from './bazi-shishen.js';
import { ZHI_HIDDEN, GAN } from './bazi-ganzhi.js';
import { baziOutlook } from './bazi-outlook.js';
import { todayStr } from '../core/core-ai-brief.js';

const PILLAR_ZH = { year: '年柱', month: '月柱', day: '日柱', hour: '時柱' };
const pad = (n) => String(n).padStart(2, '0');
const ym = (s) => `${+s.slice(0, 4)} 年 ${+s.slice(5)} 月`;

function outlookOf(chart, analysis, inp, today, hide) {
  const o = baziOutlook(chart, { today, birthDay: `${inp.y}-${pad(inp.mo)}-${pad(inp.d)}` }); const me = analysis.dayGan;
  const step = (s) => `${s.ganName}${s.zhiName}（天干${tenGod(me, s.gan)}；地支藏${ZHI_HIDDEN[s.zhi].map((h) => GAN[h] + tenGod(me, h)).join('、')}）`;
  const years = o.years.map((y) => {
    const luck = y.next ? `大運：約 ${ym(y.next.month)}從${y.luck ? step(y.luck) : '起運前'}換到${step(y.next)}` : y.luck ? `大運：${step(y.luck)}` : y.early ? '還沒起運' : '已經走過上面列的十步大運';
    return {
      year: y.year,
      title: `${y.year} ${y.ganzhi}年（${y.from} ${y.at} 立春～${y.to}）${y.flags.length ? `【${y.flags.join('；')}】` : ''}`,
      lines: [
        `流年天干${y.ganzhi[0]}是${y.god}；地支${y.ganzhi[1]}藏${y.hidden.map((h) => `${h.gan}（${h.god}）`).join('、')}`, luck,
        `和四柱的關係：${y.links.join('；') || '沒有直接的沖、合、刑、害'}${y.groups.length ? `；${y.groups.join('、')}` : ''}`,
      ],
      short: `${y.ganzhi}年（${y.from.slice(5).replace('-', '/')} 起），天干${y.god}、地支主氣${y.hidden[0].god}；大運${y.next ? `約 ${ym(y.next.month)}換成${y.next.ganName}${y.next.zhiName}` : y.luck ? y.luck.ganName + y.luck.zhiName : y.early ? '還沒起' : '十步都走完了'}${[...y.links, ...y.groups].length ? `；${[...y.links, ...y.groups].join('、')}` : ''}${y.flags.filter((f) => !f.includes('大運')).map((f) => `；${f}`).join('')}`,
    };
  });
  const change = o.years.some((y) => y.next); const early = o.years.every((y) => y.early); const later = o.steps.find((s) => s.from > Date.parse(o.years[o.years.length - 1].to)); const when = later && new Date(later.from).getUTCFullYear();
  const turns = change || !later ? [] : early ? [hide ? '這幾年都還沒起運' : `這幾年都還沒起運；第一步大運約從 ${when} 年開始，是${step(later)}`] : [hide ? '這幾年都在同一步大運裡，沒有換運' : `這幾年都在同一步大運裡；下一次換大運約在 ${when} 年，換成${step(later)}`];
  return { ...o, rule: '八字從立春那一刻換年，都是台灣時間', years, turns };
}

// inp: { y, mo, d, h, mi, timeUnknown, city:{zh}, gender, trueSolarTime, name }
export function baziBriefData(chart, analysis, inp, { hidePersonal = false, today } = {}) {
  const P = chart.pillars; const T = analysis.tenGods; const st = analysis.strength; const zh = inp.gender === 'female' ? '女' : '男';
  const basic = [hidePersonal ? `${zh}（生日已隱去）` : `國曆 ${inp.y}-${pad(inp.mo)}-${pad(inp.d)}${inp.timeUnknown ? '（時辰不確定）' : ` ${pad(inp.h)}:${pad(inp.mi)} `}出生${inp.city ? `，${inp.city.zh}` : ''}，${zh}${inp.trueSolarTime ? '；已換算真太陽時' : ''}`];
  basic.push(`日主${analysis.dayGanName}（${analysis.dayWuxing}）；出生在${chart.meta.jieName}之後，月令${P.month.zhiName}（${P.month.zhiWuxing}）`);
  const rows = ['year', 'month', 'day', 'hour'].map((k) => {
    const p = P[k]; if (!p) return [PILLAR_ZH[k], '（時辰不確定）', '', '', '']; const t = T[k];
    return [PILLAR_ZH[k], p.ganName + p.zhiName, t.ganGod, t.hiddenGods.map((h) => `${h.gan}（${h.god}）`).join('、'), p.nayin || ''];
  });
  const pct = analysis.wuxing.percent; const wx = Object.keys(pct).map((k) => `${k} ${Math.round(pct[k])}%`).join('、');
  const tg = Object.entries(analysis.tenGodCount).filter(([, n]) => n > 0).map(([g, n]) => `${g}×${n}`).join('、');
  const luck = chart.luck;
  return {
    system: '八字', teacher: '八字老師', basis: '哪幾個干支、哪個十神、哪步大運或哪年流年', lens: '看盤的方法由你決定，強弱、格局、調候、歲運沖合都可以用；判斷出什麼對我有利之後，請翻成生活裡的話，例如適合什麼環境、跟什麼樣的人合作。',
    title: `${inp.name && !hidePersonal ? inp.name + '的' : '我的'}八字命盤`,
    source: '排盤：swanky.github.io/bazi/，節氣以太陽黃經計算',
    name: (!hidePersonal && inp.name) || '', person: inp.name && !hidePersonal ? [`請叫我${inp.name}`] : [],
    sections: [
      { heading: '命盤（排盤：swanky.github.io/bazi/，節氣以太陽黃經計算）', lines: basic },
      { heading: '四柱', table: { head: ['柱', '干支', '天干十神', '地支藏干（十神）', '納音'], rows } },
      { heading: '五行與強弱', lines: [
        `五行比例（天干算 1，藏干依本氣、中氣、餘氣算 1、0.5、0.3）：${wx}`, `十神出現次數：${tg || '—'}`,
        `日主強弱粗估：${st.tendency}（同類加生我的五行占 ${st.support}%）。這只是用比例估的，請你自己重新判斷。`,
      ] },
      { heading: '大運（每十年）', lines: [`${luck.forward ? '順排' : '逆排'}${luck.startAge ? `，約 ${luck.startAge.years} 歲${luck.startAge.months ? ` ${luck.startAge.months} 個月` : ''}起運` : ''}：${luck.steps.map((s) => `${s.startAge} 歲 ${s.ganName}${s.zhiName}（${tenGod(analysis.dayGan, s.gan)}）`).join('、')}`] },
    ],
    outlook: outlookOf(chart, analysis, inp, today || todayStr(), hidePersonal),
    caveats: inp.timeUnknown ? ['時辰不確定，所以沒有時柱；跟子女、晚年有關的地方請說得保留一點，並告訴我哪些說法會因為時辰改變。']
      : (inp.h === 23 || inp.h === 0) ? ['出生在 23:00～01:00，換日的算法各派不同；如果你說的個性不像我，請提醒我用另一種算法再排一次。'] : [],
  };
}

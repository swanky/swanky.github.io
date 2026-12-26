// hd-brief.js — 人類圖 → 「給 AI 的完整提問」資料（交給 core-ai-brief.buildAiBrief）。純函式。
import { CENTERS } from './hd-data-centers.js';
import { GATES } from './hd-data-gates.js';
import { TYPES, AUTHORITIES, PROFILES, DEFINITIONS, CROSS_ANGLES, PLANETS } from './hd-data-texts.js';
import { CHANNELS } from './hd-data-channels.js';
import { hdOutlook } from './hd-outlook.js';
import { todayStr } from '../core/core-ai-brief.js';

const pad = (n) => String(n).padStart(2, '0');
const centerZh = (id) => (CENTERS[id] ? CENTERS[id].nameZh : id);
const gateStr = (g) => `${g}${GATES[g] ? `（${GATES[g].keyword}）` : ''}`;

function outlookOf(chart, today) {
  const o = hdOutlook(chart, today);
  const years = o.years.map((y) => {
    const ch = y.channels.map((c) => `${c.id} ${c.nameZh}（${c.when}，共約 ${c.days} 天${c.opens.length ? `，接通平常未定義的${c.opens.map(centerZh).join('、')}` : ''}）`); const more = y.channels.slice(3);
    return {
      year: y.year, title: `${y.year} 年${y.cycles.length ? `【${y.cycles.join('；')}】` : ''}`,
      lines: [`暫時接通的通道（由久到短）：${ch.join('；') || '沒有持續夠久的'}`, `平常未定義、這一年有一段時間被接通的中心：${y.opens.map(centerZh).join('、') || '沒有'}`],
      short: `${y.channels.length ? `暫時接通最久的是 ${y.channels.slice(0, 3).map((c) => `${c.id} ${c.nameZh}（${c.when}）`).join('、')}${more.length ? `，其餘 ${more.map((c) => c.id).join('、')}` : ''}` : '沒有明顯接通的通道'}${y.opens.length ? `；跟著接通的未定義中心：${y.opens.map(centerZh).join('、')}` : ''}${y.cycles.length ? `；${y.cycles.join('、')}` : ''}`,
    };
  });
  return { ...o, rule: '人類圖沒有流年，這裡看慢行星走到的閘門讓哪些通道暫時接通；長期的我還是以上面的本命圖為準', years };
}

// 出生時間不確定（或有前後誤差）時，把幾個時刻各排一次的結果攤開來：哪些都一樣、哪些會變
function compareTimes(st) {
  if (!st || (st.type.stable && st.authority.stable && st.profile.stable && st.definition.stable && st.channels.stable)) return null;
  const pick = (zh, s, name) => `${zh}：${s.stable ? `都是${name(s.values[0])}` : `可能是${s.values.map(name).join('，或')}`}`;
  const split = (zh, s, name) => { const all = [...new Set(s.values.flat())]; const both = all.filter((x) => s.values.every((v) => v.includes(x))); const some = all.filter((x) => !both.includes(x)); return `${zh}：都有的是${both.map(name).join('、') || '（沒有）'}${some.length ? `；只有某些時刻才有的是${some.map(name).join('、')}` : ''}`; };
  const chan = (id) => { const c = CHANNELS.find((x) => x.id === id); return c ? `${id} ${c.nameZh}` : id; };
  return {
    heading: st.mode === 'day' ? '出生時間不確定：同一天的 0、6、12、18、24 點各排一次' : `出生時間可能差 ${st.uncertaintyMinutes} 分鐘：往前、往後各排一次`,
    lines: [
      pick('類型', st.type, (v) => `${TYPES[v].nameZh}（策略：${TYPES[v].strategy}）`), pick('內在權威', st.authority, (v) => AUTHORITIES[v].nameZh), pick('人生角色', st.profile, (v) => (PROFILES[v] ? PROFILES[v].nameZh : v)),
      pick('定義', st.definition, (v) => DEFINITIONS[v].nameZh), split('有定義的中心', st.definedCenters, centerZh), split('通道', st.channels, chan),
    ],
  };
}

// chart：hd-engine computeChart 的結果；opts.name、opts.cityLabel、opts.timeUnknown、opts.stability（幾個出生時刻的比較）
export function hdBriefData(chart, { name = '', cityLabel = '', timeUnknown = false, stability = null, hidePersonal = false, today } = {}) {
  const i = chart.input; const times = compareTimes(stability); const shaky = !!times && !(stability.type.stable && stability.authority.stable);
  const t = TYPES[chart.type];
  const basic = [];
  if (!hidePersonal) basic.push(`國曆 ${i.year}-${pad(i.month)}-${pad(i.day)}${timeUnknown ? '（時間不確定，以正午計算）' : ` ${pad(i.hour)}:${pad(i.minute)} `}出生${cityLabel ? `，${cityLabel}` : ''}`);
  basic.push(`類型：${t.nameZh}；策略：${t.strategy}；順的時候會感到${t.signature}，不順的時候會感到${t.notSelf}`);
  basic.push(`內在權威：${AUTHORITIES[chart.authority].nameZh}`);
  const prof = PROFILES[chart.profile];
  basic.push(`人生角色：${prof ? prof.nameZh : chart.profile}；定義：${DEFINITIONS[chart.definition].nameZh}`);
  const crossName = chart.incarnationCross && chart.incarnationCross.nameZh;
  const g = chart.crossGates;
  basic.push(`輪迴交叉：${crossName || '—'}${chart.crossAngle ? `；${CROSS_ANGLES[chart.crossAngle]}` : ''}；閘門 ${g.pSun}/${g.pEarth}、${g.dSun}/${g.dEarth}`);

  const centers = [
    `有定義：${chart.definedCenters.map(centerZh).join('、') || '無'}`,
    `未定義：${chart.undefinedCenters.filter((c) => !chart.fullyOpenCenters.includes(c)).map(centerZh).join('、') || '無'}`,
    `完全空白（沒有任何閘門）：${chart.fullyOpenCenters.map(centerZh).join('、') || '無'}`,
  ];
  if (times) basic.push(`以上照${timeUnknown ? '中午 12 點' : '你填的時間'}排；出生時間不同會怎麼變，看下面「${times.heading.split('：')[0]}」那一段`);
  const channels = chart.definedChannels.map((c) => `${c.id} ${c.nameZh}（${c.centers.map(centerZh).join('—')}）`);
  const rows = PLANETS.map((p) => {
    const ps = chart.personality[p.id];
    const ds = chart.design[p.id];
    return [p.nameZh, ps ? `${gateStr(ps.gate)}.${ps.line}` : '—', ds ? `${gateStr(ds.gate)}.${ds.line}` : '—'];
  });

  return {
    system: '人類圖', teacher: '人類圖分析師', basis: '哪個類型或權威、哪個中心、哪條通道或閘門',
    lens: shaky ? '我的類型或內在權威會因為出生時間不同而改變，講到怎麼做決定的時候請分情況說，並各給我一個生活裡認得出來的例子，讓我對照自己是哪一種。'
      : '講到怎麼做決定的時候，請用我的策略和內在權威當主軸，教我在真實場合怎麼用，例如收到邀請的當下該注意什麼、要等多久再回覆。',
    title: `${name && !hidePersonal ? name + '的' : '我的'}人類圖`,
    source: '排盤：swanky.github.io/human-design/，行星位置採高精度天文星曆計算',
    name: hidePersonal ? '' : name, person: name && !hidePersonal ? [`請叫我${name}`] : [],
    sections: [
      { heading: '人類圖（排盤：swanky.github.io/human-design/，行星位置採高精度天文星曆）', lines: basic },
      ...(times ? [times] : []),
      { heading: '九大中心', lines: centers },
      { heading: '有定義的通道', lines: channels.length ? channels : ['沒有完整通道（反映者）'] },
      { heading: '行星閘門與爻（個性＝自己知道的一面，設計＝別人看得到、自己較少察覺的一面；括號是本站的簡短譯名）', table: { head: ['行星', '個性（黑）', '設計（紅）'], rows } },
    ],
    outlook: outlookOf(chart, today || todayStr()),
    caveats: times ? ['出生時間還沒確定。請先講各個時刻都一樣的部分，會變的部分分情況說，並告訴我哪些要等查到時間再確認。行星閘門與今年、未來三年是照一個時刻算的，月亮那一列最容易變。']
      : timeUnknown ? ['出生時間不確定：類型、權威、人生角色可能隨時間改變。請告訴我哪些說法比較靠得住、哪些要等我查到時間再確認。'] : [],
  };
}

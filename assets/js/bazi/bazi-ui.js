// bazi-ui.js — 八字排盤頁面入口（ES module）。
// 流程：出生表單 → computePillarsFromBirth（engine 內解時區）→ analyzeChart → 渲染
//       命式卡（SVG）／摘要／日主小傳／五行解讀／十神表／大運／PNG。沿用防禦式 DOM 寫入。
// 四柱已通過 golden 逐筆複核（2026-11-21），頁面不再標「測試中」；子時換日與夏令時間的流派差異仍在頁面說明。
import { computePillars, computePillarsFromBirth } from './bazi-pillars.js';
import { analyzeChart, tenGod, TEN_GODS } from './bazi-shishen.js';
import { DAY_MASTER, TEN_GOD, WUXING_LEAD, SEASON, STRENGTH, BALANCE, seasonOf } from './bazi-data-texts.js';
import { buildMingCard, exportMingCardPng } from './bazi-svg.js';
import { baziBriefData } from './bazi-brief.js';
import { mountAiBrief } from '../core/core-ai-brief.js';
import { CITIES } from '../core/core-cities.js';
import { isDstWallTime } from '../core/core-timezone.js';
import { inspectBirthTime, compareRuleVariants } from '../core/core-time-rules.js';
import { fillBirthSelects } from '../core/core-form.js';
import { prefillBirth } from '../core/core-prefill.js';
import { $, setHTML, setText, show, on, gtag, esc } from '../core/core-dom.js';

// 目前表單填的內容；首屏的四柱（observatory/bazi-page.js）讀同一份
export function collect() {
  const y = +$('bazi-y').value;
  const mo = +$('bazi-mo').value;
  const d = +$('bazi-d').value;
  const timeUnknown = $('bazi-time-unknown') ? $('bazi-time-unknown').checked : false;
  const h = timeUnknown ? 12 : +$('bazi-h').value;
  const mi = timeUnknown ? 0 : +$('bazi-mi').value;
  const city = CITIES[+$('bazi-city').value];
  const g = document.querySelector('input[name="bazi-gender"]:checked');
  const gender = g ? g.value : ''; // 沒選就是空的，不替訪客預設
  const dayBoundary = $('bazi-day-boundary') ? $('bazi-day-boundary').value : 'zi23';
  const trueSolarTime = $('bazi-true-solar') ? $('bazi-true-solar').checked : false;
  const dstPolicy = $('bazi-dst-policy') ? $('bazi-dst-policy').value : 'wall';
  const name = $('bazi-name') ? $('bazi-name').value.trim() : '';
  return { y, mo, d, h, mi, timeUnknown, city, gender, dayBoundary, trueSolarTime, dstPolicy, name };
}

export function chartOf(inp) {
  if (!inp.timeUnknown && inp.dstPolicy === 'standard') {
    const audit = inspectBirthTime({ y: inp.y, mo: inp.mo, d: inp.d, h: inp.h, mi: inp.mi, city: inp.city }, {
      dstPolicy: 'standard', trueSolar: !!inp.trueSolarTime, dayBoundary: inp.dayBoundary || 'zi23',
    });
    const wb = audit.wallBaseClock;
    const effOff = audit.offsetMin - audit.dstDeltaMin;
    return computePillars({
      y: wb.y, mo: wb.mo, d: wb.d, h: wb.h, mi: wb.mi, utcMs: audit.utcMs,
      gender: inp.gender, withTime: true, dayBoundary: inp.dayBoundary || 'zi23',
      trueSolarTime: !!inp.trueSolarTime, lon: inp.city.lon, tzOffsetMin: effOff,
    });
  }
  return computePillarsFromBirth({
    year: inp.y, month: inp.mo, day: inp.d, hour: inp.h, minute: inp.mi, tz: inp.city.tz,
    gender: inp.gender, noTime: inp.timeUnknown, dayBoundary: inp.dayBoundary,
    trueSolarTime: inp.trueSolarTime, lon: inp.city.lon,
  });
}

let lastCard = null; // {svg,w,h}
let lastPayload = null;
let last = null; // { chart, analysis, inp }
let brief = null;

function doCompute() {
  show('bazi-error', false);
  const inp = collect();
  if (!inp.city) { setText('bazi-error', '請選擇出生城市。'); show('bazi-error', true); return; }
  if (!inp.gender) { setText('bazi-error', '請選擇性別：大運往前排還是往後排，要看性別。'); show('bazi-error', true); return; }
  let chart;
  try {
    chart = chartOf(inp);
  } catch (e) {
    setText('bazi-error', String(e && e.code || '').startsWith('TZ')
      ? '時區換算失敗，請確認出生日期與城市。'
      : '排盤失敗，請確認出生資料（支援 1900–2100）。');
    show('bazi-error', true);
    return;
  }

  const analysis = analyzeChart(chart.pillars);
  render(chart, analysis, inp);
  gtag('event', 'bazi_compute', { timeUnknown: inp.timeUnknown, trueSolar: inp.trueSolarTime });
  const res = $('bazi-result');
  if (res && res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function render(chart, analysis, inp) {
  const P = chart.pillars;
  const gzName = (p) => p ? p.ganName + p.zhiName : '—';
  const monthZhi = P.month.zhi;
  const season = seasonOf(monthZhi);

  // 出生字幕
  const dateLabel = `${inp.y}/${String(inp.mo).padStart(2, '0')}/${String(inp.d).padStart(2, '0')}`;
  const timeLabel = inp.timeUnknown ? '時辰未知' : `${String(inp.h).padStart(2, '0')}:${String(inp.mi).padStart(2, '0')}`;
  const meta = { name: inp.name, dateLabel, timeLabel, placeLabel: inp.city.zh };

  // 命式卡（SVG，同時作頁面主視覺與 PNG 匯出來源）
  lastCard = buildMingCard(chart, analysis, meta);
  setHTML('bazi-mingpan', lastCard.svg);
  lastPayload = {
    tool: 'bazi', v: 1, name: inp.name, date: dateLabel, time: inp.timeUnknown ? '' : timeLabel,
    place: inp.city.zh, dayMaster: analysis.dayGanName,
    pillars: { year: gzName(P.year), month: gzName(P.month), day: gzName(P.day), hour: P.hour ? gzName(P.hour) : '' },
  };

  // 摘要
  const st = analysis.strength;
  setHTML('bazi-summary', `
    <div class="bazi-sum-item"><span>日主</span><b>${esc(analysis.dayGanName)}（${esc(analysis.dayWuxing)}）</b></div>
    <div class="bazi-sum-item"><span>月令</span><b>${esc(season)}・${esc(chart.meta.jieName)}</b></div>
    <div class="bazi-sum-item"><span>強弱傾向</span><b>${esc(st.tendency)}</b></div>
    <div class="bazi-sum-item"><span>日柱納音</span><b>${esc(P.day.nayin)}</b></div>`);

  // 日主小傳
  setHTML('bazi-daymaster', `<h3>日主・${esc(analysis.dayGanName)}${esc(analysis.dayWuxing)}</h3><p>${esc(DAY_MASTER[analysis.dayGanName] || '')}</p>`);

  // 五行解讀（最旺主導＋均衡＋強弱＋季節）
  const lead = Object.keys(analysis.wuxing.percent).sort((a, b) => analysis.wuxing.percent[b] - analysis.wuxing.percent[a])[0];
  const maxPct = analysis.wuxing.percent[lead];
  const balance = maxPct >= 40 ? BALANCE.concentrated : BALANCE.even;
  setHTML('bazi-wuxing-read', [
    WUXING_LEAD[lead], balance, STRENGTH[st.tendency], SEASON[season],
  ].map((t) => `<p>${esc(t)}</p>`).join('') + `<p class="bazi-note">${esc(st.note)}</p>`);

  // 十神分布表（只列出現者）＋職場白話
  const rows = TEN_GODS.filter((g) => analysis.tenGodCount[g] > 0).map((g) =>
    `<tr><td class="bazi-tg-name">${g}<span>×${analysis.tenGodCount[g]}</span></td><td>${esc(TEN_GOD[g])}</td></tr>`).join('');
  setHTML('bazi-shishen', `<table class="bazi-tg-table"><tbody>${rows}</tbody></table>`);

  // 大運時間軸
  const luck = chart.luck;
  const dir = luck.forward ? '順排' : '逆排';
  let luckHead = `排法：${dir}`;
  if (luck.startAge) luckHead += `　·　約 ${luck.startAge.years} 歲${luck.startAge.months ? ' ' + luck.startAge.months + ' 個月' : ''} 起運`;
  const steps = luck.steps.map((s) => {
    const god = tenGod(analysis.dayGan, s.gan);
    return `<div class="bazi-luck-card"><span class="bazi-luck-age">${s.startAge} 歲</span><b class="bazi-luck-gz">${esc(s.ganName)}${esc(s.zhiName)}</b><span class="bazi-luck-god">${esc(god)}</span></div>`;
  }).join('');
  setHTML('bazi-luck', `<p class="bazi-luck-head">${luckHead}</p><div class="bazi-luck-track">${steps}</div>`);

  // 夏令時間提醒：本頁用你填的時鐘時間排時柱；八字傳統用標準時間，夏令期間時鐘快一小時
  const dst = !inp.timeUnknown && isDstWallTime(inp.y, inp.mo, inp.d, inp.h, inp.mi, inp.city.tz);
  setHTML('bazi-dst', dst ? `<b>你出生的時間，${esc(inp.city.zh)}正在實施夏令時間</b>（時鐘比標準時間快一小時）。八字傳統上用標準時間排時柱，建議在下方比較「夏令時撥回標準時」的差異，或在進階選項切換規則重排。` : '');
  show('bazi-dst', dst);

  // 歷史時區與四種排盤規則差異比較（使用共用 core-time-rules.js，不重複撰寫演算邏輯）
  const rulesPanel = $('bazi-rules-panel');
  if (rulesPanel && !inp.timeUnknown && inp.city) {
    try {
      const audit = inspectBirthTime({ y: inp.y, mo: inp.mo, d: inp.d, h: inp.h, mi: inp.mi, city: inp.city }, {
        dstPolicy: inp.dstPolicy || 'wall', trueSolar: !!inp.trueSolarTime, dayBoundary: inp.dayBoundary || 'zi23',
      });
      const diff = compareRuleVariants((tr) => {
        const c = chartOf({
          ...inp, dayBoundary: tr.dayBoundary, trueSolarTime: tr.trueSolar, dstPolicy: tr.dstPolicy,
        });
        const an = analyzeChart(c.pillars);
        return {
          fields: [
            { key: 'y', label: '年柱', value: gzName(c.pillars.year) },
            { key: 'm', label: '月柱', value: gzName(c.pillars.month) },
            { key: 'd', label: '日柱', value: gzName(c.pillars.day) },
            { key: 'h', label: '時柱', value: gzName(c.pillars.hour) },
            { key: 'st', label: '強弱傾向', value: `${an.dayGanName}${an.dayWuxing}・${an.strength.tendency}` },
          ],
        };
      });
      const autoOpen = diff.anyChanged || audit.isDst || audit.isLateZi || audit.boundaryDistMin <= 15;
      const statusPill = diff.anyChanged
        ? `<span class="bazi-rd-pill is-warn">有 ${diff.changedCount} 項會隨規則變動</span>`
        : '<span class="bazi-rd-pill is-ok">四種規則四柱完全一致</span>';
      const rowsHtml = diff.rows.map((row) => `<tr class="${row.changed ? 'is-diff' : ''}"><th>${esc(row.label)}</th>${row.values.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('');
      const noticesHtml = audit.notices.length ? `<ul class="bazi-rd-notes">${audit.notices.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '';
      setHTML('bazi-rules-diff', `
        <p class="bazi-rd-meta"><span>目前基準：<b>${esc(audit.summaryLine)}</b>（歷史時區 ${esc(audit.tzId)}，真太陽時參考 ${esc(audit.trueSolarStr)}）</span> ${statusPill}</p>
        ${noticesHtml}
        <details class="bazi-rd-det"${autoOpen ? ' open' : ''}>
          <summary>展開比較：通行標準 vs 真太陽時 vs 晚子時歸當日 vs 夏令時撥回標準時</summary>
          <div class="bazi-rd-scroll"><table class="bazi-rd-table"><thead><tr><th>項目</th>${diff.variants.map((v) => `<th>${esc(v.label)}</th>`).join('')}</tr></thead><tbody>${rowsHtml}</tbody></table></div>
          <p class="bazi-note">想把這組時間邊界差異同步對照到人類圖、星座與紫微斗數？<a href="/explore/compare/">前往四套地圖跨體系對照工作台 →</a></p>
        </details>`);
      show('bazi-rules-panel', true);
    } catch {
      show('bazi-rules-panel', false);
    }
  } else if (rulesPanel) {
    show('bazi-rules-panel', false);
  }

  show('bazi-result', true);
  show('bazi-beta-note', true);
  last = { chart, analysis, inp };
  if (!brief) {
    brief = mountAiBrief($('bazi-brief'), {
      gaTool: 'bazi',
      system: '八字',
      getData: ({ hidePersonal, today }) => (last ? baziBriefData(last.chart, last.analysis, last.inp, { hidePersonal, today }) : null),
      getAge: () => {
        if (!last) return null;
        const n = new Date(); const i = last.inp;
        return n.getFullYear() - i.y - ((n.getMonth() + 1 < i.mo || (n.getMonth() + 1 === i.mo && n.getDate() < i.d)) ? 1 : 0);
      },
      getKey: () => (last ? [last.inp.y, last.inp.mo, last.inp.d, last.inp.gender].join('-') : ''),
    });
  } else brief.refresh();
}

function doDownload() {
  if (!lastCard) return;
  const namePart = (lastPayload && lastPayload.name) ? '-' + lastPayload.name : '';
  exportMingCardPng(lastCard, { filename: `bazi-mingpan${namePart}.png`, payload: lastPayload });
  gtag('event', 'bazi_download');
}

function init() {
  fillBirthSelects('bazi'); // 八字只需時區與經度，不過濾無座標城市
  if ($('bazi-y')) $('bazi-y').value = 1990;
  on('bazi-compute', 'click', doCompute);
  on('bazi-download', 'click', doDownload);
  // 只把時、分變成不能選；整列藏掉的話，勾選框也跟著不見，就沒辦法取消
  on('bazi-time-unknown', 'change', () => { $('bazi-h').disabled = $('bazi-mi').disabled = $('bazi-time-unknown').checked; });
  prefillBirth('bazi');
  show('bazi-result', false);
  show('bazi-error', false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}

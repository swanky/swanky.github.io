// ziwei-panels.js — 紫微斗數檢視面板、運限時間軸、流派設定、命例簿與研究工作台的 HTML 渲染器（純字串，無直接 DOM 副作用）。
import { sanFangSiZheng, soulPalace, TIME_NAMES } from './ziwei-engine.js';
import {
  SCHOOL_PRESETS, MUTAGEN_VARIANTS, SIHUA_PALETTES,
  fullMutagenTable, describeRules, STEMS,
} from './ziwei-rules.js';
import {
  MAJOR_TEXT, MINOR_TEXT, ADJECTIVE_TEXT, PALACE_TEXT, MUTAGEN_TEXT,
  BRIGHTNESS_TEXT, EMPTY_PALACE_TEXT, SELF_HUA_TEXT, TWELVE_GODS_INFO,
  PATTERN_TEXT, STAR_META, HOROSCOPE_LAYER_TEXT,
} from './ziwei-texts.js';

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const gong = (n) => (String(n || '').endsWith('宮') ? n : `${n}宮`);

const WUXING_CLS = { 木: 'wx-wood', 火: 'wx-fire', 土: 'wx-earth', 金: 'wx-metal', 水: 'wx-water' };
const LUNAR_MONTHS_ZH = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '臘月'];

// ---- 1. 右側檢視器：四頁籤（宮位詳解／宮干飛化／運限疊盤／八字合參）----
function starCardHtml(st, palette, isPro) {
  const t = MAJOR_TEXT[st.name];
  const meta = STAR_META[st.name];
  const brightLabel = st.brightness === '不' ? '不得' : st.brightness;
  const bright = st.brightness ? `<span class="zw-bright">${esc(brightLabel)}・${esc(BRIGHTNESS_TEXT[st.brightness] || '')}</span>` : '';
  const mut = st.mutagen ? `<span class="zw-mut" style="background:${palette[st.mutagen]}">生年化${esc(st.mutagen)}</span>` : '';
  const metaTag = isPro && meta ? `<span class="zw-meta">${esc(meta.wuxing)}・${esc(meta.group)}</span>` : '';
  return `<div class="zw-star"><div class="zw-star-head"><b>${esc(st.name)}</b>${bright}${mut}${metaTag}${t ? `<span class="zw-key">${esc(t.key)}</span>` : ''}</div>`
    + (t ? `<p>${esc(t.text)}</p>` : '')
    + (st.mutagen ? `<p class="zw-mut-text">${esc(MUTAGEN_TEXT[st.mutagen].label)}：${esc(MUTAGEN_TEXT[st.mutagen].text)}</p>` : '')
    + '</div>';
}

function renderPalaceDetailTab(chart, { selected, mode, palette }) {
  const P = chart.palaces;
  const p = P[selected];
  const sf = sanFangSiZheng(selected);
  const opp = P[sf.opposite];
  const isPro = mode !== 'basic';

  const badges = [
    p.isSoul ? '<span class="zwd__badge is-soul">本命命宮</span>' : '',
    p.isBody ? '<span class="zwd__badge is-body">身宮</span>' : '',
    p.isOriginal ? '<span class="zwd__badge is-orig">來因宮</span>' : '',
  ].filter(Boolean).join('');

  const majors = p.major.length
    ? p.major.map((s) => starCardHtml(s, palette, isPro)).join('')
    : `<p class="zw-empty">${esc(EMPTY_PALACE_TEXT)}對宮是<b>${esc(gong(opp.name))}</b>（${esc(opp.major.map((s) => s.name).join('、') || '也是空宮')}）。</p>${opp.major.map((s) => starCardHtml(s, palette, isPro)).join('')}`;

  // 輔星：入門模式簡明條列；專業／研究模式帶分類與白話
  let minorsHtml = '';
  if (p.minor.length) {
    if (!isPro) {
      minorsHtml = `<p class="zw-minor"><span>輔星：</span>${p.minor.map((m) => `<span${m.mutagen ? ` style="color:${palette[m.mutagen]};font-weight:700"` : ''}>${esc(m.name)}${m.brightness ? `（${esc(m.brightness)}）` : ''}${m.mutagen ? '化' + esc(m.mutagen) : ''}</span>`).join('、')}</p>`;
    } else {
      minorsHtml = `<div class="zwd__sec"><h4>輔星與煞星（${p.minor.length} 顆）</h4><ul class="zwd__starlist">${p.minor.map((m) => {
        const mt = MINOR_TEXT[m.name];
        const br = m.brightness ? `<em class="zwd__br">${esc(m.brightness)}</em>` : '';
        const mut = m.mutagen ? `<span class="zw-mut is-sm" style="background:${palette[m.mutagen]}">化${esc(m.mutagen)}</span>` : '';
        return `<li><div class="zwd__sl-h"><b>${esc(m.name)}</b>${br}${mut}${mt ? `<span class="zwd__kind">${esc(mt.kind)}・${esc(mt.key)}</span>` : ''}</div>${mt ? `<p>${esc(mt.text)}</p>` : ''}</li>`;
      }).join('')}</ul></div>`;
    }
  }

  // 雜曜（專業／研究模式顯示完整清單＋白話）
  let adjHtml = '';
  if (isPro && p.adjective && p.adjective.length) {
    adjHtml = `<div class="zwd__sec"><h4>雜曜（${p.adjective.length} 顆）</h4><dl class="zwd__adjlist">${p.adjective.map((nm) => `<div><dt>${esc(nm)}</dt><dd>${esc(ADJECTIVE_TEXT[nm] || '輔助觀察本宮細部氣氛。')}</dd></div>`).join('')}</dl></div>`;
  }

  // 四組十二神（專業／研究模式）
  let godsHtml = '';
  if (isPro) {
    const gRow = (key, val) => {
      const info = TWELVE_GODS_INFO[key];
      const meaning = (info && info.items && info.items[val]) || '';
      return `<div><dt>${esc(info.title.replace('十二神', ''))}</dt><dd><b>${esc(val || '—')}</b>${meaning ? `<span>${esc(meaning)}</span>` : ''}</dd></div>`;
    };
    godsHtml = `<div class="zwd__sec"><h4>四組十二神</h4><dl class="zwd__gods">${gRow('changsheng12', p.changsheng12)}${gRow('boshi12', p.boshi12)}${gRow('jiangqian12', p.jiangqian12)}${gRow('suiqian12', p.suiqian12)}</dl></div>`;
  }

  // 自化白話（本宮有離心或向心自化時顯示）
  let selfHuaHtml = '';
  if (isPro && p.selfHua && (p.selfHua.outward.length || p.selfHua.inward.length)) {
    const items = [
      ...p.selfHua.outward.map((o) => `<li><span class="zw-mut is-sm" style="background:${palette[o.mutagen]}">離心自化${esc(o.mutagen)}</span><b>${esc(o.star)}</b><p>${esc(SELF_HUA_TEXT.outward[o.mutagen])}</p></li>`),
      ...p.selfHua.inward.map((w) => `<li><span class="zw-mut is-sm is-outline" style="border-color:${palette[w.mutagen]};color:${palette[w.mutagen]}">向心自化${esc(w.mutagen)}</span><b>${esc(w.star)}</b>（對宮 ${esc(gong(w.targetPalaceName))}）<p>${esc(SELF_HUA_TEXT.inward[w.mutagen])}</p></li>`),
    ];
    selfHuaHtml = `<div class="zwd__sec"><h4>本宮自化</h4><ul class="zwd__shlist">${items.join('')}</ul></div>`;
  }

  // 三方四正星曜總覽（點擊可直接切換到對宮或三合宮）
  const sfCards = [
    { role: '對宮', pal: opp },
    { role: '三合', pal: P[sf.trineA] },
    { role: '三合', pal: P[sf.trineB] },
  ].map(({ role, pal }) => `<button type="button" class="zwd__sfbtn" data-jump="${pal.index}"><span>${role}</span><b>${esc(pal.name)}</b><small>${esc(pal.major.map((s) => s.name).join('、') || '空宮')}</small></button>`).join('');

  return `<div class="zw-detail-head">`
    + `<div class="zwd__title"><h3>${esc(gong(p.name))}<small>${esc(p.stem + p.branch)}${p.direction ? `・${esc(p.direction)}` : ''}${p.decadal ? `・大限 ${p.decadal[0]}–${p.decadal[1]} 歲` : ''}</small></h3>${badges ? `<div class="zwd__badges">${badges}</div>` : ''}</div>`
    + `<p>${esc(PALACE_TEXT[p.name] || PALACE_TEXT[p.canonicalName] || '')}</p>`
    + '</div>'
    + majors + minorsHtml + selfHuaHtml + godsHtml + adjHtml
    + `<div class="zwd__sec"><h4>三方四正連動</h4><div class="zwd__sfgrid">${sfCards}</div><p class="zw-hint">點上方任一宮位卡片，或直接點左側命盤，可以立刻切換檢視。</p></div>`;
}

function renderFlyingTab(chart, { selected, palette }) {
  const P = chart.palaces;
  const p = P[selected];
  if (!p || !p.flying) return '<p>尚無宮干飛化資料。</p>';

  const outRows = p.flying.targets.map((t) => {
    const tag = t.isSelf ? '<span class="zwd__ftag is-self">離心自化</span>'
      : t.isOpposite ? '<span class="zwd__ftag is-opp">向心自化（入對宮）</span>' : '';
    const birthNote = t.hitsBirthMutagen ? `<span class="zwd__ftag is-birth">逢生年化${esc(t.hitsBirthMutagen)}</span>` : '';
    const clashNote = t.mutagen === '忌' && t.oppositeOfTargetIndex >= 0
      ? `<small class="zwd__clash">同時沖對宮：<b>${esc(gong(t.oppositeOfTargetName))}</b></small>` : '';
    return `<li class="zwd__frow">`
      + `<span class="zw-mut" style="background:${palette[t.mutagen]}">化${esc(t.mutagen)}</span>`
      + `<div class="zwd__fbody"><b>${esc(t.star)}</b> → <button type="button" class="zwd__link" data-jump="${t.palaceIndex}">${esc(t.stem + t.branch)} ${esc(gong(t.palaceName))}</button> ${tag}${birthNote}${clashNote}</div>`
      + '</li>';
  }).join('');

  const incoming = (p.incoming || []).filter((x) => !x.isSelf);
  const inRows = incoming.length
    ? incoming.map((x) => `<li><button type="button" class="zwd__link" data-jump="${x.fromIndex}">${esc(x.fromStemBranch)} ${esc(gong(x.fromName))}</button> 飛 <span class="zw-mut is-sm" style="background:${palette[x.mutagen]}">${esc(x.mutagen)}</span> 入 <b>${esc(x.star)}</b>${x.isOpposite ? '（對宮向心）' : ''}</li>`).join('')
    : '<li class="zwd__empty">其他十一宮沒有宮干飛化落入本宮的星曜。</li>';

  return `<div class="zw-detail-head">`
    + `<h3>${esc(p.stem + p.branch)} ${esc(gong(p.name))}・宮干飛化</h3>`
    + `<p>以本宮天干「<b>${esc(p.stem)}</b>」起四化，看這一宮的能量流向哪四個宮位，以及哪些宮位把四化飛進這裡。</p>`
    + '</div>'
    + `<div class="zwd__sec"><h4>飛出四化（${esc(p.stem)}干）</h4><ul class="zwd__flist">${outRows}</ul></div>`
    + `<div class="zwd__sec"><h4>他宮飛入本宮（${incoming.length} 筆）</h4><ul class="zwd__inlist">${inRows}</ul></div>`
    + (p.isOriginal ? '<p class="zwd__orig-note"><b>來因宮提示：</b>本宮天干與生年天干相同，在飛星體系中常把此宮視為生年四化能量的源頭，可特別對照生年祿權科忌落宮。</p>' : '')
    + '<p class="zw-hint">把上方檢視鏡頭切成「飛星」，盤上會同步畫出這四條飛化射線。</p>';
}

function renderHoroscopeTab(chart, { selected, horoscope, palette }) {
  const h = horoscope || chart.horoscope;
  if (!h) return '<p>尚未計算運限資料。</p>';
  const P = chart.palaces;
  const p = P[selected];

  // 本宮在各運限層分別扮演什麼宮位（疊宮讀法）
  const layersHere = [
    { key: 'origin', label: '本命', pal: p.name },
    { key: 'decadal', label: h.decadal.childhood ? '童限' : '大限', pal: h.decadal.palaceNames ? h.decadal.palaceNames[selected] : '' },
    h.age && h.age.palaceNames ? { key: 'age', label: '小限', pal: h.age.palaceNames[selected] } : null,
    h.yearly && h.yearly.palaceNames ? { key: 'yearly', label: '流年', pal: h.yearly.palaceNames[selected] } : null,
    h.monthly && h.monthly.palaceNames ? { key: 'monthly', label: '流月', pal: h.monthly.palaceNames[selected] } : null,
    h.daily && h.daily.palaceNames ? { key: 'daily', label: '流日', pal: h.daily.palaceNames[selected] } : null,
    h.hourly && h.hourly.palaceNames ? { key: 'hourly', label: '流時', pal: h.hourly.palaceNames[selected] } : null,
  ].filter((x) => x && x.pal);

  const layerBlock = (title, sub, muts, starsArr) => {
    const ml = (muts || []).map((m) => `<span><i class="zw-mut is-sm" style="background:${palette[m.mutagen]}">${esc(m.mutagen)}</i>${esc(m.star)}${m.palaceIndex >= 0 ? `→<button type="button" class="zwd__link" data-jump="${m.palaceIndex}">${esc(m.palace)}</button>` : ''}</span>`).join('');
    const fl = starsArr && starsArr[selected] && starsArr[selected].length
      ? `<p class="zwd__hstars">本宮流曜：${starsArr[selected].map((s) => esc(s.name)).join('、')}</p>` : '';
    return `<div class="zwd__hblock"><div class="zwd__hhead"><b>${esc(title)}</b><span>${esc(sub)}</span></div><div class="zwd__hmuts">${ml}</div>${fl}</div>`;
  };

  const stackHtml = h.mutagenStack && h.mutagenStack.length
    ? `<ul class="zwd__stack">${h.mutagenStack.map((st) => `<li><button type="button" class="zwd__link" data-jump="${st.palaceIndex}"><b>${esc(st.stemBranch)} ${esc(gong(st.palaceName))}</b></button><span class="zwd__stag">${esc(st.tag)}</span><small>${st.items.map((x) => `${esc(x.layer)}${esc(x.star)}化${esc(x.mutagen)}`).join(' ＋ ')}</small></li>`).join('')}</ul>`
    : '<p class="zw-hint">這個時間點沒有多層祿忌同時疊在同一宮。</p>';

  return `<div class="zw-detail-head">`
    + `<h3>多層運限疊盤・${esc(h.solarDate)}</h3>`
    + `<p>農曆 ${esc(h.lunarDate)}${h.nominalAge != null ? `・虛歲 ${h.nominalAge} 歲` : ''}${h.flowDouJun ? `・流年斗君在<b>${esc(h.flowDouJun)}</b>` : ''}</p>`
    + '</div>'
    + `<div class="zwd__sec"><h4>${esc(p.stem + p.branch)} ${esc(gong(p.name))} 的疊宮身分</h4>`
    + `<div class="zwd__ovchain">${layersHere.map((l) => `<span class="zwd__ovchip is-${l.key}"><small>${esc(l.label)}</small><b>${esc(gong(l.pal))}</b></span>`).join('')}</div></div>`
    + `<div class="zwd__sec"><h4>各層運限四化</h4>`
    + layerBlock(h.decadal.childhood ? `童限（虛歲 ${h.decadal.firstAge} 歲起大限）` : `大限 ${h.decadal.range ? h.decadal.range.join('–') : ''} 歲`, `${h.decadal.stemBranch}・在${gong(h.decadal.palace)}`, h.decadal.mutagen, h.decadal.stars)
    + layerBlock(`流年 ${h.yearly.stemBranch}`, `在${gong(h.yearly.palace)}`, h.yearly.mutagen, h.yearly.stars)
    + (h.monthly ? layerBlock(`流月 ${h.monthly.stemBranch}`, `在${gong(h.monthly.palace)}`, h.monthly.mutagen, h.monthly.stars) : '')
    + (h.daily ? layerBlock(`流日 ${h.daily.stemBranch}`, `在${gong(h.daily.palace)}`, h.daily.mutagen, h.daily.stars) : '')
    + (h.hourly ? layerBlock(`流時 ${h.hourly.stemBranch}（${h.hourly.timeName}）`, `在${gong(h.hourly.palace)}`, h.hourly.mutagen, h.hourly.stars) : '')
    + '</div>'
    + `<div class="zwd__sec"><h4>多層四化疊聚宮位（生年×大限×流年×流月）</h4>${stackHtml}</div>`;
}

function renderBaziTab(chart, { bazi }) {
  if (!bazi) {
    return `<div class="zw-detail-head"><h3>八字整合</h3><p>農曆四柱：<b>${esc(chart.nonJieqiChineseDate)}</b>。天文節氣資料尚未就緒，請重新整理頁面。</p></div>`;
  }
  const P = bazi.pillars; const an = bazi.analysis;
  const cols = [['年柱', 'year'], ['月柱', 'month'], ['日柱', 'day'], ['時柱', 'hour']].map(([zh, k]) => {
    const p = P[k]; const tg = an.tenGods[k];
    if (!p) return '';
    return `<tr><th>${zh}</th><td class="zwbz__gz"><b class="${WUXING_CLS[p.ganWuxing] || ''}">${esc(p.ganName)}</b><b class="${WUXING_CLS[p.zhiWuxing] || ''}">${esc(p.zhiName)}</b></td><td>${esc(tg ? tg.ganGod : '')}</td><td>${tg ? tg.hiddenGods.map((x) => `${esc(x.gan)}<small>(${esc(x.god)})</small>`).join(' ') : ''}</td><td>${esc(p.nayin)}</td></tr>`;
  }).join('');

  const wxBars = ['木', '火', '土', '金', '水'].map((w) => {
    const pct = an.wuxing.percent[w] || 0;
    return `<div class="zwbz__wxrow"><span class="zwbz__wxlb ${WUXING_CLS[w]}">${w}</span><span class="zwbz__wxtrack"><i class="${WUXING_CLS[w]}" style="width:${Math.min(100, pct)}%"></i></span><span class="zwbz__wxpct">${pct}%</span></div>`;
  }).join('');

  const luckCards = bazi.luck.steps.map((s) => `<div class="zwbz__step"><small>${esc(s.tenGod)}</small><b><i class="${WUXING_CLS[s.ganWuxing] || ''}">${esc(s.ganName)}</i><i class="${WUXING_CLS[s.zhiWuxing] || ''}">${esc(s.zhiName)}</i></b><span>${s.nominalAge} 歲・${s.startYear}</span></div>`).join('');

  return `<div class="zw-detail-head">`
    + `<h3>紫微 × 八字對照</h3>`
    + `<p>以同一份出生資料、天文太陽黃經精算節氣四柱（與本站<a href="/bazi/" data-carry="bazi">八字排盤</a>同一套已驗證演算法）。</p>`
    + '</div>'
    + `<div class="zwd__sec"><h4>節氣四柱 vs 非節氣四柱</h4>`
    + `<p class="zwbz__cmp"><span>節氣四柱：<b>${esc(bazi.solarStr)}</b>（${esc(bazi.meta.jieName)}後）</span><span>非節氣（農曆月）：<b>${esc(bazi.nonJieqiStr)}</b></span></p>`
    + (bazi.pillarsDiffer ? '<p class="zwbz__diffnote">這個出生日剛好落在節氣與農曆月交界之間，兩邊月柱或年柱不同：紫微照農曆排盤、八字照節氣排盤，兩者並存方便對照。</p>' : '')
    + `<div class="zwd__tscroll"><table class="zwbz__table"><thead><tr><th>柱別</th><th>干支</th><th>十神</th><th>地支藏干</th><th>納音</th></tr></thead><tbody>${cols}</tbody></table></div></div>`
    + `<div class="zwd__sec"><h4>五行分布與日主傾向</h4><p class="zwbz__dm">日主 <b>${esc(an.dayGanName)}（${esc(an.dayWuxing)}）</b>・強弱傾向：<b>${esc(an.strength.tendency)}</b>（同黨比例 ${an.strength.support}%）</p><div class="zwbz__wxbars">${wxBars}</div><p class="zw-hint">${esc(an.strength.note)}</p></div>`
    + `<div class="zwd__sec"><h4>八字起運與大運</h4><p>出生後 <b>${bazi.luck.years} 年 ${bazi.luck.months} 月 ${bazi.luck.days} 天</b>起運（約 ${esc(bazi.luck.exactStartDate)}，${bazi.luck.forward ? '順排' : '逆排'}）。</p><div class="zwbz__luck">${luckCards}</div></div>`
    + `<div class="zwd__sec"><h4>帶著這份生日繼續跨體系探索</h4><div class="zwbz__links"><a href="/bazi/" data-carry="bazi">打開完整八字工具 →</a><a href="/human-design/" data-carry="hd">打開人類圖 →</a><a href="/astrology/" data-carry="astro">打開星座命盤 →</a><a href="/explore/compare/" data-carry="compare">四套工具一起看 →</a></div></div>`;
}

export function renderInspector(chart, state) {
  const palette = SIHUA_PALETTES[(chart.rules && chart.rules.sihuaPalette) || 'wenmo'] || SIHUA_PALETTES.wenmo;
  const tab = state.mode === 'basic' ? 'palace' : (state.detailTab || 'palace');
  const tabsHtml = state.mode === 'basic' ? '' : `
    <div class="zwd__tabs" role="tablist" aria-label="命盤細節頁籤">
      <button type="button" role="tab" data-tab="palace" aria-selected="${tab === 'palace'}">宮位詳解</button>
      <button type="button" role="tab" data-tab="flying" aria-selected="${tab === 'flying'}">宮干飛化</button>
      <button type="button" role="tab" data-tab="horoscope" aria-selected="${tab === 'horoscope'}">運限疊盤</button>
      <button type="button" role="tab" data-tab="bazi" aria-selected="${tab === 'bazi'}">八字合參</button>
    </div>`;

  let body = '';
  if (tab === 'flying') body = renderFlyingTab(chart, { selected: state.selected, palette });
  else if (tab === 'horoscope') body = renderHoroscopeTab(chart, { selected: state.selected, horoscope: state.activeHoroscope, palette });
  else if (tab === 'bazi') body = renderBaziTab(chart, { bazi: state.bazi });
  else body = renderPalaceDetailTab(chart, { selected: state.selected, mode: state.mode, palette });

  return `${tabsHtml}<div class="zwd__panel">${body}</div>`;
}

// ---- 2. 多層運限時間軸（大限 → 流年 → 流月 → 流日／流時 ＋ 疊層開關）----
export function renderTimelineBar(chart, { horoscope, activeLayers, horoTarget, lunarMonths }) {
  const P = chart.palaces;
  const h = horoscope || chart.horoscope;
  const birthLunarYear = (chart.lunarRaw && chart.lunarRaw.lunarYear) || chart.input.year;

  // 依大限起始歲數排序的 12 步大限
  const decadals = [...P].filter((p) => p.decadal).sort((a, b) => a.decadal[0] - b.decadal[0]);
  const activeDecIdx = h && !h.decadal.childhood ? h.decadal.palaceIndex : -1;
  // 若目前檢視年在童限，取第一個大限作為年份列起點
  const selDec = decadals.find((p) => p.index === activeDecIdx) || decadals[0];
  const selYear = horoTarget.year || new Date().getFullYear();

  const decBtns = decadals.map((p) => {
    const startCalYear = birthLunarYear + p.decadal[0] - 1;
    const isOn = p.index === activeDecIdx;
    return `<button type="button" class="zwt__chip${isOn ? ' is-on' : ''}" data-pick-dec="${p.index}" data-start-year="${startCalYear}" aria-pressed="${isOn}">`
      + `<b>${p.decadal[0]}–${p.decadal[1]}</b><span>${esc(p.stem + p.branch)}${esc(p.name.slice(0, 1))}</span></button>`;
  }).join('');

  // 當前大限對應的 10 個流年（或若為童限，補上前幾年）
  const yStart = h && h.decadal.childhood ? birthLunarYear : (birthLunarYear + selDec.decadal[0] - 1);
  const yearBtns = Array.from({ length: 10 }, (_, i) => {
    const y = yStart + i;
    const age = y - birthLunarYear + 1;
    const isOn = y === selYear;
    const gz = STEMS[((y - 4) % 10 + 10) % 10] + ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][((y - 4) % 12 + 12) % 12];
    return `<button type="button" class="zwt__chip${isOn ? ' is-on' : ''}" data-pick-year="${y}" aria-pressed="${isOn}">`
      + `<b>${y}</b><span>${gz}・${age}歲</span></button>`;
  }).join('');

  // 流月列（農曆正月～十二月）
  const curLunarMonth = horoTarget.lunarMonth || 1;
  const monthBtns = (lunarMonths || []).map((m) => {
    const isOn = activeLayers.monthly && m.lunarMonth === curLunarMonth;
    return `<button type="button" class="zwt__chip is-sm${isOn ? ' is-on' : ''}" data-pick-month="${m.lunarMonth}" data-mid-solar="${esc(m.midSolar)}" aria-pressed="${isOn}">`
      + `<b>${LUNAR_MONTHS_ZH[m.lunarMonth - 1]}</b><span>${m.startSolar.slice(5).replace('-', '/')}起</span></button>`;
  }).join('');

  // 疊層開關
  const layerToggles = ['decadal', 'age', 'yearly', 'monthly', 'daily', 'hourly'].map((k) => {
    const info = HOROSCOPE_LAYER_TEXT[k];
    const on = !!activeLayers[k];
    return `<label class="zwt__ltog is-${k}"><input type="checkbox" data-layer-toggle="${k}"${on ? ' checked' : ''}><span>${esc(info.name)}</span></label>`;
  }).join('');

  const timeOpts = TIME_NAMES.map((nm, i) => `<option value="${i}"${i === horoTarget.timeIndex ? ' selected' : ''}>${nm}</option>`).join('');

  return `<div class="zwt">`
    + `<div class="zwt__top">`
    + `<div class="zwt__layers"><span class="zwt__lb">疊盤顯示</span>${layerToggles}</div>`
    + `<div class="zwt__quick"><button type="button" class="zwt__now" data-pick-today>回到今天此時</button>`
    + `<label class="zwt__datepick"><span>指定日</span><input type="date" id="zw-horo-date" value="${esc(horoTarget.dateStr)}"></label>`
    + `<label class="zwt__timepick"><span>流時</span><select id="zw-horo-time" aria-label="流時時辰">${timeOpts}</select></label></div>`
    + '</div>'
    + `<div class="zwt__row"><span class="zwt__rlb">大限</span><div class="zwt__strip">${decBtns}</div></div>`
    + `<div class="zwt__row"><span class="zwt__rlb">流年</span><div class="zwt__strip">${yearBtns}</div></div>`
    + (monthBtns ? `<div class="zwt__row"><span class="zwt__rlb">流月</span><div class="zwt__strip">${monthBtns}</div></div>` : '')
    + '</div>';
}

// ---- 3. 流派設定面板 ----
export function renderSchoolPanel(rules, ruleCode) {
  const mt = fullMutagenTable(rules);
  const presetBtns = Object.values(SCHOOL_PRESETS).map((p) => `<button type="button" class="zws-pre${rules.preset === p.id ? ' is-on' : ''}" data-preset="${p.id}" aria-pressed="${rules.preset === p.id}"><b>${esc(p.name)}</b><small>${esc(p.short)}</small></button>`).join('');

  const mutSelect = (stem) => {
    const cur = mt[stem].join(',');
    const opts = MUTAGEN_VARIANTS[stem].map((v) => `<option value="${esc(v.stars.join(','))}"${v.stars.join(',') === cur ? ' selected' : ''}>${esc(v.label)}</option>`).join('');
    return `<label class="zwset__f"><span>${stem}干四化</span><select data-mut-stem="${stem}">${opts}</select></label>`;
  };

  return `<div class="zwset">`
    + `<div class="zwset__head"><div><h3>流派與安星規則設定</h3><p>目前規則：<b>${esc(describeRules(rules))}</b></p></div><button type="button" class="zwset__close" data-close-drawer aria-label="關閉流派設定">關閉</button></div>`
    + `<div class="zwset__sec"><h4>快速套用主流流派</h4><div class="zwset__presets">${presetBtns}</div></div>`
    + `<div class="zwset__sec"><h4>爭議天干四化（戊・庚・壬）</h4><div class="zwset__grid">${mutSelect('庚')}${mutSelect('壬')}${mutSelect('戊')}</div></div>`
    + `<div class="zwset__sec"><h4>曆法與安星細項</h4><div class="zwset__grid">`
    + `<label class="zwset__f"><span>安星法（命主・天傷天使）</span><select data-rule="algorithm"><option value="default"${rules.algorithm === 'default' ? ' selected' : ''}>全書通行（命宮支起命主）</option><option value="zhongzhou"${rules.algorithm === 'zhongzhou' ? ' selected' : ''}>中州派（生年支起命主・陰男陽女傷使對調）</option></select></label>`
    + `<label class="zwset__f"><span>本命年界</span><select data-rule="yearDivide"><option value="normal"${rules.yearDivide === 'normal' ? ' selected' : ''}>農曆正月初一（通行）</option><option value="exact"${rules.yearDivide === 'exact' ? ' selected' : ''}>節氣立春</option></select></label>`
    + `<label class="zwset__f"><span>晚子時（23:00–23:59）</span><select data-rule="dayDivide"><option value="forward"${rules.dayDivide === 'forward' ? ' selected' : ''}>算隔日（通行）</option><option value="current"${rules.dayDivide === 'current' ? ' selected' : ''}>歸當日</option></select></label>`
    + `<label class="zwset__f"><span>閏月處理</span><select data-rule="fixLeap"><option value="split"${rules.fixLeap === 'split' ? ' selected' : ''}>16 日起算下個月（通行）</option><option value="current"${rules.fixLeap === 'current' ? ' selected' : ''}>整月作本月</option></select></label>`
    + `<label class="zwset__f"><span>小限換歲分界</span><select data-rule="ageDivide"><option value="normal"${rules.ageDivide === 'normal' ? ' selected' : ''}>農曆正月初一</option><option value="birthday"${rules.ageDivide === 'birthday' ? ' selected' : ''}>依農曆生日</option></select></label>`
    + `<label class="zwset__f"><span>宮位稱呼</span><select data-rule="friendsName"><option value="僕役"${rules.friendsName === '僕役' ? ' selected' : ''}>僕役宮</option><option value="交友"${rules.friendsName === '交友' ? ' selected' : ''}>交友宮（文墨慣用）</option></select></label>`
    + `<label class="zwset__f"><span>空亡星（截空・旬空）</span><select data-rule="voidMode"><option value="dual"${rules.voidMode === 'dual' ? ' selected' : ''}>正副雙星（截空副截・旬空副旬）</option><option value="iztro"${rules.voidMode === 'iztro' ? ' selected' : ''}>簡化單星（引擎預設）</option></select></label>`
    + `<label class="zwset__f"><span>自化箭頭顯示</span><select data-rule="selfHuaMode"><option value="both"${rules.selfHuaMode === 'both' ? ' selected' : ''}>離心＋向心自化皆顯示</option><option value="outward"${rules.selfHuaMode === 'outward' ? ' selected' : ''}>僅顯示離心自化</option><option value="off"${rules.selfHuaMode === 'off' ? ' selected' : ''}>隱藏自化箭頭</option></select></label>`
    + `<label class="zwset__f"><span>四化配色</span><select data-rule="sihuaPalette"><option value="wenmo"${rules.sihuaPalette === 'wenmo' ? ' selected' : ''}>文墨標準（綠祿紫權藍科紅忌）</option><option value="swanky"${rules.sihuaPalette === 'swanky' ? ' selected' : ''}>本站暖金（翠祿琥權湛科朱忌）</option></select></label>`
    + '</div>'
    + `<div class="zwset__checks">`
    + `<label><input type="checkbox" data-rule-bool="extraAdjStars"${rules.extraAdjStars ? ' checked' : ''}> 補齊年支雜曜（劫煞・大耗・龍德）</label>`
    + `<label><input type="checkbox" data-rule-bool="suiqianSuiPo"${rules.suiqianSuiPo ? ' checked' : ''}> 歲前十二神對沖位稱「歲破」（區分博士大耗）</label>`
    + '</div></div>'
    + `<div class="zwset__sec zwset__code"><h4>排盤規則碼（分享或還原同一組流派設定）</h4>`
    + `<div class="zwset__coderow"><input type="text" id="zw-rule-code" value="${esc(ruleCode)}" maxlength="16" aria-label="排盤規則碼"><button type="button" data-apply-code>套用規則碼</button><button type="button" data-copy-code>複製規則碼</button></div><p class="zwset__msg" id="zw-rule-msg" aria-live="polite"></p></div>`
    + '</div>';
}

// ---- 4. 本機命例簿面板 ----
export function renderCasebookPanel(cases, currentInp) {
  const defaultLabel = (currentInp && currentInp.name) || (currentInp ? `${currentInp.y}-${String(currentInp.mo).padStart(2, '0')}-${String(currentInp.d).padStart(2, '0')} ${currentInp.gender === 'male' ? '男' : '女'}` : '');
  const listHtml = cases.length
    ? `<ul class="zwcb__list">${cases.map((c) => `<li><button type="button" class="zwcb__load" data-load-case="${esc(c.id)}"><b>${esc(c.label)}</b><span>${c.calendar === 'lunar' ? '農曆 ' : ''}${c.y}-${String(c.mo).padStart(2, '0')}-${String(c.d).padStart(2, '0')} ${String(c.h).padStart(2, '0')}:${String(c.mi || 0).padStart(2, '0')}・${c.gender === 'male' ? '男' : '女'}${c.cityZh ? `・${esc(c.cityZh)}` : ''}</span>${c.note ? `<small>${esc(c.note)}</small>` : ''}</button><button type="button" class="zwcb__del" data-del-case="${esc(c.id)}" aria-label="刪除命例 ${esc(c.label)}">刪除</button></li>`).join('')}</ul>`
    : '<p class="zwcb__empty">目前還沒有儲存任何命例。在上方存下目前這張盤，以後點一下就能重新打開比對。</p>';

  return `<div class="zwcb">`
    + `<div class="zwset__head"><div><h3>本機命例簿（${cases.length} 筆）</h3><p>命例只儲存在你這台裝置的瀏覽器本機空間，不會上傳到任何伺服器。</p></div><button type="button" class="zwset__close" data-close-drawer aria-label="關閉命例簿">關閉</button></div>`
    + `<div class="zwcb__save"><h4>儲存目前這張命盤</h4><div class="zwcb__form"><input type="text" id="zw-case-label" value="${esc(defaultLabel)}" placeholder="命例名稱（例：自己、研究案例）" maxlength="40"><input type="text" id="zw-case-note" placeholder="備註（選填，例：定盤未時 vs 申時）" maxlength="120"><button type="button" data-save-case>存入本機命例</button></div></div>`
    + listHtml
    + `<div class="zwcb__foot"><button type="button" data-export-cases>下載命例備份</button><label class="zwcb__imp"><span>匯入命例備份</span><input type="file" id="zw-case-import" accept=".txt,.json,text/plain,application/json" hidden></label>${cases.length ? '<button type="button" class="is-danger" data-clear-cases>清空本機命例</button>' : ''}</div>`
    + `<p class="zwset__msg" id="zw-case-msg" aria-live="polite"></p>`
    + '</div>';
}

// ---- 5. 研究模式專屬工作台 ----
export function renderResearchWorkbench(chart, { bazi, selected, diffPreset, diffResult, palette }) {
  const P = chart.palaces;
  const soul = soulPalace(chart);
  const order = Array.from({ length: 12 }, (_, i) => (soul.index - i + 12) % 12);

  // (A) 12×4 飛星矩陣表
  const matrixRows = order.map((idx) => {
    const p = P[idx];
    const cells = p.flying.targets.map((t) => {
      const tag = t.isSelf ? ' <em>自</em>' : t.isOpposite ? ' <em>對</em>' : '';
      return `<td class="${t.isSelf ? 'is-self' : t.isOpposite ? 'is-opp' : ''}">${esc(t.star)}→<b>${esc(t.palaceName)}</b>${tag}</td>`;
    }).join('');
    return `<tr class="${idx === selected ? 'is-sel' : ''}" data-jump="${idx}"><th>${esc(p.name)}${p.isOriginal ? ' ★' : ''}</th><td>${esc(p.stem + p.branch)}</td>${cells}</tr>`;
  }).join('');

  // (B) 全盤自化總表
  const outItems = chart.allSelfHua.outward.map((x) => `<li><button type="button" class="zwd__link" data-jump="${x.palaceIndex}">${esc(x.stemBranch)} ${esc(gong(x.palaceName))}</button>：<span class="zw-mut is-sm" style="background:${palette[x.mutagen]}">離心${esc(x.mutagen)}</span> <b>${esc(x.star)}</b></li>`).join('') || '<li>全盤無離心自化</li>';
  const inItems = chart.allSelfHua.inward.map((x) => `<li><button type="button" class="zwd__link" data-jump="${x.palaceIndex}">${esc(x.stemBranch)} ${esc(gong(x.palaceName))}</button> → ${esc(gong(x.targetPalaceName))}：<span class="zw-mut is-sm is-outline" style="border-color:${palette[x.mutagen]};color:${palette[x.mutagen]}">向心${esc(x.mutagen)}</span> <b>${esc(x.star)}</b></li>`).join('') || '<li>全盤無向心自化</li>';

  // (C) 結構格局線索
  const patternItems = (chart.patterns || []).length
    ? chart.patterns.map((pt) => `<li><div class="zwr__ph"><b>${esc(pt.name)}</b><span>${esc(pt.category)}</span></div><p class="zwr__pb">${esc(pt.basis)}</p>${PATTERN_TEXT[pt.id] ? `<p>${esc(PATTERN_TEXT[pt.id])}</p>` : ''}</li>`).join('')
    : '<li>這張盤未觸發預設列舉的常見特殊格局，請以命宮三方四正主星與四化結構為主。</li>';

  // (D) 流派即時對照
  const presetOpts = Object.values(SCHOOL_PRESETS).map((pr) => `<option value="${pr.id}"${pr.id === diffPreset ? ' selected' : ''}>${esc(pr.name)}</option>`).join('');
  const diffHtml = diffResult
    ? (diffResult.diffs.length
      ? `<div class="zwd__tscroll"><table class="zwr__difftab"><thead><tr><th>項目</th><th>目前設定（${esc(chart.ruleCode)}）</th><th>對照流派（${esc(diffResult.chartB.ruleCode)}）</th></tr></thead><tbody>${diffResult.diffs.map((d) => `<tr><th>${esc(d.area)}</th><td>${esc(d.a)}</td><td>${esc(d.b)}</td></tr>`).join('')}</tbody></table></div>`
      : '<p class="zw-hint">這兩個流派在此命盤上的主星、雜曜、十二神、生年四化與自化完全一致。</p>')
    : '';

  // (E) 紫微大限 × 八字大運 並排對照時間軸
  let alignHtml = '';
  if (bazi) {
    const decadals = [...P].filter((p) => p.decadal).sort((a, b) => a.decadal[0] - b.decadal[0]).slice(0, 8);
    const birthLunarYear = (chart.lunarRaw && chart.lunarRaw.lunarYear) || chart.input.year;
    const rows = decadals.map((dp, i) => {
      const bz = bazi.luck.steps[i];
      const zwStart = birthLunarYear + dp.decadal[0] - 1;
      const zwEnd = birthLunarYear + dp.decadal[1] - 1;
      return `<tr><td><b>${dp.decadal[0]}–${dp.decadal[1]} 歲</b><small>${zwStart}–${zwEnd}</small></td><td>${esc(dp.stem + dp.branch)} ${esc(gong(dp.name))}（${esc(dp.major.map((s) => s.name).join('、') || '空宮')}）</td>`
        + (bz ? `<td><b>${bz.nominalAge}–${bz.nominalAge + 9} 歲</b><small>${bz.startYear}–${bz.endYear}</small></td><td>${esc(bz.gzName)}（${esc(bz.tenGod)}）</td>` : '<td colspan="2">—</td>')
        + '</tr>';
    }).join('');
    alignHtml = `<div class="zwr__card"><h4>紫微十年大限 × 八字十年大運對照</h4><p class="zw-hint">兩套系統的換運年份通常交錯出現，可一起觀察人生階段的切換節奏。</p><div class="zwd__tscroll"><table class="zwr__difftab"><thead><tr><th>紫微大限歲數</th><th>紫微大限宮位與主星</th><th>八字大運歲數</th><th>八字大運干支與十神</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }

  return `<div class="zwr">`
    + `<div class="zwr__head"><h3>研究分析工作台</h3><p>為進階研究者與命理師整理的結構化總表：全盤宮干飛化矩陣、自化與來因宮、經典格局線索、流派差異即時對照，以及紫微×八字換運對齊。</p></div>`
    + `<div class="zwr__card"><h4>十二宮宮干飛化矩陣（點任一列即在盤上聚焦該宮，★ 為來因宮）</h4>`
    + `<div class="zwd__tscroll"><table class="zwr__matrix"><thead><tr><th>宮位</th><th>干支</th><th style="color:${palette.祿}">化祿</th><th style="color:${palette.權}">化權</th><th style="color:${palette.科}">化科</th><th style="color:${palette.忌}">化忌</th></tr></thead><tbody>${matrixRows}</tbody></table></div></div>`
    + `<div class="zwr__split">`
    + `<div class="zwr__card"><h4>全盤離心與向心自化</h4><div class="zwr__shcols"><div><h5>離心自化（向外）</h5><ul>${outItems}</ul></div><div><h5>向心自化（對宮）</h5><ul>${inItems}</ul></div></div>${chart.originalPalaceName ? `<p class="zwd__orig-note"><b>來因宮：</b>${esc(gong(chart.originalPalaceName))}（${esc(P[chart.originalPalaceIndex].stem + P[chart.originalPalaceIndex].branch)}），生年四化即由此宮天干起化。</p>` : ''}</div>`
    + `<div class="zwr__card"><h4>星系結構與格局線索（傾向參考，不斷吉凶）</h4><ul class="zwr__plist">${patternItems}</ul></div>`
    + '</div>'
    + `<div class="zwr__card"><h4>流派差異即時對照</h4><div class="zwr__diffbar"><label><span>將目前命盤與另一流派比對：</span><select id="zw-diff-preset">${presetOpts}</select></label></div>${diffHtml}</div>`
    + alignHtml
    + '</div>';
}

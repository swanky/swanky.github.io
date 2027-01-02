// ziwei-board.js — 紫微斗數 4×4 互動專業命盤（HTML CSS Grid ＋ 精準對齊 SVG 連線／自化箭頭層）。
// 兼顧 4K 大螢幕與 390px 手機的清晰度與零溢出，支援三種檢視模式（入門／專業／研究）、
// 三種分析鏡頭（三合／飛星／四化）、多層運限疊盤、離心／向心自化箭頭與中宮雙四柱＋八字大運。
import { sanFangSiZheng } from './ziwei-engine.js';
import { SIHUA_PALETTES, SCHOOL_PRESETS } from './ziwei-rules.js';

// 地支 → 4×4 格位 [col(0..3), row(0..3)]
export const BRANCH_GRID = {
  巳: [0, 0], 午: [1, 0], 未: [2, 0], 申: [3, 0],
  辰: [0, 1], 酉: [3, 1],
  卯: [0, 2], 戌: [3, 2],
  寅: [0, 3], 丑: [1, 3], 子: [2, 3], 亥: [3, 3],
};

// 傳統 4×4 盤各宮靠中宮的內緣錨點（0..1000 SVG 座標，用於三方四正線與飛星連線）
const INNER_ANCHOR = {
  巳: [250, 250], 午: [375, 250], 未: [625, 250], 申: [750, 250],
  辰: [250, 375], 酉: [750, 375],
  卯: [250, 625], 戌: [750, 625],
  寅: [250, 750], 丑: [375, 750], 子: [625, 750], 亥: [750, 750],
};

// 離心自化向外箭頭：起點貼齊宮格最外緣，指入盤外留白槽，絕不壓住星曜、地支或方位字
const OUTWARD_VEC = {
  巳: { x: 2, y: 2, dx: -0.707, dy: -0.707 },
  午: { x: 300, y: 2, dx: 0, dy: -1 },
  未: { x: 700, y: 2, dx: 0, dy: -1 },
  申: { x: 998, y: 2, dx: 0.707, dy: -0.707 },
  辰: { x: 2, y: 302, dx: -1, dy: 0 },
  酉: { x: 998, y: 302, dx: 1, dy: 0 },
  卯: { x: 2, y: 698, dx: -1, dy: 0 },
  戌: { x: 998, y: 698, dx: 1, dy: 0 },
  寅: { x: 2, y: 998, dx: -0.707, dy: 0.707 },
  丑: { x: 300, y: 998, dx: 0, dy: 1 },
  子: { x: 700, y: 998, dx: 0, dy: 1 },
  亥: { x: 998, y: 998, dx: 0.707, dy: 0.707 },
};

// 向心自化向內箭頭：從中宮內緣切入中宮預留安全邊距，指向對宮方向且不壓住中宮文字與八字大運
const INWARD_VEC = {
  巳: { x: 250, y: 250, dx: 0.707, dy: 0.707 },
  午: { x: 385, y: 250, dx: 0.36, dy: 0.93 },
  未: { x: 615, y: 250, dx: -0.36, dy: 0.93 },
  申: { x: 750, y: 250, dx: -0.707, dy: 0.707 },
  辰: { x: 250, y: 385, dx: 0.93, dy: 0.36 },
  酉: { x: 750, y: 385, dx: -0.93, dy: 0.36 },
  卯: { x: 250, y: 615, dx: 0.93, dy: -0.36 },
  戌: { x: 750, y: 615, dx: -0.93, dy: -0.36 },
  寅: { x: 250, y: 750, dx: 0.707, dy: -0.707 },
  丑: { x: 385, y: 750, dx: 0.36, dy: -0.93 },
  子: { x: 615, y: 750, dx: -0.36, dy: -0.93 },
  亥: { x: 750, y: 750, dx: -0.707, dy: -0.707 },
};

const WUXING_CLS = { 木: 'wx-wood', 火: 'wx-fire', 土: 'wx-earth', 金: 'wx-metal', 水: 'wx-water' };
const BRIGHT_LABEL = { 廟: '廟', 旺: '旺', 得: '得', 利: '利', 平: '平', 不: '不', 陷: '陷' };
const LAYER_META = {
  decadal: { prefix: '大', cls: 'ly-dec' },
  age: { prefix: '小', cls: 'ly-age' },
  yearly: { prefix: '年', cls: 'ly-yr' },
  monthly: { prefix: '月', cls: 'ly-mo' },
  daily: { prefix: '日', cls: 'ly-dy' },
  hourly: { prefix: '時', cls: 'ly-hr' },
};
const LAYER_ORDER = ['decadal', 'age', 'yearly', 'monthly', 'daily', 'hourly'];

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const shortPalace = (name) => String(name || '').replace(/宮$/, '').slice(0, 1);

// 收集各星曜在啟用運限層所獲得的四化標記（不含本命生年，生年直接讀 star.mutagen）
function collectOverlayMutagens(horoscope, activeLayers) {
  const map = new Map(); // starName -> [{ layer, prefix, cls, mutagen }]
  if (!horoscope) return map;
  for (const key of LAYER_ORDER) {
    if (!activeLayers || !activeLayers[key]) continue;
    const hLayer = horoscope[key];
    if (!hLayer || !Array.isArray(hLayer.mutagen)) continue;
    const meta = LAYER_META[key];
    for (const m of hLayer.mutagen) {
      if (!m || !m.star) continue;
      const arr = map.get(m.star) || [];
      arr.push({ layer: key, prefix: meta.prefix, cls: meta.cls, mutagen: m.mutagen });
      map.set(m.star, arr);
    }
  }
  return map;
}

// 收集各宮在啟用運限層的疊宮流曜（運祿、流羊、月馬…）
function collectOverlayStars(horoscope, activeLayers) {
  const out = Array.from({ length: 12 }, () => []);
  if (!horoscope) return out;
  for (const key of ['decadal', 'yearly', 'monthly', 'daily', 'hourly']) {
    if (!activeLayers || !activeLayers[key]) continue;
    const hLayer = horoscope[key];
    if (!hLayer || !Array.isArray(hLayer.stars)) continue;
    const meta = LAYER_META[key];
    hLayer.stars.forEach((list, idx) => {
      for (const st of list || []) out[idx].push({ name: st.name, layer: key, cls: meta.cls });
    });
  }
  return out;
}

// 收集各宮在啟用運限層的疊宮宮名（大命、年財、月官…）
function collectOverlayPalaces(horoscope, activeLayers) {
  const out = Array.from({ length: 12 }, () => []);
  if (!horoscope) return out;
  for (const key of LAYER_ORDER) {
    if (!activeLayers || !activeLayers[key]) continue;
    const hLayer = horoscope[key];
    if (!hLayer || !Array.isArray(hLayer.palaceNames)) continue;
    const meta = LAYER_META[key];
    hLayer.palaceNames.forEach((nm, idx) => {
      out[idx].push({
        layer: key,
        cls: meta.cls,
        label: `${meta.prefix}${shortPalace(nm)}`,
        full: `${meta.prefix}限${nm}`,
        isSelf: nm === '命宮',
      });
    });
  }
  return out;
}

// 畫自化箭頭（實心三角箭頭，4K 至手機都俐落清晰，支援同宮多支微移不重疊）
function arrowSvg(x1, y1, x2, y2, color, sw = 2.7, dashed = false) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 9.5;
  const hw = 4.6;
  const bx = x2 - hl * Math.cos(ang);
  const by = y2 - hl * Math.sin(ang);
  const lx = bx - hw * Math.sin(ang);
  const ly = by + hw * Math.cos(ang);
  const rx = bx + hw * Math.sin(ang);
  const ry = by - hw * Math.cos(ang);
  return '<g class="zwb__arrow">'
    + `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dashed ? ' stroke-dasharray="4 3"' : ''}/>`
    + `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}" fill="${color}"/>`
    + '</g>';
}

// 繪製底層 SVG（中宮三方四正線）與頂層 SVG（離心／向心自化箭頭＋飛星射線）
function buildOverlaySvgs(chart, opts, palette) {
  const P = chart.palaces;
  const sel = opts.selected == null ? P.find((p) => p.isSoul).index : opts.selected;
  const sf = sanFangSiZheng(sel);
  const lens = opts.lens || 'sanhe'; // 'sanhe' | 'feixing' | 'sihua'
  const mode = opts.mode || 'basic';
  const showSelfHua = mode !== 'basic' && chart.rules && chart.rules.selfHuaMode !== 'off';
  const showInward = showSelfHua && chart.rules.selfHuaMode === 'both';

  // 底層：中宮三方四正虛線（置於中宮文字之下，不遮擋任何文字）
  let under = '';
  if (lens === 'sanhe' || mode === 'basic') {
    const aSelf = INNER_ANCHOR[P[sf.self].branch];
    const aOpp = INNER_ANCHOR[P[sf.opposite].branch];
    const aTriA = INNER_ANCHOR[P[sf.trineA].branch];
    const aTriB = INNER_ANCHOR[P[sf.trineB].branch];
    const strokeCol = opts.theme === 'dark' ? 'rgba(229, 181, 74, .42)' : 'rgba(138, 93, 0, .34)';
    under += `<g fill="none" stroke="${strokeCol}" stroke-width="2" stroke-dasharray="7 5">`
      + `<polygon points="${aSelf.join(',')} ${aTriA.join(',')} ${aTriB.join(',')}"/>`
      + `<line x1="${aSelf[0]}" y1="${aSelf[1]}" x2="${aOpp[0]}" y2="${aOpp[1]}"/>`
      + '</g>';
  }

  // 飛星模式（或研究模式中點宮）：從選取宮位射出四條宮干飛化弧線（祿權科忌）
  let rays = '';
  if (lens === 'feixing' && P[sel] && P[sel].flying) {
    const srcP = P[sel];
    const [sx, sy] = INNER_ANCHOR[srcP.branch];
    srcP.flying.targets.forEach((t, i) => {
      if (t.palaceIndex < 0) return;
      const col = palette[t.mutagen] || '#888';
      const tp = P[t.palaceIndex];
      const [tx, ty] = INNER_ANCHOR[tp.branch];
      if (t.isSelf) {
        rays += `<circle cx="${sx}" cy="${sy}" r="14" fill="none" stroke="${col}" stroke-width="2.6" stroke-dasharray="4 3"/>`;
      } else {
        // 往中宮中心 (500,500) 微彎，避免多條線完全重疊
        const mx = (sx + tx) / 2;
        const my = (sy + ty) / 2;
        const offset = (i - 1.5) * 26;
        const cx = mx + (500 - mx) * 0.28 + offset * 0.45;
        const cy = my + (500 - my) * 0.28 - offset * 0.45;
        // 計算終點切線角度畫箭頭
        const ang = Math.atan2(ty - cy, tx - cx);
        const ex = tx - 8 * Math.cos(ang);
        const ey = ty - 8 * Math.sin(ang);
        const hl = 10;
        const ax1 = ex - hl * Math.cos(ang - 0.48);
        const ay1 = ey - hl * Math.sin(ang - 0.48);
        const ax2 = ex - hl * Math.cos(ang + 0.48);
        const ay2 = ey - hl * Math.sin(ang + 0.48);
        rays += `<g fill="none" stroke="${col}" stroke-width="2.4" opacity="0.78">`
          + `<path d="M${sx} ${sy} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/>`
          + `<polyline points="${ax1.toFixed(1)},${ay1.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`
          + '</g>';
        // 弧線中點小徽章（祿／權／科／忌，外加底色細環避免壓混中宮文字）
        const lx = 0.25 * sx + 0.5 * cx + 0.25 * tx;
        const ly = 0.25 * sy + 0.5 * cy + 0.25 * ty;
        const halo = opts.theme === 'dark' ? '#10182d' : '#fcf4e2';
        rays += `<g><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="12" fill="${col}" stroke="${halo}" stroke-width="2.5"/>`
          + `<text x="${lx.toFixed(1)}" y="${(ly + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${t.mutagen}</text></g>`;
      }
      // 飛星忌沖線：化忌落宮跨中宮虛線指向對宮，讓飛星師一眼掌握忌沖
      if (t.mutagen === '忌' && t.oppositeOfTargetIndex >= 0 && P[t.oppositeOfTargetIndex]) {
        const [ox, oy] = INNER_ANCHOR[P[t.oppositeOfTargetIndex].branch];
        rays += `<g opacity="0.65">${arrowSvg(tx, ty, ox, oy, col, 2.0, true)}</g>`;
      }
    });
  }

  // 自化箭頭（離心向外貼齊外框槽、向心向內落於中宮預留邊距內）
  let arrows = '';
  if (showSelfHua) {
    for (const p of P) {
      const sh = p.selfHua || { outward: [], inward: [] };
      const ov = OUTWARD_VEC[p.branch];
      const iv = INWARD_VEC[p.branch];
      // 離心自化向外箭頭
      sh.outward.forEach((item, k) => {
        const col = palette[item.mutagen] || '#c0392b';
        const perpX = -ov.dy; const perpY = ov.dx;
        const shift = (k - (sh.outward.length - 1) / 2) * 14;
        const x1 = ov.x + perpX * shift;
        const y1 = ov.y + perpY * shift;
        const len = 18;
        arrows += arrowSvg(x1, y1, x1 + ov.dx * len, y1 + ov.dy * len, col, 2.7, false);
      });
      // 向心自化向內箭頭
      if (showInward) {
        sh.inward.forEach((item, k) => {
          const col = palette[item.mutagen] || '#2569c4';
          const perpX = -iv.dy; const perpY = iv.dx;
          const shift = (k - (sh.inward.length - 1) / 2) * 15;
          const x1 = iv.x + perpX * shift;
          const y1 = iv.y + perpY * shift;
          const len = 22;
          arrows += arrowSvg(x1, y1, x1 + iv.dx * len, y1 + iv.dy * len, col, 2.6, false);
        });
      }
    }
  }

  return {
    underSvg: `<svg class="zwb__svg zwb__svg--under" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${under}</svg>`,
    overSvg: `<svg class="zwb__svg zwb__svg--over" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${rays}${arrows}</svg>`,
  };
}

// 單一星曜直排元件（專業／研究模式）
function renderStarCol(st, kind, overlayMutMap, palette, lens) {
  const br = st.brightness ? `<span class="zws__br">${esc(BRIGHT_LABEL[st.brightness] || st.brightness)}</span>` : '<span class="zws__br is-empty">&nbsp;</span>';
  const muts = [];
  if (st.mutagen) {
    muts.push(`<span class="zws__m is-origin" style="--mc:${palette[st.mutagen]}" title="生年化${esc(st.mutagen)}">${esc(st.mutagen)}</span>`);
  }
  const ovs = overlayMutMap.get(st.name) || [];
  for (const o of ovs) {
    muts.push(`<span class="zws__m is-ov ${o.cls}" style="--mc:${palette[o.mutagen]}" title="${esc(o.prefix)}化${esc(o.mutagen)}">${esc(o.mutagen)}</span>`);
  }
  const muted = lens === 'sihua' && !st.mutagen && !ovs.length && kind === 'adj' ? ' is-dim' : '';
  return `<span class="zws zws--${kind}${muted}">`
    + `<span class="zws__nm">${esc(st.name)}</span>`
    + br
    + (muts.length ? `<span class="zws__ms">${muts.join('')}</span>` : '')
    + '</span>';
}

// 單一宮位（入門模式：大字清爽版）
function renderBasicCell(p, ctx) {
  const { isSel, sfRole, isDec, isYr, palette } = ctx;
  const majors = p.major.length
    ? p.major.map((st) => {
      const br = st.brightness ? `<span class="zwb-b__br">${esc(st.brightness === '不' ? '不得' : st.brightness)}</span>` : '';
      const mut = st.mutagen ? `<span class="zwb-b__mut" style="background:${palette[st.mutagen]}">${esc(st.mutagen)}</span>` : '';
      return `<div class="zwb-b__maj"><b>${esc(st.name)}</b>${br}${mut}</div>`;
    }).join('')
    : '<div class="zwb-b__empty">空宮</div>';
  const minors = p.minor.length
    ? `<div class="zwb-b__min">${p.minor.map((m) => `<span${m.mutagen ? ` style="color:${palette[m.mutagen]};font-weight:700"` : ''}>${esc(m.name)}${m.mutagen ? esc(m.mutagen) : ''}</span>`).join(' ')}</div>`
    : '';
  const tags = [
    sfRole ? `<span class="zwb-b__tag is-sf">${sfRole}</span>` : '',
    isYr ? '<span class="zwb-b__tag is-yr">流年</span>' : '',
    isDec ? '<span class="zwb-b__tag is-dec">大限</span>' : '',
  ].filter(Boolean).join('');
  const [col, row] = BRANCH_GRID[p.branch];
  const cls = [
    'zw-cell', 'zwb__cell', 'zwb__cell--basic',
    p.isSoul ? 'is-soul' : '',
    isSel ? 'is-sel' : '',
    sfRole ? 'is-sf' : '',
  ].filter(Boolean).join(' ');

  return `<button type="button" class="${cls}" data-idx="${p.index}" style="grid-column:${col + 1};grid-row:${row + 1}" aria-pressed="${isSel}" aria-label="${esc(p.name)}（${esc(p.stem + p.branch)}）">`
    + (tags ? `<div class="zwb-b__tags">${tags}</div>` : '')
    + `<div class="zwb-b__stars">${majors}${minors}</div>`
    + `<div class="zwb-b__foot">`
    + `<span class="zwb-b__pal${p.isSoul ? ' is-soul' : ''}">${esc(p.name)}</span>`
    + (p.isBody ? '<span class="zwb-b__body" title="身宮">身</span>' : '')
    + `<span class="zwb-b__meta">${p.decadal ? `<small>${p.decadal[0]}–${p.decadal[1]}</small>` : ''}<em>${esc(p.stem + p.branch)}</em></span>`
    + '</div></button>';
}

// 單一宮位（專業／研究模式：對標並超越文墨天機完整密度）
function renderProCell(p, ctx) {
  const { isSel, sfRole, isDec, isYr, overlayMutMap, overlayStars, overlayPalaces, flyTarget, flyClash, activeAge, palette, lens, mode, chart } = ctx;
  const [col, row] = BRANCH_GRID[p.branch];

  // 主星＋輔星（核心星曜直排）與雜曜（桌機並排直排、窄螢幕自動折行不重疊）
  const coreCols = [];
  for (const st of p.major) coreCols.push(renderStarCol(st, 'maj', overlayMutMap, palette, lens));
  for (const st of p.minor) {
    const kind = st.type === 'tough' ? 'tough' : 'min';
    coreCols.push(renderStarCol(st, kind, overlayMutMap, palette, lens));
  }
  const adjCols = (p.adjective || []).map((name) => renderStarCol({ name, brightness: '', mutagen: '' }, 'adj', overlayMutMap, palette, lens));

  // 疊層流曜（運祿、流羊、月馬…）
  const flowStars = overlayStars.length
    ? `<div class="zwp__flowstars">${overlayStars.slice(0, 6).map((s) => `<span class="${s.cls}">${esc(s.name)}</span>`).join('')}</div>`
    : '';

  // 疊宮宮名標籤（大命、年財、月官…）
  const ovBadges = overlayPalaces.length
    ? `<div class="zwp__ov">${overlayPalaces.map((o) => `<span class="${o.cls}${o.isSelf ? ' is-head' : ''}" title="${esc(o.full)}">${esc(o.label)}</span>`).join('')}</div>`
    : '';

  // 飛星落宮與沖宮標籤（在飛星鏡頭或研究模式）
  const flyTags = [];
  if (flyTarget) {
    flyTags.push(`<span class="zwp__fly" style="background:${palette[flyTarget.mutagen]}">飛${esc(flyTarget.mutagen)}・${esc(flyTarget.star)}</span>`);
  }
  if (flyClash) {
    flyTags.push(`<span class="zwp__fly is-clash" style="border-color:${palette.忌};color:${palette.忌}">忌沖</span>`);
  }

  // 歲前十二神：若有啟用流年且有流年歲前／將前，研究模式可顯示當流年神煞或維持本命
  const yearlyAgeStr = (p.yearlyAges || []).slice(0, 5).map((a) => (a === activeAge ? `<b>${a}</b>` : a)).join(',');
  const smallAgeStr = (p.ages || []).slice(0, 5).map((a) => (a === activeAge ? `<b>${a}</b>` : a)).join(',');
  const decStr = p.decadal ? `${p.decadal[0]}~${p.decadal[1]}` : '';

  const stamps = [];
  if (p.isBody) stamps.push('<span class="zwp__stamp is-body" title="身宮">身宮</span>');
  if (p.isOriginal) stamps.push('<span class="zwp__stamp is-orig" title="來因宮（與生年天干相同）">來因</span>');

  const cls = [
    'zw-cell', 'zwb__cell', 'zwb__cell--pro',
    p.isSoul ? 'is-soul' : '',
    isSel ? 'is-sel' : '',
    sfRole ? 'is-sf' : '',
    isDec ? 'is-dec' : '',
    isYr ? 'is-yr' : '',
    flyTarget ? 'is-fly-hit' : '',
  ].filter(Boolean).join(' ');

  const selfHint = ((p.selfHua && p.selfHua.outward.length) || (p.selfHua && p.selfHua.inward.length))
    ? `，${[...p.selfHua.outward.map((x) => `離心自化${x.mutagen}`), ...p.selfHua.inward.map((x) => `向心自化${x.mutagen}`)].join('、')}`
    : '';
  void mode; void chart;

  return `<button type="button" class="${cls}" data-idx="${p.index}" style="grid-column:${col + 1};grid-row:${row + 1}" aria-pressed="${isSel}" aria-label="${esc(p.name)}（${esc(p.stem + p.branch)}，${esc(p.direction)}${selfHint}）">`
    + `<div class="zwp__top"><div class="zwp__core">${coreCols.join('')}</div>${adjCols.length ? `<div class="zwp__adj">${adjCols.join('')}</div>` : ''}</div>`
    + (stamps.length ? `<div class="zwp__stamps">${stamps.join('')}</div>` : '')
    + (flyTags.length ? `<div class="zwp__flybar">${flyTags.join('')}</div>` : '')
    + flowStars
    + `<div class="zwp__mid">`
    + (ovBadges || '')
    + `<div class="zwp__ages"><span>流年:${yearlyAgeStr}</span><span>小限:${smallAgeStr}</span></div>`
    + '</div>'
    + `<div class="zwp__bot">`
    + `<div class="zwp__gods"><span class="g-boshi" title="博士十二神">${esc(p.boshi12)}</span><span class="g-jq" title="將前十二神">${esc(p.jiangqian12)}</span><span class="g-sq" title="歲前十二神">${esc(p.suiqian12)}</span></div>`
    + `<div class="zwp__center">`
    + (decStr ? `<span class="zwp__dec${isDec ? ' is-now' : ''}">${decStr}</span>` : '')
    + `<span class="zwp__pname${p.isSoul ? ' is-soul' : ''}">${esc(p.name)}</span>`
    + '</div>'
    + `<div class="zwp__gz"><span class="zwp__cs" title="長生十二神">${esc(p.changsheng12)}</span><span class="zwp__sb">${esc(p.stem + p.branch)}</span></div>`
    + '</div></button>';
}

// 單柱渲染（五行上色）
function pillarColHtml(p) {
  if (!p) return '<span class="zwc__pc"><span>—</span><span>—</span></span>';
  return `<span class="zwc__pc"><b class="${WUXING_CLS[p.ganWuxing] || ''}">${esc(p.ganName)}</b><b class="${WUXING_CLS[p.zhiWuxing] || ''}">${esc(p.zhiName)}</b></span>`;
}

// 中央 2×2 資訊盤面
function renderCenterPanel(chart, opts, palette) {
  const mode = opts.mode || 'basic';
  const h = opts.horoscope || chart.horoscope;
  const bazi = opts.bazi || null;
  const name = opts.name ? opts.name : '匿名';
  const trueSolar = opts.trueSolar || null;
  const clockStr = opts.clockStr || `${chart.solarDate} ${String(chart.input.hour).padStart(2, '0')}:${String(chart.input.minute || 0).padStart(2, '0')}`;
  const tstStr = trueSolar
    ? `${trueSolar.year}-${String(trueSolar.month).padStart(2, '0')}-${String(trueSolar.day).padStart(2, '0')} ${String(trueSolar.hour).padStart(2, '0')}:${String(trueSolar.minute).padStart(2, '0')}`
    : (opts.refTrueSolarStr || '');
  const shiftSlots = opts.shiftSlots || 0;

  if (mode === 'basic') {
    const decTxt = h
      ? (h.decadal.childhood
        ? `第一個大限從虛歲 ${h.decadal.firstAge} 歲開始`
        : `目前大限 ${h.decadal.range ? h.decadal.range.join('–') : ''} 歲（${esc(h.decadal.palace)}）`)
      : '';
    const yrTxt = h ? `${esc(h.yearly.stemBranch)} 流年在${esc(h.yearly.palace)}` : '';
    return `<div class="zwb__center zwc zwc--basic" style="grid-column:2/4;grid-row:2/4">`
      + `<div class="zwc__title">${esc(opts.name ? `${opts.name}的紫微命盤` : '紫微斗數命盤')}</div>`
      + `<div class="zwc__sub">${esc(chart.solarDate)} ${esc(chart.timeName)}・${esc(chart.yinYangGender)}</div>`
      + `<div class="zwc__sub">農曆 ${esc(chart.lunarDate)}</div>`
      + `<div class="zwc__bureau">${esc(chart.fiveElementsClass)}</div>`
      + `<div class="zwc__trio">命主 <b>${esc(chart.soul)}</b>　身主 <b>${esc(chart.body)}</b>　子斗 <b>${esc(chart.ziDou)}</b></div>`
      + `<div class="zwc__legend">${['祿', '權', '科', '忌'].map((m) => `<span><i style="background:${palette[m]}">${m}</i>化${m}</span>`).join('')}</div>`
      + (decTxt || yrTxt ? `<div class="zwc__horo">${[decTxt, yrTxt].filter(Boolean).join('・')}</div>` : '')
      + `<div class="zwc__brand">swanky.github.io/ziwei</div>`
      + '</div>';
  }

  // 專業／研究模式中宮（完整資訊：陰陽男女、真太陽時與鐘錶時間、農曆、命主身主子斗來因、雙四柱、起運與八字大運、時↑時↓、自化圖例）
  const presetName = SCHOOL_PRESETS[chart.rules.preset] ? SCHOOL_PRESETS[chart.rules.preset].short : '自訂流派';
  const lunarShort = chart.lunarDate.replace(/^.{4}年/, `${chart.nonJieqiChineseDate.slice(0, 2)}年`);

  let baziHtml = '';
  if (bazi) {
    const solarCols = ['year', 'month', 'day', 'hour'].map((k) => pillarColHtml(bazi.pillars[k])).join('');
    const nonJieqiCols = bazi.nonJieqiPillars
      ? ['year', 'month', 'day', 'hour'].map((k) => pillarColHtml(bazi.nonJieqiPillars[k])).join('')
      : '';
    const stepsHtml = bazi.luck.steps.map((st, idx) => `<div class="zwc__luckstep">`
      + `<div class="zwc__ls-top"><span class="zwc__ls-gz"><b class="${WUXING_CLS[st.ganWuxing] || ''}">${esc(st.ganName)}</b><b class="${WUXING_CLS[st.zhiWuxing] || ''}">${esc(st.zhiName)}</b></span>`
      + `<span class="zwc__ls-god">${esc(st.tenGod)}</span></div>`
      + `<div class="zwc__ls-age">${st.nominalAge}${idx === bazi.luck.steps.length - 1 ? '虛歲' : '歲'}</div>`
      + `<div class="zwc__ls-yr">${st.startYear}</div>`
      + '</div>').join('');

    baziHtml = `<div class="zwc__pillars">`
      + `<div class="zwc__pblock"><span class="zwc__plabel">節氣四柱</span><div class="zwc__pcols">${solarCols}</div></div>`
      + `<div class="zwc__pblock"><span class="zwc__plabel">非節氣四柱${bazi.pillarsDiffer ? ' <em>異</em>' : ''}</span><div class="zwc__pcols">${nonJieqiCols}</div></div>`
      + '</div>'
      + `<div class="zwc__luckhead">出生後 <b>${bazi.luck.years}年 ${bazi.luck.months}月 ${bazi.luck.days}天</b> 八字起運（${bazi.luck.forward ? '順排' : '逆排'}）</div>`
      + `<div class="zwc__luckgrid">${stepsHtml}</div>`;
  } else {
    baziHtml = `<div class="zwc__pillars-fallback">農曆四柱：<b>${esc(chart.nonJieqiChineseDate)}</b></div>`;
  }

  // 目前檢視運限摘要行
  const horoSummary = h
    ? `<div class="zwc__nowbar"><span>檢視：${esc(h.solarDate)}（虛歲 ${h.nominalAge != null ? h.nominalAge : '—'}）</span>`
      + `<span>${h.decadal.childhood ? '童限' : `大限${esc(h.decadal.stemBranch)}`}・流年${esc(h.yearly.stemBranch)}${h.monthly ? `・流月${esc(h.monthly.stemBranch)}` : ''}</span></div>`
    : '';

  const tstLabel = opts.cityZh ? `真太陽時（${opts.cityZh}）` : '真太陽時';
  return `<div class="zwb__center zwc zwc--pro" style="grid-column:2/4;grid-row:2/4">`
    + `<div class="zwc__head"><span class="zwc__logo">史旺基紫微</span><span class="zwc__code" title="${esc(presetName)}">${esc(chart.ruleCode)}</span></div>`
    + `<div class="zwc__id"><span>姓名：<b>${esc(name)}</b></span><span><b>${esc(chart.yinYangGender)} ${esc(chart.fiveElementsClass)}</b></span></div>`
    + `<div class="zwc__times">`
    + (tstStr ? `<div>${esc(tstLabel)}：<b>${esc(tstStr)}</b>${trueSolar ? '<em class="zwc__tag">已套用</em>' : '<em class="zwc__tag is-ref">參考</em>'}</div>` : '')
    + `<div>鐘錶時間：<b>${esc(clockStr)}</b>${shiftSlots ? `<em class="zwc__tag is-shift">微調 ${shiftSlots > 0 ? `+${shiftSlots}` : shiftSlots} 時辰</em>` : ''}</div>`
    + `<div>農曆：<b>${esc(lunarShort)} ${esc(chart.timeName)}</b></div>`
    + '</div>'
    + `<div class="zwc__trio"><span>命主：<b>${esc(chart.soul)}</b></span><span>身主：<b>${esc(chart.body)}</b></span><span>子斗：<b>${esc(chart.ziDou)}</b></span>${chart.originalPalaceName ? `<span>來因：<b>${esc(chart.originalPalaceName)}</b></span>` : ''}</div>`
    + baziHtml
    + horoSummary
    + `<div class="zwc__tools">`
    + `<button type="button" class="zwc__tbtn" data-shift="-1" title="往前微調一個時辰（定盤用）">時↑</button>`
    + `<button type="button" class="zwc__tbtn" data-shift="1" title="往後微調一個時辰（定盤用）">時↓</button>`
    + (shiftSlots ? '<button type="button" class="zwc__tbtn is-reset" data-shift="0" title="回到原本輸入的時間">復原</button>' : '')
    + `<span class="zwc__shleg">自化：${['祿', '權', '科', '忌'].map((m) => `<b style="color:${palette[m]}">→${m}</b>`).join('')}</span>`
    + '</div>'
    + '</div>';
}

// 主渲染函式：回傳完整互動命盤 HTML（含盤外方位、4×4 格網與雙層 SVG）
export function renderZiweiBoard(chart, opts = {}) {
  const mode = opts.mode || 'basic';
  const theme = opts.theme || 'light';
  const lens = opts.lens || 'sanhe';
  const palette = SIHUA_PALETTES[(chart.rules && chart.rules.sihuaPalette) || opts.palette || 'wenmo'] || SIHUA_PALETTES.wenmo;
  const P = chart.palaces;
  const sel = opts.selected == null ? P.find((p) => p.isSoul).index : opts.selected;
  const sf = sanFangSiZheng(sel);
  const h = opts.horoscope || chart.horoscope;
  const activeLayers = opts.activeLayers || (mode === 'basic'
    ? { decadal: false, age: false, yearly: false, monthly: false, daily: false, hourly: false }
    : { decadal: true, age: false, yearly: true, monthly: false, daily: false, hourly: false });

  const overlayMutMap = mode === 'basic' ? new Map() : collectOverlayMutagens(h, activeLayers);
  const overlayStarsByPalace = mode === 'basic' ? Array.from({ length: 12 }, () => []) : collectOverlayStars(h, activeLayers);
  const overlayPalacesByPalace = mode === 'basic' ? Array.from({ length: 12 }, () => []) : collectOverlayPalaces(h, activeLayers);

  // 飛星鏡頭：整理選取宮位的四化飛入目標與忌沖位
  const flyTargetMap = new Map();
  let flyClashIdx = -1;
  if (lens === 'feixing' && P[sel] && P[sel].flying) {
    for (const t of P[sel].flying.targets) {
      if (t.palaceIndex >= 0) {
        flyTargetMap.set(t.palaceIndex, t);
        if (t.mutagen === '忌') flyClashIdx = (t.palaceIndex + 6) % 12;
      }
    }
  }

  const activeAge = h && h.nominalAge != null ? h.nominalAge : null;
  const cellsHtml = P.map((p) => {
    const isSel = p.index === sel;
    const sfRole = p.index === sf.opposite ? '對宮' : (p.index === sf.trineA || p.index === sf.trineB) ? '三合' : '';
    const isDec = !!(h && !h.decadal.childhood && h.decadal.palaceIndex === p.index);
    const isYr = !!(h && h.yearly && h.yearly.palaceIndex === p.index);
    const ctx = {
      isSel, sfRole, isDec, isYr, palette, lens, mode, chart, activeAge,
      overlayMutMap,
      overlayStars: overlayStarsByPalace[p.index],
      overlayPalaces: overlayPalacesByPalace[p.index],
      flyTarget: flyTargetMap.get(p.index) || null,
      flyClash: p.index === flyClashIdx,
    };
    return mode === 'basic' ? renderBasicCell(p, ctx) : renderProCell(p, ctx);
  }).join('');

  const centerHtml = renderCenterPanel(chart, opts, palette);
  const { underSvg, overSvg } = buildOverlaySvgs(chart, { ...opts, selected: sel }, palette);
  const showDir = mode !== 'basic' && opts.showDirection !== false;

  const rimTop = showDir ? '<div class="zwb__rim zwb__rim--top" aria-hidden="true"><span></span><span>正南方</span><span>南偏西</span><span></span></div>' : '';
  const rimBot = showDir ? '<div class="zwb__rim zwb__rim--bot" aria-hidden="true"><span></span><span>北偏東</span><span>正北方</span><span></span></div>' : '';
  const rimLeft = showDir ? '<div class="zwb__rim zwb__rim--left" aria-hidden="true"><span>南偏東</span><span>東偏南</span><span>正東方</span><span>東偏北</span></div>' : '';
  const rimRight = showDir ? '<div class="zwb__rim zwb__rim--right" aria-hidden="true"><span>西偏南</span><span>正西方</span><span>西偏北</span><span>北偏西</span></div>' : '';

  return `<div class="zwb zwb--${mode} zwb--${theme} zwb--lens-${lens}${showDir ? ' has-rim' : ''}" role="region" aria-label="紫微斗數十二宮互動命盤">`
    + rimTop
    + '<div class="zwb__midwrap">'
    + rimLeft
    + '<div class="zwb__grid">'
    + underSvg
    + cellsHtml
    + centerHtml
    + overSvg
    + '</div>'
    + rimRight
    + '</div>'
    + rimBot
    + '</div>';
}

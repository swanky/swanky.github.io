// ziwei-svg.js — 紫微斗數 4×4 命盤 SVG 匯出（純字串、嚴格 XML、零外部資源，可轉 4K PNG 或下載向量原檔）。
// 保留既有 buildZiweiSvg／buildZiweiShareSvg 與既有測試完全相容，新增 buildZiweiProSvg 匯出專業全資訊盤。
import { sanFangSiZheng } from './ziwei-engine.js';
import { SIHUA_PALETTES } from './ziwei-rules.js';

// 地支 → 格子 [col,row]
const BRANCH_POS = {
  巳: [0, 0], 午: [1, 0], 未: [2, 0], 申: [3, 0],
  辰: [0, 1], 酉: [3, 1],
  卯: [0, 2], 戌: [3, 2],
  寅: [0, 3], 丑: [1, 3], 子: [2, 3], 亥: [3, 3],
};

export const THEMES = {
  light: {
    bg: '#fffaf0', cell: '#ffffff', cellAlt: '#fdf6e6', line: '#e2cf9a', lineStrong: '#b6820a',
    ink: '#2a2418', sub: '#6d5e43', faint: '#96876b', soul: '#b6820a', center: '#fbf3df', sf: '#b6820a', sel: '#2f6fb5',
    maj: '#b82e24', min: '#3b358c', tough: '#7a3345', adj: '#49636e', god: '#1a6b73',
  },
  dark: {
    bg: '#0f1424', cell: '#161d33', cellAlt: '#1b2440', line: '#3a4466', lineStrong: '#e5b54a',
    ink: '#f4ead2', sub: '#c9b98f', faint: '#8d8aa0', soul: '#e5b54a', center: '#121a30', sf: '#e5b54a', sel: '#7fb0ff',
    maj: '#ff8a7a', min: '#a7b8ff', tough: '#f094a8', adj: '#96c2cc', god: '#70d2cc',
  },
};

export const MUTAGEN_COLOR = { 祿: '#2e8b57', 權: '#c0631d', 科: '#2f6fb5', 忌: '#c0392b' };
const BRIGHT_SHORT = { 廟: '廟', 旺: '旺', 得: '得', 利: '利', 平: '平', 不: '不得', 陷: '陷' };
const WUXING_COL_LIGHT = { 木: '#1e7e46', 火: '#c4322a', 土: '#8a5d00', 金: '#2b5f9e', 水: '#1b7391' };
const WUXING_COL_DARK = { 木: '#6cd995', 火: '#ff8678', 土: '#f2c15a', 金: '#8ec0ff', 水: '#6cd4f0' };

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONT = "'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";

function mutagenBadge(x, y, m, size, palette = MUTAGEN_COLOR) {
  const c = palette[String(m).slice(-1)] || '#666';
  const w = String(m).length * (size - 2) + 8;
  return `<rect x="${x}" y="${y - size + 1}" width="${w}" height="${size + 4}" rx="4" fill="${c}"/>`
    + `<text x="${x + w / 2}" y="${y + 1}" text-anchor="middle" font-size="${size - 2}" font-weight="700" fill="#fff">${m}</text>`;
}

// 既有標準盤（相容舊呼叫與分享圖）
export function buildZiweiSvg(chart, opts = {}) {
  const T = THEMES[opts.theme] || THEMES.light;
  const S = 800;
  const G = 6;
  const C = (S - G * 2) / 4;
  const P = chart.palaces;
  const h = chart.horoscope;
  const sel = opts.selected == null ? P.find((p) => p.isSoul).index : opts.selected;
  const sf = sanFangSiZheng(sel);
  const sfSet = new Set([sf.self, sf.opposite, sf.trineA, sf.trineB]);
  let s = `<rect width="${S}" height="${S}" fill="${T.bg}"/>`;

  const cellXY = (p) => { const [c, r] = BRANCH_POS[p.branch]; return [G + c * C, G + r * C]; };

  const cx0 = G + C; const cy0 = G + C; const cw = C * 2;
  s += `<rect x="${cx0 + 3}" y="${cy0 + 3}" width="${cw - 6}" height="${cw - 6}" rx="10" fill="${T.center}" stroke="${T.line}" stroke-width="1.5"/>`;
  const mid = cx0 + cw / 2;
  const k = opts.compact ? 1.6 : 1;
  let ty = cy0 + 58 * k;
  s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="${30 * k}" font-weight="700" fill="${T.ink}">${esc(opts.name || '紫微斗數命盤')}</text>`;
  ty += 40 * k;
  s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="${17 * k}" fill="${T.sub}">${esc(chart.solarDate)} ${esc(chart.timeName)}・${chart.input.gender === 'male' ? '男' : '女'}</text>`;
  if (!opts.compact) {
    ty += 28;
    s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="17" fill="${T.sub}">農曆 ${esc(chart.lunarDate)}</text>`;
    ty += 28;
    s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="17" fill="${T.sub}">${esc(chart.chineseDate)}</text>`;
  }
  ty += 44 * k;
  s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="${21 * k}" font-weight="700" fill="${T.ink}">${esc(chart.fiveElementsClass)}</text>`;
  if (!opts.compact) s += `<text x="${mid}" y="${ty + 30}" text-anchor="middle" font-size="18" fill="${T.sub}">命主 ${esc(chart.soul)}　身主 ${esc(chart.body)}${chart.ziDou ? `　子斗 ${esc(chart.ziDou)}` : ''}</text>`;
  ty += opts.compact ? 64 : 76;
  const legend = ['祿', '權', '科', '忌'];
  if (opts.compact) {
    const lw = 92; const lx0 = mid - (lw * 4) / 2;
    legend.forEach((m, i) => { s += mutagenBadge(lx0 + i * lw + 8, ty + 6, `化${m}`, 36); });
  } else {
    const lw = 74; const lx0 = mid - (lw * 4) / 2;
    legend.forEach((m, i) => {
      const x = lx0 + i * lw;
      s += mutagenBadge(x + 6, ty, m, 18);
      s += `<text x="${x + 36}" y="${ty}" font-size="16" fill="${T.sub}">化${m}</text>`;
    });
  }
  ty += 40;
  if (h && opts.showHoroscope !== false && !opts.compact) {
    s += `<text x="${mid}" y="${ty}" text-anchor="middle" font-size="15" fill="${T.sub}">${h.decadal.childhood ? `第一個大限從虛歲 ${h.decadal.firstAge} 歲開始` : `目前大限 ${h.decadal.range ? h.decadal.range.join('–') : ''} 歲（${esc(h.decadal.palace)}）`}・${esc(h.yearly.stemBranch)} 流年在${esc(h.yearly.palace)}</text>`;
  }
  if (!opts.compact) s += `<text x="${mid}" y="${cy0 + cw - 18}" text-anchor="middle" font-size="12" fill="${T.faint}">swanky.github.io/ziwei ・ 史旺基自我探索實驗室</text>`;

  for (const p of P) {
    const [x, y] = cellXY(p);
    const isSel = p.index === sel && opts.highlightSel !== false;
    const inSF = sfSet.has(p.index);
    const isDec = h && !h.decadal.childhood && h.decadal.palaceIndex === p.index;
    const isYear = h && h.yearly.palaceIndex === p.index;
    const fill = inSF ? T.cellAlt : T.cell;
    const stroke = isSel && !p.isSoul ? T.sel : (p.isSoul ? T.soul : (inSF ? T.sf : T.line));
    const sw = isSel ? (p.isSoul ? 5 : 4) : (p.isSoul ? 3.5 : (inSF ? 2.5 : 1.5));
    const dash = inSF && !isSel && !p.isSoul ? ' stroke-dasharray="9 6"' : '';
    s += `<g class="zw-cell" data-idx="${p.index}" style="cursor:pointer">`;
    s += `<rect x="${x + 3}" y="${y + 3}" width="${C - 6}" height="${C - 6}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`;

    const big = opts.compact ? 40 : 27;
    const step = opts.compact ? 50 : 36;
    let yy = y + (opts.compact ? 54 : 40);
    if (p.major.length) {
      for (const st of p.major) {
        let xx = x + (opts.compact ? 14 : 16);
        s += `<text x="${xx}" y="${yy}" font-size="${big}" font-weight="700" fill="${T.ink}">${esc(st.name)}</text>`;
        xx += big * 2 + 4;
        if (!opts.compact && st.brightness) s += `<text x="${xx}" y="${yy - 1}" font-size="14" fill="${T.sub}">${esc(BRIGHT_SHORT[st.brightness] || st.brightness)}</text>`;
        if (st.mutagen) s += mutagenBadge(opts.compact ? xx : xx + 6 + 14 * (BRIGHT_SHORT[st.brightness] || st.brightness || '').length, yy - 2, st.mutagen, opts.compact ? 28 : 19);
        yy += step;
      }
    } else {
      s += `<text x="${x + 16}" y="${yy}" font-size="${opts.compact ? 30 : 20}" fill="${T.faint}">空宮</text>`;
      yy += step;
    }
    const minors = opts.compact ? p.minor.filter((m) => m.mutagen) : p.minor;
    yy += 2;
    for (let i = 0; i < minors.length; i += 3) {
      let xx = x + 16;
      for (const st of minors.slice(i, i + 3)) {
        const col = st.mutagen ? MUTAGEN_COLOR[st.mutagen] : T.sub;
        const fs = opts.compact ? 26 : 16;
        s += `<text x="${xx}" y="${yy}" font-size="${fs}" font-weight="${st.mutagen ? 700 : 500}" fill="${col}">${esc(st.name)}${st.mutagen ? esc(st.mutagen) : ''}</text>`;
        xx += (st.mutagen ? 3.6 : 3.1) * fs;
      }
      yy += opts.compact ? 32 : 22;
    }

    const by = y + C - 16;
    const nfs = opts.compact ? 28 : 18;
    const nameW = p.name.length * (nfs + 1) + 16;
    s += `<rect x="${x + 12}" y="${by - nfs - 3}" width="${nameW}" height="${nfs + 10}" rx="${(nfs + 10) / 2}" fill="${p.isSoul ? T.soul : 'none'}" stroke="${p.isSoul ? T.soul : T.line}" stroke-width="1.5"/>`;
    s += `<text x="${x + 12 + nameW / 2}" y="${by - 1}" text-anchor="middle" font-size="${nfs}" font-weight="700" fill="${p.isSoul ? (opts.theme === 'dark' ? '#141a2e' : '#fff') : T.ink}">${esc(p.name)}</text>`;
    let tagX = x + 12 + nameW + 8;
    if (p.isBody) {
      const br = opts.compact ? 17 : 12;
      s += `<circle cx="${tagX + br}" cy="${by - br / 2 - 1}" r="${br}" fill="${T.lineStrong}"/><text x="${tagX + br}" y="${by + (opts.compact ? 2 : -1)}" text-anchor="middle" font-size="${opts.compact ? 22 : 15}" font-weight="700" fill="${opts.theme === 'dark' ? '#141a2e' : '#fff'}">身</text>`;
      tagX += 30;
    }
    if (!opts.compact) s += `<text x="${x + C - 14}" y="${by - 1}" text-anchor="end" font-size="16" fill="${T.sub}">${esc(p.stem + p.branch)}</text>`;
    if (p.decadal && !opts.compact) s += `<text x="${x + C - 14}" y="${by - 24}" text-anchor="end" font-size="14" fill="${isDec ? T.lineStrong : T.faint}" font-weight="${isDec ? 700 : 400}">${p.decadal[0]}–${p.decadal[1]}${isDec ? ' 大限' : ''}</text>`;
    if (inSF && !isSel && !opts.compact) {
      const role = p.index === sf.opposite ? '對宮' : '三合';
      s += `<text x="${x + C - 14}" y="${y + (isYear ? 50 : 30)}" text-anchor="end" font-size="14" font-weight="700" fill="${T.sf}">${role}</text>`;
    }
    if (isYear && !opts.compact) s += `<text x="${x + C - 14}" y="${y + 30}" text-anchor="end" font-size="14" font-weight="700" fill="${T.lineStrong}">流年</text>`;
    if (isDec && opts.compact) s += `<rect x="${x + C - 22}" y="${y + 12}" width="10" height="10" rx="5" fill="${T.lineStrong}"/>`;
    s += '</g>';
  }

  return `<svg viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紫微斗數十二宮命盤" font-family="${FONT}">${s}</svg>`;
}

// 分享圖（深色 1080×1280）：標題＋命盤（固定以命宮為選取）＋署名列。回 { svg, w, h }。
export function buildZiweiShareSvg(chart, { name = '' } = {}) {
  const W = 1080; const H = 1280;
  const T = THEMES.dark;
  const soulIdx = chart.palaces.find((p) => p.isSoul).index;
  const board = buildZiweiSvg(chart, { theme: 'dark', selected: soulIdx, highlightSel: false, name: name ? `${name}的命盤` : '' })
    .replace('<svg ', '<svg x="60" y="170" width="960" height="960" ');
  let s = `<rect width="${W}" height="${H}" fill="${T.bg}"/>`;
  s += `<rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="34" fill="none" stroke="${T.soul}" stroke-opacity="0.5" stroke-width="3"/>`;
  s += `<text x="${W / 2}" y="112" text-anchor="middle" font-size="54" font-weight="800" fill="${T.ink}" font-family="${FONT}">${esc(name ? `${name}的紫微命盤` : '我的紫微命盤')}</text>`;
  s += board;
  s += `<text x="${W / 2}" y="${H - 72}" text-anchor="middle" font-size="26" fill="${T.soul}" font-family="${FONT}">swanky.github.io/ziwei ・ 史旺基自我探索實驗室</text>`;
  return { svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`, w: W, h: H };
}

// 專業高解析典藏命盤 SVG（1600×1720，2× 轉 PNG 為 3200×3440 4K 級畫質）
// 完整呈現：盤外十二方位、十四主星／輔星／雜曜直排＋亮度＋四化、四組十二神、大小限與流年虛歲、離心／向心自化箭頭、三方四正線、中宮雙四柱＋八字大運。
export function buildZiweiProSvg(chart, opts = {}) {
  const theme = opts.theme === 'dark' ? 'dark' : 'light';
  const T = THEMES[theme];
  const WXC = theme === 'dark' ? WUXING_COL_DARK : WUXING_COL_LIGHT;
  const palette = SIHUA_PALETTES[(chart.rules && chart.rules.sihuaPalette) || 'wenmo'] || SIHUA_PALETTES.wenmo;
  const W = 1600; const H = 1720;
  const padX = 56; const padTop = 76; const padBot = 68;
  const BW = W - padX * 2; // 1488
  const BH = H - padTop - padBot; // 1576
  const CW = BW / 4; // 372
  const CH = BH / 4; // 394
  const P = chart.palaces;
  const soulIdx = P.find((p) => p.isSoul).index;
  const sel = opts.selected == null ? soulIdx : opts.selected;
  const sf = sanFangSiZheng(sel);
  const sfSet = new Set([sf.self, sf.opposite, sf.trineA, sf.trineB]);
  const h = opts.horoscope || chart.horoscope;
  const bazi = opts.bazi || null;

  const cellXY = (br) => { const [c, r] = BRANCH_POS[br]; return [padX + c * CW, padTop + r * CH]; };
  const innerPt = (br) => {
    const [c, r] = BRANCH_POS[br];
    const x = c === 0 ? padX + CW : c === 3 ? padX + CW * 3 : padX + (c + 0.5) * CW;
    const y = r === 0 ? padTop + CH : r === 3 ? padTop + CH * 3 : padTop + (r + 0.5) * CH;
    return [x, y];
  };

  let s = `<rect width="${W}" height="${H}" fill="${T.bg}"/>`;

  // 頂部標題與盤外十二方位
  s += `<text x="${padX}" y="44" font-size="24" font-weight="700" fill="${T.ink}">${esc(opts.name ? `${opts.name}的紫微斗數命盤` : '紫微斗數專業命盤')}</text>`;
  s += `<text x="${W - padX}" y="44" text-anchor="end" font-size="18" fill="${T.sub}">${esc(chart.ruleCode || '')} ・ swanky.github.io/ziwei</text>`;

  // 方位標示
  s += `<text x="${padX + CW * 1.5}" y="${padTop - 10}" text-anchor="middle" font-size="15" fill="${T.faint}">正南方</text>`;
  s += `<text x="${padX + CW * 2.5}" y="${padTop - 10}" text-anchor="middle" font-size="15" fill="${T.faint}">南偏西</text>`;
  s += `<text x="${padX + CW * 1.5}" y="${padTop + BH + 24}" text-anchor="middle" font-size="15" fill="${T.faint}">北偏東</text>`;
  s += `<text x="${padX + CW * 2.5}" y="${padTop + BH + 24}" text-anchor="middle" font-size="15" fill="${T.faint}">正北方</text>`;
  ['南偏東', '東偏南', '正東方', '東偏北'].forEach((d, r) => {
    const cy = padTop + (r + 0.5) * CH;
    s += `<text x="${padX - 20}" y="${cy}" text-anchor="middle" font-size="15" fill="${T.faint}" transform="rotate(-90 ${padX - 20} ${cy})">${d}</text>`;
  });
  ['西偏南', '正西方', '西偏北', '北偏西'].forEach((d, r) => {
    const cy = padTop + (r + 0.5) * CH;
    s += `<text x="${W - padX + 20}" y="${cy}" text-anchor="middle" font-size="15" fill="${T.faint}" transform="rotate(90 ${W - padX + 20} ${cy})">${d}</text>`;
  });

  // 中宮底框
  const cx0 = padX + CW; const cy0 = padTop + CH; const cw = CW * 2; const ch = CH * 2;
  s += `<rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="${T.center}" stroke="${T.line}" stroke-width="1.5"/>`;

  // 三方四正虛線（中宮底層）
  const pSelf = innerPt(P[sf.self].branch);
  const pOpp = innerPt(P[sf.opposite].branch);
  const pA = innerPt(P[sf.trineA].branch);
  const pB = innerPt(P[sf.trineB].branch);
  s += `<g fill="none" stroke="${T.sf}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 6">`
    + `<polygon points="${pSelf.join(',')} ${pA.join(',')} ${pB.join(',')}"/>`
    + `<line x1="${pSelf[0]}" y1="${pSelf[1]}" x2="${pOpp[0]}" y2="${pOpp[1]}"/>`
    + '</g>';

  // 中宮文字內容
  const midX = cx0 + cw / 2;
  let y = cy0 + 52;
  s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="30" font-weight="700" fill="${T.ink}">${esc(opts.name || '匿名')}　${esc(chart.yinYangGender)} ${esc(chart.fiveElementsClass)}</text>`;
  y += 38;
  const clockStr = opts.clockStr || `${chart.solarDate} ${String(chart.input.hour).padStart(2, '0')}:${String(chart.input.minute || 0).padStart(2, '0')}`;
  if (opts.trueSolarStr) {
    const cityTag = opts.cityZh ? `（${opts.cityZh}）` : '';
    s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="18" fill="${T.sub}">真太陽時${esc(cityTag)}：${esc(opts.trueSolarStr)}　鐘錶時間：${esc(clockStr)}</text>`;
  } else {
    s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="19" fill="${T.sub}">出生時間：${esc(clockStr)}（${esc(chart.timeName)}）</text>`;
  }
  y += 32;
  s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="19" fill="${T.sub}">農曆：${esc(chart.lunarDate)} ${esc(chart.timeName)}</text>`;
  y += 34;
  s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="20" font-weight="600" fill="${T.ink}">命主：${esc(chart.soul)}　身主：${esc(chart.body)}　子斗：${esc(chart.ziDou)}${chart.originalPalaceName ? `　來因：${esc(chart.originalPalaceName)}` : ''}</text>`;

  // 雙四柱與八字大運
  if (bazi) {
    y += 42;
    const drawFour = (xCenter, label, pillars) => {
      s += `<text x="${xCenter}" y="${y}" text-anchor="middle" font-size="16" fill="${T.sub}">${label}</text>`;
      const keys = ['year', 'month', 'day', 'hour'];
      keys.forEach((k, i) => {
        const px = xCenter - 96 + i * 64;
        const p = pillars && pillars[k];
        if (!p) return;
        s += `<text x="${px}" y="${y + 34}" text-anchor="middle" font-size="28" font-weight="700" fill="${WXC[p.ganWuxing] || T.ink}">${esc(p.ganName)}</text>`;
        s += `<text x="${px}" y="${y + 68}" text-anchor="middle" font-size="28" font-weight="700" fill="${WXC[p.zhiWuxing] || T.ink}">${esc(p.zhiName)}</text>`;
      });
    };
    drawFour(cx0 + cw * 0.27, '節氣四柱', bazi.pillars);
    drawFour(cx0 + cw * 0.73, '非節氣四柱', bazi.nonJieqiPillars || bazi.pillars);
    y += 108;
    s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="18" font-weight="600" fill="${T.ink}">出生後 ${bazi.luck.years}年 ${bazi.luck.months}月 ${bazi.luck.days}天 八字起運（${bazi.luck.forward ? '順排' : '逆排'}）</text>`;
    y += 28;
    const stepW = (cw - 48) / 8;
    bazi.luck.steps.forEach((st, i) => {
      const sx = cx0 + 24 + (i + 0.5) * stepW;
      s += `<text x="${sx}" y="${y + 18}" text-anchor="middle" font-size="13" fill="${T.sub}">${esc(st.tenGod)}</text>`;
      s += `<text x="${sx}" y="${y + 44}" text-anchor="middle" font-size="22" font-weight="700" fill="${WXC[st.ganWuxing] || T.ink}">${esc(st.ganName)}</text>`;
      s += `<text x="${sx}" y="${y + 70}" text-anchor="middle" font-size="22" font-weight="700" fill="${WXC[st.zhiWuxing] || T.ink}">${esc(st.zhiName)}</text>`;
      s += `<text x="${sx}" y="${y + 94}" text-anchor="middle" font-size="13" fill="${T.sub}">${st.nominalAge}歲</text>`;
      s += `<text x="${sx}" y="${y + 114}" text-anchor="middle" font-size="13" fill="${T.faint}">${st.startYear}</text>`;
    });
    y += 150;
  } else {
    y += 56;
    s += `<text x="${midX}" y="${y}" text-anchor="middle" font-size="22" fill="${T.ink}">農曆四柱：${esc(chart.nonJieqiChineseDate)}</text>`;
    y += 50;
  }

  // 運限摘要與四化／自化圖例
  if (h) {
    s += `<text x="${midX}" y="${cy0 + ch - 76}" text-anchor="middle" font-size="16" fill="${T.sub}">檢視時刻：${esc(h.solarDate)}（虛歲 ${h.nominalAge != null ? h.nominalAge : '—'}）・${h.decadal.childhood ? '童限' : `大限${esc(h.decadal.stemBranch)}`}・流年${esc(h.yearly.stemBranch)}</text>`;
  }
  const legY = cy0 + ch - 36;
  const legStart = midX - 200;
  s += `<text x="${legStart - 20}" y="${legY}" text-anchor="end" font-size="16" fill="${T.sub}">四化／自化：</text>`;
  ['祿', '權', '科', '忌'].forEach((m, i) => {
    const lx = legStart + i * 105;
    s += mutagenBadge(lx, legY - 2, m, 18, palette);
    s += `<text x="${lx + 32}" y="${legY}" font-size="16" font-weight="700" fill="${palette[m]}">→${m}</text>`;
  });

  // 十二宮格
  for (const p of P) {
    const [x, py] = cellXY(p.branch);
    const inSF = sfSet.has(p.index);
    const isSel = p.index === sel;
    const isDec = !!(h && !h.decadal.childhood && h.decadal.palaceIndex === p.index);
    const fill = inSF ? T.cellAlt : T.cell;
    const stroke = p.isSoul ? T.soul : (isSel ? T.sel : T.line);
    const sw = p.isSoul ? 3 : (isSel ? 2.5 : 1.2);
    s += `<rect x="${x}" y="${py}" width="${CW}" height="${CH}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

    // 直排星曜列（左起依序：主星 → 輔星 → 雜曜；依星數自適應欄距，絕不截斷星曜）
    const starCols = [
      ...p.major.map((st) => ({ ...st, col: T.maj, bold: true, fs: 22 })),
      ...p.minor.map((st) => ({ ...st, col: st.type === 'tough' ? T.tough : T.min, bold: true, fs: 20 })),
      ...(p.adjective || []).map((nm) => ({ name: nm, brightness: '', mutagen: '', col: T.adj, bold: false, fs: 17 })),
    ];
    const nCols = starCols.length;
    const colGap = nCols > 8 ? Math.max(24, Math.floor((CW - 26) / nCols)) : 38;
    const fsScale = nCols > 10 ? 0.85 : 1;
    starCols.forEach((st, ci) => {
      const sx = x + 22 + ci * colGap;
      const fs = Math.round(st.fs * fsScale);
      let sy = py + 34;
      for (const chChar of st.name) {
        s += `<text x="${sx}" y="${sy}" text-anchor="middle" font-size="${fs}" font-weight="${st.bold ? 700 : 500}" fill="${st.col}">${esc(chChar)}</text>`;
        sy += fs + 2;
      }
      if (st.brightness) {
        s += `<text x="${sx}" y="${sy + 2}" text-anchor="middle" font-size="14" fill="${T.sub}">${esc(st.brightness)}</text>`;
        sy += 20;
      }
      if (st.mutagen) {
        const mc = palette[st.mutagen] || '#c0392b';
        s += `<rect x="${sx - 11}" y="${sy - 10}" width="22" height="22" rx="4" fill="${mc}"/>`;
        s += `<text x="${sx}" y="${sy + 6}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${esc(st.mutagen)}</text>`;
      }
    });

    // 身宮／來因宮印記
    if (p.isBody) {
      s += `<rect x="${x + CW - 36}" y="${py + 132}" width="26" height="50" rx="5" fill="none" stroke="${T.maj}" stroke-width="1.5"/>`;
      s += `<text x="${x + CW - 23}" y="${py + 152}" text-anchor="middle" font-size="14" font-weight="700" fill="${T.maj}">身</text>`;
      s += `<text x="${x + CW - 23}" y="${py + 172}" text-anchor="middle" font-size="14" font-weight="700" fill="${T.maj}">宮</text>`;
    }
    if (p.isOriginal) {
      const oy = p.isBody ? py + 188 : py + 132;
      s += `<rect x="${x + CW - 36}" y="${oy}" width="26" height="50" rx="5" fill="none" stroke="${T.soul}" stroke-width="1.5"/>`;
      s += `<text x="${x + CW - 23}" y="${oy + 20}" text-anchor="middle" font-size="14" font-weight="700" fill="${T.soul}">來</text>`;
      s += `<text x="${x + CW - 23}" y="${oy + 40}" text-anchor="middle" font-size="14" font-weight="700" fill="${T.soul}">因</text>`;
    }

    // 流年／小限虛歲列
    const midY = py + CH - 122;
    s += `<text x="${x + CW / 2}" y="${midY}" text-anchor="middle" font-size="13" fill="${T.sub}">流年: ${(p.yearlyAges || []).slice(0, 5).join(',')}</text>`;
    s += `<text x="${x + CW / 2}" y="${midY + 20}" text-anchor="middle" font-size="13" fill="${T.sub}">小限: ${(p.ages || []).slice(0, 5).join(',')}</text>`;

    // 底列左：三套十二神
    const gY = py + CH - 64;
    s += `<text x="${x + 14}" y="${gY}" font-size="15" font-weight="600" fill="${T.god}">${esc(p.boshi12)}</text>`;
    s += `<text x="${x + 14}" y="${gY + 22}" font-size="15" fill="${T.sub}">${esc(p.jiangqian12)}</text>`;
    s += `<text x="${x + 14}" y="${gY + 44}" font-size="15" fill="${T.sub}">${esc(p.suiqian12)}</text>`;

    // 底列中：大限與宮名
    if (p.decadal) {
      s += `<text x="${x + CW / 2}" y="${py + CH - 52}" text-anchor="middle" font-size="19" font-weight="${isDec ? 700 : 600}" fill="${isDec ? T.maj : T.ink}">${p.decadal[0]}~${p.decadal[1]}</text>`;
    }
    s += `<text x="${x + CW / 2}" y="${py + CH - 18}" text-anchor="middle" font-size="22" font-weight="700" fill="${p.isSoul ? T.maj : T.ink}">${esc(p.name)}</text>`;

    // 底列右：長生十二神＋干支（直排）
    const rx = x + CW - 24;
    const csChars = [...String(p.changsheng12 || '')];
    csChars.forEach((chC, idx) => {
      s += `<text x="${rx}" y="${py + CH - 84 - (csChars.length - 1 - idx) * 18}" text-anchor="middle" font-size="15" fill="${T.sub}">${esc(chC)}</text>`;
    });
    s += `<text x="${rx}" y="${py + CH - 46}" text-anchor="middle" font-size="20" font-weight="700" fill="${T.ink}">${esc(p.stem)}</text>`;
    s += `<text x="${rx}" y="${py + CH - 20}" text-anchor="middle" font-size="20" font-weight="700" fill="${T.ink}">${esc(p.branch)}</text>`;
  }

  // 自化箭頭（實心三角箭頭：離心貼外緣避開方位字、向心落於中宮安全邊距）
  const drawArrow = (x1, y1, x2, y2, color) => {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 13;
    const hw = 6;
    const bx = x2 - hl * Math.cos(ang);
    const by = y2 - hl * Math.sin(ang);
    const lx = bx - hw * Math.sin(ang);
    const ly = by + hw * Math.cos(ang);
    const rx = bx + hw * Math.sin(ang);
    const ry = by - hw * Math.cos(ang);
    s += '<g>'
      + `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`
      + `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}" fill="${color}"/>`
      + '</g>';
  };
  if (chart.rules && chart.rules.selfHuaMode !== 'off') {
    for (const p of P) {
      const [x, py] = cellXY(p.branch);
      const [c, r] = BRANCH_POS[p.branch];
      const sh = p.selfHua || { outward: [], inward: [] };
      // 離心向外（四角指入空白角、四邊錯開盤外方位字）
      sh.outward.forEach((o, k) => {
        const col = palette[o.mutagen] || '#c0392b';
        const dx = c === 0 ? -1 : c === 3 ? 1 : 0;
        const dy = r === 0 ? -1 : r === 3 ? 1 : 0;
        const norm = Math.hypot(dx, dy) || 1;
        const ux = dx / norm; const uy = dy / norm;
        const isCorner = (c === 0 || c === 3) && (r === 0 || r === 3);
        const shift = (k - (sh.outward.length - 1) / 2) * 18;
        let sx; let sy;
        if (isCorner) {
          sx = (c === 0 ? x : x + CW) - uy * shift;
          sy = (r === 0 ? py : py + CH) + ux * shift;
        } else if (r === 0 || r === 3) {
          sx = x + (c === 1 ? CW * 0.22 : CW * 0.78) + shift;
          sy = r === 0 ? py : py + CH;
        } else {
          sx = c === 0 ? x : x + CW;
          sy = py + (r === 1 ? CH * 0.22 : CH * 0.78) + shift;
        }
        drawArrow(sx, sy, sx + ux * 28, sy + uy * 28, col);
      });
      // 向心向內（切入中宮外緣安全邊距內，不壓住中宮資訊）
      if (chart.rules.selfHuaMode === 'both') {
        sh.inward.forEach((w, k) => {
          const col = palette[w.mutagen] || '#2569c4';
          const [ix, iy] = innerPt(p.branch);
          const [ox, oy] = innerPt(P[(p.index + 6) % 12].branch);
          const ddx = ox - ix; const ddy = oy - iy;
          const norm = Math.hypot(ddx, ddy) || 1;
          const ux = ddx / norm; const uy = ddy / norm;
          const shift = (k - (sh.inward.length - 1) / 2) * 18;
          const px = -uy * shift; const pyOff = ux * shift;
          drawArrow(ix + px, iy + pyOff, ix + px + ux * 34, iy + pyOff + uy * 34, col);
        });
      }
    }
  }

  s += `<text x="${W / 2}" y="${H - 18}" text-anchor="middle" font-size="15" fill="${T.faint}">排盤於瀏覽器本機完成・資料不上傳・傾向參考，非命定判斷</text>`;
  return {
    svg: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="${FONT}">${s}</svg>`,
    w: W,
    h: H,
  };
}

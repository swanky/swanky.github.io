// ziwei-page.js — 紫微頁：表單一改，首屏的十二宮盤和讀盤段跟著重排。
// 排盤用 ziwei-ui 的 collect／chartOf（和按下按鈕後的結果同一條路），這裡只管把結果說出來、畫出來。
// 頁面只載這一支，ziwei-ui 由這裡帶進來；改 ziwei-ui 要連下面的 ?v= 一起換。
import { collect, chartOf } from '../ziwei/ziwei-ui.js?v=20270102-1';
import { BRANCHES, sanFangSiZheng, bodyPalace, soulPalace } from '../ziwei/ziwei-engine.js';
import { MAJOR_TEXT, BRIGHTNESS_TEXT } from '../ziwei/ziwei-texts.js';
import { MUTAGEN_COLOR } from '../ziwei/ziwei-svg.js';
import { mountRead, mountSex } from './read.js?v=20261227-1';

const two = (n) => String(n).padStart(2, '0');
const gong = (name) => (name.endsWith('宮') ? name : `${name}宮`);
const stars = (p) => p.major.map((m) => m.name).join('、');
const level = (b) => (b === '不' ? '不得' : b); // 和命盤圖上的寫法一致

// 主星、宮位、四化不受性別影響，還沒選性別也能先排；只有大限要等選了才說
export function stateOf(inp) {
  const { chart } = chartOf({ ...inp, gender: inp.gender || 'male' }); const P = chart.palaces; const soul = soulPalace(chart); const sf = sanFangSiZheng(soul.index);
  return { inp, chart, P, soul, body: bodyPalace(chart), opp: P[sf.opposite], tri: [P[sf.trineA], P[sf.trineB]], empty: P.filter((p) => !p.major.length), when: `${inp.y} 年 ${inp.mo} 月 ${inp.d} 日 ${two(inp.h)}:${two(inp.mi)}` };
}

export function caption(s) {
  const who = s.soul.major.length ? `命宮的主星是${stars(s.soul)}` : `命宮沒有主星，借對宮的${stars(s.opp)}來看`;
  return `<b>${s.when} 的命盤</b><span>${who}，${s.chart.fiveElementsClass}</span>`;
}

export function answer(key, s) {
  const { chart, soul, opp, tri, body } = s; const h = chart.horoscope; const has = (p) => `${gong(p.name)}（${stars(p) || '空宮'}）`;
  switch (key) {
    case 'palaces': return `命宮在${soul.branch}，其他宮從這裡逆時針排過去`;
    case 'soul': return `命宮是金框那一格（${soul.stem}${soul.branch}），${soul.major.length ? `主星是${stars(soul)}` : '沒有主星'}`;
    case 'body': return `身宮和${gong(body.name)}在同一格`;
    case 'stars': { const p = soul.major.length ? soul : opp; return p.major.map((m) => `${m.name}（${MAJOR_TEXT[m.name].key}）`).join('、') + (p === soul ? '在命宮' : '在對宮，命宮借它來看'); }
    case 'bright': { const p = soul.major.length ? soul : opp; return p.major.filter((m) => m.brightness).map((m) => `${m.name}是「${level(m.brightness)}」，${BRIGHTNESS_TEXT[m.brightness]}`).join('；'); }
    case 'empty': return s.empty.length ? `${s.empty.map((p) => gong(p.name)).join('、')}沒有主星` : '十二宮都有主星';
    case 'sanfang': return `命宮要連著看${has(opp)}、${has(tri[0])}、${has(tri[1])}`;
    case 'sihua': return chart.birthMutagen.map((m) => `${m.star}化${m.mutagen}在${gong(m.palace)}`).join('、');
    case 'bureau': return `${chart.fiveElementsClass}，第一個大限從虛歲 ${soul.decadal[0]} 歲開始`;
    case 'luck': return s.inp.gender ? (h.decadal.childhood ? `虛歲 ${h.decadal.firstAge} 歲才進入第一個大限，現在還沒到` : h.decadal.range ? `現在走到${gong(h.decadal.palace)}，虛歲 ${h.decadal.range[0]} 到 ${h.decadal.range[1]} 歲` : '') : '選好性別，這裡就會寫出你現在走到哪一格';
    case 'year': return `今年（${h.yearly.stemBranch}年）落在${gong(h.yearly.palace)}`;
    default: return '';
  }
}

const SAY = {
  palaces: () => '一格一宮，宮名寫在左下角。',
  soul: () => '金框是命宮，讀盤從這一格開始。',
  body: (s) => (s.body === s.soul ? '圈著「身」的那一格就是身宮，這張盤剛好和命宮在同一格。' : '旁邊圈著「身」的那一格，就是身宮。'),
  stars: () => '大字是十四主星：紫色是紫微那一組，金色是天府那一組。',
  bright: () => '主星旁邊的小字，就是亮度。',
  empty: (s) => (s.empty.length ? '框起來的格子沒有主星，要看對面那一格。' : '這張盤每一格都有主星。'),
  sanfang: () => '三角形連的是三合，中間那條線連到對宮。',
  sihua: () => '有顏色的小圓標，就是四化。',
  bureau: () => '五行局寫在盤的中央。',
  luck: (s, small) => (s.inp.gender ? `右下角是每一格${small ? '從幾歲開始' : '管的歲數'}${s.chart.horoscope.decadal.childhood ? '' : '，框起來的是現在'}。` : '右下角是每一格管的歲數，選了性別才排得出來。'),
  year: () => '框起來的是今年走到的那一格。',
};
export const say = (key, s, small) => (SAY[key] ? SAY[key](s, small) : `這是 ${s.when} 的命盤。<a href="#ziwei-form">換成你的生日</a>，它會跟著變。`);

const CELL = { 巳: [0, 0], 午: [1, 0], 未: [2, 0], 申: [3, 0], 辰: [0, 1], 酉: [3, 1], 卯: [0, 2], 戌: [3, 2], 寅: [0, 3], 丑: [1, 3], 子: [2, 3], 亥: [3, 3] };
const ZIWEI_GROUP = ['紫微', '天機', '太陽', '武曲', '天同', '廉貞'];

// 讀盤用的圖：十二宮盤。每個零件寫好自己屬於哪些名詞
export function figure(s, small = false) {
  const { chart, P, soul, body, opp, tri, inp } = s; const h = chart.horoscope; const C = 225; const out = [];
  const f = small ? { star: 55, br: 33, bd: 19, minor: 33, name: 34, age: 28, mid: 34 } : { star: 41, br: 22, bd: 15, minor: 20, name: 27, age: 21, mid: 26 };
  const t = (x, y, size, txt, { k = '', c = '#232020', w = 600, a = 'start', serif, cls = serif ? 'sf' : '' } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${a}" fill="${c}"${k ? ` data-k="${k}"` : ''}${cls ? ` class="${cls}"` : ''}>${txt}</text>`;
  const badge = (m, x, y, k) => `<g class="bd" data-k="${k}"><circle cx="${x}" cy="${y}" r="${f.bd}" fill="${MUTAGEN_COLOR[m]}"/>${t(x, y + f.bd * 0.5, f.bd * 1.35, m, { c: '#fff', a: 'middle', serif: 1 })}</g>`;
  const xy = (p) => CELL[p.branch].map((v) => v * C); const four = [soul, opp, ...tri];
  const [sx, sy] = xy(soul); out.push(`<rect x="${sx}" y="${sy}" width="${C}" height="${C}" fill="#fff0c8" data-k="soul palaces sanfang"/>`);
  out.push(`<path d="M0 0H900V900H0ZM${C} 0V900M${C * 3} 0V900M0 ${C}H900M0 ${C * 3}H900M450 0V${C}M450 ${C * 3}V900M0 450H${C}M${C * 3} 450H900" fill="none" stroke="#bfae84" stroke-width="2"/>`);
  for (const p of P) {
    const [x, y] = xy(p); const base = ['palaces', p === soul && 'soul', p === body && 'body', four.includes(p) && 'sanfang'].filter(Boolean).join(' '); let ly = y + (small ? 62 : 54);
    const lead = p === (soul.major.length ? soul : opp);
    for (const m of p.major) {
      const k = `stars ${base.replace('palaces ', '').replace('palaces', '')}${lead ? ' bright' : ''}${m.mutagen ? ' sihua' : ''}`; let lx = x + 14;
      out.push(t(lx, ly, f.star, m.name, { k, serif: 1, c: ZIWEI_GROUP.includes(m.name) ? '#4b2fa8' : '#8a5d00' })); lx += f.star * 2 + 6;
      if (m.brightness) { out.push(t(lx, ly - 2, f.br, level(m.brightness), { k: 'bright', c: '#5a5344', w: 400 })); lx += f.br * level(m.brightness).length + 4; }
      if (m.mutagen) out.push(badge(m.mutagen, lx + f.bd, ly - f.star * 0.35, 'sihua')); ly += f.star * 1.14;
    }
    const minor = small ? p.minor.filter((m) => m.mutagen) : p.minor; let lx = x + 15; if (!p.major.length) ly = y + (small ? 62 : 44);
    for (const m of minor) { const w = f.minor * 2 + (m.mutagen ? f.bd * 2 + 4 : 0) + 7; if (lx + w > x + C) { lx = x + 15; ly += f.minor * 1.3; } out.push(t(lx, ly - (small ? 0 : 8), f.minor, m.name, { k: m.mutagen ? 'sihua' : 'minor', c: '#5a5344', w: 400 })); if (m.mutagen) out.push(badge(m.mutagen, lx + f.minor * 2 + f.bd + 2, ly - (small ? 12 : 15), 'sihua')); lx += w; }
    const by = y + C - 17; out.push(t(x + 14, by, f.name, p.name, { k: `${base}${p.major.concat(p.minor).some((m) => m.mutagen) ? ' sihua' : ''}${p.major.length ? '' : ' empty'}${p.index === h.yearly.palaceIndex ? ' year' : ''}${inp.gender && !h.decadal.childhood && p.index === h.decadal.palaceIndex ? ' luck' : ''}`, c: p === soul ? '#8a5d00' : '#232020', w: 700, cls: 'nm' }));
    if (p === body) { const bx = x + 14 + f.name * 2 + f.name * 0.75; out.push(`<g data-k="body"><circle cx="${bx}" cy="${by - f.name * 0.36}" r="${f.name * 0.62}" fill="none" stroke="#8a5d00" stroke-width="2.5"/>${t(bx, by - f.name * 0.03, f.name * 0.84, '身', { c: '#8a5d00', a: 'middle', serif: 1 })}</g>`); }
    if (inp.gender && p.decadal) out.push(t(x + C - 12, by, f.age, small ? `${p.decadal[0]} 歲` : `${p.decadal[0]}–${p.decadal[1]}`, { k: `luck${p === soul ? ' bureau' : ''}`, c: '#5a5344', w: 400, a: 'end' }));
  }
  out.push(t(450, small ? 388 : 372, f.mid, `${inp.y} 年 ${inp.mo} 月 ${inp.d} 日`, { k: 'base', a: 'middle', w: 400, c: '#5a5344' }), t(450, small ? 430 : 408, f.mid, `農曆${chart.lunarDate.replace(/^.*年/, '')}　${chart.timeName}`, { k: 'base', a: 'middle', w: 400, c: '#5a5344' }));
  out.push(t(450, small ? 520 : 498, small ? 82 : 72, chart.fiveElementsClass, { k: 'bureau', a: 'middle', serif: 1 }));
  ['祿', '權', '科', '忌'].forEach((m, i) => out.push(badge(m, 450 + (i - 1.5) * 104, 584, 'sihua'), t(450 + (i - 1.5) * 104, 584 + f.bd + (small ? 36 : 28), small ? 32 : 23, ['資源', '主導', '名聲', '課題'][i], { k: 'sihua', a: 'middle', w: 400, c: '#5a5344' })));
  const pt = (p) => xy(p).map((v) => Math.max(C, Math.min(C * 3, v + C / 2))).join(' ');
  out.push(`<path class="fr" data-k="sanfang" d="M${pt(soul)}L${pt(tri[0])}L${pt(tri[1])}ZM${pt(soul)}L${pt(opp)}"/>`);
  const frame = (p, k) => { const [x, y] = xy(p); out.push(`<rect class="fr" data-k="${k}" x="${x + 3}" y="${y + 3}" width="${C - 6}" height="${C - 6}"/>`); };
  frame(soul, 'soul'); frame(body, 'body'); four.forEach((p) => frame(p, 'sanfang')); s.empty.forEach((p) => frame(p, 'empty')); frame(P[h.yearly.palaceIndex], 'year'); if (inp.gender && !h.decadal.childhood && P[h.decadal.palaceIndex]) frame(P[h.decadal.palaceIndex], 'luck');
  return `<svg viewBox="-3 -3 906 906" role="img" aria-label="${s.when} 的紫微命盤">${out.join('')}</svg>`;
}

async function start() {
  const root = document.querySelector('[data-page="ziwei"]'); if (!root) return;
  const [{ Palaces }, { fontReady }] = await Promise.all([import('./palaces.js'), import('./stage.js')]);
  const show = mountRead(root.querySelector('[data-read]'), { draw: figure, say, answer, zoom: 1.28 }); mountSex(root, 'ziwei-gender');
  const skies = [...root.querySelectorAll('[data-obs]')].map((b) => new Palaces(b)); const cap = root.querySelector('[data-obs-say]'); let key = '';
  const update = () => {
    const inp = collect(); const k = JSON.stringify([inp.y, inp.mo, inp.d, inp.h, inp.mi, inp.city?.zh, inp.gender, inp.useTrueSolar]); if (k === key || !inp.city) return;
    let s; try { s = stateOf(inp); } catch { return; } key = k;
    skies.forEach((v) => v.set(s.chart)); cap.innerHTML = caption(s); show(s);
  };
  const form = root.querySelector('[data-form]'); ['change', 'input'].forEach((ev) => form.addEventListener(ev, () => setTimeout(update, 30)));
  await fontReady(); update();
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); }

// hub-page.js — 自我探索首頁：填一次生日，天球儀轉到那一刻，四套系統各給一句答案，再把生日帶進各工具。
// 計算全用各工具自己的引擎，句子全用各工具既有的說明；性別只影響八字大運和紫微大限，這頁用不到，固定填 male。
import { computeChart } from '../human-design/hd-engine.js';
import { TYPES, PROFILES, PLANETS } from '../human-design/hd-data-texts.js';
import { computeChartFromBirth } from '../astrology/astro-chart.js';
import { SIGN_TEXTS } from '../astrology/astro-text-signs.js';
import { computePillarsFromBirth, gregorianToCJDN, dayGzFromCJDN } from '../bazi/bazi-pillars.js';
import { analyzeChart } from '../bazi/bazi-shishen.js';
import { GAN, ZHI, GAN_WUXING, ganOf, zhiOf } from '../bazi/bazi-ganzhi.js';
import { DAY_MASTER, WUXING_TODAY } from '../bazi/bazi-data-texts.js';
import { computeZiwei, soulPalace, sanFangSiZheng } from '../ziwei/ziwei-engine.js';
import { MAJOR_TEXT } from '../ziwei/ziwei-texts.js';
import { computeNumerology } from '../numerology/numerology-core.js';
import { NUM_TEXTS } from '../numerology/numerology-data-texts.js';
import { CITIES } from '../core/core-cities.js';
import { fillBirthSelects } from '../core/core-form.js';
import { saveBirth } from '../core/core-birth-handoff.js';

const two = (n) => String(n).padStart(2, '0');
const first = (t) => `${t.split('。')[0]}。`;

export function chartsOf(b, { ziwei = true } = {}) {
  const t = { year: b.y, month: b.mo, day: b.d, hour: b.unknown ? 12 : b.h, minute: b.unknown ? 0 : b.mi, tz: b.city.tz };
  const bazi = computePillarsFromBirth({ ...t, gender: 'male', noTime: b.unknown }); let edge = {};
  if (b.unknown) { // 不知道時辰時用正午算；同一天頭尾答案不同的項目要講明
    const [p, q] = [[0, 0], [23, 59]].map(([hour, minute]) => { const u = { ...t, hour, minute }; const a = computeChartFromBirth({ ...u, lat: b.city.lat, lon: b.city.lon, noTime: true }).points; return { sun: a.sun.sign, moon: a.moon.sign, jie: computePillarsFromBirth({ ...u, gender: 'male', noTime: true }).meta.jieName }; });
    edge = { sun: p.sun !== q.sun, moon: p.moon !== q.moon, jie: p.jie !== q.jie };
  }
  return {
    b, edge, bazi, astro: computeChartFromBirth({ ...t, lat: b.city.lat, lon: b.city.lon, houseSystem: 'whole', noTime: b.unknown }),
    hd: b.unknown ? null : computeChart(t), analysis: analyzeChart(bazi.pillars),
    ziwei: b.unknown || !ziwei ? null : computeZiwei({ ...t, gender: 'male' }),
  };
}

const needTime = (small) => ({ big: '還要出生時間', small, text: '' });

// 每一套的答案：big 一眼看到的、small 補充、text 站上既有的白話說明
export function readings({ b, edge, hd, astro, bazi, analysis, ziwei }) {
  const a = astro.points; const out = {};
  const noAsc = edge.sun ? '這天太陽剛好換星座，要有時間才準' : edge.moon ? '有出生時間，上升和月亮才看得準' : `月亮${a.moon.signZh}；有出生時間，才看得到上升`;
  out.hd = hd ? { big: TYPES[hd.type].nameZh, small: `人生角色 ${PROFILES[hd.profile] ? PROFILES[hd.profile].nameZh : hd.profile}`, text: first(TYPES[hd.type].desc) } : needTime('不確定的話，進去可以先試算');
  out.astro = { big: `太陽${a.sun.signZh}`, small: a.asc ? `上升${a.asc.signZh}，月亮${a.moon.signZh}` : noAsc, text: `${a.sun.signZh}的關鍵字是「${SIGN_TEXTS[a.sun.sign].keyword}」：${first(SIGN_TEXTS[a.sun.sign].trait)}` };
  out.bazi = { big: `日主${analysis.dayGanName}${analysis.dayWuxing}`, small: edge.jie ? '這天剛好換節氣，要有時間才準' : `${bazi.meta.jieName}之後出生${b.unknown ? '；晚上 11 點後出生，日主要看隔天' : ''}`, text: first(DAY_MASTER[analysis.dayGanName]) };
  if (b.unknown) out.ziwei = needTime('時辰不確定時，這一套排不準');
  else if (ziwei) {
    const soul = soulPalace(ziwei); const from = soul.major.length ? soul : ziwei.palaces[sanFangSiZheng(soul.index).opposite]; const names = from.major.map((m) => m.name);
    out.ziwei = { big: from === soul ? `命宮${names.join('、')}` : '命宮空宮', small: `${from === soul ? '' : `沒有主星，借對宮的${names.join('、')}來看；`}農曆${ziwei.lunarDate.replace(/^.*年/, '')}`, text: `${names[0]}（${MAJOR_TEXT[names[0]].key}）：${MAJOR_TEXT[names[0]].text}` };
  } else out.ziwei = null;
  return out;
}

export function caption({ b, astro }) {
  const a = astro.points; const place = b.city.zh;
  return `<b>${b.y} 年 ${b.mo} 月 ${b.d} 日${b.unknown ? '正午' : ` ${two(b.h)}:${two(b.mi)} `}的天空</b><span>在${place}看，太陽走到${a.sun.signZh}${a.asc ? `，東方升起的是${a.asc.signZh}` : ''}</span>`;
}

// 表單下面那段的開頭：現在看的是誰的盤
export function whose({ b }, touched) {
  const when = `${b.y} 年 ${b.mo} 月 ${b.d} 日${b.unknown ? '' : ` ${two(b.h)}:${two(b.mi)}`}`;
  return touched ? `下面是 ${when} 在${b.city.zh}出生的四種讀法。` : `現在顯示的是示範日期 ${when}；改上面的生日，下面會跟著換。`;
}

// 今日五行：和 bazi-daily.js 同一套算法（日柱的天干屬哪一行）
export function today(now = new Date()) {
  const gz = dayGzFromCJDN(gregorianToCJDN(now.getFullYear(), now.getMonth() + 1, now.getDate())); const g = ganOf(gz);
  return { name: `${GAN[g]}${ZHI[zhiOf(gz)]}`, line: `今天是${GAN[g]}${ZHI[zhiOf(gz)]}日。${WUXING_TODAY[GAN_WUXING[g]]}` };
}

async function start() {
  const root = document.querySelector('[data-page="hub"]'); if (!root) return;
  const $ = (n) => document.getElementById(`hub-${n}`); const KEEP = 'swk:hub-birth'; let touched = false;
  fillBirthSelects('hub', { requireLatLon: true }); $('y').value = 1990;
  const lock = () => { $('h').disabled = $('mi').disabled = $('time-unknown').checked; };
  try { const k = JSON.parse(sessionStorage.getItem(KEEP) || 'null'); if (k) { touched = true; for (const n of ['y', 'mo', 'd', 'h', 'mi', 'city']) $(n).value = k[n]; $('time-unknown').checked = !!k.unknown; $('mo').dispatchEvent(new Event('change')); } } catch { /* 沒存到就用預設的日期 */ }
  lock();
  const collect = () => ({ y: +$('y').value, mo: +$('mo').value, d: +$('d').value, h: +$('h').value, mi: +$('mi').value, unknown: $('time-unknown').checked, city: CITIES[+$('city').value] });

  const [{ Armillary, Zodiac, siderealTime }, { Pillars }, { Palaces }, { fontReady }, { Sky }] = await Promise.all([import('./hub.js'), import('./pillars.js'), import('./palaces.js'), import('./stage.js'), import('../human-design/hd-sky.js?v=20261226-2')]);
  await fontReady();
  const box = (k) => root.querySelector(`[data-dial="${k}"]`); const globes = [...root.querySelectorAll('[data-obs]')].map((el) => new Armillary(el));
  const dial = { astro: new Zodiac(box('astro'), { lite: true }), bazi: new Pillars(box('bazi'), { lite: true }), ziwei: new Palaces(box('ziwei'), { lite: true }), hd: new Sky(box('hd')) };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const say = root.querySelector('[data-obs-say]'); let key = ''; let ready = false; let last = null;
  const rise = root.querySelector('.hs__key span:nth-child(3)'); const put = (attr, k, v) => root.querySelectorAll(`[data-${attr}="${k}"]`).forEach((el) => { el.textContent = v; });

  // 人類圖那一段的大圖：快捲到了才載入繪圖程式，用同一個生日畫
  const who = root.querySelector('[data-who]'); const map = root.querySelector('[data-map]'); const mapSay = root.querySelector('[data-map-say]'); let chart = null; let when = ''; let near = false;
  const bodygraph = async () => {
    if (!near) return; const c = chart; if (!c) { map.style.opacity = 0.25; mapSay.textContent = '人類圖要有出生時間才看得準。不確定的話，進去可以先試算。'; return; }
    const [{ toHumanDesignChart }, { renderBodygraph }] = await Promise.all([import('../human-design/hd-adapter.js'), import('../human-design/hd-bodygraph.js')]); if (c !== chart) return;
    map.style.opacity = ''; map.innerHTML = renderBodygraph(toHumanDesignChart(c), { theme: 'modern', background: false, ariaLabel: `${when}的人類圖` });
    const svg = map.firstElementChild; svg.setAttribute('viewBox', '50 84 900 1232'); svg.removeAttribute('width'); svg.removeAttribute('height');
    mapSay.textContent = `${touched ? '你的圖：' : '示範：'}${when}，${TYPES[c.type].nameZh}，${c.definedChannels.length} 條通道接通`;
  };
  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { near = true; io.disconnect(); bodygraph(); } }, { rootMargin: '500px' }).observe(map);
  const fan = root.querySelector('[data-fan]'); fan.classList.add('is-shut'); new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { fan.classList.remove('is-shut'); io.disconnect(); } }, { threshold: 0.5 }).observe(fan);

  const update = (force) => {
    const b = collect(); const k = JSON.stringify([b.y, b.mo, b.d, b.h, b.mi, b.unknown, b.city?.zh]); if ((k === key && !force) || !b.city) return;
    let c; try { c = chartsOf(b, { ziwei: ready }); } catch { return; } key = k; last = b;
    const p = c.astro.points; const lons = Object.fromEntries(['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'].map((n) => [n, p[n].lon])); const asc = p.asc ? p.asc.lon : null;
    if (!force) { const sky = { lst: siderealTime(c.astro.meta.utcMs, b.city.lon), lat: b.city.lat, lons, asc }; globes.forEach((g) => g.set(sky)); dial.astro.set({ lons, asc }); dial.bazi.set(c.bazi, c.analysis); say.innerHTML = caption(c); }
    // 不確定時辰：這兩張變淡；還沒畫過就先用正午墊一張，免得留白
    const pic = b.unknown && (!dial.hd.lons || (ready && !dial.ziwei.data)) ? chartsOf({ ...b, unknown: false, h: 12, mi: 0 }, { ziwei: ready }) : c;
    if (pic.hd && (!force || !dial.hd.lons)) dial.hd.go([...PLANETS.map((q) => pic.hd.personality[q.id].lon), ...PLANETS.map((q) => pic.hd.design[q.id].lon)], still);
    if (pic.ziwei) dial.ziwei.set(pic.ziwei);
    root.classList.toggle('no-time', b.unknown); rise.hidden = b.unknown;
    for (const [s, r] of Object.entries(readings(c))) { put('big', s, r ? r.big : '…'); put('small', s, r ? r.small : ''); put('text', s, r ? r.text : ''); }
    const n = computeNumerology(b); put('live', 'numerology', `這天出生的生命靈數是 ${n.lifePath}，關鍵字「${NUM_TEXTS[n.lifePath].keyword}」`); put('live', 'numerology-n', n.lifePath);
    who.textContent = whose(c, touched); chart = c.hd; when = `${b.y} 年 ${b.mo} 月 ${b.d} 日${b.unknown ? '' : ` ${two(b.h)}:${two(b.mi)}`}`; bodygraph();
  };
  const day = today(); put('live', 'wuxing-daily', day.line); put('live', 'wuxing-daily-n', day.name);

  const form = root.querySelector('[data-form]');
  ['change', 'input'].forEach((ev) => form.addEventListener(ev, () => { touched = true; lock(); try { sessionStorage.setItem(KEEP, JSON.stringify(Object.fromEntries([...['y', 'mo', 'd', 'h', 'mi', 'city'].map((n) => [n, $(n).value]), ['unknown', $('time-unknown').checked]]))); } catch { /* 隱私模式 */ } setTimeout(update, 30); }));
  $('compute').addEventListener('click', () => { touched = true; update(); update(true); document.getElementById('cat-birth-map').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); if (window.gtag) window.gtag('event', 'explore_hub_compute', { unknown_time: $('time-unknown').checked }); });
  // 帶著生日進各工具；沒動過表單就不帶，免得把示範日期當成訪客填的
  root.addEventListener('click', (e) => {
    const link = e.target.closest('[data-carry]'); if (!link || !touched || !last) return;
    if (link.getAttribute('href').includes('/relationship/')) { // 合盤頁讀的是另一個欄位格式，填進「你」那一邊
      try { sessionStorage.setItem('hd:composite:a', JSON.stringify({ date: `${last.y}-${two(last.mo)}-${two(last.d)}`, time: last.unknown ? '12:00' : `${two(last.h)}:${two(last.mi)}`, tz: last.city.tz, offsetMinutes: null, place: last.city.zh, name: null, unknownTime: last.unknown })); } catch { /* 隱私模式照樣開頁面 */ }
      return;
    }
    saveBirth({ year: last.y, month: last.mo, day: last.d, hour: last.h, minute: last.mi, unknownTime: last.unknown, place: last.city.zh, name: '', from: 'explore' });
  });
  update();

  // 紫微的排盤元件將近 500 KB，等首屏畫好再載
  const load = () => { const s = document.createElement('script'); s.src = root.dataset.iztro; s.onload = () => { ready = true; update(true); }; document.head.append(s); };
  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 2500 }); else setTimeout(load, 1200);
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); }

// hub.js — 技術顧問首頁的沙盤：挑一題，路線亮到對應的山頭。題目在 _data/advisory.yml，順序＝下面 PEAKS 的前六座。
import { Terrain } from './terrain.js?v=20261226-1';

// [x, y, 高, 寬, 深]；前三座 AI、後三座 Web3，最後一座只當背景。鏡頭參數對齊插畫裡的桌面（誤差 2 像素內）
const PEAKS = [[-.27, -.12, .17, .18, .17], [-.62, .1, .36, .27, .27], [-.24, .46, .44, .3, .28], [.3, -.2, .17, .17, .17], [.66, .06, .24, .2, .2], [.2, .3, .34, .25, .23], [.0, .72, .2, .2, .18]];
const WAY = [[[-.02, -.55], [-.16, -.36]], [[-.05, -.52], [-.28, -.34], [-.5, -.14]], [[.02, -.5], [-.06, -.2], [-.02, .12], [-.14, .3]], [[.05, -.6], [.17, -.42]], [[.1, -.58], [.38, -.44], [.6, -.18]], [[.03, -.5], [.06, -.2], [.1, .08]]];
const box = document.getElementById('sv-map'); const stage = document.getElementById('table');
const qs = [...document.querySelectorAll('[data-q]')]; const pins = [...document.querySelectorAll('[data-pin]')];
const small = matchMedia('(max-width: 1199px)').matches;
const map = new Terrain(box, { stage, disc: 1, rough: 2.1, rim: .25, lo: [-1, -1], hi: [1, 1], levels: 40, top: .44, amp: .05, sway: 0, grid: small ? [170, 170] : [280, 280], road: small ? 11 : 13, tone: ['#5fa2ff', '#ffc93d'], hills: PEAKS.map(([x, y, a, w, d]) => ({ x, y, a, w, d })), cam: { eye: [0, -3.1686 * Math.cos(.2615), 3.1686 * Math.sin(.2615)], at: [0, 0, 0], fov: .5459, shift: [-.0495, -.3202] } });
const tops = pins.map((_, i) => map.summit(i));
map.marks.push((t) => pins.forEach((p, i) => { const s = t.spot(...tops[i]); p.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`; }));

let now = -1;
function pick(i, ask) {
  if (i === now) return; now = i;
  qs.forEach((b, k) => { b.setAttribute('aria-expanded', String(k === i)); document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-on', k === i); });
  pins.forEach((p, k) => p.classList.toggle('is-on', k === i));
  PEAKS.forEach(([, , a], k) => { if (k < 6) map.raise(k, a * (k === i ? 1.12 : 1)); });
  map.route([[0, -.8], ...WAY[i], tops[i]]); map.walk(1);
  if (ask && window.gtag) window.gtag('event', 'advisory_decide', { place: 'technical_hub', choice: qs[i].dataset.id, from_page: location.pathname });
}
qs.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));
pins.forEach((p, i) => p.addEventListener('click', () => pick(i, true)));
pick(0);

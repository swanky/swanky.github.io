// palaces.js — 紫微的儀器：立起來的十二宮盤。
// 金框是命宮，金線連到對宮和兩個三合宮。換了生日，十四顆主星飛到新的宮位，十二個宮名沿著盤面滑過去。
// 只負責畫：哪顆星在哪一宮、誰有四化，都由 computeZiwei 給。
import { Stage, SERIF, GOLD, LINE, WUXING_INK, ease, mod } from './stage.js';
import { BRANCHES, sanFangSiZheng } from '../ziwei/ziwei-engine.js';

const C = 226, H = C * 2;
const CELL = [[2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]]; // 子、丑、寅……亥
const mid = (b) => [CELL[b][0] * C - H + C / 2, CELL[b][1] * C - H + C / 2];
const inner = (b) => mid(b).map((v) => Math.max(-C, Math.min(C, v))); // 宮位靠中央的那一側
const walk = (u) => { const i = Math.floor(u); const a = mid(mod(i, 12)); const b = mid(mod(i + 1, 12)); return a.map((v, k) => v + (b[k] - v) * (u - i)); };
const bend = (a, c, b, t) => { const u = 1 - t; return u * u * a + 2 * u * t * c + t * t * b; };
const ZIWEI_GROUP = ['紫微', '天機', '太陽', '武曲', '天同', '廉貞']; // 其餘八顆屬於天府那一組
const inkOf = (star) => (ZIWEI_GROUP.includes(star) ? '208,190,255' : '255,226,158');
const MUT = { 祿: '110,222,152', 權: '255,166,92', 科: '122,188,255', 忌: '255,128,114' };

export class Palaces extends Stage {
  constructor(box, opt) { super(box, opt); this.stars = new Map(); this.names = new Map(); this.hot = new Float32Array(12); this.warm = new Float32Array(12); this.flow = 0; }

  base(g) {
    const big = this.lite || this.small; const bg = g.createLinearGradient(-H, -H, H, H);
    bg.addColorStop(0, 'rgba(52,38,140,.66)'); bg.addColorStop(0.5, 'rgba(18,13,78,.72)'); bg.addColorStop(1, 'rgba(12,8,58,.82)');
    g.fillStyle = bg; g.beginPath(); g.roundRect(-H - 12, -H - 12, H * 2 + 24, H * 2 + 24, 28); g.fill();
    g.strokeStyle = `rgba(${GOLD},.9)`; g.lineWidth = big ? 6 : 2.4; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let b = 0; b < 12; b++) {
      const [x, y] = mid(b); g.fillStyle = 'rgba(160,170,255,.075)'; g.strokeStyle = `rgba(${LINE},.34)`; g.lineWidth = big ? 3 : 1.3;
      g.beginPath(); g.roundRect(x - C / 2 + 5, y - C / 2 + 5, C - 10, C - 10, 16); g.fill(); g.stroke();
      if (!big) { g.fillStyle = `rgba(${LINE},.55)`; g.font = `600 23px ${SERIF}`; g.fillText(BRANCHES[b], x - C / 2 + 27, y + 86); }
    }
  }

  set(chart) {
    const first = !this.data; const now = performance.now(); const big = this.small; const branch = (i) => BRANCHES.indexOf(chart.palaces[i].branch);
    const soul = chart.palaces.find((p) => p.isSoul); const sf = sanFangSiZheng(soul.index); const minor = [];
    let k = 0;
    for (const p of chart.palaces) {
      const b = BRANCHES.indexOf(p.branch); const [x, y] = mid(b);
      const n = this.names.get(p.name) || { u: b }; n.to = n.u + mod(b - n.u + 6, 12) - 6; n.soul = p.isSoul; n.body = p.isBody; this.names.set(p.name, n);
      p.major.forEach((st, i) => {
        const s = this.stars.get(st.name) || { x1: 0, y1: 0, ph: k * 1.7 }; const x1 = x + (i - (p.major.length - 1) / 2) * (big ? 100 : 88); const y1 = y - (big ? 24 : 34); s.mut = st.mutagen;
        if (s.x1 !== x1 || s.y1 !== y1) {
          const [a, c] = this.place(s, now); const mx = (a + x1) / 2; const my = (c + y1) / 2;
          Object.assign(s, { x0: a, y0: c, x1, y1, cx: mx * 0.4 - (y1 - c) * 0.3, cy: my * 0.4 + (x1 - a) * 0.3, t0: now + (first ? 250 + k * 70 : k * 30), len: first ? 1500 : 1150 }); // 往盤中央彎過去
        }
        this.stars.set(st.name, s); k += 1;
      });
      minor.push({ x, y, list: p.minor.map((m) => m.mutagen) });
    }
    this.data = { soul: branch(soul.index), square: [sf.self, sf.opposite, sf.trineA, sf.trineB].map(branch), minor, bureau: chart.fiveElementsClass };
    this.flow = 0; this.wake();
  }

  place(s, now) { if (s.len == null) return [s.x1, s.y1, 1]; const t = this.still ? 1 : ease((now - s.t0) / s.len); return [bend(s.x0, s.cx, s.x1, t), bend(s.y0, s.cy, s.y1, t), t]; }

  badge(m, x, y, r) { const g = this.g; g.fillStyle = `rgb(${MUT[m]})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#0d0a3a'; g.font = `600 ${r * 1.36}px ${SERIF}`; g.fillText(m, x, y + r * 0.08); }

  frame(g, dt, sec) {
    const { data: d, lite, show } = this; const big = lite || this.small; const now = performance.now();
    this.flow = this.to(this.flow, 1, 1.3, dt);
    for (let b = 0; b < 12; b++) {
      this.hot[b] = this.to(this.hot[b], b === d.soul ? 1 : 0, 4, dt); this.warm[b] = this.to(this.warm[b], d.square.includes(b) ? 1 : 0, 4, dt);
      if (this.warm[b] < 0.02) continue; const [x, y] = mid(b); g.beginPath(); g.roundRect(x - C / 2 + 5, y - C / 2 + 5, C - 10, C - 10, 16);
      g.globalAlpha = (0.1 * this.warm[b] + 0.12 * this.hot[b]) * show; g.fillStyle = `rgb(${GOLD})`; g.fill();
      g.globalAlpha = (0.4 * this.warm[b] + 0.6 * this.hot[b]) * show; g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = (big ? 4 : 1.6) + this.hot[b] * (big ? 8 : 3.4); g.stroke();
    }

    // 三方四正：三合是三角形，對宮是中間那條線
    const [me, opp, a, b] = d.square.map(inner); g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = big ? 5 : 2;
    g.globalAlpha = 0.62 * this.flow * show; g.beginPath(); g.moveTo(...me); g.lineTo(...a); g.lineTo(...b); g.closePath(); g.moveTo(...me); g.lineTo(...opp); g.stroke();
    const veil = g.createRadialGradient(0, 0, 30, 0, 0, 170); veil.addColorStop(0, 'rgba(16,11,72,.96)'); veil.addColorStop(0.62, 'rgba(16,11,72,.8)'); veil.addColorStop(1, 'rgba(16,11,72,0)'); g.globalAlpha = show; g.fillStyle = veil; g.fillRect(-170, -170, 340, 340);
    const wu = WUXING_INK[d.bureau[0]]; g.globalCompositeOperation = 'lighter'; this.dot(wu, 0, 0, 190, 0.2 * this.flow);
    if (!this.still) [opp, a, b].forEach((p, i) => { const t = (sec * 0.3 + i / 3) % 1; this.dot(GOLD, me[0] + (p[0] - me[0]) * t, me[1] + (p[1] - me[1]) * t, big ? 34 : 20, Math.sin(Math.PI * t) * this.flow); });
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = this.flow * show; g.fillStyle = `rgb(${wu})`; g.font = `600 ${lite ? 122 : big ? 118 : 86}px ${SERIF}`; if (lite) { g.strokeStyle = 'rgba(6,12,66,.95)'; g.lineWidth = 30; g.strokeText(d.bureau, 0, 4); } g.fillText(d.bureau, 0, 4);

    // 宮名沿著十二格滑動；輔星是右邊的小點
    if (!big) {
      for (const [name, n] of this.names) {
        n.u = this.to(n.u, n.to, 3.4, dt); const [x, y] = walk(n.u); g.globalAlpha = show; g.fillStyle = n.soul ? `rgb(${GOLD})` : '#d9dffd'; g.font = `600 ${n.soul ? 36 : 31}px ${SERIF}`; g.fillText(name, x + 4, y + 85);
        if (n.body) { g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x + 66, y + 84, 17, 0, 7); g.stroke(); g.fillStyle = `rgb(${GOLD})`; g.font = `600 22px ${SERIF}`; g.fillText('身', x + 66, y + 85); }
      }
      for (const { x, y, list } of d.minor) list.forEach((m, i) => { const py = y - 86 + i * 25; g.globalAlpha = this.flow * show; if (m) this.badge(m, x + 92, py, 12.5); else { this.dot('226,232,255', x + 92, py, 13, 0.55 * this.flow); g.globalAlpha = this.flow * show; g.fillStyle = '#eef1ff'; g.beginPath(); g.arc(x + 92, py, 2.8, 0, 7); g.fill(); } });
    }

    // 十四顆主星
    const f = big ? 76 : 57;
    for (const [name, s] of this.stars) {
      const [x, y, t] = this.place(s, now); const ink = inkOf(name); g.globalCompositeOperation = 'lighter';
      if (t < 0.995 && !this.still) for (let j = 1; j < 10; j++) { const q = ease((now - s.t0 - j * 24) / s.len); this.dot(ink, bend(s.x0, s.cx, s.x1, q), bend(s.y0, s.cy, s.y1, q), 40 - j * 3, 0.5 * (1 - j / 10)); }
      this.dot(ink, x, y, lite ? 74 : 100, (0.24 + 0.07 * Math.sin(sec * 1.3 + s.ph)) * (t < 0.995 ? 2 : 1)); g.globalCompositeOperation = 'source-over';
      g.globalAlpha = (0.35 + 0.65 * t) * show; g.fillStyle = `rgb(${ink})`;
      if (lite) { g.beginPath(); g.arc(x, y + 24, 19, 0, 7); g.fill(); continue; }
      g.font = `600 ${f}px ${SERIF}`; g.fillText(name[0], x, y - f * 0.5); g.fillText(name[1], x, y + f * 0.5);
      if (s.mut && t > 0.9) this.badge(s.mut, x, y + f + (big ? 28 : 19), big ? 25 : 16);
    }
    this.motes(sec);
  }
}

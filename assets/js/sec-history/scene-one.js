/* 第一針：旗語塔（1834）與 Enigma。Enigma 是照 I、II、III 號轉盤與 B 型反射器的接線真的算，測試值 AAAAA → BDZGO */
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', num = (s) => [...s].map((c) => c.charCodeAt(0) - 65);
const FW = ['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'AJDKSIRUXBLHWTMCQGZNPYFVOE', 'BDFHJLCPRTXVZNYEIWGAKMUSQO'].map(num), NOTCH = [16, 4, 21], REF = num('YRUHQSLDPXNGOKMIEBFZCWVJAT');
const BW = FW.map((a) => { const o = []; a.forEach((v, i) => { o[v] = i; }); return o; });
export const turn = (p) => { const q = [...p]; if (q[1] === NOTCH[1]) { q[0]++; q[1]++; } else if (q[2] === NOTCH[2]) q[1]++; q[2]++; return q.map((v) => v % 26); };
/* 一個字母走過的每一個接點：進三層、折返、出三層 */
export const trace = (k, p) => {
  const out = [k], go = (w, j) => { k = (w[j][(k + p[j]) % 26] - p[j] + 26) % 26; out.push(k); };
  go(FW, 2); go(FW, 1); go(FW, 0); k = REF[k]; out.push(k); go(BW, 0); go(BW, 1); go(BW, 2); return out;
};
export const encipher = (text, pos = [0, 0, 0]) => { let p = pos, s = ''; for (const c of num(text)) { p = turn(p); s += AB[trace(c, p)[7]]; } return s; };

export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  /* ---------------- 旗語塔 ---------------- */
  const D = Math.PI / 180;
  const SYM = [
    { ch: '一', a: 0, b: -90, c: 90 }, { ch: '切', a: 45, b: 0, c: -90 }, { ch: '漲', a: -45, b: 90, c: 0, bad: 1 },
    { ch: '退格', a: 90, b: 45, c: -45, back: 1 }, { ch: '如', a: 0, b: 45, c: 135 }, { ch: '常', a: -45, b: -90, c: 180 }
  ], REST = { a: 90, b: 90, c: -90 };

  scene('semaphore', {
    layout(s) { const m = s.mob, n = m ? 4 : 5; s.d.n = n; s.d.x = Array.from({ length: n }, (_, i) => s.w * lerp(m ? 0.12 : 0.09, m ? 0.88 : 0.9, i / (n - 1))); s.d.ridge = (x) => s.h * (m ? 0.5 : 0.545) + Math.sin(x / s.w * 7.4 + 0.6) * 11 - Math.sin(x / s.w * 3.1) * 12; },
    bg: 'plain',
    backdrop(s, g) {
      const { w, h } = s, r = seeded(18), l = g.createLinearGradient(0, 0, 0, h * 0.6); l.addColorStop(0, '#0a1030'); l.addColorStop(0.55, '#26387f'); l.addColorStop(0.86, '#6a7cc6'); l.addColorStop(1, '#b7bfe9'); g.fillStyle = l; g.fillRect(0, 0, w, h * 0.62);
      g.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { g.globalAlpha = 0.15 + r() * 0.5; g.fillRect(r() * w, r() * h * 0.26, 1.3, 1.3); } g.globalAlpha = 1;
      const hill = (y, amp, f, ph, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 6; x += 6) g.lineTo(x, y + Math.sin(x / w * f + ph) * amp + Math.sin(x / w * f * 2.7 + ph * 2) * amp * 0.4); g.lineTo(w, h); g.fill(); };
      hill(h * 0.42, 15, 6, 1, '#4a5cae'); hill(h * 0.475, 17, 8, 3, '#2b3b86');
      g.fillStyle = '#0b1338'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 5; x += 5) g.lineTo(x, s.d.ridge(x) + 40); g.lineTo(w, h); g.fill(); const f = g.createLinearGradient(0, h * 0.62, 0, h); f.addColorStop(0, 'rgba(6,10,24,0)'); f.addColorStop(0.3, 'rgba(6,10,24,.75)'); f.addColorStop(1, '#060a18'); g.fillStyle = f; g.fillRect(0, h * 0.6, w, h * 0.4);
    },
    draw(s, p, g) {
      const { w, h, mob } = s, d = s.d, n = d.n, last = n - 1;
      const u = s.step < 1 ? 0 : [0, lerp(-0.3, 1.99, map(s.t, 0.4, 5)), lerp(1.99, 3, map(s.t, 0.2, 0.9) * 0.98), lerp(2.98, n + 1.65, map(s.t, 0.3, 5.1)), lerp(n + 1.65, n + 5.6, map(s.t, 0.2, 5)), n + 5.6][s.step];
      const pose = (i) => { const v = u - i, j = Math.floor(v), cur = v < 0 || j > 5 ? REST : SYM[j], pre = v < 0 ? REST : j - 1 < 0 || j - 1 > 5 ? REST : SYM[j - 1], k = v < 0 ? 1 : E.io(map(v - j, 0, 0.26)); return { a: lerp(pre.a, cur.a, k) * D, b: lerp(pre.b, cur.b, k) * D, c: lerp(pre.c, cur.c, k) * D, sym: v >= 0 && j <= 5 ? cur : null, k }; };
      const arms = (x, y, L, q, col, lw) => { const dx = Math.cos(q.a) * L, dy = Math.sin(q.a) * L, m = L * 0.62; p.line(x - dx, y - dy, x + dx, y + dy, col, lw); p.line(x - dx, y - dy, x - dx + Math.cos(q.b) * m, y - dy + Math.sin(q.b) * m, col, lw * 0.85); p.line(x + dx, y + dy, x + dx + Math.cos(q.c) * m, y + dy + Math.sin(q.c) * m, col, lw * 0.85); };
      const tint = (q) => (q.sym ? (q.sym.bad ? C.red : q.sym.back ? '#ffffff' : '#dfe8ff') : '#8fa0d8');
      const L = mob ? 17 : 23;
      for (let i = 0; i < n; i++) {
        const x = d.x[i], y = d.ridge(x) + 40, H = mob ? 46 : 62, top = y - H, mast = top - (mob ? 34 : 50), q = pose(i), col = tint(q);
        g.fillStyle = '#0b1338'; g.beginPath(); g.moveTo(x - 18, y + 6); g.lineTo(x - 13, top); g.lineTo(x + 13, top); g.lineTo(x + 18, y + 6); g.fill(); p.box(x - 16, top - 4, 32, 7, 2, '#0b1338'); p.box(x - 3.5, top + 14, 7, 11, 3.5, '#ffe09a', null, 1, 0.75);
        p.line(x, top, x, mast, '#0b1338', 4); if (q.sym && q.sym.bad) p.glow(x, mast, 52, C.red, 0.85 * q.k); else if (q.sym) p.glow(x, mast, 34, C.blueL, 0.3);
        arms(x, mast, L, q, '#0a1130', mob ? 8 : 10.5); arms(x, mast, L, q, col, mob ? 4 : 5.4); p.dot(x, mast, 3.4, '#fff');
        if (q.sym) p.chip(q.sym.ch, x, mast - L - (mob ? 30 : 32), { s: mob ? 14.5 : 16, bg: q.sym.bad ? C.red : q.sym.back ? '#0b1338' : '#eef2ff', fg: q.sym.bad || q.sym.back ? '#fff' : '#14204e', bd: q.sym.back ? '#fff' : null, a: q.k, px: 9 });
      }
      const fs = mob ? 14.5 : 16; p.text('圖爾檢查站', Math.max(d.x[0], fs * 2.5 + 4), d.ridge(d.x[0]) + 60, { s: fs, w: 700, c: C.ink }); p.text('波爾多', d.x[last] - (mob ? 2 : 0), d.ridge(d.x[last]) + 60, { s: fs, w: 700, c: C.ink });
      const a2 = s.on(2, 2); p.ring(d.x[0], d.ridge(d.x[0]) - (mob ? 40 : 72), (mob ? 34 : 44) + Math.sin(s.t * 5) * 2, C.red, 2.5, a2 * 0.9);

      /* 收件人的公文 */
      const pw = mob ? 176 : 236, ph = mob ? 92 : 104, px = w - pw - (mob ? 10 : 22), py = h - ph - (mob ? 12 : 16), seen = u - last; p.box(px + 4, py + 5, pw, ph, 6, 'rgba(0,0,0,.45)'); p.box(px, py, pw, ph, 6, '#f6f1e3'); p.text('官員拿到的公文', px + 13, py + 18, { s: mob ? 14 : 15, al: 'left', w: 700, c: '#6a5f49' }); p.line(px + 13, py + 32, px + pw - 13, py + 32, '#cdbf9f', 1);
      let cx = px + (mob ? 26 : 34); const fz = mob ? 27 : 33, gap = mob ? 34 : 43;
      SYM.forEach((q, j) => { if (q.back) return; const k = map(seen - j, 0.3, 0.62); if (k <= 0) return; if (q.bad) { const er = map(seen - 3, 0.25, 0.8); p.text(q.ch, cx, py + ph * 0.66, { s: fz, w: 700, c: C.red, a: k * (1 - map(er, 0.5, 1)) }); p.line(cx - gap * 0.42, py + ph * 0.66, cx - gap * 0.42 + gap * 0.84 * map(er, 0, 0.5), py + ph * 0.66, '#1b1b1b', 3, 1 - map(er, 0.5, 1)); cx += gap * (1 - map(er, 0.5, 1)); return; } p.text(q.ch, cx, py + ph * 0.66, { s: fz, w: 700, c: '#1f1b14', a: k }); cx += gap; });
      const ok = s.k(4, 4.6, 5.1); if (ok > 0) p.mark(px + pw - 16, py + 14, 14, true, ok);

      /* 望遠鏡 */
      const R = mob ? clamp(h * 0.107, 34, 48) : 58, ex = mob ? 66 : 158, ey = h - R - (mob ? 9 : 12), see = pose(last), hold = s.k(5, 0.1, 0.8), tx = d.x[last], ty = d.ridge(tx) - (mob ? 40 : 72);
      p.line(ex + R * 0.7, ey - R * 0.72, tx - 24, ty + 18, C.goldL, 1.6, s.step >= 4 ? 0.55 : 0.2, [4, 6]);
      g.save(); g.beginPath(); g.arc(ex, ey, R, 0, TAU); g.clip(); const sk = g.createLinearGradient(0, ey - R, 0, ey + R); sk.addColorStop(0, '#26387f'); sk.addColorStop(1, '#8c9bd8'); g.fillStyle = sk; g.fillRect(ex - R, ey - R, R * 2, R * 2);
      const f = hold > 0 ? { a: SYM[2].a * D, b: SYM[2].b * D, c: SYM[2].c * D, sym: SYM[2], k: 1 } : see; if (f.sym && f.sym.bad) p.glow(ex, ey - 8, R * 1.1, C.red, 0.9 * f.k); p.line(ex, ey - 8, ex, ey + R, '#0b1338', 7); arms(ex, ey - 8, R * 0.44, f, '#0a1130', 12); arms(ex, ey - 8, R * 0.44, f, tint(f), 6.4); g.restore();
      p.ring(ex, ey, R, '#0a1130', 8); p.ring(ex, ey, R, hold > 0.5 ? C.red : '#c9a24a', 4); if (!mob || h > 380) p.text(mob ? '望遠鏡' : '城外的望遠鏡', mob ? ex : ex + R + 12, mob ? ey - R - 12 : ey - 18, { s: mob ? 14.5 : 16, al: mob ? 'center' : 'left', w: 700, c: mob ? C.goldL : C.ink });
      if (!mob) p.text(hold > 0.3 ? '看到了：漲' : '……', ex + R + 12, ey + 9, { s: 21, al: 'left', w: 800, c: hold > 0.3 ? C.redL : C.mute }); else if (hold > 0.3) p.chip('看到了：漲', ex + 4, ey + R - 10, { s: 15, bg: C.red, fg: '#fff', a: hold });
    }
  });

  /* ---------------- Enigma ---------------- */
  const PLAIN = { d: 'HEUTEWETTERBERICHTNORDSEE', m: 'HEUTEWETTERBERICHT' }, CRIB = 'WETTERBERICHT', KEY = [0, 3, 10];
  scene('enigma', {
    init(s) {
      const d = s.d; d.pos = [0, 0, 0]; d.show = [0, 0, 0]; d.log = []; d.cur = null; d.off = 0; d.user = false; d.seq = -1;
      const inp = s.el.querySelector('[data-type]'), rg = s.el.querySelector('[data-crib]'), out = s.el.querySelector('[data-crib-out]'); d.inp = inp; d.rg = rg; d.out = out;
      if (inp) inp.addEventListener('input', () => { const c = (inp.value.toUpperCase().match(/[A-Z]/g) || []).pop(); inp.value = ''; if (!c) return; if (s.el.fx) s.el.fx.pause(true); if (!d.user) { d.user = true; d.log = []; d.pos = [0, 0, 0]; } this.press(s, c); s.poke(3); });
      if (rg) rg.addEventListener('input', () => { if (s.el.fx && s.step !== 4) s.el.fx.userGo(4); else if (s.el.fx) s.el.fx.pause(true); d.hand = true; d.off = Number(rg.value); s.poke(2); });
    },
    layout(s) { const d = s.d, pl = s.mob ? PLAIN.m : PLAIN.d; d.ct = encipher(pl, KEY); d.max = pl.length - CRIB.length; d.hits = Array.from({ length: d.max + 1 }, (_, o) => [...CRIB].map((c, i) => c === d.ct[o + i])); d.dead = d.hits.filter((x) => x.some(Boolean)).length; if (d.rg) d.rg.max = d.max; },
    press(s, c) { const d = s.d; d.pos = turn(d.pos); const t = trace(AB.indexOf(c), d.pos); d.cur = { t, at: s.T, from: AB.indexOf(c), to: t[7] }; d.log.push([c, AB[t[7]]]); if (d.log.length > 40) d.log.shift(); },
    step(s, step) { const d = s.d; d.user = false; d.hand = false; if (step <= 1) { d.pos = [0, 0, 0]; d.show = [0, 0, 0]; d.log = []; d.cur = null; d.seq = -1; } if (step >= 2) { const need = step === 2 ? 1 : 5; if (d.log.length !== need || d.log.some((x) => x[0] !== 'A')) { d.pos = [0, 0, 0]; d.log = []; for (let i = 0; i < need; i++) this.press(s, 'A'); } d.seq = need - 1; } if (step === 4) d.off = 0; },
    draw(s, p, g) {
      const { w, h, mob } = s, d = s.d;
      /* 自動示範：第 1 步按一次 A，第 2 步再按四次 */
      if (!d.user && s.step === 1 && s.t > 0.7 && d.log.length === 0) this.press(s, 'A');
      if (!d.user && s.step === 2) while (d.log.length < 5 && s.t > 0.4 + (d.log.length - 1) * 1.15) this.press(s, 'A');
      if (s.still && !d.log.length) { for (let i = 0; i < 5; i++) this.press(s, 'A'); d.off = d.max; }
      const f = s.still ? 1 : 1 - Math.exp(-s.dt * 9); d.show = d.show.map((v, i) => { let t = d.pos[i] - v; t = ((t % 26) + 39) % 26 - 13; return v + t * f; });
      const R = mob ? Math.min(w * 0.44, 148, (h - 258) / 2) : 168, cx = mob ? w / 2 : R + 14, cy = R + 8, r = [0.84, 0.655, 0.47, 0.285].map((v) => v * R), ang = (k) => -Math.PI / 2 + (k / 26) * TAU;
      const spiral = (a0, r0, a1, r1) => { let da = a1 - a0; da = ((da % TAU) + TAU * 1.5) % TAU - Math.PI; const o = []; for (let i = 0; i <= 14; i++) { const k = i / 14, a = a0 + da * E.sin(k), q = lerp(r0, r1, k); o.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return o; };
      const dimAll = s.step === 3 ? 0.55 : 1; p.glow(cx, cy, R * 1.15, C.blueD, 0.5);
      for (let j = 0; j < 3; j++) { const J = 2 - j, sh = d.show[J]; p.ring(cx, cy, r[j], '#3a4f9c', 1.4, 0.9); for (let c = 0; c < 26; c++) p.poly(spiral(ang(c - sh), r[j] - 2, ang(FW[J][c] - sh), r[j + 1] + 2), ['#5b74c9', '#4b62b4', '#3f549f'][j], 1.15, 0.78 * dimAll); p.dot(cx + Math.cos(ang(-sh)) * r[j], cy + Math.sin(ang(-sh)) * r[j], 3, C.goldL, 0.9); }
      p.ring(cx, cy, r[3], '#3a4f9c', 1.4, 0.9);
      const cur = d.cur, on = cur ? s.T - cur.at : 0, tp = d.user ? 0.7 : s.step === 1 ? 3 : 0.85, k = cur ? (s.still ? 1 : map(on, 0.1, tp)) : 0; let path = null;
      if (cur) {
        const t = cur.t, a = [ang(t[0]), ang(t[1]), ang(t[2]), ang(t[3]), ang(t[4]), ang(t[5]), ang(t[6]), ang(t[7])], P = (q, v) => [cx + Math.cos(q) * v, cy + Math.sin(q) * v];
        const inn = [P(a[0], R * 0.9), ...spiral(a[0], r[0], a[1], r[1]), ...spiral(a[1], r[1], a[2], r[2]), ...spiral(a[2], r[2], a[3], r[3])], mid = []; const A = P(a[3], r[3]), B = P(a[4], r[3]); for (let i = 0; i <= 10; i++) { const q = i / 10; mid.push([(1 - q) ** 2 * A[0] + 2 * q * (1 - q) * cx + q * q * B[0], (1 - q) ** 2 * A[1] + 2 * q * (1 - q) * cy + q * q * B[1]]); }
        path = [...inn, ...mid, ...spiral(a[4], r[3], a[5], r[2]), ...spiral(a[5], r[2], a[6], r[1]), ...spiral(a[6], r[1], a[7], r[0]), P(a[7], R * 0.9)];
        const al = s.step === 3 ? 0.3 : 1; g.save(); g.globalCompositeOperation = 'lighter'; p.poly(path, C.blue, 9, 0.35 * al, k); g.restore(); p.poly(path, '#e8efff', 2.6, al, k); const q = p.at(path, k); if (k < 1) p.glow(q[0], q[1], 24, '#ffffff', 0.95);
      }
      const lit = k >= 1, self = s.step === 3 && !d.user;
      for (let i = 0; i < 26; i++) { const x = cx + Math.cos(ang(i)) * R * 0.93, y = cy + Math.sin(ang(i)) * R * 0.93, isF = cur && i === cur.from, isT = cur && i === cur.to && lit; if (self) p.dot(x, y, 11, i === 0 ? '#3a1530' : '#dfe8ff', i === 0 ? 1 : 0.25 + 0.55 * map(Math.sin(s.t * 3 - i * 0.5), 0.2, 1)); else if (isF) p.dot(x, y, 12, C.blue); else if (isT) { p.glow(x, y, 34, '#ffffff', 0.9); p.dot(x, y, 12, '#ffffff'); } p.text(AB[i], x, y + 0.5, { s: 15, w: 800, c: self ? (i === 0 ? C.redL : '#0b1338') : isT ? '#14204e' : isF ? '#fff' : C.mute }); }
      if (self) { const q = [cx, cy - R * 0.93], z = 15 + Math.sin(s.t * 5) * 1.5; p.ring(q[0], q[1], z, C.red, 3); p.line(q[0] - 10, q[1] + 10, q[0] + 10, q[1] - 10, C.red, 3); }

      /* 右邊（手機在下面）：按了什麼、亮了什麼 */
      const bx = mob ? 12 : cx + R + 30, by = mob ? cy + R + 16 : 26, bw = mob ? w - 24 : w - bx - 12, list = d.log.slice(mob ? -8 : -6), t = 38;
      if (!mob) {
        p.text(d.user ? '你按的' : '按下', bx, by, { al: 'left', s: 16, w: 700, c: C.blueL }); p.text('亮起', bx + 88, by, { al: 'left', s: 16, w: 700, c: C.ink });
        list.forEach((q, i) => { const y = by + 38 + i * 44, now = i === list.length - 1, a = now && !lit ? 0.25 : 1; p.box(bx, y - 18, t, 36, 8, '#24397f'); p.text(q[0], bx + t / 2, y, { s: 20, w: 800 }); p.arrow(bx + 48, y, bx + 78, y, C.mute, 2); p.box(bx + 88, y - 18, t, 36, 8, '#eef2ff', null, 1, a); p.text(q[1], bx + 88 + t / 2, y, { s: 20, w: 800, c: '#14204e', a }); });
        const msg = d.user ? '同一個字母，每次亮的燈都可能不同，但不會是它自己。' : ['', '電流穿過三個轉盤，碰到底再折返。', '這一次連按五下 A，亮了五盞不同的燈。', '25 盞都可能亮，只有 A 永遠不會。', '就靠這個「不會」，先劃掉不可能的位置。'][s.step]; if (msg) p.text(msg, bx + 152, by + 4, { al: 'left', b: 'top', s: 16, w: 600, max: bw - 152, c: C.ink });
      } else list.forEach((q, i) => { const x = bx + i * 41, now = i === list.length - 1, a = now && !lit ? 0.25 : 1; p.box(x, by, 36, 32, 7, '#24397f'); p.text(q[0], x + 18, by + 16, { s: 18, w: 800 }); p.box(x, by + 38, 36, 32, 7, '#eef2ff', null, 1, a); p.text(q[1], x + 18, by + 54, { s: 18, w: 800, c: '#14204e', a }); });

      /* 底下：拿猜的字在密文底下滑 */
      const sy = mob ? by + 108 : cy + R + 40, L = d.ct.length, cw = (w - (mob ? 16 : 26)) / L, x0 = (w - cw * L) / 2, act = d.user ? 0 : s.k(4, 0, 0.5), base = 0.62 + 0.38 * act;
      if (act > 0 && !d.hand) d.off = s.still ? 5 : Math.min(d.max, Math.floor(map(s.t, 0.9, 0.9 + (d.max + 1) * (mob ? 0.95 : 0.52)) * (d.max + 1))); if (d.rg && act > 0 && !d.hand) d.rg.value = d.off;
      const o = d.off; d.so = d.so === undefined || s.still ? o : d.so + (o - d.so) * (1 - Math.exp(-s.dt * 16)); const clash = d.hits[o] || [], bad = clash.some(Boolean), fz = Math.min(18, cw * 0.72 + 1);
      p.text(mob ? '攔到的密文' : '攔到的密文（同一台機器算出來的）', x0, sy - 13, { al: 'left', s: 14.5, w: 700, c: C.mute, a: Math.max(base, 0.85) });
      [...d.ct].forEach((c, i) => { const x = x0 + i * cw, z = act > 0 && i >= o && i < o + CRIB.length && clash[i - o]; p.box(x + 1, sy, cw - 2, 30, 5, z ? C.red : '#1b2a63', null, 1, base); p.text(c, x + cw / 2, sy + 15.5, { s: fz, w: 800, c: '#fff', a: base }); });
      if (act > 0) { [...CRIB].forEach((c, i) => { const x = x0 + (d.so + i) * cw, z = clash[i]; p.box(x + 1, sy + 35, cw - 2, 30, 5, z ? C.red : bad ? '#3b2a4e' : '#3f74f0', null, 1, act); p.text(c, x + cw / 2, sy + 50.5, { s: fz, w: 800, c: '#fff', a: act }); });
        const ty = sy + 88, dw = Math.min(26, (w - 40) / (d.max + 1)), tx = x0; for (let i = 0; i <= d.max; i++) { const done = i <= o, dead = d.hits[i].some(Boolean); p.box(tx + i * dw, ty - 7, dw - 5, 14, 4, done ? (dead ? C.red : C.blue) : '#24397f', i === o ? '#fff' : null, 2, act); }
        const n = clash.filter(Boolean).length; p.text(bad ? `第 ${o + 1} 個位置：有 ${n} 格撞到自己，劃掉` : `第 ${o + 1} 個位置：沒有撞到，留著`, mob ? x0 : tx + (d.max + 1) * dw + 12, mob ? ty + 24 : ty, { al: 'left', s: mob ? 15 : 16, w: 700, c: bad ? C.redL : C.blueL, a: act });
      }
      if (d.out) { const m = act > 0.5 ? `${d.max + 1} 個位置，劃掉 ${d.dead} 個` : ''; if (d.out.textContent !== m) d.out.textContent = m; }
    }
  });
};

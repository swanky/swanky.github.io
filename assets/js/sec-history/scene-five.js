/* 第五針：震網（兩面螢幕說兩個故事）與城牆對零信任 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  /* ---------------- 震網：左邊是操作員看到的，右邊是機器真的在做的 ---------------- */
  const KEYS = [[0, 1064], [0.14, 1064], [0.2, 1410], [0.42, 1410], [0.5, 2], [0.68, 2], [0.8, 1064], [1, 1064]];
  const real = (u) => { for (let i = 1; i < KEYS.length; i++) if (u <= KEYS[i][0]) { const [a, x] = KEYS[i - 1], [b, y] = KEYS[i]; return lerp(x, y, E.io((u - a) / (b - a))); } return 1064; };
  const shown = (t) => 1064 + Math.sin(t * 2.1) * 9 + Math.sin(t * 5.3) * 5;
  scene('stuxnet', {
    init(s) { s.d.rot = 0; },
    draw(s, p, g) {
      const { w, h, mob } = s, st = s.step, u = st < 1 ? 0 : [0, 0, 0.02 + 0.1 * map(s.t, 0, s.durs[1]), lerp(0.12, 0.42, map(s.t, 0.4, s.durs[2])), lerp(0.42, 0.68, map(s.t, 0, s.durs[3])), lerp(0.68, 1, map(s.t, 0, s.durs[4] - 1))][st], f = s.still ? 1410 : real(u), hot = clamp(Math.abs(f - 1064) / 346), T = s.still ? 8 : s.T;
      const P = mob ? [{ x: 8, y: 8, w: w - 16, h: h * 0.4 }, { x: 8, y: h * 0.4 + 18, w: w - 16, h: h * 0.6 - 26 }] : [{ x: 14, y: 16, w: w / 2 - 22, h: h - 32 }, { x: w / 2 + 8, y: 16, w: w / 2 - 22, h: h - 32 }], fs = mob ? 15 : 17;
      /* 左：控制室 */
      const A = P[0], rec = s.on(2, 2, 0.3), rep = s.k(3, 0, 0.5); p.box(A.x, A.y, A.w, A.h, 14, '#101d4c', '#3b56a8', 2); p.text('控制室的螢幕', A.x + 16, A.y + 23, { al: 'left', s: fs, w: 800, c: C.blueL });
      const sx = A.x + 14, sy = A.y + 42, sw = A.w - 28, sh = A.h - (mob ? 84 : 132); p.box(sx, sy, sw, sh, 8, '#071022', '#24397f', 1.5); for (let i = 1; i < 5; i++) p.line(sx, sy + sh * i / 5, sx + sw, sy + sh * i / 5, '#16255a', 1);
      const Y = (v) => sy + sh * (1 - map(v, 0, 1500)) , wave = (fn, col, lw) => { const pts = []; for (let i = 0; i <= 80; i++) { const k = i / 80; pts.push([sx + 4 + k * (sw - 8), fn(k)]); } p.poly(pts, col, lw); }; wave((k) => Y(shown((T * 1.6 + k * 5) % (rep > 0.5 ? 6.2 : 1e6))), '#7ee0a6', 3);
      p.text('1,064 赫茲', sx + sw - 10, sy + (mob ? 18 : 24), { al: 'right', s: mob ? 17 : 24, w: 800, c: '#b9f3cf' });
      const by = sy + sh + (mob ? 22 : 34); p.mark(sx + 11, by, 11, true); p.text('一切正常', sx + 30, by, { al: 'left', s: fs + 2, w: 800, c: '#b9f3cf' }); if (rec > 0) { const rx = mob ? sx + 118 : sx + 11, ry = mob ? by : by + 34; p.dot(rx, ry, 7, C.red, rec * (0.55 + 0.45 * Math.sin(T * 7))); p.text(mob ? '偷記頻率中' : '有人在偷偷記下平常的頻率', rx + 16, ry, { al: 'left', s: mob ? 14 : 15, w: 700, a: rec, c: C.redL }); }
      if (!mob && rep > 0) { const y = by + 34; p.text('重播中', sx + 30, y, { al: 'left', s: 15, w: 700, c: C.redL, a: rep }); for (const q of [0, 1]) { const x = sx + 100 + q * 34; p.ring(x, y, 11, C.redL, 2, rep); for (let i = 0; i < 3; i++) { const a = T * 3 + i * TAU / 3; p.line(x, y, x + Math.cos(a) * 9, y + Math.sin(a) * 9, C.redL, 2, rep); } } p.line(sx + 100, y + 11, sx + 134, y + 11, C.redL, 2, rep); } else if (mob && rep > 0) p.text('（播的是先前的頻率）', sx + 118, by, { al: 'left', s: 14, w: 700, c: C.redL, a: rep });

      /* 右：真的機器 */
      const B = P[1]; p.box(B.x, B.y, B.w, B.h, 14, mix('#101d4c', '#3a1026', hot), mix('#3b56a8', C.red, hot), 2); if (hot > 0.05) p.glow(B.x + B.w * (mob ? 0.26 : 0.5), B.y + B.h * 0.42, B.w * 0.6, C.red, hot * 0.5); p.text('同一時間，機房裡的馬達', B.x + 16, B.y + 23, { al: 'left', s: fs, w: 800, c: mix(C.blueL, C.redL, hot) });
      s.d.rot += s.dt * (f / 1064) * 9; const cx = B.x + (mob ? B.w * 0.25 : B.w * 0.5), cy = B.y + (mob ? Math.min(B.h * 0.42, B.h - 163) : B.h * 0.35), R = mob ? 50 : 78, jx = hot * Math.sin(T * 47) * 3.4, jy = hot * Math.cos(T * 53) * 3.4;
      g.save(); g.translate(cx + jx, cy + jy); p.dot(0, 0, R, '#0b1536'); p.ring(0, 0, R, mix(C.blue, C.red, hot), 5); const n = 9, bl = clamp(f / 1064) * 0.75; for (let i = 0; i < n; i++) { const a = s.d.rot + (i / n) * TAU; for (let q = 0; q < 4; q++) { const aa = a - q * 0.11 * (f / 1064); p.line(Math.cos(aa) * R * 0.26, Math.sin(aa) * R * 0.26, Math.cos(aa) * R * 0.86, Math.sin(aa) * R * 0.86, mix(C.blueL, C.redL, hot), 6 - q, (q ? bl * 0.4 : 1) / (1 + q)); } } p.dot(0, 0, R * 0.24, mix(C.blue, C.red, hot)); g.restore();
      const cr = map(u, 0.24, 0.42) * (st >= 3 ? 1 : 0); if (cr > 0 && !s.still) { const r = seeded(5); for (let i = 0; i < 5; i++) { let a = r() * TAU, q = R * 0.95, pts = [[cx + jx + Math.cos(a) * q, cy + jy + Math.sin(a) * q]]; for (let k = 0; k < 4; k++) { a += (r() - 0.5) * 0.5; q -= R * 0.13; pts.push([cx + jx + Math.cos(a) * q, cy + jy + Math.sin(a) * q]); } p.poly(pts, '#ffe2dd', 2, 0.9, cr); } }
      const nx = mob ? B.x + B.w * 0.71 : B.x + B.w / 2, ny = mob ? B.y + B.h * 0.36 : cy + R + 34; const num = Math.round(f).toLocaleString('en-US'); p.text(num, nx - (mob ? 0 : 20), ny, { s: mob ? 40 : 44, w: 800, c: mix('#eef2ff', C.redL, hot) }); if (mob) p.text('赫茲', nx, ny + 33, { s: 16, w: 700, c: C.mute }); else p.text('赫茲', nx - 8 + g.measureText(num.replace(/\d/g, '0')).width / 2, ny + 8, { al: 'left', s: 17, w: 700, c: C.mute });
      const gx = B.x + 16, gw = B.w - 32, gy = B.y + B.h - (mob ? 26 : 30), gh = mob ? 66 : 74, GY = (v) => gy - gh * map(v, 0, 1500); p.line(gx, gy, gx + gw, gy, C.line, 2); p.line(gx, GY(1064), gx + gw, GY(1064), '#4a67c0', 1.4, 0.8, [4, 5]); const pts = []; for (let i = 0; i <= 100; i++) { const q = (i / 100) * (s.still ? 1 : u); pts.push([gx + q * gw, GY(real(q))]); } p.poly(pts, C.red, 3.4); const e = s.still ? [gx + 0.37 * gw, GY(real(0.37))] : pts[pts.length - 1]; p.glow(e[0], e[1], 18, C.red, 0.9); p.dot(e[0], e[1], 4.5, '#fff');
      [[0.31, '1,410', -13], [0.59, '2', -14]].forEach(([q, t, dy]) => { if (u > q || s.still) p.text(t, gx + q * gw, GY(real(q)) + dy, { s: 15, w: 800, c: C.redL }); }); p.text('時間', gx + gw, gy + 14, { al: 'right', s: 14, c: C.mute });
    }
  });

  /* ---------------- 城牆對每道門都查 ---------------- */
  scene('castle', {
    layout(s) {
      const { w, h, mob } = s, S = mob ? Math.min(w * 0.6, (h - 188) / 2) : Math.min(w * 0.42, h * 0.66); s.d.S = S; s.d.O = mob ? [[w * 0.5 - S / 2, 48], [w * 0.5 - S / 2, 48 + S + 78]] : [[w * 0.27 - S / 2, 62], [w * 0.73 - S / 2, 62]];
    },
    draw(s, p, g) {
      const { w, h, mob } = s, { S, O } = s.d, c = S / 3, st = s.step, fs = mob ? 15 : 17, C9 = (i) => [(i % 3 + 0.5) * c, (Math.floor(i / 3) + 0.5) * c];
      /* 入侵者的路：從左邊大門進，一間一間走 */
      const path = [3, 4, 1, 2, 5, 8, 7, 6, 0];
      const plan = (k, zero) => {
        const [ox, oy] = O[k], prog = zero ? (st < 3 ? -1 : st === 3 ? lerp(-0.9, 0, s.k(3, 0.3, 1.6)) : 0) : st < 2 ? (st === 1 ? lerp(-0.9, -0.42, s.k(1, 1, 2.4)) : -1) : st === 2 ? lerp(-0.42, 8, E.id(map(s.t, 0.3, 4.6))) : 8, a = zero ? s.k(3, 0, 0.6) * 0.48 + 0.52 : 1; g.save(); g.globalAlpha = a;
        p.text(zero ? '零信任：每道門都查' : '城牆：只查大門', ox + S / 2, oy - (mob ? 21 : 28), { s: fs + 1, w: 800, c: zero ? C.blueL : C.ink });
        for (let i = 0; i < 9; i++) { const [x, y] = C9(i), at = path.indexOf(i), hit = clamp(prog - at + 1), now = s.still ? (zero ? (at === 0 ? 1 : 0) : 1) : at === 0 ? (prog >= 0 ? 1 : 0) : hit; p.box(ox + x - c / 2 + 3, oy + y - c / 2 + 3, c - 6, c - 6, 6, mix('#152457', '#8d2432', now), mix('#3b56a8', C.red, now), 1.6); if (now > 0.4) p.glow(ox + x, oy + y, c * 0.62, C.red, 0.36 * now); }
        /* 門：左邊那張沒鎖，右邊那張每扇都有鎖 */
        for (let i = 0; i < 9; i++) { const X = i % 3, Yy = Math.floor(i / 3), door = (x, y, v) => { p.box(ox + x - (v ? 5 : 11), oy + y - (v ? 11 : 5), v ? 10 : 22, v ? 22 : 10, 3, zero ? '#2f63e8' : '#0a1130', zero ? '#dfe8ff' : null, 1.4); if (zero) p.dot(ox + x, oy + y, 2.6, '#fff'); }; if (X < 2) door((X + 1) * c, (Yy + 0.5) * c, true); if (Yy < 2) door((X + 0.5) * c, (Yy + 1) * c, false); }
        p.box(ox - 3, oy - 3, S + 6, S + 6, 10, null, zero ? '#6f8fe8' : '#7ea2ff', zero ? 2.5 : 9); p.box(ox - 12, oy + c * 1.5 - 16, 18, 32, 4, zero ? '#2f63e8' : '#0a1130', zero ? '#dfe8ff' : '#7ea2ff', 2.4);
        /* 人 */
        const pt = (q) => { if (q < 0) return [ox + lerp(-(mob ? 40 : 44), c * 0.5, q + 1), oy + c * 1.5]; const i = Math.min(7, Math.floor(q)), f = q - i, A = C9(path[i]), B = C9(path[Math.min(8, i + 1)]); return [ox + lerp(A[0], B[0], E.sin(clamp(f))), oy + lerp(A[1], B[1], E.sin(clamp(f)))]; };
        if (st >= (zero ? 3 : 1) || s.still) { let q = prog; if (zero && st >= 4) q = 0.0; let [x, y] = pt(Math.max(-1, q)); if (zero && st >= 4 && !s.still) { const b = Math.abs(Math.sin(s.t * 2.2)); x += b * c * 0.34; } p.glow(x, y, 26, C.red, 0.95); p.dot(x, y, 8.5, C.red); p.dot(x - 2.6, y - 1.5, 1.9, '#fff'); p.dot(x + 2.6, y - 1.5, 1.9, '#fff'); if (zero && st >= 4) p.ring(ox + c, oy + c * 1.5, 12 + 6 * (s.still ? 0 : Math.abs(Math.sin(s.t * 2.2))), C.blueL, 3, 0.9); }
        const n = s.still ? (zero ? 1 : 9) : prog < 0 ? 0 : zero ? 1 : Math.min(9, Math.floor(prog) + 1); p.text(`淪陷 ${n} 間`, ox + S / 2, oy + S + (mob ? 21 : 28), { s: fs + 1, w: 800, c: n > 1 ? C.redL : n ? C.ink : C.mute }); g.restore();
      };
      plan(0, false); plan(1, true);
      const q = s.k(4, 0.6, 1.2); if (q > 0) { const L = ['你是誰？', '用哪台裝置？', '現在可以進來嗎？'], [ox, oy] = O[1]; p.text(L.join(mob ? '' : '　'), mob ? w / 2 : ox + S / 2, oy + S + (mob ? 47 : 60), { s: mob ? 14.5 : 16, w: 700, a: q, c: C.blueL }); }
    }
  });
};

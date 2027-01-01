/* 第三針：Morris 蠕蟲的「七分之一」（真的模擬）與病毒換裝 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  /* ---------------- 七分之一 ---------------- */
  const CAP = 25, RATE = 1.75, SPOT = Array.from({ length: 25 }, (_, i) => [(i % 5) - 2, Math.floor(i / 5) - 2]).sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || a[1] - b[1]);
  const world = (n, rule) => ({ n, rule, m: Array.from({ length: n }, () => ({ c: 0, hot: 0 })), fly: [], r: seeded(1102), acc: 0 });
  const advance = (W, dt, t) => {
    if (t > 0.6 && !W.m.some((x) => x.c)) { W.m[Math.floor(W.n * 0.43)].c = 1; }
    const tot = W.m.reduce((a, x) => a + x.c, 0); W.acc += Math.min(tot, 420) * RATE * dt;
    while (W.acc >= 1) { W.acc -= 1; let k = W.r() * tot, i = 0; while (i < W.n - 1 && (k -= W.m[i].c) > 0) i++; let j = Math.floor(W.r() * W.n); if (j === i) j = (j + 1) % W.n; W.fly.push({ i, j, t, d: 0.75 + W.r() * 0.4, stay: W.rule && W.r() < 1 / 7 }); }
    W.fly = W.fly.filter((f) => { if (!f.hit && t >= f.t + f.d) { f.hit = t; const m = W.m[f.j]; if (!m.c) { m.c = 1; f.end = 'new'; } else if (f.stay) { m.c = Math.min(CAP, m.c + 1); f.end = 'stay'; } else f.end = 'go'; m.hot = t; } return !f.hit || t < f.hit + 0.5; });
  };
  scene('morris', {
    init(s) { s.d.t = -1; },
    layout(s) { const m = s.mob; Object.assign(s.d, { cols: m ? 9 : 7, rows: m ? 4 : 6, bw: m ? 32 : 36, gap: m ? 5 : 7 }); s.d.t = -1; },
    sync(s) {
      const d = s.d, T = s.still ? 21.5 : s.step < 1 ? 0 : Math.min(s.abs, 21.8); if (d.t < 0 || T < d.t - 0.001) { d.A = world(d.cols * d.rows, false); d.B = world(d.cols * d.rows, true); d.t = 0; }
      let g = 0; while (d.t + 1 / 30 <= T && g++ < 900) { d.t += 1 / 30; advance(d.A, 1 / 30, d.t); advance(d.B, 1 / 30, d.t); }
    },
    draw(s, p, g) {
      this.sync(s); const { w, h, mob } = s, d = s.d, gw = d.cols * (d.bw + d.gap) - d.gap, gh = d.rows * (d.bw + d.gap) - d.gap;
      const side = (W, ox, oy, title, sub, bad) => {
        p.text(title, ox + gw / 2, oy - (mob ? 17 : 24), { s: mob ? 15.5 : 17, w: 800, c: bad ? C.redL : C.blueL });
        const at = (i) => [ox + (i % d.cols) * (d.bw + d.gap) + d.bw / 2, oy + Math.floor(i / d.cols) * (d.bw + d.gap) + d.bw / 2];
        W.m.forEach((m, i) => {
          const [x, y] = at(i), L = m.c / CAP, stuck = L > 0.7, bl = stuck ? 0.6 + 0.4 * Math.sin(d.t * 9 + i) : 1; if (L > 0.3) p.glow(x, y, d.bw * 1.1, C.red, (L - 0.3) * 1.1 * bl);
          p.box(x - d.bw / 2, y - d.bw / 2, d.bw, d.bw, 6, mix('#152457', '#6d1a28', map(L, 0.05, 0.8)), mix('#4460b8', C.red, map(L, 0.05, 0.6)), 1.6);
          const q = d.bw / 6; for (let k = 0; k < m.c; k++) p.dot(x + SPOT[k][0] * q, y + SPOT[k][1] * q, m.c === 1 ? 4 : 2.3, m.c === 1 ? C.red : '#ff8a80');
        });
        let shown = 0; for (const f of W.fly) { if (shown++ > 22) break; const [x0, y0] = at(f.i), [x1, y1] = at(f.j); if (!f.hit) { const k = E.sin(map(d.t, f.t, f.t + f.d)), x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * 14; p.glow(x, y, f.stay ? 15 : 10, f.stay ? '#ffffff' : C.red, 0.85); p.dot(x, y, 2.6, '#fff'); } else if (f.end === 'go') { const k = map(d.t, f.hit, f.hit + 0.5); p.ring(x1, y1, d.bw * 0.4 + k * 9, C.blueL, 1.6, (1 - k) * 0.8); } else { const k = map(d.t, f.hit, f.hit + 0.5); p.ring(x1, y1, d.bw * 0.5 + k * 13, C.red, 2.6, 1 - k); } }
        const avg = W.m.reduce((a, m) => a + m.c, 0) / W.n, y = oy + gh + (mob ? 13 : 20), bh = 12; p.text('電腦負擔', ox, y + bh / 2, { al: 'left', s: mob ? 14 : 15, w: 700, c: C.mute }); const bx = ox + (mob ? 66 : 72), bw = gw - (mob ? 66 : 72); p.box(bx, y, bw, bh, 6, '#1a2857'); p.box(bx, y, Math.max(6, bw * clamp(avg / (CAP * 0.8))), bh, 6, mix(C.blue, C.red, map(avg, 1.2, 10)));
        p.text(sub(avg), ox + gw / 2, y + (mob ? 27 : 36), { s: mob ? 15 : 17, w: 800, c: bad && avg > 6 ? C.redL : C.ink });
      };
      const a1 = '這次模擬，每台平均', f = (v) => `${a1} ${v.toFixed(1)} 隻`;
      if (mob) { const ox = (w - gw) / 2; side(d.A, ox, 34, '假如每隻都守規矩', f, false); side(d.B, ox, 34 + gh + 96, '實際上：平均七隻有一隻不走', f, true); }
      else { const m = (w - gw * 2) / 3; side(d.A, m, 62, '假如每隻都守規矩', f, false); side(d.B, m * 2 + gw, 62, '實際上：平均七隻有一隻不走', f, true); }
      if (s.step === 2 || s.step === 3) { const q = s.on(s.step, s.step, 0.5), bad = s.step === 3; const X = mob ? w / 2 : bad ? w * 0.755 : w * 0.245, Y = mob ? (bad ? h - 16 : h * 0.475) : h - 24; if (!mob) p.chip(bad ? '「我不問，我直接住下來」' : '「有同伴嗎？」「有。」「那我走了」', X, Y, { s: 16, bg: bad ? C.red : '#24397f', fg: '#fff', a: q }); }
    }
  });

  /* ---------------- 病毒換衣服 ---------------- */
  const hx = (v) => (v & 255).toString(16).toUpperCase().padStart(2, '0');
  scene('mutation', {
    layout(s) { const m = s.mob; Object.assign(s.d, { cols: m ? 11 : 7, rows: m ? 3 : 6, sz: m ? Math.floor((s.w - 24) / 11) : 29, head: m ? 11 : 7 }); const r = seeded(77), n = s.d.cols * s.d.rows; s.d.base = Array.from({ length: n }, () => Math.floor(r() * 256)); s.d.key = [1, 2, 3].map(() => Array.from({ length: n }, () => 1 + Math.floor(r() * 254))); s.d.key2 = [1, 2, 3].map(() => Array.from({ length: n }, () => 1 + Math.floor(r() * 254))); },
    draw(s, p, g) {
      const { w, h, mob } = s, d = s.d, { cols, rows, sz, head } = d, gw = cols * sz, gh = rows * sz, gx = mob ? 0 : (w - gw * 3) / 4;
      const fr = Math.floor(s.T * 14), scanA = [0, 0.9, 1.5, 1.5, 2.6, 1.6][s.step] || 0, scan = s.still ? 1 : map(s.t, scanA, scanA + 1.5), mor = s.still ? 1 : map(s.t, 0.1, s.step === 4 ? 1.9 : 1.1);
      const val = (st, c, i) => { const b = d.base[i], isH = i < head; if (st <= 1) return b; if (st === 2) return isH ? b : b ^ d.key[c][i]; if (st === 3) return b ^ (isH ? d.key2[c][i] : d.key[c][i]); if (st === 4) return isH ? b ^ d.key2[c][i] : b; return b ^ (isH ? d.key[c][i] : d.key2[c][i]); };
      const same = (st, i) => (st <= 1 ? true : st === 2 ? i < head : st === 4 ? i >= head : false), pop = s.k(1, 0, 0.6);
      const pos = (c) => (mob ? [(w - gw) / 2, 52 + c * (gh + 34)] : [gx + c * (gw + gx), 80]);
      for (let c = 0; c < 3; c++) {
        const [x0, y0] = pos(c), glass = s.k(4, 0, 0.6) * (1 - s.k(5, 0, 0.5)); p.text(['第一份', '第二份', '第三份'][c], mob ? x0 : x0 + gw / 2, y0 - (mob ? 14 : 17), { s: mob ? 14.5 : 16, w: 700, c: C.mute, al: mob ? 'left' : 'center', a: pop });
        if (glass > 0) { { const e = mob ? 3 : 6; p.box(x0 - e, y0 - e, gw + e * 2, gh + e * 2, 10, 'rgba(91,140,255,.10)', C.blue, 2.4, glass); } if (!mob) p.chip('假電腦', x0 + gw / 2, y0 + gh + 18, { s: 14.5, bg: '#1d3f9e', bd: '#8fb1ff', fg: '#fff', a: glass }); else p.text('在假電腦裡跑', x0 + gw, y0 - 14, { s: 14.5, w: 700, c: C.blueL, al: 'right', a: glass }); }
        for (let i = 0; i < cols * rows; i++) {
          const x = x0 + (i % cols) * sz, y = y0 + Math.floor(i / cols) * sz, st = s.step || 1, was = val(st - 1, c, i), now = val(st, c, i), local = clamp(mor * 1.5 - (i / (cols * rows)) * 0.5), chg = was !== now && st > 1, busy = chg && local > 0 && local < 1, v = !chg || local >= 1 ? now : busy ? (now * 7 + i * 31 + fr * 53 + c * 17) & 255 : was, plain = same(st, i) && (!chg || local >= 1);
          const hit = plain && scan * (gw + 14) > (i % cols) * sz + sz * 0.5 && (st !== 4 || mor >= 1), H = i < head && !(st === 5 && local >= 1);
          p.box(x + 1.2, y + 1.2, sz - 2.4, sz - 2.4, 4, hit ? '#1d3f9e' : busy ? '#d23f38' : H ? '#8e2b3c' : '#3b2a58', hit ? '#8fb1ff' : null, 1.8, pop); p.text(hx(v), x + sz / 2, y + sz / 2 + 0.5, { s: 14, w: 700, mono: true, c: hit || busy ? '#fff' : H ? '#ffd9d5' : '#cdb8e6', a: pop });
        }
        if (scan > 0 && scan < 1 && s.step > 0 && s.step < 6) { const x = x0 + scan * (gw + 14) - 7; p.line(x, y0 - 6, x, y0 + gh + 6, '#cfe0ff', 3, 0.95); p.glow(x, y0 + gh / 2, 46, C.blue, 0.5); }
      }
      /* 結果 */
      const by = mob ? 52 + 3 * (gh + 34) - 8 : 80 + gh + 42, done = s.still ? 1 : map(s.t, scanA + 1.5, scanA + 1.9), R = [null, ['整份都一樣，記住它就抓得到', true], ['身體打亂了，開鎖的那段還一樣', true], ['沒有一格相同，掃不到', false], ['它自己解了鎖，身體又一樣了', true], ['連身體都重寫，長相幾乎不能認', false]][s.step];
      if (R) { p.mark(w / 2 - (mob ? 128 : 150), by + 16, mob ? 13 : 15, R[1], done); p.text(R[0], w / 2 - (mob ? 108 : 124), by + 16, { al: 'left', s: mob ? 16 : 20, w: 800, a: done, c: R[1] ? C.blueL : C.redL }); }
      const beh = s.k(5, 3.6, 4.4); if (beh > 0) { const L = ['打開別的程式', '抄一份自己', '寫回去'], y = by + (mob ? 52 : 60), fs = mob ? 14 : 16, px = mob ? 7 : 12, gap = mob ? 30 : 48; p.font(fs, 700); const W = L.map((t) => p.c.measureText(t).width + px * 2); let x = w / 2 - (W[0] + W[1] + W[2] + gap * 2) / 2; L.forEach((t, i) => { const k = s.k(5, 3.6 + i * 0.4, 4.1 + i * 0.4); p.chip(t, x + W[i] / 2, y, { s: fs, bg: '#1d3f9e', fg: '#fff', bd: '#8fb1ff', a: k, px }); if (i < 2) p.arrow(x + W[i] + 6, y, x + W[i] + gap - 6, y, C.blueL, 2.4, k); x += W[i] + gap; }); if (!mob) p.text('但是三份做的事一模一樣', w / 2, y + 36, { s: 16, w: 700, c: C.mute, a: beh }); }
      /* 圖例：第五步已經沒有「開鎖的程式」了 */
      const lg = pop * (s.step >= 2 ? 1 : 0); if (lg > 0) {
        const z = mob ? 13 : 15, y = mob ? 16 : 30, LG = [['#8e2b3c', null, mob ? '開鎖程式' : '開鎖的程式'], ['#3b2a58', '#6a548f', s.step === 5 ? '打亂以後的身體' : '身體'], ['#1d3f9e', '#8fb1ff', '三份都相同']].slice(s.step === 5 ? 1 : 0, s.step === 5 ? 2 : 3); let x = mob ? 12 : gx;
        for (const [bg, bd, t] of LG) { p.box(x, y - z / 2, z, z, 4, bg, bd, 1.5, lg); p.text(t, x + z + 6, y, { al: 'left', s: mob ? 14 : 15, c: C.mute, a: lg }); p.font(mob ? 14 : 15, 600); x += z + 6 + p.c.measureText(t).width + (mob ? 16 : 22); }
      }
    }
  });
};

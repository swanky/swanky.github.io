/*
 * 一個機關，十二個名字
 * 十二個名字照英國政府 2018 年 10 月的公告抄；最後那張對照表照微軟公開的命名表。
 * 腳印、斗篷人影和四個偵探的位置都是示意。
 */
export default ({ scene, C, E, clamp, lerp, map, mix, TAU, seeded }) => {
  const NAMES = ['APT 28', 'Fancy Bear', 'STRONTIUM', 'Sofacy', 'Pawnstorm', 'Sednit', 'Tsar Team', 'Sandworm', 'Voodoo Bear', 'Cyber Berkut', 'CyberCaliphate', 'BlackEnergy Actors'];
  const HOW = ['用編號', '用動物', '用元素', '再取一個'];
  const TABLE = [['微軟', 'CrowdStrike', '編號', '哪個單位'], ['Forest\nBlizzard', 'Fancy\nBear', 'APT28', '軍情局'], ['Midnight\nBlizzard', 'Cozy\nBear', 'APT29', '對外\n情報局']];   // APT28 和 APT29 是兩個不同的俄羅斯單位
  const SKY = [['暴風雪', '俄羅斯'], ['颱風', '中國'], ['沙塵暴', '伊朗'], ['雨夾雪', '北韓']];

  const foot = (g, x, y, r, s, col, a) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(r); g.fillStyle = col; g.beginPath(); g.ellipse(0, -2.4 * s, 2.6 * s, 4.2 * s, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, 4.2 * s, 1.9 * s, 2.2 * s, 0, 0, TAU); g.fill(); g.restore(); };

  /* 披斗篷的人影 */
  const cloak = (p, g, x, y, u, a, T, i) => {
    if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y + Math.sin(T * 1.3 + i) * 1.5); g.scale(u, u);
    const l = g.createLinearGradient(0, -30, 0, 34); l.addColorStop(0, '#3a2440'); l.addColorStop(1, '#150d20'); g.fillStyle = l; g.strokeStyle = 'rgba(255,90,78,.5)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(-24, 34); g.quadraticCurveTo(-22, -2, -12, -12); g.quadraticCurveTo(-13, -31, 0, -33); g.quadraticCurveTo(13, -31, 12, -12); g.quadraticCurveTo(22, -2, 24, 34); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#07040c'; g.beginPath(); g.ellipse(0, -17, 8, 10, 0, 0, TAU); g.fill(); p.dot(-3.2, -18, 1.7, '#ff8a7e'); p.dot(3.2, -18, 1.7, '#ff8a7e'); g.restore();
  };

  /* 一棟辦公大樓：英國說十二個名字背後是同一個機關 */
  const office = (p, g, x, y, u, a, T) => {
    if (a <= 0.01) return; p.glow(x, y, 130 * u, C.red, 0.34 * a); g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(u, u);
    g.fillStyle = '#2a1830'; g.strokeStyle = C.red; g.lineWidth = 2; g.beginPath(); g.moveTo(-62, -22); g.lineTo(0, -50); g.lineTo(62, -22); g.closePath(); g.fill(); g.stroke();
    p.box(-56, -22, 112, 66, 2, '#211228', C.red, 2); for (let i = 0; i < 5; i++) { p.box(-46 + i * 20, -14, 11, 44, 2, '#3b2140', null); p.box(-44.5 + i * 20, -9 + (i % 2) * 4, 8, 9, 1, (i * 7 + Math.floor(T * 0.5)) % 3 ? '#ffc98a' : '#6b4030', null); }
    p.box(-66, 44, 132, 8, 2, '#3b2140', C.red, 1.6); g.restore();
  };

  /* 偵探：帽子、外套、手電筒 */
  const sleuth = (p, g, x, y, u, a) => {
    if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(u, u);
    g.fillStyle = '#31508f'; g.beginPath(); g.moveTo(-22, 40); g.quadraticCurveTo(-22, 8, -9, 4); g.lineTo(9, 4); g.quadraticCurveTo(22, 8, 22, 40); g.closePath(); g.fill(); g.fillStyle = '#a9c1ff'; g.beginPath(); g.moveTo(-6, 4); g.lineTo(0, 20); g.lineTo(6, 4); g.closePath(); g.fill();
    p.dot(0, -8, 11.5, '#ffe2cd'); g.fillStyle = '#5b8cff'; g.beginPath(); g.ellipse(0, -14, 19, 4.6, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-11, -14); g.quadraticCurveTo(-10, -28, -3, -26); g.quadraticCurveTo(0, -24, 3, -26); g.quadraticCurveTo(10, -28, 11, -14); g.closePath(); g.fill(); g.fillStyle = '#24397f'; g.fillRect(-11, -18, 22, 4);
    p.dot(-4, -7, 1.7, '#26315f'); p.dot(4, -7, 1.7, '#26315f'); p.box(13, 0, 7, 17, 2.5, '#ffc43d', null); p.box(11.5, -5, 10, 7, 2, '#ffe09a', null); g.restore();
  };

  /* 天氣小圖：雪片、颱風、沙、雨夾雪 */
  const sky = (p, g, k, x, y, r, T, a) => {
    if (a <= 0.01) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y);
    if (k === 0) { for (let i = 0; i < 3; i++) { const t = i * Math.PI / 3 + T * 0.2; p.line(-Math.cos(t) * r, -Math.sin(t) * r, Math.cos(t) * r, Math.sin(t) * r, '#d8e5ff', 2.4); for (const q of [-1, 1]) for (const o of [-0.5, 0.5]) { const cx = Math.cos(t) * r * 0.62 * q, cy = Math.sin(t) * r * 0.62 * q; p.line(cx, cy, cx + Math.cos(t + o * 2.2) * r * 0.34 * q, cy + Math.sin(t + o * 2.2) * r * 0.34 * q, '#d8e5ff', 1.8); } } }
    else if (k === 1) { for (let i = 0; i < 2; i++) { const pts = []; for (let j = 0; j <= 20; j++) { const t = j / 20, an = i * Math.PI + t * 4.2 - T * 1.1; pts.push([Math.cos(an) * r * (0.2 + t * 0.85), Math.sin(an) * r * (0.2 + t * 0.85)]); } p.poly(pts, '#8fd0ff', 2.8); } p.ring(0, 0, r * 0.17, '#e8f4ff', 2.4); }
    else if (k === 2) { for (let i = 0; i < 4; i++) { const pts = [], yy = (i - 1.5) * r * 0.5; for (let j = 0; j <= 12; j++) pts.push([lerp(-r, r, j / 12), yy + Math.sin(j * 0.75 + T * 2 + i) * 2.6]); p.poly(pts, i % 2 ? '#e0a860' : '#ffcf8c', 2.6, 1 - i * 0.12); } }
    else { for (let i = 0; i < 6; i++) { const q = (T * 0.5 + i * 0.37) % 1, xx = (i - 2.5) * r * 0.36, yy = lerp(-r, r, q); if (i % 2) p.line(xx, yy, xx - 2, yy + 7, '#8fb4ff', 2.2, 1 - q * 0.5); else p.dot(xx, yy, 2.7, '#eef4ff', 1 - q * 0.5); } }
    g.restore();
  };

  scene('names', {
    layout(s) {
      const { w, h, mob } = s, d = s.d; d.cx = w / 2; d.by = mob ? 82 : 86; d.X = [0, 1, 2, 3].map((i) => w * (0.125 + i * 0.25)); d.dy = h - (mob ? 50 : 52); d.R = mob ? 40 : 62; d.ly = d.dy - (mob ? 78 : 92);
      /* 腳印：從大樓門口走到四個偵探面前 */
      d.tr = d.X.map((x, i) => { const pts = [], n = mob ? 24 : 24, x0 = d.cx + (i - 1.5) * 12, y0 = d.by + (mob ? 86 : 92), x1 = x, y1 = d.dy - 46, mx = lerp(x0, x1, 0.82), my = lerp(y0, y1, 0.34); for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t, px = u * u * x0 + 2 * u * t * mx + t * t * x1, py = u * u * y0 + 2 * u * t * my + t * t * y1, tx = 2 * u * (mx - x0) + 2 * t * (x1 - mx), ty = 2 * u * (my - y0) + 2 * t * (y1 - my), a = Math.atan2(ty, tx), o = (k % 2 ? 1 : -1) * (mob ? 4 : 5); pts.push([px - Math.sin(a) * o, py + Math.cos(a) * o, a + Math.PI / 2]); } return pts; });
      const top = mob ? 196 : 188, gap = mob ? 35 : 38; d.P2 = mob ? d.X.map((x, i) => [clamp(x, 52, w - 52), d.ly - (i % 2 ? 72 : 106)]) : d.X.map((x) => [x, d.ly - 84]);
      d.P3 = NAMES.map((_, i) => mob ? [w * (i % 2 ? 0.745 : 0.255), top + Math.floor(i / 2) * gap] : [d.X[i % 4], top + (2 - Math.floor(i / 4)) * gap]);
      const r = seeded(51); d.ck = NAMES.map((_, i) => mob ? [w * (0.1 + (i % 6) * 0.16), 62 + Math.floor(i / 6) * 74] : [w * (0.05 + i * 0.0818), 84 + (i % 2) * 26 + r() * 6]);
    },
    draw(s, p, g) {
      const { w, h, mob, d } = s, T = s.still ? 2 : s.T, st = s.still ? 5 : s.step, see = s.k(4, 0.5, 2.6, E.sin), tab = s.k(5, 0, 0.8);

      /* 霧裡的問號 */
      const q = s.k(1, 0.2, 1) * (1 - s.k(3, 0, 0.6)); p.glow(d.cx, d.by, mob ? 120 : 170, '#46589a', 0.5 * q);
      if (q > 0.01) { const u = mob ? 0.92 : 1.06; g.save(); g.globalAlpha *= 0.85 * q; g.translate(d.cx, d.by - 4); g.scale(u, u); g.fillStyle = '#1b2650'; g.beginPath(); g.moveTo(-62, -22); g.lineTo(0, -50); g.lineTo(62, -22); g.lineTo(56, -22); g.lineTo(56, 44); g.lineTo(66, 44); g.lineTo(66, 52); g.lineTo(-66, 52); g.lineTo(-66, 44); g.lineTo(-56, 44); g.lineTo(-56, -22); g.closePath(); g.fill(); g.restore(); for (let i = 0; i < 9; i++) p.glow(d.cx + (i - 4) * w * 0.072 + Math.sin(T * 0.21 + i * 1.9) * 20, d.by + 30 + (i % 3) * 13 + Math.cos(T * 0.17 + i) * 7, mob ? 84 : 140, '#3a4a86', 0.13 * q); }
      p.text('？', d.cx, d.by + 2, { s: mob ? 54 : 66, c: '#7f90c6', w: 800, a: q });
      p.text('到底是誰？', d.cx, d.by + (mob ? 66 : 72), { s: mob ? 15 : 16, c: C.mute, a: q });

      /* 腳印：先只看得到手電筒照到的那一圈，第四步才整條亮起來 */
      for (let i = 0; i < 4; i++) {
        const on = s.k(1, 0.5 + i * 0.5, 1.3 + i * 0.5), [lx, ly] = [d.X[i], d.ly]; const lamp = on * (1 - tab); p.glow(lx, ly, d.R * 1.5, C.goldL, 0.42 * lamp);
        if (lamp > 0.01) { const tx = lx + (mob ? 14 : 17), ty = d.dy - 6, l = g.createRadialGradient(tx, ty, 2, tx, ty, ty - ly + d.R); l.addColorStop(0, 'rgba(255,224,154,.62)'); l.addColorStop(0.55, 'rgba(255,224,154,.20)'); l.addColorStop(1, 'rgba(255,224,154,.05)'); g.save(); g.globalAlpha *= lamp; g.fillStyle = l; g.beginPath(); g.moveTo(tx, ty); g.lineTo(lx - d.R, ly); g.ellipse(lx, ly, d.R, d.R * 0.8, 0, Math.PI, TAU); g.closePath(); g.fill(); g.restore(); }
        d.tr[i].forEach(([x, y, a], k) => { const near = 1 - map(Math.hypot(x - lx, y - ly), d.R * 0.62, d.R * 1.02), full = clamp(see * (d.tr[i].length + 6) - (d.tr[i].length - k)); foot(g, x, y, a, mob ? 1 : 1.2, mix('#ffe09a', '#ff9a90', see), Math.max(near * on, full) * (1 - tab)); });
        sleuth(p, g, lx, d.dy, mob ? 0.86 : 1.06, s.k(1, 0.1 + i * 0.5, 0.8 + i * 0.5, E.back) * (1 - tab));
      }

      /* 第三步：名字一多，霧裡就像來了一整群人 */
      for (let i = 0; i < 12; i++) { const a = s.k(3, 0.3 + i * 0.22, 0.9 + i * 0.22), m = s.k(4, 0.4 + (i % 6) * 0.09, 1.5 + (i % 6) * 0.09), [x, y] = d.ck[i]; cloak(p, g, lerp(x, d.cx, m), lerp(y, d.by, m), (mob ? 0.86 : 1) * (1 - m * 0.55), a * (1 - map(m, 0.7, 1)), T, i); }

      /* 第四步：英國說背後是同一個機關 */
      /* 第五步：表上兩列分屬兩個機關，大樓就分成兩棟 */
      const of = s.k(4, 1.2, 2.2, E.back), off = (mob ? 86 : 150) * tab, ou = (mob ? 0.92 : 1.06) * (0.6 + 0.4 * clamp(of)) * (1 - 0.22 * tab); office(p, g, d.cx - off, d.by - 4, ou, clamp(of), T); office(p, g, d.cx + off, d.by - 4, ou, tab, T);
      p.text('俄羅斯軍情局（GRU）', d.cx, d.by + (mob ? 66 : 70), { s: mob ? 16 : 18, c: C.redL, w: 800, a: s.k(4, 1.9, 2.5) * (1 - tab), halo: C.bg0 });
      for (const [n, q] of [['俄羅斯軍情局', -1], ['俄羅斯對外情報局', 1]]) p.text(n, d.cx + q * off, d.by + (mob ? 56 : 60), { s: mob ? 15.5 : 18, c: C.redL, w: 800, a: tab, halo: C.bg0 });

      /* 十二張名牌 */
      for (let i = 0; i < 12; i++) {
        const first = i < 4, a = (first ? s.k(2, 0.3 + i * 0.75, 0.8 + i * 0.75, E.back) : s.k(3, 0.5 + (i - 4) * 0.36, 0.9 + (i - 4) * 0.36, E.out)) * (1 - tab); if (a <= 0.01) continue;
        const mv = first ? s.k(3, 0, 0.9) : 1, A = first ? d.P2[i] : [d.P3[i][0], d.P3[i][1] - 40], k = first ? mv : clamp(a), x = lerp(A[0], d.P3[i][0], k), y = lerp(A[1], d.P3[i][1], k), red = s.k(4, 2 + i * 0.06, 2.5 + i * 0.06);
        p.chip(NAMES[i], x, y, { s: mob ? 14 : 15, px: mob ? 9 : 12, h: mob ? 27 : 29, bg: mix('#1b2a5e', '#45202c', red), bd: mix(C.blue, C.red, red), fg: '#fff', a: clamp(a) });
        if (first) { const ha = s.k(2, 0.7 + i * 0.75, 1.2 + i * 0.75) * (1 - s.k(3, 0, 0.4)); p.text(HOW[i], x, y + (mob ? 24 : 26), { s: mob ? 14 : 15, c: C.goldL, a: ha, halo: C.bg0 }); }
      }

      /* 第五步：兩家公司第一版對照表，還有微軟的天氣 */
      if (tab > 0.01) {
        const W = Math.min(mob ? w - 20 : 612, w - 20), x0 = (w - W) / 2, y0 = mob ? 186 : 180, rh = mob ? 48 : 36, hh = mob ? 32 : 32, cw = W / 4; p.box(x0, y0, W, hh + rh * 2 + 8, 12, 'rgba(38,28,10,.72)', C.gold, 1.8, tab);
        TABLE.forEach((row, j) => row.forEach((t, i) => { const wide = (q) => { p.font(mob ? 14.5 : 16, 700); return Math.max(...(mob ? q.split('\n') : [q.replace('\n', ' ')]).map((v) => g.measureText(v).width)); }, a = j ? s.k(5, 0.7 + (j - 1) * 1.1 + i * 0.3, 1.2 + (j - 1) * 1.1 + i * 0.3) : tab, y = j ? y0 + hh + (j - 0.5) * rh + 2 : y0 + hh / 2 + 2; p.text(mob ? t : t.replace('\n', i === 3 ? '' : ' '), x0 + cw * (i + 0.5), y, { s: j ? (mob ? 14.5 : 16) : (mob ? 13.5 : 15), c: j ? (i === 3 ? C.redL : '#fff') : C.goldL, w: j ? 700 : 700, a, lh: 1.25 }); if (j && i && i < 3) p.text('＝', x0 + cw * i + (wide(row[i - 1]) - wide(t)) / 4, y, { s: 17, c: C.gold, w: 800, a }); }));
        p.line(x0 + 12, y0 + hh + 2, x0 + W - 12, y0 + hh + 2, C.goldD, 1.2, tab);
        const yy = y0 + hh + rh * 2 + (mob ? 46 : 42); p.text('微軟改用天氣分國家', d.cx, yy - (mob ? 10 : 8), { s: mob ? 15 : 16, c: C.mute, a: s.k(5, 2.6, 3.2) });
        SKY.forEach(([n, c], i) => { const a = s.k(5, 2.8 + i * 0.35, 3.3 + i * 0.35), x = mob ? w * (0.27 + (i % 2) * 0.46) : d.X[i] * 0.86 + w * 0.07, y = yy + (mob ? 34 + Math.floor(i / 2) * 78 : 38); sky(p, g, i, x, y, mob ? 14 : 16, T, a); p.text(n, x, y + (mob ? 27 : 29), { s: mob ? 15 : 16, c: '#fff', w: 700, a }); p.text(c, x, y + (mob ? 46 : 49), { s: mob ? 14 : 14.5, c: C.mute, a }); });
      }
    }
  });
};

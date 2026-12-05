/* =========================================================================
   BỐN LOÀI HOA cho bố cục "giấy kem" (thay hoa sen), vẽ lối màu nước theo đặc điểm thật:
   maudon  — mẫu đơn (Paeonia lactiflora): hoa kép to, cánh ngoài rộng mép gợn, lõi xếp dày,
             hồng đậm ở gốc nhạt dần ra mép; nụ tròn có đài xanh ôm; lá kép xẻ thuỳ nhọn, cuống đỏ.
   lan     — lan hồ điệp (Phalaenopsis): cành cong, hoa xếp hàng; 3 lá đài + 2 cánh lớn gần tròn
             + môi ở giữa (thuỳ bên vàng, thuỳ giữa hồng tím, 2 tua); nụ tròn cuối cành; lá dày bóng ở gốc.
   moclan  — mộc lan (Magnolia × soulangeana): hoa hình chén mọc thẳng trên cành gỗ xám,
             mặt ngoài cánh hồng tím ở gốc, đầu trắng; nụ phủ lông bạc.
   tra     — hoa trà trắng (Camellia japonica, kép đều): cánh tròn xếp vòng xoắn; lá xanh đậm bóng,
             mép răng cưa; nụ tròn có vảy bao nâu xanh.
   ========================================================================= */
(function () {
  const { f, rnd, pts, wc, ink, blur, add } = window.A;
  const TAU = Math.PI * 2;
  const at = (x, y, rot, sc, body) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sc})">${body}</g>`;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- hình cánh: gốc (0,0), đầu hướng lên; mép trên có thể gợn sóng / lõm giữa ---------- */
  function petalD(L, w, o = {}) {
    const { a = 0, notch = 0, ruffle = 0, seed = 1, tip = 1, base = .42 } = o;
    const r = rnd(seed), wl = w * (1 + a), wr = w * (1 - a);
    const xL = -wl * .96, xR = wr * .96, yS = -L * .7, cx = (xL + xR) / 2, rx = (xR - xL) / 2, ry = L * .3 * tip;
    const ph = r() * 6, k = 3 + Math.floor(r() * 3);
    const top = [];
    for (let i = 0; i <= 28; i++) {
      const t = Math.PI - (i / 28) * Math.PI;
      let x = cx + rx * Math.cos(t), y = yS - ry * Math.sin(t);
      y += ruffle * L * .045 * Math.sin(k * t * 2 + ph) * Math.sin(t);
      y += notch * L * .07 * Math.exp(-(((t - Math.PI / 2) / .16) ** 2));
      top.push([x, y]);
    }
    return `M0 0C${f(-wl * base)} ${f(-L * .06)} ${f(-wl * 1.03)} ${f(-L * .38)} ${f(xL)} ${f(yS)}L${pts(top)}C${f(wr * 1.03)} ${f(-L * .38)} ${f(wr * base)} ${f(-L * .06)} 0 0Z`;
  }
  function veinD(L, w, a = 0, n = 9, reach = .9) {
    let d = '';
    for (let k = 0; k < n; k++) {
      const t = (k / (n - 1)) * 2 - 1, side = t < 0 ? w * (1 + a) : w * (1 - a);
      d += `M${f(t * w * .06)} ${f(-L * .04)}Q${f(t * side * .9)} ${f(-L * .45)} ${f(t * side * .7)} ${f(-L * (reach - Math.abs(t) * .14))}`;
    }
    return d;
  }
  let fiCount = 0;
  const petal = (x, y, rot, L, w, o = {}) => {
    const d = petalD(L, w, o), fl = o.fl || `p${(fiCount = (fiCount + 1) % 3)}`;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${o.sx || 1} ${o.sy || 1})"><g filter="url(#${fl})"><path d="${d}" fill="url(#${o.g || 'pA'})"/><path d="${d}" fill="url(#pH)"/></g>` +
      (o.vein === false ? '' : `<path d="${veinD(L, w, o.a || 0, o.n || 9, o.reach || .88)}" fill="none" stroke="${o.vc || '#b85674'}" stroke-opacity="${o.vo || .16}" stroke-width=".55" filter="url(#ink)"/>`) + '</g>';
  };
  /* lá nhọn hai đầu */
  const leafD = (L, w, a = 0) => `M0 0C${f(w * (1 + a))} ${f(-L * .18)} ${f(w * (1.05 + a))} ${f(-L * .66)} 0 ${f(-L)}C${f(-w * (1.05 - a))} ${f(-L * .66)} ${f(-w * (1 - a))} ${f(-L * .18)} 0 0Z`;
  const leaf = (x, y, rot, L, w, g, o = {}) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><g filter="url(#${o.fl || 'wL'})"><path d="${leafD(L, w, o.a || 0)}" fill="url(#${g})"/></g>` +
    `<path d="M0 -2Q${f(w * .08)} ${f(-L * .5)} 0 ${f(-L * .94)}" stroke="${o.mid || '#dfe9cf'}" stroke-opacity=".55" stroke-width=".8" fill="none"/>` +
    (o.gloss ? `<path d="M${f(-w * .5)} ${f(-L * .25)}Q${f(-w * .72)} ${f(-L * .55)} ${f(-w * .3)} ${f(-L * .82)}" stroke="#fff" stroke-opacity=".38" stroke-width="${f(w * .14)}" stroke-linecap="round" fill="none" filter="url(#bl1)"/>` : '') +
    (o.teeth ? `<path d="${leafD(L, w, o.a || 0)}" fill="none" stroke="${o.teeth}" stroke-opacity=".55" stroke-width=".9" stroke-dasharray=".8 3.2"/>` : '') +
    (o.side ? (() => { let d = ''; for (let i = 1; i < 7; i++) { const t = i / 7; [1, -1].forEach((s) => { d += `M0 ${f(-L * t * .9)}Q${f(s * w * .45)} ${f(-L * (t * .9 + .06))} ${f(s * w * .8)} ${f(-L * (t * .9 + .14))}`; }); } return `<path d="${d}" stroke="${o.mid || '#dfe9cf'}" stroke-opacity=".3" stroke-width=".55" fill="none"/>`; })() : '') + '</g>';
  /* cuống: dải thuôn có màu */
  const stem = (d, w, c1, c2, o = {}) => `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${w}" stroke-linecap="round" filter="url(#wT)"/>` +
    `<path d="${d}" fill="none" stroke="${c2}" stroke-width="${f(w * .3)}" stroke-linecap="round" stroke-opacity=".5" transform="translate(${f(-w * .2)} 0)"/>` + (o.extra || '');
  /* dải lụa buộc bó hoa (màu theo bộ) */
  const ribbon = (c1, c2, c3) => `<g filter="url(#wS)">` +
    `<path d="M-3 4C-10 24 -2 40 -14 58C-22 70 -14 86 -26 104C-24 106 -21 108 -18 109C-6 90 -14 74 -6 62C4 46 -2 26 4 6Z" fill="${c1}"/>` +
    `<path d="M3 4C14 18 10 32 24 44C34 52 34 66 48 76C50 74 52 71 53 68C40 58 42 46 30 36C18 26 20 14 8 2Z" fill="${c2}"/>` +
    `<path d="M-29 -9C-19 -3 19 -3 29 -9L29 7C19 13 -19 13 -29 7Z" fill="${c1}"/>` +
    `<path d="M0 -2C-8 -16 -26 -22 -30 -12C-32 -4 -14 0 0 -2Z" fill="${c3}"/><path d="M0 -2C8 -17 27 -21 30 -11C31 -3 14 1 0 -2Z" fill="${c2}"/>` +
    `<ellipse cx="0" cy="-1" rx="5" ry="6" fill="${c2}"/></g>` +
    `<path d="M-26 -1C-14 3 14 3 26 -1M-24 -12C-16 -16 -8 -15 -3 -6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>`;
  const smooth = (P) => {
    let d = `M${f(P[0][0])} ${f(P[0][1])}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d;
  };
  const shadow = (x, y, rx, ry, op = .16) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="#2e2a24" fill-opacity="${op}" filter="url(#bl6)"/>`;

  const BASEFX = (rim, leafRim) => `
${['p0', 'p1', 'p2'].map((id, i) => wc(id, { seed: 5 + i * 13, disp: 4 + i, rimRGB: rim, rimOp: .5, l1: .26, g1: .16 })).join('')}
${wc('wL', { seed: 7, disp: 5, freq: .025, rim: 1.4, rimRGB: leafRim, rimOp: .55, l1: .32, g1: .18 })}
${wc('wS', { seed: 13, disp: 2.5, freq: .04, rim: .9, rimRGB: [.82, .78, .74], rimOp: .45 })}
${wc('wT', { us: true, seed: 41, disp: 2.5, freq: .03, rimRGB: [.7, .72, .66], rimOp: .45 })}
${ink('ink', 1.3)}${blur('bl1', 1.2)}${blur('bl3', 3)}${blur('bl6', 6)}`;
  const lin = (id, stops, x2 = 0, y2 = 0, x1 = 0, y1 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
  const HL = (c) => lin('pH', [[0, c, .2], [.28, '#fff', 0], [.5, '#fff', .3], [.72, '#fff', 0], [1, c, .18]], 1, 0, 0, 0);

  /* =====================================================================
     MẪU ĐƠN
     ===================================================================== */
  {
    const DEFS = BASEFX([.88, .66, .74], [.6, .68, .58]) + HL('#b94e6e') +
      lin('pA', [[0, '#dc7c97'], [.3, '#eeaabd'], [.68, '#f9d9e1'], [1, '#fff0f3']]) +
      lin('pB', [[0, '#cf6585'], [.45, '#e897ad'], [1, '#f8d1dc']]) +
      lin('pK', [[0, '#f3cbd5'], [.6, '#fbe5ea'], [1, '#fff6f7']]) +
      lin('bud', [[0, '#d97a95'], [.6, '#efb0c1'], [1, '#f9dbe3']]) +
      lin('lf', [[0, '#2f5a3c'], [.55, '#4f7d55'], [1, '#86a873']]) +
      lin('lf2', [[0, '#3b6545'], [1, '#9cb985']]);

    function peony(seed, R = 58) {
      const r = rnd(seed), v = () => r() - .5;
      let s = '';
      // cánh bao phía sau
      [-84, -56, -26, 4, 34, 62, 86].forEach((a) => { s += petal(Math.sin(a / 57.3) * R * .14, -R * .04, a + v() * 8, R * (1 + v() * .14), R * .5, { g: 'pA', ruffle: .7, notch: .45, seed: seed + a, a: v() * .3, n: 11 }); });
      // vòng giữa
      [-58, -34, -12, 12, 34, 58].forEach((a) => { s += petal(Math.sin(a / 57.3) * R * .1, -R * .12, a * .8 + v() * 6, R * (.8 + v() * .1), R * .42, { g: 'pA', ruffle: .9, notch: .5, seed: seed + 7 * a, a: v() * .3 }); });
      // cánh bao phía trước, mở ra (thấy mặt trong nhạt)
      [[-150, -R * .3], [-176, -R * .06], [168, R * .18], [146, R * .34]].forEach(([a, x]) => { s += petal(x, -R * .02, a + v() * 6, R * (.78 + v() * .1), R * .5, { g: 'pK', ruffle: .6, notch: .3, sy: .62, seed: seed + a, a: v() * .3, vo: .12 }); });
      // lõi: cánh nhỏ gợn xếp dày, có bóng giữa các lớp
      const cx = 0, cy = -R * .44;
      let core = '', sh = '';
      const items = Array.from({ length: 24 }, (_, i) => { const a = r() * TAU, d = Math.sqrt(r()); return { x: cx + Math.cos(a) * d * R * .42, y: cy + Math.sin(a) * d * R * .24, w: R * (.13 + r() * .1), h: R * (.07 + r() * .06), rot: v() * 50, i }; })
        .sort((p, q) => p.y - q.y);
      items.forEach((p) => {
        sh += `<ellipse cx="${f(p.x)}" cy="${f(p.y + p.h * .6)}" rx="${f(p.w * .9)}" ry="${f(p.h * .6)}" fill="#b24e6e" fill-opacity=".32"/>`;
        core += `<path d="M${f(-p.w)} 0Q${f(-p.w * .2)} ${f(-p.h * 2.4)} ${f(p.w)} 0Q0 ${f(-p.h * .7)} ${f(-p.w)} 0Z" transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.rot)})" fill="url(#${p.i % 3 ? 'pK' : 'pB'})"/>`;
      });
      s += `<g filter="url(#bl3)">${sh}</g><g filter="url(#p1)">${core}</g>`;
      s += `<g fill="#e7b54a">${Array.from({ length: 7 }, () => `<circle cx="${f(cx + v() * R * .3)}" cy="${f(cy + v() * R * .16)}" r="${f(.8 + r())}"/>`).join('')}</g>`;
      return s;
    }
    function bud(seed, R = 17) {
      const r = rnd(seed), v = () => r() - .5;
      return `<g filter="url(#p2)"><circle cx="0" cy="${-R}" r="${R}" fill="url(#bud)"/></g>` +
        `<path d="M${-R * .5} ${-R * 1.7}Q0 ${-R * 2.15} ${R * .55} ${-R * 1.65}M${-R * .8} ${-R * 1.3}Q${-R * .1} ${-R * 1.6} ${R * .3} ${-R * 1.85}" stroke="#b9566f" stroke-opacity=".35" stroke-width=".8" fill="none"/>` +
        [-46, -14, 18, 50].map((a, i) => leaf(v() * 3, 2, a + v() * 8, R * (1.5 + (i % 2) * .4), R * .36, 'lf2', { fl: 'wL' })).join('');
    }
    /* lá kép mẫu đơn: cuống đỏ, 3 nhánh, mỗi nhánh 2–3 thuỳ nhọn */
    function foliage(seed, L = 70) {
      const r = rnd(seed), v = () => r() - .5;
      /* lá kép hai lần ba: cuống đỏ chia 3 nhánh; mỗi nhánh mang 3 lá chét thuôn, đầu nhọn, có lá chét xẻ đôi */
      let s = `<path d="M0 0Q${f(L * .04)} ${f(-L * .3)} 0 ${f(-L * .5)}" stroke="#8e4b4f" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      const group = (x, y, dir, k) => {
        let g = '';
        const ex = x + Math.cos(dir) * L * .18 * k, ey = y + Math.sin(dir) * L * .18 * k;
        g += `<path d="M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}" stroke="#8e4b4f" stroke-width="1.5" stroke-linecap="round"/>`;
        const base = dir * 57.3 + 90;
        [[0, 1], [-34, .78], [34, .78]].forEach(([da, kk], i) => {
          const len = L * .62 * k * kk * (.92 + r() * .16);
          g += leaf(ex, ey, base + da + v() * 8, len, len * .2, i ? 'lf2' : 'lf', { side: true, a: v() * .2 });
          if (i && r() < .5) g += leaf(ex, ey, base + da * 1.7 + v() * 8, len * .7, len * .16, 'lf2', { side: true });
        });
        return g;
      };
      s += group(0, -L * .5, -Math.PI / 2, 1);
      s += group(0, -L * .26, -Math.PI / 2 - .95, .8);
      s += group(0, -L * .26, -Math.PI / 2 + .95, .8);
      return s;
    }
    const STEM = (d, w = 4.5) => stem(d, w, '#5e7c48', '#9fbb7a');

    // bó hoa (hero): hoa dồn sát, lá kép to làm nền
    {
      const T = [262, 486];
      let st = '';
      [[170, 330], [360, 320], [262, 300], [200, 230], [330, 214], [130, 250], [400, 240]].forEach(([x, y]) => { st += STEM(`M${T[0]} ${T[1]}Q${f((T[0] + x) / 2)} ${f((T[1] + y) / 2 + 14)} ${x} ${y}`); });
      [240, 254, 268, 282, 296].forEach((x) => { st += STEM(`M${T[0]} ${T[1]}Q${f((T[0] + x) / 2)} 556 ${x} 636`); });
      const body = at(120, 420, -70, 1.7, foliage(3)) + at(410, 420, 66, 1.65, foliage(5)) + at(170, 300, -40, 1.5, foliage(9)) + at(370, 290, 38, 1.5, foliage(11)) + at(262, 330, 0, 1.6, foliage(12)) + st +
        at(130, 252, -30, 1.05, bud(13)) + at(402, 238, 26, 1.1, bud(15)) +
        shadow(196, 236, 56, 18) + at(198, 250, -14, .82, peony(16)) + shadow(332, 222, 56, 18) + at(332, 236, 14, .84, peony(18)) +
        shadow(158, 330, 66, 22) + at(160, 346, -24, .96, peony(17)) + shadow(368, 322, 66, 22) + at(366, 338, 22, .98, peony(19)) +
        shadow(262, 292, 80, 26) + at(262, 312, -3, 1.22, peony(23)) + at(262, 486, -6, 1, ribbon('#ecc3cd', '#dca4b3', '#f5d9df'));
      add('maudon', 'bouquet', 520, 660, DEFS, body, { trim: true, pad: 90 });
    }
    add('maudon', 'corner', 420, 480, DEFS, at(330, 40, 150, 2.1, foliage(21)) + at(420, 160, 210, 1.8, foliage(25)) + at(250, 60, 120, 1.5, foliage(26)) + STEM('M430 230Q330 260 250 330') + at(250, 336, -60, 1.1, bud(27)) + shadow(330, 120, 70, 24) + at(336, 140, -40, 1.05, peony(29)));
    add('maudon', 'bloom', 520, 440, DEFS, at(210, 380, -58, 1.9, foliage(31)) + at(310, 380, 56, 1.85, foliage(33)) + at(260, 380, 0, 1.6, foliage(34)) + STEM('M260 440Q258 380 258 330', 6) + STEM('M120 440Q110 360 96 300', 4) + at(96, 300, -14, 1.05, bud(35)) + shadow(258, 300, 96, 30) + at(258, 330, -2, 1.55, peony(37)), { trim: true, pad: 90 });
    add('maudon', 'spread', 520, 520, DEFS, at(140, 150, 130, 2.2, foliage(41)) + at(300, 90, 160, 2, foliage(43)) + at(80, 330, 100, 1.9, foliage(45)) + STEM('M0 120Q100 160 170 240') + at(176, 250, 40, 1.15, bud(47)) + shadow(270, 250, 84, 28) + at(270, 280, 30, 1.3, peony(49)));
    add('maudon', 'sprig', 300, 300, DEFS, at(110, 280, -40, 1.3, foliage(51)) + STEM('M150 300Q146 230 142 170') + at(142, 172, -4, 1.3, bud(53)), { trim: true, pad: 90 });
    add('maudon', 'footer', 1200, 560, DEFS,
      at(120, 560, -40, 2.8, foliage(61)) + at(340, 580, 30, 2.4, foliage(63)) + at(1080, 560, 40, 2.8, foliage(65)) + at(820, 600, -30, 2.4, foliage(67)) + at(640, 560, 0, 2.2, foliage(68)) +
      STEM('M470 560Q470 420 456 300', 6) + at(456, 302, -6, 1.6, bud(69)) + shadow(900, 420, 130, 40) + at(900, 450, -4, 2.2, peony(71)) + shadow(640, 480, 90, 28) + at(640, 500, 10, 1.5, peony(73)));
  }

  /* =====================================================================
     LAN HỒ ĐIỆP
     ===================================================================== */
  {
    const DEFS = BASEFX([.86, .84, .9], [.58, .68, .56]) + HL('#9d86a5') +
      lin('pA', [[0, '#e7dde9'], [.25, '#f7f3f8'], [1, '#ffffff']]) +
      lin('pS', [[0, '#e1d7e3'], [.35, '#f4f0f5'], [1, '#fdfcfd']]) +
      lin('lip', [[0, '#f0bfd3'], [.5, '#d0598f'], [1, '#a8336a']], 0, 1, 0, 0) +
      lin('bud', [[0, '#cbd6a6'], [.6, '#eef0dc'], [1, '#fbfaf3']]) +
      lin('lf', [[0, '#2f5a36'], [.6, '#4f7f4a'], [1, '#86a865']]) +
      lin('rt', [[0, '#a7ad9a'], [1, '#cdd3c0']], 1, 0, 0, 0);

    function orchid(seed, S = 34) {
      const r = rnd(seed), v = () => r() - .5;
      let s = '';
      [-150, 150].forEach((a) => { s += petal(0, 3, a + v() * 6, S * .88, S * .24, { g: 'pS', tip: 1.2, base: .3, vc: '#9b88a3', vo: .14, n: 7 }); });
      s += petal(0, -1, v() * 4, S * .9, S * .26, { g: 'pS', tip: 1.2, base: .3, vc: '#9b88a3', vo: .14, n: 7 });
      [-74, 74].forEach((a) => { s += petal(0, -2, a + v() * 5, S * .96, S * .56, { g: 'pA', tip: 1.05, base: .5, a: a < 0 ? .12 : -.12, vc: '#a58aa8', vo: .13, n: 13, reach: .92 }); });
      // môi: thuỳ bên vàng có sọc đỏ, thuỳ giữa hồng tím, hai tua; mấu vàng; trụ trắng
      s += `<g filter="url(#wS)">` +
        [-1, 1].map((k) => `<ellipse cx="${k * S * .17}" cy="${S * .06}" rx="${S * .13}" ry="${S * .2}" transform="rotate(${k * 28} ${k * S * .17} ${S * .06})" fill="#f2c64c"/>`).join('') +
        `<path d="M0 ${S * .1}C${S * .22} ${S * .2} ${S * .24} ${S * .46} 0 ${S * .62}C${-S * .24} ${S * .46} ${-S * .22} ${S * .2} 0 ${S * .1}Z" fill="url(#lip)"/>` +
        `<ellipse cx="0" cy="${S * .12}" rx="${S * .1}" ry="${S * .07}" fill="#f4d04d"/></g>` +
        [-1, 1].map((k) => `<path d="M${k * S * .14} ${S * .02}L${k * S * .22} ${S * .16}M${k * S * .12} ${S * .08}L${k * S * .2} ${S * .2}" stroke="#c4372e" stroke-width=".7" stroke-opacity=".7"/>`).join('') +
        `<path d="M${-S * .03} ${S * .6}C${-S * .1} ${S * .7} ${-S * .2} ${S * .68} ${-S * .2} ${S * .6}M${S * .03} ${S * .6}C${S * .1} ${S * .7} ${S * .2} ${S * .68} ${S * .2} ${S * .6}" stroke="#a8336a" stroke-width=".9" fill="none" stroke-linecap="round"/>` +
        Array.from({ length: 6 }, () => `<circle cx="${f(v() * S * .16)}" cy="${f(S * (.24 + r() * .22))}" r=".8" fill="#8e1f4c"/>`).join('') +
        `<path d="M0 ${-S * .12}C${S * .07} ${-S * .1} ${S * .07} ${S * .05} 0 ${S * .1}C${-S * .07} ${S * .05} ${-S * .07} ${-S * .1} 0 ${-S * .12}Z" fill="#fffaf2" stroke="#e6dccd" stroke-width=".5"/>`;
      return s;
    }
    const obud = (R = 7) => `<g filter="url(#p2)"><ellipse cx="0" cy="${-R}" rx="${R}" ry="${R * 1.25}" fill="url(#bud)"/></g><path d="M0 ${-R * 2.2}Q${R * .3} ${-R} 0 0" stroke="#a4ad84" stroke-opacity=".5" stroke-width=".6" fill="none"/>`;
    /* cành hoa cong: đi theo đường cong bậc ba, hoa nhỏ dần, cuối là nụ */
    function spray(x0, y0, c1, c2, x1, y1, n, size, seed) {
      const r = rnd(seed);
      const P = (t) => { const m = 1 - t; return [m * m * m * x0 + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t * t * t * x1, m * m * m * y0 + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t * t * t * y1]; };
      let s = stem(`M${x0} ${y0}C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${x1} ${y1}`, 2.6, '#6f7f52', '#a9b58a'), fl = '';
      for (let i = 0; i < n + 3; i++) {
        const t = .3 + (i / (n + 2)) * .7, [x, y] = P(t);
        if (i < n) {
          const sz = size * (1 - i * .07), ox = (i % 2 ? 1 : -1) * sz * .25, oy = sz * .55;
          s += `<path d="M${f(x)} ${f(y)}Q${f(x + ox)} ${f(y + oy * .4)} ${f(x + ox)} ${f(y + oy)}" stroke="#7d8a5e" stroke-width="1.1" fill="none"/>`;
          fl = at(x + ox, y + oy + sz * .2, (r() - .5) * 18, sz / 34, orchid(seed + i * 7)) + fl;
        } else s += at(x, y, 20 + (r() - .5) * 30, 1 - (i - n) * .18, obud());
      }
      return s + fl;
    }
    const oleaf = (x, y, rot, L) => leaf(x, y, rot, L, L * .26, 'lf', { gloss: true, mid: '#cfe0b8' });
    const root = (d) => `<path d="${d}" stroke="url(#rt)" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#wT)"/><path d="${d}" stroke="#7f8f58" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="0 1000 6" opacity=".9"/>`;

    add('lan', 'bouquet', 540, 640, DEFS,
      oleaf(280, 470, -70, 160) + oleaf(250, 476, 64, 150) + oleaf(268, 470, -12, 120) + root('M262 474C230 520 250 560 214 600') +
      spray(262, 470, [240, 330], [150, 210], 40, 220, 6, 42, 3) + spray(262, 470, [300, 300], [380, 160], 480, 120, 5, 38, 9) + spray(262, 470, [250, 360], [210, 250], 230, 90, 4, 34, 17) +
      at(262, 476, -6, 1, ribbon('#e6dbe7', '#cdbad0', '#f2ecf3')), { trim: true, pad: 90 });
    add('lan', 'corner', 420, 480, DEFS, spray(430, 30, [330, 20], [230, 90], 170, 300, 6, 40, 21) + oleaf(440, 10, -120, 150));
    add('lan', 'bloom', 520, 440, DEFS, oleaf(260, 430, -72, 170) + oleaf(250, 432, 70, 160) + oleaf(256, 430, 8, 120) + spray(256, 430, [250, 300], [150, 170], 40, 140, 6, 46, 31) + spray(256, 430, [300, 320], [420, 230], 500, 150, 3, 38, 37), { trim: true, pad: 90 });
    add('lan', 'spread', 520, 520, DEFS, oleaf(60, 120, 120, 200) + oleaf(80, 90, 160, 180) + root('M40 150C120 200 120 260 200 290') + spray(20, 60, [160, 40], [300, 120], 380, 300, 6, 44, 41));
    add('lan', 'sprig', 300, 300, DEFS, spray(40, 40, [120, 20], [220, 80], 250, 220, 4, 36, 51), { trim: true, pad: 90 });
    add('lan', 'footer', 1200, 560, DEFS,
      oleaf(170, 580, -58, 260) + oleaf(150, 586, 70, 230) + oleaf(1050, 580, 56, 250) + oleaf(1060, 586, -66, 220) +
      spray(170, 560, [240, 300], [420, 220], 600, 260, 7, 50, 61) + spray(1050, 560, [980, 330], [820, 260], 680, 300, 6, 46, 67));
  }

  /* =====================================================================
     MỘC LAN
     ===================================================================== */
  {
    const DEFS = BASEFX([.86, .7, .8], [.62, .7, .56]) + HL('#9a4f74') +
      lin('pO', [[0, '#8e365f'], [.16, '#b65d86'], [.38, '#e7bccd'], [.6, '#f8ecef'], [1, '#fffdfb']]) +
      lin('pI', [[0, '#efd6df'], [.4, '#fbf1f2'], [1, '#fffdfb']]) +
      lin('fz', [[0, '#8f8573'], [.6, '#bdb4a2'], [1, '#e1dbcf']]) +
      lin('br', [[0, '#4f4238'], [1, '#7a6a5c']], 1, 0, 0, 0) +
      lin('lf', [[0, '#5f8a4c'], [1, '#b6cf8a']]);

    function magnolia(seed, S = 42, open = 0) {
      const r = rnd(seed), v = () => r() - .5, sp = .7 + open * 1.1;
      let s = '';
      [-24 * sp, 2, 22 * sp].forEach((a, i) => { s += petal(v() * 3, -2, a + v() * 6, S * (1.18 + v() * .1), S * .27, { g: 'pI', tip: 1.25, base: .3, seed: seed + i, vc: '#c58aa4', vo: .12, n: 7 }); });
      if (open) s += `<g filter="url(#wS)"><path d="M-5 ${-S * .2}C-6 ${-S * .45} 6 ${-S * .45} 5 ${-S * .2}Z" fill="#d79bb0"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${f(-5 + i)} ${f(-S * .2)}l${f(v() * 4)} ${f(-S * .1)}" stroke="#b05a7e" stroke-width=".8"/>`).join('')}</g>`;
      [[-44 * sp, -6], [48 * sp, 6]].forEach(([a, x], i) => { s += petal(x, 0, a + v() * 6, S * (1.06 + v() * .08), S * .28, { g: 'pO', tip: 1.2, base: .3, seed: seed + 9 + i, a: a < 0 ? .2 : -.2, vc: '#8e3a63', vo: .18, n: 8 }); });
      [-12 * sp, 14 * sp].forEach((a, i) => { s += petal(v() * 3, 1, a + v() * 5, S * (1.12 + v() * .08), S * .3, { g: 'pO', tip: 1.2, base: .3, seed: seed + 19 + i, vc: '#8e3a63', vo: .18, n: 8 }); });
      s += `<g filter="url(#wS)"><path d="M-7 2C-8 -4 8 -4 7 2C5 8 -5 8 -7 2Z" fill="#7d6c52"/></g>`;
      return s;
    }
    function fuzz(seed, S = 22, tipPink = 0) {
      const r = rnd(seed);
      let hairs = '';
      for (let i = 0; i < 46; i++) { const t = r(), x = (r() - .5) * S * .7 * Math.sin(Math.PI * Math.min(1, t * 1.2)), y = -t * S * 1.5; hairs += `M${f(x)} ${f(y)}l${f((r() - .5) * 3)} ${f(-1.5 - r() * 2)}`; }
      return (tipPink ? petal(0, -S * .8, 0, S * .9, S * .2, { g: 'pO', tip: 1.3, vo: .1, n: 5 }) : '') +
        `<g filter="url(#p2)"><path d="M0 0C${S * .45} ${-S * .3} ${S * .5} ${-S * 1.1} 0 ${-S * 1.6}C${-S * .5} ${-S * 1.1} ${-S * .45} ${-S * .3} 0 0Z" fill="url(#fz)"/></g>` +
        `<path d="${hairs}" stroke="#f4f0e6" stroke-opacity=".7" stroke-width=".55" fill="none"/>` +
        `<path d="M${-S * .25} 0Q0 ${S * .25} ${S * .25} 0Q0 ${-S * .15} ${-S * .25} 0Z" fill="#5e4d3e"/>`;
    }
    /* cành gỗ: dải thuôn sẫm, có mắt gỗ và bì khổng */
    function branch(P, w0, w1, seed) {
      const r = rnd(seed), d = smooth(P);
      let bits = '';
      for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 3; k++) { const t = r(); bits += `<ellipse cx="${f(lerp(P[i][0], P[i + 1][0], t))}" cy="${f(lerp(P[i][1], P[i + 1][1], t))}" rx="1.5" ry=".6" fill="#c2b49f" fill-opacity=".75"/>`; }
      return `<path d="${d}" fill="none" stroke="#4d4036" stroke-width="${w0}" stroke-linecap="round" filter="url(#wT)"/>` +
        `<path d="${d}" fill="none" stroke="#857464" stroke-width="${f(w1)}" stroke-linecap="round" stroke-opacity=".6" transform="translate(${f(-w0 * .18)} ${f(-w0 * .12)})"/>${bits}`;
    }
    const mleaf = (x, y, rot, L) => leaf(x, y, rot, L, L * .3, 'lf', { a: .1 });

    add('moclan', 'bouquet', 540, 660, DEFS,
      branch([[270, 486], [250, 400], [210, 320], [150, 240], [110, 180]], 9, 3, 1) + branch([[250, 400], [310, 330], [370, 270], [420, 210]], 7, 2.6, 2) +
      branch([[210, 320], [250, 250], [270, 170]], 5, 2.2, 3) + branch([[250, 400], [200, 380], [120, 360]], 5, 2.2, 6) + branch([[270, 486], [290, 566], [300, 646]], 9, 6, 4) +
      at(424, 206, 30, 1.2, fuzz(5, 20)) + at(112, 176, -30, 1.2, fuzz(7, 24, 1)) + at(120, 360, -70, 1.1, fuzz(8, 20, 1)) +
      at(272, 172, -4, 1.6, magnolia(11)) + at(372, 270, 24, 1.35, magnolia(13, 42, 1)) + at(206, 318, -22, 1.45, magnolia(17)) + at(150, 244, -30, 1.2, magnolia(19)) + at(310, 332, 16, 1.15, magnolia(21)) +
      at(270, 486, -6, 1, ribbon('#e8cbd6', '#d4a8ba', '#f3e2e9')), { trim: true, pad: 90 });
    add('moclan', 'corner', 420, 480, DEFS, branch([[440, 20], [360, 90], [290, 180], [230, 300]], 10, 3.5, 21) + branch([[360, 90], [300, 60], [240, 64]], 5, 2.5, 22) +
      at(240, 64, -80, 1.2, fuzz(23, 22)) + at(230, 300, -150, 1.2, fuzz(25, 20, 1)) + at(296, 176, -36, 1.7, magnolia(27)) + at(380, 70, 40, 1.2, magnolia(28)));
    add('moclan', 'bloom', 540, 460, DEFS, branch([[30, 440], [150, 370], [270, 330], [410, 260], [520, 220]], 11, 3.5, 31) + branch([[270, 330], [262, 250]], 6, 3, 32) + branch([[150, 370], [120, 300]], 5, 2.5, 34) +
      at(520, 220, 60, 1.2, fuzz(33, 22)) + at(120, 300, -20, 1.35, magnolia(36)) + at(262, 254, -4, 2.1, magnolia(35, 42, 1)) + at(410, 262, 20, 1.5, magnolia(37)), { trim: true, pad: 90 });
    add('moclan', 'spread', 520, 520, DEFS, branch([[0, 40], [120, 120], [230, 230], [300, 360]], 12, 4, 41) + branch([[120, 120], [220, 90], [300, 110]], 6, 2.5, 42) +
      at(300, 112, 70, 1.2, fuzz(43, 24)) + at(300, 362, 160, 1.2, fuzz(45, 22, 1)) + at(232, 230, 150, 1.8, magnolia(47, 42, 1)) + at(130, 124, 120, 1.3, magnolia(48)));
    add('moclan', 'sprig', 300, 320, DEFS, branch([[160, 320], [150, 220], [130, 140]], 6, 2.5, 51) + at(132, 142, -6, 1.6, magnolia(53)) + at(152, 230, 50, 1.1, fuzz(55, 18)), { trim: true, pad: 90 });
    add('moclan', 'footer', 1200, 560, DEFS,
      branch([[0, 500], [200, 444], [420, 420], [620, 384], [840, 340], [1060, 284], [1200, 250]], 14, 5, 61) + branch([[420, 420], [460, 330]], 6, 3, 62) + branch([[840, 340], [820, 240]], 6, 3, 63) + branch([[620, 384], [600, 320]], 5, 2.5, 66) +
      at(1200, 250, 70, 1.3, fuzz(64, 26)) + at(460, 332, -6, 2, magnolia(65)) + at(820, 246, 4, 2.5, magnolia(67, 42, 1)) + at(1040, 292, 20, 1.8, magnolia(69)) + at(600, 322, -10, 1.6, magnolia(70)) + at(260, 436, -20, 1.4, fuzz(71, 24, 1)));
  }

  /* =====================================================================
     HOA TRÀ TRẮNG
     ===================================================================== */
  {
    const DEFS = BASEFX([.84, .82, .76], [.5, .62, .54]) + HL('#a0977f') +
      lin('pA', [[0, '#e6dfd0'], [.3, '#f5f2ea'], [.7, '#fdfcf9'], [1, '#ffffff']]) +
      lin('pC', [[0, '#ded5c2'], [.5, '#f4f0e7'], [1, '#fdfcf8']]) +
      lin('lf', [[0, '#173f2d'], [.55, '#2d5f44'], [1, '#4d8262']]) +
      lin('lf2', [[0, '#1f4834'], [1, '#5f9070']]) +
      lin('bd', [[0, '#5d6b45'], [1, '#93915e']]);

    function camellia(seed, R = 46, sy = .92) {
      const r = rnd(seed), v = () => r() - .5;
      let s = '';
      s += `<g filter="url(#p0)"><ellipse cx="0" cy="0" rx="${f(R * .86)}" ry="${f(R * .86 * sy)}" fill="url(#pC)"/></g>`;
      const rings = [[7, 1, .86, .6], [7, .78, .8, .54], [6, .57, .74, .5], [5, .38, .66, .46], [3, .2, .6, .44]];
      rings.forEach(([n, k, wk, lk], ri) => {
        const rk = R * k, off = r() * TAU;
        if (ri) s += `<ellipse cx="0" cy="${f(rk * .12)}" rx="${f(rk * 1.02)}" ry="${f(rk * .98 * sy)}" fill="#a79a7c" fill-opacity=".1" filter="url(#bl3)"/>`;
        for (let i = 0; i < n; i++) {
          const th = off + (i / n) * TAU + v() * .2, bx = Math.cos(th) * rk * .38, by = Math.sin(th) * rk * .38 * sy;
          s += `<g transform="scale(1 ${sy})">` + petal(bx / 1, by / sy, (th * 57.3) + 90, rk * lk * 1.5, rk * wk * .72, { g: ri > 2 ? 'pC' : 'pA', tip: .95, base: .6, notch: .15, seed: seed + ri * 11 + i, vc: '#a49a80', vo: .07, n: 5 }) + '</g>';
        }
      });
      s += `<ellipse cx="0" cy="0" rx="${R * .06}" ry="${R * .04}" fill="#ddd3bd" filter="url(#bl1)"/>`;
      return s;
    }
    function cbud(seed, R = 12) {
      const r = rnd(seed);
      return `<g filter="url(#p1)"><circle cx="0" cy="${-R}" r="${R}" fill="url(#pA)"/></g>` +
        `<g filter="url(#wS)">${[-60, -20, 20, 60, -40, 40].map((a, i) => `<path d="M0 0C${R * .7} ${-R * .3} ${R * .7} ${-R * .9} 0 ${-R * (1.05 + (i > 3 ? .3 : 0))}C${-R * .7} ${-R * .9} ${-R * .7} ${-R * .3} 0 0Z" transform="rotate(${a * .5})" fill="url(#bd)" fill-opacity="${i > 3 ? .8 : 1}"/>`).join('')}</g>`;
    }
    const cleaf = (x, y, rot, L, g = 'lf') => leaf(x, y, rot, L, L * .3, g, { gloss: true, teeth: '#163a28', mid: '#a9c7a6', a: .06 });
    const twig = (d, w = 3.4) => stem(d, w, '#5b4a3c', '#8b7a66');

    /* chùm lá bóng ôm quanh bông hoa */
    const nest = (x, y, R, seed) => { const r = rnd(seed); return [-150, -100, -40, 20, 80, 140].map((a, i) => cleaf(x, y, a + (r() - .5) * 20, R * (1.5 + r() * .5), i % 2 ? 'lf2' : 'lf')).join(''); };
    add('tra', 'bouquet', 520, 660, DEFS,
      [[160, 330], [370, 320], [262, 292], [200, 230], [330, 214]].map(([x, y]) => twig(`M262 486Q${(262 + x) / 2} ${(486 + y) / 2 + 10} ${x} ${y}`)).join('') +
      [240, 254, 268, 282, 296].map((x) => twig(`M262 486Q${(262 + x) / 2} 556 ${x} 636`)).join('') +
      nest(160, 330, 46, 1) + nest(370, 320, 46, 2) + nest(262, 290, 52, 3) +
      at(200, 232, -10, 1.15, cbud(3)) + at(330, 216, 14, 1.2, cbud(5)) +
      shadow(160, 342, 52, 18) + at(160, 330, 0, .9, camellia(7)) + shadow(370, 332, 52, 18) + at(370, 320, 0, .92, camellia(9)) + shadow(262, 304, 66, 22) + at(262, 290, 0, 1.22, camellia(11)) +
      at(262, 486, -6, 1, ribbon('#e9e6dc', '#cfcab9', '#f5f3ec')), { trim: true, pad: 90 });
    add('tra', 'corner', 420, 480, DEFS, twig('M440 0Q360 100 250 240', 4.5) + nest(340, 120, 72, 21) + cleaf(260, 230, 160, 80, 'lf2') +
      at(252, 238, -30, 1.2, cbud(22)) + shadow(342, 132, 60, 20) + at(340, 120, 0, 1.2, camellia(23)));
    add('tra', 'bloom', 580, 540, DEFS, twig('M40 430Q200 360 470 250', 4.5) + cleaf(120, 390, -110, 92) + cleaf(450, 262, 80, 80, 'lf2') + nest(270, 320, 88, 31) +
      at(470, 250, 50, 1.2, cbud(32)) + shadow(270, 334, 90, 28) + at(270, 318, 0, 1.6, camellia(33)), { trim: true, pad: 90 });
    add('tra', 'spread', 520, 520, DEFS, twig('M0 60Q160 150 330 340', 5) + cleaf(60, 90, 30, 110) + cleaf(140, 140, 160, 104, 'lf2') + nest(258, 246, 78, 41) +
      at(150, 150, 0, 1.2, cbud(42)) + shadow(260, 260, 70, 22) + at(258, 246, 0, 1.35, camellia(43)));
    add('tra', 'sprig', 300, 300, DEFS, twig('M150 300Q146 220 140 150') + cleaf(146, 240, -60, 76) + cleaf(144, 210, 60, 70, 'lf2') + cleaf(140, 160, -20, 60) + at(140, 152, 0, 1.6, cbud(51)), { trim: true, pad: 90 });
    add('tra', 'footer', 1200, 620, DEFS,
      twig('M0 520Q300 430 600 450T1200 400', 6) + cleaf(1100, 410, 60, 118, 'lf2') + nest(180, 480, 72, 61) + nest(600, 440, 96, 62) + nest(880, 436, 76, 63) +
      at(330, 460, 0, 1.4, cbud(64)) + shadow(600, 460, 120, 34) + at(600, 440, 0, 2.2, camellia(65)) + shadow(880, 450, 80, 24) + at(880, 436, 0, 1.5, camellia(66)) + shadow(180, 490, 70, 22) + at(180, 480, 0, 1.3, camellia(67)));
  }

  /* =====================================================================
     HOA LY — theo giống đang được chuộng cho tiệc cưới:
     lykep  — ly kép trắng viền hồng (Roselily / double Oriental, không nhị, nhiều tầng cánh)
     lyhong — ly Sorbonne (Oriental hồng): 6 cánh nhọn mép gợn, đầu cánh cong ngược,
              sọc hồng giữa cánh, mép trắng, đốm & gai thịt đỏ tía gần họng, họng xanh, 6 nhị bao phấn nâu cam
     rum    — hoa rum / calla trắng (Zantedeschia aethiopica): mo hoa hình phễu, mép loe, đầu nhọn quặp,
              bông mo vàng bên trong, cuống dài nhẵn, bó cổ dài thắt nơ
     ===================================================================== */
  /* cánh ly: gốc hẹp, phình giữa, nhọn đầu, mép gợn; bend: đầu cánh lệch sang bên */
  function lilyD(L, w, o = {}) {
    const { wave = .5, seed = 1, bend = 0, k = 5 } = o, r = rnd(seed), ph = r() * 6, ph2 = r() * 6;
    const side = (s, phase) => {
      const P = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        let hw = w * (t < .45 ? .2 + .8 * Math.sin((t / .45) * Math.PI / 2) : Math.pow(Math.cos(((t - .45) / .55) * Math.PI / 2), .85));
        hw *= 1 + wave * .1 * Math.sin(k * t * Math.PI * 2 + phase) * Math.min(1, t * 2);
        P.push([s * hw + bend * L * t * t * t, -L * t]);
      }
      return P;
    };
    const A = side(-1, ph), B = side(1, ph2).reverse();
    return smooth(A.concat(B.slice(1))) + 'Z';
  }
  const tepal = (x, y, rot, L, w, o = {}) => {
    const d = lilyD(L, w, o), fl = o.fl || `p${(fiCount = (fiCount + 1) % 3)}`, id = 'c' + (++clipN);
    let over = '';
    if (o.stripe) over += `<path d="M0 ${f(-L * .04)}Q${f(o.bend * L * .2 || 0)} ${f(-L * .5)} ${f((o.bend || 0) * L * .7)} ${f(-L * .86)}" stroke="${o.stripe}" stroke-width="${f(w * .7)}" stroke-linecap="round" fill="none" opacity=".75" filter="url(#bl3)"/>`;
    if (o.throat) over += `<ellipse cx="0" cy="${f(-L * .1)}" rx="${f(w * .32)}" ry="${f(L * .16)}" fill="${o.throat}" opacity=".7" filter="url(#bl3)"/>`;
    if (o.spots) { const r = rnd((o.seed || 1) * 7); for (let i = 0; i < o.spots; i++) { const t = .1 + r() * .42, sx = (r() - .5) * w * (.5 + t), rr = .5 + r() * 1.1; over += `<ellipse cx="${f(sx + (o.bend || 0) * L * t ** 3)}" cy="${f(-L * t)}" rx="${f(rr)}" ry="${f(rr * (1.2 + r()))}" fill="${o.spotC || '#9a1f4f'}" fill-opacity="${f(.55 + r() * .4)}"/>`; } }
    if (o.edge) over += `<path d="${d}" fill="none" stroke="${o.edge}" stroke-width="${f(w * .32)}" opacity=".85" filter="url(#bl3)"/>`;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${o.sx || 1} ${o.sy || 1})"><clipPath id="${id}"><path d="${d}"/></clipPath><g filter="url(#${fl})"><path d="${d}" fill="url(#${o.g || 'pA'})"/>` +
      `<g clip-path="url(#${id})">${over}</g><path d="${d}" fill="url(#pH)"/></g>` +
      `<path d="M0 ${f(-L * .06)}Q${f((o.bend || 0) * L * .15)} ${f(-L * .5)} ${f((o.bend || 0) * L * .72)} ${f(-L * .9)}" stroke="${o.vc || '#fff'}" stroke-opacity="${o.vo || .55}" stroke-width=".7" fill="none"/></g>`;
  };
  let clipN = 0;

  /* bố cục chung cho hai giống ly (hoa nở nhìn chếch, nụ dài, lá mác mọc so le) */
  function lilySet(d, DEFS, F, B, rib) {
    const along = (x0, y0, x1, y1, n, L, seed, g = 'lf') => { const r = rnd(seed); let o = ''; for (let i = 0; i < n; i++) { const t = .2 + .7 * (i / Math.max(1, n - 1)), x = lerp(x0, x1, t), y = lerp(y0, y1, t), base = Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90; o += lleaf(x, y, base + (i % 2 ? 1 : -1) * (38 + r() * 20), L * (.8 + r() * .4), i % 2 ? 'lf2' : g); } return o; };
    const S = (x0, y0, x1, y1, w = 4) => lstem(`M${x0} ${y0}Q${f((x0 + x1) / 2 + (x1 - x0) * .1)} ${f((y0 + y1) / 2)} ${x1} ${y1}`, w);
    const fl = (x, y, rot, sc, seed, tilt) => shadow(x, y + 10 * sc, 50 * sc, 18 * sc, .12) + at(x, y, rot, sc, F(seed, undefined, tilt));
    const bd = (x, y, rot, L) => at(x, y, rot, 1, B(L));
    const T = [262, 486];
    add(d, 'bouquet', 520, 660, DEFS,
      S(...T, 170, 300) + S(...T, 356, 292) + S(...T, 262, 196) + S(...T, 150, 196, 3) + S(...T, 384, 182, 3) + S(...T, 226, 330) + S(...T, 306, 336) +
      [244, 256, 268, 280].map((x) => lstem(`M262 486Q${(262 + x) / 2} 556 ${x} 636`, 4)).join('') +
      along(...T, 170, 300, 3, 74, 1) + along(...T, 356, 292, 3, 76, 2) + along(...T, 262, 196, 4, 66, 3) + along(...T, 150, 196, 2, 62, 4) + along(...T, 384, 182, 2, 62, 5) +
      bd(150, 200, -24, 64) + bd(384, 186, 22, 60) +
      fl(170, 296, -18, 1.18, 7, .8) + fl(356, 290, 22, 1.14, 9, .78) + fl(262, 206, 4, 1.22, 11, .84) + fl(262, 342, 30, .9, 13, .7) +
      at(262, 486, -6, 1, rib), { trim: true, pad: 90 });
    add(d, 'corner', 420, 480, DEFS, S(440, 0, 300, 160, 4.5) + S(330, 120, 220, 280, 3.5) + along(440, 0, 300, 160, 3, 80, 21) + along(330, 120, 220, 280, 2, 64, 22) +
      bd(220, 280, -140, 66) + fl(296, 158, -10, 1.3, 23, .8));
    add(d, 'bloom', 580, 540, DEFS, S(40, 430, 470, 250, 4.5) + along(40, 430, 470, 250, 4, 84, 31) + S(250, 350, 420, 200, 3.5) +
      bd(420, 204, 40, 70) + fl(250, 330, -6, 1.6, 33, .78), { trim: true, pad: 90 });
    add(d, 'spread', 520, 520, DEFS, S(0, 60, 320, 330, 5) + along(0, 60, 320, 330, 3, 96, 41) + S(150, 170, 270, 110, 3.5) + bd(272, 112, 70, 66) +
      fl(250, 262, 12, 1.4, 43, .8));
    add(d, 'sprig', 300, 320, DEFS, S(150, 320, 140, 140, 3.6) + lleaf(148, 270, -40, 70) + lleaf(146, 236, 44, 64, 'lf2') + lleaf(143, 196, -30, 56) + bd(140, 146, 0, 84), { trim: true, pad: 90 });
    add(d, 'footer', 1200, 620, DEFS,
      lstem('M0 540Q300 450 600 470T1200 420', 5.5) + along(0, 540, 600, 470, 4, 100, 61) + along(600, 470, 1200, 420, 4, 96, 62) +
      S(420, 480, 330, 380, 3.5) + bd(330, 384, -30, 72) + S(960, 450, 1060, 360, 3.5) + bd(1060, 364, 40, 66) +
      fl(600, 450, -4, 2, 65, .76) + fl(860, 446, 10, 1.4, 66, .8) + fl(210, 500, -14, 1.3, 67, .82));
  }
  const lleaf = (x, y, rot, L, g = 'lf') => leaf(x, y, rot, L, L * .16, g, { gloss: true, mid: '#cfe0bd', side: false });
  const lstem = (d, w = 4) => stem(d, w, '#4e7445', '#a7c486');
  const lbud = (L, g = 'bud', tip = '#e9a7bc') => {
    const d = `M0 0C${f(L * .1)} ${f(-L * .25)} ${f(L * .2)} ${f(-L * .62)} ${f(L * .05)} ${f(-L * .98)}Q0 ${f(-L * 1.04)} ${f(-L * .05)} ${f(-L * .98)}C${f(-L * .2)} ${f(-L * .62)} ${f(-L * .1)} ${f(-L * .25)} 0 0Z`;
    return `<g filter="url(#p2)"><path d="${d}" fill="url(#${g})"/></g><path d="M0 ${f(-L * .1)}Q${f(L * .06)} ${f(-L * .6)} 0 ${f(-L * .96)}M${f(-L * .07)} ${f(-L * .3)}Q${f(-L * .1)} ${f(-L * .7)} ${f(-L * .03)} ${f(-L * .94)}" stroke="#fff" stroke-opacity=".45" stroke-width=".7" fill="none"/>` +
      `<ellipse cx="0" cy="${f(-L * .9)}" rx="${f(L * .06)}" ry="${f(L * .1)}" fill="${tip}" opacity=".6" filter="url(#bl1)"/>`;
  };

  /* ---------- LY SORBONNE ---------- */
  {
    const DEFS = BASEFX([.86, .6, .7], [.5, .64, .5]) + HL('#c2477a') +
      lin('pA', [[0, '#d7e3b0'], [.12, '#f6c2d4'], [.5, '#ee95b3'], [.85, '#f6c4d4'], [1, '#fbe4ec']]) +
      lin('pE', [[0, '#fff', 0], [.35, '#fff', 0], [1, '#fff', .9]], 1, 0, 0, 0) +
      lin('bud', [[0, '#9cb779'], [.55, '#d9b9b0'], [1, '#f0a9bf']]) +
      lin('lf', [[0, '#2c5735'], [.55, '#457a48'], [1, '#79a464']]) +
      lin('lf2', [[0, '#386343'], [1, '#93b97c']]);
    /* hoa nở nhìn chếch: 3 lá đài (hẹp, ở sau) + 3 cánh (rộng, ở trước), nhị toả ra */
    function sorbonne(seed, L = 70, tilt = .8) {
      const r = rnd(seed), v = () => r() - .5, off = v() * 20;
      let back = '', front = '', st = '';
      const T = (a, Lk, wk, i) => tepal(0, 0, a, L * Lk, L * wk, { g: 'pA', wave: .45, k: 4, seed: seed + i * 5, bend: (i % 2 ? 1 : -1) * .07, stripe: '#de5d8d', edge: '#fffafc', spots: 18, sy: 1, throat: '#cfe0a0', vc: '#fff', vo: .5 });
      [30, 150, 270].forEach((a, i) => { back += T(a + off + v() * 8, 1.04 + v() * .08, .23, i); });
      [90, 210, 330].forEach((a, i) => { front += T(a + off + v() * 8, .98 + v() * .08, .31, i + 3); });
      // nhị: chỉ nhị xanh trắng cong ra, bao phấn nâu cam hình thoi nằm ngang
      for (let i = 0; i < 6; i++) {
        const a = (off + 60 * i + 15 + v() * 14) / 57.3, l = L * (.55 + v() * .1), ex = Math.cos(a) * l, ey = Math.sin(a) * l;
        st += `<path d="M0 0Q${f(ex * .5 - ey * .12)} ${f(ey * .5 + ex * .12)} ${f(ex)} ${f(ey)}" stroke="#d9e4bf" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
          `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(L * .065)}" ry="${f(L * .022)}" transform="rotate(${f(a * 57.3 + 90 + v() * 30)} ${f(ex)} ${f(ey)})" fill="#9a4a22"/>` +
          `<ellipse cx="${f(ex - .6)}" cy="${f(ey - .6)}" rx="${f(L * .035)}" ry="${f(L * .01)}" transform="rotate(${f(a * 57.3 + 90)} ${f(ex)} ${f(ey)})" fill="#d4874a" opacity=".8"/>`;
      }
      const pa = (off - 75) / 57.3, pl = L * .62;
      st += `<path d="M0 0Q${f(Math.cos(pa) * pl * .5)} ${f(Math.sin(pa) * pl * .4)} ${f(Math.cos(pa) * pl)} ${f(Math.sin(pa) * pl)}" stroke="#cfdcae" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${f(Math.cos(pa) * pl)}" cy="${f(Math.sin(pa) * pl)}" r="${f(L * .035)}" fill="#8fa865"/>`;
      return `<g transform="scale(1 ${tilt})">${back}${front}<circle r="${f(L * .07)}" fill="#bcd28a" filter="url(#bl1)"/>${st}</g>`;
    }
    lilySet('lyhong', DEFS, sorbonne, (L) => lbud(L, 'bud', '#e9a7bc'), ribbon('#f3c9d6', '#e3a2b7', '#fbe3ea'));
  }

  /* ---------- LY KÉP TRẮNG VIỀN HỒNG ---------- */
  {
    const DEFS = BASEFX([.9, .8, .84], [.5, .64, .5]) + HL('#d08aa0') +
      lin('pA', [[0, '#dfe8c4'], [.16, '#fbf7f2'], [.6, '#ffffff'], [.9, '#fbe6ec'], [1, '#f5c8d5']]) +
      lin('pB', [[0, '#d2dfb0'], [.3, '#f7f4ec'], [1, '#fdf3f6']]) +
      lin('bud', [[0, '#a9c08a'], [.5, '#e7eccf'], [1, '#f6dde5']]) +
      lin('lf', [[0, '#2c5735'], [.55, '#457a48'], [1, '#79a464']]) +
      lin('lf2', [[0, '#386343'], [1, '#93b97c']]);
    /* nhiều tầng cánh: tầng ngoài 6 cánh rộng, tầng giữa 6 cánh lệch 30°, tầng trong cánh nhỏ cụp vào; không nhị */
    function roselily(seed, L = 64, tilt = .82) {
      const r = rnd(seed), v = () => r() - .5, off = v() * 30;
      let s = '';
      const T = (a, Lk, wk, i, g = 'pA') => tepal(0, 0, a, L * Lk, L * wk, { g, wave: .35, k: 3, seed: seed + i * 3, bend: (i % 2 ? 1 : -1) * .05, edge: '#f3b9ca', vc: '#e9b7c6', vo: .35 });
      for (let i = 0; i < 6; i++) s += T(off + i * 60 + v() * 8, 1 + v() * .08, .34, i);
      s += `<circle r="${f(L * .5)}" fill="#b98a95" opacity=".14" filter="url(#bl6)"/>`;
      for (let i = 0; i < 6; i++) s += T(off + 30 + i * 60 + v() * 10, .74 + v() * .08, .32, i + 6);
      s += `<circle r="${f(L * .32)}" fill="#b98a95" opacity=".14" filter="url(#bl3)"/>`;
      for (let i = 0; i < 6; i++) s += T(off + 10 + i * 60 + v() * 14, .46 + v() * .08, .3, i + 12, 'pB');
      return `<g transform="scale(1 ${tilt})">${s}<circle r="${f(L * .06)}" fill="#c8d89a" filter="url(#bl1)"/></g>`;
    }
    lilySet('lykep', DEFS, roselily, (L) => lbud(L, 'bud', '#f2c6d3'), ribbon('#eef0e6', '#d4dac6', '#f8f9f3'));
  }

  /* ---------- HOA RUM (CALLA) ---------- */
  {
    const DEFS = BASEFX([.86, .86, .8], [.5, .64, .5]) + HL('#b9b49c') +
      lin('pO', [[0, '#a8bf7c'], [.14, '#e2e8c8'], [.4, '#fafaf3'], [1, '#ffffff']]) +
      lin('pI', [[0, '#ece7cc'], [.45, '#f8f6ec'], [1, '#ffffff']]) +
      lin('sp', [[0, '#d7a83a'], [1, '#f3d36a']]) +
      lin('lf', [[0, '#2c5735'], [.55, '#457a48'], [1, '#79a464']]) +
      lin('lf2', [[0, '#386343'], [1, '#93b97c']]);
    /* mo hoa nhìn nghiêng ¾: gốc thuôn trên cuống, miệng loe hình phễu, mép trước cuộn ra, đầu nhọn quặp nhẹ */
    function calla(S = 1, flip = 1) {
      const outer = 'M0 0C-3 -20 -6 -40 -14 -58C-22 -74 -34 -82 -36 -92C-36 -100 -24 -106 -10 -112C2 -118 10 -128 14 -140C14 -126 16 -112 26 -100C34 -90 36 -80 28 -74C20 -66 12 -52 6 -32C4 -18 2 -8 0 0Z';
      const inner = 'M-30 -92C-24 -102 -8 -108 4 -116C8 -106 14 -96 22 -88C26 -82 22 -78 14 -78C0 -78 -18 -82 -30 -92Z';
      const lip = 'M-36 -92C-30 -82 -12 -76 6 -76C18 -76 26 -76 28 -74C22 -70 10 -68 -2 -70C-18 -72 -32 -80 -36 -92Z';
      return `<g transform="scale(${S * flip} ${S})"><g filter="url(#p0)"><path d="${outer}" fill="url(#pO)"/></g>` +
        `<g filter="url(#p1)"><path d="${inner}" fill="url(#pI)"/></g>` +
        `<path d="M-3 -80Q-2 -90 0 -100" stroke="url(#sp)" stroke-width="4.6" stroke-linecap="round" fill="none"/>` +
        `<g filter="url(#p2)"><path d="${lip}" fill="#ffffff"/></g>` +
        `<path d="M-1 -6C-4 -30 -10 -52 -24 -74M1 -8C4 -32 10 -54 22 -72" stroke="#b9c39a" stroke-opacity=".5" stroke-width=".8" fill="none"/></g>`;
    }
    const cstem = (d, w = 5) => stem(d, w, '#557c43', '#b5cf8c');
    /* cành rum: cuống cong nhẹ từ (x0,y0) tới gốc hoa (x1,y1); hoa nghiêng theo hướng cuống */
    const C = (x0, y0, x1, y1, sc = 1, flip = 1, w = 5) => { const ang = Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90; return cstem(`M${x0} ${y0}Q${f((x0 + x1) / 2 - (y1 - y0) * .06)} ${f((y0 + y1) / 2)} ${x1} ${y1}`, w) + at(x1, y1 + 2, ang, sc, calla(1, flip)); };
    const aleaf = (x, y, rot, L, g = 'lf') => leaf(x, y, rot, L, L * .3, g, { gloss: true, mid: '#cfe0bd', side: true });
    const T = [262, 470];
    add('rum', 'bouquet', 520, 680, DEFS,
      aleaf(240, 380, -30, 150) + aleaf(290, 380, 34, 140, 'lf2') +
      [234, 246, 258, 270, 282, 294].map((x) => cstem(`M262 470Q${(262 + x) / 2} 560 ${x} 660`, 5)).join('') +
      C(...T, 150, 262, 1.5, 1) + C(...T, 374, 256, 1.5, -1) + C(...T, 200, 210, 1.55, 1) + C(...T, 324, 204, 1.55, -1) + C(...T, 262, 182, 1.65, 1) + C(...T, 222, 290, 1.35, -1) + C(...T, 302, 286, 1.35, 1) +
      at(262, 470, -4, 1, ribbon('#eef0e6', '#d4dac6', '#f8f9f3')), { trim: true, pad: 90 });
    add('rum', 'corner', 420, 480, DEFS, aleaf(430, 10, -130, 200) + aleaf(400, 0, -100, 170, 'lf2') + C(440, 10, 250, 230, 1.3, 1, 5.5) + C(440, 60, 320, 300, 1.1, -1, 5));
    add('rum', 'bloom', 600, 480, DEFS, aleaf(300, 440, -70, 170) + aleaf(300, 440, 64, 160, 'lf2') + C(290, 440, 196, 300, 1.7, 1, 5.5) + C(310, 440, 404, 296, 1.65, -1, 5.5) + C(300, 440, 300, 270, 1.85, 1, 5.5), { trim: true, pad: 90 });
    add('rum', 'spread', 520, 520, DEFS, aleaf(0, 40, 130, 190) + C(0, 30, 260, 250, 1.45, -1, 6) + C(0, 100, 170, 330, 1.15, 1, 5));
    add('rum', 'sprig', 300, 340, DEFS, C(150, 340, 146, 160, 1.15, 1, 4.6), { trim: true, pad: 90 });
    add('rum', 'footer', 1200, 620, DEFS,
      aleaf(600, 600, -80, 230) + aleaf(600, 600, 76, 220, 'lf2') + aleaf(200, 600, -60, 170, 'lf2') + aleaf(1000, 600, 62, 170) +
      C(590, 610, 440, 470, 1.9, 1, 6) + C(610, 610, 760, 470, 1.9, -1, 6) + C(600, 610, 600, 440, 2.1, 1, 6.5) + C(200, 610, 140, 500, 1.5, 1, 5) + C(1000, 610, 1060, 500, 1.5, -1, 5));
  }
})();

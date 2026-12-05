/* =========================================================================
   HỒ SEN — sen hồng (Nelumbo nucifera) vẽ lối màu nước.
   Đặc điểm thật được giữ: cánh to hình lòng thuyền, gân dọc mảnh, hồng đậm ở đầu cánh
   nhạt dần về gốc; giữa hoa là gương sen vàng xanh mặt phẳng, vòng nhị vàng dày;
   lá sen tròn KHÔNG có khía (khác lá súng), mép gợn, gân toả từ tâm, thường xoè như chén;
   đài sen già hình vòi sen, mặt phẳng có lỗ hạt; nụ sen thuôn nhọn, cuống có gai nhỏ.
   ========================================================================= */
(function () {
  const { f, rnd, pts, wc, ink, blur, add } = window.A;
  const TAU = Math.PI * 2;

  const DEFS = `
${['wc0', 'wc1', 'wc2', 'wc3'].map((id, i) => wc(id, { seed: 3 + i * 14, disp: 5 + (i % 2), rimRGB: [.86, .66, .74], rimOp: .5, l1: .32, g1: .2 })).join('')}${wc('wcP', { seed: 29, disp: 5, rimRGB: [.75, .74, .6], rimOp: .6, l1: .3 })}${wc('wcT', { us: true, seed: 41, disp: 3, freq: .025, rimRGB: [.7, .78, .62], rimOp: .5 })}
${wc('wcL', { seed: 7, disp: 7, freq: .02, rim: 1.8, rimRGB: [.62, .7, .6], rimOp: .6, l1: .38, g1: .2 })}${wc('wcS', { seed: 13, disp: 2.5, freq: .04, rim: .9, rimRGB: [.8, .78, .7], rimOp: .5 })}
${ink('ink', 1.6)}${blur('bl3', 3)}${blur('bl6', 6)}
<linearGradient id="pA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fcf6ec"/><stop offset=".28" stop-color="#fbe9e6"/><stop offset=".6" stop-color="#f6c3cf"/><stop offset=".86" stop-color="#eb8fab"/><stop offset="1" stop-color="#d6648b"/></linearGradient>
<linearGradient id="pB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f6e4e0"/><stop offset=".45" stop-color="#f1bccb"/><stop offset=".8" stop-color="#e2849f"/><stop offset="1" stop-color="#c95a80"/></linearGradient>
<linearGradient id="pC" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fdf8ef"/><stop offset=".4" stop-color="#fcefea"/><stop offset=".75" stop-color="#f7cdd8"/><stop offset="1" stop-color="#ec9bb4"/></linearGradient>
<linearGradient id="pBud" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e4e8c8"/><stop offset=".22" stop-color="#f3e5d6"/><stop offset=".55" stop-color="#f3bfcc"/><stop offset=".84" stop-color="#e3829f"/><stop offset="1" stop-color="#c9527b"/></linearGradient>
<linearGradient id="pH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9466e" stop-opacity=".26"/><stop offset=".26" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#b9466e" stop-opacity=".22"/></linearGradient>
<linearGradient id="podB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3b96f"/><stop offset=".6" stop-color="#8d9f55"/><stop offset="1" stop-color="#6c8749"/></linearGradient>
<radialGradient id="podT" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#e2dc9c"/><stop offset="1" stop-color="#b8b66e"/></radialGradient>
<radialGradient id="rcT" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#eae3a0"/><stop offset="1" stop-color="#c8c070"/></radialGradient>
<linearGradient id="rcB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2c873"/><stop offset="1" stop-color="#a8a854"/></linearGradient>
<radialGradient id="lfIn" cx=".5" cy=".58" r=".62"><stop offset="0" stop-color="#cbdcaa"/><stop offset=".35" stop-color="#9dbd86"/><stop offset=".75" stop-color="#719d6c"/><stop offset="1" stop-color="#4e8160"/></radialGradient>
<linearGradient id="lfOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e9a69"/><stop offset=".5" stop-color="#557f58"/><stop offset="1" stop-color="#3d6649"/></linearGradient>
<radialGradient id="lfFlat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9e4bb"/><stop offset=".1" stop-color="#b3cb93"/><stop offset=".55" stop-color="#80a872"/><stop offset=".88" stop-color="#5b8a60"/><stop offset="1" stop-color="#44724f"/></radialGradient>
<linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9bcc7"/><stop offset=".35" stop-color="#f6dbe1"/><stop offset=".6" stop-color="#e3aebb"/><stop offset="1" stop-color="#cf8ea0"/></linearGradient>`;

  /* --- cánh hoa: gốc tại (0,0), đầu cánh hướng lên --- */
  function petalPath(L, w, a) {
    const wl = w * (1 + a), wr = w * (1 - a);
    return `M0 0C${f(-wl * .4)} ${f(-L * .1)} ${f(-wl * 1.04)} ${f(-L * .38)} ${f(-wl * .98)} ${f(-L * .66)}C${f(-wl * .92)} ${f(-L * .87)} ${f(-wl * .34)} ${f(-L * .985)} ${f(-wl * .03)} ${f(-L * 1.03)}C${f(wr * .3)} ${f(-L * .99)} ${f(wr * .92)} ${f(-L * .87)} ${f(wr * .98)} ${f(-L * .66)}C${f(wr * 1.04)} ${f(-L * .38)} ${f(wr * .4)} ${f(-L * .1)} 0 0Z`;
  }
  function veins(L, w, a, n) {
    let d = '';
    for (let k = 0; k < n; k++) {
      const t = (k / (n - 1)) * 2 - 1, side = t < 0 ? w * (1 + a) : w * (1 - a);
      d += `M${f(t * w * .07)} ${f(-L * .05)}Q${f(t * side * .98)} ${f(-L * .5)} ${f(t * side * .62)} ${f(-L * (.95 - Math.abs(t) * .16))}`;
    }
    return d;
  }
  let fi = 0;
  function petal(x, y, rot, L, w, o = {}) {
    const { a = 0, g = 'pA', sy = 1, vo = .2, n = 11 } = o;
    const d = petalPath(L, w, a);
    fi = (fi + 1) % 4;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(1 ${sy})"><g filter="url(#wc${fi})"><path d="${d}" fill="url(#${g})"/><path d="${d}" fill="url(#pH)"/></g>` +
      `<path d="${veins(L, w, a, n)}" fill="none" stroke="#bd5379" stroke-opacity="${vo}" stroke-width=".6" filter="url(#ink)"/></g>`;
  }

  /* --- hoa sen nở (nhìn nghiêng 3/4), gốc đài tại (0,0) --- */
  function stamens(r, half) {
    let s = '';
    for (let i = 0; i < 70; i++) {
      const th = (i / 70) * TAU + r() * .05, sn = Math.sin(th);
      if ((half === 'back') !== (sn < 0)) continue;
      const bx = Math.cos(th) * 12, by = -37 + sn * 4.2, L = 1 + r() * .35;
      const ex = Math.cos(th) * (25 + r() * 7) * L, ey = -37 + sn * 9 * L - 6 - r() * 7;
      s += `<path d="M${f(bx)} ${f(by)}Q${f((bx + ex) / 2 + Math.cos(th) * 2)} ${f((by + ey) / 2 - 3)} ${f(ex)} ${f(ey)}" stroke="#e5b54a" stroke-width=".9" fill="none"/>` +
        `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="1.9" ry="1.05" transform="rotate(${f(th * 57.3)} ${f(ex)} ${f(ey)})" fill="#f2c443" stroke="#b78526" stroke-width=".35"/>`;
    }
    return `<g filter="url(#wcS)">${s}</g>`;
  }
  function receptacle(r) {
    let dots = '';
    for (let i = 0; i < 9; i++) { const a = r() * TAU, rr = Math.sqrt(r()) * 10; dots += `<circle cx="${f(Math.cos(a) * rr)}" cy="${f(-42 + Math.sin(a) * rr * .34)}" r="${f(1 + r() * .5)}" fill="#9d9a44"/>`; }
    return `<g filter="url(#wcS)"><path d="M-14.5 -42C-13 -35 -10 -31 -8 -28.5L8 -28.5C10 -31 13 -35 14.5 -42Z" fill="url(#rcB)"/><ellipse cx="0" cy="-42" rx="14.5" ry="5.2" fill="url(#rcT)"/>${dots}</g>`;
  }
  function lotus(seed) {
    const r = rnd(seed), v = () => r() - .5;
    let s = '';
    [[-122, -7], [122, 7]].forEach(([rot, x]) => { s += petal(x, 3, rot + v() * 10, 48 + v() * 6, 25, { a: v() * .3, g: 'pB' }); });
    [-82, -57, -31, -6, 18, 44, 70].forEach((rot) => { s += petal(rot * .1, -1, rot + v() * 7, 76 + v() * 8, 23 + v() * 4, { a: v() * .4, g: 'pB' }); });
    [-40, -15, 11, 36].forEach((rot) => { s += petal(rot * .12, -4, rot + v() * 6, 70 + v() * 6, 22 + v() * 3, { a: v() * .3, g: 'pA' }); });
    s += stamens(r, 'back') + receptacle(r) + stamens(r, 'front');
    [[-66, -12], [64, 12]].forEach(([rot, x]) => { s += petal(x, -3, rot + v() * 6, 64 + v() * 6, 30, { a: rot < 0 ? .28 : -.28, g: 'pA' }); });
    [[-31, -9], [-1, 0], [29, 9]].forEach(([rot, x]) => { s += petal(x, 9, rot + v() * 5, 43 + v() * 4, 28 + v() * 2, { a: v() * .3, g: 'pC', sy: .9 }); });
    s += `<path d="M-13 9Q0 19 13 9Q6 14 0 14Q-6 14 -13 9Z" fill="#7f9a58" filter="url(#wcS)"/>`;
    return s;
  }
  /* --- nụ sen --- */
  function bud(seed) {
    const r = rnd(seed), v = () => r() - .5;
    return petal(-3, 1, -10 + v() * 4, 92, 19, { a: .4, g: 'pBud', n: 9 }) + petal(3, 1, 10 + v() * 4, 90, 19, { a: -.4, g: 'pBud', n: 9 }) +
      petal(0, 3, v() * 3, 100, 16.5, { a: v() * .2, g: 'pBud', n: 9 }) +
      `<g filter="url(#wcS)" fill="#84a25e"><path d="M-2 5C-13 -1 -16 -13 -13 -23C-9 -13 -5 -6 0 0Z"/><path d="M2 5C13 -1 16 -13 13 -23C9 -13 5 -6 0 0Z"/><path d="M-6 6Q0 10 6 6Q3 2 0 2Q-3 2 -6 6Z"/></g>`;
  }
  /* --- đài sen (gương sen già) --- */
  function pod(seed) {
    const r = rnd(seed);
    let holes = '';
    for (let y = -51; y <= -41; y += 4.6) for (let x = -24; x <= 24; x += 8.6) {
      const xx = x + ((y + 51) / 4.6 % 2) * 4.3 + (r() - .5) * 1.5;
      if ((xx / 27) ** 2 + ((y + 46) / 8) ** 2 > 1) continue;
      holes += `<ellipse cx="${f(xx)}" cy="${f(y)}" rx="3.3" ry="1.6" fill="#6f6b36" fill-opacity=".85"/><ellipse cx="${f(xx - .3)}" cy="${f(y - .3)}" rx="2.1" ry="1" fill="#b4ab5c"/>`;
    }
    return `<g filter="url(#wcP)"><path d="M-31 -46C-29 -30 -15 -10 -7 0L7 0C15 -10 29 -30 31 -46Z" fill="url(#podB)"/><ellipse cx="0" cy="-46" rx="31" ry="10" fill="url(#podT)"/></g>` +
      `<g filter="url(#wcS)">${holes}</g><path d="M-30 -44Q0 -33 30 -44" fill="none" stroke="#e8e3ac" stroke-opacity=".7" stroke-width="1.1"/>` +
      `<path d="M-24 -38C-18 -24 -10 -10 -5 -2M-10 -36C-7 -24 -4 -12 -2 -2M22 -38C16 -24 9 -10 5 -2" fill="none" stroke="#5f7640" stroke-opacity=".3" stroke-width=".8"/>`;
  }
  /* --- cuống: có gai nhỏ --- */
  function stem(d, w = 5) {
    return `<path d="${d}" fill="none" stroke="#66864a" stroke-width="${w}" stroke-linecap="round" filter="url(#wcT)"/>` +
      `<path d="${d}" fill="none" stroke="#a3bd7c" stroke-width="${f(w * .3)}" stroke-linecap="round" stroke-opacity=".5" transform="translate(${f(-w * .2)} 0)"/>` +
      `<path d="${d}" fill="none" stroke="#4a6533" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round" stroke-dasharray=".1 ${f(w * 3.1)} .1 ${f(w * 4.3)}" transform="translate(${f(w * .48)} 0)"/>` +
      `<path d="${d}" fill="none" stroke="#4a6533" stroke-opacity=".35" stroke-width="1.1" stroke-linecap="round" stroke-dasharray=".1 ${f(w * 3.7)}" stroke-dashoffset="${f(w * 2)}" transform="translate(${f(-w * .5)} 0)"/>`;
  }
  /* --- lá sen xoè như chén (nhìn nghiêng) --- */
  function leafCup(seed, rx, ry) {
    const r = rnd(seed), s1 = r() * 6, s2 = r() * 6, N = 96;
    const pt = (th) => [rx * Math.cos(th) * (1 + .03 * Math.sin(7 * th + s1) + .015 * Math.sin(13 * th + s2)), ry * Math.sin(th) * (1 + .07 * Math.sin(5 * th + s2))];
    const rim = Array.from({ length: N + 1 }, (_, i) => pt((i / N) * TAU));
    const front = rim.slice(0, N / 2 + 1), depth = ry * 2.6, c = [0, ry * .22];
    let veinsIn = '';
    for (let i = 0; i <= 22; i++) {
      const p = pt(Math.PI + (i / 22) * Math.PI);
      veinsIn += `M${f(c[0])} ${f(c[1])}Q${f(p[0] * .5)} ${f(p[1] * .45 + c[1] * .5 - 2)} ${f(p[0] * .97)} ${f(p[1] * .97)}`;
    }
    let veinsOut = '';
    for (let i = 1; i < 14; i++) { const p = pt((i / 14) * Math.PI); veinsOut += `M0 ${f(depth)}Q${f(p[0] * .45)} ${f(p[1] + (depth - p[1]) * .35)} ${f(p[0] * .98)} ${f(p[1] * .98)}`; }
    const drops = [[-rx * .28, -ry * .25, 3.2], [rx * .2, -ry * .05, 2.4]].map(([x, y, rr]) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rr}" ry="${f(rr * .72)}" fill="#f2f7ec" fill-opacity=".9"/><ellipse cx="${f(x + rr * .25)}" cy="${f(y + rr * .35)}" rx="${f(rr * .7)}" ry="${f(rr * .3)}" fill="#3d6649" fill-opacity=".35"/>`).join('');
    return `<g filter="url(#wcL)"><path d="M${pts(rim)}Z" fill="url(#lfIn)"/></g>` +
      `<path d="${veinsIn}" fill="none" stroke="#e8f0d6" stroke-opacity=".5" stroke-width="1" filter="url(#ink)"/>` +
      `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="5" ry="2" fill="#e4ecc9"/>${drops}` +
      `<g filter="url(#wcL)"><path d="M${pts(front)}C${f(-rx * .62)} ${f(ry * 1.35)} ${f(-rx * .14)} ${f(depth)} 0 ${f(depth)}C${f(rx * .14)} ${f(depth)} ${f(rx * .62)} ${f(ry * 1.35)} ${f(front[0][0])} ${f(front[0][1])}Z" fill="url(#lfOut)"/></g>` +
      `<path d="${veinsOut}" fill="none" stroke="#a7c48f" stroke-opacity=".38" stroke-width=".9" filter="url(#ink)"/>` +
      `<path d="M${pts(front)}" fill="none" stroke="#d3e3b6" stroke-opacity=".75" stroke-width="1.5"/>`;
  }
  /* --- lá sen tròn nhìn từ trên (không khía) --- */
  function leafFlat(seed, R) {
    const r = rnd(seed), s1 = r() * 6, s2 = r() * 6, N = 120;
    const rad = (th) => R * (1 + .022 * Math.sin(9 * th + s1) + .016 * Math.sin(4 * th + s2) + .01 * Math.sin(17 * th));
    const rim = Array.from({ length: N + 1 }, (_, i) => { const th = (i / N) * TAU; return [Math.cos(th) * rad(th), Math.sin(th) * rad(th)]; });
    let v = '', fk = '';
    const n = 21;
    for (let i = 0; i < n; i++) {
      const th = (i / n) * TAU + r() * .06, rr = rad(th) * .95, bend = (r() - .5) * .08;
      const ex = Math.cos(th + bend) * rr, ey = Math.sin(th + bend) * rr;
      v += `M${f(Math.cos(th) * 6)} ${f(Math.sin(th) * 6)}Q${f(Math.cos(th) * rr * .5)} ${f(Math.sin(th) * rr * .5)} ${f(ex)} ${f(ey)}`;
      const bx = Math.cos(th) * rr * .66, by = Math.sin(th) * rr * .66;
      [-.09, .09].forEach((k) => { fk += `M${f(bx)} ${f(by)}Q${f(Math.cos(th + k * .6) * rr * .82)} ${f(Math.sin(th + k * .6) * rr * .82)} ${f(Math.cos(th + k) * rr * .97)} ${f(Math.sin(th + k) * rr * .97)}`; });
    }
    const drops = Array.from({ length: 3 }, () => { const a = r() * TAU, d = R * (.25 + r() * .45), rr = R * (.025 + r() * .02), x = Math.cos(a) * d, y = Math.sin(a) * d; return `<circle cx="${f(x + rr * .3)}" cy="${f(y + rr * .4)}" r="${f(rr)}" fill="#2f5a41" fill-opacity=".25"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#eef5e6" fill-opacity=".85"/><circle cx="${f(x - rr * .35)}" cy="${f(y - rr * .35)}" r="${f(rr * .3)}" fill="#fff"/>`; }).join('');
    return `<g filter="url(#wcL)"><path d="M${pts(rim)}Z" fill="url(#lfFlat)"/></g>` +
      `<path d="${v}" fill="none" stroke="#e7efd2" stroke-opacity=".48" stroke-width="1.2" filter="url(#ink)"/><path d="${fk}" fill="none" stroke="#e7efd2" stroke-opacity=".3" stroke-width=".8" filter="url(#ink)"/>` +
      `<circle r="${f(R * .05)}" fill="#e3ead0"/><circle r="${f(R * .09)}" fill="none" stroke="#c9d9ad" stroke-opacity=".6"/>${drops}`;
  }
  /* --- dải lụa buộc bó hoa --- */
  function ribbon() {
    /* lụa mỏng: dải quấn cong theo bó cuống, nơ nhỏ và hai đuôi lượn, mép xoắn */
    return `<g filter="url(#wcS)">` +
      `<path d="M-3 4C-10 24 -2 40 -14 58C-22 70 -14 86 -26 104C-24 106 -21 108 -18 109C-6 90 -14 74 -6 62C4 46 -2 26 4 6Z" fill="url(#rb)"/>` +
      `<path d="M3 4C14 18 10 32 24 44C34 52 34 66 48 76C50 74 52 71 53 68C40 58 42 46 30 36C18 26 20 14 8 2Z" fill="#e5b3c0"/>` +
      `<path d="M-29 -9C-19 -3 19 -3 29 -9L29 7C19 13 -19 13 -29 7Z" fill="url(#rb)"/>` +
      `<path d="M0 -2C-8 -16 -26 -22 -30 -12C-32 -4 -14 0 0 -2Z" fill="#efc7d0"/><path d="M0 -2C8 -17 27 -21 30 -11C31 -3 14 1 0 -2Z" fill="#e8b8c4"/>` +
      `<ellipse cx="0" cy="-1" rx="5" ry="6" fill="#dca2b1"/></g>` +
      `<path d="M-26 -1C-14 3 14 3 26 -1M-24 -12C-16 -16 -8 -15 -3 -6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>` +
      `<path d="M-26 6C-14 10 14 10 26 6" fill="none" stroke="#b97a8c" stroke-opacity=".4" stroke-width=".8"/>`;
  }
  const at = (x, y, rot, sc, body) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${body}</g>`;
  const shadow = (body) => `<g filter="url(#bl6)" opacity=".16" transform="translate(4 8)">${body.replace(/url\(#[a-zA-Z0-9]+\)/g, '#2b3b22')}</g>`;

  /* ======================= BỐ CỤC ======================= */
  // bó sen thắt lụa (hero)
  {
    const T = [262, 470];
    const items = { lA: [155, 445], lB: [380, 455], pod: [160, 190], bud: [338, 152], l2: [140, 300], l3: [392, 292], l1: [262, 252] };
    let stems = '';
    Object.values(items).forEach(([x, y]) => { stems += stem(`M${T[0]} ${T[1]}Q${f((T[0] + x) / 2 + (x - T[0]) * .1)} ${f((T[1] + y) / 2 + 10)} ${x} ${y}`, 5); });
    [236, 252, 268, 284, 298].forEach((x) => { stems += stem(`M${T[0]} ${T[1]}Q${f((T[0] + x) / 2)} 540 ${x} 622`, 5); });
    const body = at(128, 382, -22, 1, leafCup(5, 92, 30)) + at(404, 392, 20, 1, leafCup(9, 84, 28)) + stems +
      at(160, 190, -18, 1.05, pod(3)) + at(338, 152, 12, 1, bud(8)) + at(140, 300, -24, .82, lotus(11)) + at(392, 292, 22, .86, lotus(23)) + at(262, 252, -3, 1.18, lotus(37)) +
      at(262, 470, -6, 1, ribbon());
    add('sen', 'bouquet', 520, 640, DEFS, body, { trim: true });
  }
  // góc lá + nụ (hero góc phải, intro)
  {
    const body = at(300, 150, 0, 1, leafFlat(4, 150)) + stem('M430 470Q330 420 214 334', 5) + at(214, 334, -52, 1.08, bud(19)) + at(100, 372, -8, .85, leafCup(21, 90, 30));
    add('sen', 'corner', 420, 480, DEFS, body);
  }
  // một bông lớn với lá (intro, trang trí)
  {
    const body = at(296, 258, -6, 1, leafCup(31, 150, 46)) + stem('M250 440Q252 360 250 260', 6) + stem('M96 440Q100 320 92 226', 4.5) +
      at(92, 226, -14, .82, bud(43)) + at(250, 258, -2, 1.6, lotus(51));
    add('sen', 'bloom', 520, 420, DEFS, body, { trim: true });
  }
  // cụm lá tròn (intro góc)
  {
    const body = at(230, 230, 0, 1, leafFlat(61, 190)) + at(400, 398, 0, 1, leafFlat(67, 104)) + stem('M500 230Q420 260 372 300', 5) + at(372, 300, -128, .95, pod(71));
    add('sen', 'pads', 520, 520, DEFS, body);
  }
  // chân trang
  {
    const body = at(190, 540, 0, 1, leafFlat(81, 230)) + at(610, 590, 0, 1, leafFlat(83, 175)) +
      stem('M430 560Q436 380 420 200', 7) + stem('M660 560Q666 420 660 306', 6) + stem('M900 560Q896 470 890 420', 8) +
      at(660, 306, 6, 1.4, pod(85)) + at(420, 200, -3, 1.55, bud(87)) + at(950, 440, 6, 1, leafCup(89, 170, 52)) + at(890, 420, -2, 2.25, lotus(91));
    add('sen', 'footer', 1200, 560, DEFS, body);
  }
  // nụ đơn có cuống (trang trí nhỏ, phong bao quà)
  {
    const body = stem('M150 300Q146 220 140 150', 5) + at(140, 150, -4, 1.15, bud(97)) + at(206, 250, 18, .62, leafCup(99, 80, 26));
    add('sen', 'sprig', 300, 300, DEFS, body, { trim: true });
  }
  window.SEN = { DEFS, lotus, bud, pod, stem, leafCup, leafFlat, at };
})();

/* =========================================================================
   SONG PHƯỢNG — tranh cắt giấy nhiều lớp: phượng giấy xanh rêu dán trên lớp giấy kem,
   chữ Hỷ khối cắt giấy, có vân giấy và bóng đổ mềm giữa các lớp;
   hoa mai vẽ nét mực run tay. Lông cánh, lông đuôi lệch nhau một chút như cắt bằng tay.
   ========================================================================= */
(function () {
  const { f, rnd, paper, ink, blur, add } = window.A;
  const CREAM = '#f6ebe0', GREEN = '#1c4a2f';
  const deg = (r) => r * 57.2958;
  const pet = (w, L) => `M0 0C${f(-w)} ${f(-L * .3)} ${f(-w * .85)} ${f(-L * .78)} 0 ${f(-L)}C${f(w * .85)} ${f(-L * .78)} ${f(w)} ${f(-L * .3)} 0 0Z`;

  const DEFS = `${paper('pg', { a: .2, fib: .14, seed: 3 })}${paper('pc', { a: .12, fib: .1, seed: 8 })}${ink('ink', 1.3)}${blur('bl', 2)}
<filter id="cut" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.6" dy="2.6" stdDeviation="1.8" flood-color="#1a2a1e" flood-opacity=".32"/></filter>
<filter id="cut2" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1" dy="1.8" stdDeviation="1.2" flood-color="#1a2a1e" flood-opacity=".28"/></filter>`;

  /* ---------------------------------------------------------------------
     PHƯỢNG HOÀNG (fenghuang) bay, nhìn nghiêng, quay sang phải:
     đầu chim trĩ nhỏ, mỏ quặp, mắt dài, mào 3 chùm cuộn; cổ dài chữ S có vảy;
     thân thon; cánh giương cao 3 lớp (lông bao vảy cá, lông thứ, lông chính dài cuộn đầu);
     đuôi: 2 lông mắt công + tua xoắn cuộn (phượng mái) và lông phủ đuôi hình lửa.
     Mọi phần là dải thuôn dựng trên đường cong Catmull-Rom, có đường cắt giấy màu kem.
     --------------------------------------------------------------------- */
  function cr(P, n = 10) {
    const out = [];
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || P[i + 1];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((c) => .5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)));
      }
    }
    out.push(P[P.length - 1]);
    return out;
  }
  /* dải thuôn theo đường cong; wf(t) = nửa bề rộng */
  function ribbon(P, wf, n = 10) {
    const S = cr(P, n), L = [0];
    for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    const tot = L[L.length - 1] || 1, sm = [];
    S.forEach((p, i) => {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      sm.push({ x: p[0], y: p[1], nx: -dy / l, ny: dx / l, t: L[i] / tot, w: wf(L[i] / tot) });
    });
    const left = sm.map((s) => [s.x + s.nx * s.w, s.y + s.ny * s.w]), right = sm.map((s) => [s.x - s.nx * s.w, s.y - s.ny * s.w]).reverse();
    return { d: `M${left.concat(right).map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}Z`, sm };
  }
  const poly = (pts) => 'M' + pts.map((q) => `${f(q[0])} ${f(q[1])}`).join('L');
  const smooth = (t) => t * t * (3 - 2 * t);

  /* lông vũ: gốc (x,y), hướng a (độ), dài L, rộng W, cong bend (rad), cuộn đầu curl */
  function feather(x, y, a, L, W, bend, curl, o = {}) {
    const r = (a * Math.PI) / 180, P = [[x, y]];
    for (let k = 1; k <= 4; k++) { const t = k / 4, ang = r + bend * t * t; P.push([x + Math.cos(ang) * L * t, y + Math.sin(ang) * L * t]); }
    if (curl) {
      const e = P[4], ang = r + bend, s = curl > 0 ? 1 : -1, c = Math.abs(curl);
      P.push([e[0] + Math.cos(ang + s * 1.2) * L * .09 * c, e[1] + Math.sin(ang + s * 1.2) * L * .09 * c]);
      P.push([e[0] + Math.cos(ang + s * 2.4) * L * .08 * c, e[1] + Math.sin(ang + s * 2.4) * L * .08 * c]);
    }
    const tipEnd = curl ? .8 : .86;
    const wf = (t) => W * (.32 + .68 * Math.sin(Math.PI * Math.min(1, t * .62 + .1))) * (t > tipEnd ? Math.max(.08, 1 - smooth((t - tipEnd) / (1 - tipEnd))) : 1);
    const R = ribbon(P, wf);
    let cut = '';
    const sm = R.sm, n = sm.length, side = o.side || 1;
    for (let i = 2; i < n * tipEnd - 2; i += 2) {
      const s = sm[i], e = sm[i + 2];
      cut += `M${f(s.x + s.nx * side * s.w * .14)} ${f(s.y + s.ny * side * s.w * .14)}L${f(e.x + e.nx * side * e.w * .8)} ${f(e.y + e.ny * side * e.w * .8)}`;
      if (o.both) cut += `M${f(s.x - s.nx * side * s.w * .14)} ${f(s.y - s.ny * side * s.w * .14)}L${f(e.x - e.nx * side * e.w * .8)} ${f(e.y - e.ny * side * e.w * .8)}`;
    }
    const rib = poly(sm.slice(1, Math.floor(n * tipEnd)).map((s) => [s.x, s.y]));
    return `<path d="${R.d}"/><path d="${rib}" fill="none" stroke="${CREAM}" stroke-width="1" stroke-linecap="round" class="d"/><path d="${cut}" fill="none" stroke="${CREAM}" stroke-width=".6" stroke-linecap="round" class="d"/>`;
  }
  /* lông bao nhỏ đầu tròn (vảy) */
  const scale = (x, y, a, L, W) => {
    const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), px = -s, py = c;
    const p = (u, v) => `${f(x + c * u + px * v)} ${f(y + s * u + py * v)}`;
    return `<path d="M${p(0, -W * .45)}C${p(L * .55, -W * .75)} ${p(L * 1.05, -W * .55)} ${p(L, 0)}C${p(L * 1.05, W * .55)} ${p(L * .55, W * .75)} ${p(0, W * .45)}Z"/>` +
      `<path d="M${p(L * .2, 0)}L${p(L * .78, 0)}" stroke="${CREAM}" stroke-width=".7" fill="none" class="d"/>`;
  };

  function phoenix(seed) {
    const r = rnd(seed), j = (k) => (r() - .5) * k;
    let s = '';
    /* --- đuôi: tua xoắn + lông mắt công, uốn chữ S, dài --- */
    const T = [190, 262];
    const tendril = (P, w0) => {
      const R = ribbon(P.map((q, k) => (k ? [q[0] + j(5), q[1] + j(5)] : q)), (t) => w0 * (1 - t * .8) + .7, 14);
      let comb = '';
      for (let k = 3; k < R.sm.length * .72; k += 3) { const a = R.sm[k], b = R.sm[k + 2]; comb += `M${f(a.x + a.nx * a.w * .05)} ${f(a.y + a.ny * a.w * .05)}L${f(b.x + b.nx * b.w * .78)} ${f(b.y + b.ny * b.w * .78)}`; }
      return `<path d="${R.d}"/><path d="${comb}" stroke="${CREAM}" stroke-width=".7" fill="none" stroke-linecap="round" class="d"/>`;
    };
    // lông mắt công rộng (kiểu đuôi trĩ), xoè quạt
    const plume = (P, W) => {
      const R = ribbon(P.map((q, k) => (k ? [q[0] + j(4), q[1] + j(4)] : q)), (t) => W * (.3 + .55 * Math.sin(Math.PI * Math.min(1, .12 + t * .7))), 14);
      const n = R.sm.length, k = n - 1, e = R.sm[k], ang = Math.atan2(e.ny, e.nx) * 57.3 + 90;
      let comb = '';
      for (let i = 3; i < k - 3; i += 2) { const a = R.sm[i], b = R.sm[i + 3]; [1, -1].forEach((sd) => { comb += `M${f(a.x + a.nx * sd * a.w * .1)} ${f(a.y + a.ny * sd * a.w * .1)}L${f(b.x + b.nx * sd * b.w * .82)} ${f(b.y + b.ny * sd * b.w * .82)}`; }); }
      return `<path d="${R.d}"/><path d="${poly(R.sm.slice(2, k - 3).map((q) => [q.x, q.y]))}" stroke="${CREAM}" stroke-width=".9" fill="none" class="d"/><path d="${comb}" stroke="${CREAM}" stroke-width=".55" fill="none" class="d"/>` +
        `<g transform="translate(${f(e.x)} ${f(e.y)}) rotate(${f(ang)})"><path d="M0 -${W * 1.7}C${W * 1.25} -${W * 1.3} ${W * 1.4} ${W * .8} 0 ${W * 1.7}C-${W * 1.4} ${W * .8} -${W * 1.25} -${W * 1.3} 0 -${W * 1.7}Z"/>` +
        `<path d="M0 -${f(W * 1.15)}C${f(W * .8)} -${f(W * .9)} ${f(W * .92)} ${f(W * .5)} 0 ${f(W * 1.15)}C-${f(W * .92)} ${f(W * .5)} -${f(W * .8)} -${f(W * .9)} 0 -${f(W * 1.15)}Z" fill="${CREAM}" class="d"/>` +
        `<path d="M0 -${f(W * .65)}C${f(W * .45)} -${f(W * .5)} ${f(W * .52)} ${f(W * .3)} 0 ${f(W * .65)}C-${f(W * .52)} ${f(W * .3)} -${f(W * .45)} -${f(W * .5)} 0 -${f(W * .65)}Z" class="g"/><circle cy="-${f(W * .2)}" r="${f(W * .16)}" fill="${CREAM}" class="d"/></g>`;
    };
    // tua xoắn mảnh, cuộn tròn ở cuối
    const spiral = (P, w0) => {
      const R = ribbon(P, (t) => w0 * (1 - t * .75) + .6, 16);
      let comb = '';
      for (let k = 3; k < R.sm.length * .6; k += 3) { const a = R.sm[k], b = R.sm[k + 2]; comb += `M${f(a.x)} ${f(a.y)}L${f(b.x + b.nx * b.w * .8)} ${f(b.y + b.ny * b.w * .8)}`; }
      return `<path d="${R.d}"/><path d="${comb}" stroke="${CREAM}" stroke-width=".6" fill="none" class="d"/>`;
    };
    s += spiral([T, [140, 276], [92, 290], [54, 316], [34, 352], [36, 384], [54, 400], [74, 396], [82, 380], [74, 366], [60, 368], [58, 380], [66, 384]], 4.5);
    s += spiral([T, [214, 290], [254, 312], [290, 338], [310, 370], [306, 398], [288, 410], [270, 402], [268, 386], [280, 378], [292, 384], [290, 394]], 4.2);
    s += plume([T, [150, 300], [112, 336], [90, 384], [88, 432]], 8.5);
    s += plume([T, [170, 312], [168, 364], [182, 410], [192, 452]], 9);
    s += plume([T, [192, 304], [222, 344], [252, 380], [272, 420]], 8);
    // lông phủ đuôi hình lửa
    [[112, 74], [130, 96], [148, 78], [166, 60]].forEach(([a, L]) => { s += feather(T[0] + 6, T[1] - 4, a + j(5), L, 9, .75, 1.4); });

    /* --- cánh xa (sau cổ, chĩa lên) --- */
    const S2 = [252, 196];
    [-146, -132, -118, -104].forEach((a, i) => { s += feather(S2[0], S2[1], a + j(3), [120, 134, 128, 108][i] + j(5), 8.5, .5, 1); });

    /* --- thân thon --- */
    const B = ribbon([[258, 184], [244, 212], [224, 238], [200, 256], [182, 264]], (t) => 7 + 15 * Math.sin(Math.PI * Math.min(1, t * 1.05)) * (1 - t * .3));
    s += `<path d="${B.d}"/>`;
    let bs = '';
    B.sm.forEach((q, i) => { if (i % 3 || i < 4 || i > B.sm.length - 6) return; for (let v = -.5; v <= .51; v += .5) { const x = q.x + q.nx * q.w * v, y = q.y + q.ny * q.w * v, ang = Math.atan2(q.ny, q.nx); bs += `M${f(x + Math.cos(ang) * 3.8)} ${f(y + Math.sin(ang) * 3.8)}A3.8 3.8 0 0 1 ${f(x - Math.cos(ang) * 3.8)} ${f(y - Math.sin(ang) * 3.8)}`; } });
    s += `<path d="${bs}" stroke="${CREAM}" stroke-width=".8" fill="none" class="d"/>`;

    /* --- cánh gần: giương cao về phía sau --- */
    const S1 = [236, 204];
    const prim = [-194, -180, -166, -152, -138, -124];
    prim.forEach((a, i) => { s += feather(S1[0] - 2, S1[1] - 2, a + j(3), [96, 118, 138, 156, 166, 150][i] + j(5), 9.5, .55 + i * .03, 1.2); });
    [-198, -188, -178, -168].forEach((a, i) => { s += feather(S1[0], S1[1] + 2, a + j(4), 74 - i * 4 + j(5), 10, .4, .8, { both: true }); });
    [[34, 18, 9], [20, 13, 7.5]].forEach(([rad, L, W], row) => {
      for (let a = -196; a <= -112; a += 16 - row * 3) {
        const ar = (a * Math.PI) / 180;
        s += scale(S1[0] + Math.cos(ar) * rad * .3, S1[1] + Math.sin(ar) * rad * .3, a + j(5), L + rad * .45, W);
      }
    });

    /* --- cổ chữ S, đầu, mào --- */
    const N = ribbon([[244, 214], [262, 186], [268, 178], [272, 150], [262, 128], [264, 108], [282, 92]], (t) => 9.5 - t * 5.5);
    s += `<path d="${N.d}"/>`;
    let ns = '';
    N.sm.forEach((q, i) => { if (i % 4 || i < 3 || i > N.sm.length - 6) return; const x = q.x, y = q.y; ns += `M${f(x - q.nx * q.w * .55 - q.ny * 2.5)} ${f(y - q.ny * q.w * .55 + q.nx * 2.5)}Q${f(x)} ${f(y)} ${f(x + q.nx * q.w * .55 - q.ny * 2.5)} ${f(y + q.ny * q.w * .55 + q.nx * 2.5)}`; });
    s += `<path d="${ns}" stroke="${CREAM}" stroke-width=".75" fill="none" class="d"/>`;
    [[[288, 80], [280, 64], [266, 54], [250, 54], [240, 60]],
      [[292, 79], [292, 62], [284, 46], [270, 38], [256, 38]],
      [[285, 83], [270, 78], [256, 80], [244, 88], [236, 98]]]
      .forEach((P, i) => {
        const R = ribbon(P, (t) => 2.1 - t * 1.2, 12), e = R.sm[R.sm.length - 1], ang = Math.atan2(e.ny, e.nx) * 57.3 + 90 + 180;
        s += `<path d="${R.d}"/><g transform="translate(${f(e.x)} ${f(e.y)}) rotate(${f(ang)})"><path d="M0 0C4 -2 5 -8 0 -12C-5 -8 -4 -2 0 0Z"/><circle cy="-6" r="1.4" fill="${CREAM}" class="d"/></g>`;
      });
    s += `<path d="M280 87C280 79 288 74 296 75C304 76 308 83 306 90C303 97 292 99 286 97C282 95 280 91 280 87Z"/>` +
      `<path d="M304 81C316 79 325 84 329 95C322 90 314 90 306 92Z"/><path d="M306 92C312 92 317 94 319 98C314 96 309 96 305 96Z"/>` +
      `<path d="M286 85Q294 80 302 84Q296 89 286 87Z" fill="${CREAM}" class="d"/><circle cx="297.5" cy="84.5" r="1.8" class="g"/><path d="M286 86Q278 87 272 93" stroke="${CREAM}" stroke-width=".9" fill="none" class="d"/>` +
      `<path d="${ribbon([[300, 97], [298, 110], [290, 120], [281, 122]], (t) => 3 - t * 2.3, 10).d}"/>` +
      `<path d="${ribbon([[294, 98], [287, 112], [276, 118]], (t) => 2.4 - t * 1.9, 10).d}"/>`;
    return s;
  }

  /* một con phượng cắt giấy: lớp lót kem (viền hở) + lớp giấy xanh */
  function bird(seed, t, halo = 8) {
    const g = phoenix(seed);
    const backing = g.replace(/ class="d"/g, ' opacity="0"').replace(/ class="g"/g, '');
    const front = g.replace(/ class="g"/g, ` fill="${GREEN}"`).replace(/ class="d"/g, '');
    return `<g transform="${t}"><g filter="url(#cut2)"><g filter="url(#pc)" fill="${CREAM}" stroke="${CREAM}" stroke-width="${halo}" stroke-linejoin="round">${backing}</g></g>` +
      `<g filter="url(#cut)"><g filter="url(#pg)" fill="${GREEN}" stroke="${CREAM}" stroke-width="1.15" stroke-linejoin="round">${front}</g></g></g>`;
  }
  const XI = (() => {
    let d = 'M2 13H98V20H2ZM0 58H100V65H0Z';
    [27, 73].forEach((c) => {
      d += `M${c - 14} 0H${c + 14}V6H${c - 14}Z M${c - 3} 0H${c + 3}V14H${c - 3}Z M${c - 15} 26H${c + 15}V46H${c - 15}ZM${c - 9} 32V40H${c + 9}V32Z`;
      d += `M${c - 11} 50H${c - 5}V58H${c - 11}ZM${c + 5} 50H${c + 11}V58H${c + 5}Z M${c - 3} 20H${c + 3}V26H${c - 3}Z M${c - 18} 70H${c + 18}V104H${c - 18}ZM${c - 12} 76V98H${c + 12}V76Z`;
    });
    return d;
  })();
  const xi = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#cut)"><path fill-rule="evenodd" d="${XI}" fill="${CREAM}" filter="url(#pc)"/></g><path fill-rule="evenodd" d="${XI}" fill="none" stroke="${GREEN}" stroke-opacity=".55" stroke-width="${f(1.1 / s)}"/></g>`;
  /* hoa mai nét mực */
  function blossom(seed) {
    const r = rnd(seed);
    const bloom = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${[0, 72, 144, 216, 288].map((k) => `<path d="M0 -3C${f(-9 + r() * 2)} -12 ${f(-11 + r() * 2)} -28 0 -35C${f(11 - r() * 2)} -28 ${f(9 - r() * 2)} -12 0 -3Z" transform="rotate(${f(k + (r() - .5) * 8)})"/>`).join('')}<circle r="4"/>` +
      Array.from({ length: 9 }, (_, i) => { const a2 = (i / 9) * 6.283 + r() * .3, L = 11 + r() * 6; return `<path d="M0 0L${f(Math.cos(a2) * L)} ${f(Math.sin(a2) * L)}"/><circle cx="${f(Math.cos(a2) * L)}" cy="${f(Math.sin(a2) * L)}" r="1" fill="${GREEN}"/>`; }).join('') + '</g>';
    const bud = (x, y, a) => `<path d="M0 0C-6 -6 -6 -14 0 -18C6 -14 6 -6 0 0Z" transform="translate(${x} ${y}) rotate(${a})"/>`;
    return `<g fill="none" stroke="${GREEN}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" filter="url(#ink)">` +
      `<path d="M6 234C48 202 80 172 106 130C122 104 140 78 168 54C184 40 202 30 226 22" stroke-width="1.8"/><path d="M106 130C124 128 146 134 168 128"/><path d="M148 76C158 92 174 98 192 98"/><path d="M58 192C56 174 62 160 74 150"/>` +
      bloom(118, 112, 1, 4) + bloom(56, 182, .72, 20) + bloom(196, 48, .55, -15) + bloom(176, 126, .46, 30) + bud(226, 22, 60) + bud(192, 98, 100) + bud(74, 150, -20) + bud(168, 128, 80) + '</g>';
  }

  add('phuong', 'hero', 600, 800, DEFS,
    `<g filter="url(#cut2)"><rect x="-10" y="300" width="620" height="150" fill="${GREEN}" filter="url(#pg)"/></g>` +
    `<g transform="translate(600 -26) scale(-.82 .82)">${blossom(5)}</g>` +
    bird(3, 'translate(-82 188) scale(.84)') + bird(7, 'translate(682 188) scale(-.84 .84)') + xi(196, 246, 2.08));
  add('phuong', 'bird', 400, 500, DEFS, bird(11, 'translate(20 10)'), { trim: true });
  add('phuong', 'blossom', 240, 240, DEFS, blossom(9));
  add('phuong', 'footer', 600, 260, DEFS,
    `<g filter="url(#cut2)"><rect x="-10" y="176" width="620" height="100" fill="${GREEN}" filter="url(#pg)"/></g>` +
    bird(13, 'translate(70 44) scale(.44)', 7) + bird(17, 'translate(530 44) scale(-.44 .44)', 7) + xi(255, 140, .9));
})();

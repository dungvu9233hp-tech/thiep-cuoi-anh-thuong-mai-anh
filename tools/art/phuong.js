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

  function phoenix(seed) {
    const r = rnd(seed), j = (k) => (r() - .5) * k;
    const bz = (p, t) => { const m = 1 - t; return [0, 1].map((k) => m * m * m * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t * t * t * p[3][k]); };
    const bzd = (p, t) => { const m = 1 - t; return [0, 1].map((k) => 3 * m * m * (p[1][k] - p[0][k]) + 6 * m * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k])); };
    function plume(p, w0, w1) {
      const N = 26, L = [], R = [], mid = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, [x, y] = bz(p, t), [dx, dy] = bzd(p, t), l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
        let w = w0 + (w1 - w0) * t; if (t > .86) w *= Math.max(.05, 1 - (t - .86) / .14);
        L.push([x + nx * w, y + ny * w]); R.push([x - nx * w, y - ny * w]); mid.push([x, y, nx, ny, w]);
      }
      let s = `<path d="M${L.concat(R.reverse()).map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}Z"/>`;
      let cuts = '';
      for (let i = 1; i < 21; i++) {
        const [x, y, nx, ny, w] = mid[i], [x2, y2] = mid[i + 2];
        [1, -1].forEach((sd) => { cuts += `M${f(x + nx * sd * w * .12)} ${f(y + ny * sd * w * .12)}Q${f(x + nx * sd * w * .5)} ${f(y + ny * sd * w * .5)} ${f(x2 + nx * sd * w * .82)} ${f(y2 + ny * sd * w * .82)}`; });
      }
      s += `<path d="M${mid.slice(1, 22).map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}" stroke="${CREAM}" stroke-width=".8" fill="none" class="d"/><path d="${cuts}" stroke="${CREAM}" stroke-width=".6" stroke-linecap="round" fill="none" class="d"/>`;
      const [ex, ey] = bz(p, .88), [ddx, ddy] = bzd(p, .88), a = deg(Math.atan2(ddy, ddx)), ew = w1 * 1.15;
      s += `<g transform="translate(${f(ex)} ${f(ey)}) rotate(${f(a)})"><ellipse rx="${f(ew * 2.1)}" ry="${f(ew * 1.25)}"/><ellipse rx="${f(ew * 1.35)}" ry="${f(ew * .75)}" fill="${CREAM}" class="d"/><ellipse rx="${f(ew * .7)}" ry="${f(ew * .42)}" class="g"/></g>`;
      return s;
    }
    const T = [140, 205];
    const tails = [[T, [110, 260], [40, 290], [-6, 386]], [T, [92, 236], [20, 246], [-30, 304]], [T, [126, 270], [90, 340], [104, 404]], [T, [88, 222], [10, 212], [-34, 238]], [T, [138, 262], [160, 340], [190, 398]]]
      .map((p, i) => plume(p.map((q, k) => (k ? [q[0] + j(10), q[1] + j(10)] : q)), 4.5, (i === 2 ? 9 : 8) + j(1.5))).join('');
    let wing = '';
    const S = [172, 148];
    [[.55, 11, 6], [1, 10, 0]].forEach(([k, w, off]) => {
      for (let i = 0; i < 9; i++) {
        const a = -170 + i * 13 + off + j(5), L = (126 - Math.abs(i - 4) * 9) * k * (.94 + r() * .12);
        const ww = w + j(2), b = L * .2 * (i < 4 ? -1 : 1) * k;
        const fd = `M0 0C${f(-ww)} ${f(-L * .28)} ${f(-ww * .9 + b * .5)} ${f(-L * .72)} ${f(b)} ${f(-L)}C${f(ww * .7 + b * .5)} ${f(-L * .74)} ${f(ww)} ${f(-L * .3)} 0 0Z`;
        let barbs = '';
        for (let q = 1; q < 9; q++) { const t = q / 9, cx = b * t * t, cy = -L * t, wq = ww * Math.sin(Math.PI * Math.min(1, t * 1.1)) * .8; barbs += `M${f(cx)} ${f(cy)}L${f(cx - wq)} ${f(cy - L * .07)}M${f(cx)} ${f(cy)}L${f(cx + wq)} ${f(cy - L * .07)}`; }
        wing += `<g transform="translate(${S[0]} ${S[1]}) rotate(${f(a + 90)})"><path d="${fd}"/><path d="M0 -4Q${f(b * .3)} ${f(-L * .5)} ${f(b * .92)} ${f(-L * .92)}" stroke="${CREAM}" stroke-width=".9" fill="none" class="d"/><path d="${barbs}" stroke="${CREAM}" stroke-width=".5" fill="none" class="d"/></g>`;
      }
    });
    const covert = Array.from({ length: 7 }, (_, i) => `<g transform="translate(${S[0] - 6} ${S[1] + 4}) rotate(${f(-150 + i * 16 + 90 + j(6))})"><path d="${pet(10, 34 + j(6))}"/></g>`).join('');
    let scales = '';
    for (let row = 0, y = 128; y < 232; y += 9, row++) for (let x = 96 + (row % 2) * 6; x < 236; x += 12) scales += `M${f(x - 6 + j(.8))} ${y}A6 6 0 0 0 ${f(x + 6 + j(.8))} ${y}`;
    const body = 'M198 112C222 148 212 196 166 212C132 222 116 202 126 180C138 156 168 144 198 112Z';
    return `<clipPath id="phB${seed}"><path d="${body}"/></clipPath>${tails}${wing}<path d="${body}"/>` +
      `<g clip-path="url(#phB${seed})"><path d="${scales}" fill="none" stroke="${CREAM}" stroke-width="1.2" class="d"/></g>${covert}` +
      `<path d="M184 136C184 104 200 80 222 60L236 69C218 86 206 108 202 136Z"/><path d="M190 118Q200 116 208 120M196 102Q205 100 212 104M204 88Q211 86 217 90" fill="none" stroke="${CREAM}" stroke-width="1.1" class="d"/>` +
      `<ellipse cx="232" cy="60" rx="11.5" ry="10.5"/><path d="M242 55Q258 55 270 64Q256 62 242 66Z"/>` +
      `<path d="M226 49C218 32 224 14 242 8C232 20 232 34 236 44Z"/><path d="M232 47C232 28 246 16 264 18C250 26 244 36 242 46Z"/><path d="M222 52C206 42 204 24 214 12C214 26 218 40 228 48Z"/><circle cx="242" cy="8" r="3"/><circle cx="264" cy="18" r="3"/><circle cx="214" cy="12" r="3"/>` +
      `<circle cx="236" cy="57" r="3.6" fill="${CREAM}" class="d"/><circle cx="236.6" cy="57" r="1.7" class="g"/>` +
      `<path d="M190 124C176 132 166 146 160 160" fill="none" stroke="${CREAM}" stroke-width=".8" class="d"/>`;
  }
  /* một con phượng cắt giấy: lớp lót kem (viền hở) + lớp giấy xanh */
  function bird(seed, t, halo = 8) {
    const g = phoenix(seed);
    const backing = g.replace(/ class="d"/g, ' opacity="0"').replace(/ class="g"/g, '');
    const front = g.replace(/ class="g"/g, ` fill="${GREEN}"`).replace(/ class="d"/g, '');
    return `<g transform="${t}"><g filter="url(#cut2)"><g filter="url(#pc)" fill="${CREAM}" stroke="${CREAM}" stroke-width="${halo}" stroke-linejoin="round">${backing}</g></g>` +
      `<g filter="url(#cut)"><g filter="url(#pg)" fill="${GREEN}">${front}</g></g></g>`;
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
    bird(3, 'translate(-96 300) scale(1.16)') + bird(7, 'translate(690 -50) scale(-1.04 1.04)') +
    `<g transform="translate(372 430)">${blossom(5)}</g>` + xi(196, 246, 2.08));
  add('phuong', 'bird', 360, 460, DEFS, bird(11, 'translate(50 14)'), { trim: true });
  add('phuong', 'blossom', 240, 240, DEFS, blossom(9));
  add('phuong', 'footer', 600, 260, DEFS,
    `<g filter="url(#cut2)"><rect x="-10" y="170" width="620" height="100" fill="${GREEN}" filter="url(#pg)"/></g>` +
    bird(13, 'translate(40 96) scale(.62)', 7) + bird(17, 'translate(560 96) scale(-.62 .62)', 7) + xi(252, 142, .96));
})();

/* =========================================================================
   VƯỜN XANH — cành lá thật vẽ màu nước:
   bạch đàn tròn (lá tròn xanh xám ánh lam, cuống đỏ nâu, mọc đối),
   ô liu (lá hẹp, mặt trên xanh xỉn, mặt dưới bạc), hồng ngà nhiều lớp cánh,
   hoa baby trắng li ti.
   ========================================================================= */
(function () {
  const { f, rnd, wc, ink, blur, add } = window.A;
  const TAU = Math.PI * 2, deg = (r) => r * 57.2958;

  const DEFS = `
${['w0', 'w1', 'w2'].map((id, i) => wc(id, { seed: 5 + i * 13, disp: 4 + i, rimRGB: [.78, .82, .8], rimOp: .55, l1: .3, g1: .18 })).join('')}
${wc('wr', { seed: 31, disp: 3.5, rim: 1.1, rimRGB: [.86, .82, .74], rimOp: .55, l1: .22, g1: .14 })}
${wc('ws', { us: true, seed: 37, disp: 2, freq: .04, rim: .6, rimRGB: [.75, .7, .66], rimOp: .4 })}
${ink('ink', 1.2)}${blur('bl', 3)}
<radialGradient id="eu" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#b9c9c0"/><stop offset=".55" stop-color="#92aa9f"/><stop offset="1" stop-color="#6c877d"/></radialGradient>
<radialGradient id="eu2" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#a7bcb0"/><stop offset=".6" stop-color="#7d978b"/><stop offset="1" stop-color="#5a766b"/></radialGradient>
<linearGradient id="ol" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5f7556"/><stop offset="1" stop-color="#859a72"/></linearGradient>
<linearGradient id="olS" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9eab92"/><stop offset="1" stop-color="#c9d0bd"/></linearGradient>
<radialGradient id="ro" cx=".5" cy=".85" r=".95"><stop offset="0" stop-color="#e0d5c0"/><stop offset=".45" stop-color="#f4eee2"/><stop offset="1" stop-color="#fffdf8"/></radialGradient>
<radialGradient id="roIn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c9b89c"/><stop offset=".5" stop-color="#e6dccb"/><stop offset="1" stop-color="#fbf7ef"/></radialGradient>`;

  /* --- bạch đàn tròn --- */
  function eucalyptus(x0, y0, cx, cy, x1, y1, n, size, seed) {
    const r = rnd(seed);
    const at = (t) => { const m = 1 - t; return [m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1, Math.atan2(2 * m * (cy - y0) + 2 * t * (y1 - cy), 2 * m * (cx - x0) + 2 * t * (x1 - cx))]; };
    let leaves = '';
    for (let i = 1; i <= n; i++) {
      const t = i / (n + .4), [x, y, a] = at(t), s = size * (1 - t * .45) * (.88 + r() * .24);
      [-1, 1].forEach((side) => {
        const na = a + side * (Math.PI / 2) * (.75 + r() * .2), d = s * 1.05;
        const lx = x + Math.cos(na) * d, ly = y + Math.sin(na) * d;
        leaves += `<path d="M${f(x)} ${f(y)}L${f(x + Math.cos(na) * s * .3)} ${f(y + Math.sin(na) * s * .3)}" stroke="#8b6b58" stroke-width="1"/>` +
          `<g filter="url(#w${(i + (side > 0 ? 1 : 0)) % 3})"><ellipse cx="${f(lx)}" cy="${f(ly)}" rx="${f(s)}" ry="${f(s * (.86 + r() * .12))}" transform="rotate(${f(deg(na))} ${f(lx)} ${f(ly)})" fill="url(#${r() < .5 ? 'eu' : 'eu2'})"/></g>` +
          `<path d="M${f(x + Math.cos(na) * s * .25)} ${f(y + Math.sin(na) * s * .25)}L${f(lx + Math.cos(na) * s * .55)} ${f(ly + Math.sin(na) * s * .55)}" stroke="#dfe7e1" stroke-opacity=".35" stroke-width=".7"/>`;
      });
    }
    const [xe, ye, ae] = at(1);
    leaves += `<g filter="url(#w1)"><ellipse cx="${f(xe + Math.cos(ae) * size * .4)}" cy="${f(ye + Math.sin(ae) * size * .4)}" rx="${f(size * .42)}" ry="${f(size * .36)}" fill="url(#eu)"/></g>`;
    return `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="#8b6b58" stroke-width="1.8" stroke-linecap="round" filter="url(#ws)"/>${leaves}`;
  }
  /* --- ô liu --- */
  function olive(x0, y0, cx, cy, x1, y1, n, size, seed) {
    const r = rnd(seed);
    const at = (t) => { const m = 1 - t; return [m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1, Math.atan2(2 * m * (cy - y0) + 2 * t * (y1 - cy), 2 * m * (cx - x0) + 2 * t * (x1 - cx))]; };
    const lf = (L, w) => `M0 0C${f(w)} ${f(-L * .2)} ${f(w * 1.05)} ${f(-L * .7)} 0 ${f(-L)}C${f(-w * .9)} ${f(-L * .7)} ${f(-w * .95)} ${f(-L * .2)} 0 0Z`;
    let s = `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="#6d6a4c" stroke-width="1.4" stroke-linecap="round" filter="url(#ws)"/>`;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + .3), [x, y, a] = at(t), side = i % 2 ? 1 : -1, L = size * (1 - t * .3) * (.85 + r() * .3);
      const rot = deg(a) + 90 + side * (32 + r() * 18), g = r() < .35 ? 'olS' : 'ol';
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><g filter="url(#w${i % 3})"><path d="${lf(L, L * .17)}" fill="url(#${g})"/></g><path d="M0 -2L0 ${f(-L * .9)}" stroke="#e8ecdc" stroke-opacity=".4" stroke-width=".6"/></g>`;
    }
    return s;
  }
  /* --- hồng ngà --- */
  function rose(R, seed) {
    const r = rnd(seed);
    const pet = (L, w) => `M0 0C${f(-w * .95)} ${f(-L * .15)} ${f(-w * 1.08)} ${f(-L * .82)} ${f(-w * .42)} ${f(-L * .98)}Q0 ${f(-L * 1.07)} ${f(w * .42)} ${f(-L * .98)}C${f(w * 1.08)} ${f(-L * .82)} ${f(w * .95)} ${f(-L * .15)} 0 0Z`;
    let s = '';
    const ring = (k, n, L, w, off) => { for (let i = 0; i < n; i++) { const a = (i / n) * 360 + off + (r() - .5) * 16; s += `<g transform="rotate(${f(a)})"><g filter="url(#wr)"><path d="${pet(L * (.9 + r() * .2), w)}" fill="url(#ro)"/></g><path d="M0 ${f(-L * .2)}Q${f(w * .2)} ${f(-L * .6)} 0 ${f(-L * .92)}" stroke="#cdbfa6" stroke-opacity=".35" stroke-width=".6" fill="none"/></g>`; } };
    ring(0, 6, R, R * .58, r() * 60);
    ring(1, 5, R * .72, R * .5, r() * 60);
    s += `<g filter="url(#wr)"><circle r="${f(R * .46)}" fill="url(#roIn)"/></g>`;
    for (let i = 0; i < 6; i++) {
      const rr = R * (.42 - i * .062), a = i * 67 + r() * 20;
      s += `<path d="M${f(-rr)} 0A${f(rr)} ${f(rr * .82)} 0 0 1 ${f(rr)} 0A${f(rr * .86)} ${f(rr * .56)} 0 0 0 ${f(-rr)} 0Z" transform="rotate(${f(a)})" fill="#fbf7ee" stroke="#cbbb9d" stroke-opacity=".55" stroke-width=".6" filter="url(#wr)"/>`;
    }
    s += `<circle r="${f(R * .05)}" fill="#c4b190"/>`;
    return s;
  }
  /* --- hoa baby --- */
  function baby(x0, y0, x1, y1, seed) {
    const r = rnd(seed);
    let s = `<path d="M${x0} ${y0}Q${f((x0 + x1) / 2 + 8)} ${f((y0 + y1) / 2)} ${x1} ${y1}" fill="none" stroke="#9aa184" stroke-width=".9"/>`;
    for (let i = 0; i < 14; i++) {
      const t = .55 + r() * .45, bx = x0 + (x1 - x0) * t + (r() - .5) * 26, by = y0 + (y1 - y0) * t + (r() - .5) * 26;
      s += `<path d="M${f(x0 + (x1 - x0) * (t - .15))} ${f(y0 + (y1 - y0) * (t - .15))}L${f(bx)} ${f(by)}" stroke="#a7ad92" stroke-width=".55"/><circle cx="${f(bx)}" cy="${f(by)}" r="${f(1.8 + r() * 1.4)}" fill="#fffdf8" stroke="#d9d3c2" stroke-width=".5"/>`;
    }
    return s;
  }
  const at = (x, y, rot, sc, body) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${body}</g>`;

  /* cụm hoa lá: toả các nhánh theo góc dir (độ) quanh gốc (0,0) */
  function cluster(seed, dirs, big = 1) {
    const r = rnd(seed);
    let back = '', mid = '';
    dirs.forEach((a, i) => {
      const L = (105 + r() * 95) * big, rad = (a * Math.PI) / 180, b = (r() - .5) * .5;
      const x1 = Math.cos(rad) * L, y1 = Math.sin(rad) * L, cx = Math.cos(rad + b) * L * .5, cy = Math.sin(rad + b) * L * .5;
      if (i % 3 === 1) back += olive(0, 0, f(cx), f(cy), f(x1), f(y1), 9, 34 * big, seed + i * 3);
      else back += eucalyptus(0, 0, f(cx), f(cy), f(x1), f(y1), 6, 14 * big, seed + i * 5);
    });
    [dirs[0] + 20, dirs[dirs.length - 1] - 20].forEach((a, i) => { const rad = (a * Math.PI) / 180; mid += baby(0, 0, f(Math.cos(rad) * 110 * big), f(Math.sin(rad) * 110 * big), seed + 40 + i); });
    const ra = ((dirs[Math.floor(dirs.length / 2)]) * Math.PI) / 180;
    const sh = (x, y, R) => `<circle cx="${f(x + 3)}" cy="${f(y + 6)}" r="${f(R * 1.02)}" fill="#3d4a3f" fill-opacity=".18" filter="url(#bl)"/>`;
    const p1 = [f(Math.cos(ra) * 50 * big), f(Math.sin(ra) * 50 * big)], p2 = [f(-Math.cos(ra) * 8), f(-Math.sin(ra) * 8)];
    return back + mid + sh(p1[0], p1[1], 36 * big) + at(p1[0], p1[1], 20, 1, rose(36 * big, seed + 7)) + sh(p2[0], p2[1], 50 * big) + at(p2[0], p2[1], -10, 1, rose(50 * big, seed + 9));
  }

  add('la', 'cluster-a', 560, 560, DEFS, at(280, 300, 0, 1, cluster(3, [-178, -146, -118, -88, -58, -28, 2, 34], 1.3)), { trim: true });
  add('la', 'cluster-b', 560, 560, DEFS, at(280, 300, 0, 1, cluster(19, [-172, -140, -108, -80, -50, -18, 14], 1.25)), { trim: true });
  add('la', 'sprig', 420, 220, DEFS, eucalyptus(20, 200, 150, 150, 400, 40, 7, 15, 41) + olive(30, 206, 180, 200, 330, 120, 9, 30, 43), { trim: true });
  add('la', 'corner', 380, 380, DEFS, at(60, 60, 0, 1, cluster(29, [-5, 22, 48, 72, 96], 1.05)));
  add('la', 'footer', 1200, 420, DEFS,
    at(150, 440, 0, 1.75, cluster(51, [-150, -120, -92, -64, -36, -10])) + at(1050, 440, 0, 1.75, cluster(57, [-170, -144, -116, -88, -60, -30])) +
    eucalyptus(380, 430, 470, 300, 600, 250, 8, 17, 61) + olive(820, 430, 730, 300, 600, 250, 10, 36, 63) + `<circle cx="603" cy="256" r="46" fill="#3d4a3f" fill-opacity=".16" filter="url(#bl)"/>` + at(600, 250, 0, 1, rose(44, 67)));
})();

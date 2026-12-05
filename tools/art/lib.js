/* =========================================================================
   Thư viện vẽ dùng chung cho hình minh hoạ thiệp (chạy trong trình duyệt khi dựng ảnh).
   Các hình được vẽ bằng SVG có bộ lọc màu nước / vân giấy, rồi tools/art/render.py
   chụp lại thành ảnh WebP trong assets/img/art/. Trang thiệp chỉ dùng ảnh đã dựng.
   ========================================================================= */
window.ART = [];
window.A = (function () {
  const f = (n) => Math.round(n * 100) / 100;
  const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts = (arr) => arr.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');

  /* màu nước: mép loang nhẹ, viền đậm sắc tố, hạt giấy và vệt loang lớn */
  function wc(id, o = {}) {
    const { us = false, disp = 5, freq = 0.03, rim = 1.3, rimDark = 0.72, rimRGB = null, rimOp = 0.7, seed = 3, grain = 0.8, lo = 0.012, g1 = 0.18, l1 = 0.24 } = o;
    const [rr, rg, rb] = rimRGB || [rimDark, rimDark, rimDark];
    const reg = us ? 'filterUnits="userSpaceOnUse" x="-800" y="-800" width="2400" height="1800"' : 'x="-20%" y="-20%" width="140%" height="140%"';
    return `<filter id="${id}" ${reg} color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${seed}" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="${disp}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feMorphology in="d" operator="erode" radius="${rim}" result="er"/>
<feComposite in="d" in2="er" operator="out" result="rim"/>
<feColorMatrix in="rim" type="matrix" values="${rr} 0 0 0 0 0 ${rg} 0 0 0 0 0 ${rb} 0 0 0 0 0 ${rimOp} 0" result="rimD"/>
<feTurbulence type="fractalNoise" baseFrequency="${grain}" numOctaves="2" seed="${seed + 5}" result="g"/>
<feTurbulence type="fractalNoise" baseFrequency="${lo}" numOctaves="2" seed="${seed + 11}" result="lo"/>
<feColorMatrix in="g" type="matrix" values="${g1} 0 0 0 ${1 - g1 / 2 + 0.01} ${g1} 0 0 0 ${1 - g1 / 2 + 0.01} ${g1} 0 0 0 ${1 - g1 / 2 + 0.01} 0 0 0 0 1" result="gg"/>
<feColorMatrix in="lo" type="matrix" values="${l1} 0 0 0 ${1 - l1 / 2 + 0.03} ${l1} 0 0 0 ${1 - l1 / 2 + 0.03} ${l1} 0 0 0 ${1 - l1 / 2 + 0.03} 0 0 0 0 1" result="ll"/>
<feComposite in="gg" in2="ll" operator="arithmetic" k1="1" result="mod"/>
<feComposite in="d" in2="mod" operator="arithmetic" k1="1" result="tex"/>
<feMerge><feMergeNode in="tex"/><feMergeNode in="rimD"/></feMerge></filter>`;
  }
  /* nét mực run tay */
  const ink = (id, s = 2, seed = 5) => `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${s}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const blur = (id, s) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
  /* vân giấy: hạt mịn + thớ sợi */
  function paper(id, o = {}) {
    const { seed = 2, a = 0.16, fib = 0.1 } = o;
    return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="${seed}" result="n"/>
<feColorMatrix in="n" type="matrix" values="${a} 0 0 0 ${1 - a / 2 + 0.01} ${a} 0 0 0 ${1 - a / 2 + 0.01} ${a} 0 0 0 ${1 - a / 2 + 0.01} 0 0 0 0 1" result="g"/>
<feTurbulence type="fractalNoise" baseFrequency=".012 .09" numOctaves="2" seed="${seed + 4}" result="fb"/>
<feColorMatrix in="fb" type="matrix" values="${fib} 0 0 0 ${1 - fib / 2 + 0.01} ${fib} 0 0 0 ${1 - fib / 2 + 0.01} ${fib} 0 0 0 ${1 - fib / 2 + 0.01} 0 0 0 0 1" result="f2"/>
<feComposite in="g" in2="f2" operator="arithmetic" k1="1" result="m"/>
<feComposite in="SourceGraphic" in2="m" operator="arithmetic" k1="1" result="p"/>
<feComposite in="p" in2="SourceAlpha" operator="in"/></filter>`;
  }
  /* sáp niêm phong: nổi khối theo bóng của hình */
  function emboss(id, o = {}) {
    const { blur: b = 2, scale = 3.2, spec = 0.7, exp = 16, dc = 1.32, el = 48 } = o;
    return `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/>
<feDiffuseLighting in="b" surfaceScale="${scale}" diffuseConstant="${dc}" lighting-color="#fff" result="dl"><feDistantLight azimuth="235" elevation="${el}"/></feDiffuseLighting>
<feSpecularLighting in="b" surfaceScale="${scale}" specularConstant="${spec}" specularExponent="${exp}" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="${el - 8}"/></feSpecularLighting>
<feComposite in="SourceGraphic" in2="dl" operator="arithmetic" k1="1" result="lit"/>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spc"/>
<feComposite in="lit" in2="spc" operator="arithmetic" k2="1" k3=".55" result="all"/>
<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>`;
  }

  function add(dir, name, w, h, defs, body, o = {}) {
    if (o.pad) { const p = o.pad; o = { ...o, vb: `${-p} ${-p} ${w + 2 * p} ${h + 2 * p}` }; w += 2 * p; h += 2 * p; }
    window.ART.push({ dir, name, w, h, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${o.vb || `0 0 ${w} ${h}`}"><defs>${defs}</defs>${body}</svg>`, q: o.q, trim: o.trim });
  }
  return { f, rnd, pts, wc, ink, blur, paper, emboss, add };
})();

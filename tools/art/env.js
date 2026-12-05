/* =========================================================================
   PHONG BÌ — giấy cotton có thớ, lót in hoa văn mặt trong, dấu sáp nổi,
   và mặt bàn (vải lanh / giấy) phía sau. Mỗi concept một bộ.
   Kích thước thiết kế 420×280 (dựng x2), khớp .env-stage trên trang.
   ========================================================================= */
(function () {
  const { f, rnd, wc, paper, emboss, blur, add } = window.A;

  /* biểu tượng trên dấu sáp (đồng bộ với #mk trong concepts.js) */
  const MK = {
    sen: '<path d="M50 14C61 27 64 47 58 66C56 72 44 72 42 66C36 47 39 27 50 14Z"/><path d="M43 70C29 63 22 46 25 28C35 35 42 49 45 64Z"/><path d="M57 70C71 63 78 46 75 28C65 35 58 49 55 64Z"/><path d="M40 76C23 77 9 66 5 50C18 49 31 56 40 70Z"/><path d="M60 76C77 77 91 66 95 50C82 49 69 56 60 70Z"/><path d="M32 79Q50 88 68 79Q60 84 50 84Q40 84 32 79Z"/>',
    la: '<path d="M51 94C49 72 52 44 61 10" fill="none" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="40" cy="76" rx="12" ry="9.5" transform="rotate(-24 40 76)"/><ellipse cx="63" cy="63" rx="11" ry="9" transform="rotate(20 63 63)"/><ellipse cx="42" cy="47" rx="10" ry="8.2" transform="rotate(-26 42 47)"/><ellipse cx="65" cy="34" rx="9" ry="7.4" transform="rotate(22 65 34)"/><ellipse cx="50" cy="19" rx="7.4" ry="6" transform="rotate(-20 50 19)"/>',
    phuong: (() => {
      let d = 'M2 13H98V20H2ZM0 58H100V65H0Z';
      [27, 73].forEach((c) => {
        d += `M${c - 14} 0H${c + 14}V6H${c - 14}Z M${c - 3} 0H${c + 3}V14H${c - 3}Z`;
        d += `M${c - 15} 26H${c + 15}V46H${c - 15}ZM${c - 9} 32V40H${c + 9}V32Z`;
        d += `M${c - 11} 50H${c - 5}V58H${c - 11}ZM${c + 5} 50H${c + 11}V58H${c + 5}Z M${c - 3} 20H${c + 3}V26H${c - 3}Z`;
        d += `M${c - 18} 70H${c + 18}V104H${c - 18}ZM${c - 12} 76V98H${c + 12}V76Z`;
      });
      return `<path fill-rule="evenodd" d="${d}" transform="translate(4 0) scale(.92 .92)"/>`;
    })(),
    maudon: '<path fill-rule="evenodd" d="M91 50Q97 67.1 81.4 76.4Q75 93.3 57.1 90.4Q41.3 99.3 29.5 85.5Q11.7 82.2 11.5 64Q0 50 11.5 36Q11.7 17.8 29.5 14.5Q41.3 0.7 57.1 9.6Q75 6.7 81.4 23.6Q97 32.9 91 50ZM79.2 60.5Q77.6 73 65.6 76.8Q56.4 85.4 44.7 80.5Q32.1 81.2 26.3 70Q16.3 62.4 19 50.1Q16.2 37.8 26.2 30.2Q31.9 18.9 44.5 19.5Q56.1 14.6 65.4 23.1Q77.5 26.8 79.1 39.3Q86 49.9 79.2 60.5Z"/><path fill-rule="evenodd" d="M76.5 55.1Q76.9 69.9 62.6 73.9Q51.2 83.5 39.2 74.7Q24.6 71.8 23.9 56.9Q17.1 43.7 28.3 33.9Q34.4 20.4 49 23Q63.4 19.3 70.5 32.4Q82.4 41.4 76.5 55.1ZM64.6 60.6Q60.1 68.7 50.8 68Q41.7 69.5 36.4 61.8Q29.5 55.7 32.3 46.8Q32.8 37.5 41.5 34.1Q49 28.8 57.1 33.4Q66 36 67.4 45.2Q70.9 53.8 64.6 60.6Z"/><path d="M62.4 54Q60.3 64.2 50 63Q39.7 64.2 37.6 54Q33.3 44.6 42.4 39.5Q50 32.5 57.6 39.5Q66.7 44.6 62.4 54Z"/>',
    lan: '<path d="M50 9C58 13 60 27 54 39H46C40 27 42 13 50 9Z"/><path d="M45 44C36 30 16 28 9 40C5 53 22 60 43 52Z"/><path d="M55 44C64 30 84 28 91 40C95 53 78 60 57 52Z"/><path d="M45 57C37 65 30 77 28 88C38 83 46 72 48 61Z"/><path d="M55 57C63 65 70 77 72 88C62 83 54 72 52 61Z"/><path d="M50 54C58 55 61 64 57 72C54 79 46 79 43 72C39 64 42 55 50 54Z"/><circle cx="50" cy="46" r="3.2"/>',
    moclan: '<path d="M50 10C60 20 62 44 56 62H44C38 44 40 20 50 10Z"/><path d="M41 62C29 56 23 38 27 22C35 30 41 44 44 58Z"/><path d="M59 62C71 56 77 38 73 22C65 30 59 44 56 58Z"/><path d="M40 67C27 68 16 60 11 49C22 49 33 55 41 63Z"/><path d="M60 67C73 68 84 60 89 49C78 49 67 55 59 63Z"/><path d="M44 66H56L54 72H46Z"/><path d="M48 73C48 82 44 90 37 97L40 99C48 91 52 83 52 73Z"/><ellipse cx="62" cy="88" rx="3.6" ry="7" transform="rotate(38 62 88)"/>',
    tra: '<path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(0 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(72 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(144 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(216 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="7"/><circle cx="60.5" cy="50.0" r="1.6"/><circle cx="57.4" cy="57.4" r="1.6"/><circle cx="50.0" cy="60.5" r="1.6"/><circle cx="42.6" cy="57.4" r="1.6"/><circle cx="39.5" cy="50.0" r="1.6"/><circle cx="42.6" cy="42.6" r="1.6"/><circle cx="50.0" cy="39.5" r="1.6"/><circle cx="57.4" cy="42.6" r="1.6"/>',
    lyhong: '<path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(30 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(90 50 50) translate(50 50)"/><path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(150 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(210 50 50) translate(50 50)"/><path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(270 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(330 50 50) translate(50 50)"/><circle cx="50" cy="50" r="4"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(30 50 50)"/><ellipse cx="76" cy="65" rx="4.2" ry="1.9" transform="rotate(120 76 65)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(90 50 50)"/><ellipse cx="50" cy="80" rx="4.2" ry="1.9" transform="rotate(180 50 80)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(150 50 50)"/><ellipse cx="24" cy="65" rx="4.2" ry="1.9" transform="rotate(240 24 65)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(210 50 50)"/><ellipse cx="24" cy="35" rx="4.2" ry="1.9" transform="rotate(300 24 35)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(270 50 50)"/><ellipse cx="50" cy="20" rx="4.2" ry="1.9" transform="rotate(360 50 20)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(330 50 50)"/><ellipse cx="76" cy="35" rx="4.2" ry="1.9" transform="rotate(420 76 35)"/>',
    lykep: '<path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(0 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(60 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(120 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(180 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(240 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(300 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(30 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(90 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(150 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(210 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(270 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(330 50 50) translate(50 50)"/><circle cx="50" cy="50" r="4.5"/>',
    rum: '<path d="M52 98C50 86 48 74 49 62L52 62C52 74 54 86 56 98Z"/><path d="M50 64C44 52 36 42 32 32C29 24 34 18 42 18C50 18 58 12 66 2C64 14 68 24 66 34C64 44 56 52 52 64Z"/><path d="M57 96C64 84 76 76 88 74C84 84 74 92 57 96Z"/>'
  };
  window.MK_PATHS = MK;

  /* hoa văn in trên giấy lót */
  const LINER = {
    sen: { bg: '#e3ead8', pat: `<pattern id="lp" width="44" height="38" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <g fill="none" stroke="#8eaa7d" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(11 14) scale(.16)">${MK.sen.replace(/<path/g, '<path vector-effect="non-scaling-stroke"')}</g>
          <g transform="translate(33 33) scale(.13)">${MK.sen.replace(/<path/g, '<path vector-effect="non-scaling-stroke"')}</g>
          <path d="M30 8q4-3 8 0q-4 3-8 0zM6 32q3-2 6 0q-3 2-6 0z"/></g></pattern>` },
    la: { bg: '#2c5240', pat: `<pattern id="lp" width="52" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
        <g fill="#c9ab66" fill-opacity=".55"><g transform="translate(6 6) scale(.2)">${MK.la.replace('fill="none"', 'fill="none" stroke="#c9ab66"')}</g><g transform="translate(32 28) scale(.17) rotate(40 50 50)">${MK.la.replace('fill="none"', 'fill="none" stroke="#c9ab66"')}</g></g></pattern>` },
    phuong: { bg: '#f1e4d3', pat: `<pattern id="lp" width="40" height="26" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#2f6a47" stroke-opacity=".55" stroke-width=".8" stroke-linecap="round">
          <path d="M4 18c0-4 5-5 7-1 1-4 8-4 8 1 3 0 3 4 0 4H7c-3 0-4-2-3-4z"/><path d="M9 18c0-2 3-3 4 0"/>
          <path d="M24 8c0-3 4-4 5-1 1-3 6-3 6 1 2 0 2 3 0 3H26c-2 0-3-1-2-3z"/></g></pattern>` }  };
  /* lót in hoa nhỏ theo biểu tượng của từng loài hoa */
  const ve = (k) => MK[k].replace(/<(path|circle|ellipse|rect)/g, '<$1 vector-effect="non-scaling-stroke"');
  const lin = (k, bg, col, op = 1) => ({ bg, pat: `<pattern id="lp" width="46" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <g fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(9 11) scale(.17)">${ve(k)}</g><g transform="translate(32 30) scale(.12)">${ve(k)}</g>
          <circle cx="36" cy="10" r=".9"/><circle cx="12" cy="34" r=".9"/></g></pattern>` });
  Object.assign(LINER, {
    maudon: lin('maudon', '#f1e2df', '#c4848f', .75),
    lan: lin('lan', '#ebe4ee', '#9a76a3', .75),
    moclan: lin('moclan', '#e8dfd5', '#a2877a', .8),
    tra: lin('tra', '#23493a', '#e9dfc4', .6),
    lyhong: lin('lyhong', '#f4e3e8', '#cf86a2', .75),
    lykep: lin('lykep', '#eef1e8', '#9db596', .85),
    rum: lin('rum', '#2f3b2c', '#e9dfc4', .55)
  });
  const PAPER = {
    sen: { base: '#f2ebdd', light: '#f6f0e4', flap: '#f4eee1', inside: '#e2d8c4', edge: '#cdbf9f' },
    la: { base: '#f8f6f0', light: '#fbfaf6', flap: '#faf8f3', inside: '#e7e3d8', edge: '#d6cfbd' },
    phuong: { base: '#21503a', light: '#245640', flap: '#235439', inside: '#173b28', edge: '#123020' },
    maudon: { base: '#f5eee3', light: '#f8f3ea', flap: '#f7f1e6', inside: '#e8dccb', edge: '#d3c3a8' },
    lan: { base: '#f7f5f2', light: '#fbfaf8', flap: '#f9f7f4', inside: '#e6e1dc', edge: '#d4ccc4' },
    moclan: { base: '#f1e9de', light: '#f5efe6', flap: '#f3ece2', inside: '#e0d4c6', edge: '#cbbca8' },
    tra: { base: '#f6f4ee', light: '#faf9f5', flap: '#f8f6f1', inside: '#e4e1d7', edge: '#cfcbbd' },
    lyhong: { base: '#f8f3f1', light: '#fbf8f7', flap: '#faf6f4', inside: '#e8dfdc', edge: '#d5c8c4' },
    lykep: { base: '#f8f8f4', light: '#fcfcf9', flap: '#fafaf6', inside: '#e5e6dd', edge: '#d0d2c5' },
    rum: { base: '#f7f7f3', light: '#fbfbf8', flap: '#f9f9f5', inside: '#e4e4dc', edge: '#cfcfc4' }
  };
  const WAX = { sen: '#b05a72', la: '#c6a35a', phuong: '#efe2c9', maudon: '#a8455f', lan: '#6d2e55', moclan: '#9a5c76', tra: '#1f4d3c', lyhong: '#9c2f5c', lykep: '#c08394', rum: '#b8975a' };

  const COMMON = paper('pp', { a: .14, fib: .09 }) + blur('b2', 2) + blur('b4', 4) + blur('b1', 1);
  const flapD = 'M0 0H420L224 163Q210 174 196 163Z';

  Object.keys(PAPER).forEach((c) => {
    const P = PAPER[c], L = LINER[c], dark = c === 'phuong';
    const defs = COMMON + L.pat + `<clipPath id="rr"><rect width="420" height="280" rx="5"/></clipPath>
      <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".25" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? .07 : .22}"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${dark ? .12 : .05}"/></linearGradient>`;

    /* mặt trong (nhìn thấy khi mở nắp) */
    add('env', `${c}-back`, 420, 280, defs, `<g clip-path="url(#rr)"><g filter="url(#pp)"><rect width="420" height="280" fill="${P.inside}"/>
      <rect x="7" y="7" width="406" height="266" rx="2" fill="${L.bg}"/><rect x="7" y="7" width="406" height="266" rx="2" fill="url(#lp)"/></g>
      <rect width="420" height="280" fill="url(#sh)"/></g>`);

    /* mặt trước: hai vạt bên + vạt dưới */
    add('env', `${c}-front`, 420, 280, defs + '<clipPath id="pk"><path d="M0 0L203 150Q210 155 217 150L420 0V280H0Z"/></clipPath>', `<g clip-path="url(#rr)"><g clip-path="url(#pk)">
      <g filter="url(#pp)"><path d="M0 0L203 150Q210 155 217 150L420 0V280H0Z" fill="${P.base}"/></g>
      <path d="M0 0L203 150Q210 155 217 150L420 0" fill="none" stroke="#000" stroke-opacity="${dark ? .25 : .07}" stroke-width="3" filter="url(#b2)"/>
      <path d="M0 280L178 170Q210 152 242 170L420 280" fill="none" stroke="#000" stroke-opacity="${dark ? .35 : .15}" stroke-width="5" filter="url(#b4)" transform="translate(0 -2)"/>
      <g filter="url(#pp)"><path d="M0 280L178 170Q210 152 242 170L420 280Z" fill="${P.light}"/></g>
      <path d="M0 280L178 170Q210 152 242 170L420 280" fill="none" stroke="#fff" stroke-opacity="${dark ? .14 : .6}" stroke-width=".8" transform="translate(0 .8)"/>
      <rect width="420" height="280" fill="url(#lt)"/>
      <rect x=".5" y=".5" width="419" height="279" rx="5" fill="none" stroke="${P.edge}" stroke-opacity=".5"/></g></g>`);

    /* nắp: mặt ngoài (kèm bóng đổ xuống vạt dưới) */
    add('env', `${c}-flap`, 420, 190, defs, `<path d="${flapD}" fill="#000" fill-opacity="${dark ? .45 : .2}" filter="url(#b4)" transform="translate(0 4)"/>
      <g filter="url(#pp)"><path d="${flapD}" fill="${P.flap}"/></g>
      <path d="${flapD}" fill="url(#lt)"/>
      <path d="M0 .5L196 163.5Q210 174.5 224 163.5L420 .5" fill="none" stroke="#fff" stroke-opacity="${dark ? .12 : .55}" stroke-width=".8"/>
      <path d="M0 0H420" stroke="${P.edge}" stroke-opacity=".5"/>`);

    /* nắp: mặt trong có giấy lót (vẽ lộn ngược vì sẽ lật 180°) */
    add('env', `${c}-flapin`, 420, 172, defs, `<g transform="translate(0 172) scale(1 -1)"><g filter="url(#pp)"><path d="${flapD}" fill="${P.inside}"/>
      <path d="M9 6H411L221 156Q210 164 199 156Z" fill="${L.bg}"/><path d="M9 6H411L221 156Q210 164 199 156Z" fill="url(#lp)"/></g>
      <path d="M0 0H420V22H0Z" fill="#000" fill-opacity=".08" filter="url(#b4)"/></g>`);

    /* dấu sáp */
    const wax = WAX[c], r = rnd(c.length * 7 + 3);
    const bumps = Array.from({ length: 5 }, () => { const a = r() * Math.PI * 2, d = 56 + r() * 6; return `<circle cx="${f(80 + Math.cos(a) * d)}" cy="${f(80 + Math.sin(a) * d)}" r="${f(8 + r() * 6)}"/>`; }).join('');
    const sdefs = `<filter id="we" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${c.length}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
      ${emboss('em1', { blur: 4, scale: 5, spec: .55, exp: 14, dc: 1.3, el: 52 })}${emboss('em2', { blur: 1.2, scale: 2.6, spec: .7, exp: 20, dc: 1.32, el: 46 })}
      <filter id="wt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values=".12 0 0 0 .95 .12 0 0 0 .95 .12 0 0 0 .95 0 0 0 0 1" result="g"/><feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="1" result="o"/><feComposite in="o" in2="SourceAlpha" operator="in"/></filter>
      ${blur('sb', 3)}`;
    add('env', `${c}-seal`, 160, 160, sdefs, `
      <g filter="url(#sb)" opacity=".35" transform="translate(2 4)"><g filter="url(#we)" fill="#000"><circle cx="80" cy="80" r="62"/>${bumps}</g></g>
      <g filter="url(#wt)"><g filter="url(#em1)"><g filter="url(#we)" fill="${wax}"><circle cx="80" cy="80" r="62"/>${bumps}</g></g></g>
      <circle cx="80" cy="80" r="45" fill="#000" fill-opacity=".08"/>
      <circle cx="80" cy="80" r="46" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2.4" filter="url(#b1)"/>
      <circle cx="80" cy="80" r="48.6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" filter="url(#b1)"/>
      <g filter="url(#em2)"><g fill="${wax}" stroke="${wax}" transform="translate(46 45) scale(.68)">${MK[c]}</g></g>`);

    /* mặt bàn phía sau phong bì (ô lặp liền mạch) */
    const T = {
      sen: { base: '#ece4d2', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .12, mot: .16 },
      la: { base: '#20402f', a: '"0.8"', b: '"0.015 0.05"', amp: .26, mot: .34 },
      phuong: { base: '#f2e5d6', a: '"0.85"', b: '"0.012 0.06"', amp: .12, mot: .12 },
      maudon: { base: '#eee3da', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .12, mot: .16 },
      lan: { base: '#ebe7e5', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .11, mot: .15 },
      moclan: { base: '#eae1d5', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .12, mot: .16 },
      tra: { base: '#e8e6dd', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .11, mot: .15 },
      lyhong: { base: '#eee6e4', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .11, mot: .15 },
      lykep: { base: '#e9ebe3', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .11, mot: .15 },
      rum: { base: '#e9e9e3', a: '"0.55 0.03"', b: '"0.03 0.55"', amp: .11, mot: .15 }
    }[c];
    add('env', `${c}-table`, 320, 320, `<filter id="tx" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=${T.a} numOctaves="3" seed="3" stitchTiles="stitch" result="a"/>
      <feTurbulence type="fractalNoise" baseFrequency=${T.b} numOctaves="3" seed="9" stitchTiles="stitch" result="b"/>
      <feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="2" seed="5" stitchTiles="stitch" result="m"/>
      <feColorMatrix in="a" type="matrix" values="${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} ${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} ${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} 0 0 0 0 1" result="a2"/>
      <feColorMatrix in="b" type="matrix" values="${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} ${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} ${T.amp} 0 0 0 ${1 - T.amp / 2 + .01} 0 0 0 0 1" result="b2"/>
      <feColorMatrix in="m" type="matrix" values="${T.mot} 0 0 0 ${1 - T.mot / 2 + .02} ${T.mot} 0 0 0 ${1 - T.mot / 2 + .02} ${T.mot} 0 0 0 ${1 - T.mot / 2 + .02} 0 0 0 0 1" result="m2"/>
      <feComposite in="a2" in2="b2" operator="arithmetic" k1="1" result="ab"/><feComposite in="ab" in2="m2" operator="arithmetic" k1="1" result="abm"/>
      <feComposite in="SourceGraphic" in2="abm" operator="arithmetic" k1="1"/></filter>`,
    `<rect width="320" height="320" fill="${T.base}" filter="url(#tx)"/>`, { q: 80 });
  });

  /* hạt giấy trong suốt để phủ lên thẻ, khung giấy, thư */
  add('common', 'grain', 160, 160, `<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="12" stitchTiles="stitch" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .22 -.42 0 0 0 .23"/></filter>
    <filter id="fb" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03 .2" numOctaves="2" seed="3" stitchTiles="stitch" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .4 0 0 0 0 .35 0 0 0 0 .25 -.16 0 0 0 .08"/></filter>`,
  `<rect width="160" height="160" filter="url(#gr)"/><rect width="160" height="160" filter="url(#fb)"/>`, { q: 70 });
})();

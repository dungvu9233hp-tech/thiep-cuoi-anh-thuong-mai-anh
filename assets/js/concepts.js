/* =========================================================================
   Ba concept thiệp: Hồ sen · Vườn xanh · Song phượng
   Mỗi concept tự vẽ phong bì, hero, hoa văn, chân trang và bảng màu hiệu ứng.
   Concept đang dùng do <html data-concept> quyết định (đặt ở <head> của thiep.html).
   ========================================================================= */
(function () {
  'use strict';
  const C = document.documentElement.dataset.concept || 'sen';
  const f = (n) => Math.round(n * 10) / 10;
  const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const deg = (r) => (r * 180) / Math.PI;

  /* cánh nhọn hướng lên, gốc tại (0,0) */
  const pet = (w, L) => `M0 0C${f(-w)} ${f(-L * 0.3)} ${f(-w * 0.85)} ${f(-L * 0.78)} 0 ${f(-L)}C${f(w * 0.85)} ${f(-L * 0.78)} ${f(w)} ${f(-L * 0.3)} 0 0Z`;
  const leaf = (w, L) => `M0 0C${f(w)} ${f(-L * 0.25)} ${f(w * 0.9)} ${f(-L * 0.75)} 0 ${f(-L)}C${f(-w * 0.6)} ${f(-L * 0.72)} ${f(-w)} ${f(-L * 0.3)} 0 0Z`;

  /* ======================================================================
     HỒ SEN
     ====================================================================== */
  function sen() {
    const petal = (a, w, L, g) =>
      `<g transform="rotate(${a})"><path d="${pet(w, L)}" fill="url(#${g})" stroke="#e8a3b5" stroke-width=".7"/>` +
      `<path d="M0 -3Q${f(w * 0.14)} ${f(-L * 0.5)} 0 ${f(-L * 0.88)}" fill="none" stroke="#dc6c8b" stroke-opacity=".32" stroke-width=".9"/></g>`;
    const veins = [-62, -38, -14, 10, 34, 58, 82, 106, 130, 154, 178, 202, 226, 250]
      .map((a) => { const r = (a * Math.PI) / 180; return `M0 0L${f(Math.cos(r) * 52)} ${f(Math.sin(r) * 52)}`; }).join('');

    const defs = `
<linearGradient id="sP" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fffaf2"/><stop offset=".45" stop-color="#fde6e7"/><stop offset=".82" stop-color="#f4a6b9"/><stop offset="1" stop-color="#e2708f"/></linearGradient>
<linearGradient id="sP2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f8ebe3"/><stop offset=".5" stop-color="#f5c6cf"/><stop offset="1" stop-color="#d8678a"/></linearGradient>
<linearGradient id="sB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f1ebc8"/><stop offset=".4" stop-color="#f9d6dc"/><stop offset=".78" stop-color="#ef91a8"/><stop offset="1" stop-color="#d65f80"/></linearGradient>
<radialGradient id="sL" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#bcd5a4"/><stop offset=".5" stop-color="#78a571"/><stop offset="1" stop-color="#2d6a50"/></radialGradient>
<linearGradient id="sLd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6aa27a"/><stop offset="1" stop-color="#245a46"/></linearGradient>
<linearGradient id="sPod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e4a0"/><stop offset="1" stop-color="#a99a3e"/></linearGradient>
<linearGradient id="sSt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9dbb74"/><stop offset="1" stop-color="#5e8a4c"/></linearGradient>
<linearGradient id="sRb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde0e5"/><stop offset=".6" stop-color="#f2a9b9"/><stop offset="1" stop-color="#df7d97"/></linearGradient>
<linearGradient id="seSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6efdc"/><stop offset="1" stop-color="#e4d8b9"/></linearGradient>
<linearGradient id="seSideR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efdc"/><stop offset="1" stop-color="#e4d8b9"/></linearGradient>
<linearGradient id="seBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf4e4"/><stop offset="1" stop-color="#ebe0c5"/></linearGradient>
<linearGradient id="seFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcf8ec"/><stop offset="1" stop-color="#efe5cc"/></linearGradient>
<g id="sLotus">${[[-66, 12, 42, 'sP2'], [66, 12, 42, 'sP2'], [-42, 14, 54, 'sP2'], [42, 14, 54, 'sP2'], [0, 15, 62, 'sP']].map((p) => petal(...p)).join('')}
  <ellipse cx="0" cy="-13" rx="15" ry="6" fill="#f0c64e"/><g fill="#d99a2b"><circle cx="-8" cy="-15" r="1.2"/><circle cx="-2" cy="-17" r="1.2"/><circle cx="5" cy="-16" r="1.2"/><circle cx="10" cy="-13" r="1.2"/></g>
  ${[[-25, 16, 50, 'sP'], [25, 16, 50, 'sP'], [-9, 14, 45, 'sP'], [9, 14, 45, 'sP']].map((p) => petal(...p)).join('')}
  <path d="M-14 1Q0 10 14 1Q6 -2 0 0Q-6 -2 -14 1Z" fill="#7aa36a"/></g>
<g id="sBud"><path d="M0 0C-12 -14 -10 -38 0 -54C10 -38 12 -14 0 0Z" fill="url(#sB)" stroke="#e7a0b2" stroke-width=".7"/>
  <path d="M0 -2C-4 -18 -2 -36 0 -50" fill="none" stroke="#d96f8c" stroke-opacity=".4"/>
  <path d="M0 0C6 -10 9 -26 5 -40C2 -26 -2 -12 0 0Z" fill="#f7c3cf" opacity=".85"/>
  <path d="M-7 -1C-5 -9 -2 -13 0 -15C2 -13 5 -9 7 -1Q0 3 -7 -1Z" fill="#7fa86b"/></g>
<g id="sLeaf"><path d="M0 0L-5.7 -54.7A55 55 0 1 0 5.7 -54.7Z" fill="url(#sL)"/>
  <path d="${veins}" stroke="#e6efd6" stroke-opacity=".5" stroke-width="1.1" fill="none"/><circle r="3" fill="#cfe0b6"/></g>
<g id="sLeafS"><path d="M-60 0C-50 -27 50 -27 60 0C40 15 -40 15 -60 0Z" fill="url(#sLd)"/>
  <path d="M-56 -3C-40 -21 40 -21 56 -3C30 -9 -30 -9 -56 -3Z" fill="#a6ca90" opacity=".75"/>
  <path d="M0 -12L-40 -8M0 -12L40 -8M0 -12L-22 -15M0 -12L22 -15" stroke="#e8f0d8" stroke-opacity=".5" stroke-width=".9" fill="none"/></g>
<g id="sPod"><path d="M-14 -6Q0 -13 14 -6L9 10Q0 14 -9 10Z" fill="url(#sPod)"/><ellipse cy="-7" rx="13" ry="4" fill="#d9c96a"/>
  <g fill="#8a7a2a"><circle cx="-7" cy="-7" r="1.3"/><circle cx="0" cy="-8" r="1.3"/><circle cx="7" cy="-7" r="1.3"/><circle cx="-3" cy="-5.5" r="1.2"/><circle cx="4" cy="-5.5" r="1.2"/></g></g>
<g id="sBow" stroke="#e08aa0" stroke-width=".8"><path d="M-2 2C-8 20 -18 40 -34 58L-24 60C-12 44 -4 24 3 3Z" fill="url(#sRb)"/><path d="M2 2C10 18 22 34 40 46L44 38C28 28 14 16 4 1Z" fill="url(#sRb)"/>
  <path d="M0 0C-16 -20 -42 -22 -40 -6C-38 8 -16 6 0 0Z" fill="url(#sRb)"/><path d="M0 0C16 -20 42 -22 40 -6C38 8 16 6 0 0Z" fill="url(#sRb)"/><ellipse rx="7" ry="6" fill="#f4b3c2"/></g>`;

    const stem = (d, w = 2.6) => `<path d="${d}" fill="none" stroke="url(#sSt)" stroke-width="${w}" stroke-linecap="round"/>`;
    const u = (id, t) => `<use href="#${id}" transform="${t}"/>`;

    const bouquet = `<svg viewBox="0 0 280 300" aria-hidden="true">
      ${stem('M150 232Q132 190 122 132M150 232Q100 210 62 172M150 232Q186 196 204 150M150 232Q170 160 176 98M150 232Q80 170 44 120M150 232Q150 150 150 72M150 232L136 300M150 232L150 300M150 232L164 300')}
      ${u('sLeafS', 'translate(78 214) rotate(-32) scale(1.05)')}${u('sLeafS', 'translate(204 222) rotate(26) scale(.8)')}
      ${u('sPod', 'translate(176 96) rotate(18) scale(1.2)')}${u('sPod', 'translate(44 118) rotate(-35)')}
      ${u('sBud', 'translate(150 72) rotate(6) scale(1.1)')}
      ${u('sLotus', 'translate(62 172) rotate(-28) scale(.82)')}${u('sLotus', 'translate(204 150) rotate(24) scale(.88)')}${u('sLotus', 'translate(122 134) scale(1.22)')}
      ${u('sBow', 'translate(150 234) scale(1.05)')}</svg>`;

    const cornerLeaves = `<svg viewBox="0 0 200 230" aria-hidden="true">
      ${stem('M214 -4C170 30 140 80 112 122', 3)}
      ${u('sLeafS', 'translate(162 58) rotate(-36) scale(.95)')}${u('sLeafS', 'translate(184 160) rotate(64) scale(.72)')}${u('sLeafS', 'translate(118 26) rotate(-6) scale(.55)')}
      ${u('sBud', 'translate(112 122) rotate(-118) scale(1.15)')}</svg>`;

    return {
      name: 'Hồ sen',
      theme: '#f3eedc',
      kicker: 'Trân trọng báo tin',
      frame: 'tab',
      caps: { top: 'tab', bottom: 'tab' },
      defs,
      mark: `<symbol id="mk" viewBox="0 0 100 100" fill="currentColor"><path d="M50 84C38 70 36 46 50 20C64 46 62 70 50 84Z"/><path d="M47 86C30 80 17 62 17 38C34 47 44 64 47 86Z"/><path d="M53 86C70 80 83 62 83 38C66 47 56 64 53 86Z"/><path d="M45 89C27 91 11 83 3 66C20 63 36 72 45 89Z" opacity=".75"/><path d="M55 89C73 91 89 83 97 66C80 63 64 72 55 89Z" opacity=".75"/></symbol>`,
      blossom: `<symbol id="blossom" viewBox="0 0 240 240">${u('sLeaf', 'translate(104 128) scale(1.55)')}${stem('M168 236Q170 210 168 188', 3)}${u('sLotus', 'translate(168 190) scale(1.05)')}${u('sBud', 'translate(52 70) rotate(-25) scale(.9)')}</symbol>`,
      intro: `
        <div class="ia ia-tl"><svg viewBox="0 0 240 240" aria-hidden="true">${u('sLeaf', 'translate(44 40) rotate(30) scale(1.7)')}${stem('M0 160Q80 150 140 118', 3)}${u('sBud', 'translate(140 118) rotate(62) scale(1.2)')}</svg></div>
        <div class="ia ia-tr">${cornerLeaves}</div>
        <div class="ia ia-bl"><svg viewBox="0 0 240 240" aria-hidden="true">${u('sLeaf', 'translate(40 214) rotate(-20) scale(1.5)')}${stem('M120 250Q118 200 128 156')}${u('sPod', 'translate(128 156) rotate(10) scale(1.4)')}${u('sLeafS', 'translate(170 230) rotate(-10) scale(.8)')}</svg></div>
        <div class="ia ia-br"><svg viewBox="0 0 260 260" aria-hidden="true">${u('sLeafS', 'translate(150 250) rotate(-14) scale(1.6)')}${stem('M180 270Q176 230 172 200', 4)}${u('sLotus', 'translate(172 204) scale(1.9)')}${u('sBud', 'translate(70 200) rotate(-24) scale(1.1)')}</svg></div>`,
      envBack: '#e2d6b7',
      envFront: `
        <path d="M0 0L203 104Q210 108 210 114V210L0 280Z" fill="url(#seSide)"/>
        <path d="M420 0L217 104Q210 108 210 114V210L420 280Z" fill="url(#seSideR)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280Z" fill="url(#seBot)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280" fill="none" stroke="#b9a777" stroke-opacity=".45" stroke-width="1.4"/>
        <path d="M0 0L203 104Q210 108 217 104L420 0" fill="none" stroke="#b9a777" stroke-opacity=".35"/>
        <rect x="9" y="9" width="402" height="262" rx="5" fill="none" stroke="#6f8f4e" stroke-opacity=".55"/>
        ${u('sLeafS', 'translate(372 262) rotate(-12) scale(.8)')}${u('sLotus', 'translate(338 252) rotate(-8) scale(.92)')}${u('sBud', 'translate(394 238) rotate(26) scale(.68)')}
        ${u('sLeafS', 'translate(54 268) rotate(10) scale(.7)')}${u('sPod', 'translate(82 246) rotate(-15) scale(.85)')}${u('sBud', 'translate(40 252) rotate(-22) scale(.75)')}
        <text x="210" y="230" text-anchor="middle" class="env-phrase">TRÂN TRỌNG KÍNH MỜI</text>
        <path d="M160 240H200M220 240H260" stroke="#6f8f4e" stroke-opacity=".6" stroke-width=".8"/><circle cx="210" cy="240" r="2.4" fill="#e58aa0"/>
        <text x="210" y="259" text-anchor="middle" class="env-front-date" data-t="event.dateDots"></text>`,
      envFlap: `
        <path d="M0 0H420L224 158Q210 170 196 158Z" fill="url(#seFlap)"/>
        <path d="M0 0L196 158Q210 170 224 158L420 0" fill="none" stroke="#6f8f4e" stroke-width="1.6"/>
        <path d="M30 6L198 141Q210 150 222 141L390 6" fill="none" stroke="#6f8f4e" stroke-opacity=".4" stroke-width=".8"/>
        ${u('sBud', 'translate(160 64) rotate(-58) scale(.62)')}${u('sBud', 'translate(260 64) rotate(58) scale(.62)')}${u('sLeafS', 'translate(210 40) scale(.42)')}`,
      hero: {
        head: `<div class="sen-tr">${cornerLeaves}</div>`,
        frame: `<div class="sen-bq">${bouquet}</div>`,
        foot: ''
      },
      footer: `<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        ${u('sLeaf', 'translate(40 318) rotate(-10) scale(1.5)')}${u('sLeafS', 'translate(150 296) rotate(-8) scale(2.2)')}
        ${stem('M252 320C252 250 244 200 238 156', 5)}${u('sBud', 'translate(238 158) rotate(-4) scale(1.8)')}
        ${u('sLeafS', 'translate(480 300) rotate(10) scale(1.6)')}${stem('M470 330L470 300', 5)}${u('sLotus', 'translate(462 318) scale(2.6)')}</svg>`,
      fx: {
        gold: ['#f3d98b', '#e9c46a', '#fff1c9'],
        confetti: ['#f29bb0', '#e4708e', '#fbd0da', '#9cc48a'],
        petal: ['#f7b6c4', '#f9cdd6', '#f29bb0', '#fde4e8', '#ec8fa6'],
        leaf: ['#7fa86b', '#5f9668', '#a9c79a'],
        heart: ['#e4708e', '#f29bb0', '#d65f80', '#7fa86b'],
        glyph: null
      },
      seals: ['#557a36', '#6f8f4e', '#c25f7c', '#4d7a5a', '#8a6f3a', '#d0708a', '#3f6b4f']
    };
  }

  /* ======================================================================
     VƯỜN XANH (lá xanh & vàng kim)
     ====================================================================== */
  function la() {
    function spray(x0, y0, cx, cy, x1, y1, n, size, seed, o = {}) {
      const r = seeded(seed);
      let s = `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="${o.stem || '#5d7d62'}" stroke-width="${o.sw || 1.5}" stroke-linecap="round"/>`;
      const at = (t) => {
        const m = 1 - t;
        return [m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1,
          deg(Math.atan2(2 * m * (cy - y0) + 2 * t * (y1 - cy), 2 * m * (cx - x0) + 2 * t * (x1 - cx)))];
      };
      for (let i = 1; i <= n; i++) {
        const t = i / (n + 0.5), [x, y, d] = at(t), side = i % 2 ? 1 : -1;
        const L = size * (1 - t * 0.45) * (0.85 + r() * 0.3);
        const g = o.gold ? 'lG' : (i % 4 === 0 ? 'lG' : (r() < 0.55 ? 'lL' : 'lL2'));
        const tr = `translate(${f(x)} ${f(y)}) rotate(${f(d + 90 + side * (44 + r() * 14))})`;
        s += `<path d="${leaf(L * 0.34, L)}" transform="${tr}" fill="url(#${g})"/><path d="M0 -2L0 ${f(-L * 0.82)}" transform="${tr}" stroke="#fff" stroke-opacity=".32" stroke-width=".7"/>`;
      }
      const [x, y, d] = at(1);
      s += `<path d="${leaf(size * 0.18, size * 0.55)}" transform="translate(${x} ${y}) rotate(${f(d + 90)})" fill="url(#${o.gold ? 'lG' : 'lL2'})"/>`;
      if (o.berries) for (let k = 0; k < 3; k++) s += `<circle cx="${f(x + (r() - 0.5) * 22)}" cy="${f(y + (r() - 0.5) * 22)}" r="${f(1.6 + r() * 1.4)}" fill="#d6b261"/>`;
      return s;
    }
    function cluster(seed, big = 1) {
      const r = seeded(seed);
      const arms = [[-168, 118], [-128, 104], [-88, 140], [-40, 96], [8, 118], [56, 80]];
      let s = '';
      arms.forEach(([a, L], i) => {
        const rad = (a * Math.PI) / 180, L2 = L * big, bend = (r() - 0.5) * 0.5;
        const x1 = Math.cos(rad) * L2, y1 = Math.sin(rad) * L2;
        const cx = Math.cos(rad + bend) * L2 * 0.55, cy = Math.sin(rad + bend) * L2 * 0.55;
        s += spray(0, 0, f(cx), f(cy), f(x1), f(y1), 7, 30 * big, seed + i * 7, { berries: i % 2 === 0, gold: i === 3 });
      });
      s += `<use href="#lFl" transform="translate(${f(26 * big)} ${f(-16 * big)}) scale(${f(0.62 * big)})"/><use href="#lFl" transform="scale(${f(1.05 * big)})"/>`;
      return s;
    }
    const outer = Array.from({ length: 6 }, (_, i) => `<path d="${pet(17, 38)}" transform="rotate(${i * 60 + 30})" fill="url(#lPt)" stroke="#d3cdb6" stroke-width=".8"/>`).join('');
    const inner = Array.from({ length: 3 }, (_, i) => `<path d="${pet(12, 26)}" transform="rotate(${i * 120})" fill="url(#lPt)" stroke="#d3cdb6" stroke-width=".8"/>`).join('');
    const stamens = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `M${f(Math.cos(a) * 6)} ${f(Math.sin(a) * 6)}L${f(Math.cos(a) * 11.5)} ${f(Math.sin(a) * 11.5)}`; }).join('');

    const defs = `
<linearGradient id="lL" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f5a44"/><stop offset="1" stop-color="#7fa487"/></linearGradient>
<linearGradient id="lL2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7c9c84"/><stop offset="1" stop-color="#d3e0cf"/></linearGradient>
<linearGradient id="lG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a9802f"/><stop offset=".5" stop-color="#e2c67c"/><stop offset="1" stop-color="#f6e6b4"/></linearGradient>
<radialGradient id="lPt" cx=".5" cy=".9" r=".95"><stop offset="0" stop-color="#fffef9"/><stop offset=".7" stop-color="#f6f4eb"/><stop offset="1" stop-color="#dcd6c1"/></radialGradient>
<linearGradient id="lGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1dc9c"/><stop offset=".5" stop-color="#c39a49"/><stop offset="1" stop-color="#e8cf8c"/></linearGradient>
<linearGradient id="leSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfcf7"/><stop offset="1" stop-color="#e9e5d7"/></linearGradient>
<linearGradient id="leSideR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfcf7"/><stop offset="1" stop-color="#e9e5d7"/></linearGradient>
<linearGradient id="leBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffefb"/><stop offset="1" stop-color="#eeeadf"/></linearGradient>
<linearGradient id="leFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f0ede3"/></linearGradient>
<g id="lFl">${outer}${inner}<circle r="7" fill="#e2c67c"/><path d="${stamens}" stroke="#b8893a" stroke-width=".9"/><circle r="3" fill="#c9a24f"/></g>`;

    return {
      name: 'Vườn xanh',
      theme: '#1d3b2d',
      kicker: 'Lễ thành hôn',
      frame: 'arch',
      caps: { top: 'round', bottom: 'round' },
      defs,
      mark: `<symbol id="mk" viewBox="0 0 100 100" fill="currentColor"><path d="M50 90C28 76 10 60 12 38C14 22 30 15 43 24C48 28 50 35 50 42Z"/><path d="M50 90C72 76 90 60 88 38C86 22 70 15 57 24C52 28 50 35 50 42Z" opacity=".72"/><path d="M50 42C51 30 58 18 72 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M72 9C66 2 80 -2 86 4C82 10 76 12 72 9Z"/></symbol>`,
      blossom: `<symbol id="blossom" viewBox="0 0 240 240" overflow="visible"><g transform="translate(120 140) rotate(-20) scale(.8)">${cluster(11)}</g></symbol>`,
      intro: `
        <div class="ia ia-tl"><svg viewBox="-200 -200 400 400" aria-hidden="true"><g transform="translate(-60 -40) rotate(130)">${cluster(3, 1.2)}</g></svg></div>
        <div class="ia ia-br"><svg viewBox="-200 -200 400 400" aria-hidden="true"><g transform="translate(70 70) rotate(-30)">${cluster(19, 1.25)}</g></svg></div>
        <div class="ia ia-tr"><svg viewBox="0 0 200 200" aria-hidden="true">${spray(200, 10, 140, 40, 70, 120, 8, 26, 41, { gold: true })}</svg></div>
        <div class="ia ia-bl"><svg viewBox="0 0 200 200" aria-hidden="true">${spray(0, 190, 70, 170, 120, 80, 8, 26, 53)}</svg></div>`,
      envBack: '#e4e0d2',
      envFront: `
        <path d="M0 0L203 104Q210 108 210 114V210L0 280Z" fill="url(#leSide)"/>
        <path d="M420 0L217 104Q210 108 210 114V210L420 280Z" fill="url(#leSideR)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280Z" fill="url(#leBot)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280" fill="none" stroke="#c9b98a" stroke-opacity=".5" stroke-width="1.2"/>
        <path d="M0 0L203 104Q210 108 217 104L420 0" fill="none" stroke="#c9b98a" stroke-opacity=".4"/>
        <rect x="8" y="8" width="404" height="264" rx="4" fill="none" stroke="url(#lGl)" stroke-width="1.6"/>
        <rect x="14" y="14" width="392" height="252" rx="3" fill="none" stroke="url(#lGl)" stroke-width=".7"/>
        <g transform="translate(36 262) rotate(-50) scale(.5)">${cluster(5)}</g>
        <g transform="translate(392 262) scale(.38) rotate(200)">${cluster(29)}</g>
        <text x="210" y="230" text-anchor="middle" class="env-phrase">THIỆP MỜI CƯỚI</text>
        <path d="M162 240H200M220 240H258" stroke="#c39a49" stroke-width=".8"/><path d="M210 236l4 4-4 4-4-4z" fill="#c39a49"/>
        <text x="210" y="259" text-anchor="middle" class="env-front-date" data-t="event.dateDots"></text>`,
      envFlap: `
        <path d="M0 0H420L224 158Q210 170 196 158Z" fill="url(#leFlap)"/>
        <path d="M0 0L196 158Q210 170 224 158L420 0" fill="none" stroke="url(#lGl)" stroke-width="2"/>
        <path d="M26 5L198 142Q210 151 222 142L394 5" fill="none" stroke="url(#lGl)" stroke-width=".7"/>
        ${spray(150, 50, 180, 70, 200, 100, 5, 16, 71, { gold: true })}${spray(270, 50, 240, 70, 220, 100, 5, 16, 73, { gold: true })}`,
      hero: {
        head: `<svg class="la-arch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 99V30A46 27 0 0 1 96 30V99Z" fill="rgba(255,255,255,.88)"/>
            <path d="M4 99V30A46 27 0 0 1 96 30V99Z" fill="none" stroke="url(#lGl)" stroke-width="2" vector-effect="non-scaling-stroke"/>
            <path d="M7 97V31A43 25 0 0 1 93 31V97Z" fill="none" stroke="url(#lGl)" stroke-width=".8" vector-effect="non-scaling-stroke"/></svg>
          <div class="la-c la-c--tl"><svg viewBox="-200 -200 400 400" aria-hidden="true"><g transform="rotate(150)">${cluster(7, 1.1)}</g></svg></div>
          <div class="la-c la-c--br"><svg viewBox="-200 -200 400 400" aria-hidden="true"><g transform="rotate(-30)">${cluster(23, 1.05)}</g></svg></div>
          <svg class="la-heart" viewBox="0 0 120 60" aria-hidden="true">${spray(60, 40, 40, 38, 14, 28, 4, 14, 91, { gold: true })}${spray(60, 40, 80, 38, 106, 28, 4, 14, 93, { gold: true })}<path d="M60 44C52 37 52 30 56 28C58 27 60 29 60 31C60 29 62 27 64 28C68 30 68 37 60 44Z" fill="#c39a49"/></svg>`,
        frame: `<div class="la-fs"><svg viewBox="0 0 200 200" aria-hidden="true">${spray(10, 200, 30, 120, 110, 60, 9, 26, 61)}${spray(10, 200, 80, 170, 170, 150, 7, 22, 63, { berries: true })}<use href="#lFl" transform="translate(36 160) scale(.8)"/></svg></div>`,
        foot: ''
      },
      footer: `<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g transform="translate(50 250) rotate(-60)">${cluster(13, 1.3)}</g><g transform="translate(550 250) rotate(60) scale(-1 1)">${cluster(17, 1.3)}</g>
        ${spray(220, 300, 260, 250, 300, 230, 6, 20, 81, { gold: true })}${spray(380, 300, 340, 250, 300, 230, 6, 20, 83, { gold: true })}</svg>`,
      fx: {
        gold: ['#f1dc9c', '#d8b565', '#c39a49', '#fff4d6'],
        confetti: ['#4a7a5d', '#7fa487', '#c9d8c6', '#ffffff'],
        petal: ['#ffffff', '#f7f5ee', '#ecebe2', '#fffdf6'],
        leaf: ['#4a7a5d', '#7fa487', '#a9c0a4', '#d6b261'],
        heart: ['#c39a49', '#e2c67c', '#4a7a5d', '#7fa487'],
        glyph: null
      },
      seals: ['#2f5641', '#4a7a5d', '#a8843e', '#3d6b55', '#6b8f74', '#8a6f3a', '#1f4535']
    };
  }

  /* ======================================================================
     SONG PHƯỢNG (xanh rêu, chữ Hỷ khối, phượng cắt giấy)
     ====================================================================== */
  function phuong() {
    const CREAM = '#f6ebe0';
    const bz = (p, t) => { const m = 1 - t; return [0, 1].map((k) => m * m * m * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t * t * t * p[3][k]); };
    const bzd = (p, t) => { const m = 1 - t; return [0, 1].map((k) => 3 * m * m * (p[1][k] - p[0][k]) + 6 * m * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k])); };
    function plume(p, w0, w1) {
      const N = 22, L = [], R = [], mid = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, [x, y] = bz(p, t), [dx, dy] = bzd(p, t), l = Math.hypot(dx, dy) || 1;
        const nx = -dy / l, ny = dx / l;
        let w = w0 + (w1 - w0) * t; if (t > 0.86) w *= Math.max(0.05, 1 - (t - 0.86) / 0.14);
        L.push([x + nx * w, y + ny * w]); R.push([x - nx * w, y - ny * w]); mid.push([x, y, nx, ny, w]);
      }
      const pts = L.concat(R.reverse()).map((q) => `${f(q[0])} ${f(q[1])}`);
      let s = `<path d="M${pts.join('L')}Z"/>`;
      s += `<path d="M${mid.slice(1, 18).map((q) => `${f(q[0])} ${f(q[1])}`).join('L')}" fill="none" stroke="${CREAM}" stroke-width="1"/>`;
      let ticks = '';
      for (let i = 2; i < 17; i += 1) { const [x, y, nx, ny, w] = mid[i], sd = i % 2 ? 1 : -1; ticks += `M${f(x + nx * sd * w * 0.25)} ${f(y + ny * sd * w * 0.25)}L${f(x + nx * sd * w * 0.8)} ${f(y + ny * sd * w * 0.8)}`; }
      s += `<path d="${ticks}" stroke="${CREAM}" stroke-width=".9" fill="none"/>`;
      const [ex, ey] = bz(p, 0.88), [ddx, ddy] = bzd(p, 0.88), a = deg(Math.atan2(ddy, ddx)), ew = w1 * 1.15;
      s += `<g transform="translate(${f(ex)} ${f(ey)}) rotate(${f(a)})"><ellipse rx="${f(ew * 2.1)}" ry="${f(ew * 1.25)}"/><ellipse rx="${f(ew * 1.35)}" ry="${f(ew * 0.75)}" fill="${CREAM}" stroke="none"/><ellipse rx="${f(ew * 0.7)}" ry="${f(ew * 0.42)}" stroke="none"/></g>`;
      return s;
    }
    const T = [140, 205];
    const tails = [
      [T, [110, 250], [60, 282], [16, 362]],
      [T, [96, 232], [36, 248], [-6, 300]],
      [T, [122, 262], [100, 322], [98, 372]],
      [T, [92, 222], [28, 220], [-12, 244]],
      [T, [134, 252], [146, 322], [168, 370]]
    ].map((p, i) => plume(p, 4.5, i === 2 ? 9 : 8)).join('');
    let wing = '';
    const S = [172, 148];
    [[0.55, 11, 6], [1, 10, 0]].forEach(([k, w, off]) => {
      for (let i = 0; i < 9; i++) {
        const a = -170 + i * 13 + off, L = (126 - Math.abs(i - 4) * 9) * k;
        wing += `<g transform="translate(${S[0]} ${S[1]}) rotate(${a + 90})"><path d="${pet(w, L)}"/><path d="M0 -4L0 ${f(-L * 0.86)}" stroke="${CREAM}" stroke-width=".9" fill="none"/></g>`;
      }
    });
    const covert = Array.from({ length: 7 }, (_, i) => `<g transform="translate(${S[0] - 6} ${S[1] + 4}) rotate(${-150 + i * 16 + 90})"><path d="${pet(10, 34)}"/></g>`).join('');
    let scales = '';
    for (let row = 0, y = 128; y < 232; y += 9, row++) for (let x = 96 + (row % 2) * 6; x < 236; x += 12) scales += `M${x - 6} ${y}A6 6 0 0 0 ${x + 6} ${y}`;
    const body = 'M198 108C234 150 218 206 160 222C120 230 104 200 120 174C136 150 166 140 198 108Z';
    const phoenix = `<g id="phx">
      ${tails}
      ${wing}
      <path d="${body}"/>
      <g clip-path="url(#phBody)"><path d="${scales}" fill="none" stroke="${CREAM}" stroke-width="1.2"/></g>
      ${covert}
      <path d="M182 132C186 100 204 76 222 60L237 70C221 84 207 104 203 134Z"/>
      <path d="M190 118Q200 116 208 120M196 102Q205 100 212 104M204 88Q211 86 217 90" fill="none" stroke="${CREAM}" stroke-width="1.1"/>
      <circle cx="232" cy="60" r="13"/>
      <path d="M243 55L267 61L243 68Z"/>
      <path d="M244 68C246 78 240 85 236 81C236 76 240 72 244 68Z"/>
      <path d="M226 49C220 34 226 20 240 16C232 24 232 34 236 44Z"/><path d="M232 47C232 32 242 22 256 22C246 28 242 36 242 46Z"/><path d="M222 52C210 42 210 28 220 20C218 30 220 40 228 48Z"/>
      <circle cx="236" cy="57" r="3.6" fill="${CREAM}" stroke="none"/><circle cx="236.6" cy="57" r="1.7" stroke="none"/>
      <path d="M158 214L164 248M164 248L154 258M164 248L168 261M164 248L176 255M176 212L186 244M186 244L177 255M186 244L191 257M186 244L198 250" fill="none" stroke-width="3.2" stroke-linecap="round"/></g>`;

    /* chữ Hỷ khối (paper-cut) */
    const xi = (() => {
      let d = 'M2 13H98V20H2ZM0 58H100V65H0Z';
      [27, 73].forEach((c) => {
        d += `M${c - 14} 0H${c + 14}V6H${c - 14}Z M${c - 3} 0H${c + 3}V14H${c - 3}Z`;
        d += `M${c - 15} 26H${c + 15}V46H${c - 15}ZM${c - 9} 32V40H${c + 9}V32Z`;
        d += `M${c - 11} 50H${c - 5}V58H${c - 11}ZM${c + 5} 50H${c + 11}V58H${c + 5}Z M${c - 3} 20H${c + 3}V26H${c - 3}Z`;
        d += `M${c - 18} 70H${c + 18}V104H${c - 18}ZM${c - 12} 76V98H${c + 12}V76Z`;
      });
      return d;
    })();

    const bloomPetal = 'M0 0C-9-10-10-27 0-35C10-27 9-10 0 0Z';
    const bloom = `<g id="phBloom">${[0, 72, 144, 216, 288].map((a) => `<path d="${bloomPetal}" transform="rotate(${a})"/>`).join('')}<circle r="4.5"/><path d="M0 0L-6-14M0 0L6-14M0 0L13-5M0 0L-13-5M0 0L0-16"/></g>`;
    const blossom = `<symbol id="blossom" viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 234C48 202 80 172 106 130C122 104 140 78 168 54C184 40 202 30 226 22"/><path d="M106 130C124 128 146 134 168 128"/><path d="M148 76C158 92 174 98 192 98"/><path d="M58 192C56 174 62 160 74 150"/>
      <use href="#phBloom" transform="translate(118 112)"/><use href="#phBloom" transform="translate(56 182) scale(.72) rotate(20)"/><use href="#phBloom" transform="translate(196 48) scale(.55) rotate(-15)"/><use href="#phBloom" transform="translate(176 126) scale(.45) rotate(30)"/>
      <path d="M226 22C232 14 240 16 238 24C234 30 228 28 226 22Z"/><path d="M84 160C94 152 110 152 118 158C108 166 94 166 84 160Z"/><path d="M168 128C178 120 192 120 200 126C190 134 176 134 168 128Z"/><path d="M30 214C36 204 48 200 56 202C52 212 40 216 30 214Z"/></symbol>`;
    const bird = (t, halo = 9) => `<use href="#phx" transform="${t}" fill="#1c4a2f" stroke="${CREAM}" stroke-width="${halo}" stroke-linejoin="round"/><use href="#phx" transform="${t}" fill="#1c4a2f" stroke="${CREAM}" stroke-width="1.6" stroke-linejoin="round"/>`;

    const defs = `
<clipPath id="phBody" clipPathUnits="userSpaceOnUse"><path d="${body}"/></clipPath>
${bloom}${phoenix}
<linearGradient id="peSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a6243"/><stop offset="1" stop-color="#163d26"/></linearGradient>
<linearGradient id="peSideR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6243"/><stop offset="1" stop-color="#163d26"/></linearGradient>
<linearGradient id="peBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6a49"/><stop offset="1" stop-color="#1a4a2e"/></linearGradient>
<linearGradient id="peFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6a49"/><stop offset="1" stop-color="#1f5236"/></linearGradient>
<pattern id="peFret" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M1.5 1.5H10.5V10.5H3.5V3.5H8.5V8.5H5.5V5.5H7" fill="none" stroke="#ead9c0" stroke-width="1" stroke-linecap="square"/></pattern>
<pattern id="peCloud" width="28" height="28" patternUnits="userSpaceOnUse"><g fill="none" stroke="#0c2617" stroke-opacity=".35" stroke-width=".9"><path d="M4 10c0-3 4-3.5 5-1 1-3 6-2.5 5.5 1 2.5.2 2.5 3.5 0 3.5H6C4 13.5 3 12 4 10z"/><path d="M15 24c0-3 4-3.5 5-1 1-3 6-2.5 5.5 1 2.5.2 2.5 3.5 0 3.5H17c-2 0-3-1.5-2-3.5z"/></g></pattern>
<clipPath id="pePocket"><path d="M0 0L203 104Q210 108 217 104L420 0V280H0Z"/></clipPath>`;

    return {
      name: 'Song phượng',
      theme: '#f5e9de',
      kicker: 'Song hỷ lâm môn',
      frame: 'rect',
      caps: { top: 'tab', bottom: 'ruyi' },
      defs,
      mark: `<symbol id="mk" viewBox="-2 -2 104 108" fill="currentColor"><path fill-rule="evenodd" d="${xi}"/></symbol>`,
      blossom,
      intro: `
        <div class="ia ia-l"><svg viewBox="-20 0 300 380" aria-hidden="true">${bird('', 8)}</svg></div>
        <div class="ia ia-r"><svg viewBox="-20 0 300 380" aria-hidden="true">${bird('translate(260 0) scale(-1 1)', 8)}</svg></div>
        <div class="ia ia-bl"><svg aria-hidden="true"><use href="#blossom"/></svg></div>
        <div class="ia ia-tr"><svg aria-hidden="true"><use href="#blossom"/></svg></div>`,
      envBack: '#123521',
      envFront: `
        <path d="M0 0L203 104Q210 108 210 114V210L0 280Z" fill="url(#peSide)"/>
        <path d="M420 0L217 104Q210 108 210 114V210L420 280Z" fill="url(#peSideR)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280Z" fill="url(#peBot)"/>
        <path d="M0 0L203 104Q210 108 217 104L420 0V280H0Z" fill="url(#peCloud)"/>
        <path d="M0 280L194 150Q210 140 226 150L420 280" fill="none" stroke="#0c2617" stroke-opacity=".4" stroke-width="2"/>
        <g clip-path="url(#pePocket)"><path fill-rule="evenodd" d="M7 7H413V273H7Z M19 19V261H401V19Z" fill="url(#peFret)" opacity=".8"/>
          <path d="M7 7H413V273H7Z" fill="none" stroke="#ead9c0" stroke-width="1.2"/><path d="M19 19H401V261H19Z" fill="none" stroke="#ead9c0" stroke-width=".7"/></g>
        <path d="M28 257L195 155Q210 146 225 155L392 257" fill="none" stroke="#ead9c0" stroke-opacity=".75" stroke-width="1.1"/>
        <use href="#phx" transform="translate(30 150) scale(.36)" fill="#ead9c0" opacity=".9"/><use href="#phx" transform="translate(390 150) scale(-.36 .36)" fill="#ead9c0" opacity=".9"/>
        <text x="210" y="222" text-anchor="middle" class="env-phrase">SONG HỶ LÂM MÔN</text>
        <path d="M156 233H198M222 233H264" stroke="#ead9c0" stroke-opacity=".7" stroke-width=".8"/><path d="M210 228.5l4.5 4.5-4.5 4.5-4.5-4.5z" fill="#ead9c0"/>
        <text x="210" y="251" text-anchor="middle" class="env-front-date" data-t="event.dateDots"></text>`,
      envFlap: `
        <path d="M0 0H420L262 108C276 118 270 140 250 140C248 156 230 168 210 168C190 168 172 156 170 140C150 140 144 118 158 108Z" fill="url(#peFlap)"/>
        <path d="M0 0H420L262 108C276 118 270 140 250 140C248 156 230 168 210 168C190 168 172 156 170 140C150 140 144 118 158 108Z" fill="url(#peCloud)"/>
        <rect x="7" y="7" width="406" height="12" fill="url(#peFret)" opacity=".8"/><path d="M7 7H413M7 19H413" stroke="#ead9c0" stroke-width="1"/>
        <path d="M0 0L158 108C144 118 150 140 170 140C172 156 190 168 210 168C230 168 248 156 250 140C270 140 276 118 262 108L420 0" fill="none" stroke="#ead9c0" stroke-width="1.6"/>
        <path d="M0 0L158 108C144 118 150 140 170 140C172 156 190 168 210 168C230 168 248 156 250 140C270 140 276 118 262 108L420 0" transform="translate(210 0) scale(.9 .88) translate(-210 0)" fill="none" stroke="#ead9c0" stroke-opacity=".5" stroke-width=".8"/>`,
      hero: {
        head: `<svg class="ph-art" viewBox="0 0 600 640" aria-hidden="true">
            <rect x="0" y="300" width="600" height="150" fill="#1c4a2f"/>
            ${bird('translate(-30 286) scale(1.2)')}
            ${bird('translate(690 -50) scale(-1.04 1.04)')}
            <use href="#blossom" x="372" y="430" width="240" height="240" style="color:#1c4a2f"/>
            <use href="#mk" x="196" y="246" width="208" height="214" style="color:${CREAM}" stroke="#1c4a2f" stroke-width="1.3"/></svg>`,
        frame: '<svg class="ph-fc ph-fc--tl" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--tr" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--bl" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--br" aria-hidden="true"><use href="#corner"/></svg>',
        foot: ''
      },
      footer: `<svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <rect x="0" y="170" width="600" height="90" fill="#1c4a2f"/>
        ${bird('translate(40 96) scale(.62)', 7)}${bird('translate(560 96) scale(-.62 .62)', 7)}
        <use href="#mk" x="252" y="142" width="96" height="100" style="color:${CREAM}" stroke="#1c4a2f" stroke-width="1.4"/></svg>`,
      fx: {
        gold: ['#e6c98a', '#c9a560', '#f3e2b8'],
        confetti: ['#1c4a2f', '#2f6a47', '#4d8a63', '#f6ebe0'],
        petal: ['#f2d9c6', '#e9c4a8', '#fff3e6', '#dfb79a'],
        leaf: ['#2f6a47', '#4d8a63', '#1c4a2f'],
        heart: ['#1c4a2f', '#2f6a47', '#c9a560', '#4d8a63'],
        glyph: '囍', glyphColors: ['#1c4a2f', '#2f6a47', '#c9a560']
      },
      seals: ['#1c4a2f', '#2f6a47', '#3d5a40', '#6b5a2e', '#24553a', '#4d6b58', '#163d26']
    };
  }

  const MAKERS = { sen, la, phuong };
  const K = (MAKERS[C] || sen)();
  window.CONCEPT = Object.assign({ id: C }, K);
  window.FX_PALETTE = K.fx;

  /* ---------- áp vào trang ---------- */
  const $ = (s) => document.querySelector(s);
  const set = (sel, html) => { const n = $(sel); if (n) n.innerHTML = html; };
  const sprite = $('#csprite');
  if (sprite) sprite.innerHTML = `<defs>${K.defs}</defs>${K.mark}${K.blossom}`;

  set('#introArt', K.intro);
  set('#envFront', K.envFront);
  set('#envFlap', K.envFlap);
  set('#heroHeadArt', K.hero.head);
  set('#heroFrameArt', K.hero.frame);
  set('#footerArt', K.footer);
  const kick = $('.hero-kicker'); if (kick) kick.textContent = K.kicker;
  document.documentElement.style.setProperty('--env-back', K.envBack);
  const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = K.theme;

  /* khung ảnh hero theo concept */
  const FRAMES = {
    tab: 'M0,1 L0,.1 Q0,.066 .05,.066 L.07,.066 Q.1,.066 .1,.04 Q.1,0 .17,0 L.83,0 Q.9,0 .9,.04 Q.9,.066 .93,.066 L.95,.066 Q1,.066 1,.1 L1,1 Z',
    arch: 'M0,1 L0,.36 A.5,.36 0 0 1 1,.36 L1,1 Z',
    rect: 'M0,0 H1 V1 H0 Z'
  };
  const fd = FRAMES[K.frame] || FRAMES.tab;
  const clip = $('#clipHero path'); if (clip) clip.setAttribute('d', fd);
  const line = $('.hero-frame-line path'); if (line) line.setAttribute('d', fd);

  /* kiểu khung giấy */
  document.querySelectorAll('.paper').forEach((p) => {
    if (p.dataset.top) p.dataset.top = K.caps.top;
    if (p.dataset.bottom) p.dataset.bottom = K.caps.bottom;
  });
})();

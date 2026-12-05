/* =========================================================================
   Các concept thiệp: Mẫu đơn · Lan hồ điệp · Mộc lan · Hoa trà trắng · Ly hồng · Ly kép · Hoa rum (bố cục sen) và Hồ sen · Vườn xanh · Song phượng
   Hình minh hoạ là ảnh WebP dựng sẵn từ tools/art/ (màu nước, giấy cắt, giấy thật).
   File này chọn bộ ảnh theo concept (<html data-concept>) và gắn vào trang.
   ========================================================================= */
(function () {
  'use strict';
  const C = document.documentElement.dataset.concept || 'sen';
  const ART = 'assets/img/art/';
  const img = (src, cls) => `<img class="${cls}" src="${ART}${src}" alt="" decoding="async" draggable="false">`;

  /* biểu tượng nhỏ (dấu, tiêu đề mục…) — khớp với hình trên dấu sáp */
  const MK = {
    sen: '<path d="M50 14C61 27 64 47 58 66C56 72 44 72 42 66C36 47 39 27 50 14Z"/><path d="M43 70C29 63 22 46 25 28C35 35 42 49 45 64Z"/><path d="M57 70C71 63 78 46 75 28C65 35 58 49 55 64Z"/><path d="M40 76C23 77 9 66 5 50C18 49 31 56 40 70Z"/><path d="M60 76C77 77 91 66 95 50C82 49 69 56 60 70Z"/><path d="M32 79Q50 88 68 79Q60 84 50 84Q40 84 32 79Z"/>',
    la: '<path d="M51 94C49 72 52 44 61 10" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="40" cy="76" rx="12" ry="9.5" transform="rotate(-24 40 76)"/><ellipse cx="63" cy="63" rx="11" ry="9" transform="rotate(20 63 63)"/><ellipse cx="42" cy="47" rx="10" ry="8.2" transform="rotate(-26 42 47)"/><ellipse cx="65" cy="34" rx="9" ry="7.4" transform="rotate(22 65 34)"/><ellipse cx="50" cy="19" rx="7.4" ry="6" transform="rotate(-20 50 19)"/>',
    phuong: (() => {
      let d = 'M2 13H98V20H2ZM0 58H100V65H0Z';
      [27, 73].forEach((c) => {
        d += `M${c - 14} 0H${c + 14}V6H${c - 14}Z M${c - 3} 0H${c + 3}V14H${c - 3}Z M${c - 15} 26H${c + 15}V46H${c - 15}ZM${c - 9} 32V40H${c + 9}V32Z`;
        d += `M${c - 11} 50H${c - 5}V58H${c - 11}ZM${c + 5} 50H${c + 11}V58H${c + 5}Z M${c - 3} 20H${c + 3}V26H${c - 3}Z M${c - 18} 70H${c + 18}V104H${c - 18}ZM${c - 12} 76V98H${c + 12}V76Z`;
      });
      return `<path fill-rule="evenodd" d="${d}" transform="translate(4 0) scale(.92)"/>`;
    })(),
    maudon: '<path fill-rule="evenodd" d="M91 50Q97 67.1 81.4 76.4Q75 93.3 57.1 90.4Q41.3 99.3 29.5 85.5Q11.7 82.2 11.5 64Q0 50 11.5 36Q11.7 17.8 29.5 14.5Q41.3 0.7 57.1 9.6Q75 6.7 81.4 23.6Q97 32.9 91 50ZM79.2 60.5Q77.6 73 65.6 76.8Q56.4 85.4 44.7 80.5Q32.1 81.2 26.3 70Q16.3 62.4 19 50.1Q16.2 37.8 26.2 30.2Q31.9 18.9 44.5 19.5Q56.1 14.6 65.4 23.1Q77.5 26.8 79.1 39.3Q86 49.9 79.2 60.5Z"/><path fill-rule="evenodd" d="M76.5 55.1Q76.9 69.9 62.6 73.9Q51.2 83.5 39.2 74.7Q24.6 71.8 23.9 56.9Q17.1 43.7 28.3 33.9Q34.4 20.4 49 23Q63.4 19.3 70.5 32.4Q82.4 41.4 76.5 55.1ZM64.6 60.6Q60.1 68.7 50.8 68Q41.7 69.5 36.4 61.8Q29.5 55.7 32.3 46.8Q32.8 37.5 41.5 34.1Q49 28.8 57.1 33.4Q66 36 67.4 45.2Q70.9 53.8 64.6 60.6Z"/><path d="M62.4 54Q60.3 64.2 50 63Q39.7 64.2 37.6 54Q33.3 44.6 42.4 39.5Q50 32.5 57.6 39.5Q66.7 44.6 62.4 54Z"/>',
    lan: '<path d="M50 9C58 13 60 27 54 39H46C40 27 42 13 50 9Z"/><path d="M45 44C36 30 16 28 9 40C5 53 22 60 43 52Z"/><path d="M55 44C64 30 84 28 91 40C95 53 78 60 57 52Z"/><path d="M45 57C37 65 30 77 28 88C38 83 46 72 48 61Z"/><path d="M55 57C63 65 70 77 72 88C62 83 54 72 52 61Z"/><path d="M50 54C58 55 61 64 57 72C54 79 46 79 43 72C39 64 42 55 50 54Z"/><circle cx="50" cy="46" r="3.2"/>',
    moclan: '<path d="M50 10C60 20 62 44 56 62H44C38 44 40 20 50 10Z"/><path d="M41 62C29 56 23 38 27 22C35 30 41 44 44 58Z"/><path d="M59 62C71 56 77 38 73 22C65 30 59 44 56 58Z"/><path d="M40 67C27 68 16 60 11 49C22 49 33 55 41 63Z"/><path d="M60 67C73 68 84 60 89 49C78 49 67 55 59 63Z"/><path d="M44 66H56L54 72H46Z"/><path d="M48 73C48 82 44 90 37 97L40 99C48 91 52 83 52 73Z"/><ellipse cx="62" cy="88" rx="3.6" ry="7" transform="rotate(38 62 88)"/>',
    tra: '<path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(0 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(72 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(144 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(216 50 50)"/><path d="M50 37C40 35 32 24 35 13C39 6 46 7 50 10C54 7 61 6 65 13C68 24 60 35 50 37Z" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="7"/><circle cx="60.5" cy="50.0" r="1.6"/><circle cx="57.4" cy="57.4" r="1.6"/><circle cx="50.0" cy="60.5" r="1.6"/><circle cx="42.6" cy="57.4" r="1.6"/><circle cx="39.5" cy="50.0" r="1.6"/><circle cx="42.6" cy="42.6" r="1.6"/><circle cx="50.0" cy="39.5" r="1.6"/><circle cx="57.4" cy="42.6" r="1.6"/>',
    lyhong: '<path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(30 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(90 50 50) translate(50 50)"/><path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(150 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(210 50 50) translate(50 50)"/><path d="M0 -6C7.5 -16 6.75 -32 0 -46C-6.75 -32 -7.5 -16 0 -6Z" transform="rotate(270 50 50) translate(50 50)"/><path d="M0 -6C9.5 -15 8.55 -29.400000000000002 0 -42C-8.55 -29.400000000000002 -9.5 -15 0 -6Z" transform="rotate(330 50 50) translate(50 50)"/><circle cx="50" cy="50" r="4"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(30 50 50)"/><ellipse cx="76" cy="65" rx="4.2" ry="1.9" transform="rotate(120 76 65)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(90 50 50)"/><ellipse cx="50" cy="80" rx="4.2" ry="1.9" transform="rotate(180 50 80)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(150 50 50)"/><ellipse cx="24" cy="65" rx="4.2" ry="1.9" transform="rotate(240 24 65)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(210 50 50)"/><ellipse cx="24" cy="35" rx="4.2" ry="1.9" transform="rotate(300 24 35)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(270 50 50)"/><ellipse cx="50" cy="20" rx="4.2" ry="1.9" transform="rotate(360 50 20)"/><rect x="50" y="49.4" width="29" height="1.3" transform="rotate(330 50 50)"/><ellipse cx="76" cy="35" rx="4.2" ry="1.9" transform="rotate(420 76 35)"/>',
    lykep: '<path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(0 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(60 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(120 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(180 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(240 50 50) translate(50 50)"/><path d="M0 -16C11 -23.5 9.9 -35.5 0 -46C-9.9 -35.5 -11 -23.5 0 -16Z" transform="rotate(300 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(30 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(90 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(150 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(210 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(270 50 50) translate(50 50)"/><path d="M0 -6C8 -10.75 7.2 -18.35 0 -25C-7.2 -18.35 -8 -10.75 0 -6Z" transform="rotate(330 50 50) translate(50 50)"/><circle cx="50" cy="50" r="4.5"/>',
    rum: '<path d="M52 98C50 86 48 74 49 62L52 62C52 74 54 86 56 98Z"/><path d="M50 64C44 52 36 42 32 32C29 24 34 18 42 18C50 18 58 12 66 2C64 14 68 24 66 34C64 44 56 52 52 64Z"/><path d="M57 96C64 84 76 76 88 74C84 84 74 92 57 96Z"/>'
  };

  /* bốn mẫu hoa dùng chung bố cục "sen": cụm hoa góc, bó hoa thắt nơ, cành chân trang */
  const flower = (d, name, theme, [bw, bh], fx, seals) => ({
    name, theme, kicker: 'Trân trọng báo tin', frame: 'tab', caps: { top: 'tab', bottom: 'tab' },
    deco: [`${d}/bloom.webp`, bw, bh],
    intro: img(`${d}/spread.webp`, 'ia ia-tl') + img(`${d}/sprig.webp`, 'ia ia-tr') + img(`${d}/bloom.webp`, 'ia ia-br'),
    hero: { head: img(`${d}/corner.webp`, 'sen-tr'), frame: img(`${d}/bouquet.webp`, `sen-bq sen-bq--${d}`) },
    footer: img(`${d}/footer.webp`, 'ft'),
    fx: Object.assign({ gold: ['#f3d98b', '#e9c46a', '#fff1c9'], glyph: null }, fx),
    seals
  });

  const CONCEPTS = {
    maudon: flower('maudon', 'Mẫu đơn', '#eee3da', [390, 217], { petal: ['#f6c9d0', '#f2b3bf', '#fbe0e4', '#e99aab', '#fff0f2'], confetti: ['#e49aac', '#c9647f', '#f8d6dc', '#9cb48a'], leaf: ['#7d9a6a', '#6a8a5c', '#a8bf96'], heart: ['#c45a75', '#e49aac', '#8e3b55', '#7d9a6a'] }, ['#8e3b55', '#a8455f', '#7d9a6a', '#b0657a', '#5e7a4c', '#c27b8e', '#6b2e44']),
    lan: flower('lan', 'Lan hồ điệp', '#ebe7e5', [481, 329], { petal: ['#f3e6f2', '#e9d2e8', '#fff7fb', '#d9b6d6', '#ffffff'], confetti: ['#b07aa8', '#6a2c55', '#efe0ee', '#9cb48a'], leaf: ['#6f8f5a', '#8aa877', '#5d7d4c'], heart: ['#6a2c55', '#b07aa8', '#d39cc8', '#6f8f5a'] }, ['#6a2c55', '#8a4a76', '#5d7d4c', '#a66a98', '#4c2340', '#7a8f5a', '#93577f']),
    moclan: flower('moclan', 'Mộc lan', '#eae1d5', [544, 323], { petal: ['#fbf3f2', '#f4dfe3', '#ecc6cf', '#ffffff', '#e6b3c0'], confetti: ['#d9a2b4', '#9a5c76', '#f3e3e6', '#a8957f'], leaf: ['#8a7a68', '#a8957f', '#6b5c4c'], heart: ['#9a5c76', '#d9a2b4', '#6b4c42', '#c48aa0'] }, ['#6b4c42', '#9a5c76', '#86705e', '#b07a8e', '#5a3f36', '#a8957f', '#7d5466']),
    tra: flower('tra', 'Hoa trà trắng', '#e8e6dd', [508, 269], { petal: ['#ffffff', '#f8f7f1', '#efeee6', '#fffdf6'], confetti: ['#1f4d3c', '#3d7a5f', '#e9e6dc', '#c9a560'], leaf: ['#2e6a4f', '#3d7a5f', '#1f4d3c', '#5d8f74'], heart: ['#1f4d3c', '#3d7a5f', '#c9a560', '#5d8f74'] }, ['#1f4d3c', '#2e6a4f', '#a88a4a', '#3d7a5f', '#16382b', '#5d8f74', '#8a6f3a']),
    lyhong: flower('lyhong', 'Ly hồng Sorbonne', '#eee6e4', [464, 297], { petal: ['#f6b9cf', '#f9d1df', '#ee95b3', '#fde6ee', '#ffffff'], confetti: ['#de5d8d', '#f6c2d4', '#9cb779', '#ffffff'], leaf: ['#457a48', '#79a464', '#2c5735'], heart: ['#9c2f5c', '#de5d8d', '#f2a3bf', '#457a48'] }, ['#9c2f5c', '#b84a76', '#457a48', '#c2507e', '#6f2244', '#79a464', '#d0789a']),
    lykep: flower('lykep', 'Ly kép trắng', '#e9ebe3', [464, 297], { petal: ['#ffffff', '#fdf1f4', '#f5c8d5', '#fbe6ec', '#fffafa'], confetti: ['#f5c8d5', '#4a6b4f', '#ffffff', '#a9bfa2'], leaf: ['#457a48', '#79a464', '#62855f'], heart: ['#d695a8', '#c98a9a', '#4a6b4f', '#a9bfa2'] }, ['#4a6b4f', '#c08394', '#62855f', '#a96a7c', '#3d5a42', '#d695a8', '#7d9a78']),
    rum: flower('rum', 'Hoa rum trắng', '#e9e9e3', [497, 461], { petal: ['#ffffff', '#fafaf3', '#eef0dc', '#fffef8'], confetti: ['#33402f', '#c4ad78', '#ffffff', '#a8bf7c'], leaf: ['#457a48', '#2c5735', '#79a464'], heart: ['#33402f', '#a88d52', '#c4ad78', '#557c43'] }, ['#33402f', '#4d5c46', '#b8975a', '#557c43', '#262d23', '#8f7845', '#68705f']),
    sen: {
      name: 'Hồ sen', theme: '#ece4d2', kicker: 'Trân trọng báo tin', frame: 'tab', caps: { top: 'tab', bottom: 'tab' },
      deco: ['sen/bloom.webp', 416, 294],
      intro: img('sen/pads.webp', 'ia ia-tl') + img('sen/sprig.webp', 'ia ia-tr') + img('sen/bloom.webp', 'ia ia-br'),
      hero: { head: img('sen/corner.webp', 'sen-tr'), frame: img('sen/bouquet.webp', 'sen-bq') },
      footer: img('sen/footer.webp', 'ft'),
      fx: {
        gold: ['#f3d98b', '#e9c46a', '#fff1c9'], confetti: ['#f29bb0', '#e4708e', '#fbd0da', '#9cc48a'],
        petal: ['#f7b6c4', '#f9cdd6', '#f29bb0', '#fde4e8', '#ec8fa6'], leaf: ['#7fa86b', '#6a9a6c', '#a9c79a'],
        heart: ['#e4708e', '#f29bb0', '#d65f80', '#7fa86b'], glyph: null
      },
      seals: ['#557a36', '#6f8f4e', '#b05a72', '#4d7a5a', '#8a6f3a', '#c26b85', '#3f6b4f']
    },
    la: {
      name: 'Vườn xanh', theme: '#20402f', kicker: 'Lễ thành hôn', frame: 'arch', caps: { top: 'round', bottom: 'round' },
      deco: ['la/cluster-b.webp', 389, 340],
      intro: img('la/cluster-a.webp', 'ia ia-tl') + img('la/sprig.webp', 'ia ia-tr') + img('la/cluster-b.webp', 'ia ia-br') + img('la/sprig.webp', 'ia ia-bl'),
      hero: {
        head: `<svg class="la-arch" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="lGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3cb8b"/><stop offset=".5" stop-color="#b8904a"/><stop offset="1" stop-color="#d9bd7a"/></linearGradient></defs>
            <path d="M4 99V30A46 27 0 0 1 96 30V99Z" fill="rgba(255,255,255,.9)"/>
            <path d="M4 99V30A46 27 0 0 1 96 30V99Z" fill="none" stroke="url(#lGl)" stroke-width="1.6" vector-effect="non-scaling-stroke"/>
            <path d="M7 97V31A43 25 0 0 1 93 31V97Z" fill="none" stroke="url(#lGl)" stroke-width=".7" vector-effect="non-scaling-stroke"/></svg>` +
          img('la/cluster-a.webp', 'la-c la-c--tl') + img('la/cluster-b.webp', 'la-c la-c--br'),
        frame: img('la/cluster-a.webp', 'la-fs')
      },
      footer: img('la/footer.webp', 'ft'),
      fx: {
        gold: ['#ead39a', '#d6b261', '#c39a49', '#fff4d6'], confetti: ['#4a7a5d', '#8fa79a', '#c9d8c6', '#ffffff'],
        petal: ['#ffffff', '#f7f5ee', '#ecebe2', '#fffdf6'], leaf: ['#8fa79a', '#6c877d', '#a9bcb0', '#7d8f6a'],
        heart: ['#c39a49', '#e2c67c', '#4a7a5d', '#8fa79a'], glyph: null
      },
      seals: ['#2f5641', '#4a7a5d', '#a8843e', '#3d6b55', '#6b8f74', '#8a6f3a', '#1f4535']
    },
    phuong: {
      name: 'Song phượng', theme: '#f2e5d6', kicker: 'Song hỷ lâm môn', frame: 'rect', caps: { top: 'tab', bottom: 'ruyi' },
      deco: ['phuong/blossom.webp', 240, 240],
      intro: img('phuong/bird.webp', 'ia ia-l') + img('phuong/bird.webp', 'ia ia-r') + img('phuong/blossom.webp', 'ia ia-bl') + img('phuong/blossom.webp', 'ia ia-tr'),
      hero: {
        head: img('phuong/hero.webp', 'ph-art'),
        frame: '<svg class="ph-fc ph-fc--tl" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--tr" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--bl" aria-hidden="true"><use href="#corner"/></svg><svg class="ph-fc ph-fc--br" aria-hidden="true"><use href="#corner"/></svg>'
      },
      footer: img('phuong/footer.webp', 'ft'),
      fx: {
        gold: ['#e6c98a', '#c9a560', '#f3e2b8'], confetti: ['#1c4a2f', '#2f6a47', '#4d8a63', '#f6ebe0'],
        petal: ['#f2d9c6', '#e9c4a8', '#fff3e6', '#dfb79a'], leaf: ['#2f6a47', '#4d8a63', '#1c4a2f'],
        heart: ['#1c4a2f', '#2f6a47', '#c9a560', '#4d8a63'], glyph: '囍', glyphColors: ['#1c4a2f', '#2f6a47', '#c9a560']
      },
      seals: ['#1c4a2f', '#2f6a47', '#3d5a40', '#6b5a2e', '#24553a', '#4d6b58', '#163d26']
    }
  };

  const K = CONCEPTS[C] || CONCEPTS.sen;
  window.CONCEPT = Object.assign({ id: C }, K);
  window.FX_PALETTE = K.fx;

  /* ---------- áp vào trang ---------- */
  const $ = (s) => document.querySelector(s);
  const set = (sel, html) => { const n = $(sel); if (n) n.innerHTML = html; };
  const [dsrc, dw, dh] = K.deco, s = Math.min(240 / dw, 240 / dh);
  const sprite = $('#csprite');
  if (sprite) {
    sprite.innerHTML = `<symbol id="mk" viewBox="0 0 100 100" fill="currentColor">${MK[C]}</symbol>` +
      `<symbol id="blossom" viewBox="0 0 240 240"><image href="${ART}${dsrc}" x="${(240 - dw * s) / 2}" y="${(240 - dh * s) / 2}" width="${dw * s}" height="${dh * s}"/></symbol>`;
  }
  set('#introArt', K.intro);
  set('#heroHeadArt', K.hero.head);
  set('#heroFrameArt', K.hero.frame);
  set('#footerArt', K.footer);
  [['#envBackImg', 'back'], ['#envFrontImg', 'front'], ['#envFlapOut', 'flap'], ['#envFlapIn', 'flapin'], ['#sealImg', 'seal']]
    .forEach(([sel, part]) => { const n = $(sel); if (n) n.src = `${ART}env/${C}-${part}.webp`; });
  /* url tuyệt đối: biến CSS dùng trong file .css sẽ tính đường dẫn theo thư mục của file .css */
  const abs = (p) => `url("${new URL(ART + p, document.baseURI).href}")`;
  const rs = document.documentElement.style;
  rs.setProperty('--table', abs(`env/${C}-table.webp`));
  rs.setProperty('--seal', abs(`env/${C}-seal.webp`));
  rs.setProperty('--grain', abs('common/grain.webp'));
  const kick = $('.hero-kicker'); if (kick) kick.textContent = K.kicker;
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

  document.querySelectorAll('.paper').forEach((p) => {
    if (p.dataset.top) p.dataset.top = K.caps.top;
    if (p.dataset.bottom) p.dataset.bottom = K.caps.bottom;
  });
})();

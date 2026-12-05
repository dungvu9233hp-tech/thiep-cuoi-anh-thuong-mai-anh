/* =========================================================================
   Ba concept thiệp: Hồ sen · Vườn xanh · Song phượng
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
    })()
  };

  const CONCEPTS = {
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

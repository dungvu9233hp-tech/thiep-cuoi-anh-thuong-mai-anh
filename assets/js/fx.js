/* Hiệu ứng hạt: pháo giấy, cánh hoa, lá, chữ Hỷ, tia sáng, trái tim — màu theo concept (window.FX_PALETTE) */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const P = Object.assign({
    gold: ['#ffe2a0', '#f2c879', '#d9a64e', '#fff1c9'],
    confetti: ['#d4495a', '#b8233f', '#f27a8a'],
    petal: ['#ffc2b8', '#ff9d8f', '#f7b6ae', '#ffd9cf'],
    leaf: ['#7fa86b', '#5f9668', '#a9c79a'],
    heart: ['#d4495a', '#f27a8a', '#b8233f', '#f2c879'],
    glyph: null, glyphColors: null
  }, window.FX_PALETTE || {});
  const GOLD = P.gold, RED = P.confetti, PETAL = P.petal, LEAF = P.leaf;
  const GLYPH_COL = P.glyphColors || GOLD;
  const HAN_FONT = '"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif';

  class FX {
    constructor(canvas) {
      this.c = canvas;
      this.ctx = canvas.getContext('2d');
      this.parts = [];
      this.ambient = null;
      this.acc = 0;
      this.raf = 0;
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.tick = this.tick.bind(this);
      this.resize();
      addEventListener('resize', () => this.resize());
    }
    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = innerWidth; this.h = innerHeight;
      this.c.width = this.w * this.dpr; this.c.height = this.h * this.dpr;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    kick() {
      if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick); }
    }
    add(p) {
      this.parts.push(Object.assign({
        x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 1, rot: 0, vr: 0, flip: rand(0, TAU), vf: 0,
        sway: 0, swayF: 1, phase: rand(0, TAU), age: 0, life: 3, alpha: 1, fadeIn: 0, fadeOut: .6, size: 8
      }, p));
      this.kick();
    }
    setAmbient(mode) {
      this.ambient = this.reduced ? null : mode;
      this.acc = 0;
      if (this.ambient) this.kick();
    }
    spawnAmbient() {
      const w = this.w;
      if (this.ambient === 'intro') {
        const alt = Math.random() < .42;
        const type = alt ? (P.glyph ? 'glyph' : 'leaf') : 'petal';
        const vy = rand(28, 70);
        this.add({
          type, x: rand(-20, w + 20), y: -30, vx: rand(-8, 8), vy,
          sway: rand(12, 30), swayF: rand(.6, 1.4), rot: rand(-.4, .4), vr: rand(-.6, .6), vf: rand(1, 3),
          size: type === 'glyph' ? rand(11, 24) : (type === 'leaf' ? rand(7, 12) : rand(6, 11)),
          color: type === 'glyph' ? pick(GLYPH_COL) : pick(type === 'leaf' ? LEAF : PETAL),
          alpha: type === 'glyph' ? rand(.25, .55) : rand(.55, .9), life: (this.h + 80) / vy, fadeIn: 1, fadeOut: 1.2
        });
      } else if (this.ambient === 'petals') {
        const vy = rand(30, 60);
        const isLeaf = Math.random() < .3;
        this.add({
          type: isLeaf ? 'leaf' : 'petal', x: rand(0, w), y: -20, vx: rand(-6, 12), vy, sway: rand(14, 30), swayF: rand(.5, 1.2),
          rot: rand(0, TAU), vr: rand(-1, 1), vf: rand(1.5, 3.5), size: rand(5, 9), color: pick(isLeaf ? LEAF : PETAL),
          alpha: rand(.45, .75), life: (this.h + 60) / vy, fadeIn: 1, fadeOut: 1.5
        });
      }
    }
    tick(t) {
      const dt = Math.min(.05, (t - this.last) / 1000);
      this.last = t;
      const { ctx } = this;
      ctx.clearRect(0, 0, this.w, this.h);
      if (this.ambient && !document.hidden) {
        this.acc += dt;
        const rate = this.ambient === 'intro' ? .16 : 1.3;
        while (this.acc > rate) { this.acc -= rate; this.spawnAmbient(); }
      }
      const ps = this.parts;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.age += dt;
        if (p.age >= p.life || p.y > this.h + 80) { ps.splice(i, 1); continue; }
        const k = Math.pow(p.drag, dt * 60);
        p.vx *= k; p.vy = p.vy * k + p.g * dt;
        p.x += (p.vx + Math.sin(p.age * p.swayF * TAU * .5 + p.phase) * p.sway) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt; p.flip += p.vf * dt;
        const a = p.alpha * Math.min(p.fadeIn ? p.age / p.fadeIn : 1, (p.life - p.age) / p.fadeOut, 1);
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        this.draw(p);
      }
      ctx.globalAlpha = 1;
      if (ps.length || this.ambient) this.raf = requestAnimationFrame(this.tick);
      else { this.raf = 0; ctx.clearRect(0, 0, this.w, this.h); }
    }
    draw(p) {
      const { ctx } = this;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      switch (p.type) {
        case 'rect': {
          ctx.scale(1, Math.cos(p.flip));
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size * .8, p.size, p.size * 1.6);
          break;
        }
        case 'petal': {
          const s = p.size;
          ctx.scale(1, .55 + .45 * Math.abs(Math.cos(p.flip)));
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * .95, -s * .55, s * .6, s * .75, 0, s);
          ctx.bezierCurveTo(-s * .6, s * .75, -s * .95, -s * .55, 0, -s);
          ctx.fillStyle = p.color; ctx.fill();
          ctx.globalAlpha *= .35;
          ctx.beginPath(); ctx.moveTo(0, -s * .7); ctx.lineTo(0, s * .7);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = .8; ctx.stroke();
          break;
        }
        case 'glyph': {
          ctx.font = `900 ${p.size}px ${HAN_FONT}`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = p.color; ctx.fillText(P.glyph || '♥', 0, 0);
          break;
        }
        case 'leaf': {
          const s = p.size;
          ctx.scale(1, .6 + .4 * Math.abs(Math.cos(p.flip)));
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.2);
          ctx.bezierCurveTo(s * .75, -s * .5, s * .6, s * .6, 0, s * 1.1);
          ctx.bezierCurveTo(-s * .55, s * .5, -s * .7, -s * .55, 0, -s * 1.2);
          ctx.fillStyle = p.color; ctx.fill();
          ctx.globalAlpha *= .45;
          ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = .8; ctx.stroke();
          break;
        }
        case 'spark': {
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(0, 0, p.size, 0, TAU); ctx.fill();
          ctx.globalAlpha *= .25;
          ctx.beginPath(); ctx.arc(0, 0, p.size * 3, 0, TAU); ctx.fill();
          break;
        }
        case 'star': {
          const s = p.size;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
          break;
        }
        case 'heart': {
          const s = p.size / 16;
          ctx.scale(s, s);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, 6);
          ctx.bezierCurveTo(-10, -1, -9, -11, -4.5, -11);
          ctx.bezierCurveTo(-1.5, -11, 0, -8.5, 0, -7);
          ctx.bezierCurveTo(0, -8.5, 1.5, -11, 4.5, -11);
          ctx.bezierCurveTo(9, -11, 10, -1, 0, 6);
          ctx.fill();
          break;
        }
      }
      ctx.restore();
    }

    /* Bùng nổ khi mở thiệp */
    burst(x, y, scale = 1) {
      if (this.reduced) return;
      const n = Math.round(scale * 1);
      for (let i = 0; i < 90 * n; i++) {
        const ang = rand(-Math.PI * .95, -Math.PI * .05), sp = rand(260, 820);
        this.add({ type: 'rect', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 520, drag: .975,
          vr: rand(-6, 6), vf: rand(6, 16), size: rand(5, 9), color: pick(Math.random() < .7 ? GOLD : RED), life: rand(2.6, 4) });
      }
      for (let i = 0; i < 46 * n; i++) {
        const ang = rand(0, TAU), sp = rand(120, 480);
        this.add({ type: 'petal', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 120, g: 110, drag: .965,
          sway: rand(20, 50), swayF: rand(.6, 1.3), vr: rand(-3, 3), vf: rand(2, 5), size: rand(7, 12), color: pick(PETAL), life: rand(4, 6.5) });
      }
      for (let i = 0; i < 50 * n; i++) {
        const ang = rand(0, TAU), sp = rand(160, 640);
        this.add({ type: 'spark', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 60, drag: .93,
          size: rand(1.2, 2.8), color: pick(GOLD), life: rand(.7, 1.5), fadeOut: .6 });
      }
      for (let i = 0; i < 14 * n; i++) {
        const ang = rand(-Math.PI * .85, -Math.PI * .15), sp = rand(200, 520);
        this.add({ type: P.glyph ? 'glyph' : 'leaf', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 300, drag: .97,
          vr: rand(-2, 2), vf: rand(2, 5), size: P.glyph ? rand(16, 30) : rand(8, 14), color: pick(P.glyph ? GLYPH_COL : LEAF), life: rand(2.2, 3.2) });
      }
      for (let i = 0; i < 12 * n; i++) {
        const ang = rand(0, TAU), sp = rand(100, 380);
        this.add({ type: 'star', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 40, drag: .95,
          vr: rand(-2, 2), size: rand(5, 10), color: GOLD[GOLD.length - 1], life: rand(1, 1.8) });
      }
    }

    /* Mưa pháo giấy từ trên xuống */
    rain(count = 110) {
      if (this.reduced) return;
      for (let i = 0; i < count; i++) {
        const vy = rand(90, 240);
        this.add({ type: Math.random() < .7 ? 'rect' : 'petal', x: rand(0, this.w), y: rand(-this.h * .6, -10), vx: rand(-30, 30), vy,
          g: 30, drag: .995, sway: rand(10, 40), swayF: rand(.5, 1.5), vr: rand(-4, 4), vf: rand(4, 12), size: rand(5, 9),
          color: pick(Math.random() < .5 ? GOLD : (Math.random() < .5 ? RED : PETAL)), life: rand(5, 8), fadeOut: 1.4 });
      }
    }

    /* Tim bay lên (khi gửi lời chúc) */
    hearts(x, y, count = 18) {
      if (this.reduced) return;
      for (let i = 0; i < count; i++) {
        const ang = rand(-Math.PI * .9, -Math.PI * .1), sp = rand(120, 360);
        this.add({ type: 'heart', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: -30, drag: .95,
          sway: rand(10, 30), swayF: rand(.8, 1.6), vr: rand(-1, 1), size: rand(10, 20), color: pick(P.heart), life: rand(1.4, 2.4) });
      }
      for (let i = 0; i < 24; i++) {
        const ang = rand(0, TAU), sp = rand(80, 300);
        this.add({ type: 'spark', x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 40, drag: .92, size: rand(1, 2.4), color: pick(GOLD), life: rand(.5, 1) });
      }
    }
  }

  window.FXEngine = FX;
})();

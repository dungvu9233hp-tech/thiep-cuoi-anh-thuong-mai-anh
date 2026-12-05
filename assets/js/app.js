(() => {
  'use strict';
  const W = window.WEDDING;
  const Data = window.WeddingData;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad = (n) => String(n).padStart(2, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };
  const fx = new window.FXEngine($('#fx'));
  const CONCEPT = window.CONCEPT || { id: 'sen', name: '' };
  const preview = document.documentElement.classList.contains('is-preview');

  /* ---------- Dữ liệu ngày giờ ---------- */
  const EV = W.event;
  const evStart = new Date(EV.datetime);
  const evEnd = new Date(evStart.getTime() + (EV.durationHours || 4) * 3600e3);
  const [Y, M, D] = EV.datetime.slice(0, 10).split('-').map(Number);
  const HM = EV.datetime.slice(11, 16);
  const computed = {
    'event.time': HM,
    'event.day': pad(D),
    'event.month': `Tháng ${pad(M)}`,
    'event.year': String(Y),
    'event.dateDots': `${pad(D)} · ${pad(M)} · ${Y}`,
    couple: `${W.groom.short} & ${W.bride.short}`
  };
  const resolve = (path) => (path in computed ? computed[path] : path.split('.').reduce((o, k) => (o == null ? o : o[k]), W) ?? '');

  const params = new URLSearchParams(location.search);
  const guest = (params.get('to') || params.get('khach') || '').trim().slice(0, 60);

  /* ---------- Nút đổi mẫu (chỉ hiện khi chưa chốt concept trong cấu hình) ---------- */
  function initSwitcher() {
    const pill = $('#switchPill');
    if (!pill || preview || W.concept) return;
    const q = new URLSearchParams();
    if (guest) q.set('to', guest);
    pill.href = './' + (q.toString() ? `?${q}` : '');
    $('#conceptName').textContent = CONCEPT.name || '';
    pill.hidden = false;
  }

  /* ---------- Gắn nội dung ---------- */
  function bindContent() {
    $$('[data-t]').forEach((n) => { n.textContent = resolve(n.dataset.t); });
    $$('[data-src]').forEach((n) => { n.src = resolve(n.dataset.src); });
    document.title = `${computed.couple} · Thiệp cưới`;
    if (guest) $('#guestName').textContent = guest;
  }

  /* ---------- Khung giấy (caps SVG) ---------- */
  const CAP = {
    tab: '<svg class="paper-cap paper-cap--top" viewBox="0 0 500 80" aria-hidden="true"><path class="pc-fill" d="M2.5 80V62Q2.5 50 15 50H90Q104 50 104 36Q104 2.5 136 2.5H364Q396 2.5 396 36Q396 50 410 50H485Q497.5 50 497.5 62V80Z"/><path class="pc-stroke" d="M2.5 80V62Q2.5 50 15 50H90Q104 50 104 36Q104 2.5 136 2.5H364Q396 2.5 396 36Q396 50 410 50H485Q497.5 50 497.5 62V80"/></svg>',
    round: '<svg class="paper-cap paper-cap--top" viewBox="0 0 500 60" aria-hidden="true"><path class="pc-fill" d="M2.5 60V40Q2.5 2.5 40 2.5H460Q497.5 2.5 497.5 40V60Z"/><path class="pc-stroke" d="M2.5 60V40Q2.5 2.5 40 2.5H460Q497.5 2.5 497.5 40V60"/></svg>',
    ruyi: '<svg class="paper-cap paper-cap--bottom" viewBox="0 0 500 140" aria-hidden="true"><path class="pc-fill" d="M2.5 0V28C2.5 66 66 76 136 87C196 97 234 112 250 137.5C266 112 304 97 364 87C434 76 497.5 66 497.5 28V0Z"/><path class="pc-stroke" d="M2.5 0V28C2.5 66 66 76 136 87C196 97 234 112 250 137.5C266 112 304 97 364 87C434 76 497.5 66 497.5 28V0"/></svg>'
  };
  function buildPapers() {
    $$('.paper').forEach((p) => {
      const body = $('.paper-body', p);
      const top = CAP[p.dataset.top], bottom = p.dataset.bottom;
      if (top) body.insertAdjacentHTML('beforebegin', top);
      if (bottom === 'ruyi') body.insertAdjacentHTML('afterend', CAP.ruyi);
      else if (CAP[bottom]) body.insertAdjacentHTML('afterend', CAP[bottom].replace('paper-cap--top', 'paper-cap--bottom paper-cap--flip'));
    });
  }

  /* ---------- Khoá cuộn ---------- */
  let lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    document.documentElement.classList.toggle('modal-open', lockCount > 0);
  }

  /* =======================================================================
     INTRO — mở phong bì
     ======================================================================= */
  let opened = false;
  function initIntro() {
    fx.setAmbient('intro');
    const intro = $('#intro');
    const imgs = $$('#envelope img');
    Promise.race([
      Promise.all(imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()))),
      wait(2500)
    ]).then(() => intro.classList.add('is-ready'));
    const open = () => openInvitation(intro);
    const env = $('#envelope');
    $('#openBtn').addEventListener('click', open);
    env.addEventListener('click', open);
    env.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    // Sau vài giây chưa mở: hiện bàn tay gõ nhẹ vào con dấu + dòng gợi ý
    setTimeout(() => { if (!opened) intro.classList.add('is-idle'); }, reduced ? 800 : 4200);
    addEventListener('keydown', (e) => { if (!opened && (e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) open(); });
  }

  async function openInvitation(intro) {
    if (opened) return;
    opened = true;
    Music.play();
    intro.classList.remove('is-idle');
    intro.classList.add('is-opening');
    await wait(reduced ? 50 : 700);
    intro.classList.add('is-letter');
    await wait(reduced ? 50 : 1000);
    const r = $('#envelope').getBoundingClientRect();
    intro.classList.add('is-flash');
    fx.setAmbient(null);
    fx.burst(r.left + r.width / 2, r.top + r.height * .25, 1);
    await wait(reduced ? 50 : 380);
    window.scrollTo(0, 0);
    document.body.classList.remove('is-locked');
    document.body.classList.add('is-open');
    intro.classList.add('is-leaving');
    setTimeout(() => fx.rain(90), 500);
    setTimeout(() => { intro.remove(); fx.setAmbient('petals'); Toasts.start(); AutoScroll.arm(); }, reduced ? 200 : 1500);
    setTimeout(() => fx.setAmbient(null), 22000); // cánh hoa rơi một lúc rồi thôi, không chạy mãi
    Music.showButton();
  }

  /* =======================================================================
     REVEAL khi cuộn
     ======================================================================= */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .14, rootMargin: '0px 0px -40px 0px' });
    $$('.rv, .tl').forEach((el) => io.observe(el));
  }

  /* =======================================================================
     ALBUM — coverflow 3D
     ======================================================================= */
  function initAlbum() {
    const stage = $('#cf'), caption = $('#cfCaption'), dotsWrap = $('#cfDots');
    const photos = W.album || [];
    const n = photos.length;
    if (!n) { $('#album').hidden = true; return; }
    let cur = 0, lastUser = 0;

    const items = photos.map((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cf-item';
      b.setAttribute('aria-label', `Ảnh ${i + 1}: ${p.caption || ''}`);
      const img = new Image();
      img.src = p.src; img.alt = p.caption || `Ảnh cưới ${i + 1}`; img.decoding = 'async'; img.draggable = false;
      if (i > 2 && i < n - 2) img.loading = 'lazy';
      b.append(img);
      b.addEventListener('click', (e) => {
        if (suppressClick) { e.preventDefault(); return; }
        lastUser = Date.now();
        if (i === cur) Lightbox.open(i); else go(i);
      });
      stage.append(b);
      return b;
    });
    const dots = photos.map((_, i) => {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('aria-label', `Tới ảnh ${i + 1}`);
      d.addEventListener('click', () => { lastUser = Date.now(); go(i); });
      dotsWrap.append(d); return d;
    });

    const wrapD = (i, p) => { let d = ((i - p) % n + n) % n; if (d > n / 2) d -= n; return d; };
    function layout(p) {
      const cw = items[0].offsetWidth || 200;
      items.forEach((it, i) => {
        const d = wrapD(i, p), a = Math.abs(d), s = Math.sign(d);
        const x = a < 1 ? d * cw * .62 : s * (cw * .62 + (a - 1) * cw * .3);
        const ry = a < 1 ? -d * 42 : -s * 42;
        const z = -Math.min(a, 1) * 130 - Math.max(0, a - 1) * 90;
        it.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${ry}deg)`;
        it.style.zIndex = String(100 - Math.round(a * 10));
        it.style.opacity = a > 3.3 ? '0' : String(Math.min(1, 1 - Math.max(0, a - 2.3)));
        it.style.filter = `brightness(${1 - Math.min(a, 3) * .14})`;
        it.style.pointerEvents = a > 3 ? 'none' : '';
        it.classList.toggle('is-center', a < .5);
        it.tabIndex = a < .5 ? 0 : -1;
      });
    }
    function go(i) {
      cur = ((i % n) + n) % n;
      layout(cur);
      caption.style.opacity = 0;
      setTimeout(() => { caption.textContent = photos[cur].caption || ''; caption.style.opacity = 1; }, 180);
      dots.forEach((d, k) => d.classList.toggle('is-on', k === cur));
    }
    $('#cfPrev').addEventListener('click', () => { lastUser = Date.now(); go(cur - 1); });
    $('#cfNext').addEventListener('click', () => { lastUser = Date.now(); go(cur + 1); });
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { lastUser = Date.now(); go(cur - 1); }
      if (e.key === 'ArrowRight') { lastUser = Date.now(); go(cur + 1); }
    });

    // kéo / vuốt
    let startX = 0, startY = 0, dragging = false, down = false, suppressClick = false, pos = 0, pid = null;
    stage.addEventListener('pointerdown', (e) => {
      down = true; dragging = false; startX = e.clientX; startY = e.clientY; pos = cur; pid = e.pointerId;
    });
    stage.addEventListener('pointermove', (e) => {
      if (!down || e.pointerId !== pid) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragging = true; stage.classList.add('is-drag');
        try { stage.setPointerCapture(pid); } catch (err) { /* */ }
      }
      if (dragging) {
        const cw = items[0].offsetWidth || 200;
        pos = cur - dx / (cw * .7);
        layout(pos);
      }
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (dragging) {
        stage.classList.remove('is-drag');
        suppressClick = true; setTimeout(() => { suppressClick = false; }, 60);
        lastUser = Date.now();
        go(Math.round(pos));
      }
      dragging = false;
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('lostpointercapture', end);

    // tự chạy khi đang trong khung nhìn
    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .4 }).observe(stage);
    setInterval(() => {
      if (visible && !document.hidden && !down && Date.now() - lastUser > 7000 && !$('#lightbox').classList.contains('is-open')) go(cur + 1);
    }, 4200);

    addEventListener('resize', () => layout(cur));
    go(0);
    Lightbox.init(photos, (i) => go(i));
  }

  /* ---------- Lightbox ---------- */
  const Lightbox = (() => {
    let photos = [], i = 0, onChange = () => {};
    const lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), count = $('#lbCount');
    function show() {
      const p = photos[i];
      img.classList.remove('in');
      img.onload = () => img.classList.add('in');
      img.src = p.src; img.alt = p.caption || '';
      if (img.complete) requestAnimationFrame(() => img.classList.add('in'));
      cap.textContent = p.caption || '';
      count.textContent = `${pad(i + 1)} / ${pad(photos.length)}`;
      [1, -1].forEach((k) => { const q = new Image(); q.src = photos[(i + k + photos.length) % photos.length].src; });
    }
    function step(k) { i = (i + k + photos.length) % photos.length; show(); onChange(i); }
    function open(k) { i = k; show(); lb.classList.add('is-open'); lockScroll(true); $('.lb-x', lb).focus({ preventScroll: true }); }
    function close() { if (!lb.classList.contains('is-open')) return; lb.classList.remove('is-open'); lockScroll(false); }
    function init(list, cb) {
      photos = list; onChange = cb || onChange;
      lb.addEventListener('click', (e) => {
        const a = e.target.closest('[data-lb]');
        if (a) { const t = a.dataset.lb; if (t === 'close') close(); else step(t === 'next' ? 1 : -1); return; }
        if (e.target === lb) close();
      });
      addEventListener('keydown', (e) => {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      });
      let sx = 0, sy = 0;
      lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
        else if (dy > 90) close();
      });
    }
    return { init, open, close };
  })();

  /* =======================================================================
     ĐẾM NGƯỢC + LỊCH + THÊM VÀO LỊCH
     ======================================================================= */
  function initCountdown() {
    const el = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
    const prev = {};
    const set = (k, str) => {
      if (prev[k] === str) return;
      prev[k] = str; el[k].textContent = str;
      if (!reduced) { el[k].classList.remove('tick'); void el[k].offsetWidth; el[k].classList.add('tick'); }
    };
    let timer;
    function tick() {
      const diff = evStart.getTime() - Date.now();
      if (diff <= 0) { $('#countdown').hidden = true; $('#cdDone').hidden = false; clearInterval(timer); return; }
      set('d', String(Math.floor(diff / 864e5)));
      set('h', pad(Math.floor(diff / 36e5) % 24));
      set('m', pad(Math.floor(diff / 6e4) % 60));
      set('s', pad(Math.floor(diff / 1e3) % 60));
    }
    tick(); timer = setInterval(tick, 1000);
  }

  function initCalendar() {
    const cal = $('#calendar');
    const first = (new Date(Y, M - 1, 1).getDay() + 6) % 7;
    const days = new Date(Y, M, 0).getDate();
    let html = `<div class="cal-head">Tháng ${M} / ${Y}</div><div class="cal-grid">`;
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((d) => { html += `<div class="cal-dow">${d}</div>`; });
    for (let i = 0; i < first; i++) html += '<div class="cal-day"></div>';
    for (let d = 1; d <= days; d++) {
      const col = (first + d - 1) % 7;
      if (d === D) html += `<div class="cal-day is-wed" aria-label="Ngày cưới"><svg aria-hidden="true"><use href="#ic-heart"/></svg><span>${d}</span></div>`;
      else html += `<div class="cal-day${col === 6 ? ' is-sun' : ''}">${d}</div>`;
    }
    cal.innerHTML = html + '</div>';
  }

  function initAddToCalendar() {
    const btn = $('#addCalBtn'), menu = $('#addCalMenu');
    const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const title = `Đám cưới ${W.groom.short} & ${W.bride.short}`;
    const loc = `${EV.venue.name}, ${EV.venue.address}`;
    const details = `Trân trọng kính mời bạn đến dự tiệc cưới của ${W.groom.full} & ${W.bride.full}. Đón khách lúc ${EV.welcome}.`;
    $('#gcalLink').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + `&text=${encodeURIComponent(title)}&dates=${fmt(evStart)}/${fmt(evEnd)}`
      + `&details=${encodeURIComponent(details)}&location=${encodeURIComponent(loc)}&ctz=Asia/Ho_Chi_Minh`;
    const esc = (s) => s.replace(/([,;\\])/g, '\\$1');
    $('#icsBtn').addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//VI', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
        `UID:${fmt(evStart)}-wedding@invitation`, `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(evStart)}`, `DTEND:${fmt(evEnd)}`,
        `SUMMARY:${esc(title)}`, `LOCATION:${esc(loc)}`, `DESCRIPTION:${esc(details)}`,
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Ngày mai là đám cưới!', 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'dam-cuoi.ics' });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toggle(false);
    });
    const toggle = (on) => { menu.hidden = !on; btn.setAttribute('aria-expanded', String(on)); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(menu.hidden); });
    document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) toggle(false); });
  }

  /* =======================================================================
     ĐỊA ĐIỂM / DRESS CODE / LỊCH TRÌNH
     ======================================================================= */
  function initVenue() {
    const q = encodeURIComponent(EV.venue.mapQuery || `${EV.venue.name}, ${EV.venue.address}`);
    const frame = $('#mapFrame'), cover = $('#mapCover'), box = frame.parentElement;
    const src = `https://www.google.com/maps?q=${q}&hl=vi&z=16&output=embed`;
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { frame.src = src; o.disconnect(); } }, { rootMargin: '600px 0px' }).observe(box);
    cover.addEventListener('click', () => { box.classList.add('is-live'); frame.tabIndex = 0; frame.focus({ preventScroll: true }); });
    $('#dirLink').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  }
  function initTimeline() {
    const ol = $('#tl');
    (W.timeline || []).forEach((t, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      li.innerHTML = `<svg class="tl-ic" aria-hidden="true"><use href="#ic-${t.icon || 'rings'}"/></svg><span class="tl-time"></span><span class="tl-dot"></span><span class="tl-title"></span>`;
      $('.tl-time', li).textContent = t.time;
      $('.tl-title', li).textContent = t.title;
      ol.append(li);
    });
  }

  /* =======================================================================
     TIỆN ÍCH LỜI CHÚC
     ======================================================================= */
  const initials = (name) => {
    const w = name.trim().split(/\s+/).filter(Boolean);
    if (!w.length) return '♥';
    if (w.length === 1) return w[0].slice(0, 2).toUpperCase();
    return (w[0][0] + w[w.length - 1][0]).toUpperCase();
  };
  function relTime(iso) {
    const t = new Date(iso).getTime();
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 45) return 'vừa xong';
    if (s < 3600) return `${Math.round(s / 60)} phút trước`;
    if (s < 86400) return `${Math.round(s / 3600)} giờ trước`;
    if (s < 86400 * 7) return `${Math.round(s / 86400)} ngày trước`;
    const d = new Date(t);
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }
  const fullTime = (iso) => new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
  /* chữ lồng tên trong vòng viền mảnh như in nhũ */
  function sealEl(name) {
    const s = document.createElement('span');
    s.className = 'wish-mono'; s.textContent = initials(name);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }

  /* ---------- Toasts lời chúc nổi ---------- */
  const Toasts = (() => {
    const wrap = $('#toasts');
    let pool = [], idx = 0, timer = 0, closed = false, suppressed = false;
    function show(w) {
      if (closed || suppressed || !w) return;
      wrap.innerHTML = '';
      const t = document.createElement('div');
      t.className = 'toast';
      const body = document.createElement('div');
      const b = document.createElement('b'); b.textContent = w.name;
      const p = document.createElement('p'); p.textContent = w.message;
      body.append(b, p);
      const x = document.createElement('button');
      x.className = 'toast-x'; x.type = 'button'; x.setAttribute('aria-label', 'Ẩn lời chúc nổi');
      x.innerHTML = '<svg><use href="#ic-close"/></svg>';
      x.addEventListener('click', () => { closed = true; clearInterval(timer); t.classList.add('out'); });
      t.append(sealEl(w.name), body, x);
      wrap.append(t);
      setTimeout(() => t.classList.add('out'), 5200);
      setTimeout(() => t.remove(), 5800);
    }
    return {
      setPool(list) { pool = list; },
      start() {
        if (timer || reduced) return;
        let shown = 0;
        const next = () => {
          if (!pool.length || document.hidden || document.documentElement.classList.contains('modal-open')) return;
          show(pool[idx++ % pool.length]);
          if (++shown >= 3) clearInterval(timer); // chỉ 3 lời chúc nổi mỗi lượt xem
        };
        setTimeout(next, 9000);
        timer = setInterval(next, 14000);
      },
      push(w) { show(w); },
      suppress(on) { suppressed = on; if (on) wrap.innerHTML = ''; }
    };
  })();

  /* =======================================================================
     FORM: tiện ích trường nhập
     ======================================================================= */
  function setErr(field, msg) {
    field.classList.toggle('is-error', Boolean(msg));
    const e = $('.field-err', field); if (e) e.textContent = msg || '';
    if (msg) { field.style.animation = 'none'; void field.offsetWidth; field.style.animation = ''; }
  }
  function status(el, msg, type) {
    el.textContent = msg || '';
    el.classList.toggle('is-ok', type === 'ok');
    el.classList.toggle('is-err', type === 'err');
  }
  const friendlyErr = (e) => {
    const m = String((e && (e.message || e.error_description)) || '');
    if (/fetch|network|Failed/i.test(m)) return 'Mất kết nối mạng, bạn thử lại giúp mình nhé.';
    if (/check constraint|violates/i.test(m)) return 'Nội dung chưa hợp lệ, bạn kiểm tra lại giúp mình nhé.';
    return 'Có lỗi xảy ra, bạn vui lòng thử lại sau ít phút.';
  };

  /* =======================================================================
     SỔ LƯU BÚT
     ======================================================================= */
  function initGuestbook() {
    const form = $('#wishForm'), nameI = $('#wName'), msgI = $('#wMsg'), counter = $('#wCount');
    const btn = $('#wSend'), st = $('#wStatus'), list = $('#wishList'), more = $('#wMore');
    const totalEl = $('#wTotal'), empty = $('#wishEmpty'), stamp = $('.stamp', form);
    const fName = $('#fName'), fMsg = $('#fMsg');
    const PAGE = 6, MAX = 500;
    const seen = new Set(), all = [];
    let offset = 0, total = 0, typing = 0;

    if (guest) nameI.value = guest;
    else nameI.value = store.get('wedding_name', '');

    // gợi ý
    const chips = $('#chips');
    (W.wishSuggestions || []).forEach((s) => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'chip'; c.textContent = s.label;
      c.addEventListener('click', () => {
        $$('.chip', chips).forEach((x) => x.classList.toggle('is-active', x === c));
        typeInto(s.text);
      });
      chips.append(c);
    });
    function typeInto(text) {
      clearInterval(typing);
      setErr(fMsg, '');
      if (reduced) { msgI.value = text; updateCount(); return; }
      msgI.value = ''; let i = 0;
      typing = setInterval(() => {
        i += 2; msgI.value = text.slice(0, i); updateCount();
        msgI.scrollTop = msgI.scrollHeight;
        if (i >= text.length) { clearInterval(typing); msgI.focus({ preventScroll: true }); }
      }, 22);
    }
    function updateCount() {
      const l = msgI.value.length;
      counter.textContent = `${l}/${MAX}`;
      counter.classList.toggle('is-warn', l > MAX * .9);
    }
    msgI.addEventListener('input', () => { clearInterval(typing); updateCount(); if (msgI.value.trim().length >= 2) setErr(fMsg, ''); });
    nameI.addEventListener('input', () => { if (nameI.value.trim()) setErr(fName, ''); });
    // tự giãn textarea
    const grow = () => { msgI.style.height = 'auto'; msgI.style.height = Math.max(msgI.scrollHeight, 24 + 32 * 4) + 'px'; };
    msgI.addEventListener('input', grow);

    // danh sách
    function renderWish(w, isNew, i = 0) {
      const li = document.createElement('li');
      li.className = 'wish' + (isNew ? ' is-new' : '');
      li.style.setProperty('--i', i);
      const body = document.createElement('div');
      const meta = document.createElement('div'); meta.className = 'wish-meta';
      const nm = document.createElement('span'); nm.className = 'wish-name'; nm.textContent = w.name;
      const tm = document.createElement('time'); tm.className = 'wish-time'; tm.dateTime = w.created_at;
      tm.textContent = relTime(w.created_at); tm.title = fullTime(w.created_at);
      meta.append(nm, tm);
      const p = document.createElement('p'); p.className = 'wish-text'; p.textContent = w.message;
      body.append(meta, p);
      li.append(sealEl(w.name), body);
      return li;
    }
    function setTotal(n) {
      const from = Number(totalEl.textContent) || 0;
      total = n;
      if (reduced || Math.abs(n - from) > 400) { totalEl.textContent = n; return; }
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 900);
        totalEl.textContent = Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    function sync() {
      empty.hidden = list.children.length > 0;
      more.hidden = offset >= total;
      $('#wishListTitle').hidden = !list.children.length;
      Toasts.setPool(all);
      Feature.update(all);
    }

    /* ---------- Lời chúc nổi bật: tự chuyển, có nút trước/sau ---------- */
    const Feature = (() => {
      const box = $('#wishFeature'), body = $('#wfBody');
      let items = [], i = 0, timer = 0, hover = false, visible = false;
      function paint(dir) {
        const w = items[i]; if (!w) return;
        const apply = () => {
          $('#wfText').textContent = w.message;
          $('#wfName').textContent = w.name;
          $('#wfTime').textContent = relTime(w.created_at); $('#wfTime').dateTime = w.created_at;
          $('#wfMono').textContent = initials(w.name);
          $('#wfCount').textContent = `${pad(i + 1)} / ${pad(items.length)}`;
          body.classList.remove('out', 'out-r');
        };
        if (!dir || reduced) { apply(); return; }
        body.classList.add('out'); if (dir < 0) body.classList.add('out-r');
        setTimeout(apply, 320);
      }
      function go(d) { if (items.length < 2) return; i = (i + d + items.length) % items.length; paint(d); }
      function loop() { clearInterval(timer); timer = setInterval(() => { if (visible && !hover && !document.hidden) go(1); }, 7000); }
      $('#wfPrev').addEventListener('click', () => { go(-1); loop(); });
      $('#wfNext').addEventListener('click', () => { go(1); loop(); });
      box.addEventListener('pointerenter', () => { hover = true; });
      box.addEventListener('pointerleave', () => { hover = false; });
      let sx = 0;
      box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      box.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { go(dx < 0 ? 1 : -1); loop(); } });
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .4 }).observe(box);
      return {
        update(list) {
          const first = !items.length;
          items = list.slice(0, 30);
          box.hidden = !items.length;
          $('.wf-nav', box).hidden = items.length < 2;
          if (first) { i = 0; paint(0); loop(); } else $('#wfCount').textContent = `${pad(i + 1)} / ${pad(items.length)}`;
        },
        showNewest() { i = 0; paint(1); box.classList.remove('is-new'); void box.offsetWidth; box.classList.add('is-new'); loop(); }
      };
    })();
    async function loadMore() {
      more.classList.add('is-loading'); more.textContent = 'Đang tải…';
      try {
        const { items, total: t } = await Data.listWishes(offset, PAGE);
        let k = 0;
        items.forEach((w) => {
          offset++;
          if (seen.has(w.id)) return;
          seen.add(w.id); all.push(w);
          list.append(renderWish(w, false, k++));
        });
        setTotal(t);
      } catch (e) {
        console.error(e);
        status(st, 'Không tải được lời chúc. Bạn tải lại trang thử nhé.', 'err');
      } finally {
        more.classList.remove('is-loading'); more.textContent = 'Xem thêm lời chúc';
        sync();
      }
    }
    function prependWish(w, highlight) {
      if (seen.has(w.id)) return false;
      seen.add(w.id); all.unshift(w); offset++;
      list.prepend(renderWish(w, highlight));
      setTotal(total + 1);
      sync();
      if (highlight) Feature.showNewest();
      return true;
    }
    more.addEventListener('click', loadMore);

    // gửi
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = nameI.value.trim().replace(/\s+/g, ' ');
      const message = msgI.value.trim();
      let bad = false;
      if (!name) { setErr(fName, 'Bạn cho cô dâu chú rể biết tên nhé'); bad = true; }
      else if (name.length > 60) { setErr(fName, 'Tên tối đa 60 ký tự'); bad = true; }
      if (message.length < 2) { setErr(fMsg, 'Hãy viết đôi lời chúc nhé'); bad = true; }
      else if (message.length > MAX) { setErr(fMsg, `Lời chúc tối đa ${MAX} ký tự`); bad = true; }
      if (bad) { status(st, ''); return; }
      if ($('#wHp').value) return; // bot
      const last = store.get('wedding_last_wish', 0);
      if (Date.now() - last < 20000) { status(st, 'Bạn vừa gửi lời chúc, đợi chút rồi gửi tiếp nhé ♥', 'err'); return; }

      btn.classList.add('is-loading'); $('.btn-seal-txt', btn).textContent = 'Đang gửi…'; status(st, '');
      try {
        const w = await Data.addWish({ name, message });
        store.set('wedding_last_wish', Date.now());
        store.set('wedding_name', name);
        prependWish(w, true);
        msgI.value = ''; updateCount(); grow();
        $$('.chip', chips).forEach((x) => x.classList.remove('is-active'));
        stamp.classList.remove('is-on'); void stamp.offsetWidth; stamp.classList.add('is-on');
        const r = btn.getBoundingClientRect();
        fx.hearts(r.left + r.width / 2, r.top + r.height / 2, 22);
        status(st, 'Cảm ơn bạn! Lời chúc đã được gửi tới cô dâu & chú rể.', 'ok');
        setTimeout(() => { list.firstElementChild?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }, 900);
      } catch (err) {
        console.error(err);
        status(st, friendlyErr(err), 'err');
      } finally {
        btn.classList.remove('is-loading'); $('.btn-seal-txt', btn).textContent = 'Gửi lời chúc';
      }
    });

    // realtime
    Data.subscribeWishes((w) => {
      if (prependWish(w, true)) Toasts.push(w);
    }).then((ok) => { if (ok) $('#liveBadge').hidden = false; });

    // cập nhật thời gian tương đối
    setInterval(() => { $$('.wish-time', list).forEach((t) => { t.textContent = relTime(t.dateTime); }); }, 60000);

    // ẩn toast khi đang xem sổ lưu bút
    new IntersectionObserver(([e]) => Toasts.suppress(e.isIntersecting), { threshold: .05 }).observe($('#guestbook'));

    updateCount();
    loadMore();
  }

  /* =======================================================================
     MODAL
     ======================================================================= */
  const Modal = (() => {
    let lastFocus = null;
    function open(id) {
      const m = document.getElementById(id); if (!m || m.classList.contains('is-open')) return;
      lastFocus = document.activeElement;
      m.classList.add('is-open'); lockScroll(true);
      setTimeout(() => { const f = $('input:not([type=radio]):not([hidden])', $('.modal-card', m)) || $('.modal-x', m); f && f.focus({ preventScroll: true }); }, 350);
      m.dispatchEvent(new CustomEvent('modal:open'));
    }
    function close(m) {
      if (!m.classList.contains('is-open')) return;
      m.classList.remove('is-open'); lockScroll(false);
      m.dispatchEvent(new CustomEvent('modal:close'));
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
    }
    document.addEventListener('click', (e) => {
      const o = e.target.closest('[data-open]'); if (o) { open(o.dataset.open); return; }
      const c = e.target.closest('[data-close]'); if (c) close(c.closest('.modal'));
    });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.modal.is-open').forEach(close); });
    return { open, close };
  })();

  /* =======================================================================
     RSVP
     ======================================================================= */
  function initRsvp() {
    const form = $('#rsvpForm'), done = $('#rsvpDone'), modal = $('#rsvpModal');
    const nameI = $('#rsName'), phoneI = $('#rsPhone'), noteI = $('#rsNote');
    const out = $('#guestCount'), guestsRow = $('#guestsRow'), btn = $('#rsSend'), st = $('#rsStatus');
    let count = 1;
    if (guest) nameI.value = guest;

    $$('[data-step]', form).forEach((b) => b.addEventListener('click', () => {
      count = Math.min(10, Math.max(1, count + Number(b.dataset.step)));
      out.textContent = count;
    }));
    const attending = () => $('input[name=attend]:checked', form).value === 'yes';
    $$('input[name=attend]', form).forEach((r) => r.addEventListener('change', () => { guestsRow.hidden = !attending(); }));
    modal.addEventListener('modal:open', () => {
      form.hidden = false; done.hidden = true; status(st, '');
      if (!nameI.value) nameI.value = store.get('wedding_name', '');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = nameI.value.trim().replace(/\s+/g, ' ');
      const phone = phoneI.value.replace(/[^\d+]/g, '');
      let bad = false;
      if (!name) { setErr($('#rName'), 'Vui lòng nhập họ tên'); bad = true; } else setErr($('#rName'), '');
      if (phone && !/^\+?\d{9,13}$/.test(phone)) { setErr($('#rPhone'), 'Số điện thoại chưa đúng'); bad = true; } else setErr($('#rPhone'), '');
      if (bad) return;
      const yes = attending();
      const payload = {
        name, phone: phone || null, attending: yes, guests: yes ? count : 0,
        side: $('input[name=side]:checked', form).value, note: noteI.value.trim() || null
      };
      btn.disabled = true; $('span', btn).textContent = 'Đang gửi…'; status(st, '');
      try {
        await Data.addRsvp(payload);
        store.set('wedding_name', name);
        store.set('wedding_rsvp', { attending: yes, at: Date.now() });
        $('#rsDoneTitle').textContent = yes ? 'Hẹn gặp bạn nhé!' : 'Cảm ơn bạn!';
        $('#rsDoneText').textContent = yes
          ? `Chúng tôi đã ghi nhận ${count} khách. Hẹn gặp bạn lúc ${EV.welcome} ngày ${pad(D)}/${pad(M)}/${Y} tại ${EV.venue.name}.`
          : 'Tiếc quá! Cảm ơn bạn đã báo cho chúng tôi biết — tấm lòng của bạn đã là món quà quý.';
        form.hidden = true; done.hidden = false;
        if (yes) { const r = $('.modal-card', modal).getBoundingClientRect(); fx.hearts(r.left + r.width / 2, r.top + 120, 24); }
      } catch (err) {
        console.error(err); status(st, friendlyErr(err), 'err');
      } finally {
        btn.disabled = false; $('span', btn).textContent = 'Gửi xác nhận';
      }
    });
  }

  /* =======================================================================
     HỘP QUÀ MỪNG
     ======================================================================= */
  function initGift() {
    const tabs = $$('.tabs [data-tab]'), img = $('#qrImg');
    function show(side) {
      const b = (W[side] || {}).bank || {};
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === side)));
      $('#bkName').textContent = b.name || '';
      $('#bkHolder').textContent = b.holder || '';
      $('#bkAcc').textContent = b.account || '';
      img.hidden = false; $('.qr-fallback')?.remove();
      img.classList.add('is-loading');
      img.onload = () => img.classList.remove('is-loading');
      img.onerror = () => {
        img.hidden = true;
        const fb = document.createElement('p'); fb.className = 'qr-fallback';
        fb.textContent = 'Chưa tải được mã QR — bạn vui lòng dùng số tài khoản bên dưới nhé.';
        img.after(fb);
      };
      img.src = `https://img.vietqr.io/image/${b.bankBin}-${b.account}-compact2.png?accountName=${encodeURIComponent(b.holder || '')}&addInfo=${encodeURIComponent('Mung cuoi ' + W.groom.short + ' ' + W.bride.short)}`;
      $('#bkCopy').dataset.value = b.account || '';
    }
    tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)));
    $$('[data-gift]').forEach((g) => g.addEventListener('click', async () => {
      g.classList.add('is-open');
      const r = $('.genv-body', g).getBoundingClientRect();
      fx.hearts(r.left + r.width / 2, r.top + r.height * .3, 12);
      show(g.dataset.gift);
      await wait(reduced ? 0 : 520);
      Modal.open('giftModal');
      setTimeout(() => g.classList.remove('is-open'), 900);
    }));
    $('#bkCopy').addEventListener('click', async (e) => {
      const b = e.currentTarget, v = b.dataset.value || '';
      try { await navigator.clipboard.writeText(v); } catch (err) {
        const ta = Object.assign(document.createElement('textarea'), { value: v }); document.body.append(ta); ta.select();
        try { document.execCommand('copy'); } catch (er) { /* */ } ta.remove();
      }
      b.classList.add('is-done'); $('span', b).textContent = 'Đã chép';
      setTimeout(() => { b.classList.remove('is-done'); $('span', b).textContent = 'Sao chép'; }, 1800);
    });
  }

  /* =======================================================================
     NHẠC NỀN
     ======================================================================= */
  const Music = (() => {
    const audio = $('#bgm'), btn = $('#musicBtn');
    let available = Boolean(W.music) && !preview;
    if (available) {
      audio.src = W.music;
      fetch(W.music, { method: 'HEAD' }).then((r) => { if (!r.ok) throw 0; }).catch(() => { available = false; btn.hidden = true; });
    }
    audio.addEventListener('error', () => { available = false; btn.hidden = true; });
    const sync = () => btn.classList.toggle('is-playing', !audio.paused);
    audio.addEventListener('play', sync); audio.addEventListener('pause', sync);
    btn.addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && !audio.paused) { audio.dataset.resume = '1'; audio.pause(); } else if (!document.hidden && audio.dataset.resume) { delete audio.dataset.resume; audio.play().catch(() => {}); } });
    return {
      play() { if (!available || preview) return; audio.volume = .55; audio.play().catch(() => {}); },
      showButton() { if (available && !preview) btn.hidden = false; sync(); }
    };
  })();

  /* =======================================================================
     TỰ CUỘN — khi khách không thao tác vài giây, thiệp tự trượt xuống chậm rãi.
     Chạm, cuộn chuột, bấm phím hay kéo thanh cuộn đều dừng lại ngay;
     rảnh tay tiếp thì tự chạy lại. Nút nổi để bật/tắt hẳn.
     ======================================================================= */
  const AutoScroll = (() => {
    const btn = $('#autoBtn'), tip = $('#autoTip');
    const KEY = 'wedding_autoscroll_v1';
    const cfg = W.autoScroll || {};
    const IDLE = (cfg.idleSeconds || 5) * 1000;
    const root = document.documentElement;
    let enabled = !preview && cfg.enabled !== false && store.get(KEY, !reduced);
    let armed = false, running = false, raf = 0, last = 0, pos = 0, idleT = 0, tipT = 0, tipShown = false, hold = 0;
    const stops = () => $$('.sec-head, .paper-title, .wish-feature, .gift-envs').map((el) => el.getBoundingClientRect().top + scrollY);
    let marks = [], passed = new Set();

    const speed = () => (cfg.speed || Math.max(30, Math.min(56, innerHeight / 15)));
    const maxY = () => root.scrollHeight - innerHeight;
    const busy = () => document.hidden || root.classList.contains('modal-open')
      || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');

    function paint() {
      btn.classList.toggle('is-running', running);
      btn.setAttribute('aria-pressed', String(enabled));
      btn.setAttribute('aria-label', running ? 'Dừng tự cuộn' : (enabled ? 'Tự cuộn đang bật' : 'Bật tự cuộn'));
    }
    function frame(t) {
      if (!running) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (busy()) { stop(); schedule(); return; }
      if (hold > 0) { hold -= dt; raf = requestAnimationFrame(frame); return; }
      pos = Math.min(maxY(), pos + speed() * dt);
      window.scrollTo(0, pos);
      /* dừng ~2 giây khi tiêu đề mỗi phần tới khoảng 1/4 màn hình để khách kịp đọc */
      const line = pos + innerHeight * .24;
      marks.forEach((m) => { if (!passed.has(m) && line >= m) { passed.add(m); hold = 2.2; } });
      if (pos >= maxY() - 1) { stop(); return; }
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || !enabled || !armed || busy() || scrollY >= maxY() - 2) return;
      running = true; pos = scrollY; last = performance.now(); hold = 0;
      marks = stops(); passed = new Set(marks.filter((m) => m < pos + innerHeight * .24));
      root.style.scrollBehavior = 'auto';
      paint();
      if (!tipShown) {
        tipShown = true; btn.classList.add('show-tip');
        clearTimeout(tipT); tipT = setTimeout(() => btn.classList.remove('show-tip'), 3800);
      }
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      if (!running) return;
      running = false; cancelAnimationFrame(raf);
      root.style.scrollBehavior = '';
      btn.classList.remove('show-tip');
      paint();
    }
    function schedule(ms = IDLE) {
      clearTimeout(idleT);
      if (enabled && armed) idleT = setTimeout(start, ms);
    }
    function onUser(e) {
      if (e && e.target && e.target.closest && e.target.closest('#autoBtn')) return;
      stop(); schedule();
    }
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => addEventListener(ev, onUser, { passive: true }));
    addEventListener('scroll', () => {
      if (!armed) return;
      if (running) { if (Math.abs(scrollY - pos) > 6) onUser(); } // kéo thanh cuộn
      else schedule();
    }, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else schedule(); });

    btn.addEventListener('click', () => {
      if (running) { enabled = false; stop(); clearTimeout(idleT); }
      else { enabled = true; if (scrollY >= maxY() - 2) window.scrollTo(0, 0); setTimeout(start, 60); }
      store.set(KEY, enabled); paint();
    });

    return {
      arm() {
        if (preview) return;
        armed = true; btn.hidden = false; paint();
        schedule(cfg.firstDelaySeconds != null ? cfg.firstDelaySeconds * 1000 : IDLE);
      }
    };
  })();

  /* =======================================================================
     KHỞI ĐỘNG
     ======================================================================= */
  bindContent();
  initSwitcher();
  buildPapers();
  initIntro();
  initReveal();
  initAlbum();
  initCountdown();
  initCalendar();
  initAddToCalendar();
  initVenue();
  initTimeline();
  initGuestbook();
  initRsvp();
  initGift();

  // cho phép bỏ qua phong bì: ?open=1
  if (params.get('open') === '1') $('#openBtn').click();
})();

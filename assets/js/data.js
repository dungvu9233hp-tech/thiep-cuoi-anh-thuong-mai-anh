/* Lớp dữ liệu: Supabase khi đã cấu hình, ngược lại chạy chế độ xem thử (localStorage) */
(function () {
  'use strict';
  const env = window.__ENV__ || {};
  const configured = Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY);
  const SB_SRC = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  const LS_WISH = 'wedding_demo_wishes_v1';
  const LS_RSVP = 'wedding_demo_rsvps_v1';

  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };
  let memWishes = null;

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.async = true; s.onload = res; s.onerror = () => rej(new Error('Không tải được Supabase'));
      document.head.appendChild(s);
    });
  }

  let client = null;
  const ready = (async () => {
    if (!configured) return null;
    try {
      if (!window.supabase) await loadScript(SB_SRC);
      client = window.supabase.createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
        realtime: { params: { eventsPerSecond: 5 } }
      });
    } catch (e) {
      console.warn('[wedding] Supabase lỗi, chuyển sang chế độ xem thử:', e);
      client = null;
    }
    return client;
  })();

  function demoAll() {
    if (memWishes) return memWishes;
    const saved = ls.get(LS_WISH, null);
    if (Array.isArray(saved)) return (memWishes = saved);
    const seed = (window.WEDDING.demoWishes || []).map((w, i) => ({
      id: 'seed-' + i, name: w.name, message: w.message,
      created_at: new Date(Date.now() - (i + 1) * 1000 * 60 * (37 + i * 95)).toISOString()
    }));
    return (memWishes = seed);
  }

  const WISH_COLS = 'id,name,message,created_at';

  window.WeddingData = {
    ready,
    get mode() { return client ? 'supabase' : 'demo'; },

    async listWishes(offset = 0, limit = 6) {
      await ready;
      if (client) {
        const { data, error, count } = await client
          .from('wishes').select(WISH_COLS, { count: 'exact' })
          .order('created_at', { ascending: false })
          .range(offset, offset + limit - 1);
        if (error) throw error;
        return { items: data || [], total: count ?? (data || []).length };
      }
      const all = demoAll();
      return { items: all.slice(offset, offset + limit), total: all.length };
    },

    async addWish({ name, message }) {
      await ready;
      if (client) {
        const { data, error } = await client.from('wishes').insert({ name, message }).select(WISH_COLS).single();
        if (error) throw error;
        return data;
      }
      const w = { id: 'local-' + Date.now(), name, message, created_at: new Date().toISOString() };
      const all = demoAll(); all.unshift(w); memWishes = all.slice(0, 300); ls.set(LS_WISH, memWishes);
      await new Promise((r) => setTimeout(r, 650));
      return w;
    },

    async addRsvp(r) {
      await ready;
      if (client) {
        const { error } = await client.from('rsvps').insert(r);
        if (error) throw error;
        return true;
      }
      const all = ls.get(LS_RSVP, []); all.push({ ...r, created_at: new Date().toISOString() }); ls.set(LS_RSVP, all);
      await new Promise((res) => setTimeout(res, 650));
      return true;
    },

    async subscribeWishes(onInsert) {
      await ready;
      if (!client) return false;
      client.channel('wishes-live')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wishes' }, (p) => p.new && onInsert(p.new))
        .subscribe();
      return true;
    }
  };
})();

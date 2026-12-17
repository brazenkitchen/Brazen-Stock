/* Talks to the Brazen stock Google Sheet (Apps Script web app).
   Gives app.js a small db with doc()/collection(), polling every few seconds for live updates. */
window.makeStockApi = function (URL) {
  const POLL_MS = 4000;
  let inflight = 0, lastWrite = 0, day = null, timer = null;
  const subs = { items: null, meta: null };
  const status = t => { const el = document.getElementById('sync'); if (el) el.textContent = t; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  async function get(params) {
    const r = await fetch(URL + '?' + new URLSearchParams(params), { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (j && j.error) throw new Error(j.error);
    return j;
  }
  async function post(body) {
    inflight++;
    try {
      for (let i = 0; i < 4; i++) {
        try {
          const r = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
          if (r.ok) { const j = await r.json(); if (!j.error) return j; }
        } catch (e) {}
        status('Not connected · retrying');
        await wait(1500 * (i + 1));
      }
      return null;
    } finally { inflight--; lastWrite = Date.now(); }
  }

  function dispatch(d) {
    const items = d.items || {};
    if (subs.items) subs.items({ docs: Object.keys(items).map(id => ({ id, data: () => items[id] })), metadata: { fromCache: false } });
    if (subs.meta) subs.meta({ exists: !!d.meta, data: () => d.meta || {} });
  }
  async function poll() {
    if (!day || document.hidden) return;
    const t0 = Date.now(), forDay = day;
    try {
      const d = await get({ op: 'day', day: forDay });
      status('Live with the team · resets at 4am');
      // skip results that may be older than a write this phone just made
      if (forDay !== day || inflight > 0 || t0 < lastWrite + 300) return;
      dispatch(d);
    } catch (e) { status('Not connected · retrying'); }
  }
  function listen(kind, forDay, cb) {
    subs[kind] = cb;
    if (day !== forDay) { day = forDay; }
    if (!timer) timer = setInterval(poll, POLL_MS);
    poll();
    return () => { if (subs[kind] === cb) subs[kind] = null; };
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });

  const db = {
    doc(path) {
      const p = path.split('/');
      return {
        set(v) {
          if (p[0] === 'days' && p.length === 4) return post({ op: 'item', day: p[1], id: p[3], data: v });
          if (p[0] === 'days' && p.length === 2) return post({ op: 'meta', day: p[1], data: v });
          if (p[0] === 'checks') return post({ op: 'check', day: p[1], data: v });
          if (path === 'settings/contacts') return post({ op: 'contacts', data: v });
          return Promise.resolve();
        },
        delete() {
          if (p[0] === 'days' && p.length === 4) return post({ op: 'item', day: p[1], id: p[3], data: null });
          if (p[0] === 'checks') return post({ op: 'check', day: p[1], data: null });
          return Promise.resolve();
        },
        async get() {
          if (path === 'settings/contacts') { const d = await get({ op: 'contacts' }); return { exists: !!d && Object.keys(d).length > 0, data: () => d || {} }; }
          return { exists: false, data: () => ({}) };
        },
        onSnapshot(cb) {
          if (p[0] === 'days' && p.length === 2) return listen('meta', p[1], cb);
          return () => {};
        }
      };
    },
    collection(path) {
      const p = path.split('/');
      const c = {
        onSnapshot(cb) { return listen('items', p[1], cb); },
        orderBy() { return c; },
        limit() { return c; },
        async get() {
          if (p[0] === 'checks') { const a = await get({ op: 'checks' }); return { docs: (a || []).map(v => ({ id: v.day, data: () => v })) }; }
          if (p[0] === 'days') { const d = await get({ op: 'day', day: p[1] }); const it = d.items || {}; return { docs: Object.keys(it).map(id => ({ id, data: () => it[id] })) }; }
          return { docs: [] };
        }
      };
      return c;
    },
    resetDay(d) { return post({ op: 'reset', day: d }); }
  };
  return db;
};

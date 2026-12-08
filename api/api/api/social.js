// Fitur sosial: suka, komentar, ranking chapter. Data di Firestore (lihat _db.js).
const guard = require('./_guard'), { on, fs, col, FV, sha, once, who, tmo } = require('./_db');
const SL = /^[^\s|]{1,160}$/, ID = /^[cm]:[^\s|]{1,160}$/, DV = /^[a-f0-9]{24}$/;
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  if (!guard(req, res, { name: 'sc', limit: 240 })) return;
  let sent = false;
  const out = (c, o, cache) => { if (sent || res.headersSent) return; sent = true; res.statusCode = c; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', cache || 'no-store'); res.end(JSON.stringify(o)); };
  if (!on) return out(503, { off: 1 });
  try { await tmo((async () => {
    const q = req.query || {}, a = q.a, d = String(q.d || ''), b = req.body && typeof req.body === 'object' ? req.body : {};
    const post = req.method === 'POST';
    if (a === 'top') {
      const s = await col('top').orderBy('n', 'desc').limit(20).get();
      return out(200, { c: s.docs.map(x => { const o = x.data(); return { s: o.s, g: o.g, n: o.n || 0, t: o.t || '', m: o.m || '', i: o.i || '' }; }) }, 'public, s-maxage=60, stale-while-revalidate=300');
    }
    // leaderboard komik terfamous (semua pengguna, tersimpan di koleksi ctop)
    if (a === 'lbc') {
      const s = await col('ctop').orderBy('n', 'desc').limit(30).get();
      return out(200, { c: s.docs.map(x => { const o = x.data(); return { s: o.s, t: o.t || '', i: o.i || '', y: o.y || '', n: o.n || 0 }; }) }, 'public, s-maxage=60, stale-while-revalidate=300');
    }
    // leaderboard pembaca (hanya yang tidak menyembunyikan diri)
    if (a === 'lbu') {
      const s = await col('lb').orderBy('xp', 'desc').limit(50).get();
      return out(200, { c: s.docs.map(x => { const o = x.data(); return { n: o.n, xp: o.xp || 0, ch: o.ch || 0, v: o.v ? 1 : 0 }; }) }, 'public, s-maxage=60, stale-while-revalidate=300');
    }
    if (!DV.test(d)) return out(400, { err: 'perangkat' });
    if (a === 'stat') {
      const ids = String(q.ids || '').split(',').slice(0, 3).filter(i => ID.test(i));
      const n = {};
      if (ids.length) {
        const snaps = await fs().getAll(...ids.map(i => col('likes').doc(sha(i))));
        ids.forEach((i, k) => { n[i] = snaps[k].exists ? snaps[k].data().n || 0 : 0; });
      }
      return out(200, { n });
    }
    if (a === 'like' && post) {
      if (!ID.test(b.id)) return out(400, { err: 'id' });
      const r = col('likes').doc(sha(b.id)), m = r.collection('by').doc(d);
      const n = await fs().runTransaction(async t => {
        const [s, me] = await Promise.all([t.get(r), t.get(m)]);
        let c = s.exists ? s.data().n || 0 : 0;
        if (b.on && !me.exists) { t.set(m, { t: Date.now() }); c++; }
        else if (!b.on && me.exists) { t.delete(m); c = Math.max(0, c - 1); }
        t.set(r, { id: b.id, n: c });
        return c;
      });
      return out(200, { n });
    }
    if (a === 'cm') {
      if (!ID.test(q.k)) return out(400, { err: 'id' });
      const s = await col('cm').doc(sha(q.k)).collection('items').orderBy('t', 'desc').limit(50).get();
      return out(200, { c: s.docs.map(x => { const o = x.data(); return { n: o.n, x: o.x, t: o.t, v: o.v }; }) });
    }
    if (a === 'cmadd' && post) {
      const w = await who(String(b.tk || '')).catch(() => null), n = w ? w.n : clean(b.n, 20) || 'Anonim', x = clean(b.x, 500);
      if (!ID.test(b.k) || !x) return out(400, { err: 'isi' });
      if (!(await once('rl:' + d, 20000))) return out(429, { err: 'cepat' });
      const c = { n, x, t: Date.now(), v: w && w.v ? 1 : 0 };
      await col('cm').doc(sha(b.k)).collection('items').doc().set(c);
      return out(200, { ok: 1, c });
    }
    if (a === 'read' && post) {
      if (!SL.test(b.s) || !SL.test(b.g)) return out(400, { err: 'id' });
      const m = b.s + '|' + b.g, i = /^https?:\/\/\S{1,300}$/.test(b.i || '') ? b.i : '';
      if (await once('rd:' + d + ':' + b.g, 86400000))
        await col('top').doc(sha(m)).set({ s: b.s, g: b.g, t: clean(b.t, 80), m: clean(b.m, 80), i, n: FV().increment(1) }, { merge: true });
      // simpan juga hitungan per komik (komik paling banyak dibaca)
      if (await once('rc:' + d + ':' + b.g, 86400000))
        await col('ctop').doc(sha(b.s)).set({ s: b.s, t: clean(b.m, 80), i, y: ['Manhwa', 'Manhua', 'Manga', 'Komik'].includes(b.y) ? b.y : '', n: FV().increment(1) }, { merge: true });
      return out(200, { ok: 1 });
    }
    out(400, { err: 'aksi' });
  })()); } catch (e) { out(e && e.code === 'TIMEOUT' ? 504 : 502, { err: 'db' }); }
};

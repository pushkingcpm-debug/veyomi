// Akun: daftar, masuk, keluar, sinkron progres. Kata sandi di-hash dengan scrypt (tidak pernah disimpan polos). Data di Firestore.
const crypto = require('crypto'), guard = require('./_guard'), { on, col, sha, hit, clear, dev, who, tmo } = require('./_db');
const EM = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const hash = (p, s) => crypto.scryptSync(p, s, 64).toString('hex');
module.exports = async (req, res) => {
  if (!guard(req, res, { name: 'au', limit: 60 })) return;
  let sent = false;
  const out = (c, o) => { if (sent || res.headersSent) return; sent = true; res.statusCode = c; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  if (!on) return out(503, { off: 1 });
  if (req.method !== 'POST') return out(405, { err: 'metode' });
  try { await tmo((async () => {
    const b = req.body && typeof req.body === 'object' ? req.body : {}, a = (req.query || {}).a;
    const tk = String(req.headers.authorization || '').replace(/^Bearer /, '');
    const mk = async e => { const t = crypto.randomBytes(32).toString('hex'), x = Date.now() + 2592000000; await col('sessions').doc(sha(t)).set({ e, x, exp: new Date(x) }); return t; };
    if (a === 'reg' || a === 'login') {
      const e = String(b.e || '').trim().toLowerCase(), p = String(b.p || '');
      if (!EM.test(e) || p.length < 8 || p.length > 100) return out(400, { err: 'Email atau kata sandi tidak valid (minimal 8 karakter).' });
      if (!(await hit('la:' + e, 10, 600000))) return out(429, { err: 'Terlalu banyak percobaan. Tunggu 10 menit.' });
      const ref = col('users').doc(sha(e));
      if (a === 'reg') {
        const s = crypto.randomBytes(16).toString('hex'), n = String(b.n || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 20) || e.split('@')[0].slice(0, 20);
        try { await ref.create({ e, s, h: hash(p, s), n, t: Date.now() }); }
        catch (x) { if (x && (x.code === 6 || /already exists/i.test(x.message))) return out(409, { err: 'Email sudah terdaftar.' }); throw x; }
        return out(200, { tk: await mk(e), n, v: dev(e) });
      }
      const snap = await ref.get(), u = snap.exists ? snap.data() : null;
      if (!u || !u.h || !u.s || !crypto.timingSafeEqual(Buffer.from(hash(p, u.s), 'hex'), Buffer.from(String(u.h), 'hex').subarray(0, 64))) return out(401, { err: 'Email atau kata sandi salah.' });
      await clear('la:' + e);
      return out(200, { tk: await mk(e), n: u.n, v: dev(e) });
    }
    const w = await who(tk);
    if (!w) return out(401, { err: 'Sesi berakhir. Masuk lagi.' });
    if (a === 'me') return out(200, { n: w.n, v: w.v });
    if (a === 'out') { await col('sessions').doc(sha(tk)).delete(); return out(200, { ok: 1 }); }
    if (a === 'pull') { const s = await col('sync').doc(sha(w.e)).get(); let d = null; try { d = s.exists ? JSON.parse(s.data().d) : null; } catch (_) {} return out(200, { d }); }
    if (a === 'push') {
      const s = JSON.stringify(b.d || {});
      if (Buffer.byteLength(s) > 8e5) return out(413, { err: 'Data terlalu besar.' }); // had dokumen Firestore ±1 MiB
      await col('sync').doc(sha(w.e)).set({ d: s, t: Date.now() });
      // leaderboard: XP dihitung dari chapter selesai (10 XP/chapter) + bonus misi; b.lb===0 = sembunyikan
      try {
        const r = (b.d && b.d.r) || {}, bx = Math.max(0, Math.min(1e7, parseInt(b.d && b.d.bx, 10) || 0));
        let ch = 0; for (const k in r) if (Array.isArray(r[k])) ch += r[k].length;
        const ref = col('lb').doc(sha(w.e));
        if (b.lb === 0 || ch < 1) await ref.delete();
        else await ref.set({ n: w.n, xp: ch * 10 + bx, ch, v: w.v ? 1 : 0, t: Date.now() });
      } catch (_) {}
      return out(200, { ok: 1 });
    }
    out(400, { err: 'aksi' });
  })(), 8500); } catch (e) { out(e && e.code === 'TIMEOUT' ? 504 : 502, { err: 'Server bermasalah.' }); }
};

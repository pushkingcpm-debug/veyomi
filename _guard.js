// Sekat panggilan dari laman lain + had permintaan per IP (anggaran, per instance serverless).
// Had sengaja longgar supaya pengguna biasa (termasuk IP kongsi operator) tidak tersekat.
const hits = new Map();
let lastClean = 0;
const rate = (key, limit) => {
  const now = Date.now(), W = 60000;
  if (now - lastClean > W) { lastClean = now; for (const [k, v] of hits) if (now - v.t > W) hits.delete(k); if (hits.size > 5000) hits.clear(); }
  let v = hits.get(key);
  if (!v || now - v.t > W) { v = { t: now, n: 0 }; hits.set(key, v); }
  return ++v.n <= limit;
};
module.exports = (req, res, opt) => {
  const { name = 'api', limit = 300 } = opt || {};
  const host = String(req.headers.host || '').toLowerCase();
  const deny = (c, m) => { res.statusCode = c; res.end(m); return false; };
  if (String(req.headers['sec-fetch-site'] || '') === 'cross-site') return deny(403, 'tidak dibenarkan');
  for (const h of ['origin', 'referer']) {
    const v = req.headers[h];
    if (!v) continue;
    try { if (new URL(v).host.toLowerCase() !== host) return deny(403, 'tidak dibenarkan'); } catch (_) { return deny(403, 'tidak dibenarkan'); }
  }
  const ip = String(req.headers['x-forwarded-for'] || req.socket && req.socket.remoteAddress || '?').split(',')[0].trim();
  if (!rate(name + ':' + ip, limit)) { res.setHeader('Retry-After', '30'); return deny(429, 'terlalu banyak permintaan, cuba sebentar lagi'); }
  return true;
};

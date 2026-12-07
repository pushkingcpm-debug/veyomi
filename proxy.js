// Vercel serverless function: proxy API komik (laman komik berasingan)
// Browser -> /api/proxy -> API asal. Kunci API disimpan di server.
const BASES = {
  ck: 'https://www.sankavollerei.web.id/comic' // komik sahaja
};
// Boleh ditukar lewat Environment Variables di Vercel (SANKA_KEY)
const SANKA_KEY = process.env.SANKA_KEY || '';

const guard = require('./_guard');
// Laluan mesti kekal di bawah pangkalan (tolak %2e%2e, ?, #, \\ dan array)
const okPath = (base, p) => {
  if (typeof p !== 'string' || p.length > 300 || !p.startsWith('/') || p.includes('//') || p.includes('..') || /[?#\\]/.test(p)) return false;
  try { return new URL(base + p).pathname.startsWith(new URL(base).pathname + '/'); } catch (_) { return false; }
};
module.exports = async (req, res) => {
  if (!guard(req, res, { name: 'px', limit: 300 })) return;
  try {
    const { t, p = '', q = '' } = req.query || {};
    const base = BASES[t];
    if (!base || !okPath(base, p) || String(q).length > 600) {
      res.statusCode = 400;
      return res.end('permintaan tidak sah');
    }
    const u = new URL(base + p);
    new URLSearchParams(q).forEach((v, k) => u.searchParams.set(k, v));
    if (SANKA_KEY) u.searchParams.set('apikey', SANKA_KEY);

    const hdr = {
      'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Mobile Safari/537.36',
      'Accept': 'application/json,text/plain,*/*',
      'Accept-Language': 'id,en;q=0.8'
    };
    // v123: timeout 7s + cuba semula 1x (API sumber kadang lambat/tersekat)
    let r = null, body = '', lastErr = null;
    for (let i = 0; i < 2; i++) {
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), i ? 6000 : 7000);
      try {
        r = await fetch(u.href, { headers: hdr, redirect: 'follow', signal: ac.signal });
        body = await r.text();
        clearTimeout(tm);
        if (r.status < 500 && r.status !== 429) break;
      } catch (e) { clearTimeout(tm); lastErr = e; r = null; }
    }
    if (!r) { res.statusCode = 504; return res.end('API sumber terlalu lambat'); }
    res.statusCode = r.status;
    res.setHeader('Content-Type', r.headers.get('content-type') || 'application/json');
    // search/server: cache pendek; lain-lain: cache lebih lama + stale-while-revalidate supaya pantas
    const short = /^\/(server|resolve)/.test(p);
    const search = /search/.test(p);
    const long = /^\/((anime|maid)\/)?list/.test(p);
    if (r.ok && !short) res.setHeader('Cache-Control', 'public, s-maxage=' + (long ? 21600 : search ? 300 : 180) + ', stale-while-revalidate=3600, stale-if-error=86400');
    res.end(body);
  } catch (e) {
    res.statusCode = 502;
    res.end('gagal menghubungi API');
  }
};

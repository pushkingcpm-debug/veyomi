// Vercel serverless function: proxy API komik (laman komik berasingan)
// Browser -> /api/proxy -> API asal. Kunci API disimpan di server.
// v31: lebih kukuh - cuba semula 3x dengan jeda, jawapan sumber wajib JSON sah (HTML/kosong tidak di-cache),
//      kesalahan selalu dibalas JSON {err}, Content-Type dipaksa JSON, hanya GET/HEAD.
const BASES = {
  ck: 'https://www.sankavollerei.web.id/comic' // komik sahaja
};
// Boleh ditukar lewat Environment Variables di Vercel (SANKA_KEY)
const SANKA_KEY = process.env.SANKA_KEY || '';
const MAX_BODY = 6e6; // 6 MB

const guard = require('./_guard');
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Laluan mesti kekal di bawah pangkalan (tolak %2e%2e, ?, #, \\ dan array)
const okPath = (base, p) => {
  if (typeof p !== 'string' || p.length > 300 || !p.startsWith('/') || p.includes('//') || p.includes('..') || /[?#\\]/.test(p)) return false;
  try { return new URL(base + p).pathname.startsWith(new URL(base).pathname + '/'); } catch (_) { return false; }
};
const validJson = s => { if (!s || s.length < 2) return false; try { const j = JSON.parse(s); return j !== null && typeof j === 'object'; } catch (_) { return false; } };

module.exports = async (req, res) => {
  if (!guard(req, res, { name: 'px', limit: 300 })) return;
  const fail = (c, m) => {
    if (res.headersSent) return;
    res.statusCode = c;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ err: m }));
  };
  try {
    if (req.method && req.method !== 'GET' && req.method !== 'HEAD') return fail(405, 'metode tidak dibenarkan');
    const { t, p = '', q = '' } = req.query || {};
    const base = typeof t === 'string' && Object.prototype.hasOwnProperty.call(BASES, t) ? BASES[t] : null;
    if (!base || !okPath(base, p) || String(q).length > 600) return fail(400, 'permintaan tidak sah');

    const u = new URL(base + p);
    new URLSearchParams(String(q)).forEach((v, k) => { if (k.toLowerCase() !== 'apikey') u.searchParams.set(k, v); });
    if (SANKA_KEY) u.searchParams.set('apikey', SANKA_KEY);

    const hdr = {
      'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Mobile Safari/537.36',
      'Accept': 'application/json,text/plain,*/*',
      'Accept-Language': 'id,en;q=0.8'
    };
    // Bajet waktu: Vercel maxDuration 20s -> 17s; Netlify (req.budget = 9000) -> ikut bajet itu.
    const BUD = req.budget || 17000, T0 = Date.now();
    let status = 0, body = '', ok = false, lastErr = null;
    for (let i = 0; i < 3; i++) {
      const left = BUD - (Date.now() - T0);
      if (i && left < 1800) break; // tak cukup masa untuk percubaan lagi
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), Math.max(1500, Math.min(i ? 6000 : 7000, left)));
      try {
        const r = await fetch(u.href, { headers: hdr, redirect: 'follow', signal: ac.signal });
        const txt = await r.text();
        status = r.status; body = txt;
        if (txt.length > MAX_BODY) { lastErr = new Error('besar'); status = 502; body = ''; break; }
        ok = r.ok && validJson(txt);
        if (ok) break;
        // 4xx (selain 429) = kesalahan permintaan, jangan diulang
        if (r.status >= 400 && r.status < 500 && r.status !== 429) break;
      } catch (e) { lastErr = e; }
      finally { clearTimeout(tm); }
      if (i < 2) await sleep(250 * (i + 1));
    }
    if (ok) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      // search/server: cache pendek; lain-lain: cache lebih lama + stale-while-revalidate supaya pantas
      const short = /^\/(server|resolve)/.test(p);
      const search = /search/.test(p);
      const long = /^\/((anime|maid)\/)?list/.test(p);
      res.setHeader('Cache-Control', short ? 'no-store' : 'public, s-maxage=' + (long ? 21600 : search ? 300 : 180) + ', stale-while-revalidate=3600, stale-if-error=86400');
      return res.end(body);
    }
    if (!status) return fail(504, 'API sumber terlalu lambat');
    if (status >= 400 && status < 500 && status !== 429) return fail(status, 'API sumber menolak permintaan');
    return fail(502, status === 200 ? 'API sumber memberi jawapan tidak sah' : 'API sumber bermasalah');
  } catch (e) {
    fail(502, 'gagal menghubungi API');
  }
};
                             

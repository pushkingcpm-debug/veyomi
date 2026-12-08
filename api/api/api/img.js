// Vercel serverless function: proxy gambar poster dengan Referer yang betul
// supaya gambar yang disekat hotlink boleh dipaparkan.
// v136: semua hos https awam dibenarkan (CDN poster anime berubah-ubah); hos dalaman/privat disekat (SSRF).
const dns = require('dns').promises;
const net = require('net');

const isPrivate = ip => {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || a >= 224 ||
      (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
  }
  const x = ip.toLowerCase();
  return x === '::1' || x === '::' || x.startsWith('fc') || x.startsWith('fd') || x.startsWith('fe80') || x.startsWith('::ffff:');
};
const safeHost = async u => {
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
  if (u.port && !['80', '443'].includes(u.port)) return false;
  const h = u.hostname;
  if (!h || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal')) return false;
  if (net.isIP(h)) return !isPrivate(h);
  const rs = await dns.lookup(h, { all: true });
  return rs.length > 0 && rs.every(r => !isPrivate(r.address));
};

const guard = require('./_guard');
module.exports = async (req, res) => {
  if (!guard(req, res, { name: 'img', limit: 900 })) return;
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') { res.statusCode = 405; return res.end('metode tidak dibenarkan'); }
  try {
    const raw = String((req.query && req.query.u) || '');
    if (raw.length > 2000) { res.statusCode = 414; return res.end('url terlalu panjang'); }
    let u0 = raw.startsWith('//') ? 'https:' + raw : raw;
    let u;
    try { u = new URL(u0); } catch (_) { res.statusCode = 400; res.setHeader('Cache-Control', 'no-store'); return res.end('url tidak sah'); }
    const hdr = ref => {
      const h = {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Mobile Safari/537.36',
        'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8'
      };
      if (ref) h['Referer'] = ref;
      return h;
    };
    // cuba beberapa Referer: asal laman, tanpa Referer, dan halaman utama (CDN anti-hotlink berbeza-beza)
    const refs = [u.origin + '/', '', 'https://www.google.com/'];
    let r = null, type = '', buf = null, ac = null, tm = null;
    const BUD = req.budget || 12000, T0 = Date.now(); // Vercel maxDuration 15s / Netlify ~10s (budget 9000): berhenti mencuba sebelum itu
    for (const ref of refs) {
      if (Date.now() - T0 > BUD - 4000) break;
      let cu = new URL(u.href);
      r = null;
      for (let i = 0; i < 4; i++) {
        if (Date.now() - T0 > BUD - 1000) { r = null; break; }
        let safe = null;
        try { safe = await safeHost(cu); } catch (_) { safe = null; } // ralat DNS: bukan "tidak sah", cuba Referer lain
        if (safe === false) { res.statusCode = 403; res.setHeader('Cache-Control', 'no-store'); return res.end('host tidak dibenarkan'); }
        if (safe === null) { r = null; break; }
        clearTimeout(tm);
        ac = new AbortController(); tm = setTimeout(() => ac.abort(), Math.max(1000, Math.min(7000, BUD - (Date.now() - T0))));
        try { r = await fetch(cu.href, { headers: hdr(ref), redirect: 'manual', signal: ac.signal }); }
        catch (_) { r = null; break; }
        if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { cu = new URL(r.headers.get('location'), cu); continue; }
        break;
      }
      if (r && r.status === 404) break; // fail memang tiada, tidak perlu coba Referer lain
      if (!r || !r.ok) continue;
      const cl = parseInt(r.headers.get('content-length'), 10);
      if (cl > 8e6) { clearTimeout(tm); res.statusCode = 413; return res.end('terlalu besar'); }
      const parts = []; let got = 0, big = false, bad = false;
      try {
        if (r.body && r.body.getReader) {
          const rd = r.body.getReader();
          for (;;) { const { done, value } = await rd.read(); if (done) break; got += value.length; if (got > 8e6) { big = true; rd.cancel().catch(() => {}); break; } parts.push(Buffer.from(value)); }
        } else { parts.push(Buffer.from(await r.arrayBuffer())); }
      } catch (_) { bad = true; } // putus di tengah muat turun / pemasa habis
      clearTimeout(tm);
      if (big) { res.statusCode = 413; return res.end('terlalu besar'); }
      if (bad) continue;
      const b = Buffer.concat(parts);
      // kesan jenis dari isi fail jika header salah (octet-stream, text/plain, dll)
      const sig = b.subarray(0, 12);
      const sniff = sig[0] === 0xff && sig[1] === 0xd8 ? 'image/jpeg'
        : sig[0] === 0x89 && sig[1] === 0x50 ? 'image/png'
        : sig.subarray(0, 3).toString() === 'GIF' ? 'image/gif'
        : sig.subarray(0, 4).toString() === 'RIFF' && sig.subarray(8, 12).toString() === 'WEBP' ? 'image/webp'
        : sig.subarray(4, 12).toString().startsWith('ftypavif') ? 'image/avif' : '';
      const ht = (r.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      type = sniff || (ht.startsWith('image/') ? ht : '');
      if (type && b.length > 200) { buf = b; break; }
    }
    clearTimeout(tm);
    if (!buf) { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); return res.end('bukan gambar (' + (r ? r.status : 0) + ')'); }
    if (/svg/i.test(type)) { res.statusCode = 415; return res.end('SVG tidak dibenarkan'); }
    if (buf.length > 8e6) { res.statusCode = 413; return res.end('terlalu besar'); }
    res.setHeader('Content-Type', type);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');
    res.statusCode = 200;
    res.end(buf);
  } catch (e) {
    if (res.headersSent) return;
    res.statusCode = 502;
    res.setHeader('Cache-Control', 'no-store');
    res.end('gagal mengambil gambar');
  }
};

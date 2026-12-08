// Pembantu Firestore (Firebase) + sesi akun. DEV_EMAIL = email akun developer (tanda ✓ merah).
// Env: FIREBASE_SERVICE_ACCOUNT = isi fail kunci service account (JSON, atau JSON yang di-base64).
const crypto = require('crypto');
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');

const cred = (() => {
  const raw = String(process.env.FIREBASE_SERVICE_ACCOUNT || '').trim();
  if (!raw) return null;
  let j = null;
  try { j = JSON.parse(raw); } catch (_) { try { j = JSON.parse(Buffer.from(raw, 'base64').toString('utf8')); } catch (_) { return null; } }
  return j && j.client_email && j.private_key ? j : null;
})();
const on = !!cred;

let inst = null, lib = null;
const L = () => lib || (lib = require('@google-cloud/firestore'));
const fs = () => inst || (inst = new (L().Firestore)({
  projectId: cred.project_id,
  credentials: { client_email: cred.client_email, private_key: String(cred.private_key).replace(/\\n/g, '\n') },
  ignoreUndefinedProperties: true
}));
const col = n => fs().collection(n);
const FV = () => L().FieldValue;

// "sekali per kunci": true jika kunci belum ada / sudah luput, lalu dikunci selama ttl ms. (setara SET NX EX)
const once = (key, ttl) => {
  const r = col('tmp').doc(sha(key));
  return fs().runTransaction(async t => {
    const s = await t.get(r), now = Date.now();
    if (s.exists && s.data().x > now) return false;
    t.set(r, { x: now + ttl, exp: new Date(now + ttl) });
    return true;
  });
};
// pembatas kadar: true jika masih dalam had per tetingkap `win` ms. (setara INCR + EXPIRE)
const hit = (key, limit, win) => {
  const r = col('tmp').doc(sha(key));
  return fs().runTransaction(async t => {
    const s = await t.get(r), now = Date.now();
    const d = s.exists && s.data().x > now ? s.data() : { n: 0, x: now + win };
    const n = d.n + 1;
    t.set(r, { n, x: d.x, exp: new Date(d.x) });
    return n <= limit;
  });
};
const clear = key => col('tmp').doc(sha(key)).delete();

const DEV = String(process.env.DEV_EMAIL || '').trim().toLowerCase(); // tiada default: tetapkan DEV_EMAIL di Vercel
const dev = e => !!e && !!DEV && e === DEV;
// sesi disimpan dengan hash token (bukan token mentah), jadi kebocoran DB tak membocorkan sesi aktif
const who = async tk => {
  if (!/^[a-f0-9]{64}$/.test(tk || '')) return null;
  const s = await col('sessions').doc(sha(tk)).get();
  if (!s.exists) return null;
  const { e, x } = s.data();
  if (x <= Date.now()) { s.ref.delete().catch(() => {}); return null; }
  const u = await col('users').doc(sha(e)).get();
  return u.exists ? { e, n: u.data().n, v: dev(e) } : null;
};
// v31: had masa untuk panggilan Firestore (supaya tidak tergantung sampai fungsi dimatikan)
const tmo = (p, ms = 8000) => { let t; return Promise.race([Promise.resolve(p), new Promise((_, rj) => { t = setTimeout(() => rj(Object.assign(new Error('timeout'), { code: 'TIMEOUT' })), ms); })]).finally(() => clearTimeout(t)); };
module.exports = { on, fs, col, FV, sha, once, hit, clear, dev, who, tmo };

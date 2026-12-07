// Izin unduhan offline. DEFAULT: TERTUTUP. Operator wajib mengizinkan sendiri komik yang memang boleh disimpan offline.
// DL_ALLOW = daftar slug dipisah koma, atau * (hanya jika kamu punya hak/izin atas seluruh katalog). DL_MAX = batas "Unduh semua" per aksi.
const raw = String(process.env.DL_ALLOW || '').trim();
const all = raw === '*', set = new Set(raw.split(',').map(x => x.trim()).filter(Boolean));
module.exports = { all, list: all ? [] : [...set], ok: s => all || set.has(s), max: Math.min(500, parseInt(process.env.DL_MAX, 10) || 100) };

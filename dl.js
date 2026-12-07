// Konfigurasi izin unduhan (komik mana yang boleh disimpan offline).
const guard = require('./_guard'), dl = require('./_dl');
module.exports = (req, res) => {
  if (!guard(req, res, { name: 'dl', limit: 120 })) return;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.end(JSON.stringify({ all: dl.all, list: dl.list, max: dl.max }));
};

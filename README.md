# VEYOMI — Read Beyond Worlds

Website baca komik: manhwa, manhua, manga "dan komik".

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu *Add New Project* di Vercel (Framework: **Other**). Atau tarik-lepas folder ke vercel.com/new.
2. Environment Variables (opsional): `SANKA_KEY` — kunci API sankavollerei, kalau ada.
3. Deploy. Buka alamat projek, langsung masuk ke halaman utama.

## Isi
- `index.html`, `komik.js` — seluruh tampilan (halaman utama, detail, reader, genre, profil).
- `api/proxy.js` — proxy ke API komik (kunci API tetap di server). `api/img.js` — proxy gambar.
- `manifest.json`, `sw.js`, `icon-*.png` — PWA (bisa dipasang di layar utama).

## Negara per jenis
Manhwa = Korea · Manhua = China · Manga = Jepang · Komik = Indonesia.
Peta ada di `komik.js` (`const CT=`), jenis dikenali dari field `type` komik oleh `kind()`.

## Profil
Pangkat (Reader Rank) dihitung dari jumlah chapter unik yang selesai dibaca (≥96%): Panel Rookie 1–50, Page Explorer 51–150, … sampai VEYOMI Immortal 4001+. Data (riwayat, pangkat, streak) disimpan di peranti per domain.

## Catatan update
Naikkan `?v=` pada `komik.js` (sekarang v24) di `index.html` DAN `V` di `sw.js` setiap kali `komik.js` diubah.

## Peringkat di halaman utama
- **Popular Comics**: podium top-3 + senarai penuh, tab Semua / Manhwa / Manhua / Manga / Komik. Urutan mengikut endpoint `/populer` dari API.
- **Paling Banyak Dibaca**: dihitung dari riwayat baca di peranti sendiri. Ranking semua pengguna butuh server penghitung (belum ada).

## Fitur komunitas (v4)
- **Lokal (tanpa server)**: Bookmark, Riwayat Baca (tab di *Pustaka*), Lanjutkan Membaca, Suka, Notifikasi chapter baru untuk komik yang di-bookmark (dicek tiap ≤15 menit saat web dibuka).
- **Butuh server (`api/social.js` + Firestore)**: jumlah Suka global, Komentar (per komik & per chapter), ranking *Chapter Paling Banyak Dibaca* (semua pengguna).
- **Setup**: lihat bagian *Firebase (v10)* di bawah. Tanpa ini fitur server menampilkan "belum aktif", fitur lokal tetap jalan.
- Tanpa login: tiap peranti punya ID acak (`kmk:did`). Suka dibatasi 1 per peranti, komentar 1 per 20 detik; ini pembatas ringan, bukan anti-penyalahgunaan penuh.

## Akun, sinkron, misi (v6)
- `api/auth.js`: daftar/masuk (kata sandi di-hash scrypt, sesi 30 hari di Firestore), sinkron progres (riwayat, bookmark, suka, misi) antar peranti. Butuh Firestore yang sama seperti `api/social.js`.
- **Akun developer (✓ merah)**: email di env `DEV_EMAIL` (default `m.zamriamirhamza09@gmail.com`). Daftarkan email itu sendiri lewat halaman Akun SEGERA setelah deploy; siapa pun yang mendaftar duluan memegang email tsb. Kata sandi tidak ada di kode.
- Misi harian/mingguan dihitung di peranti dan ikut tersinkron; XP = 10 per chapter + bonus misi.
- Halaman: `#/komik/@akun`, `@misi`, `@notif` (Pusat Notifikasi), `@about`, `@terms`.
- Sinkron memakai gabungan (union): bookmark yang dihapus di satu peranti bisa muncul lagi dari peranti lain.

## Logo, Wrapped, Kalender, Koleksi (v7)
- Logo resmi: `logo.png` (neon VM, latar transparan) dipakai di header, loading screen, ikon PWA (`icon-*.png`).
- `#/komik/@wrapped` Veyomi Wrapped per tahun (banner di beranda saat Des–Jan) · `@kalender` kalender membaca · `@pustaka` Perpustakaan Saya (Koleksi per kategori, Riwayat, Disukai) · Milestone chapter (1, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000) dengan confetti.
- Data harian (`kmk:ac`, `kmk:wr`) mulai tercatat sejak v7; riwayat sebelumnya hanya diketahui dari "hari aktif".

## Download offline (v8)
- **Izin dulu**: unduhan **mati secara default**. Isi env `DL_ALLOW` dengan slug komik yang memang boleh disimpan offline (pisah koma), atau `*` HANYA jika kamu punya hak/izin atas seluruh katalog. `DL_MAX` = batas "Unduh semua" per aksi (default 100). Dicek di server: `api/dl.js` (config) dan `api/img.js?dl=<slug>` (menolak 403 bila tidak diizinkan).
- Fitur: ⬇ per chapter, Unduh semua, progres %, Jeda/Lanjut/Coba lagi, status Downloaded/Downloading/Failed, hapus per chapter/komik/semua, Storage Manager, baca offline. Halaman: `#/komik/@unduhan`.
- Data disimpan di IndexedDB peranti (`veyomi-dl`), tidak ikut sinkron akun. Unduhan yang sedang berjalan saat halaman ditutup menjadi "Dijeda".

## Tambahan unduhan (v9)
Semua tetapan ada di `#/komik/@unduhan` → **Tetapan Unduhan** (disimpan di peranti, `kmk:dls`).
- **Cuba semula auto**: gambar & info chapter diulang dengan backoff (0/2/3/5 kali; ralat 403/404/penyimpanan penuh tidak diulang). Chapter yang gagal karena ralat sementara dijadwalkan ulang otomatis (maks 2x) dan lanjut sendiri saat internet pulih.
- **Had serentak**: *Gambar serentak* (1–6, berlaku global untuk semua chapter) dan *Chapter serentak* (1–3).
- **Hapus auto yang lama**: tutup / >7 / 14 / 30 / 60 / 90 hari sejak terakhir dibaca atau diunduh; juga membersihkan gambar yatim. Tombol *Bersihkan sekarang* untuk manual.
- **Kualiti gambar**: Asli / Tinggi (1280px, 85%) / Sederhana (900px, 70%) / Jimat data (640px, 50%). Dimampatkan di peranti ke WebP (fallback JPEG), memakai gambar asli jika tidak lebih kecil. Hanya berlaku untuk unduhan baru.
- **Ukuran per chapter**: tampil di daftar chapter (di samping tombol ⬇), dan di halaman Unduhan (ukuran, jumlah gambar, kualiti; live saat mengunduh).

## Firebase / Firestore (v10)
Redis (Upstash) diganti **Firestore**. Kontrak API ke `komik.js` tidak berubah. Akun, sinkron, suka, komentar dan ranking kini disimpan di Firestore lewat `@google-cloud/firestore` (dipasang otomatis oleh Vercel dari `package.json`).

**Setup**
1. Firebase Console → buat projek → **Build → Firestore Database → Create database** (mode produksi).
2. **Project settings → Service accounts → Generate new private key** → unduh JSON.
3. Vercel → Settings → Environment Variables: `FIREBASE_SERVICE_ACCOUNT` = **seluruh isi** file JSON itu (satu baris; base64 juga boleh). Redeploy.
4. Firestore → **Rules**: `allow read, write: if false;` (server memakai kredensial admin yang melewati rules; klien tidak pernah membaca Firestore langsung).
5. (Disarankan) Firestore → **TTL**: tambah kebijakan TTL pada field `exp` untuk koleksi `tmp` dan `sessions` supaya dokumen sementara terhapus otomatis.

**Penting**: jangan commit file JSON kunci ke GitHub. Hanya simpan di environment variable.

**Koleksi**: `users`, `sessions` (kunci = hash token), `sync`, `likes` (+subkoleksi `by`), `cm/{id}/items` (komentar), `top` (ranking), `tmp` (pembatas kadar). ID dokumen berupa hash SHA-256.

**Catatan**
- Akun/komentar lama di Redis **tidak** otomatis pindah.
- Komentar tidak dipangkas ke 200 per chapter seperti versi Redis (hanya 50 terbaru yang dibaca), dan ranking tidak dipangkas ke 2000.
- Env lama `UPSTASH_*` / `KV_*` tidak dipakai lagi.

## v11: Gambar, Leaderboard, simpan komik terfamous
- **Gambar komik dibaiki**: URL cover dibersihkan (`//` dan `http://` → `https://`, parameter resize dibuang, lebih banyak nama field gambar). Rantai cadangan kini: asal → `/api/img` → `wsrv.nl` → huruf placeholder. Cover yang kosong diisi dari cache cover (`kmk:cv`). `api/img.js` mencoba beberapa Referer dan mengenali jenis gambar dari isi fail.
- **Leaderboard** `#/komik/@leaderboard`: tab *Pembaca* (XP global, perlu akun + Firestore), *Komik Terfamous* (global, per jenis) dan *Populer Sekarang*. Pintasan ada di Profil dan di bagian *Paling Banyak Dibaca*. Pengguna bisa menyembunyikan diri dari leaderboard.
- **Simpan komik paling famous**: daftar populer disimpan di peranti (`kmk:pop`) dan ranking global (`kmk:ctop`), jadi tetap tampil saat server/API sibuk. Server menghitung per komik di koleksi `ctop`; XP pembaca di koleksi `lb`.
- Koleksi Firestore baru: `ctop`, `lb`. Endpoint baru: `/api/social?a=lbc` dan `a=lbu`.
- Naikkan versi: `komik.js?v=10`, cache `veyomi-v9`.

## v12: Sumber kedua — Shinigami (via sankavollerei)
- Komik Shinigami memakai ID **UUID**; `UU()` di `komik.js` membedakannya dari slug sumber lama, jadi semua halaman (`#/komik/<id>`, reader, bookmark, riwayat, Wrapped, leaderboard) jalan tanpa perubahan rute. Tidak ada perubahan di `api/proxy.js` (path `/shinigami/...` lewat basis yang sama).
- Endpoint: `home`, `slider`, `latest?page`, `popular?page`, `detail/<id>`, `chapters/<id>?page` (semua halaman diambil otomatis, 24/halaman), `read/<chapter_id>`, `list`.
- Dipakai di: beranda (Sedang Populer, Popular Comics, Pilihan Editor dari `slider`, Pembaruan Terbaru), halaman Genre, pencarian, detail, reader, notifikasi chapter baru.
- Hasil dua sumber **digabung** (selang-seling, judul kembar dibuang). Jika satu sumber gagal, yang lain tetap tampil.
- **Belum diverifikasi**: parameter `page` pada `chapters/<id>`, serta `genre`, `q`/`search`/`keyword` pada `list`. Hasil pencarian & genre disaring ulang di klien (judul/genre harus cocok) supaya aman bila parameter diabaikan API.
- Deskripsi dibersihkan dari entitas HTML (`&#x20;`) dan escape markdown.
- Versi: `komik.js?v=11`, cache `veyomi-v10`.

## v16: Profil gaya KonMik (ungu)
- `#/komik/@profil` didesain ulang: banner + avatar bertumpuk, chip streak & XP, level (Lv.N), bar progres pangkat dengan % dan sisa chapter menuju pangkat berikut, kartu Bergabung / Umur Akun, Statistik.
- **Kelola Profil**: avatar & banner dari **galeri** atau **URL**. Banner GIF disokong (GIF dari galeri disimpan apa adanya: maks 1.5 MB banner, 0.5 MB avatar; GIF lebih besar guna URL). Gambar biasa dikecilkan otomatis.
- Disimpan di peranti (`kmk:pf`, `kmk:since`), tidak ikut sinkron akun.
- Versi: `komik.js?v=15`, cache `veyomi-v14`.

## Sumber Maid (v22)
Sumber komik ketiga (selain API utama & Shinigami), lewat `/api/proxy` → `/comic/maid/...`.
- Id dalam app diawali `md_` (contoh `md_onii-chan-wa-oshimai`) supaya tidak bentrok dengan slug sumber lain.
- Dipakai: `/latest` (terbaru, fallback `/api`), `/search?title=`, `/genres/{slug}?page=`, `/manga/{slug}` (detail + chapter), `/chapter/{slug}` (gambar). `/list` & `/genres` belum dipakai UI.
- Cover hanya ada di `/search`; kartu tanpa cover dicari otomatis lewat `/search` (hanya yang terlihat di layar) lalu disimpan di peranti.
- Jenis (Manhwa/Manga/...) baru diketahui setelah detail dibuka.
- Genre Shota/Shotacon sengaja tidak ditampilkan dan detail komik bergenre itu diblokir. Smut/Adult/Mature/Ecchi/Harem/Gore memakai konfirmasi 18+.

## Sumber Mangakita (v23)
- Sumber keempat selain komik, Shinigami dan Maid. Id dalam app = `mk_<slug>`. Lewat `/api/proxy` ke `/comic/mangakita/...` (data dari natsu.one).
- Dipakai: `/home` (populer), `/list?order=update&page=N` (pembaruan terbaru), `/search/<kata>` (pencarian), `/detail/<slug>`, `/chapter/<slug>%2F<chapter-slug>`.
- Kode ada di `komik.js` (blok `v23`: `mkJ`, `mkNorm`, `mkItems`, `mkDetail`, `mkChapter`). Chapter ganda dibuang, gambar pertama chapter (sampul situs) dibuang.
- Belum dipakai: genre (endpoint daftar komik per genre belum diketahui), `/projects`, `/rekomendasi`.

## Sumber Kiryuu (v24)
- Sumber kelima. Id dalam app = `ky_<slug>`. Lewat `/api/proxy` ke `/comic/kiryuu/...`.
- Dipakai: `/home` (trending untuk Populer, latestUpdates untuk Pembaruan, halaman 1 saja), `/search/<kata>`, `/manga/<slug>`, `/chapter/<komik>-<chapter>`.
- Kode di `komik.js` (blok `v24`: `kyJ`, `kyNorm`, `kyItems`, `kyDetail`, `kyChapter`). Novel (`(Novel)`) dibuang. Cover di detail diambil dari daftar karena API memberi logo situs.
- Endpoint chapter dicoba `<komik>-chapter-N` lalu `<komik>-chapter-N.<id>`.
- Belum dipakai: daftar `seriesList` (URL endpoint-nya belum diketahui), genre.

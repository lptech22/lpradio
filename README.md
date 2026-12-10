# LP Radio v1.2.0

Radio FM internet untuk Indonesia dalam satu halaman, bisa dipasang sebagai aplikasi di HP.

## Fitur

- Dial FM 87,5 sampai 108 MHz. Frekuensi dibaca dari nama stasiun, misalnya "Prambors FM 102.2".
- Stasiun tanpa frekuensi tetap tampil di daftar dan bisa diputar dengan mengetuknya.
- Filter: Semua, Favorit, Populer, Ada MHz, Tanpa MHz, Manual, dan genre. Kolom cari bisa dipakai bersama filter.
- Timer tidur 1 sampai 720 menit, volume turun pelan 30 detik sebelum mati.
- Notifikasi media Chrome dengan tombol previous, play/pause, next, dan stop.
- PWA: kartu pasang aplikasi, halaman tetap terbuka saat offline (stream tetap butuh internet).
- Panel admin di `/admin`: tambah saluran manual, import CSV, dan unduh template CSV.

## Struktur

```
index.html          halaman radio
admin.html          panel admin (login dulu)
style.css           tampilan
sw.js               service worker (cache halaman)
manifest.webmanifest  data aplikasi PWA
img/                favicon dan ikon
functions/api/[[path]].js  API Cloudflare (baca saluran dari D1, login admin, tulis saluran)
schema.sql          pembuat tabel dan data awal D1
README.md
CHANGELOG.md
PROJECT.md
```

## Deploy (Cloudflare Pages)

1. Dorong isi folder ini ke repo `lptech22/lpradio` di GitHub.
2. Cloudflare, Workers & Pages, Create, Pages, Connect to Git, pilih `lpradio`.
3. Framework preset: None. Build command: kosongkan. Build output directory: `/` (atau kosongkan).
4. Deploy. Alamat awal: `lpradio.pages.dev` (atau sesuai nama proyek).

Setelah update, pasang ulang aplikasi di HP agar service worker baru aktif.

## Database saluran (Cloudflare D1)

Stasiun manual disimpan di D1 dan dibaca lewat `GET /api/stasiun`. Pengaturan pertama kali:

1. Cloudflare, Storage & Databases, D1, buat database (misalnya `lpradio-db`).
2. Buka Console database itu. Tempel isi `schema.sql` dan jalankan. Setelah itu cek dengan `SELECT COUNT(*) AS total FROM stasiun;` (hasil harus 9 pada data awal).
3. Proyek Pages, Settings, Bindings, tambah D1 dengan nama variabel `DB`, pilih database tadi.
4. Deploy ulang proyek Pages.

Cek: buka `/api/stasiun`, harus muncul daftar saluran dalam format JSON.

Aturan data: `url` harus berawalan `https://`. Selama `url` kosong, stasiun tampil di daftar tapi belum bisa diputar. Nama stasiun tidak boleh kembar (huruf besar/kecil diabaikan).

## Panel admin

1. Di Pages, Settings, Variables and Secrets, tambahkan dua **Secret**:
   - `ADMIN_EMAIL`: alamat email admin
   - `ADMIN_PASSWORD`: password admin
2. Deploy ulang proyek Pages.
3. Buka `/admin` dan masuk dengan email dan password tadi.

Password hanya disimpan di Secret Pages, jangan pernah ditulis di repo atau di chat.

Import CSV memakai kolom `nama,kota,frekuensi,url,aktif`. Unduh template dari halaman admin. Nama yang sudah ada akan dilewati, dan maksimal 500 baris per import.

## Popup donasi

- Matikan untuk satu perangkat: buka sekali `/?nodonasi`. Aktifkan lagi dengan `/?nodonasi=0`.
- Matikan untuk semua pengguna: ubah `var SHOW_DONASI=true;` menjadi `false` di `index.html`.

## Batasan

- Stream `http://` tidak bisa diputar dari halaman https (diblokir browser).
- Bunyi notifikasi berasal dari Chrome dan mengikuti pengaturan Chrome di HP.
- Data stasiun berasal dari radio-browser.info dan database D1.
- Saluran belum bisa dihapus atau dinonaktifkan dari panel admin. Itu rencana berikutnya.

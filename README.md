# LP Radio v1.3.0

Radio FM internet untuk Indonesia dalam satu halaman, bisa dipasang sebagai aplikasi di HP.

## Fitur

- Dial FM 87,5 sampai 108 MHz. Frekuensi dibaca dari nama stasiun, misalnya "Prambors FM 102.2".
- Stasiun tanpa frekuensi tetap tampil di daftar dan bisa diputar dengan mengetuknya.
- Filter: Semua, Favorit, Populer, Ada MHz, Tanpa MHz, Manual, dan genre. Kolom cari bisa dipakai bersama filter.
- Timer tidur 1 sampai 720 menit, volume turun pelan 30 detik sebelum mati.
- Notifikasi media Chrome dengan tombol previous, play/pause, next, dan stop.
- PWA: kartu pasang aplikasi, halaman tetap terbuka saat offline (stream tetap butuh internet).
- Tambah saluran tanpa login lewat tombol **+ Tambah**. Saluran langsung tampil untuk semua orang.
- Hapus saluran sendiri lewat tombol ✕ di daftar. Hanya saluran yang ditambahkan dari perangkat itu yang bisa dihapus.
- Batas 15 saluran per perangkat dan 5 tambah per IP per jam. Batas per perangkat bisa diubah admin.
- Panel admin di `/admin`: tambah saluran, edit, aktifkan atau nonaktifkan (toggle), hapus, import CSV, dan unduh template CSV. Daftar dibagi menjadi **Dari admin** dan **Dari pengguna** (dikelompokkan per perangkat). Tampilan liquid glass dengan mode terang dan gelap.

## Struktur

```
index.html          halaman radio
admin.html          panel admin (login dulu)
style.css           tampilan halaman radio
sw.js               service worker (cache halaman)
manifest.webmanifest  data aplikasi PWA
img/                favicon dan ikon
functions/api/[[path]].js  API Cloudflare (baca, tambah publik, hapus milik sendiri, login admin, ubah dan hapus saluran)
schema.sql          pembuat tabel dan data awal D1 (instalasi baru)
migrasi/v1.3.0.sql  migrasi D1 untuk database yang sudah berjalan
README.md
CHANGELOG.md
PROJECT.md
```

## Migrasi ke v1.3.0

Untuk database yang sudah berjalan (v1.1.0 atau v1.2.0):

1. Buka Console D1, tempel isi `migrasi/v1.3.0.sql`, dan jalankan **sekali**. Jangan dijalankan dua kali.
2. Deploy ulang proyek Pages.
3. Pasang ulang aplikasi di HP agar service worker baru aktif.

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

Batas per perangkat diatur di bagian **Batas pengguna** pada panel admin (default 15).

Daftar dibagi menjadi **Dari admin** dan **Dari pengguna**. Di bagian pengguna, setiap saluran menampilkan kode perangkatnya, supaya mudah melihat siapa yang banyak menambah.

## Turnstile (opsional)

Untuk mencegah bot menambah saluran, aktifkan Cloudflare Turnstile:

1. Buat widget Turnstile di dashboard Cloudflare, lalu salin **site key** dan **secret key**.
2. Di Pages, Settings, Variables and Secrets, tambahkan Secret `TURNSTILE_SECRET`, lalu deploy ulang.
3. Di `index.html`, isi `var TURNSTILE_SITEKEY='...';` dengan site key tadi, lalu deploy ulang.

Tanpa keduanya, verifikasi dilewati dan hanya batas per IP yang berlaku.

Di daftar saluran, toggle mengatur aktif atau nonaktif. Saluran nonaktif tidak tampil di halaman radio. Tombol pensil untuk edit, tombol tong sampah untuk hapus (permanen, ada konfirmasi).

Import CSV memakai kolom `nama,kota,frekuensi,url,aktif`. Unduh template dari halaman admin. Nama yang sudah ada akan dilewati, dan maksimal 500 baris per import.

Tombol bulat di pojok kanan atas mengganti mode terang dan gelap. Pilihannya tersimpan di perangkat.

## Popup donasi

- Matikan untuk satu perangkat: buka sekali `/?nodonasi`. Aktifkan lagi dengan `/?nodonasi=0`.
- Matikan untuk semua pengguna: ubah `var SHOW_DONASI=true;` menjadi `false` di `index.html`.

## Batasan

- Stream `http://` tidak bisa diputar dari halaman https (diblokir browser).
- Bunyi notifikasi berasal dari Chrome dan mengikuti pengaturan Chrome di HP.
- Data stasiun berasal dari radio-browser.info dan database D1.
- Perubahan aktif atau nonaktif bisa terlihat di halaman radio sampai sekitar 30 detik kemudian, karena cache API.
- Token perangkat disimpan di localStorage. Jika data browser dihapus atau pindah HP, saluran yang ditambahkan dari perangkat lama tidak bisa dihapus lagi. Admin tetap bisa menghapusnya.
- Saluran dari pengguna tidak dimoderasi sebelum tampil. Admin perlu memeriksa daftar **Dari pengguna** secara berkala.

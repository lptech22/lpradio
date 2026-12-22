# Changelog

## v1.3.0

- Tambah saluran tanpa login lewat tombol **+ Tambah**. Saluran langsung tampil untuk semua pengguna.
- Pengguna hanya bisa menghapus saluran yang ditambahkan dari perangkatnya (`DELETE /api/stasiun/:id` dengan header `X-Pemilik`).
- Batas 15 saluran per perangkat (bisa diubah admin di panel) dan 5 tambah per IP per jam. Verifikasi Turnstile opsional.
- Panel admin: daftar dibagi menjadi Dari admin dan Dari pengguna, dengan kode perangkat untuk saluran pengguna.
- Tabel baru `pengaturan` dan `batas_ip`, kolom baru `stasiun.pemilik`. Jalankan `migrasi/v1.3.0.sql` sekali.
- `kota` dibatasi 60 karakter, untuk admin dan publik.
- Service worker cache diganti ke `lpradio-v1.3.0`.

## v1.1.0

- Stasiun manual sekarang disimpan di database Cloudflare D1, bukan lagi `daftar-saluran.json` (file dihapus).
- API baca saluran: `GET /api/stasiun` (hanya saluran aktif).
- `schema.sql` membuat tabel `stasiun` dan mengisi 9 stasiun awal (aman dijalankan ulang).
- Pesan "link belum diisi" tidak lagi menyebut file JSON.

## v1.0.0

Rilis awal LP Radio.

- Radio FM internet Indonesia dalam satu halaman dengan dial 87,5 sampai 108 MHz.
- Daftar stasiun dari radio-browser.info, dengan filter, pencarian, dan favorit.
- Stasiun manual dari `daftar-saluran.json` (diganti database di v1.1.0).
- Timer tidur dengan fade volume 30 detik terakhir.
- Notifikasi media Chrome dengan tombol previous, play/pause, next, dan stop.
- PWA: bisa dipasang di HP, halaman tersimpan untuk offline.
- Hosting di Cloudflare Pages, kode di repo `lptech22/lpradio`.

# Changelog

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

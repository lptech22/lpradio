# LP Radio

Radio FM internet Indonesia dalam satu halaman, bisa dipasang sebagai aplikasi (PWA).
Repo: lptech22/lpradio. Versi: v1.2.0.

## Stack
- Cloudflare Pages (hosting dan Functions)
- Cloudflare D1: database `lpradio-db`, binding `DB`
- radio-browser.info (daftar stasiun otomatis)
- HTML, CSS, JavaScript statis, service worker sederhana

## Keputusan terkunci
- Stasiun manual disimpan di D1, bukan JSON (sejak v1.1.0)
- API publik hanya `GET /api/stasiun`, dan hanya saluran dengan `aktif = 1`
- Panel admin di `/admin` (file `admin.html`), dilindungi login di server
- Login admin memakai Secret Pages `ADMIN_EMAIL` dan `ADMIN_PASSWORD`, tidak ada di kode
- Sesi admin berupa cookie HttpOnly, berlaku 8 jam
- Import CSV melewati nama yang sudah ada, tidak menimpanya
- Stasiun tanpa `url` tampil di daftar tapi belum bisa diputar
- Nama stasiun unik, huruf besar/kecil diabaikan
- Stream `http://` tidak bisa diputar dari halaman https

## Status fitur
- Daftar stasiun manual dari D1: teruji
- Halaman utama dan pemasangan PWA: teruji (tahap 0)
- Login admin, tambah manual, import CSV, template CSV: teruji (tahap 1)
- Dial FM 87,5 sampai 108 MHz: jalan (belum diuji ulang di v1.2.0)
- Filter, pencarian, favorit: jalan (belum diuji ulang di v1.2.0)
- Timer tidur: jalan (belum diuji ulang di v1.2.0)
- Notifikasi media Chrome: jalan (belum diuji ulang di v1.2.0)
- Hapus atau nonaktifkan saluran dari panel admin: belum ada, rencana

## Tahap
- Tahap 0, setup D1, API, binding, dan uji halaman: lolos
- Tahap 1, panel admin v1.2.0: lolos
- Tahap berikutnya: belum disepakati

## Masalah terbuka
- Data uji `Test FM` mungkin masih ada di D1 dari checklist. Hapus dengan `DELETE FROM stasiun WHERE nama = 'Test FM';`
- `schema.sql` berisi blok duplikat, dan README menyebut "3 perintah". Rapikan nanti.
- 4 stasiun masih belum punya `url`: CBS FM Tuban, Pradya Suara FM, SI FM, Nuansa FM Bojonegoro.
- File API harus berada di `functions/api/[[path]].js` (di HP sempat tersimpan sebagai `__path__.js`).
- Password admin hanya ada di Secret Pages. Jangan pernah ditulis di repo atau di chat.
- Pastikan `.gitignore` tidak memuat berkas rahasia. Saat ini tidak ada rahasia di repo.

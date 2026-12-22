-- migrasi/v1.3.0.sql - LP Radio v1.3.0
-- Jalankan SEKALI di D1 Console pada database yang sudah ada (dari v1.1.0 atau v1.2.0).
-- Jangan dijalankan dua kali: ALTER TABLE akan gagal karena kolom sudah ada.
-- Instalasi baru cukup pakai schema.sql.

ALTER TABLE stasiun ADD COLUMN pemilik TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_stasiun_pemilik ON stasiun (pemilik);

CREATE TABLE IF NOT EXISTS pengaturan (
  kunci TEXT PRIMARY KEY,
  nilai TEXT NOT NULL
);
INSERT OR IGNORE INTO pengaturan (kunci, nilai) VALUES ('batas_per_pengguna', '15');

CREATE TABLE IF NOT EXISTS batas_ip (
  hash   TEXT NOT NULL,
  jam    TEXT NOT NULL,
  jumlah INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (hash, jam)
);

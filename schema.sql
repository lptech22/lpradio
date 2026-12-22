-- schema.sql - LP Radio v1.3.0
-- Jalankan sekali di D1 Console. Aman dijalankan ulang (tidak menggandakan data).

CREATE TABLE IF NOT EXISTS stasiun (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  nama      TEXT NOT NULL,
  kota      TEXT NOT NULL DEFAULT '',
  frekuensi REAL,
  url       TEXT NOT NULL DEFAULT '',
  aktif     INTEGER NOT NULL DEFAULT 1,
  pemilik   TEXT NOT NULL DEFAULT '',
  dibuat    TEXT NOT NULL DEFAULT (datetime('now')),
  diubah    TEXT NOT NULL DEFAULT (datetime('now'))
);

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

CREATE UNIQUE INDEX IF NOT EXISTS idx_stasiun_nama ON stasiun (nama COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_stasiun_pemilik ON stasiun (pemilik);

INSERT OR IGNORE INTO stasiun (nama, kota, frekuensi, url) VALUES
  ('RRI Pro 1 Tuban', 'Tuban', 87.9, 'https://stream-node1.rri.co.id/streaming/41/9141/rritubanpro1.mp3'),
  ('CBS FM Tuban', 'Tuban', 90.8, ''),
  ('Pradya Suara FM', 'Tuban', 94.6, ''),
  ('SI FM', 'Tuban', 101.3, ''),
  ('Radio Istana', 'Bojonegoro', 95.0, 'https://ssg.streamingmurah.com:8150/;'),
  ('Nuansa FM Bojonegoro', 'Bojonegoro', 104.3, ''),
  ('Kotafm Bojonegoro', 'Bojonegoro', 89.1, 'https://svara-stream.radioddns.net/bojonegoro_kotafm_'),
  ('Radio Bass FM', 'Bojonegoro', 96.6, 'https://svara-stream.radioddns.net/bojonegoro_bassfm_'),
  ('Radio Madani FM', 'Bojonegoro', 102.5, 'https://stream.zeno.fm/fywqozgacksuv');


CREATE TABLE IF NOT EXISTS stasiun (id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, kota TEXT NOT NULL DEFAULT '', frekuensi REAL, url TEXT NOT NULL DEFAULT '', aktif INTEGER NOT NULL DEFAULT 1, dibuat TEXT NOT NULL DEFAULT (datetime('now')), diubah TEXT NOT NULL DEFAULT (datetime('now')));
CREATE UNIQUE INDEX IF NOT EXISTS idx_stasiun_nama ON stasiun (nama COLLATE NOCASE);
INSERT OR IGNORE INTO stasiun (nama, kota, frekuensi, url) VALUES ('RRI Pro 1 Tuban', 'Tuban', 87.9, 'https://stream-node1.rri.co.id/streaming/41/9141/rritubanpro1.mp3'), ('CBS FM Tuban', 'Tuban', 90.8, ''), ('Pradya Suara FM', 'Tuban', 94.6, ''), ('SI FM', 'Tuban', 101.3, ''), ('Radio Istana', 'Bojonegoro', 95.0, 'https://ssg.streamingmurah.com:8150/;'), ('Nuansa FM Bojonegoro', 'Bojonegoro', 104.3, ''), ('Kotafm Bojonegoro', 'Bojonegoro', 89.1, 'https://svara-stream.radioddns.net/bojonegoro_kotafm_'), ('Radio Bass FM', 'Bojonegoro', 96.6, 'https://svara-stream.radioddns.net/bojonegoro_bassfm_'), ('Radio Madani FM', 'Bojonegoro', 102.5, 'https://stream.zeno.fm/fywqozgacksuv');

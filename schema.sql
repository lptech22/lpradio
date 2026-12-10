-- schema.sql - LP Radio v1.1.0
-- Jalankan sekali di D1 Console. Aman dijalankan ulang (tidak menggandakan data).

CREATE TABLE IF NOT EXISTS stasiun (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  nama      TEXT NOT NULL,
  kota      TEXT NOT NULL DEFAULT '',
  frekuensi REAL,
  url       TEXT NOT NULL DEFAULT '',
  aktif     INTEGER NOT NULL DEFAULT 1,
  dibuat    TEXT NOT NULL DEFAULT (datetime('now')),
  diubah    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_stasiun_nama ON stasiun (nama COLLATE NOCASE);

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

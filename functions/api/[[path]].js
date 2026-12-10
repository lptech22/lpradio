// functions/api/[[path]].js - LP Radio v1.2.0 (tahap 2a)
// Menangani semua alamat /api/*. Butuh binding D1 bernama DB.
// Secret Pages untuk admin: ADMIN_EMAIL dan ADMIN_PASSWORD.

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8' };
const COOKIE = 'lpradio_admin';
const SESI_DETIK = 8 * 60 * 60;

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...extra } });
}

async function bacaBody(request) {
  try { return await request.json(); } catch (e) { return {}; }
}

// Pembanding yang selalu memeriksa seluruh teks
function sama(a, b) {
  if (a.length !== b.length) return false;
  let beda = 0;
  for (let i = 0; i < a.length; i++) beda |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return beda === 0;
}

// Tanda tangan HMAC untuk cookie sesi, kuncinya ADMIN_PASSWORD
async function tanda(secret, exp) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const buf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('admin:' + exp));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sesiValid(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const cookie = request.headers.get('Cookie') || '';
  const m = cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  const now = Math.floor(Date.now() / 1000);
  if (!exp || !sig || Number(exp) < now) return false;
  return sama(sig, await tanda(env.ADMIN_PASSWORD, Number(exp)));
}

async function login(request, env) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    return json({ error: 'Secret ADMIN_EMAIL atau ADMIN_PASSWORD belum diisi' }, 503);
  }
  const body = await bacaBody(request);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const benar = sama(email, env.ADMIN_EMAIL.trim().toLowerCase()) && sama(password, env.ADMIN_PASSWORD);
  if (!benar) return json({ error: 'Email atau password salah' }, 401);

  const exp = Math.floor(Date.now() / 1000) + SESI_DETIK;
  const sig = await tanda(env.ADMIN_PASSWORD, exp);
  const cookie = `${COOKIE}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESI_DETIK}`;
  return json({ ok: true }, 200, { 'Set-Cookie': cookie });
}

// Validasi satu saluran, dipakai untuk form manual, import CSV, dan edit
function validasi(s) {
  const nama = String(s.nama ?? '').trim();
  const kota = String(s.kota ?? '').trim();
  const url = String(s.url ?? '').trim();
  const frekRaw = String(s.frekuensi ?? '').trim().replace(',', '.');
  const aktifRaw = String(s.aktif ?? '1').trim().toLowerCase();
  const aktif = ['0', 'false', 'tidak', 'no'].includes(aktifRaw) ? 0 : 1;

  if (!nama) return { error: 'Nama wajib diisi' };
  if (nama.length > 100) return { error: 'Nama maksimal 100 karakter' };

  let frekuensi = null;
  if (frekRaw !== '') {
    frekuensi = Number(frekRaw);
    if (!Number.isFinite(frekuensi) || frekuensi < 87.5 || frekuensi > 108) {
      return { error: 'Frekuensi harus antara 87,5 dan 108' };
    }
  }
  if (url && !url.startsWith('https://')) return { error: 'URL harus diawali https://' };

  return { data: { nama, kota, frekuensi, url, aktif } };
}

async function daftarStasiun(env) {
  const { results } = await env.DB
    .prepare('SELECT nama, kota, frekuensi, url FROM stasiun WHERE aktif = 1 ORDER BY id')
    .all();
  return json({ stasiun: results || [] }, 200, { 'Cache-Control': 'public, max-age=30' });
}

async function semuaStasiun(env) {
  const { results } = await env.DB
    .prepare('SELECT id, nama, kota, frekuensi, url, aktif FROM stasiun ORDER BY id')
    .all();
  return json({ stasiun: results || [] });
}

async function tambahStasiun(request, env) {
  const v = validasi(await bacaBody(request));
  if (v.error) return json({ error: v.error }, 400);
  const d = v.data;
  try {
    await env.DB
      .prepare('INSERT INTO stasiun (nama, kota, frekuensi, url, aktif) VALUES (?, ?, ?, ?, ?)')
      .bind(d.nama, d.kota, d.frekuensi, d.url, d.aktif)
      .run();
  } catch (e) {
    if (String(e.message || e).includes('UNIQUE')) return json({ error: 'Nama sudah ada' }, 409);
    throw e;
  }
  return json({ ok: true });
}

async function ubahStasiun(request, env, id) {
  const v = validasi(await bacaBody(request));
  if (v.error) return json({ error: v.error }, 400);
  const d = v.data;
  try {
    const r = await env.DB
      .prepare("UPDATE stasiun SET nama = ?, kota = ?, frekuensi = ?, url = ?, aktif = ?, diubah = datetime('now') WHERE id = ?")
      .bind(d.nama, d.kota, d.frekuensi, d.url, d.aktif, id)
      .run();
    if (r.meta && r.meta.changes === 0) return json({ error: 'Saluran tidak ditemukan' }, 404);
  } catch (e) {
    if (String(e.message || e).includes('UNIQUE')) return json({ error: 'Nama sudah ada' }, 409);
    throw e;
  }
  return json({ ok: true });
}

async function hapusStasiun(env, id) {
  const r = await env.DB.prepare('DELETE FROM stasiun WHERE id = ?').bind(id).run();
  if (r.meta && r.meta.changes === 0) return json({ error: 'Saluran tidak ditemukan' }, 404);
  return json({ ok: true });
}

async function importStasiun(request, env) {
  const body = await bacaBody(request);
  if (!Array.isArray(body.rows)) return json({ error: 'Format data tidak sesuai' }, 400);
  if (body.rows.length > 500) return json({ error: 'Maksimal 500 baris per import' }, 400);

  let ditambah = 0;
  let dilewati = 0;
  const gagal = [];
  for (let i = 0; i < body.rows.length; i++) {
    const v = validasi(body.rows[i] || {});
    if (v.error) { gagal.push({ baris: i + 1, error: v.error }); continue; }
    const d = v.data;
    const r = await env.DB
      .prepare('INSERT OR IGNORE INTO stasiun (nama, kota, frekuensi, url, aktif) VALUES (?, ?, ?, ?, ?)')
      .bind(d.nama, d.kota, d.frekuensi, d.url, d.aktif)
      .run();
    if (r.meta && r.meta.changes === 0) dilewati++;
    else ditambah++;
  }
  return json({ ditambah, dilewati, gagal });
}

export async function onRequest({ request, env }) {
  const path = new URL(request.url).pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');
  const method = request.method;

  if (!env.DB) return json({ error: 'Database belum tersambung (binding DB)' }, 503);

  try {
    if (path === 'stasiun') {
      if (method === 'GET') return await daftarStasiun(env);
      return json({ error: 'Metode tidak didukung' }, 405);
    }

    if (path === 'admin/login' && method === 'POST') return await login(request, env);

    if (path === 'admin/logout' && method === 'POST') {
      return json({ ok: true }, 200, {
        'Set-Cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`,
      });
    }

    if (path.startsWith('admin/')) {
      if (!(await sesiValid(request, env))) return json({ error: 'Belum login' }, 401);

      const satu = path.match(/^admin\/stasiun\/(\d+)$/);
      if (satu) {
        const id = Number(satu[1]);
        if (method === 'PUT') return await ubahStasiun(request, env, id);
        if (method === 'DELETE') return await hapusStasiun(env, id);
        return json({ error: 'Metode tidak didukung' }, 405);
      }

      if (path === 'admin/stasiun' && method === 'GET') return await semuaStasiun(env);
      if (path === 'admin/stasiun' && method === 'POST') return await tambahStasiun(request, env);
      if (path === 'admin/import' && method === 'POST') return await importStasiun(request, env);
      return json({ error: 'Tidak ditemukan' }, 404);
    }

    return json({ error: 'Tidak ditemukan' }, 404);
  } catch (e) {
    return json({ error: 'Kesalahan server' }, 500);
  }
}

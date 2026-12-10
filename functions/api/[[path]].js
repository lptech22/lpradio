// functions/api/[[path]].js - LP Radio v1.1.0
// Menangani semua alamat /api/*. Butuh binding D1 bernama DB.

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8' };

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...extra } });
}

// GET /api/stasiun: daftar saluran aktif, bentuknya sama dengan daftar-saluran.json lama
async function daftarStasiun(env) {
  const { results } = await env.DB
    .prepare('SELECT nama, kota, frekuensi, url FROM stasiun WHERE aktif = 1 ORDER BY id')
    .all();
  return json({ stasiun: results || [] }, 200, { 'Cache-Control': 'public, max-age=30' });
}

export async function onRequest({ request, env }) {
  const path = new URL(request.url).pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');

  if (!env.DB) return json({ error: 'Database belum tersambung (binding DB)' }, 503);
  if (request.method !== 'GET') return json({ error: 'Metode tidak didukung' }, 405);

  try {
    if (path === 'stasiun') return await daftarStasiun(env);
    return json({ error: 'Tidak ditemukan' }, 404);
  } catch (e) {
    return json({ error: 'Kesalahan server' }, 500);
  }
}

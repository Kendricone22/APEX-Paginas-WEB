// Una vez al día toca la base de datos, para que el plan gratis no la ponga a dormir si pasa una semana sin visitas.
export async function GET() {
  const url = process.env.SUPABASE_URL, llave = process.env.SUPABASE_SECRET_KEY; if (!url || !llave) return new Response(null, { status: 204 });
  try { const r = await fetch(url.replace(/\/+$/, '') + '/rest/v1/visitas?select=id&limit=1', { headers: { apikey: llave, ...(llave.startsWith('sb_') ? {} : { authorization: 'Bearer ' + llave }) }, signal: AbortSignal.timeout(8000) }); await r.arrayBuffer(); if (!r.ok) console.error('latido', r.status); } catch (e) { console.error('latido', e.name); }
  return new Response(null, { status: 204 });
}

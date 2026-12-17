// Recibe la medición de la página y la guarda en Supabase. Es la única puerta de escritura.
// La ciudad la calcula Vercel y llega ya como texto. La dirección IP no se lee ni se guarda.
const TIPOS = new Set(['area', 'prueba', 'boton', 'pregunta', 'formulario', 'proyecto', 'whatsapp', 'necesidad', 'sector', 'experiencia', 'regreso']), EQUIPOS = new Set(['iphone', 'android', 'tablet', 'computador']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, ROBOT = /(?<!cu)bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp\/|telegram|curl|wget|python|node-fetch|monitor/i;
const ent = (v, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0; };
const txt = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n) : '';
const etiqueta = (v, n) => txt(v, n).toLowerCase().replace(/[^a-z0-9._-]/g, '');

export function limpia(d, h) {
  if (!d || typeof d !== 'object' || !UUID.test(d.id) || !EQUIPOS.has(d.dispositivo)) return null;
  let ciudad = h.get('x-vercel-ip-city') || ''; try { ciudad = decodeURIComponent(ciudad); } catch { }
  const tiempos = {}; for (let i = 0; i < 10; i++) { const s = Number(d.tiempos?.[i]); if (s > 0) tiempos[i] = Math.min(86400, Math.round(s * 2) / 2); }
  return {
    id: d.id.toLowerCase(), numero: Math.max(1, ent(d.numero, 1e5)), previa: /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d.previa) && !Number.isNaN(Date.parse(d.previa)) ? d.previa : null,
    dispositivo: d.dispositivo, equipo: txt(d.equipo, 30), sistema: txt(d.sistema, 20), navegador: txt(d.navegador, 30), ancho: ent(d.ancho, 20000),
    ciudad: txt(ciudad, 80), pais: txt(h.get('x-vercel-ip-country'), 2).toUpperCase(), origen: etiqueta(d.origen, 30) || 'directo', campana: etiqueta(d.campana, 60), pieza: etiqueta(d.pieza, 60),
    segundos: ent(d.segundos, 86400), bajada: ent(d.bajada, 100), seccion: ent(d.seccion, 9), completa: d.completa === true, tiempos,
    eventos: (Array.isArray(d.eventos) ? d.eventos : []).slice(0, 40).filter(e => e && TIPOS.has(e.tipo)).map(e => ({ tipo: e.tipo, valor: e.tipo === 'formulario' ? '' : txt(e.valor, 60), hace: ent(e.hace, 3600) }))
  };
}

export async function POST(req) {
  const listo = () => new Response(null, { status: 204 });          // siempre responde lo mismo: no da pistas a nadie
  try {
    const url = process.env.SUPABASE_URL, llave = process.env.SUPABASE_SECRET_KEY, h = req.headers; if (!url || !llave) return listo();
    const origen = h.get('origin'); if (origen && new URL(origen).host !== h.get('host')) return listo(); if (ROBOT.test(h.get('user-agent') || 'bot')) return listo();
    const t = await req.text(); if (t.length > 12000) return listo(); const v = limpia(JSON.parse(t), h); if (!v) return listo();
    const r = await fetch(url.replace(/\/+$/, '') + '/rest/v1/rpc/medir', { method: 'POST', headers: { apikey: llave, 'content-type': 'application/json', ...(llave.startsWith('sb_') ? {} : { authorization: 'Bearer ' + llave }) }, body: JSON.stringify({ v }), signal: AbortSignal.timeout(6000) });
    if (!r.ok) console.error('medir', r.status, (await r.text()).slice(0, 200));
  } catch (e) { console.error('medir', e.name); }
  return listo();
}

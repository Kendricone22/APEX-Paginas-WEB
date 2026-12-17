/* Medición anónima de la página: de dónde llega cada visita, en qué equipo, qué partes mira y qué toca.
   No envía nombres, ni direcciones IP, ni lo que se marca o se escribe en el formulario.
   Para saber si alguien vuelve, su navegador recuerda cuántas veces entró y el último día. Ningún código lo identifica.
   Funciona igual en Pulpa y Niebla (<body data-experiencia>): ahí cuenta que se abrió y que se usó, dentro de la misma visita.
   Tocar WhatsApp es un clic: no dice si el mensaje se envió.
   Si algo falla aquí, la página sigue igual. */
(() => {
  const L = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) { return null; } };
  const S = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (_) { return null; } };
  if (L('apex_no_contar') === '1' || navigator.webdriver || !location.protocol.startsWith('http')) return;

  /* ---- equipo ---- */
  const ua = navigator.userAgent, hay = r => r.test(ua), toca = navigator.maxTouchPoints > 1;
  const ipad = hay(/iPad/) || (hay(/Macintosh/) && toca), iphone = hay(/iPhone|iPod/), android = hay(/Android/), tabletA = android && !hay(/Mobile/);
  const app = hay(/Instagram/) ? 'Instagram' : hay(/musical_ly|BytedanceWebview|TikTok/i) ? 'TikTok' : hay(/FBAN|FBAV/) ? 'Facebook' : '';
  const E = {
    dispositivo: iphone ? 'iphone' : ipad || tabletA ? 'tablet' : android ? 'android' : 'computador',
    equipo: iphone ? 'iPhone' : ipad ? 'iPad' : tabletA ? 'Tablet Android' : android ? 'Celular Android' : 'PC de mesa',
    sistema: iphone ? 'iOS' : ipad ? 'iPadOS' : android ? 'Android' : hay(/Windows/) ? 'Windows' : hay(/Macintosh/) ? 'macOS' : hay(/CrOS/) ? 'ChromeOS' : hay(/Linux/) ? 'Linux' : 'Otro',
    navegador: app || (hay(/SamsungBrowser/) ? 'Samsung Internet' : hay(/EdgA?\/|EdgiOS/) ? 'Edge' : hay(/OPR\/|Opera/) ? 'Opera' : hay(/Firefox|FxiOS/) ? 'Firefox' : hay(/Chrome|CriOS/) ? 'Chrome' : hay(/Safari/) ? 'Safari' : 'Otro'),
    ancho: Math.round(innerWidth)
  };
  /* los navegadores no dicen si es portátil: se estima por la batería y, si no hay dato, por la pantalla */
  const mira = async () => {
    if (E.dispositivo !== 'computador') return; let si = E.sistema === 'ChromeOS' || toca || (screen.width <= 1536 && screen.height <= 982);
    try { if (navigator.getBattery) { const b = await Promise.race([navigator.getBattery(), new Promise(r => setTimeout(r, 400))]); if (b && (!b.charging || b.level < 1)) si = true; } } catch (_) { }
    if (si) E.equipo = 'Portátil';
  };

  /* ---- de dónde llega ---- */
  const q = new URLSearchParams(location.search), corto = t => (t || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 60);
  let sitio = ''; try { sitio = new URL(document.referrer).hostname.replace(/^(www|m|l|lm|out)\./, ''); } catch (_) { }
  const RED = [[/instagram/, 'instagram'], [/tiktok/, 'tiktok'], [/facebook|^fb\./, 'facebook'], [/youtu/, 'youtube'], [/whatsapp|^wa\./, 'whatsapp'], [/google/, 'google'], [/bing|duckduckgo|yahoo|ecosia/, 'buscador'], [/linkedin|^lnkd/, 'linkedin'], [/^t\.co$|twitter|^x\.com$/, 'x']];
  const red = t => { const r = RED.find(x => x[0].test(t)); return r ? r[1] : t.slice(0, 30); };
  const fuente = corto(q.get('utm_source')), O = { origen: fuente ? red(fuente) : app ? app.toLowerCase() : sitio && sitio !== location.hostname ? red(corto(sitio)) : q.has('fbclid') ? 'facebook' : 'directo', campana: corto(q.get('utm_campaign')), pieza: corto(q.get('utm_content')) };

  /* ---- la visita: sigue siendo la misma al recargar o si vuelve a la pestaña antes de media hora ---- */
  const dia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
  let V = null; try { V = JSON.parse(S('apex_visita')); } catch (_) { } if (!V || Date.now() - V.t > 18e5) V = null;
  if (!V) {
    const antes = /^(\d{1,5})\|(\d{4}-\d\d-\d\d)$/.exec(L('apex_visitas') || ''), id = crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
    V = { id, numero: antes ? +antes[1] + 1 : 1, previa: antes ? antes[2] : null, ...O, s: 0, b: 0, en: {}, dicho: {} }; L('apex_visitas', V.numero + '|' + dia);
  }
  const guarda = () => { V.t = Date.now(); S('apex_visita', JSON.stringify(V)); }; guarda();

  /* ---- qué parte tiene en pantalla y por cuánto tiempo. Sin señales de vida por un minuto, deja de contar ---- */
  const partes = [...document.querySelectorAll('[data-nombre]')], exp = document.body.dataset.experiencia; let ahora = V.a || 0, vivo = Date.now(), cola = [], enviado = '', ultimo = 0;
  const pulso = () => { vivo = Date.now(); }; ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, pulso, { passive: true }));
  const mide = () => {
    if (document.hidden || Date.now() - vivo > 6e4) return;
    if (exp) { V.s += .5; return; }          // en una experiencia suma tiempo, pero no es una parte de la página
    let n = 0; partes.forEach((p, i) => { if (p.getBoundingClientRect().top <= innerHeight * .5) n = i; }); const alto = document.documentElement.scrollHeight - innerHeight;
    ahora = V.a = n; V.s += .5; V.en[n] = (V.en[n] || 0) + .5; V.b = Math.max(V.b, alto > 0 ? Math.min(100, Math.round(scrollY / alto * 100)) : 100);
  };

  /* ---- envíos: al entrar, cada 25 segundos mientras mira, cuando toca algo y al salir ---- */
  function envia(salida) {
    const vistas = partes.filter((_, i) => V.en[i] >= 1).length, completa = V.c = V.c || !exp && V.en[partes.length - 1] >= 1 && vistas >= partes.length - 2;
    const d = { id: V.id, numero: V.numero, previa: V.previa, origen: V.origen, campana: V.campana, pieza: V.pieza, ...E, segundos: Math.round(V.s), bajada: V.b, seccion: ahora, completa: !!completa, tiempos: V.en };
    const firma = JSON.stringify([d.segundos, d.seccion, d.completa]); if (!cola.length && firma === enviado) return; enviado = firma; ultimo = Date.now();
    d.eventos = cola.splice(0, 40).map(e => ({ tipo: e.tipo, valor: e.valor, hace: Math.round((Date.now() - e.t) / 1000) })); guarda();
    const t = JSON.stringify(d); try { if (salida && navigator.sendBeacon && navigator.sendBeacon('/api/medir', t)) return; fetch('/api/medir', { method: 'POST', body: t, keepalive: true }).catch(() => { }); } catch (_) { }
  }
  let pronto = 0; const anota = (tipo, valor = '', ya) => {
    const k = tipo + '|' + valor; if (V.dicho[k]) return; V.dicho[k] = 1; cola.push({ tipo, valor: valor.replace(/\s+/g, ' ').trim().slice(0, 60), t: Date.now() });
    if (ya) envia(true); else { clearTimeout(pronto); pronto = setTimeout(envia, 2500); }
  };

  /* ---- qué toca. Solo cuenta lo que hace la persona: el cursor que muestra las demostraciones no suma ---- */
  addEventListener('apex:tema', e => { if (e.detail && e.detail.demo && !(window.muestra && muestra.actua)) anota('prueba', e.detail.tema); });
  addEventListener('apex:caso', e => anota(e.detail.tipo, e.detail.valor));          // qué necesidad o qué tipo de negocio eligió
  if (exp) { V.x = exp; anota('experiencia', exp); const caja = document.getElementById('escena'); ['pointerdown', 'wheel', 'keydown'].forEach(t => caja && (t === 'keydown' ? document : caja).addEventListener(t, e => { if (e.isTrusted) anota('prueba', exp); }, { passive: true })); }
  const vuelve = () => { if (!exp && V.x) { const k = V.x; V.x = ''; anota('regreso', k); } }; vuelve();
  addEventListener('pageshow', e => { if (!e.persisted) return; try { V = JSON.parse(S('apex_visita')) || V; } catch (_) { } if (exp) V.x = exp; pulso(); vuelve(); });          // volvió con el botón del navegador: la página estaba guardada y la visita avanzó en la otra
  document.addEventListener('click', e => {
    if (!e.isTrusted) return; const el = e.target.closest('a,button,summary'); if (!el) return; const en = s => el.closest(s), texto = el.textContent.trim() || el.getAttribute('aria-label') || '';
    if (el.id && el.id.startsWith('tab-')) return anota('area', el.id.slice(4)); if (el.dataset.demo) return anota('area', el.dataset.demo); if (en('#salida')) return el.matches('.quiero') && anota('boton', 'Quiero algo así: ' + exp);
    if (en('#preguntas')) return anota('pregunta', texto); const url = el.href || '';
    if (/^https:\/\/wa\.me\//.test(url)) return anota('whatsapp', en('footer') ? 'Pie de página' : 'Formulario', true);
    if (en('.redes')) return anota('boton', 'Red: ' + texto, true);
    if (/^https?:/.test(url) && new URL(url).host !== location.host) return anota('proyecto', new URL(url).hostname.replace('www.', ''), true);
    if (el.dataset.tema) return anota('boton', 'Quiero algo así: ' + el.dataset.tema); if (el.matches('.btn,.isla-links a,.dato,.exp-media,.directo')) return anota('boton', en('.isla') ? 'Menú: ' + texto : texto);
  }, true);
  const form = document.getElementById('diagnostico'); if (form) ['change', 'input'].forEach(t => form.addEventListener(t, e => { if (e.isTrusted) anota('formulario'); }));

  const arranca = async () => {
    await mira(); mide(); envia(); setInterval(mide, 500); setInterval(() => { if (!document.hidden && Date.now() - vivo < 6e4 && Date.now() - ultimo > 24e3) envia(); }, 5000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) envia(true); else pulso(); }); addEventListener('pagehide', () => envia(true));
  };
  if (document.readyState === 'complete') arranca(); else addEventListener('load', arranca, { once: true });
})();

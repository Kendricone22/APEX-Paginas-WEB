/* Panel privado de APEX. Todo lo que llega de la base se escribe como texto, nunca como HTML. */
(() => {
  const C = window.APEX_PANEL || {}, $ = s => document.querySelector(s), app = $('#app'), globo = $('#globo'), hoja = $('#hoja');
  const PARTES = ['Inicio', 'Elige tu caso', 'Cómo pensamos', 'Qué construimos', 'Proyecto real', 'Experiencias', 'Cómo trabajamos', 'Por qué APEX', 'Preguntas', 'Contacto'];
  const AREAS = { web: 'Páginas web', landing: 'Landing pages', pedidos: 'Catálogos y pedidos', citas: 'Reservas y citas', operacion: 'Inventarios', panel: 'Paneles administrativos', dashboard: 'Dashboards', sistema: 'Sistemas completos', auto: 'Automatizaciones', pulpa: 'Pulpa', niebla: 'Niebla' };
  const TRAZO = { web: 'M1 9H53M6 15H24M6 20H20M6 25H24M6 31H48', landing: 'M14 1V37M40 1V37M20 8H34M20 13H34', pedidos: 'M6 6H17V19H6ZM20 6H31V19H20ZM6 25H48V32H6Z', citas: 'M1 9H53M17 9V37M37 9V37M1 22H53', operacion: 'M6 8H30M6 15H26M6 22H30M6 29H22M37 7H48M37 31H48', panel: 'M22 1V37M27 9H48M27 18H43M27 27H47M6 21H16M6 28H16', dashboard: 'M6 32H48M9 32V24H15V32M19 32V17H25V32M29 32V21H35V32M39 32V19H45V32', sistema: 'M5 5H17V13H5ZM37 5H49V13H37ZM5 25H17V33H5ZM37 25H49V33H37ZM17 9H37M17 29H37M11 13V25M43 13V25', auto: 'M4 14H13V24H4ZM19 14H28V24H19ZM13 19H19M28 19H33', pulpa: 'M22 24V11A5 5 0 0 1 32 11V24ZM27 24V32M9 27V18A3.5 3.5 0 0 1 16 18V27ZM38 27V18A3.5 3.5 0 0 1 45 18V27Z', niebla: 'M13 31A14 14 0 0 1 41 31ZM27 17V31M17 22L27 31L37 22M5 12H15M39 9H49' };
  const NECESIDAD = { pedidos: 'Recibir pedidos completos', citas: 'Organizar citas', presentar: 'Presentar productos o servicios', inventario: 'Controlar inventario', ventas: 'Entender las ventas', conectar: 'Conectar la operación' }, SECTOR = { restaurantes: 'Restaurantes', belleza: 'Peluquerías y spas', comercio: 'Comercio', mascotas: 'Mascotas', gimnasios: 'Gimnasios y academias', otro: 'Otro negocio' };
  const ORIGEN = { instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook', youtube: 'YouTube', whatsapp: 'WhatsApp', google: 'Google', buscador: 'Otro buscador', linkedin: 'LinkedIn', x: 'X', tarjeta: 'Tu tarjeta (QR)', directo: 'Directo' };
  const TEL = 'M7 2.5h6A1.5 1.5 0 0 1 14.5 4v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 16V4A1.5 1.5 0 0 1 7 2.5Z';
  const EQUIPO = { iphone: ['iPhone', TEL + 'M8.8 5h2.4'], android: ['Android', TEL + 'M8.5 15h3'], tablet: ['Tablet', 'M4.5 2.5h11A1.5 1.5 0 0 1 17 4v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 16V4a1.5 1.5 0 0 1 1.5-1.5ZM9 15h2'], computador: ['Computador', 'M4.5 4h11A1.5 1.5 0 0 1 17 5.5V13H3V5.5A1.5 1.5 0 0 1 4.5 4ZM1.5 16h17'] };
  const QUE = {
    area: v => 'Abrió ' + (AREAS[v] || v), prueba: v => (v === 'pulpa' || v === 'niebla' ? 'Usó ' : 'Usó la demostración de ') + (AREAS[v] || v),
    necesidad: v => 'Necesita: ' + (NECESIDAD[v] || v), sector: v => 'Su negocio: ' + (SECTOR[v] || v), experiencia: v => 'Abrió ' + (AREAS[v] || v), regreso: v => 'Volvió de ' + (AREAS[v] || v),
    boton: v => 'Tocó ' + v.replace(/^Menú: (.+)$/, '$1 en el menú').replace(/: ([a-z]+)$/, (t, k) => k === 'porton' ? ' en El Portón' : AREAS[k] ? ' en ' + AREAS[k] : t), pregunta: v => v, formulario: () => 'Empezó a llenar el formulario',
    proyecto: () => 'Entró a la página de El Portón', whatsapp: v => 'Tocó WhatsApp' + (v === 'Pie de página' ? ' al final de la página' : '')
  };
  const RANGOS = [[1, 'Hoy'], [7, '7 días'], [30, '30 días'], [90, '90 días']];

  /* ---- ayudas ---- */
  const NS = 'http://www.w3.org/2000/svg';
  function h(t, a, ...hijos) {
    const e = /^(svg|path|rect)$/.test(t) ? document.createElementNS(NS, t) : document.createElement(t);
    for (const [k, v] of Object.entries(a || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k.startsWith('--')) e.style.setProperty(k, v); else e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...hijos.flat(9).filter(x => x != null && x !== false).map(x => typeof x === 'number' ? String(x) : x)); return e;
  }
  const icono = d => h('svg', { viewBox: '0 0 20 20', 'aria-hidden': 'true', class: 'ico' }, h('path', { d }));
  const num = n => n.toLocaleString('es-CO'), pct = (a, b) => b ? Math.round(a / b * 100) : 0, pl = (n, u, v) => `${num(n)} ${n === 1 ? u : v}`;
  const dura = s => { s = Math.round(s || 0); if (s < 60) return s + ' s'; const m = Math.floor(s / 60); return m < 60 ? `${m} min${s % 60 ? ` ${s % 60} s` : ''}` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  const TZ = 'America/Bogota', F = (o, l = 'es-CO') => new Intl.DateTimeFormat(l, { timeZone: TZ, ...o }), dia = d => F({}, 'en-CA').format(d);
  const mas = (t, n) => { const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const corta = t => F({ day: 'numeric', month: 'short' }).format(new Date(t + 'T12:00:00-05:00')).replace('.', '').replace(' de ', ' ');
  const hora = t => F({ hour: 'numeric', minute: '2-digit' }).format(new Date(t));
  const cuando = t => { const s = (Date.now() - new Date(t)) / 1000, d = dia(new Date(t)), hoy = dia(new Date()); return s < 60 ? 'Hace un momento' : s < 3600 ? `Hace ${Math.floor(s / 60)} min` : d === hoy ? 'Hoy, ' + hora(t) : d === mas(hoy, -1) ? 'Ayer, ' + hora(t) : corta(d) + ', ' + hora(t); };
  const origen = k => ORIGEN[k] || k, vive = v => Date.now() - new Date(v.vista_en) < 7e4;
  const equipo = v => v.dispositivo === 'computador' ? `${v.equipo} ${v.sistema}` : v.equipo;

  /* ---- sesión ---- */
  let S = null; try { S = JSON.parse(localStorage.getItem('apex_panel')); } catch (_) { }
  const guarda = d => { S = d && { a: d.access_token, r: d.refresh_token, hasta: Date.now() + (d.expires_in - 60) * 1000 }; try { S ? localStorage.setItem('apex_panel', JSON.stringify(S)) : localStorage.removeItem('apex_panel'); } catch (_) { } };
  const cab = t => ({ apikey: C.llave, 'content-type': 'application/json', ...(t ? { authorization: 'Bearer ' + t } : {}) });
  const llave = async (tipo, d) => { const r = await fetch(`${C.url}/auth/v1/token?grant_type=${tipo}`, { method: 'POST', headers: cab(), body: JSON.stringify(d) }); if (!r.ok) throw Object.assign(Error('sesion'), { estado: r.status }); guarda(await r.json()); };
  async function pide(f, d) {
    if (S && Date.now() > S.hasta) try { await llave('refresh_token', { refresh_token: S.r }); } catch (e) { if (e.estado) guarda(null); else throw e; }
    if (!S) { entrar(); throw Error('sin sesión'); }
    const r = await fetch(`${C.url}/rest/v1/rpc/${f}`, { method: 'POST', headers: cab(S.a), body: JSON.stringify(d) });
    if (r.status === 401) { guarda(null); entrar(); throw Error('sin sesión'); }
    if (r.status === 403) throw Object.assign(Error('permiso'), { permiso: true });
    if (!r.ok) throw Error('base'); return r.json();
  }

  /* ---- entrada ---- */
  function entrar(nota) {
    clearInterval(reloj); $('#cuenta').hidden = $('#vivo').hidden = true; document.body.classList.add('fuera'); app.setAttribute('aria-busy', 'false');
    if (!C.url) return app.replaceChildren(h('section', { class: 'entrada' }, h('h1', {}, 'Falta conectar la base de datos.'), h('p', {}, 'El panel queda listo cuando tenga la dirección y la llave pública de Supabase.')));
    const aviso = h('p', { class: 'error', role: 'alert' }, nota || ''), boton = h('button', { class: 'btn' }, 'Entrar');
    const forma = h('form', { onsubmit: async e => {
      e.preventDefault(); const d = new FormData(forma); boton.disabled = true; aviso.textContent = '';
      try { await llave('password', { email: d.get('correo').trim(), password: d.get('clave') }); try { localStorage.setItem('apex_no_contar', '1'); } catch (_) { } iniciar(); }
      catch (x) { aviso.textContent = x.estado === 400 ? 'El correo o la contraseña no coinciden.' : x.estado === 429 ? 'Muchos intentos seguidos. Espera un minuto.' : 'No hay conexión con la base de datos. Inténtalo otra vez.'; boton.disabled = false; }
    } }, h('label', {}, 'Correo', h('input', { name: 'correo', type: 'email', autocomplete: 'username', required: true })), h('label', {}, 'Contraseña', h('input', { name: 'clave', type: 'password', autocomplete: 'current-password', required: true })), boton, aviso);
    app.replaceChildren(h('section', { class: 'entrada' }, h('h1', {}, 'Todo lo que pasa en APEX.'), forma));
  }

  /* ---- globo de datos ---- */
  function muestraGlobo(e, ...q) {
    globo.replaceChildren(...q); globo.hidden = false; const r = e.getBoundingClientRect(), g = globo.getBoundingClientRect();
    globo.style.left = Math.max(8, Math.min(innerWidth - g.width - 8, r.left + r.width / 2 - g.width / 2)) + 'px'; globo.style.top = (r.top - g.height - 8 < 60 ? r.bottom + 8 : r.top - g.height - 8) + 'px';
  }
  const quitaGlobo = () => { globo.hidden = true; }; addEventListener('scroll', quitaGlobo, { passive: true }); addEventListener('pointerdown', e => { if (!e.target.closest('.col')) quitaGlobo(); });

  /* ---- piezas ---- */
  const caja = (t, sub, ...q) => h('section', { class: 'caja' }, h('div', { class: 'cab' }, h('h2', {}, t), sub && (typeof sub === 'string' ? h('p', {}, sub) : sub)), ...q);
  const nada = t => h('p', { class: 'nada' }, t);
  const barra = (n, max) => h('span', { class: 'bar', '--w': max ? (n / max * 100).toFixed(2) + '%' : '0%' }, h('i', {}));

  function cifras(d) {
    const a = d.actual, b = d.antes, hay = b.visitas > 0;
    const c = (t, k) => { const dif = a[k] - b[k]; return h('div', {}, h('dt', {}, t), h('dd', {}, h('b', {}, num(a[k])), hay ? h('span', { class: dif > 0 ? 'sube' : dif < 0 ? 'baja' : null }, dif ? (dif > 0 ? '+' : '−') + num(Math.abs(dif)) : 'igual') : null), h('small', {}, hay ? `antes ${num(b[k])}` : 'sin datos antes')); };
    return h('dl', { class: 'cifras' }, c('Personas', 'personas'), c('Visitas', 'visitas'), c('Vieron toda la página', 'completas'), c('Tocaron WhatsApp', 'whatsapp'),
      h('div', {}, h('dt', {}, 'Tiempo en la página'), h('dd', {}, h('b', {}, dura(a.segundos))), h('small', {}, hay ? `antes ${dura(b.segundos)}` : 'lo normal de una visita')));
  }

  /* la página de arriba a abajo: la pieza propia de este panel */
  function recorrido(d) {
    const n = d.actual.visitas, s = d.secciones, peor = s.slice(0, 9).reduce((m, x) => x.salieron > (m ? m.salieron : 0) ? x : m, null);
    return caja('La página, de arriba a abajo', peor ? `Donde más se van: ${PARTES[peor.n]}.` : 'Cuántos ven cada parte.', h('ol', { class: 'recorrido' },
      h('li', { class: 'enc', 'aria-hidden': 'true' }, h('span', {}), h('span', {}, 'Parte'), h('span', {}, 'La vieron'), h('span', {}, 'Tiempo'), h('span', {}, 'Se fueron')),
      s.map(x => h('li', { class: peor && x.n === peor.n ? 'peor' : null }, h('img', { src: `img/${x.n}.webp`, alt: '', width: 320, height: 200 }), h('b', {}, PARTES[x.n]), h('span', { class: 'ver' }, barra(x.llegaron, n), h('em', {}, pct(x.llegaron, n) + ' %')), h('span', { class: 't' }, dura(x.segundos)), h('span', { class: 'f' }, num(x.salieron))))));
  }

  function grafica(d, uno) {
    const s = d.serie, max = Math.max(...s.map(x => x.visitas), 0), paso = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(p => max / p <= 4) || 1e4, tope = Math.max(paso * Math.ceil(max / paso), paso);
    const nombre = x => uno ? `${(x % 12) || 12} ${x < 12 ? 'a. m.' : 'p. m.'}` : corta(x), cada = Math.ceil(s.length / (innerWidth < 560 ? 4 : 7));
    const info = (e, x) => muestraGlobo(e, h('b', {}, pl(x.visitas, 'visita', 'visitas')), h('span', {}, `${num(x.completas)} ${x.completas === 1 ? 'vio' : 'vieron'} toda la página`), h('span', {}, nombre(x.x)));
    const marcas = []; for (let v = 0; v <= tope; v += paso) marcas.push(h('span', { '--y': (v / tope * 100) + '%' }, num(v)));
    return caja(uno ? 'Visitas por hora' : 'Visitas por día', h('p', { class: 'ley' }, h('span', { class: 'si' }, 'Vieron toda la página'), h('span', { class: 'no' }, 'Se fueron antes')),
      h('div', { class: 'grafica', role: 'img', 'aria-label': `Visitas ${uno ? 'por hora' : 'por día'}. Total ${num(d.actual.visitas)}, máximo ${num(max)}.` }, h('div', { class: 'eje' }, marcas),
        h('div', { class: 'cols' }, s.map((x, i) => {
          const c = h('div', { class: 'col', '--t': (x.visitas / tope * 100) + '%', '--c': x.visitas ? (x.completas / x.visitas * 100) + '%' : '0%', '--i': i / s.length, onpointerenter: () => info(c, x), onpointerdown: () => info(c, x), onpointerleave: e => { if (e.pointerType === 'mouse') quitaGlobo(); } },
            h('div', {}, x.visitas > x.completas ? h('i', {}) : null, x.completas ? h('i', { class: 'si' }) : null), i % cada === 0 && (i === 0 || s.length - i > cada / 3) ? h('span', {}, nombre(x.x)) : null); return c;
        }))));
  }

  function camino(d) {
    const e = d.embudo, f = [['Entraron', e.entraron], ['Exploraron un área', e.exploraron], ['Llegaron a Contacto', e.contacto], ['Empezaron el formulario', e.formulario], ['Tocaron WhatsApp', e.whatsapp]];
    return caja('De entrar a escribirte', e.entraron ? `${pct(e.whatsapp, e.entraron)} de cada 100 visitas tocan WhatsApp.` : null, h('ol', { class: 'lista' }, f.map(([t, n]) => h('li', {}, h('b', {}, t), barra(n, e.entraron), h('em', {}, num(n))))), h('p', { class: 'pie' }, 'Tocar WhatsApp es un clic: no confirma que el mensaje se haya enviado. Las conversaciones, las oportunidades y los contratos se cuentan aparte.'));
  }

  function equipos(d) {
    const n = d.actual.visitas, q = Object.fromEntries(d.equipos.map(x => [x.k, x.n])), sub = ['Portátil', 'PC de mesa'].filter(k => q[k]).map(k => `${k} ${num(q[k])}`).join(', ');
    return caja('En qué entran', null, h('ol', { class: 'lista equipos' }, Object.entries(EQUIPO).map(([k, [t, p]]) => h('li', {}, icono(p), h('b', {}, t, k === 'computador' && sub ? h('small', {}, sub + ' (estimado)') : null), barra(d.dispositivos[k] || 0, n), h('em', {}, pct(d.dispositivos[k] || 0, n) + ' %')))),
      h('h3', {}, 'Navegador o app'), d.navegadores.length ? h('p', { class: 'fichas' }, d.navegadores.slice(0, 7).map(x => h('span', {}, x.k, h('b', {}, num(x.n))))) : nada('Aparece con la primera visita.'));
  }
  const origenes = d => caja('De dónde llegan', null, d.origenes.length ? h('div', { class: 'rueda' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Origen'), h('th', {}, 'Visitas'), h('th', {}, 'Vieron todo'), h('th', {}, 'WhatsApp'))), h('tbody', {}, d.origenes.slice(0, 8).map(x => h('tr', {}, h('th', { scope: 'row' }, origen(x.k)), h('td', {}, num(x.n)), h('td', {}, num(x.completas)), h('td', {}, num(x.whatsapp))))))) : nada('Aquí verás si llegan por Instagram, TikTok, Google o el QR de tu tarjeta.'),
    d.origenes.some(x => x.k === 'directo') ? h('p', { class: 'pie' }, 'Directo: escribieron la dirección o la app no dice de dónde vienen.') : null);
  const ciudades = d => caja('Desde qué ciudad', null, d.ciudades.length ? h('ol', { class: 'lista' }, d.ciudades.slice(0, 8).map(x => h('li', {}, h('b', {}, x.k, x.pais && x.pais !== 'CO' ? h('small', {}, new Intl.DisplayNames('es', { type: 'region' }).of(x.pais)) : null), barra(x.n, d.ciudades[0].n), h('em', {}, num(x.n))))) : nada('La ciudad es aproximada y sale de la conexión.'),
    d.ciudades.length ? h('p', { class: 'pie' }, 'Aproximada. Con datos del celular muchas salen como Bogotá.') : null);
  function areas(d) {
    const m = Object.fromEntries(d.areas.map(x => [x.k, x])), l = Object.keys(AREAS).map(k => m[k] || { k, abrieron: 0, probaron: 0 }).sort((a, b) => b.abrieron - a.abrieron), max = Math.max(l[0].abrieron, 1);
    return caja('Qué soluciones exploran', 'Visitas que abrieron cada área o experiencia.', h('ol', { class: 'lista areas' }, l.map(x => h('li', {}, h('svg', { viewBox: '0 0 54 38', class: 'mapa', 'aria-hidden': 'true' }, h('rect', { x: 1, y: 1, width: 52, height: 36 }), h('path', { d: TRAZO[x.k] })), h('b', {}, AREAS[x.k]), barra(x.abrieron, max), h('em', {}, num(x.abrieron)), h('small', {}, `${num(x.probaron)} la usaron`)))));
  }
  const toques = d => caja('Qué más tocan', 'Visitas que hicieron cada cosa.', d.toques.length ? h('ol', { class: 'toques' }, d.toques.slice(0, 14).map(x => h('li', {}, h('span', {}, (QUE[x.tipo] || String)(x.k)), h('em', {}, num(x.n))))) : nada('Botones, preguntas, formulario y WhatsApp aparecen aquí cuando alguien los toque.'));

  const tira = v => h('span', { class: 'tira', title: 'Partes que vio' }, PARTES.map((p, i) => h('i', { class: v.tiempos[i] >= 1 ? 'si' : null })));
  let todas = false;
  const ultimas = d => caja('Últimas visitas', d.ultimas.length ? 'Toca una para ver su recorrido.' : null, d.ultimas.length ? h('ul', { class: 'visitas' }, h('li', { class: 'enc', 'aria-hidden': 'true' }, ['Cuándo', 'Equipo', 'Ciudad', 'Llegó desde', 'Partes que vio', 'Tiempo', 'Qué hizo'].map(t => h('span', {}, t))),
    d.ultimas.slice(0, todas ? 60 : 10).map(v => h('li', {}, h('button', { type: 'button', onclick: () => abre(v) },
      h('span', { class: 'v-c' + (vive(v) ? ' ya' : '') }, vive(v) ? 'En la página' : cuando(v.creada)), h('span', { class: 'v-e' }, icono(EQUIPO[v.dispositivo][1]), h('b', {}, equipo(v)), h('small', {}, v.navegador)), h('span', { class: 'v-l' }, v.ciudad || 'Sin dato'), h('span', { class: 'v-o' }, origen(v.origen)), tira(v), h('span', { class: 'v-t' }, dura(v.segundos)),
      h('span', { class: 'v-q' }, v.whatsapp ? h('mark', {}, 'WhatsApp') : null, v.numero > 1 ? h('span', {}, `${v.numero}.ª visita`) : null, !v.whatsapp && v.numero < 2 ? h('span', {}, v.toques ? pl(v.toques, 'toque', 'toques') : 'Solo miró') : null))))) : nada('Cuando alguien entre a tu página, aparece aquí.'),
    d.ultimas.length > 10 && !todas ? h('button', { type: 'button', class: 'btn sec', onclick: () => { todas = true; pintar(D); } }, 'Ver más visitas') : null);

  async function abre(v) {
    const cuerpo = h('div', { class: 'h-c' }, nada('Cargando el recorrido.'));
    hoja.replaceChildren(h('div', { class: 'h-cab' }, h('div', {}, h('h2', { id: 'hoja-t', tabindex: -1, autofocus: true }, `${equipo(v)}${v.ciudad ? ' en ' + v.ciudad : ''}`), h('p', {}, `${v.numero > 1 ? `Su visita número ${v.numero}` : 'Primera visita'}. ${cuando(v.creada)}`)), h('button', { type: 'button', 'aria-label': 'Cerrar', onclick: () => hoja.close() }, icono('M5 5l10 10M15 5L5 15'))), cuerpo); hoja.showModal(); hoja.scrollTop = 0;
    try {
      const x = await pide('panel_visita', { cual: v.id }), max = Math.max(...Object.values(x.tiempos), 1), datos = [['Llegó desde', [origen(x.origen), x.campana, x.pieza].filter(Boolean).join(', ')], ['Navegador o app', x.navegador], ['Tiempo en la página', dura(x.segundos)], ['Vio toda la página', x.completa ? 'Sí' : 'No'], vive(x) ? ['Ahora está en', PARTES[x.seccion]] : ['Se fue en', PARTES[x.seccion]]];
      cuerpo.replaceChildren(h('dl', { class: 'datos' }, datos.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b)))),
        h('h3', {}, 'Qué tocó'), x.eventos.length ? h('ol', { class: 'pasos' }, x.eventos.map(e => h('li', {}, h('time', {}, hora(e.en)), h('span', {}, (e.tipo === 'pregunta' ? 'Abrió la pregunta ' : '') + (QUE[e.tipo] || String)(e.valor))))) : nada('No tocó nada. Solo miró.'),
        h('h3', {}, 'Cuánto miró cada parte'), h('ol', { class: 'lista mini' }, PARTES.map((p, i) => h('li', { class: x.tiempos[i] >= 1 ? null : 'sin' }, h('img', { src: `img/${i}.webp`, alt: '', width: 320, height: 200 }), h('b', {}, p), barra(x.tiempos[i] || 0, max), h('em', {}, x.tiempos[i] >= 1 ? dura(x.tiempos[i]) : 'No la vio')))));
    } catch (_) { cuerpo.replaceChildren(nada('No se pudo cargar. Ciérralo y vuelve a intentar.')); }
  }
  hoja.addEventListener('click', e => { if (e.target === hoja) hoja.close(); });

  /* ---- la pantalla ---- */
  let dias = 7, D = null, reloj = 0, turno = 0; try { dias = +localStorage.getItem('apex_panel_dias') || 7; } catch (_) { }
  const frase = d => {
    const a = d.actual, en = dias === 1 ? 'hoy' : `en los últimos ${dias} días`; if (!a.visitas) return dias === 1 ? 'Hoy todavía no ha entrado nadie.' : `Nadie entró ${en}.`;
    return `${pl(a.personas, 'persona entró', 'personas entraron')} ${en}${a.whatsapp ? ` y ${pl(a.whatsapp, 'tocó', 'tocaron')} WhatsApp` : ''}.`;
  };
  const excluido = () => { try { return localStorage.getItem('apex_no_contar') === '1'; } catch (_) { return false; } };
  function pintar(d, nueva) {
    D = d; const uno = dias === 1, antes = d.antes.visitas ? (uno ? 'Comparado con ayer, el día completo.' : `Comparado con los ${dias} días anteriores, del ${corta(mas(d.desde, -dias))} al ${corta(mas(d.desde, -1))}.`) : '';
    $('#vivo').hidden = false; $('#vivo span').textContent = d.ahora ? pl(d.ahora, 'persona ahora', 'personas ahora') : 'Nadie ahora'; $('#vivo').classList.toggle('hay', d.ahora > 0);
    app.classList.toggle('quieto', !nueva); app.setAttribute('aria-busy', 'false');
    app.replaceChildren(h('div', { class: 'titulo' }, h('div', {}, h('h1', {}, frase(d)), h('p', {}, C.ejemplo ? h('mark', {}, 'Datos de ejemplo') : null, antes)),
      h('div', { class: 'rangos', role: 'group', 'aria-label': 'Periodo' }, RANGOS.map(([n, t]) => h('button', { type: 'button', 'aria-pressed': String(n === dias), onclick: () => { dias = n; todas = false; try { localStorage.setItem('apex_panel_dias', n); } catch (_) { } traer(true); } }, t)))),
      cifras(d), h('div', { class: 'fila f1' }, recorrido(d), h('div', { class: 'pila' }, grafica(d, uno), camino(d))), h('div', { class: 'fila f2' }, equipos(d), origenes(d), ciudades(d)), h('div', { class: 'fila f1' }, areas(d), toques(d)), ultimas(d),
      h('footer', {}, h('label', { class: 'interruptor' }, h('input', { type: 'checkbox', checked: excluido(), onchange: e => { try { e.target.checked ? localStorage.setItem('apex_no_contar', '1') : localStorage.removeItem('apex_no_contar'); } catch (_) { } } }), h('span', {}, 'No contar las visitas de este dispositivo')), h('p', {}, 'Las visitas son anónimas. Quien entra desde dos equipos o navegadores cuenta como dos personas.')));
  }
  async function traer(nueva) {
    const yo = ++turno, hoy = dia(new Date()); if (nueva) app.setAttribute('aria-busy', 'true'); document.querySelectorAll('.rangos button').forEach((b, i) => b.setAttribute('aria-pressed', String(RANGOS[i][0] === dias)));
    try { const d = await pide('panel', { desde: mas(hoy, 1 - dias), hasta: hoy }); if (yo === turno) { document.body.classList.remove('fuera'); $('#cuenta').hidden = false; pintar(d, nueva); } }
    catch (e) {
      if (yo !== turno || !S) return; if (e.permiso) { guarda(null); return entrar('Este usuario no tiene acceso al panel.'); } app.setAttribute('aria-busy', 'false');
      if (!D) { document.body.classList.add('fuera'); app.replaceChildren(h('section', { class: 'entrada' }, h('h1', {}, 'No se pudo cargar el panel.'), h('p', {}, 'Revisa tu conexión. Si sigue igual, la base de datos puede estar en pausa.'), h('button', { class: 'btn', type: 'button', onclick: () => traer(true) }, 'Intentar otra vez'))); }
    }
  }
  function iniciar() { traer(true); clearInterval(reloj); reloj = setInterval(() => { if (!document.hidden && !hoja.open && globo.hidden) traer(); }, 20000); }
  $('#salir').addEventListener('click', () => { if (S) fetch(`${C.url}/auth/v1/logout`, { method: 'POST', headers: cab(S.a) }).catch(() => { }); guarda(null); D = null; entrar(); });
  let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; if (D && S) { clearTimeout(pintar.t); pintar.t = setTimeout(() => pintar(D), 200); } });
  if (S && C.url) iniciar(); else entrar();
})();

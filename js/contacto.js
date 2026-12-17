/* Contacto: el mensaje de WhatsApp se arma con lo que la persona eligió, probó o visitó.
   Regla: si ella escribe o corrige el mensaje, ya no se toca. Lo nuevo se ofrece en un botón y solo se agrega si lo pide.
   Lo que marca y escribe se recuerda en esta pestaña del navegador, para no perderlo al visitar Pulpa o Niebla. Va después de caso.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const form = $('#diagnostico'), msj = $('#mensaje'), enviar = $('#enviar'), rearmar = $('#rearmar'), sumar = $('#sumar'), nota = $('.nota'), tit = $('.con-cab h2'), base = enviar.href.split('?')[0], TITULO = tit.textContent;
  const TEMAS = {          // por cada área: título, qué se marca y cómo se nombra en el mensaje
    web: ['¿Cómo debería verse tu negocio en internet?', 'presentar mis productos o servicios', 'página web'], landing: ['¿Qué quieres lanzar o promocionar?', 'promocionar un producto o servicio', 'landing page'],
    pedidos: ['¿Cómo sería recibir los pedidos de tu negocio así?', 'recibir pedidos', 'catálogo y pedidos'], citas: ['¿Cómo organizaríamos las reservas de tu negocio?', 'organizar citas', 'reservas y agenda'],
    operacion: ['¿Qué te gustaría controlar mejor en tu negocio?', 'controlar el inventario', 'inventario'], panel: ['¿Qué quieres administrar desde un solo lugar?', 'administrar todo desde un solo lugar', 'panel administrativo'],
    dashboard: ['¿Qué números de tu negocio quieres ver claros?', 'entender mis ventas', 'dashboard de ventas'], sistema: ['¿Qué partes de tu negocio quieres conectar?', 'conectar las partes de mi negocio', 'sistema completo'],
    auto: ['¿Qué tareas quieres dejar de hacer a mano?', 'dejar de repetir tareas', 'automatización'],
    /* estas no marcan nada: ya dicen en el mensaje qué vio y qué quiere conversar */
    porton: ['¿Cómo serían los pedidos de tu negocio?', '', 'Vi el proyecto de El Portón y quiero conversar sobre una página de pedidos para mi negocio.'],
    pulpa: ['¿Cómo quieres mostrar tus productos?', '', 'Vi la experiencia de Pulpa y quiero conversar sobre una presentación interactiva para mis productos.'],
    niebla: ['¿Qué quieres que sientan al conocer tu negocio?', '', 'Vi la experiencia de Niebla y quiero conversar sobre una web para mi negocio.'] };
  const IDEAS = [          // ejemplos que se escriben solos: negocio que se enciende, qué se marca y las dos frases
    ['un restaurante', ['recibir pedidos'], 'Tengo un restaurante.', 'Los pedidos me llegan por partes al chat y quiero recibirlos completos.'],
    ['una peluquería o spa', ['organizar citas'], 'Tengo una peluquería.', 'Quiero que mis clientes reserven solos, sin llamarme.'],
    ['un comercio', ['controlar el inventario'], 'Tengo una papelería.', 'Quiero saber qué se está acabando antes de quedarme sin producto.'],
    ['un negocio', ['presentar mis productos o servicios'], 'Soy fisioterapeuta.', 'Quiero una página que explique mis servicios y tenga mi contacto.'],
    ['un gimnasio o academia', ['dejar de repetir tareas'], 'Tengo una academia.', 'Quiero que los recordatorios de pago salgan solos cada mes.'],
    ['un negocio de mascotas', ['administrar todo desde un solo lugar'], 'Tengo una veterinaria.', 'Quiero ver la historia de cada mascota en un solo lugar.'],
    ['un comercio', ['entender mis ventas'], 'Tengo dos locales.', 'Quiero ver las ventas de ambos sin hacer cuentas a mano.'],
    ['un gimnasio o academia', ['conectar las partes de mi negocio'], 'Tengo un gimnasio.', 'Quiero manejar alumnos, pagos y horarios con la misma información.'],
    ['un restaurante', ['recibir pedidos', 'controlar el inventario'], 'Tengo un restaurante.', 'Quiero recibir pedidos en línea y que se descuenten del inventario.'],
    ['un negocio de mascotas', ['organizar citas'], 'Tengo una peluquería canina.', 'Anoto las citas en una libreta y quiero organizarlas.'],
    ['un comercio', ['presentar mis productos o servicios'], 'Tengo una ferretería.', 'Mi página está desactualizada y quiero que se vea bien en el celular.'],
    ['un comercio', ['recibir pedidos'], 'Vendo postres por encargo.', 'Quiero un catálogo donde cada cliente arme su pedido.'],
    ['una peluquería o spa', ['dejar de repetir tareas'], 'Tengo un centro de estética.', 'Quiero que la confirmación de cada cita se envíe sola.'],
    ['un restaurante', ['entender mis ventas'], 'Tengo una cafetería.', 'Quiero saber qué se vende más y a qué horas.'],
    ['un comercio', ['promocionar un producto o servicio'], 'Tengo una tienda de ropa.', 'Voy a lanzar una colección y quiero una página para mostrarla.'],
    ['un gimnasio o academia', ['organizar citas'], 'Tengo una academia de baile.', 'Quiero que mis alumnos separen su clase en línea.']];
  const pieMsj = $('.pie-msj'), espera = ms => new Promise(r => setTimeout(r, ms));
  let propio = false, guardado = '', tocado = false, tema = '', sola = '', solos = true, turno = 0, cual = 0, reloj = 0;          // propio: la persona escribió el mensaje · tocado: marcó opciones a mano · sola: la opción que marcó la página
  const casilla = (n, v) => v && $(`input[name=${n}][value="${v}"]`, form), junta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const enlace = t => { enviar.href = base + '?text=' + encodeURIComponent(t.trim() || 'Hola APEX.'); };
  function frases(ya = '') {          // ya: lo que el mensaje dice, para no repetirlo
    const d = new FormData(form), falta = t => !ya.includes(t), tipo = d.get('tipo'), m = d.getAll('meta').filter(falta), T = TEMAS[tema] && falta(TEMAS[tema][2]) ? TEMAS[tema] : null, larga = T && !T[1];
    return [tipo && tipo !== 'un negocio' && falta(tipo) && `Tengo ${tipo}.`, larga && T[2], m.length && `${larga || ya ? 'También quiero' : 'Quiero'} ${junta(m)}.`, !ya && !m.length && !larga && 'Quiero conversar sobre una solución para mi negocio.', T && !larga && `Vi el ejemplo de ${T[2]} en la página.`].filter(Boolean);
  }
  const compone = () => ['Hola APEX.', ...frases()].join(' '), faltan = () => frases(msj.value);
  function escribe(t) {          // conserva lo que coincide y escribe el resto
    clearInterval(reloj); let k = 0; const v = msj.value, n = () => Math.max(1, Math.round((t.length - k) / 14)); while (k < t.length && t[k] === v[k]) k++;
    reloj = setInterval(() => { k = Math.min(t.length, k + n()); msj.value = t.slice(0, k); if (k >= t.length) clearInterval(reloj); }, 18);
  }
  function armar(ya) {
    if (!propio) { const t = compone(); enlace(t); if (!solos) { if (ya) { clearInterval(reloj); msj.value = t; } else escribe(t); } }
    botones(); guarda();
  }
  function botones() {
    const falta = propio && msj.value.trim() ? faltan() : []; sumar.hidden = !falta.length; rearmar.hidden = !propio && !guardado; rearmar.textContent = propio ? 'Volver al mensaje automático' : 'Recuperar lo que escribí';
    if (!solos) pieMsj.textContent = falta.length ? 'Tu mensaje sigue como lo escribiste.' : 'Puedes editarlo.';
  }
  const guarda = () => { if (window.recuerda) recuerda('contacto', { tipo: new FormData(form).get('tipo') || '', metas: new FormData(form).getAll('meta'), tema, tocado, sola, propio, texto: propio ? msj.value : '' }); };

  /* ejemplos: se escriben y se borran solos mientras nadie toque el formulario ni haya elegido nada. Van como texto de guía, así nunca se envían por error */
  const encender = (n, v, si) => casilla(n, v).parentElement.classList.toggle('prueba', si);
  async function ejemplos() {
    const yo = ++turno, INI = 'Hola APEX. ', vale = () => solos && yo === turno, pinta = (t, c = '|') => { msj.placeholder = t + c; };
    pieMsj.textContent = 'Son ejemplos. Escribe aquí el tuyo.';
    while (vale()) {
      const [tipo, metas, a, b] = IDEAS[cual++ % IDEAS.length], t = INI + a + ' ' + b;
      encender('tipo', tipo, true);
      for (let n = INI.length, ya = false; n < t.length;) {
        n = Math.min(t.length, n + (Math.random() < .5 ? 2 : 3)); if (!ya && n > INI.length + a.length) { ya = true; metas.forEach(m => encender('meta', m, true)); }
        pinta(t.slice(0, n)); await espera(t[n - 1] === '.' ? 90 : 20); if (!vale()) return;
      }
      for (let i = 0; i < 5; i++) { pinta(t, i % 2 ? '|' : ' '); await espera(380); if (!vale()) return; }
      metas.forEach(m => encender('meta', m, false));
      for (let n = t.length; n > INI.length; n -= 7) { pinta(t.slice(0, Math.max(INI.length, n))); await espera(14); if (!vale()) return; }
      pinta(INI); encender('tipo', tipo, false); await espera(110);
    }
  }
  const apagar = () => $$('.prueba', form).forEach(l => l.classList.remove('prueba'));
  function detener() { if (!solos) return; solos = false; turno++; apagar(); msj.placeholder = 'Escribe aquí qué quieres resolver.'; pieMsj.textContent = 'Puedes editarlo.'; }
  msj.value = ''; msj.placeholder = 'Hola APEX. ';
  new IntersectionObserver(es => { if (!solos) return; if (es[es.length - 1].isIntersecting) ejemplos(); else { turno++; apagar(); } }, { threshold: .4 }).observe(msj);
  msj.addEventListener('focus', () => { const eran = solos; detener(); if (!eran || $('input:checked', form)) armar(true); });       // clic para escribir: se detiene. Si ya había algo marcado, aparece su mensaje; si no, queda en blanco
  msj.addEventListener('blur', () => { if (!msj.value.trim()) { propio = false; armar(); } });
  enviar.addEventListener('click', () => { detener(); armar(true); });

  /* ---- lo que trae de la página ---- */
  function marcaSola(meta) {          // cambia la opción que puso la página; las que la persona marcó a mano no se tocan
    if (tocado) return false; const a = casilla('meta', sola), b = casilla('meta', meta); if (a && sola !== meta) a.checked = false; sola = meta || ''; if (b) b.checked = true; return !!b;
  }
  function conecta(k, probando) {          // probando: usó la demostración. Sin eso, tocó «Quiero algo así» o viene de una experiencia
    if (!TEMAS[k] || (tema === k && !solos)) return; if (probando && tocado) return;
    const [t, meta] = TEMAS[k], elegida = window.caso && caso.D.necesidades[caso.necesidad]; tema = k; tit.textContent = t;
    if (marcaSola(meta || (elegida && k !== 'porton' ? elegida.meta : ''))) nota.textContent = `Marcamos “${$('span', casilla('meta', sola).parentElement).textContent}” por lo que exploraste. Puedes cambiarlo.`; else if (!tocado) nota.textContent = '';
    detener(); armar(true);
  }
  window.contacto = { conecta: k => conecta(k, false) };
  addEventListener('apex:tema', e => { if (!(window.muestra && muestra.actua)) conecta(e.detail.tema, true); });
  addEventListener('apex:caso', e => {
    const { tipo, valor } = e.detail, D = window.caso.D;
    if (tipo === 'sector') { const r = casilla('tipo', valor === 'otro' ? 'un negocio' : D.sectores[valor].tipo); if (r) r.checked = true; if (valor === 'otro') { tema = ''; tit.textContent = '¿Cómo funciona tu negocio?'; } } else { tema = D.necesidades[valor].demo; tit.textContent = TEMAS[tema][0]; marcaSola(D.necesidades[valor].meta); nota.textContent = ''; }
    detener(); armar(true);
  });

  /* ---- lo que hace en el formulario ---- */
  form.addEventListener('change', e => { if (e.target === msj) return; detener(); if (e.target.name === 'meta') { tocado = true; nota.textContent = ''; } armar(); });
  msj.addEventListener('input', () => { clearInterval(reloj); detener(); propio = true; guardado = ''; enlace(msj.value); botones(); guarda(); });
  rearmar.addEventListener('click', () => { if (propio) { guardado = msj.value; propio = false; armar(true); } else { msj.value = guardado; guardado = ''; propio = true; enlace(msj.value); botones(); guarda(); } msj.focus(); });
  sumar.addEventListener('click', () => { const v = msj.value.trimEnd(); msj.value = (v + (v && !/[.!?…]$/.test(v) ? '.' : '') + ' ' + faltan().join(' ')).trim().slice(0, 900); enlace(msj.value); botones(); guarda(); msj.focus(); });
  form.addEventListener('submit', e => e.preventDefault());

  /* ---- si ya estaba en esta pestaña, recupera lo suyo ---- */
  const v = window.recuerda && recuerda('contacto');
  if (v && (v.tipo || v.tema || v.propio || (v.metas || []).length)) {
    const r = casilla('tipo', v.tipo); if (r) r.checked = true; (v.metas || []).forEach(m => { const q = casilla('meta', m); if (q) q.checked = true; }); tocado = !!v.tocado; sola = v.sola || ''; if (TEMAS[v.tema]) { tema = v.tema; tit.textContent = TEMAS[tema][0]; }
    detener(); if (v.propio) { propio = true; msj.value = v.texto; enlace(v.texto); }
  }
  if (window.caso && caso.desde) conecta(caso.desde);
  armar(true); if (!tema) tit.textContent = TITULO;
})();

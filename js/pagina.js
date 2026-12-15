/* Movimiento, navegación, video, proceso y contacto conectado con lo que se exploró. Va después de escenas.js y demos.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');

  /* ---- entradas ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('ya'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  ['.problemas .intro>*', '.filas li', '.det-cab>*', '.ruta li', '.det-tres>div', '.det-img>*', '.guia', '.sectores h2', '.pro-cab>*', '.alcance>*', '.porque>h2', '.porque li', '.preguntas>h2', 'details', '.con-cab>*'].forEach(s => $$(s).forEach(el => { el.classList.add('aparece'); el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 5) * .06 + 's'); io.observe(el); }));

  /* ---- navegación ---- */
  const isla = $('.isla'), donde = $('.isla-donde'), texto = $('span', donde), menu = $('.isla-links'), enlaces = $$('a', menu), secciones = $$('[data-nombre]');
  let abierta = false, ahora = '';
  function abrir(si) { abierta = si; isla.classList.toggle('abierta', si); donde.setAttribute('aria-expanded', si); isla.style.height = si ? 50 + menu.scrollHeight + 'px' : ''; }
  donde.addEventListener('click', () => abrir(!abierta));
  addEventListener('pointerdown', e => { if (abierta && !isla.contains(e.target)) abrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierta) { abrir(false); donde.focus(); } });
  const claras = $$('.detalle,.proceso'), escP = $('[data-escena=porton]'), cubre = (el, y) => { const b = el.getBoundingClientRect(); return b.top <= y && b.bottom > y; };
  const solu = $('.soluciones'), tapa = () => { const b = solu.getBoundingClientRect(); return b.top <= 46 && b.bottom > innerHeight * .34; };          // en «Mira lo que podemos construir» el menú se esconde para no tapar nada; vuelve al pasar de la sección
  function ubicar() {
    isla.classList.toggle('fuera', !abierta && tapa());
    isla.classList.toggle('clara', claras.some(el => cubre(el, 38)) || (cubre(escP, 38) && __escenas.de.porton.t > 1.62));
    let s = null; for (const el of secciones) if (el.getBoundingClientRect().top <= innerHeight * .5) s = el;
    const nombre = s ? s.dataset.nombre : 'Menú'; if (nombre === ahora) return; ahora = nombre; texto.textContent = nombre;
    donde.setAttribute('aria-label', 'Menú. Estás en: ' + (nombre === 'Menú' ? 'Inicio' : nombre));
    enlaces.forEach(a => s && a.hash === '#' + s.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  window.alPintar = ubicar;
  const ir = (el, foco) => { const y = el.matches('.explora') ? armado.y() : Math.max(0, el.getBoundingClientRect().top + scrollY - (el.matches('.hero,#proyecto,#soluciones') ? 0 : 10)); if (Math.abs(y - scrollY) < innerHeight * 2.6) deslizar(y); else scrollTo({ top: y, behavior: 'instant' }); if (foco) foco.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.hash.length < 2) return; const d = $(a.hash); if (!d) return;
    e.preventDefault(); if (abierta) abrir(false);
    if (a.dataset.demo) { abrirDemo(a.dataset.demo); muestra.mira(); }
    if (a.dataset.tema) conectar(a.dataset.tema, false);
    if (a.dataset.demo) { const t = $('#tab-' + a.dataset.demo); ir($('.explora'), t); return; }
    ir(d, a.hash === '#contacto' ? $('h2', d) : null); if (a.hash !== '#contacto') { d.tabIndex = -1; d.focus({ preventScroll: true }); }
  });

  /* ---- sectores y proceso ---- */
  const filas = $$('.sectores li'), linea = $('.linea'), pasos = $$('.linea li'); let obj = 0, p = 0, corre = false;
  function poner() { const ver = chico.matches, r = linea.getBoundingClientRect(); linea.style.setProperty('--p', p.toFixed(4)); linea.style.setProperty('--largo', (ver ? linea.offsetHeight : linea.offsetWidth) + 'px'); pasos.forEach((li, i) => { const q = ver ? (li.getBoundingClientRect().top - r.top) / r.height : i / pasos.length; li.classList.toggle('ya-va', p >= q - .004); }); }
  function avanzar() { p += (obj - p) * .14; if (Math.abs(obj - p) < .0008) p = obj; poner(); if (p !== obj) requestAnimationFrame(avanzar); else corre = false; }
  function leer() {
    ubicar(); const H = innerHeight, r = linea.getBoundingClientRect();
    if (r.bottom > -H && r.top < 2 * H) { obj = chico.matches ? lim((H * .62 - r.top) / r.height) : lim((H * .82 - r.top) / (H * .55)); if (!corre) { corre = true; requestAnimationFrame(avanzar); } }
    const u = filas[0].parentElement.getBoundingClientRect();
    if (u.bottom > 0 && u.top < H) { let m = null, d0 = 1e9; filas.forEach(li => { const b = li.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - H * .5); if (d < d0) { d0 = d; m = li; } }); filas.forEach(li => li.classList.toggle('luz', li === m)); }
  }
  let pend = false; addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; leer(); }); } }, { passive: true });
  addEventListener('resize', leer); leer(); document.fonts && document.fonts.ready.then(leer);

  /* ---- contacto: el mensaje se arma solo, respeta lo que la persona escriba y recuerda qué probó ---- */
  const form = $('#diagnostico'), msj = $('#mensaje'), enviar = $('#enviar'), rearmar = $('#rearmar'), nota = $('.nota'), tit = $('.con-cab h2'), base = enviar.href.split('?')[0];
  const TEMAS = {          // por cada área: título, qué se marca y cómo se nombra en el mensaje
    web: ['¿Cómo debería verse tu negocio en internet?', 'que me encuentren en internet', 'páginas web'], landing: ['¿Qué quieres lanzar o promocionar?', 'que me encuentren en internet', 'landing pages'],
    pedidos: ['¿Cómo sería recibir los pedidos de tu negocio así?', 'recibir pedidos', 'catálogos y pedidos'], citas: ['¿Cómo organizaríamos las reservas de tu negocio?', 'organizar citas', 'reservas y citas'],
    operacion: ['¿Qué te gustaría controlar mejor en tu negocio?', 'controlar el inventario', 'inventarios'], panel: ['¿Qué quieres administrar desde un solo lugar?', 'administrar todo en un solo lugar', 'paneles administrativos'],
    dashboard: ['¿Qué números de tu negocio quieres ver claros?', 'ver mis números claros', 'dashboards'], sistema: ['¿Qué partes de tu negocio quieres conectar?', 'administrar todo en un solo lugar', 'sistemas completos'],
    auto: ['¿Qué tareas quieres dejar de hacer a mano?', 'dejar de hacer tareas manuales', 'automatizaciones'] };
  const IDEAS = [          // ejemplos que se escriben solos: negocio que se enciende, qué se marca y las dos frases
    ['un restaurante', ['recibir pedidos'], 'Tengo un restaurante.', 'Los pedidos me llegan por partes al chat y quiero recibirlos completos.'],
    ['una peluquería o spa', ['organizar citas'], 'Tengo una peluquería.', 'Quiero que mis clientes reserven solos, sin llamarme.'],
    ['un comercio', ['controlar el inventario'], 'Tengo una papelería.', 'Quiero saber qué se está acabando antes de quedarme sin producto.'],
    ['un negocio', ['que me encuentren en internet'], 'Soy fisioterapeuta.', 'Quiero una página donde me encuentren y me escriban.'],
    ['un gimnasio o academia', ['dejar de hacer tareas manuales'], 'Tengo una academia.', 'Quiero que los recordatorios de pago salgan solos cada mes.'],
    ['un negocio de mascotas', ['ordenar la información de mis clientes'], 'Tengo una veterinaria.', 'Quiero ver la historia de cada mascota en un solo lugar.'],
    ['un comercio', ['ver mis números claros'], 'Tengo dos locales.', 'Quiero ver las ventas de ambos sin hacer cuentas a mano.'],
    ['un gimnasio o academia', ['administrar todo en un solo lugar'], 'Tengo un gimnasio.', 'Quiero manejar alumnos, pagos y horarios desde un solo lugar.'],
    ['un restaurante', ['recibir pedidos', 'controlar el inventario'], 'Tengo un restaurante.', 'Quiero recibir pedidos en línea y que se descuenten del inventario.'],
    ['un negocio de mascotas', ['organizar citas'], 'Tengo una peluquería canina.', 'Anoto las citas en una libreta y quiero organizarlas.'],
    ['un comercio', ['que me encuentren en internet'], 'Tengo una ferretería.', 'Mi página está desactualizada y quiero que se vea bien en el celular.'],
    ['un comercio', ['recibir pedidos'], 'Vendo postres por encargo.', 'Quiero un catálogo donde cada cliente arme su pedido.'],
    ['una peluquería o spa', ['dejar de hacer tareas manuales'], 'Tengo un centro de estética.', 'Quiero que la confirmación de cada cita se envíe sola.'],
    ['un restaurante', ['ver mis números claros'], 'Tengo una cafetería.', 'Quiero saber qué se vende más y a qué horas.'],
    ['un comercio', ['administrar todo en un solo lugar'], 'Tengo una tienda de ropa.', 'Quiero ver pedidos, clientes y productos en la misma pantalla.'],
    ['un gimnasio o academia', ['organizar citas'], 'Tengo una academia de baile.', 'Quiero que mis alumnos separen su clase en línea.']];
  const pieMsj = $('.pie-msj'), espera = ms => new Promise(r => setTimeout(r, ms));
  let propio = false, tocado = false, tema = '', solos = true, turno = 0, cual = 0, reloj = 0;
  const junta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const enlace = t => { enviar.href = base + '?text=' + encodeURIComponent(t.trim() || 'Hola APEX.'); };
  function compone() {
    const d = new FormData(form), tipo = d.get('tipo'), m = d.getAll('meta');
    return 'Hola APEX.' + (tipo ? ` Tengo ${tipo}.` : '') + (m.length ? ` Quiero ${junta(m)}.` : ' Quiero solicitar un diagnóstico' + (tipo ? '.' : ' para mi negocio.')) + (tema ? ` Vi el ejemplo de ${TEMAS[tema][2]} en la página.` : '');
  }
  function escribe(t) {          // conserva lo que coincide y escribe el resto
    clearInterval(reloj); let k = 0; const v = msj.value, n = () => Math.max(1, Math.round((t.length - k) / 14)); while (k < t.length && t[k] === v[k]) k++;
    reloj = setInterval(() => { k = Math.min(t.length, k + n()); msj.value = t.slice(0, k); if (k >= t.length) clearInterval(reloj); }, 18);
  }
  function armar(ya) { if (propio) return; const t = compone(); enlace(t); if (solos) return; if (ya) { clearInterval(reloj); msj.value = t; } else escribe(t); }

  /* ejemplos: se escriben y se borran solos mientras nadie toque el formulario. Van como texto de guía, así nunca se envían por error */
  const encender = (n, v, si) => $(`input[name=${n}][value="${v}"]`, form).parentElement.classList.toggle('prueba', si);
  async function ejemplos() {
    const yo = ++turno, INI = 'Hola APEX. ', vale = () => solos && yo === turno, pinta = (t, c = '|') => { msj.placeholder = t + c; };
    pieMsj.textContent = 'Son ejemplos. Escribe aquí el tuyo.';
    while (vale()) {
      const lista = IDEAS.filter(q => !tema || q[1].includes(TEMAS[tema][1])), [tipo, metas, a, b] = lista[cual++ % lista.length], t = INI + a + ' ' + b;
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
  msj.addEventListener('blur', () => { if (!msj.value.trim()) { propio = false; rearmar.hidden = true; armar(); } });
  enviar.addEventListener('click', () => { detener(); armar(true); });

  function conectar(k, demo) {
    if (tema === k || (demo && tocado)) { return; } const [t, meta] = TEMAS[k], antes = tema && TEMAS[tema][1]; tema = k; tit.textContent = t;
    if (!tocado) { $$('input[name=meta]', form).forEach(i => { if (i.value === antes) i.checked = false; if (i.value === meta) i.checked = true; }); const et = $(`input[name=meta][value="${meta}"] + span`, form).textContent; nota.textContent = `Marcamos “${et}” por el área que exploraste. Puedes cambiarlo.`; }
    armar();
  }
  addEventListener('apex:tema', e => { if (!muestra.actua) conectar(e.detail.tema, true); });
  form.addEventListener('change', e => { if (e.target === msj) return; detener(); if (e.target.name === 'meta') { tocado = true; nota.textContent = ''; } armar(); });
  msj.addEventListener('input', () => { clearInterval(reloj); propio = true; rearmar.hidden = false; enlace(msj.value); });
  rearmar.addEventListener('click', () => { propio = false; rearmar.hidden = true; armar(true); msj.focus(); });
  form.addEventListener('submit', e => e.preventDefault()); armar();
})();

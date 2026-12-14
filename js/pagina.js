/* Movimiento, navegación, video, proceso y contacto conectado con lo que se exploró. Va después de escenas.js y demos.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), raiz = document.documentElement, conMov = () => raiz.dataset.mov === 'si';
  const chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');

  /* ---- video de la portada: carga después de la página y descansa fuera de pantalla ---- */
  const v = $('#intro'), boton = $('.mov'), INICIO = 11.5;           // arranca con el logo completo, igual que la imagen de espera
  let aLaVista = true, cargado = false;
  function video() {
    if (!conMov() || !aLaVista) { v.pause(); return; }
    if (!cargado) { cargado = true; v.src = !chico.matches && v.dataset.grande && innerWidth * devicePixelRatio > 1500 ? v.dataset.grande : v.dataset.src; v.addEventListener('loadedmetadata', () => { v.currentTime = INICIO; }, { once: true }); v.load(); }
    const p = v.play(); if (p) p.catch(() => {});
  }
  v.addEventListener('timeupdate', () => v.parentElement.classList.toggle('cerca', v.currentTime < 9.5 || v.currentTime > 12.85));      // tomas de cerca: el video se funde más con el texto
  function rotulo() { $('span', boton).textContent = conMov() ? 'Pausar animaciones' : 'Activar animaciones'; }
  boton.addEventListener('click', () => { const m = conMov() ? 'no' : 'si'; raiz.dataset.mov = m; try { localStorage.setItem('apex-mov', m); } catch (e) {} rotulo(); $$('.aparece').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('ya'); }); __escenas.medir(); __escenas.prender(); leer(); video(); });
  new IntersectionObserver(es => { aLaVista = es[0].isIntersecting; if (document.readyState === 'complete') video(); }).observe(v);
  document.readyState === 'complete' ? video() : addEventListener('load', video);
  rotulo();

  /* ---- entradas ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('ya'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  ['.problemas .intro>*', '.filas li', '.sol-cab>*', '.explora>*', '.det-cab>*', '.ruta li', '.det-tres>div', '.det-img>*', '.guia', '.sectores h2', '.pro-cab>*', '.alcance>*', '.porque>h2', '.porque li', '.preguntas>h2', 'details', '.con-cab>*'].forEach(s => $$(s).forEach(el => { el.classList.add('aparece'); el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 5) * .06 + 's'); io.observe(el); }));

  /* ---- navegación ---- */
  const isla = $('.isla'), donde = $('.isla-donde'), texto = $('span', donde), menu = $('.isla-links'), enlaces = $$('a', menu), secciones = $$('[data-nombre]');
  let abierta = false, ahora = '';
  function abrir(si) { abierta = si; isla.classList.toggle('abierta', si); donde.setAttribute('aria-expanded', si); isla.style.height = si ? 50 + menu.scrollHeight + 'px' : ''; }
  donde.addEventListener('click', () => abrir(!abierta));
  addEventListener('pointerdown', e => { if (abierta && !isla.contains(e.target)) abrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierta) { abrir(false); donde.focus(); } });
  const claras = $$('.detalle,.proceso'), escP = $('[data-escena=porton]'), cubre = (el, y) => { const b = el.getBoundingClientRect(); return b.top <= y && b.bottom > y; };
  function ubicar() {
    isla.classList.toggle('clara', claras.some(el => cubre(el, 38)) || (conMov() && cubre(escP, 38) && __escenas.de.porton.t > 1.62));
    let s = null; for (const el of secciones) if (el.getBoundingClientRect().top <= innerHeight * .5) s = el;
    const nombre = s ? s.dataset.nombre : 'Menú'; if (nombre === ahora) return; ahora = nombre; texto.textContent = nombre;
    donde.setAttribute('aria-label', 'Menú. Estás en: ' + (nombre === 'Menú' ? 'Inicio' : nombre));
    enlaces.forEach(a => s && a.hash === '#' + s.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  window.alPintar = ubicar;
  const ir = (el, foco) => { const y = Math.max(0, el.getBoundingClientRect().top + scrollY - (el.matches('.hero,#proyecto') ? 0 : el.matches('.explora,.panel') ? 84 : 10)); scrollTo({ top: y, behavior: conMov() && Math.abs(y - scrollY) < innerHeight * 2.6 ? 'smooth' : 'auto' }); if (foco) foco.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.hash.length < 2) return; const d = $(a.hash); if (!d) return;
    e.preventDefault(); if (abierta) abrir(false);
    if (a.dataset.demo) abrirDemo(a.dataset.demo);
    if (a.dataset.tema) conectar(a.dataset.tema, false);
    if (a.dataset.demo) { const t = $('#tab-' + a.dataset.demo); ir(chico.matches ? $('#panel-' + a.dataset.demo) : $('.explora'), t); return; }
    ir(d, a.hash === '#contacto' ? $('h2', d) : null); if (a.hash !== '#contacto') { d.tabIndex = -1; d.focus({ preventScroll: true }); }
  });

  /* ---- sectores y proceso ---- */
  const filas = $$('.sectores li'), linea = $('.linea'), pasos = $$('.linea li'); let obj = 0, p = 0, corre = false;
  function poner() { const ver = chico.matches, r = linea.getBoundingClientRect(); linea.style.setProperty('--p', p.toFixed(4)); linea.style.setProperty('--largo', (ver ? linea.offsetHeight : linea.offsetWidth) + 'px'); pasos.forEach((li, i) => { const q = ver ? (li.getBoundingClientRect().top - r.top) / r.height : i / pasos.length; li.classList.toggle('ya-va', p >= q - .004); }); }
  function avanzar() { p += (obj - p) * .14; if (Math.abs(obj - p) < .0008) p = obj; poner(); if (p !== obj) requestAnimationFrame(avanzar); else corre = false; }
  function leer() {
    ubicar(); const H = innerHeight, r = linea.getBoundingClientRect();
    if (!conMov()) { p = obj = 1; poner(); }
    else if (r.bottom > -H && r.top < 2 * H) { obj = chico.matches ? lim((H * .62 - r.top) / r.height) : lim((H * .82 - r.top) / (H * .55)); if (!corre) { corre = true; requestAnimationFrame(avanzar); } }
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
  let propio = false, tocado = false, tema = '';
  const junta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const enlace = () => { enviar.href = base + '?text=' + encodeURIComponent(msj.value.trim() || 'Hola APEX.'); };
  function armar() {
    if (propio) return; const d = new FormData(form), tipo = d.get('tipo'), m = d.getAll('meta');
    msj.value = 'Hola APEX.' + (tipo ? ` Tengo ${tipo}.` : '') + (m.length ? ` Quiero ${junta(m)}.` : ' Quiero solicitar un diagnóstico' + (tipo ? '.' : ' para mi negocio.')) + (tema ? ` Vi el ejemplo de ${TEMAS[tema][2]} en la página.` : '');
    enlace();
  }
  function conectar(k, demo) {
    if (tema === k || (demo && tocado)) { return; } const [t, meta] = TEMAS[k], antes = tema && TEMAS[tema][1]; tema = k; tit.textContent = t;
    if (!tocado) { $$('input[name=meta]', form).forEach(i => { if (i.value === antes) i.checked = false; if (i.value === meta) i.checked = true; }); const et = $(`input[name=meta][value="${meta}"] + span`, form).textContent; nota.textContent = `Marcamos “${et}” por el área que exploraste. Puedes cambiarlo.`; }
    armar();
  }
  addEventListener('apex:tema', e => conectar(e.detail.tema, true));
  form.addEventListener('change', e => { if (e.target === msj) return; if (e.target.name === 'meta') { tocado = true; nota.textContent = ''; } armar(); });
  msj.addEventListener('input', () => { propio = true; rearmar.hidden = false; enlace(); });
  rearmar.addEventListener('click', () => { propio = false; rearmar.hidden = true; armar(); msj.focus(); });
  form.addEventListener('submit', e => e.preventDefault()); armar();
})();

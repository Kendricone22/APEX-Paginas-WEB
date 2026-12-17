/* Movimiento, navegación, experiencias y proceso. Va después de escenas.js, armado.js y muestra.js, y antes de caso.js y contacto.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');

  /* ---- entradas ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('ya'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  ['.elige .intro>*', '.filas li', '.sectores li', '.det-cab>*', '.ruta li', '.det-tres>div', '.det-img>*', '.exp-cab>*', '.exp-media', '.exp-dice>*', '.pro-cab>*', '.alcance>*', '.quien>*', '.porque li', '.preguntas>h2', 'details', '.con-cab>*'].forEach(s => $$(s).forEach(el => { el.classList.add('aparece'); el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 5) * .06 + 's'); io.observe(el); }));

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
    isla.classList.toggle('clara', claras.some(el => cubre(el, 38)) || (cubre(escP, 38) && !!window.__escenas && __escenas.de.porton.t > 1.62));
    let s = null; for (const el of secciones) if (el.getBoundingClientRect().top <= innerHeight * .5) s = el;
    const nombre = s ? s.dataset.nombre : 'Menú'; if (nombre === ahora) return; ahora = nombre; texto.textContent = nombre;
    donde.setAttribute('aria-label', 'Menú. Estás en: ' + (nombre === 'Menú' ? 'Inicio' : nombre));
    enlaces.forEach(a => s && a.hash === '#' + s.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  window.alPintar = ubicar;
  /* a una demostración se llega con la escena ya terminada, sin recorrerla. En celular, si hay un caso elegido, se deja arriba lo que explica ese caso */
  const zona = $('.explora'), hilo = $('.hilo'), altura = () => !window.armado ? zona.getBoundingClientRect().top + scrollY - 14 : armado.y(chico.matches && !hilo.hidden ? hilo.offsetTop : 0);
  const ir = (el, foco, ya) => { const y = el === zona ? altura() : Math.max(0, el.getBoundingClientRect().top + scrollY - (el.matches('.hero,#proyecto,.exp') ? 0 : el.matches('.entrada') ? 96 : 10)); if (!ya && window.deslizar && Math.abs(y - scrollY) < innerHeight * 2.6) deslizar(y); else scrollTo({ top: y, behavior: 'instant' }); if (foco) foco.focus({ preventScroll: true }); };
  const destino = hash => { const d = hash.length > 1 && $(hash); return d && d.id === 'soluciones' ? zona : d; };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const d = destino(a.hash); if (!d) return;
    e.preventDefault(); if (abierta) abrir(false);
    if (window.caso && (a.dataset.necesidad || a.dataset.sector)) caso.elige(a.dataset);
    if (a.dataset.demo && window.abrirDemo) { abrirDemo(a.dataset.demo); if (window.muestra && muestra.mira) muestra.mira(); }          // si alguna pieza no cargó, el enlace igual lleva a su lugar
    if (a.dataset.tema && window.contacto) contacto.conecta(a.dataset.tema);
    if (d === zona) { ir(d, $('#tab-' + (a.dataset.demo || $('[role=tab][aria-selected=true]').id.slice(4)))); return; }
    const t = a.dataset.volver && $(a.dataset.volver); if (t) { ir(t.closest('.entrada'), t); return; }
    ir(d, a.hash === '#contacto' ? $('h2', d) : null); if (a.hash !== '#contacto') { d.tabIndex = -1; d.focus({ preventScroll: true }); }
  });
  /* quien llega con un enlace a una parte (por ejemplo, al volver de Pulpa o Niebla) aparece ahí, aunque las escenas cambien de alto al cargar */
  const entrada = (performance.getEntriesByType('navigation')[0] || {}).type; let mando = false; ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { mando = true; }, { passive: true, once: true }));
  const llega = () => { const d = !mando && entrada !== 'reload' && entrada !== 'back_forward' && destino(location.hash); if (d) ir(d, null, true); };
  if (location.hash.length > 1) { llega(); addEventListener('load', () => { llega(); setTimeout(llega, 350); }); document.fonts && document.fonts.ready.then(llega); }

  /* ---- experiencias: el clip se baja solo al acercarse. Con ahorro de datos o mala señal se queda la imagen ---- */
  const red = navigator.connection || {}, liviano = red.saveData || /2g|3g/.test(red.effectiveType || '');
  $$('.exp-media video').forEach(v => {
    if (liviano || !v.canPlayType) return; let puesto = false;
    const pone = () => { puesto = true; v.src = v.dataset.src; v.muted = true; v.addEventListener('playing', () => v.classList.add('ya'), { once: true }); v.addEventListener('error', () => v.classList.remove('ya')); };
    new IntersectionObserver(es => { const si = es[es.length - 1].isIntersecting; if (si && !puesto) pone(); if (!puesto) return; if (si) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }, { rootMargin: '25% 0px' }).observe(v.parentElement);
  });

  /* ---- tipos de negocio y proceso ---- */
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
})();

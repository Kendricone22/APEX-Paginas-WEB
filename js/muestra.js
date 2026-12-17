/* Las demostraciones se usan solas al llegar con el scroll, para que se note que se pueden tocar sin tener que decirlo.
   Un cursor (o un dedo, en celular) hace clics de verdad en lo que esté a la vista. Si la persona pasa el ratón por un botón, espera;
   si hace clic o usa el teclado, se quita para siempre. Nunca mueve la página ni cuenta como que la persona exploró un área. Va después de panel.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const zona = $('.explora'), caja = $('.paneles'), chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)'), FIN = {};
  const M = window.muestra = { actua: false };

  /* qué hace en cada área: [selector, cuál, cuánto espera después, cómo]. «cuál» es el número, o una fracción para escoger uno al azar.
     'mira' solo pasa el cursor por encima (nunca frena el recorrido); 'cel' solo aplica cuando los dos lados no caben juntos. Cada visita cambia un poco */
  const r = Math.random, dos = n => { const a = Math.floor(r() * n); return [a, (a + 1 + Math.floor(r() * (n - 1))) % n]; }, veces = {};
  const PASOS = {
    web: () => [['.sitio-nav button', 1, 350], ['.s-tres li', 0, 130, 'mira'], ['.s-tres li', 1, 130, 'mira'], ['.s-tres li', 2, 250, 'mira'], ['.vista button', 1, 900], ['.sitio-nav button', 2, 750], ['.vista button', 0, 650], ['.sitio .s-btn', 0, 900], ['.sitio-nav button', 0, 600]],
    landing: () => { const [a, b] = dos(2); return [['.l-form .op', a, 350], ['.l-form .btn', 0, 450], ['.interesados li', 0, 550, 'mira'], ['.l-form .op', b, 350], ['.l-form .btn', 0, 450], ['.interesados li', 0, 250, 'mira'], ['.interesados li', 1, 600, 'mira']]; },
    pedidos: () => { const [a, b] = veces.pedidos > 1 ? dos(4) : [3, 1]; return [['.prod', a, 350], ['.prod', (a + 2) % 4, 350, 'cel'], ['.ficha-prod .op', 1, 300], ['.ficha-prod .mas button', 1, 300], ['.ficha-prod .btn', 0, 750], ['.prod', b, 350], ['.ficha-prod .op', r(), 300], ['.ficha-prod .btn', 0, 750], ['.cambia button', 1, 600, 'cel'], ['.carrito .btn', 0, 350], ['.burbuja', 0, 1200, 'mira']]; },
    citas: () => [['.grandes .op', r(), 400], ['.paso .dias button', r(), 350], ['.paso .horas .op:not([disabled])', r(), 350], ['.paso .fin .btn', 0, 500], ['.paso .fin .btn', 0, 650], ['.ver', 0, 1500, 'cel'], ['.cita.nueva', 0, 1100, 'mira']],
    operacion: () => [['button[data-i="2"][data-d="-1"]', 0, 250], ['button[data-i="2"][data-d="-1"]', 0, 500], ['button[data-i="0"][data-d="-1"]', 0, 300], ['.filtros button', 1, 800], ['button[data-i="3"][data-d="1"]', 0, 300], ['button[data-i="3"][data-d="1"]', 0, 800], ['.filtros button', 0, 700]],
    panel: () => [['.zona', 2, 250, 'mira'], ['.zona', 5, 350, 'mira'], ['.pn-nuevo-pedido', 0, 1300], ['.pn-campana', 0, 900], ['[data-g]', 1, 950], ['.zona', 7, 250, 'mira'], ['.zona', 9, 900], ['.pn-atras', 0, 700]],
    dashboard: () => [['.barras button', 1, 120, 'mira'], ['.barras button', 5, 400, 'mira'], ['[data-per]', 2, 600], ['.barras button', 3 + Math.floor(r() * 4), 150, 'mira'], ['.barras button', 11, 450, 'mira'], ['[data-can]', 1 + Math.floor(r() * 2), 800], ['[data-per]', 1, 650], ['.barras button', 3, 450, 'mira'], ['.ver-tabla', 0, 1100], ['.ver-tabla', 0, 500]],
    sistema: () => { const [a, b] = dos(3), M = ['inventario', 'caja', 'clientes', 'reportes'].map(m => [`.modulo[data-m=${m}]`, 0, 0, 'mira']); return [['.s-ventas .op', a, 350], ['.s-ventas .btn', 0, 60], ...M, ['.s-ventas .op', b, 350], ['.s-ventas .btn', 0, 1700]]; },
    auto: () => [['[data-caso]', r(), 400], ['.a-ir', 0, 150], ...[1, 2, 3, 4].map(i => ['.flujo li', i, 90, 'mira']), ['.a-fin', 0, 1300, 'mira']] };
  const AREAS = ['web', 'landing', 'pedidos', 'citas', 'operacion', 'panel', 'dashboard', 'sistema', 'auto'];
  const primero = (s, d) => [...$$(s, d)].slice(0, 1);
  const DEJAR = {            // devuelve cada demostración a como estaba
    web: d => [...primero('.sitio-nav button', d), ...primero('.vista button', d)], dashboard: d => [...($('.g-tabla', d).hidden ? [] : primero('.ver-tabla', d)), ...primero('[data-per]', d), ...primero('[data-can]', d)], auto: d => primero('[data-caso]', d), panel: d => primero('[data-g]', d), operacion: d => primero('.filtros button', d) };
  function dejar(k) {
    const d = $('#demo-' + k);
    if (k === 'citas') { const c = $('.aviso button', d); if (c) clic(c); for (let i = 0; i < 3 && $('.paso', d).dataset.p !== '1'; i++) clic($('.volver', d)); const h = $('.negocio .dias button', d); if (h) clic(h); }
    else if (k === 'pedidos') { const v = $('.carrito .volver', d); if (v) clic(v); for (let i = 0, q; i < 9 && (q = $('.quitar', d)); i++) clic(q); clic($('.prod', d)); }
    else (DEJAR[k] ? DEJAR[k](d) : []).forEach(clic);
    d.dispatchEvent(new Event('muestra:dejar'));          // inventario, landing y sistema vuelven a sus cantidades del comienzo
    const lado = $('.cambia button', d); if (lado) clic(lado);
  }

  /* ---- el cursor ---- */
  const mano = document.createElement('div'); mano.className = matchMedia('(hover:none)').matches ? 'mano dedo' : 'mano'; mano.setAttribute('aria-hidden', 'true');
  mano.innerHTML = '<i></i><svg viewBox="0 0 24 24"><path d="M4 2.5 19.4 14l-6.7 1-3.5 5.9Z"/></svg>'; zona.append(mano);
  let viva = true, cerca = false, espera = 0, turno = 0, x = null, y = 0, despierta = null;
  const dedo = mano.classList.contains('dedo');
  const pausa = ms => new Promise(r => setTimeout(r, ms)), ver = si => { mano.classList.toggle('ve', si); if (!si) encima(null); };
  const libre = () => cerca && armado.fija() && !document.hidden && performance.now() > espera;
  const cabe = el => { const r = el.getBoundingClientRect(), c = r.top + r.height / 2; return r.width > 0 && c > 24 && c < innerHeight - 34; };
  const punto = el => { const r = el.getBoundingClientRect(), z = zona.getBoundingClientRect(); return [r.left - z.left + (dedo ? r.width - Math.min(r.width * .3, 30) : r.width * .78), r.top - z.top + r.height * (dedo ? .6 : .7)]; };
  const poner = () => { mano.style.translate = `${x}px ${y}px`; };
  let bajo = null, grafico = null;          // lo que queda debajo del cursor se ilumina y las gráficas muestran su dato, como con un ratón de verdad
  function encima(el) {
    if (el === bajo) return; if (bajo) bajo.classList.remove('sobre'); bajo = el; if (el) el.classList.add('sobre');
    const g = el && el.closest('.grafica,.pn-graf'); if (grafico && g !== grafico) grafico.dispatchEvent(new PointerEvent('pointerleave')); grafico = g;
    if (g) ['pointerover', 'pointermove'].forEach(t => el.dispatchEvent(new PointerEvent(t, { bubbles: true })));
  }
  function roza() { if (dedo) return; const z = zona.getBoundingClientRect(), q = document.elementFromPoint(z.left + x + 1, z.top + y + 1), e = q && q.closest('button,.zona,li,.cita,.modulo'); encima(e && zona.contains(e) && !e.disabled ? e : null); }
  function clic(el) {          // clic real, sin robarle el foco a nadie
    const f = document.activeElement; M.actua = true; try { el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); } finally { M.actua = false; }
    const a = document.activeElement; if (a !== f) { if (f && f !== document.body && f.isConnected) f.focus({ preventScroll: true }); else if (a) a.blur(); }
  }
  const mueve = el => new Promise(listo => {
    const [mx, my] = punto(el); if (x === null || !mano.classList.contains('ve')) { x = Math.min(zona.clientWidth - 40, mx + 110); y = my + 90; poner(); }
    const x0 = x, y0 = y, lejos = Math.hypot(mx - x0, my - y0), dura = Math.min(700, 250 + lejos * .55) * (.9 + r() * .25), comba = (r() < .5 ? -1 : 1) * Math.min(46, lejos * .13) * (.5 + r() * .6); let t0 = 0, n = 0; ver(true);
    const paso = t => {
      if (!viva || !libre() || !el.isConnected) return listo(false); t0 = t0 || t; const u = Math.min(1, (t - t0) / dura), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, [a, b] = punto(el);
      x = x0 + (a - x0) * e; y = y0 + (b - y0) * e; if (lejos > 1) { const s = Math.sin(Math.PI * e) * comba / lejos; x -= (my - y0) * s; y += (mx - x0) * s; } poner(); if (n++ % 2 || u === 1) roza(); if (u < 1) requestAnimationFrame(paso); else listo(true);
    };
    requestAnimationFrame(paso);
  });
  async function toca(yo, busca, solo) {       // espera a que se vea, va y hace clic. Si la persona volvió a la escena, o lleva rato sin verse y se puede pasar a otra área, devuelve false
    let oculto = 0;
    for (;;) {
      if (!viva || yo !== turno) throw FIN; if (!solo && !armado.fija()) return false;
      const el = busca();
      if (el && libre() && cabe(el)) {
        if (await mueve(el)) {
          mano.animate([{ scale: 1 }, { scale: .82 }, { scale: 1 }], { duration: 240 }); $('i', mano).animate([{ opacity: .9, transform: 'scale(.25)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 520, easing: 'ease-out' });
          if (!el.matches('.zona')) el.animate([{ scale: 1 }, { scale: .965 }, { scale: 1 }], { duration: 240 }); await pausa(100);
          if (viva && yo === turno && el.isConnected && libre()) { clic(el); if (!dedo) setTimeout(() => { if (mano.classList.contains('ve')) roza(); }, 60); return true; }
        }
      } else { ver(false); if (libre() && !solo && cambiable()) { oculto += 150; if (oculto > 1100) return false; } }
      if (!cerca) await new Promise(r => { despierta = r; }); else await pausa(150);          // lejos de la sección no gasta nada
    }
  }

  /* ---- el paseo: al llegar va a Catálogos y pedidos, lo usa, y sigue con las demás áreas al azar, sin repetir hasta haberlas visto todas. No se cansa ---- */
  const abierta = () => $('[role=tab][aria-selected=true]', zona).id.slice(4), pest = k => $('#tab-' + k);
  const cambiable = () => cabe(pest(abierta())) && caja.getBoundingClientRect().top > -40;           // solo cambia de área si se ve el comienzo: así nada salta en la página
  let bolsa = [];
  function llena(k) { bolsa = AREAS.filter(q => q !== k); for (let i = bolsa.length; i > 1;) { const j = Math.floor(r() * i--); [bolsa[i], bolsa[j]] = [bolsa[j], bolsa[i]]; } }
  function siguiente(k) { if (!bolsa.length) llena(k); return bolsa.pop(); }
  async function usa(yo, k, solo) {
    const d = $('#demo-' + k); veces[k] = (veces[k] || 0) + 1;
    for (const [s, n, ms, como] of PASOS[k]()) {
      if (como === 'cel' && !chico.matches) continue;
      const busca = () => { const L = $$(s, d).filter(e => e.getClientRects().length); return Number.isInteger(n) ? L[n] : L[Math.floor(n * L.length)]; };
      if (como === 'mira') {
        if (!viva || yo !== turno) throw FIN; const el = busca(); if (!el || !libre() || !cabe(el)) continue;
        if (dedo) { if (!el.matches('.barras button')) { await pausa(ms); continue; } if (!await toca(yo, busca, solo)) return; } else await mueve(el);
      } else if (!await toca(yo, busca, solo)) return;
      await pausa(ms);
    }
  }
  async function pasea(solo) {
    const yo = ++turno; let k = null; voz(false);
    try {
      for (;;) {
        const llega = !armado.fija(); await armado.listo(); await pausa(llega ? 500 : 120);
        for (; !solo && viva && yo === turno && !libre();) { ver(false); if (!cerca) await new Promise(r => { despierta = r; }); else await pausa(150); }
        if (!viva || yo !== turno) throw FIN;
        const a = abierta(), recien = !solo && (k === null || llega || a !== k);          // viene de la escena del scroll
        if (!recien) { await usa(yo, a, solo); if (solo) { if (viva && yo === turno) { ver(false); caja.style.minHeight = ''; voz(true); } return; } if (!armado.fija()) { dejar(a); k = null; continue; } }
        k = a; if (recien && a === 'pedidos') { llena(a); await usa(yo, a); if (!armado.fija()) { dejar(a); k = null; continue; } }
        if (!cambiable()) { ver(false); await pausa(1300); if (!viva || yo !== turno) throw FIN; if (armado.fija() && !cambiable()) { dejar(a); await pausa(600); } if (recien) k = null; continue; }
        if (!chico.matches) caja.style.minHeight = Math.max(parseFloat(caja.style.minHeight) || 0, caja.offsetHeight) + 'px';
        let sig; if (recien && a !== 'pedidos') { sig = 'pedidos'; llena(sig); } else sig = siguiente(a);
        centrarTab(pest(sig), true); await pausa(chico.matches ? 460 : 60); if (!await toca(yo, () => pest(sig))) { k = null; continue; } dejar(a); k = sig; await pausa(250);
      }
    } catch (e) { if (e !== FIN) { quitar(); throw e; } }
  }

  /* ---- la persona manda ---- */
  const avisos = $$('[role=status],[aria-live]', zona).map(el => [el, el.getAttribute('aria-live')]); voz = si => avisos.forEach(([el, v]) => !si ? el.setAttribute('aria-live', 'off') : v ? el.setAttribute('aria-live', v) : el.removeAttribute('aria-live'));          // mientras lo usa el cursor, el lector de pantalla no lo lee
  function quitar() { if (!viva) return; viva = false; if (despierta) despierta(); ver(false); setTimeout(() => mano.remove(), 300); caja.style.minHeight = ''; voz(true); }
  ['click', 'keydown', 'input'].forEach(e => zona.addEventListener(e, ev => { if (ev.isTrusted && !(ev.target.closest && ev.target.closest('.hilo'))) quitar(); }, true));
  let rx = 0, ry = 0;
  zona.addEventListener('pointerdown', () => { espera = performance.now() + 2500; }, { passive: true });
  zona.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; const d = Math.hypot(e.screenX - rx, e.screenY - ry); rx = e.screenX; ry = e.screenY;
    if (d > 3 && e.target.closest('button,a,input')) { espera = performance.now() + 2500; ver(false); }
  }, { passive: true });
  M.mira = () => { if (viva) pasea(true); };       // eligió un caso o llegó por un enlace: se muestra esa demostración una vez y ya. Si elige otro caso sin haber tocado nada, se muestra la nueva
  new IntersectionObserver(es => { cerca = es[es.length - 1].isIntersecting; if (!cerca) ver(false); else if (despierta) { despierta(); despierta = null; } }).observe(zona);
  pasea(false);
})();

/* Explorador de soluciones: pestañas y tres demostraciones con datos ficticios. Nada se envía ni se guarda. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
  const nodo = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const probo = tema => dispatchEvent(new CustomEvent('apex:tema', { detail: { tema, demo: true } }));

  /* ---- pestañas ---- */
  const tabs = $$('[role=tab]'), paneles = tabs.map(t => $('#' + t.getAttribute('aria-controls')));
  const riel = $('.pestanas'), luz = $('.luz-tab');
  function centrar(t, quieta) {          // el menú se corre solo hasta la pestaña, sin mover la página
    if (!quieta) { luz.style.translate = `${t.offsetLeft}px ${t.offsetTop}px`; luz.style.width = t.offsetWidth + 'px'; luz.style.height = t.offsetHeight + 'px'; }
    const a = riel.scrollLeft, d = Math.max(0, Math.min(riel.scrollWidth - riel.clientWidth, t.offsetLeft - (riel.clientWidth - t.offsetWidth) / 2)) - a; if (Math.abs(d) < 2) return; let t0 = 0;
    const paso = t => { t0 = t0 || t; const u = Math.min(1, (t - t0) / 420); riel.scrollLeft = a + d * (1 - Math.pow(1 - u, 3)); if (u < 1) requestAnimationFrame(paso); }; requestAnimationFrame(paso);
  }
  window.centrarTab = centrar; const tono = i => { $('.soluciones').dataset.area = tabs[i].id.slice(4); dispatchEvent(new Event('apex:area')); };          // el resplandor del fondo toma el color del área (estilos.css) y la franja de «tu caso» se actualiza (caso.js)
  function elegir(i, foco, llega) {
    const antes = paneles.findIndex(p => !p.hidden), foto = !foco && !llega && antes !== i && window.armado ? armado.foto(paneles[antes]) : null; if (foco && window.armado) armado.termina();
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; paneles[k].hidden = k !== i; });
    if (foco) tabs[i].focus({ preventScroll: true }); centrar(tabs[i]); tono(i);
    if (llega && window.armado) armado.espera(paneles[i]); else if (foto) armado.arma(paneles[i], foto, !muestra.actua);
    else if (antes !== i) paneles[i].animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  const acomodar = () => { luz.style.transition = 'none'; centrar(tabs.find(t => t.getAttribute('aria-selected') === 'true')); void luz.offsetWidth; luz.style.transition = ''; }; acomodar(); addEventListener('resize', acomodar); document.fonts && document.fonts.ready.then(acomodar);
  tabs.forEach((t, i) => {
    t.addEventListener('click', ev => { elegir(i); if (chico.matches && ev.isTrusted && paneles[i].getBoundingClientRect().top > innerHeight * .42) deslizar(riel.getBoundingClientRect().top + scrollY - 14); });
    t.addEventListener('keydown', e => { const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); elegir((n + tabs.length) % tabs.length, true); });
  });
  window.ponerTab = k => { const i = tabs.findIndex(t => t.id === 'tab-' + k); tabs.forEach((t, q) => { t.setAttribute('aria-selected', q === i); t.tabIndex = q === i ? 0 : -1; paneles[q].hidden = q !== i; }); centrar(tabs[i]); tono(i); };
  window.abrirDemo = k => elegir(tabs.findIndex(t => t.id === 'tab-' + k), false, true);
  const lado = (demo, cual) => { $('.lados', demo).dataset.ver = cual; $$('.cambia button', demo).forEach(b => b.setAttribute('aria-pressed', b.dataset.lado === cual)); };
  $$('.demo').forEach(d => $$('.cambia button', d).forEach(b => b.addEventListener('click', () => lado(d, b.dataset.lado))));

  /* ================= citas ================= */
  {
    const demo = $('#demo-citas'), paso = $('.paso', demo), agenda = $('.agenda', demo), aviso = $('.aviso', demo), fecha = $('.fecha', demo), diasN = $('.negocio .dias', demo);
    const HORAS = [9, 10, 11, 12, 14, 15, 16, 17], EQUIPO = ['Sara', 'Andrés'];
    const SERV = [{ n: 'Corte', d: '45 min', b: 1, q: 'Con lavado y peinado' }, { n: 'Manicure', d: '1 hora', b: 1, q: 'Esmaltado tradicional o en gel' }, { n: 'Color', d: '2 horas', b: 2, q: 'Tinte completo o retoque de raíz' }];
    const OCUP = [[[0, 0, 1, 'Corte'], [0, 2, 2, 'Color'], [1, 1, 1, 'Manicure'], [1, 2, 1, 'Corte'], [1, 5, 2, 'Color']], [[0, 1, 2, 'Color'], [1, 1, 1, 'Corte'], [1, 4, 1, 'Manicure'], [0, 6, 1, 'Corte']],
      [[0, 0, 1, 'Manicure'], [1, 0, 1, 'Corte'], [0, 4, 2, 'Color'], [1, 4, 1, 'Corte'], [1, 7, 1, 'Corte']], [[0, 2, 1, 'Corte'], [1, 2, 2, 'Color'], [0, 5, 1, 'Manicure']], [[0, 0, 2, 'Color'], [1, 0, 1, 'Corte'], [1, 3, 1, 'Manicure'], [0, 3, 1, 'Corte'], [0, 7, 1, 'Corte'], [1, 7, 1, 'Manicure']]];
    const dias = []; for (let d = new Date(); dias.length < 5;) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); if (d.getDay()) dias.push(d); }
    const f = (d, o) => new Intl.DateTimeFormat('es-CO', o).format(d), largo = d => f(d, { weekday: 'long', day: 'numeric', month: 'long' }), corto = d => f(d, { weekday: 'short' }).replace('.', '');
    const hora = i => { const h = HORAS[i]; return (h > 12 ? h - 12 : h) + ':00'; }, horaL = i => hora(i) + (HORAS[i] < 12 ? '\u00a0a.\u00a0m.' : '\u00a0p.\u00a0m.');
    let e = { s: null, d: 0, h: null }, mias = [], ultima = null;
    const citas = d => [...OCUP[d].map(([p, i, b, n]) => ({ p, i, b, n })), ...mias.filter(m => m.d === d)];
    function libre(d, i, b) {          // primer profesional con todos los bloques libres; la tarde no continúa la mañana
      if (i + b > HORAS.length || (b === 2 && i === 3)) return -1;
      return EQUIPO.findIndex((_, p) => !citas(d).some(c => c.p === p && i < c.i + c.b && c.i < i + b));
    }
    const botonesDia = (cont, alElegir) => { cont.innerHTML = dias.map((d, i) => `<button type="button" aria-pressed="${i === e.d}" aria-label="${largo(d)}"><small>${corto(d)}</small>${d.getDate()}</button>`).join(''); $$('button', cont).forEach((b, i) => b.addEventListener('click', () => { e.d = i; e.h = null; alElegir(i); })); };
    function pintarAgenda(entra) {
      fecha.textContent = largo(dias[e.d]);
      const foco = diasN.contains(document.activeElement); botonesDia(diasN, () => { pintarAgenda(); if (paso.dataset.p === '2') pintarPaso(2); }); if (foco) $$('button', diasN)[e.d].focus();
      let h = `<b></b>${EQUIPO.map(n => `<b>${n}</b>`).join('')}`;
      HORAS.forEach((_, i) => { h += `<span style="grid-area:${i + 2}/1">${hora(i)}</span>`; [0, 1].forEach(p => { h += `<i style="grid-area:${i + 2}/${p + 2}"></i>`; }); });
      citas(e.d).forEach(c => { h += `<div class="cita${c.mia ? ' nueva' : ''}${c.mia && c === entra ? ' entra' : ''}" style="grid-area:${c.i + 2}/${c.p + 2}/span ${c.b}"><strong>${c.n}</strong><span>${c.mia ? 'Nueva reserva' : 'Ocupado'}</span></div>`; });
      agenda.innerHTML = h; agenda.setAttribute('aria-label', `Agenda del ${largo(dias[e.d])}: ${citas(e.d).length} citas`); agenda.setAttribute('role', 'group');
    }
    function avisar(txt, c) {
      aviso.classList.toggle('no', !txt); aviso.classList.toggle('arriba', !!c && c.i + c.b > 6); aviso.innerHTML = txt ? `<span>${txt}</span>` : '';
      if (c) { const b = nodo('<button type="button">Cancelar reserva</button>'); b.addEventListener('click', () => { mias = mias.filter(m => m !== c); e = { s: null, d: c.d, h: null }; pintarAgenda(); pintarPaso(1); avisar('Reserva cancelada. La hora vuelve a estar libre.'); setTimeout(() => { if (aviso.textContent.startsWith('Reserva cancelada')) avisar(''); }, 4200); }); aviso.append(b); }
    }
    const foco = () => { const t = $('h4', paso); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } };
    function pintarPaso(n, conFoco) {
      paso.dataset.p = n;
      if (n === 1) {
        paso.innerHTML = `<h4>¿Qué servicio quieres?</h4><div class="opciones grandes">${SERV.map((s, i) => `<button type="button" class="op" aria-pressed="${e.s === i}"><span>${s.n}<em>${s.q}</em></span><small>${s.d}</small></button>`).join('')}</div>`;
        $$('.op', paso).forEach((b, i) => b.addEventListener('click', () => { e.s = i; e.h = null; probo('citas'); pintarPaso(2, true); }));
      } else if (n === 2) {
        const s = SERV[e.s];
        paso.innerHTML = `<h4>¿Cuándo te queda bien?</h4><div class="dias" role="group" aria-label="Día"></div><div class="horas" role="group" aria-label="Hora">${HORAS.map((_, i) => `<button type="button" class="op" ${libre(e.d, i, s.b) < 0 ? 'disabled' : ''} aria-label="${horaL(i)}${libre(e.d, i, s.b) < 0 ? ', ocupada' : ''}" aria-pressed="${e.h === i}">${hora(i)}</button>`).join('')}</div><div class="fin"><button type="button" class="btn" ${e.h === null ? 'disabled' : ''}>${e.h === null ? 'Elige una hora' : 'Continuar'}</button><button type="button" class="volver">Cambiar el servicio</button></div>`;
        botonesDia($('.dias', paso), i => { pintarPaso(2); pintarAgenda(); $$('.dias button', paso)[i].focus({ preventScroll: true }); });
        $$('.horas .op', paso).forEach((b, i) => b.addEventListener('click', () => { e.h = i; pintarPaso(2); $$('.horas .op', paso)[i].focus({ preventScroll: true }); }));
        $('.btn', paso).addEventListener('click', () => pintarPaso(3, true)); $('.volver', paso).addEventListener('click', () => pintarPaso(1, true));
      } else if (n === 3) {
        const s = SERV[e.s], p = libre(e.d, e.h, s.b);
        paso.innerHTML = `<h4>Revisa tu reserva</h4><dl class="resumen"><div><dt>Servicio</dt><dd>${s.n}, ${s.d}</dd></div><div><dt>Día</dt><dd>${largo(dias[e.d])}</dd></div><div><dt>Hora</dt><dd>${horaL(e.h)}</dd></div><div><dt>Con</dt><dd>${EQUIPO[p]}</dd></div></dl><p>Aquí tu cliente deja su nombre y su teléfono.</p><div class="fin"><button type="button" class="btn">Confirmar reserva</button><button type="button" class="volver">Cambiar el horario</button></div>`;
        $('.btn', paso).addEventListener('click', ev => confirmar(p, ev.currentTarget)); $('.volver', paso).addEventListener('click', () => pintarPaso(2, true));
      } else {
        const c = ultima;
        paso.innerHTML = `<div class="hecho"><svg viewBox="1155 -4 484 367.5" aria-hidden="true"><path fill="currentColor" d="M1199.50 2.25 L1336.41 173.54 L1162.80 357.25 L1265.00 357.25 L1383.24 232.13 L1483.25 357.25 L1574.25 357.25 L1290.50 2.25 Z"/><path fill="#1C6CFC" d="M1631.00 2.25 L1501.25 2.25 L1396.44 113.16 L1455.89 187.55 Z"/></svg><h4>Listo. Tu reserva quedó confirmada.</h4><p>${c.n}, ${largo(dias[c.d])} a las ${horaL(c.i)}, con ${EQUIPO[c.p]}.</p></div><div class="fin">${chico.matches ? '<button type="button" class="btn ver">Ver cómo llega a tu agenda</button>' : ''}<button type="button" class="${chico.matches ? 'volver' : 'btn'} otra">Hacer otra reserva</button></div>`;
        const v = $('.ver', paso); if (v) v.addEventListener('click', () => { lado(demo, 'negocio'); pintarAgenda(c); });
        $('.otra', paso).addEventListener('click', () => { e = { s: null, d: e.d, h: null }; avisar(''); pintarPaso(1, true); });
      }
      if (conFoco) foco();
    }
    function confirmar(p, boton) {
      const s = SERV[e.s], de = boton.getBoundingClientRect();
      ultima = { d: e.d, p, i: e.h, b: s.b, n: s.n, mia: true }; mias.push(ultima);
      pintarAgenda(ultima); avisar(`Nueva reserva: ${s.n}, ${horaL(ultima.i)}`, ultima); pintarPaso(4, true);
      const meta = $('.cita.entra', agenda); if (!meta || chico.matches) return;
      const a = meta.getBoundingClientRect(), v = nodo('<div class="vuela"></div>'); document.body.append(v);           // la X del logo lleva la reserva a la agenda
      const x0 = de.left + de.width / 2 - 28, y0 = de.top + 10, x1 = a.left + a.width / 2 - 28, y1 = a.top + a.height / 2 - 22;
      v.animate([{ transform: `translate(${x0}px,${y0}px) scale(.7)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 60}px) scale(1.25)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(1)` }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => v.remove();
    }
    pintarPaso(1); pintarAgenda();
  }

  /* ================= pedidos ================= */
  {
    const demo = $('#demo-pedidos'), prods = $('.productos', demo), ficha = $('.ficha-prod', demo), carro = $('.carrito', demo), cuantos = $('.cuantos', demo);
    const PR = [
      { n: 'Pan redondo', q: 'Corte', o: ['Entero', 'Tajado'], f: 'pan' },
      { n: 'Torta de zanahoria', q: 'Tamaño', o: ['Porción', 'Completa'], f: 'torta' },
      { n: 'Galletas', q: 'Sabor', o: ['Avena', 'Chocolate'], f: 'galletas' },
      { n: 'Café', q: 'Tamaño', o: ['Pequeño', 'Grande'], f: 'cafe' }];
    let sel = 0, op = 0, cant = 1, items = [], enviado = false;
    const junta = (x, p) => `${x.c} ${PR[x.p].n} (${PR[x.p].o[x.o].toLowerCase()})`;
    function pintarFicha() {
      prods.innerHTML = PR.map((p, i) => `<button type="button" class="prod" aria-pressed="${i === sel}"><img src="img/demos/${p.f}.webp" width="640" height="448" alt="" decoding="sync"><span>${p.n}</span></button>`).join('');
      $$('.prod', prods).forEach((b, i) => b.addEventListener('click', () => { sel = i; op = 0; cant = 1; pintarFicha(); $$('.prod', prods)[i].focus({ preventScroll: true }); }));
      const p = PR[sel];
      ficha.innerHTML = `<h4>${p.n}</h4><div class="par" role="group" aria-label="${p.q}">${p.o.map((o, i) => `<button type="button" class="op" aria-pressed="${i === op}">${o}</button>`).join('')}</div><div class="cuenta"><span>Cantidad</span><span class="mas"><button type="button" aria-label="Quitar uno" ${cant < 2 ? 'disabled' : ''}>−</button><output>${cant}</output><button type="button" aria-label="Agregar uno" ${cant > 8 ? 'disabled' : ''}>+</button></span></div><div class="fin"><button type="button" class="btn">Agregar al pedido</button></div>`;
      $$('.op', ficha).forEach((b, i) => b.addEventListener('click', () => { op = i; pintarFicha(); $$('.op', ficha)[i].focus({ preventScroll: true }); }));
      $$('.mas button', ficha).forEach((b, i) => b.addEventListener('click', () => { cant += i ? 1 : -1; pintarFicha(); const q = $$('.mas button', ficha); (q[i].disabled ? q[1 - i] : q[i]).focus({ preventScroll: true }); }));
      $('.btn', ficha).addEventListener('click', () => {
        const de = $$('.prod img', prods)[sel].getBoundingClientRect(), f = PR[sel].f, x = items.find(q => q.p === sel && q.o === op); if (x) x.c += cant; else items.push({ p: sel, o: op, c: cant });
        enviado = false; cant = 1; probo('pedidos'); pintarCarro(); pintarFicha(); volar(f, de); const b = $('.btn', ficha); b.textContent = 'Agregado'; b.focus({ preventScroll: true }); setTimeout(() => { if (b.isConnected) b.textContent = 'Agregar al pedido'; }, 1100);
      });
    }
    function volar(f, de) {          // el producto sale del catálogo y cae en su renglón del pedido
      const meta = $(`.lista [data-f=${f}]`, carro); if (!meta || chico.matches || !de.width) return;
      const a = meta.getBoundingClientRect(), v = nodo(`<img class="vuela-foto" src="img/demos/${f}.webp" alt="">`), e = a.width / de.width, x1 = a.left + a.width / 2 - de.width / 2, y1 = a.top + a.height / 2 - de.height / 2; v.style.width = de.width + 'px'; document.body.append(v); meta.style.opacity = 0;
      v.animate([{ transform: `translate(${de.left}px,${de.top}px)` }, { transform: `translate(${(de.left + x1) / 2}px,${Math.min(de.top, y1) - 70}px) scale(${(1.15 + e) / 2}) rotate(6deg)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(${e})` }], { duration: 640, easing: 'cubic-bezier(.45,0,.2,1)' }).onfinish = () => { v.remove(); meta.style.opacity = ''; };
    }
    function pintarCarro() {
      const n = items.reduce((a, x) => a + x.c, 0); cuantos.textContent = n ? `${n} ${n === 1 ? 'producto' : 'productos'}` : ''; $('.cambia [data-lado=negocio]', demo).textContent = n ? `Pedido (${n})` : 'Pedido';
      if (enviado) {
        carro.innerHTML = `<h4 tabindex="-1">Así te llegaría</h4><p class="burbuja"></p><p class="vacio">Un solo mensaje con todo lo que necesitas para prepararlo.</p><div class="fin"><button type="button" class="volver">Empezar otro pedido</button></div>`;
        $('.burbuja', carro).textContent = 'Pedido nuevo\n' + items.map(junta).join('\n') + '\nEntrega: para recoger';
        $('.volver', carro).addEventListener('click', () => { items = []; enviado = false; pintarCarro(); lado(demo, 'cliente'); $('.prod', prods).focus({ preventScroll: true }); }); return;
      }
      if (!n) { carro.innerHTML = '<h4>Todavía no hay productos</h4><p class="vacio">Escoge uno del catálogo, elige sus opciones y agrégalo.</p>'; return; }
      carro.innerHTML = `<ul class="lista">${items.map(x => `<li><img data-f="${PR[x.p].f}" src="img/demos/${PR[x.p].f}.webp" width="640" height="448" alt=""><span>${x.c} × ${PR[x.p].n}<small>${PR[x.p].o[x.o]}</small></span><button type="button" class="quitar" aria-label="Quitar ${PR[x.p].n}">Quitar</button></li>`).join('')}</ul><div class="fin"><button type="button" class="btn">Ver el mensaje del pedido</button></div>`;
      $$('.quitar', carro).forEach((b, i) => b.addEventListener('click', () => { items.splice(i, 1); pintarCarro(); const q = $('.quitar', carro) || $('.prod', prods); q.focus({ preventScroll: true }); }));
      $('.btn', carro).addEventListener('click', () => { enviado = true; pintarCarro(); $('h4', carro).focus({ preventScroll: true }); });
    }
    pintarFicha(); pintarCarro();
  }

  /* ================= operación: inventario ================= */
  {
    const demo = $('#demo-operacion'), cuerpo = $('tbody', demo), res = $('.resumen-inv', demo), filtros = $$('.filtros button', demo);
    const INV = [['Cuaderno argollado', 24, 8, 30], ['Lapicero negro', 46, 15, 60], ['Resma de papel', 6, 5, 20], ['Marcador borrable', 9, 10, 30], ['Carpeta plástica', 18, 6, 25]].map(([n, c, min, max]) => ({ n, c, min, max }));
    let ver = 'todos'; const bajo = x => x.c <= x.min;
    function pintar(foco) {
      const b = INV.filter(bajo).length; res.textContent = b ? `${b} por agotarse` : 'Todo en orden';
      const filas = INV.map((x, i) => ({ x, i })).filter(q => ver === 'todos' || bajo(q.x));
      if (!filas.length) { cuerpo.innerHTML = '<tr><td colspan="4">Ningún producto está por agotarse.</td></tr>'; return; }
      cuerpo.innerHTML = filas.map(({ x, i }) => `<tr class="${bajo(x) ? 'bajo' : ''}"><td>${x.n}</td><td><span class="barra"><i style="transform:scaleX(${Math.min(1, x.c / x.max)})"></i></span></td><td><span class="estado">${x.c === 0 ? 'Agotado' : bajo(x) ? 'Por agotarse' : 'Disponible'}</span></td><td><span class="mas"><button type="button" data-i="${i}" data-d="-1" aria-label="Registrar una venta de ${x.n}" ${x.c ? '' : 'disabled'}>−</button><output>${x.c}</output><button type="button" data-i="${i}" data-d="1" aria-label="Registrar una entrada de ${x.n}" ${x.c < x.max ? '' : 'disabled'}>+</button></span></td></tr>`).join('');
      if (foco) { const q = $(`button[data-i="${foco.i}"][data-d="${foco.d}"]:not([disabled])`, cuerpo) || $('.filtros [aria-pressed=true]', demo); q.focus({ preventScroll: true }); }
    }
    cuerpo.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; const x = INV[b.dataset.i]; x.c = Math.max(0, Math.min(x.max, x.c + +b.dataset.d)); probo('operacion'); pintar(b.dataset); });
    filtros.forEach(b => b.addEventListener('click', () => { ver = b.dataset.f; filtros.forEach(q => q.setAttribute('aria-pressed', q === b)); pintar(); }));
    const INI = INV.map(x => x.c); demo.addEventListener('muestra:dejar', () => { INV.forEach((x, i) => { x.c = INI[i]; }); pintar(); });
    pintar();
  }
})();

/* Otras cinco áreas del explorador: web, landing, dashboard, sistema completo y automatización. El panel va en panel.js.
   Todo es ficticio y vive en la memoria de la página: no se envía ni se guarda nada. Va después de demos.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const conMov = () => document.documentElement.dataset.mov === 'si';
  const probo = tema => dispatchEvent(new CustomEvent('apex:tema', { detail: { tema, demo: true } }));
  const marcar = (bs, b) => bs.forEach(q => q.setAttribute('aria-pressed', q === b));
  const plata = n => '$' + Math.round(n).toLocaleString('es-CO');
  const espera = ms => new Promise(r => setTimeout(r, conMov() ? ms : 0));

  /* ================= página web ================= */
  {
    const d = $('#demo-web'), marco = $('.navegador', d), cuerpo = $('.sitio', d), url = $('.url', d), links = $$('.sitio-nav button', d), vistas = $$('.vista button', d);
    const mesa = '<svg viewBox="0 0 320 200" aria-hidden="true"><path class="f1" d="M0 0H320V200H0Z"/><path class="f2" d="M0 150H320V200H0Z"/><path class="f3" d="M62 92H258V106H62Z"/><path class="f4" d="M78 106H90L84 176H76ZM230 106H242L244 176H236Z"/><path class="f4" d="M132 60h26v32h-26z"/><path class="f3" d="M145 60c-16-6-18-24-14-34 10 4 16 16 14 34Zm0 0c12-4 18-16 16-28-10 2-18 12-16 28Z"/></svg>';
    const silla = '<svg viewBox="0 0 120 90" aria-hidden="true"><path class="f1" d="M0 0H120V90H0Z"/><path class="f3" d="M40 14H48V50H78V56H76V80H70V56H48V80H40Z"/></svg>', repisa = '<svg viewBox="0 0 120 90" aria-hidden="true"><path class="f1" d="M0 0H120V90H0Z"/><path class="f3" d="M18 34H102V40H18ZM18 66H102V72H18Z"/><path class="f4" d="M28 16h8v18h-8zM39 12h6v22h-6zM76 50h18v16H76z"/></svg>', cama = '<svg viewBox="0 0 120 90" aria-hidden="true"><path class="f1" d="M0 0H120V90H0Z"/><path class="f3" d="M16 24H22V76H16ZM22 54H104V66H22ZM98 54H104V76H98Z"/><path class="f4" d="M24 44H100V54H24Z"/></svg>';
    const PAG = {
      inicio: ['', `<div class="s-hero"><div><h5>Muebles hechos para tu espacio</h5><p>Diseñamos y fabricamos en madera maciza, a tu medida.</p><button type="button" class="s-btn" data-ir="contacto">Pedir una visita</button></div>${mesa}</div>`],
      servicios: ['/servicios', `<h5>Lo que hacemos</h5><ul class="s-tres"><li>${silla}<b>Sillas y mesas</b><span>Para casa o local</span></li><li>${repisa}<b>Repisas</b><span>A la medida de tu pared</span></li><li>${cama}<b>Alcobas</b><span>Camas y clósets</span></li></ul>`],
      contacto: ['/contacto', '<div class="s-dos"><div><h5>Visítanos</h5><p>Lunes a sábado, de 8 a. m. a 5 p. m.</p><p>Calle del Taller 12, barrio Centro</p><button type="button" class="s-btn" data-falso>Escribir por WhatsApp</button><p class="s-nota" role="status"></p></div><svg class="mapa" viewBox="0 0 240 170" aria-hidden="true"><path class="f1" d="M0 0H240V170H0Z"/><path class="f5" d="M0 60L240 30M0 130L240 105M60 0L84 170M160 0L176 170"/><g transform="translate(-21.5 43) scale(.1)"><path fill="#14181F" d="M1201.25 36.00 L1333.25 193.50 L1162.80 352.80 L1265.00 351.75 L1382.04 245.87 L1480.00 353.50 L1574.25 353.75 L1290.50 38.50 Z"/><path class="pz" d="M1631.00 54.00 L1501.25 47.00 L1402.25 135.50 L1454.46 193.87 Z"/></g></svg></div>'] };
    function ver(k, yo) { url.textContent = 'tallernogal.ejemplo' + PAG[k][0]; cuerpo.innerHTML = PAG[k][1]; links.forEach(b => b.dataset.p === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); if (yo) { probo('web'); if (conMov()) cuerpo.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }); } }
    links.forEach(b => b.addEventListener('click', () => ver(b.dataset.p, true)));
    cuerpo.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.ir) { ver(b.dataset.ir, true); $(`.sitio-nav [data-p=${b.dataset.ir}]`, d).focus({ preventScroll: true }); } else if ('falso' in b.dataset) $('.s-nota', cuerpo).textContent = 'En tu página, este botón abre tu WhatsApp.'; });
    vistas.forEach(b => b.addEventListener('click', () => { marcar(vistas, b); marco.dataset.v = b.dataset.v; probo('web'); }));
    ver('inicio');
  }

  /* ================= landing ================= */
  {
    const d = $('#demo-landing'), f = $('.l-form', d), lista = $('.interesados', d), cuenta = $('.cuantos', d), botones = $$('.op', f), ok = $('.btn', f), nota = $('.l-nota', d);
    let L = [['Laura M.', 'Sábado en la mañana', 'Ayer'], ['Óscar P.', 'Jueves en la noche', 'Ayer']], sel = null;
    const pintar = nuevo => { cuenta.textContent = `${L.length} interesados`; lista.innerHTML = L.map(([n, h, c], i) => `<li class="${nuevo && !i ? 'nuevo' : ''}"><span>${n}<small>${h}</small></span><em>${c}</em></li>`).join(''); };
    botones.forEach(b => b.addEventListener('click', () => { sel = b.dataset.h; marcar(botones, b); ok.disabled = false; ok.textContent = 'Reservar mi cupo'; nota.textContent = ''; probo('landing'); }));
    ok.addEventListener('click', () => { L.unshift(['Visitante de prueba', sel, 'Ahora']); L = L.slice(0, 6); pintar(true); nota.textContent = 'Cupo reservado. Así le llega al negocio.'; sel = null; marcar(botones, null); ok.disabled = true; ok.textContent = 'Elige un horario'; });
    pintar();
  }

  /* ================= dashboard ================= */
  {
    const d = $('#demo-dashboard'), graf = $('.grafica', d), kp = $('.kpis', d), tab = $('.g-tabla', d), per = $$('[data-per]', d), can = $$('[data-can]', d), tit = $('.g-tit', d), bt = $('.ver-tabla', d), pista = $('.pista', d);
    const DAT = {       // ventas ficticias en miles de pesos: [etiqueta, nombre completo, local, en línea]
      semana: ['Ventas por día', 'al día', [['L', 'Lunes', 310, 140], ['M', 'Martes', 280, 170], ['M', 'Miércoles', 340, 160], ['J', 'Jueves', 360, 210], ['V', 'Viernes', 520, 260], ['S', 'Sábado', 690, 310], ['D', 'Domingo', 450, 280]]],
      mes: ['Ventas por semana', 'a la semana', [['Sem. 1', 'Semana 1', 2640, 1180], ['Sem. 2', 'Semana 2', 2810, 1320], ['Sem. 3', 'Semana 3', 2590, 1410], ['Sem. 4', 'Semana 4', 2950, 1530]]],
      ano: ['Ventas por mes', 'al mes', [['E', 'Enero', 9100, 2900], ['F', 'Febrero', 8700, 3100], ['M', 'Marzo', 9600, 3400], ['A', 'Abril', 9300, 3800], ['M', 'Mayo', 11200, 4300], ['J', 'Junio', 10100, 4200], ['J', 'Julio', 9900, 4500], ['A', 'Agosto', 10400, 4700], ['S', 'Septiembre', 10900, 4900], ['O', 'Octubre', 10600, 5100], ['N', 'Noviembre', 11000, 5440], ['D', 'Diciembre', 14200, 6800]]] };
    let p = 'semana', c = 'todo', tabla = false;
    const val = x => c === 'todo' ? x[2] + x[3] : c === 'local' ? x[2] : x[3];
    function pintar() {
      const [t, cada, filas] = DAT[p], v = filas.map(val), tot = v.reduce((a, b) => a + b, 0), mx = Math.max(...v), mej = filas[v.indexOf(mx)];
      const paso = [100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000].find(q => mx / q <= 4), tope = Math.ceil(mx / paso) * paso;
      tit.textContent = t; kp.innerHTML = [['Total', plata(tot * 1000)], ['Promedio ' + cada, plata(tot / v.length * 1000)], ['Mejor resultado', mej[1]]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
      graf.innerHTML = `<div class="ejes" aria-hidden="true">${Array.from({ length: tope / paso + 1 }, (_, i) => `<span style="bottom:${i * paso / tope * 100}%"><i>${i * paso >= 1000 ? (i * paso / 1000).toLocaleString('es-CO') + ' M' : i * paso + (i ? ' mil' : '')}</i></span>`).join('')}</div><div class="barras">${filas.map((x, i) => `<button type="button" data-i="${i}" aria-label="${x[1]}: ${plata(v[i] * 1000)}"><span><i style="height:${v[i] / tope * 100}%"></i></span><em aria-hidden="true">${x[0]}</em></button>`).join('')}</div>`;
      if (conMov()) $$('.barras i', graf).forEach((b, i) => b.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 420, delay: i * 22, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      tab.innerHTML = `<table><thead><tr><th scope="col">Periodo</th><th scope="col">Local</th><th scope="col">En línea</th></tr></thead><tbody>${filas.map(x => `<tr><th scope="row">${x[1]}</th><td>${plata(x[2] * 1000)}</td><td>${plata(x[3] * 1000)}</td></tr>`).join('')}</tbody></table>`;
      tab.hidden = !tabla; graf.hidden = tabla; pista.classList.add('no');
    }
    const decir = b => { if (!b) { pista.classList.add('no'); return; } const x = DAT[p][2][b.dataset.i]; pista.innerHTML = `<b>${plata(val(x) * 1000)}</b><span>${x[1]}</span>`; pista.classList.remove('no'); const g = graf.parentElement.getBoundingClientRect(), r = $('i', b).getBoundingClientRect(), w = pista.offsetWidth; pista.style.transform = `translate(${Math.min(g.width - w, Math.max(0, r.left + r.width / 2 - g.left - w / 2))}px,${Math.max(0, r.top - g.top - pista.offsetHeight - 8)}px)`; };
    graf.addEventListener('pointerover', e => decir(e.target.closest('button'))); graf.addEventListener('pointerleave', () => decir(null)); graf.addEventListener('focusin', e => decir(e.target.closest('button'))); graf.addEventListener('focusout', () => decir(null)); graf.addEventListener('click', e => { decir(e.target.closest('button')); probo('dashboard'); });
    per.forEach(b => b.addEventListener('click', () => { p = b.dataset.per; marcar(per, b); probo('dashboard'); pintar(); })); can.forEach(b => b.addEventListener('click', () => { c = b.dataset.can; marcar(can, b); probo('dashboard'); pintar(); }));
    bt.addEventListener('click', () => { tabla = !tabla; bt.textContent = tabla ? 'Ver la gráfica' : 'Ver como tabla'; pintar(); });
    pintar();
  }

  /* ================= sistema completo ================= */
  {
    const d = $('#demo-sistema'), ops = $$('.s-ventas .op', d), vender = $('.s-ventas .btn', d), mods = Object.fromEntries($$('.modulo', d).map(m => [m.dataset.m, m])), dato = k => $('strong', mods[k]), det = k => $('small', mods[k]), aviso = $('.s-aviso', d);
    const P = [{ n: 'Concentrado 2 kg', v: 48000, q: 12 }, { n: 'Collar ajustable', v: 26000, q: 7 }, { n: 'Juguete de cuerda', v: 18000, q: 4 }]; let sel = 0, caja = 214000, ventas = 6, puntos = 3, ocupado = false;
    const pintar = k => {
      const x = P[sel];
      if (!k || k === 'inventario') { dato('inventario').textContent = `${x.q} unidades`; det('inventario').textContent = x.q <= 3 ? `${x.n}: toca pedir más` : x.n; mods.inventario.classList.toggle('alerta', x.q <= 3); }
      if (!k || k === 'caja') { dato('caja').textContent = plata(caja); det('caja').textContent = 'Vendido hoy'; }
      if (!k || k === 'clientes') { dato('clientes').textContent = `${puntos} compras`; det('clientes').textContent = 'Historial de Toby y su familia'; }
      if (!k || k === 'reportes') { dato('reportes').textContent = `${ventas} ventas`; det('reportes').textContent = `Promedio: ${plata(caja / ventas)}`; } };
    ops.forEach((b, i) => b.addEventListener('click', () => { if (ocupado) return; sel = i; marcar(ops, b); probo('sistema'); pintar('inventario'); vender.disabled = !P[i].q; }));
    vender.addEventListener('click', async () => {
      if (ocupado || !P[sel].q) return; ocupado = true; probo('sistema'); P[sel].q--; caja += P[sel].v; ventas++; puntos++;
      for (const k of ['inventario', 'caja', 'clientes', 'reportes']) { await espera(230); pintar(k); mods[k].classList.remove('late'); void mods[k].offsetWidth; mods[k].classList.add('late'); }
      aviso.textContent = 'Una sola venta actualizó los cuatro módulos.'; ocupado = false; vender.disabled = !P[sel].q; if (!P[sel].q) aviso.textContent = `${P[sel].n} se agotó. El sistema ya no deja venderlo.`;
    });
    pintar();
  }

  /* ================= automatización ================= */
  {
    const d = $('#demo-auto'), casos = $$('[data-caso]', d), flujo = $('.flujo', d), ir = $('.a-ir', d), fin = $('.a-fin', d);
    const C = { cita: ['Alguien reserva una cita', ['Se guarda en la agenda', 'Le llega la confirmación', 'Un día antes recibe un recordatorio', 'Si cancela, la hora se libera'], 'Nadie tuvo que llamar a confirmar.'],
      pedido: ['Entra un pedido por la web', ['Se descuenta del inventario', 'Cocina ve la comanda', 'El cliente recibe el estado', 'La venta queda en el reporte'], 'Nadie copió el pedido a mano.'],
      pago: ['Se acerca una fecha de pago', ['El sistema revisa quién falta', 'Envía un recordatorio amable', 'Registra el pago cuando llega', 'Te muestra quién sigue pendiente'], 'Nadie revisó la lista una por una.'] };
    let k = 'cita', turno = 0;
    function pintar() { turno++; flujo.innerHTML = `<li class="inicio"><span>${C[k][0]}</span></li>` + C[k][1].map(x => `<li><span>${x}</span><em>Pendiente</em></li>`).join(''); fin.textContent = ''; ir.disabled = false; ir.textContent = 'Probar el flujo'; }
    casos.forEach(b => b.addEventListener('click', () => { k = b.dataset.caso; marcar(casos, b); probo('auto'); pintar(); }));
    ir.addEventListener('click', async () => { pintar(); const yo = turno; probo('auto'); ir.disabled = true; ir.textContent = 'Corriendo'; for (const li of $$('li', flujo)) { li.classList.add('hecho-a'); const e = $('em', li); if (e) e.textContent = 'Hecho'; await espera(560); if (yo !== turno) return; } fin.textContent = C[k][2]; ir.disabled = false; ir.textContent = 'Probar otra vez'; ir.focus({ preventScroll: true }); });
    pintar();
  }
})();

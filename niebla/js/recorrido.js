/* El recorrido: la rueda del mouse (o el dedo) mueve la cámara, el mouse mueve la niebla. Sin librerías.
   Copia para la web de APEX de apex-demos/glamping: el escenario empieza debajo de la barra de APEX y los videos se bajan en orden y en la versión que aguante la señal */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function acota(v, a, b) { return v < a ? a : v > b ? b : v; }
  function suave(a, b, v) { v = acota((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function mezcla(l, p) { var i = Math.min(Math.floor(p), l.length - 2); return l[i] + (l[i + 1] - l[i]) * suave(0, 1, p - i); }
  function hacia(a, b, dt, k) { return a + (b - a) * (1 - Math.exp(-dt * k)); }
  var mundo = $('#mundo'), cursor = $('#cursor'), tarjeta = $('#reserva'), cuerpo = document.body, barra = $('#avance i'), pEntrar = $('#p-entrar'), pAmanecer = $('#p-amanecer');
  var viajes = [$('#v-entra'), $('#v-amanece')], quietas = [$('#v-afuera'), $('#v-adentro'), $('#v-mirador')], paradas = $$('.parada'), menu = $$('[data-va]');
  var niebla = null; try { niebla = window.crearNiebla($('#niebla')); } catch (e) { console.error(e); }

  /* ---------- medidas: la escena siempre es 16:9 y cubre la pantalla ---------- */
  var escena = $('#escena'), arriba = 0, W, H, dpr, alta, mw, mh, mx = 0, my = 0, FOCO, texto = 'NIEBLA';
  function medidas() {
    W = escena.clientWidth; H = escena.clientHeight; arriba = escena.getBoundingClientRect().top; alta = W / H < .9;
    var lado = Math.max(W / 16, H / 9) * 1.035; mw = lado * 16; mh = lado * 9; mundo.style.width = mw + 'px'; mundo.style.height = mh + 'px'; FOCO = alta ? [.645, .52, .50] : [.5, .5, .5];
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (W * H))); if (niebla) niebla.tam(Math.round(W * dpr), Math.round(H * dpr)); escribe(texto);
  }
  function escribe(t) {
    texto = t; if (!niebla) return;
    var c = document.createElement('canvas').getContext('2d'), fin = t !== 'NIEBLA', ancho = fin ? W * (alta ? .92 : .75) : W * .885, esp = fin ? -.01 : .045; c.font = '900 100px "Red Hat Display"';
    var w = c.measureText(t).width + t.length * esp * 100, px = Math.min(ancho / w * 100, H * (fin ? .27 : .42)), real = w * px / 100 - esp * px, base = (H - mh) / 2 + mh * (fin ? .298 : alta ? .383 : .4015), x = fin && !alta ? $('header').firstElementChild.getBoundingClientRect().left - px * .018 : (W - real) / 2;
    niebla.palabra(t, x * dpr, base * dpr, px * dpr, esp * px * dpr, '900 ' + px * dpr + 'px "Red Hat Display"');
  }

  /* ---------- estado ---------- */
  var pos = 0, vel = 0, meta = 0, rumbo = 0, ultima = -9, ahora = 0, inicio = 0, previo = 0;
  var raton = { x: .5, y: .5, px: .5, py: .5, sx: 0, sy: 0, dentro: false, visto: false };
  var abierto = 0, cantidad = 1, bajo = 0, letras = 0, soplo = 0, calor = 0, lista = false, formaEn = 0;

  function ve(a) { meta = acota(a, 0, 2); rumbo = 0; ultima = -9; }
  function rueda(d) { // cada giro empuja la cámara; si la sueltas a medio camino, ella termina el viaje
    if (lista && d < 0) otra(); abierto = Math.max(abierto, .75);
    var piso = Math.floor(pos + .0001), techo = Math.ceil(pos - .0001); if (piso === techo) { piso = pos - 1; techo = pos + 1; }
    meta = acota(meta + d, Math.max(0, piso), Math.min(2, techo)); rumbo = d > 0 ? 1 : -1; ultima = ahora;
  }
  function termina() { var b = rumbo > 0 ? Math.floor(pos + .0005) : Math.ceil(pos - .0005); meta = Math.abs(meta - b) > .05 ? acota(b + rumbo, 0, 2) : b; rumbo = 0; }
  function pon(v, t) { if (!v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - t) > .018) v.currentTime = t; }

  /* ---------- la luna de verdad para cada noche ---------- */
  function luna(f) { // fase calculada para las 9 de la noche en Colombia
    var d = (Date.UTC(f.getFullYear(), f.getMonth(), f.getDate() + 1, 2) / 864e5 + 2440587.5) - 2451545, r = Math.PI / 180, D = 297.8501921 + 12.19074912 * d, M = (357.5291 + .98560028 * d) * r, m = (134.9634 + 13.06499295 * d) * r, g = D * r;
    var i = 180 - D - 6.289 * Math.sin(m) + 2.1 * Math.sin(M) - 1.274 * Math.sin(2 * g - m) - .658 * Math.sin(2 * g) - .214 * Math.sin(2 * m) - .11 * Math.sin(g), k = (1 + Math.cos(i * r)) / 2, crece = ((D % 360) + 360) % 360 < 180;
    return { k: k, crece: crece, dice: k < .04 ? 'Luna nueva, la mejor noche para ver estrellas' : k > .965 ? 'Luna llena' : 'Luna ' + (crece ? 'creciente' : 'menguante') + ', ' + Math.round(k * 100) + ' % iluminada' };
  }
  function dibujo(l) {
    var rx = Math.abs(1 - 2 * l.k) * 10, a = l.crece ? 1 : 0;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".2"/><path fill="currentColor" d="M12 2A10 10 0 0 ' + a + ' 12 22A' + rx.toFixed(2) + ' 10 0 0 ' + (l.k > .5 ? a : 1 - a) + ' 12 2Z"/></svg>';
  }
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], noches = [], elegida = 0, hoy = new Date();
  for (var n0 = 1; n0 <= 7; n0++) { var f0 = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + n0); noches.push({ f: f0, l: luna(f0) }); if (f0.getDay() === 6) elegida = n0 - 1; }
  noches.forEach(function (n, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', DIAS[n.f.getDay()] + ' ' + n.f.getDate() + '. ' + n.l.dice);
    b.innerHTML = '<span>' + CORTO[n.f.getDay()] + '</span>' + n.f.getDate() + dibujo(n.l); b.addEventListener('click', function () { elige(i); }); $('#noches').appendChild(b);
  });
  var botones = $$('#noches button');
  function nombre(n) { return DIAS[n.f.getDay()] + ' ' + n.f.getDate(); }
  function elige(i) { elegida = i; botones.forEach(function (b, j) { b.setAttribute('aria-checked', j === i); b.tabIndex = j === i ? 0 : -1; }); $('#luna').textContent = noches[i].l.dice; $('#reservar').textContent = 'Elegir el ' + nombre(noches[i]); }
  elige(elegida);
  $('#noches').addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); elige((elegida + d + 7) % 7); botones[elegida].focus(); });

  /* ---------- reservar: sube la niebla y escribe la fecha en el cielo ---------- */
  var h2 = $('#t-mirador'), sub = $('#p-mirador'), bloque = h2.parentNode;
  function cambiaTitulo(a, b, espera, sigue) { bloque.classList.remove('esta'); setTimeout(function () { if (lista !== sigue) return; h2.textContent = a; sub.textContent = b; bloque.classList.add('esta'); }, espera); }
  $('#reservar').addEventListener('click', function () {
    var n = noches[elegida]; lista = true; soplo = 1; formaEn = ahora + .5; letras = 0; escribe(nombre(n).toUpperCase()); cuerpo.classList.add('lista'); cambiaTitulo('Tu noche', n.l.dice + '. Aquí seguiría la consulta con el alojamiento.', 900, true);
  });
  function otra() { if (!lista) return; lista = false; cuerpo.classList.remove('lista'); cambiaTitulo('El mirador', 'Amanece encima de las nubes.', 320, false); }
  $('#otra').addEventListener('click', otra);

  /* ---------- cada cuadro ---------- */
  function lugar(el, x, y) { el.style.transform = 'translate3d(' + (mx + x * mw).toFixed(1) + 'px,' + (my + y * mh).toFixed(1) + 'px,0)'; }
  function cuadro(ms) {
    var dt = Math.min((ms - previo) / 1000, .06) || .016; previo = ms; ahora = ms / 1000; requestAnimationFrame(cuadro);

    // cámara: acelera y frena con peso
    if (rumbo && ahora - ultima > .24) termina();
    var tope = rumbo ? .62 : .40, quiere = acota((meta - pos) * 3.4, -tope, tope); vel = hacia(vel, quiere, dt, Math.abs(quiere) > Math.abs(vel) ? 5 : 9); pos = acota(pos + vel * dt, 0, 2); if (Math.abs(meta - pos) < .0008 && Math.abs(vel) < .01) { pos = meta; vel = 0; }
    var cerca = Math.round(pos), dist = Math.abs(pos - cerca), seg = Math.min(1, Math.floor(pos));
    var hay = viajes[seg].hay;          // si el recorrido ya llegó completo; mientras no, se funden las fotos
    viajes.forEach(function (v, j) { if (!v.duration) return; var fin = v.duration - .045; pon(v, j === seg ? acota((pos - seg) * fin, 0, fin) : j < seg ? fin : 0); v.style.visibility = j === seg ? 'visible' : 'hidden'; });
    quietas.forEach(function (v, j) { var debe = Math.abs(pos - j) < .14; v.style.opacity = hay || seg !== Math.floor(pos) ? (j === cerca && dist < .0011 ? 1 : 0) : j === seg ? 1 : j === seg + 1 ? suave(.25, .75, pos - seg) : 0; if (debe && v.paused && v.src) { var q = v.play(); if (q) q.catch(function () {}); } else if (!debe && !v.paused) v.pause(); });

    // la escena se corre apenas con el mouse, como si miraras alrededor
    var mira = raton.visto && !alta; raton.sx = hacia(raton.sx, mira ? raton.x - .5 : 0, dt, 4); raton.sy = hacia(raton.sy, mira ? raton.y - .5 : 0, dt, 4);
    mx = alta ? -acota(mezcla(FOCO, pos) * mw - W / 2, 0, mw - W) : -(mw - W) * (.5 + raton.sx * .9); my = -(mh - H) * (.5 + raton.sy * .9); mundo.style.transform = 'translate3d(' + mx.toFixed(2) + 'px,' + my.toFixed(2) + 'px,0)';

    // niebla: cubre todo al llegar y se queda abierta cuando ya la despejaste
    var mov = Math.hypot((raton.x - raton.px) * W / H, raton.y - raton.py), t = ahora - inicio; if (pos < .02 && raton.visto) abierto += mov * (alta ? .85 : .30); if (t > 2.4 && abierto < .62) abierto += dt * .30; if (t > 1.2 && abierto >= .62) abierto += dt * .5; abierto = Math.min(1, abierto);
    var deseo = 1 - .985 * suave(.22, 1, abierto) + .22 * suave(.36, .5, pos) * (1 - suave(.54, .7, pos)) + .30 * suave(1.16, 1.36, pos) * (1 - suave(1.42, 1.66, pos)); cantidad = hacia(cantidad, deseo, dt, deseo > cantidad ? 5 : 1.9);
    bajo = hacia(bajo, lista ? .74 : .52 * suave(.2, .9, abierto) * (1 - suave(.02, .30, pos)) + .30 * suave(1.72, 1.97, pos), dt, lista ? 1.5 : 2.2); soplo *= Math.exp(-dt * 1.1);
    var hay = lista ? (ahora > formaEn ? 1 : 0) : texto === 'NIEBLA' ? suave(.28, .8, abierto) * (1 - suave(.004, .075, pos)) : 0; letras = hacia(letras, hay, dt, hay > letras ? 1.9 : 4.5); if (!lista && texto !== 'NIEBLA' && letras < .03) { letras = 0; escribe('NIEBLA'); }
    calor = hacia(calor, raton.dentro && pos < 1.3 ? 1 : 0, dt, 3);
    if (niebla) niebla.cuadro(dt, {
      ax: raton.px, ay: raton.py, bx: raton.x, by: raton.y, radio: alta ? .10 : .15, cierra: lista ? 1.3 : abierto > .95 ? .30 : .07, pos: pos, zoom: 1 / (1 + .9 * (pos - seg)), cantidad: cantidad, bajo: bajo, palabra: letras, calor: calor, soplo: soplo * 2.6,
      mundo: [mx / W, my / H, mw / W, mh / H], sigue: pos < 1 ? [-.0384 * pos, -.069 * pos] : [0, 0]
    });
    raton.px = raton.x; raton.py = raton.y;

    // textos y controles
    var fase = dist < .07 ? cerca : -1; paradas.forEach(function (p, j) { if (!(j === 2 && lista)) p.classList.toggle('esta', j === fase && (j > 0 || abierto > .7)); });
    menu.forEach(function (b) { b.setAttribute('aria-current', +b.dataset.va === cerca && !b.classList.contains('marca')); });
    pEntrar.classList.toggle('esta', pos < .02 && abierto > .8); pAmanecer.classList.toggle('esta', Math.abs(pos - 1) < .02); lugar(pEntrar, .5805, .662); lugar(pAmanecer, .47, alta ? .20 : .155);
    tarjeta.classList.toggle('esta', !lista && pos > 1.965); barra.style.transform = 'scaleX(' + (pos / 2).toFixed(4) + ')';
  }

  /* ---------- mouse, dedo, rueda y teclado ---------- */
  var dedo = null;
  function senala(e) {
    var cy = e.clientY - arriba, x = e.clientX / W, y = cy / H; if (!raton.visto || (e.pointerType !== 'mouse' && e.type === 'pointerdown')) { raton.px = x; raton.py = y; } raton.visto = true; raton.x = x; raton.y = y;
    if (e.pointerType !== 'mouse') return; raton.dentro = true; cuerpo.classList.add('vivo'); cursor.style.transform = 'translate3d(' + e.clientX + 'px,' + cy + 'px,0)';
    var t = e.target.closest ? e.target : cuerpo, b = t.closest('button'), oscuro = b && (b.id === 'reservar' || b.getAttribute('aria-checked') === 'true'); cursor.classList.toggle('tarjeta', !!((t.closest('#reserva') && !oscuro) || (b && b.id === 'otra'))); cursor.classList.toggle('boton', !!b);
  }
  addEventListener('pointermove', function (e) {
    senala(e); if (!dedo || e.pointerType === 'mouse') return; var d = dedo.y - e.clientY; if (Math.abs(d) < 3) return; dedo.y = e.clientY;
    if (Math.abs(e.clientY - dedo.y0) > 26 && Math.abs(e.clientY - dedo.y0) > Math.abs(e.clientX - dedo.x0) * 1.3) rueda(d / H * 1.15);
  });
  addEventListener('pointerdown', function (e) {
    senala(e); cursor.classList.add('abajo'); if (!e.target.closest('#reserva')) dedo = { x0: e.clientX, y0: e.clientY, y: e.clientY };
    viajes.concat(quietas).forEach(function (v) { if (v.dataset.lista || !v.src) return; v.dataset.lista = 1; var q = v.play(); if (q && viajes.indexOf(v) >= 0) q.then(function () { v.pause(); }, function () {}); }); // el iPhone pide un toque antes de soltar los cuadros
  });
  addEventListener('pointerup', function () { cursor.classList.remove('abajo'); dedo = null; }); addEventListener('pointercancel', function () { dedo = null; });
  document.addEventListener('mouseleave', function () { raton.dentro = false; cuerpo.classList.remove('vivo'); });
  addEventListener('wheel', function (e) { e.preventDefault(); if (!e.ctrlKey) rueda(acota(e.deltaY * (e.deltaMode === 1 ? 33 : 1), -160, 160) * .0013); }, { passive: false });
  addEventListener('keydown', function (e) {
    var d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); if (d < 0) otra(); abierto = Math.max(abierto, .75); ve(d > 0 ? Math.floor(meta + .001) + 1 : Math.ceil(meta - .001) - 1); }
    else if (e.key === 'f' || e.key === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
  });
  menu.forEach(function (b) { b.addEventListener('click', function () { if (+b.dataset.va < 2) otra(); abierto = Math.max(abierto, .75); ve(+b.dataset.va); }); });
  pEntrar.addEventListener('click', function () { ve(1); }); pAmanecer.addEventListener('click', function () { ve(2); });
  addEventListener('resize', medidas);

  /* los videos se bajan uno por uno, en el orden en que se necesitan. Mientras llega un recorrido, la cámara pasa de una foto a la otra.
     Todos empiezan por la versión ligera (5 MB en total). En pantallas grandes con buena señal se cambian por la alta cuando ya está todo lo demás */
  var red = navigator.connection || {}, poca = red.saveData || /2g|3g/.test(red.effectiveType || ''), ORDEN = [quietas[0], viajes[0], quietas[1], viajes[1], quietas[2]];
  function baja(v, cual) {
    var t0 = performance.now();
    return fetch('video/' + v.dataset.v + '-' + cual + '.mp4').then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(function (b) {
      return new Promise(function (ok) { var en = v.currentTime || 0, url = URL.createObjectURL(b); v.hay = false; v.addEventListener('loadeddata', function () { v.hay = true; ok(b.size * 8 / (performance.now() - t0) / 1000); }, { once: true }); v.addEventListener('error', function () { ok(0); }, { once: true }); v.preload = 'auto'; v.src = url; v.load(); if (en) v.currentTime = en; });
    });
  }
  $('#v-adentro').poster = 'video/adentro.webp'; $('#v-mirador').poster = 'video/mirador.webp';
  (async function () {
    var mbps = 0, v; for (v of ORDEN) try { mbps = Math.max(mbps, await baja(v, 'ligera')); } catch (e) {}
    if (poca || alta || W * dpr < 1300 || mbps < 6) return; for (v of ORDEN) { while (viajes.indexOf(v) >= 0 ? Math.abs(pos - Math.round(pos)) > .001 : false) await new Promise(function (r) { setTimeout(r, 300); }); try { await baja(v, 'alta'); } catch (e) { return; } }
  })();
  if (!niebla) abierto = 1;
  document.fonts.load('900 100px "Red Hat Display"', 'NIEBLAÁ19').then(function () { medidas(); requestAnimationFrame(function (ms) { previo = ms; inicio = ms / 1000; cuadro(ms); }); });
  window.__niebla = { ve: ve, estado: function () { return { pos: +pos.toFixed(3), meta: +meta.toFixed(3), abierto: +abierto.toFixed(2), cantidad: +cantidad.toFixed(2), bajo: +bajo.toFixed(2), letras: +letras.toFixed(2), lista: lista, noche: noches[elegida].f.toDateString(), luna: noches.map(function (n) { return n.f.getDate() + ':' + Math.round(n.l.k * 100); }).join(' ') }; } };
})();

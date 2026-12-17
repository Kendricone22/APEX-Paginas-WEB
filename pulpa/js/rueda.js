/* Pulpa: la rueda de paletas. Sin librerías. Copia para la web de APEX de apex-demos/paletas: aquí el escenario empieza debajo de la barra de APEX */
(function () {
  'use strict';
  var P = window.PIEZAS, $ = function (s) { return document.querySelector(s); };
  var SABORES = [
    { id: 'mango', nombre: 'Mango', palabra: 'MANGO', fondo: '#FF6A00', oscuro: '#E65500', claro: '#FF9A1F', tinta: '#FFF3DC', hondo: '#7A2600', jugo: ['#FFD35C', '#FF9D00'], hielo: '#FFD783' },
    { id: 'mora', nombre: 'Mora', palabra: 'MORA', fondo: '#5E0B8E', oscuro: '#480670', claro: '#9A35D6', tinta: '#FFF3DC', hondo: '#45076B', jugo: ['#F05AC0', '#A3107A'], hielo: '#F09AD6' },
    { id: 'lulo', nombre: 'Lulo', palabra: 'LULO', fondo: '#1FA30B', oscuro: '#168406', claro: '#7BD62A', tinta: '#FFF3DC', hondo: '#0F5206', jugo: ['#EAF76A', '#9CCB12'], hielo: '#E6F59A' },
    { id: 'fresa', nombre: 'Fresa', palabra: 'FRESA', fondo: '#FF4B86', oscuro: '#EC2F6D', claro: '#FF93B5', tinta: '#FFF3DC', hondo: '#8E0B38', jugo: ['#FF6B6B', '#DB0A24'], hielo: '#FF9D9D' },
    { id: 'maracuya', nombre: 'Maracuyá', palabra: 'MARACUYÁ', fondo: '#FFC60A', oscuro: '#F4AE00', claro: '#FFE56B', tinta: '#6B1340', hondo: '#6B1340', jugo: ['#FFE04D', '#F0A000'], hielo: '#FFF0A6' },
    { id: 'coco', nombre: 'Coco', palabra: 'COCO', fondo: '#00A6B8', oscuro: '#008B9C', claro: '#5FD8E2', tinta: '#FFF3DC', hondo: '#00525C', jugo: ['#FFFFFF', '#DDE9E8'], hielo: '#FFFFFF' }
  ];
  var N = SABORES.length, PIVX = P.ancho / 2, PIVY = 590, TAU = Math.PI * 2;
  var fondo = $('#fondo'), jugo = $('#jugo'), cf = fondo.getContext('2d', { alpha: false }), cj = jugo.getContext('2d');
  var rueda = $('#rueda'), cursor = $('#cursor'), cursorTxt = cursor.firstElementChild, caja = $('#caja'), botonPedir = $('#pedir');

  function acota(v, a, b) { return v < a ? a : v > b ? b : v; }
  function suave(v) { v = acota(v, 0, 1); return v * v * (3 - 2 * v); }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function vuelta(i) { return ((i % N) + N) % N; }
  function lienzo(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function carga(src) { return new Promise(function (ok, mal) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = mal; i.src = src; }); }

  /* ---------- medidas ---------- */
  var escena = $('#escena'), arriba = 0, W, H, dpr, alta, esc, centroY, pasoX, capMax, topePalabra;
  function medidas() {
    W = escena.clientWidth; H = escena.clientHeight; arriba = escena.getBoundingClientRect().top; dpr = Math.min(devicePixelRatio || 1, 2); alta = W / H < .9;
    var altoPal = (alta ? Math.min(H * .66, W * 1.42) : H * .82) * P.alto / 1500;
    esc = altoPal / P.alto;
    var tope = alta ? H * .215 : H * .255;
    centroY = tope + (PIVY - 50) * esc;
    pasoX = alta ? W * .60 : Math.min(W * .285, H * .62);
    capMax = alta ? H * .15 : H * .37;
    topePalabra = alta ? H * .115 : H * .105;
    [fondo, jugo].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    paletas.forEach(function (p) { p.vista.style.width = P.ancho * esc + 'px'; p.vista.style.height = P.alto * esc + 'px'; p.vista.style.transformOrigin = PIVX * esc + 'px ' + PIVY * esc + 'px'; });
  }

  /* ---------- estado ---------- */
  var pos = -2.6, vel = 0, meta = 0, actual = 0, sentido = 1, arrancado = 0, ahora = 0;
  var raton = { x: 0, y: 0, dentro: false, nx: 0, ny: 0 }, arrastre = null;
  var paletas = [], capas = [], frutas = [], salen = [], particulas = [], vuelos = [], pedidas = [];

  /* ---------- letras que se estiran ---------- */
  function ponLetra(c, g, k, t, sesgo) {
    var i = 0, p = g.p, q = g.q, o = g.o, n;
    function X() { var v = p[i] + (q[i] - p[i]) * t; i++; return v; }
    for (n = 0; n < o.length; n++) {
      var op = o.charCodeAt(n), x, y, a, b;
      if (op === 90) { c.closePath(); continue; }
      x = X(); y = X();
      if (op === 81) { a = X(); b = X(); c.quadraticCurveTo((x + y * sesgo) * k, -y * k, (a + b * sesgo) * k, -b * k); }
      else if (op === 77) c.moveTo((x + y * sesgo) * k, -y * k);
      else c.lineTo((x + y * sesgo) * k, -y * k);
    }
  }
  function palabra(c, s, edad) {
    var l = s.palabra.split('').map(function (ch) { return P.letras[ch]; }), n = l.length, margen = W * (alta ? .035 : .024), ancho = W - margen * 2, i;
    var minimo = 0, maximo = 0; l.forEach(function (g) { minimo += g.a[0]; maximo += g.a[1]; });
    var cap = Math.min(capMax, ancho / (minimo * 1.07) * P.mayus), k = cap / P.mayus, necesito = ancho / k;
    // las letras cercanas al mouse se ensanchan y las demás les hacen espacio
    var sueltas = (necesito - minimo) / (maximo - minimo), holgura = Math.min(.30, sueltas * .9), extra = l.map(function (_, j) {
      if (!raton.dentro || alta) return 0; var cx = margen + (j + .5) / n * ancho, d = (raton.x - cx) / (W * .13); return Math.exp(-d * d) * holgura * raton.fuerza;
    });
    var bajo = -1, sube = 2, t0 = 0, suma;
    for (var v = 0; v < 22; v++) { t0 = (bajo + sube) / 2; suma = 0; for (i = 0; i < n; i++) suma += l[i].a[0] + (l[i].a[1] - l[i].a[0]) * acota(t0 + extra[i], 0, 1.4); if (suma > necesito) sube = t0; else bajo = t0; }
    var base = topePalabra + cap + (s.palabra.indexOf('Á') >= 0 ? cap * .17 : 0), x = margen, sesgo = acota(vel * .035, -.16, .16);
    c.fillStyle = c.strokeStyle = s.tinta; c.lineJoin = 'round'; c.lineWidth = cap * .028;
    for (i = 0; i < n; i++) {
      var t = acota(t0 + extra[i], 0, 1.4), w = (l[i].a[0] + (l[i].a[1] - l[i].a[0]) * t) * k, orden = sentido > 0 ? n - 1 - i : i, pr = acota((edad - .05 - orden * .045) / .62, 0, 1), e = 1 - Math.pow(1 - pr, 4);
      c.save(); c.translate(x, base + (1 - e) * cap * .55); c.beginPath(); ponLetra(c, l[i], k, t, sesgo); c.fill(); c.stroke(); c.restore(); x += w;
    }
  }

  /* ---------- color que se derrama ---------- */
  function ola(c, x, y, R, f) {
    var n = 110, am = Math.min(R * .11, H * .052), px, py, i, pts = [];
    for (i = 0; i < n; i++) {
      var a = i / n * TAU, r = R + (Math.sin(a * 5 + f + ahora * 3) * .5 + Math.sin(a * 9 - f * 1.7 - ahora * 4.2) * .32 + Math.sin(a * 15 + f * 3 + ahora * 5) * .18) * am;
      pts.push(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    c.beginPath(); px = (pts[0] + pts[2 * n - 2]) / 2; py = (pts[1] + pts[2 * n - 1]) / 2; c.moveTo(px, py);
    for (i = 0; i < n; i++) { var j = (i + 1) % n; c.quadraticCurveTo(pts[2 * i], pts[2 * i + 1], (pts[2 * i] + pts[2 * j]) / 2, (pts[2 * i + 1] + pts[2 * j + 1]) / 2); }
    c.closePath();
  }
  function pintaCapa(c, cp) {
    var s = cp.s, edad = ahora - cp.t0, p = acota(edad / .95, 0, 1), e = 1 - Math.pow(1 - p, 2.7), llena = p >= 1;
    if (!s) { c.fillStyle = '#FFF3DC'; c.fillRect(0, 0, W, H); return; }
    var Rm = Math.hypot(Math.max(cp.x, W - cp.x), Math.max(cp.y, H - cp.y)) * 1.1, R = e * Rm;
    if (!llena) { ola(c, cp.x, cp.y, R + Math.sin(Math.PI * Math.pow(p, .7)) * H * .13, cp.f + 2); c.fillStyle = s.claro; c.fill(); }
    c.save(); if (!llena) { ola(c, cp.x, cp.y, R, cp.f); c.clip(); }
    c.fillStyle = s.fondo; c.fillRect(0, 0, W, H);
    var r = alta ? W * .9 : W * .62; c.beginPath(); c.arc(W / 2, (alta ? H * .83 : H * .845) + r, r, 0, TAU); c.fillStyle = s.oscuro; c.fill();
    palabra(c, s, edad); c.restore();
  }

  /* ---------- paletas ---------- */
  function hazPaleta(s, i, img, sombra, fruta, cerca) {
    var base = lienzo(P.ancho, P.alto), vista = lienzo(P.ancho, P.alto); base.getContext('2d').drawImage(img, 0, 0); vista.getContext('2d').drawImage(img, 0, 0); rueda.appendChild(vista);
    s.fruta = fruta; s.cerca = cerca; s.gota = hazGota(s.jugo);
    return { i: i, s: s, img: img, sombra: sombra, base: base, vista: vista, cv: vista.getContext('2d'), cb: base.getContext('2d'), mordidas: [], brillo: false, esc: 1, ve: 0, cae: 0, x: 0, y: 0, r: 0, e: 1, d: 9, ap: 0 };
  }
  function pareja(d) { // dónde va cada paleta según su distancia al centro
    var a = Math.abs(d), sg = d < 0 ? -1 : 1;
    return { x: W / 2 + sg * pasoX * (a - .045 * a * a), y: centroY + H * (alta ? .10 : .155) * suave(a) + H * (alta ? .16 : .20) * Math.max(0, a - 1), r: d * .30, e: 1 - .27 * suave(a) - .05 * Math.max(0, a - 1) };
  }
  function local(p, x, y) { var dx = x - p.x, dy = y - p.y, c = Math.cos(-p.r), s = Math.sin(-p.r), k = esc * p.e; return { x: (dx * c - dy * s) / k + PIVX, y: (dx * s + dy * c) / k + PIVY }; }
  function borde(p, y) { var f = P.contorno[p.s.id].filas; return f[acota(Math.round(y / 20), 0, f.length - 1)]; }
  function tocada(x, y) { // qué paleta hay bajo el punto
    var l = paletas.slice().sort(function (a, b) { return Math.abs(a.d) - Math.abs(b.d); });
    for (var i = 0; i < l.length; i++) {
      var p = l[i]; if (Math.abs(p.d) > 2.6 || p.cae) continue; var q = local(p, x, y), c = P.contorno[p.s.id];
      if (q.y >= c.arriba && q.y <= P.hombro) { var b = borde(p, q.y); if (q.x >= b[0] && q.x <= b[1]) return { p: p, q: q, hielo: true }; }
      else if (q.y > P.hombro && q.y < P.alto && Math.abs(q.x - PIVX) < 60) return { p: p, q: q, hielo: false };
    }
    return null;
  }

  /* ---------- mordisco ---------- */
  function dientes() { var l = []; for (var i = 0; i < 5; i++) l.push({ a: (i - 2) * .60 + azar(-.07, .07), d: azar(.66, .76), r: azar(.36, .45) }); return l; }
  function forma(c, x, y, r, ang, ds) {
    c.beginPath(); c.arc(x, y, r * .84, 0, TAU);
    ds.forEach(function (d) { var a = ang + d.a, px = x + Math.cos(a) * r * d.d, py = y + Math.sin(a) * r * d.d; c.moveTo(px + r * d.r, py); c.arc(px, py, r * d.r, 0, TAU); });
  }
  function muerde(p, q) {
    if (p.cae) return; var co = P.contorno[p.s.id], r = azar(128, 146), x, y, ang, i, pasa = 0, b;
    function comida(x, y) { return p.mordidas.some(function (m) { return Math.hypot(m.x - x, m.y - y) < m.r * .8; }); }
    if (q.y < co.arriba + 200) { x = acota(q.x, PIVX - 150, PIVX + 150); y = co.arriba; while ((b = borde(p, y)) && (x < b[0] || x > b[1]) && y < 400) y += 10; ang = Math.PI / 2 + (PIVX - x) * .0016; }
    else { var lado = q.x < PIVX ? -1 : 1; y = acota(q.y, co.arriba + 220, P.hombro - 190); b = borde(p, y); x = lado < 0 ? b[0] : b[1]; ang = lado < 0 ? 0 : Math.PI; }
    while (comida(x, y) && pasa++ < 60) { x += Math.cos(ang) * 14; y += Math.sin(ang) * 14; }
    var ax = Math.cos(ang), ay = Math.sin(ang), cx = x - ax * r * .12, cy = y - ay * r * .12, c = p.cb;
    p.mordidas.push({ x: cx, y: cy, r: r });
    // corte de hielo: se aclara hacia el borde, con vetas hacia adentro, y un filo húmedo en la orilla
    var ds = dientes(), g = c.createRadialGradient(cx, cy, r * .95, cx, cy, r * 1.62); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.22, p.s.hielo + 'E0'); g.addColorStop(.55, p.s.hielo + '66'); g.addColorStop(1, p.s.hielo + '00');
    c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r * 1.62, 0, TAU); c.fill(); c.lineCap = 'round';
    for (i = 0; i < 300; i++) { var a = ang + azar(-1.7, 1.7), d = r * (1 + Math.pow(Math.random(), 1.7) * .46), lg = azar(3, 24) * (1.5 - d / r), u = a + azar(-.35, .35), gx = cx + Math.cos(a) * d, gy = cy + Math.sin(a) * d; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(u) * lg, gy + Math.sin(u) * lg); c.lineWidth = azar(1, 3.6); c.strokeStyle = Math.random() < .72 ? 'rgba(255,255,255,' + azar(.18, .75) + ')' : p.s.jugo[1] + '70'; c.stroke(); }
    c.globalCompositeOperation = 'destination-out'; forma(c, cx, cy, r, ang, ds); c.fill();
    c.globalCompositeOperation = 'source-atop'; c.lineJoin = 'round'; forma(c, cx, cy, r, ang, ds); c.strokeStyle = p.s.jugo[1] + '55'; c.lineWidth = 22; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 8; c.stroke(); c.restore();
    p.brillo = true; p.ve -= 3.4; p.ap = -ax * 5;
    var k = esc * p.e, gi = p.r, sx = p.x + ((cx - PIVX) * Math.cos(gi) - (cy - PIVY) * Math.sin(gi)) * k, sy = p.y + ((cx - PIVX) * Math.sin(gi) + (cy - PIVY) * Math.cos(gi)) * k;
    salpica(p.s, sx, sy, 22, 1, -ax * .9, -ay * .9 - .5); trozos(p.s, sx, sy, 6, -ax * .8, -ay * .8 - .6);
    if (p.mordidas.length >= 4) setTimeout(function () { if (!p.cae) { p.cae = ahora; salpica(p.s, p.x, p.y, 26, 1.2, 0, -.6); trozos(p.s, p.x, p.y, 8, 0, -.8); } }, 420);
  }
  function nueva(p) { p.mordidas = []; p.cae = 0; p.cb.globalCompositeOperation = 'source-over'; p.cb.clearRect(0, 0, P.ancho, P.alto); p.cb.drawImage(p.img, 0, 0); p.brillo = true; p.esc = .15; p.ve = 0; }

  /* ---------- jugo, frutas y vuelos ---------- */
  function hazGota(j) {
    var c = lienzo(96, 96), x = c.getContext('2d'), g = x.createRadialGradient(38, 34, 4, 48, 48, 44); g.addColorStop(0, '#fff'); g.addColorStop(.22, j[0]); g.addColorStop(.8, j[1]); g.addColorStop(1, j[1]);
    x.fillStyle = g; x.beginPath(); x.arc(48, 48, 43, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(34, 28, 10, 6, -.7, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(60, 72, 13, 5, -.5, 0, TAU); x.fill(); return c;
  }
  function salpica(s, x, y, n, f, dx, dy) { for (var i = 0; i < n; i++) { var a = azar(0, TAU), v = azar(.15, 1) * H * 1.15 * f; particulas.push({ im: s.gota, x: x, y: y, vx: (Math.cos(a) * .6 + dx) * v, vy: (Math.sin(a) * .6 + dy) * v, t: azar(.006, .022) * H, r: 0, vr: 0, v: 0, l: azar(.7, 1.15), gota: true }); } }
  function trozos(s, x, y, n, dx, dy) { for (var i = 0; i < n; i++) { var a = azar(0, TAU), v = azar(.35, 1) * H * 1.05; particulas.push({ im: s.fruta, x: x, y: y, vx: (Math.cos(a) * .55 + dx) * v, vy: (Math.sin(a) * .55 + dy) * v, t: azar(.035, .075) * H, r: azar(0, TAU), vr: azar(-9, 9), v: 0, l: 1.5 }); } }

  // x, y (fracción de la pantalla), tamaño (fracción del alto), cerca = delante de las paletas y desenfocada
  var CASAS = [[.350, .475, .088, 0], [.672, .495, .075, 0], [.092, .575, .07, 0], [.915, .520, .066, 0], [.372, .700, .052, 0], [.612, .70, .058, 0], [.0, .70, .23, 1], [1.0, .74, .19, 1]];
  var CASAS_ALTA = [[.12, .33, .052, 0], [.88, .30, .056, 0], [.10, .62, .05, 0], [.90, .66, .045, 0], [.16, .80, .04, 0], [.02, .93, .13, 1], [1, .50, .10, 1]];
  function siembra(s, x, y) {
    var l = alta ? CASAS_ALTA : CASAS;
    frutas = l.map(function (c, i) { var a = i / l.length * TAU + .6, v = azar(.5, 1.1) * H; return { s: s, c: c, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - H * .4, r: azar(-3, 3), vr: azar(-5, 5), r0: azar(-.6, .6), e: .1, ve: 0, n: i * 1.7 }; });
  }
  function pasoFrutas(dt) {
    frutas.forEach(function (f) {
      var c = f.c, prof = c[3] ? -.055 : .022 + c[2] * .12, hx = c[0] * W - raton.nx * W * prof + Math.sin(ahora * .7 + f.n) * H * .008, hy = c[1] * H - raton.ny * H * prof + Math.cos(ahora * .9 + f.n * 1.3) * H * .012, ax = (hx - f.x) * 30 - f.vx * 6.4, ay = (hy - f.y) * 30 - f.vy * 6.4;
      if (raton.dentro && !alta) { var dx = f.x - raton.x, dy = f.y - raton.y, d = Math.hypot(dx, dy) + 1, al = H * .2; if (d < al) { var fz = (1 - d / al) * H * 11; ax += dx / d * fz; ay += dy / d * fz; f.vr += (dx > 0 ? 1 : -1) * (1 - d / al) * 22 * dt; } }
      f.vx += ax * dt; f.vy += ay * dt; f.x += f.vx * dt; f.y += f.vy * dt;
      f.vr += ((f.r0 + Math.sin(ahora * .5 + f.n) * .22 - f.r) * 14 - f.vr * 3.6) * dt; f.r += f.vr * dt; f.ve += ((1 - f.e) * 90 - f.ve * 11) * dt; f.e += f.ve * dt;
    });
    salen = salen.filter(function (f) { f.vy += H * 3.1 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.r += f.vr * dt; return f.y < H * 1.4 && f.x > -W * .4 && f.x < W * 1.4; });
    particulas = particulas.filter(function (q) { q.v += dt; q.vy += H * 2.9 * dt; q.vx *= 1 - .9 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; return q.v < q.l && q.y < H * 1.2; });
  }
  function pintaFruta(c, f, cerca) {
    var t = f.c[2] * H * 1.2 * Math.max(f.e, .01); c.save(); c.translate(f.x, f.y);
    if (!cerca) { var g = t * .46; c.globalAlpha = .26; c.save(); c.translate(t * .13, t * .17); c.rotate(f.r); c.filter = 'none'; c.drawImage(sombraRedonda, -g * 1.25, -g * 1.25, g * 2.5, g * 2.5); c.restore(); c.globalAlpha = 1; }
    c.rotate(f.r); c.drawImage(cerca ? f.s.cerca : f.s.fruta, -t / 2, -t / 2, t, t); c.restore();
  }
  var sombraRedonda = (function () { var c = lienzo(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 20, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.55, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })();

  /* ---------- cambios de sabor ---------- */
  function cambia(i) {
    var s = SABORES[i], p = paletas[i], ox = acota(p.x, -W * .05, W * 1.05), oy = acota(p.y, 0, H); actual = i;
    if (arrancado && ahora - arrancado < .9) { ox = W / 2; oy = H * .9; }
    capas.push({ s: s, t0: ahora, x: ox, y: oy, f: azar(0, 9) });
    frutas.forEach(function (f) { f.vx += -sentido * H * azar(.7, 1.5); f.vy -= H * azar(.35, .9); f.vr += azar(-8, 8); salen.push(f); });
    siembra(s, ox, oy); salpica(s, ox, oy, 16, .9, -sentido * .3, -.5);
    var r = document.documentElement.style; r.setProperty('--tinta', s.tinta); r.setProperty('--hondo', s.hondo); document.querySelector('meta[name=theme-color]').content = s.fondo;
    Array.prototype.forEach.call($('#sabores').children, function (b, j) { b.setAttribute('aria-current', j === i); }); $('#aviso').textContent = s.nombre;
  }
  function gira(n) { meta = acota(meta + n, Math.ceil(pos - 2.2), Math.floor(pos + 2.2)); }
  function veA(i) { var d = vuelta(i - Math.round(meta)); if (d > N / 2) d -= N; meta += d; }

  /* ---------- caja ---------- */
  function pide() {
    if (pedidas.length >= N) { pedidas = []; Array.prototype.forEach.call($('#puestos').children, function (e) { e.className = ''; }); caja.classList.remove('abierta'); document.body.classList.remove('con-caja'); botonPedir.firstElementChild.textContent = 'A la caja'; return; }
    var p = paletas[vuelta(Math.round(pos))], n = pedidas.length; if (p.cae) return; pedidas.push(p.i); caja.classList.add('abierta'); document.body.classList.add('con-caja'); cuenta();
    var copia = lienzo(P.ancho / 2, P.alto / 2); copia.getContext('2d').drawImage(p.img, 0, 0, P.ancho / 2, P.alto / 2);
    vuelos.push({ im: copia, t0: ahora, x: p.x, y: p.y, e: p.e * esc, n: n, i: p.i }); salpica(p.s, p.x, p.y, 14, .9, 0, -.6); nueva(p); p.esc = .4;
    if (pedidas.length === N) botonPedir.firstElementChild.textContent = 'Empezar otra';
  }
  function cuenta() { var n = pedidas.length; $('#caja-titulo').textContent = n === N ? 'Caja lista' : 'Tu caja'; $('#caja-cuenta').textContent = n + ' de ' + N; }
  function llega(v) { var e = $('#puestos').children[v.n]; if (!e || pedidas[v.n] !== v.i) return; e.style.backgroundImage = 'url(img/' + SABORES[v.i].id + '.webp)'; e.className = 'puesta'; caja.classList.remove('golpe'); void caja.offsetWidth; caja.classList.add('golpe'); if (v.n === N - 1) SABORES.forEach(function (s) { trozos(s, W - caja.offsetWidth / 2, H - caja.offsetHeight, 4, -.25, -1.1); }); }

  /* ---------- cada cuadro ---------- */
  var previo = 0;
  function cuadro(ms) {
    var dt = Math.min((ms - previo) / 1000, .05) || .016; previo = ms; ahora = ms / 1000; requestAnimationFrame(cuadro);
    var pasos = Math.ceil(dt / .006), h = dt / pasos, i;
    if (arrastre && arrastre.mueve) { var a0 = pos; pos += (arrastre.meta - pos) * (1 - Math.exp(-dt * 22)); vel += ((pos - a0) / dt - vel) * .35; }
    else for (i = 0; i < pasos; i++) { var fr = ahora - arrancado < 1.6 ? 44 : 92; vel += ((meta - pos) * fr - vel * (fr === 44 ? 10.5 : 14.2)) * h; pos += vel * h; }
    raton.nx += ((raton.dentro ? raton.x / W - .5 : 0) - raton.nx) * (1 - Math.exp(-dt * 7)); raton.ny += ((raton.dentro ? raton.y / H - .5 : 0) - raton.ny) * (1 - Math.exp(-dt * 7)); raton.fuerza = (raton.fuerza || 0) + ((raton.dentro ? acota(1.25 - Math.max(0, raton.y / H - .46) * 4, 0, 1) : 0) - (raton.fuerza || 0)) * (1 - Math.exp(-dt * 6));

    var entra = 1 - Math.pow(1 - acota((ahora - arrancado) / 1.1, 0, 1), 4);
    paletas.forEach(function (p) {
      var d = ((p.i - pos + N / 2) % N + N) % N - N / 2, q = pareja(d), cerca = 1 - suave(Math.abs(d)); p.d = d;
      p.ve += ((1 - p.esc) * 170 - p.ve * 15) * dt; p.esc += p.ve * dt; p.ap *= Math.exp(-dt * 9);
      p.x = q.x + p.ap * 2; p.y = q.y + Math.sin(ahora * 1.15 + p.i * 1.9) * H * .006 + (1 - entra) * H * .9; p.r = q.r - acota(vel * .045, -.2, .2) + Math.sin(ahora * .85 + p.i * 2.3) * .012 + p.ap * .012; p.e = q.e * Math.max(p.esc, .01);
      if (p.cae) { var t = ahora - p.cae; p.y += H * 2.4 * t * t - H * .35 * t; p.r += t * .9; if (t > .85) nueva(p); }
      var ver = Math.abs(d) < 2.75; p.vista.style.visibility = ver ? 'visible' : 'hidden'; if (!ver) return;
      p.vista.style.zIndex = 20 - Math.round(Math.abs(d) * 4);
      p.vista.style.transform = 'translate3d(' + (p.x - PIVX * esc).toFixed(2) + 'px,' + (p.y - PIVY * esc).toFixed(2) + 'px,0) rotateY(' + (raton.nx * 26 * cerca).toFixed(2) + 'deg) rotateX(' + (-raton.ny * 15 * cerca).toFixed(2) + 'deg) rotate(' + p.r.toFixed(4) + 'rad) scale(' + p.e.toFixed(4) + ')';
      // el brillo sigue al mouse sobre el hielo
      if (cerca > .25 || p.brillo) {
        var c = p.cv, L = local(p, raton.x, raton.y), fz = raton.dentro && cerca > .25 ? cerca : 0, huella = p.mordidas.length + '|' + fz.toFixed(2) + '|' + (fz ? Math.round(L.x / 7) + ',' + Math.round(L.y / 7) : ''); if (huella === p.huella && p.brillo !== true) return; p.huella = huella; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, P.ancho, P.alto); c.drawImage(p.base, 0, 0);
        if (fz) { var g = c.createRadialGradient(L.x, L.y, 10, L.x, L.y, 470); g.addColorStop(0, 'rgba(255,255,255,' + .62 * fz + ')'); g.addColorStop(.45, 'rgba(255,255,255,' + .2 * fz + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(0, 0, P.ancho, P.hombro); c.globalCompositeOperation = 'destination-in'; c.drawImage(p.base, 0, 0); }
        p.brillo = fz ? 1 : false;
      }
    });
    var cual = vuelta(Math.round(pos)); if (cual !== actual) { sentido = vel > 0 || (arrastre && arrastre.dir > 0) ? 1 : -1; cambia(cual); }
    pasoFrutas(dt);

    // fondo: colores, palabra, sombras y frutas de atrás
    cf.setTransform(dpr, 0, 0, dpr, 0, 0); var ini = 0; for (i = 0; i < capas.length; i++) if (ahora - capas[i].t0 > .95) ini = i; if (ini) { capas.splice(0, ini); } capas.forEach(function (cp) { pintaCapa(cf, cp); });
    paletas.forEach(function (p) { if (Math.abs(p.d) > 2.75) return; var w = p.sombra.width, al = p.sombra.height, k = esc * p.e * 3; cf.save(); cf.globalAlpha = p.mordidas.length ? .12 : .30; cf.translate(p.x + H * .030, p.y + H * .034); cf.rotate(p.r); cf.drawImage(p.sombra, (-PIVX / 3 - 40) * k, (-PIVY / 3 - 40) * k, w * k, al * k); cf.restore(); });
    salen.forEach(function (f) { if (!f.c[3]) pintaFruta(cf, f); }); frutas.forEach(function (f) { if (!f.c[3]) pintaFruta(cf, f); });

    // delante: frutas cercanas, jugo y paletas que vuelan a la caja
    cj.setTransform(dpr, 0, 0, dpr, 0, 0); cj.clearRect(0, 0, W, H);
    salen.forEach(function (f) { if (f.c[3]) pintaFruta(cj, f, 1); }); frutas.forEach(function (f) { if (f.c[3]) pintaFruta(cj, f, 1); });
    particulas.forEach(function (q) { var m = acota((q.l - q.v) / .25, 0, 1), vv = Math.hypot(q.vx, q.vy), es = q.gota ? 1 + Math.min(vv / H * .55, 1.1) : 1; cj.save(); cj.translate(q.x, q.y); cj.rotate(q.gota ? Math.atan2(q.vy, q.vx) : q.r); cj.scale(q.t * m * es, q.t * m / Math.sqrt(es)); cj.drawImage(q.im, -.5, -.5, 1, 1); cj.restore(); });
    vuelos = vuelos.filter(function (v) {
      var t = acota((ahora - v.t0) / .62, 0, 1), e = t * t * (3 - 2 * t), w = caja.offsetWidth, fx = W - parseFloat(getComputedStyle(caja).right) - w * (.95 - (v.n + .5) / N * .9), fy = H - caja.offsetHeight + w * .06, x = v.x + (fx - v.x) * e, y = v.y + (fy - v.y) * e - Math.sin(Math.PI * t) * H * .26, k = v.e * (1 - e) + w * .158 / 560 * e;
      cj.save(); cj.translate(x, y); cj.rotate(Math.sin(Math.PI * t) * .9); cj.scale(k * 2, k * 2); cj.drawImage(v.im, -PIVX / 2, -PIVY / 2); cj.restore(); if (t >= 1) { llega(v); return false; } return true;
    });
    if (raton.dentro) etiqueta(); if (raton.dentro) cursor.style.transform = 'translate3d(' + raton.x + 'px,' + raton.y + 'px,0)';
  }

  /* ---------- mouse, dedo y teclado ---------- */
  function senala(e) {
    raton.x = e.clientX; raton.y = e.clientY - arriba; if (e.pointerType === 'mouse') { if (!raton.dentro) document.body.classList.add('vivo'); raton.dentro = true; }
    raton.boton = !!(e.target.closest && e.target.closest('button'));
  }
  var letrero = null;
  function etiqueta() { // se revisa en cada cuadro: las paletas se mueven aunque el mouse esté quieto
    var t = raton.boton || (arrastre && arrastre.mueve) ? null : tocada(raton.x, raton.y), txt = t ? (Math.abs(t.p.d) < .5 ? (t.hielo ? 'Morder' : '') : 'Girar') : '', clave = txt + raton.boton; if (clave === letrero) return; letrero = clave;
    if (txt) cursorTxt.textContent = txt; cursor.classList.toggle('con-texto', !!txt); cursor.classList.toggle('boton', !!raton.boton);
  }
  addEventListener('pointermove', function (e) {
    senala(e); if (!arrastre) return; var dx = e.clientX - arrastre.x; if (Math.abs(dx) > 8) arrastre.mueve = true;
    if (arrastre.mueve) { var m = arrastre.pos - dx / pasoX; arrastre.dir = m - arrastre.meta || arrastre.dir; arrastre.meta = m; }
  });
  escena.addEventListener('pointerdown', function (e) { senala(e); cursor.classList.add('abajo'); if (e.target.closest('button') || e.button) return; arrastre = { x: e.clientX, y: e.clientY, pos: pos, meta: pos, dir: 0 }; });
  function suelta(e) {
    cursor.classList.remove('abajo'); if (!arrastre) return; var a = arrastre; arrastre = null;
    if (a.mueve) { meta = Math.round(pos + acota(vel * .16, -.9, .9)); return; }
    if (e.type === 'pointercancel') return; var t = tocada(e.clientX, e.clientY - arriba); if (!t) return; if (Math.abs(t.p.d) < .5) { if (t.hielo) muerde(t.p, t.q); } else meta = Math.round(pos + t.p.d);
  }
  addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
  document.addEventListener('mouseleave', function () { raton.dentro = false; document.body.classList.remove('vivo'); });
  var acum = 0, ultimo = 0, toque = 0;
  addEventListener('wheel', function (e) {
    e.preventDefault(); var d = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode === 1 ? 33 : 1), a = performance.now();
    if (Math.abs(d) >= 60) { if (a - ultimo > 80) { gira(Math.sign(d)); ultimo = a; } return; }
    if (a - toque > 220) acum = 0; toque = a; acum += d; if (a - ultimo > 430 && Math.abs(acum) > 40) { gira(Math.sign(acum)); acum = 0; ultimo = a; }
  }, { passive: false });
  addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') gira(1); else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') gira(-1);
    else if (e.key === 'f' || e.key === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
  });
  botonPedir.addEventListener('click', pide);
  addEventListener('resize', function () { var antes = alta; medidas(); if (antes !== alta && actual >= 0) siembra(SABORES[actual], W / 2, H / 2); });

  /* ---------- arranque ---------- */
  SABORES.forEach(function (s, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = s.nombre; b.setAttribute('aria-label', s.nombre); b.addEventListener('click', function () { veA(i); }); $('#sabores').appendChild(b); $('#puestos').appendChild(document.createElement('i')); });
  capas.push({ s: null, t0: -9 });
  Promise.all(SABORES.map(function (s) { return Promise.all([carga('img/' + s.id + '.webp'), carga('img/' + s.id + '-sombra.webp'), carga('img/fruta-' + s.id + '.webp'), carga('img/fruta-' + s.id + '-cerca.webp')]); })).then(function (l) {
    paletas = l.map(function (m, i) { return hazPaleta(SABORES[i], i, m[0], m[1], m[2], m[3]); }); medidas(); actual = -1;
    requestAnimationFrame(function (ms) { previo = ms; ahora = arrancado = ms / 1000; cuadro(ms); });
  });
  window.__pulpa = { gira: gira, veA: veA, pide: pide, estado: function () { return { pos: pos, vel: vel, meta: meta, actual: actual, capas: capas.length, particulas: particulas.length, pedidas: pedidas.length, mordidas: paletas.map(function (p) { return p.mordidas.length; }) }; } };
})();

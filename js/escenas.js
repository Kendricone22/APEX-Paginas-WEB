/* Dos escenas que avanzan con el scroll: el logo se vuelve interfaz, y el recorrido de El Portón. Sin librerías. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const raiz = document.documentElement;
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), tramo = (t, a, b) => lim((t - a) / (b - a)), mezcla = (a, b, u) => a + (b - a) * u;
  const ida = u => 1 - Math.pow(1 - u, 3), vaiven = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const ver = (el, si) => el.classList.toggle('fuera', !si);
  let W = 0, H = 0, dpr = 1, movil = false, mxs = 0, mys = 0, mx = 0, my = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  const ESCENAS = {};

  /* deslizamiento propio: el del navegador se apaga cuando el sistema tiene las animaciones quitadas. Si la persona toca o mueve la rueda, se suelta */
  let viaje = 0;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { viaje++; }, { passive: true }));
  window.deslizar = y => {
    const a = scrollY, d = Math.min(y, raiz.scrollHeight - innerHeight) - a, dura = lim(320 + Math.abs(d) * .25, 320, 850), n = ++viaje; let t0 = 0;
    const paso = t => { if (n !== viaje) return; t0 = t0 || t; const u = lim((t - t0) / dura); scrollTo({ top: a + d * vaiven(u), behavior: 'instant' }); if (u < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  };

  /* ================= 1. las letras se desarman y sus líneas forman catálogo, agenda y panel ================= */
  const lienzo = $('#trazo'), g = lienzo.getContext('2d'), N = 150;
  const puntos = d => [...d.matchAll(/[ML]\s*(-?[\d.]+)[ ,](-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
  const LETRAS = $$('.isla-marca path').map(p => p.getAttribute('d').split(/(?=M)/).map(s => s.trim()).filter(Boolean).map(puntos));
  const caja = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  function repartir(p) {                     // N puntos a distancias iguales, en sentido horario y empezando arriba a la izquierda
    p = p.slice(); let area = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; area += a[0] * b[1] - b[0] * a[1]; }); if (area < 0) p.reverse();
    let k = 0; p.forEach((q, i) => { if (q[0] + q[1] < p[k][0] + p[k][1]) k = i; }); p = p.slice(k).concat(p.slice(0, k), [p[k]]);
    const ac = [0]; for (let i = 1; i < p.length; i++) ac.push(ac[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const L = ac[ac.length - 1], r = []; let j = 1;
    for (let i = 0; i < N; i++) { const d = L * i / N; while (ac[j] < d) j++; const u = (d - ac[j - 1]) / (ac[j] - ac[j - 1] || 1); r.push([mezcla(p[j - 1][0], p[j][0], u), mezcla(p[j - 1][1], p[j][1], u)]); }
    for (let i = 0; i < p.length - 1; i++) { const z = p[(i || p.length - 1) - 1], q = p[i], w = p[i + 1], g1 = Math.atan2(q[1] - z[1], q[0] - z[0]), g2 = Math.atan2(w[1] - q[1], w[0] - q[0]); if (Math.cos(g1 - g2) < .94) r[Math.round(ac[i] / L * N) % N] = q.slice(); }          // las esquinas quedan en punta
    return r;
  }
  /* marcos de 500×340: 0 catálogo, 1 agenda, 2 panel. [marco, destino] para cada contorno de letra */
  const A = 500, B = 340;
  const enCelda = p => p.map(([x, y]) => [250 + (x - 1397) * .165, 177 + (y - 179.75) * .165]);          // la X llega completa, con su pieza, a una casilla de la agenda
  const DEST = [[[0, caja(0, 0, A, B)], [0, caja(184, 34, 132, 128)]], [[1, caja(0, 0, A, B)], [1, caja(0, 0, A, 58)]], [[2, caja(0, 0, A, B)]], [[1, enCelda(LETRAS[3][0])]], [[1, enCelda(LETRAS[4][0])]]];
  const EXTRA = [[0, caja(32, 34, 132, 128)], [0, caja(336, 34, 132, 128)], [0, caja(32, 190, 436, 50)], [0, caja(32, 262, 220, 46)],
    [1, [[0, 140], [A, 140]]], [1, [[0, 214], [A, 214]]], [1, [[100, 58], [100, B]]], [1, [[200, 58], [200, B]]], [1, [[300, 58], [300, B]]], [1, [[400, 58], [400, B]]],
    [2, [[120, 0], [120, B]]], [2, [[152, 60], [462, 60]]], [2, [[152, 120], [404, 120]]], [2, [[152, 180], [440, 180]]], [2, [[152, 240], [360, 240]]], [2, [[152, 292], [420, 292]]], [2, [[30, 60], [90, 60]]], [2, [[30, 110], [90, 110]]], [2, [[30, 160], [90, 160]]]];
  const ROTULO = ['Pedidos', 'Citas', 'Operación'];
  const formas = LETRAS.map((subs, i) => subs.map((p, k) => ({ a: repartir(p), b: repartir(DEST[i][Math.min(k, DEST[i].length - 1)][1]), m: DEST[i][Math.min(k, DEST[i].length - 1)][0] })));
  let marcos = [];
  function pintarTrazo(t) {
    const uT = vaiven(tramo(t, -.7, .22)), uM = tramo(t, .5, 1.08), uE = tramo(t, .92, 1.3);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const s = W * (movil ? .86 : .62) / 1631, ox = W / 2 - 815 * s, oy = H * (movil ? .36 : .42) - 180 * s;
    const R = Math.max(W, H) * .42, luz = g.createRadialGradient(W / 2, H * .42, 0, W / 2, H * .42, R), al = .3 * uT * (1 - .55 * uM);
    luz.addColorStop(0, `rgba(28,108,252,${al})`); luz.addColorStop(1, 'rgba(28,108,252,0)'); g.fillStyle = luz; g.fillRect(0, 0, W, H);
    g.lineJoin = 'round'; g.lineWidth = movil ? 1.5 : 1.8;
    const aMarco = (m, p) => [marcos[m].x + p[0] * marcos[m].s, marcos[m].y + p[1] * marcos[m].s];
    formas.forEach((subs, i) => {
      const u = vaiven(tramo(uM, i * .07, .72 + i * .07));
      subs.forEach(f => {
        const pieza = i === 4, fin = Math.max(2, Math.round(N * lim(uT * 1.5 - i * .1)));
        g.beginPath();
        for (let n = 0; n < fin; n++) {
          const a = f.a[n], b = aMarco(f.m, f.b[n]), x = mezcla(ox + a[0] * s, b[0], u), y = mezcla(oy + a[1] * s, b[1], u) - Math.sin(Math.PI * u) * H * .05;
          n ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        if (fin >= N) g.closePath();
        if (pieza) { g.fillStyle = '#1C6CFC'; g.globalAlpha = fin >= N ? 1 : .25; g.fill(); g.globalAlpha = 1; } else { g.strokeStyle = '#F3F5F8'; g.stroke(); if (i === 3 && uM > 0) { g.fillStyle = '#F3F5F8'; g.globalAlpha = uM; g.fill(); g.globalAlpha = 1; } }
      });
    });
    if (uE > 0) {
      g.strokeStyle = 'rgba(243,245,248,.62)';
      EXTRA.forEach(([m, p], i) => {
        const u = ida(tramo(uE, i % 6 * .07, .6 + i % 6 * .07)); if (u <= 0) return;
        const q = p.map(v => aMarco(m, v)); if (p.length > 2) q.push(q[0]);
        let L = 0; for (let k = 1; k < q.length; k++) L += Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1]);
        g.setLineDash([L * u, L]); g.beginPath(); q.forEach((v, k) => k ? g.lineTo(...v) : g.moveTo(...v)); g.stroke(); g.setLineDash([]);
      });
      g.fillStyle = `rgba(243,245,248,${uE})`; g.font = `700 ${movil ? 17 : 22}px "Space Grotesk","Segoe UI",sans-serif`; g.textBaseline = 'alphabetic';
      marcos.forEach((m, i) => g.fillText(ROTULO[i], movil ? m.x + A * m.s + 16 : m.x, movil ? m.y + 18 : m.y - 16));
    }
  }
  const frases = $$('.frases>*');
  ESCENAS.trazo = {
    fin: 1.5,
    medir() {
      lienzo.width = Math.round(lienzo.clientWidth * dpr); lienzo.height = Math.round(lienzo.clientHeight * dpr); const h = lienzo.clientHeight;
      if (movil) { const s = Math.min(W * .56 / A, (h * .66 - 40) / (3 * B + 72)); marcos = [0, 1, 2].map(i => ({ x: 20, y: 78 + i * (B * s + 20), s })); }
      else { const ancho = Math.min(W * .84, 1240), hueco = ancho * .035, s = (ancho - 2 * hueco) / 3 / A; marcos = [0, 1, 2].map(i => ({ x: (W - ancho) / 2 + i * (A * s + hueco), y: Math.max(110, h * .4 - B * s / 2), s })); }
    },
    pintar(t) {
      const antes = H; H = lienzo.clientHeight; pintarTrazo(t); H = antes;
      const f1 = tramo(t, -.45, -.15) * (1 - tramo(t, .46, .6)), f2 = tramo(t, .72, .92);
      [f1, f2].forEach((a, i) => { frases[i].style.opacity = a; frases[i].style.transform = `translate3d(0,${(1 - a) * 18}px,0)`; });
    }
  };

  /* ================= 2. El Portón: elige, arma, pide ================= */
  const campos = $$('.campo'), palabras = $$('.palabra'), tel = $('.tel'), vistas = $$('.tel img'), cajaTel = $('.tel-caja');
  const P = { tel: [-.62, .12], c2: [.55, 1.0], c3: [1.35, 1.8], fin: 2.1 };
  ESCENAS.porton = {
    fin: P.fin, medir() {},
    pintar(t) {
      const r = Math.hypot(W, H) * .62, py = movil ? 44 : 52, u2 = vaiven(tramo(t, ...P.c2)), u3 = vaiven(tramo(t, ...P.c3));
      ver(campos[0], u2 < 1); ver(campos[1], u2 > 0 && u3 < 1); ver(campos[2], u3 > 0); ver(cajaTel, true);
      campos[1].style.clipPath = u2 < 1 ? `circle(${u2 * r}px at 50% ${py}%)` : 'none'; campos[2].style.clipPath = u3 < 1 ? `circle(${u3 * r}px at 50% ${py}%)` : 'none';
      const e1 = ida(tramo(t, P.tel[0] + .1, P.tel[1] + .1));
      [[P.tel[0], P.c2[1]], [P.c2[0], P.c3[1]], [P.c3[0], P.fin + .5]].forEach(([a, b], i) => { palabras[i].style.transform = `translate3d(${(tramo(t, a, b) - .5) * -W * .07 - mxs * 14}px,${i ? 0 : (1 - e1) * H * .5}px,0)`; });
      const en = ida(tramo(t, ...P.tel)), pulso = Math.sin(Math.PI * tramo(t, ...P.c2)) + Math.sin(Math.PI * tramo(t, ...P.c3));
      tel.style.transform = `translate3d(0,${(1 - en) * H * .5}px,0) rotateX(${mezcla(18, 0, en) - mys * 5}deg) rotateY(${mezcla(-26, 0, en) + mxs * 9 + pulso * 9}deg) scale(${1 - pulso * .045})`;
      const pasos = [1, vaiven(tramo(t, .18, .42)), vaiven(tramo(t, P.c2[0] + .06, P.c2[1] - .04)), vaiven(tramo(t, P.c3[0] + .06, P.c3[1] - .04))];
      vistas.forEach((im, i) => { if (i) im.style.transform = `translate3d(0,${(1 - pasos[i]) * 101}%,0)`; });
    }
  };

  /* ================= reloj ================= */
  const lista = $$('.cine').map(sec => ({ sec, el: $('.pantalla', sec), e: ESCENAS[sec.dataset.escena], nombre: sec.dataset.escena, t: -9, ult: -99, activa: false })), de = {};
  lista.forEach(s => { de[s.nombre] = s; });
  const metaDe = s => lim(-s.sec.getBoundingClientRect().top / H / .9, -1.3, s.e.fin);
  let corre = false, antes = 0;
  function medir() {
    W = raiz.clientWidth; H = lista[0].el.clientHeight; movil = W <= 760 || W <= innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    lista.forEach(s => { s.sec.style.height = Math.round(H * (s.e.fin * .9 + 1)) + 'px'; s.e.medir(); s.ult = -99; });
    lista.forEach(s => { s.t = metaDe(s); s.e.pintar(s.t); });
  }
  function cuadro(ahora) {
    const vivas = lista.filter(s => s.activa); if (!vivas.length) { corre = false; return; }
    requestAnimationFrame(cuadro); const dt = Math.min(.05, (ahora - antes) / 1000 || .016); antes = ahora;
    mxs += (mx - mxs) * (1 - Math.exp(-dt * 6)); mys += (my - mys) * (1 - Math.exp(-dt * 6)); let algo = false;
    for (const s of vivas) {
      const m = metaDe(s); s.t = Math.abs(m - s.t) > 1.6 ? m : s.t + (m - s.t) * (1 - Math.exp(-dt * 12)); if (Math.abs(m - s.t) < .0006) s.t = m;
      const clave = s.t + (s.nombre === 'porton' ? mxs * .01 + mys * .003 : 0); if (Math.abs(clave - s.ult) > 1e-5) { s.ult = clave; s.e.pintar(s.t); algo = true; }
    }
    if (algo && window.alPintar) window.alPintar();
  }
  const prender = () => { if (!corre && lista.some(s => s.activa)) { corre = true; antes = performance.now(); requestAnimationFrame(cuadro); } };
  lista.forEach(s => new IntersectionObserver(es => { s.activa = es[0].isIntersecting; prender(); }, { rootMargin: '30% 0px' }).observe(s.sec));
  let ancho = 0, alto = 0;
  addEventListener('resize', () => { if (raiz.clientWidth !== ancho || Math.abs(innerHeight - alto) > 120) { ancho = raiz.clientWidth; alto = innerHeight; medir(); } });
  ancho = raiz.clientWidth; alto = innerHeight; medir();
  document.fonts && document.fonts.ready.then(medir);
  window.__escenas = { de };
})();

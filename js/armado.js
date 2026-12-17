/* Del código al resultado, en dos momentos:
   1. Escena con el scroll: el código de verdad de cada demostración se escribe, despega letra por letra y forma la pantalla. Al final la ventana
      se acomoda en su sitio y queda viva, lista para usar.
   2. Al cambiar de área, la pantalla anterior se desarma en código y ese código forma la siguiente (aquí el tiempo lo lleva GSAP, que se carga solo al acercarse).
   Nada es un video: se leen la letra, el color y el lugar de cada pieza de la página y se dibujan en un lienzo. Va después de panel.js y antes de muestra.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sec = $('.soluciones'), fijo = $('.sol-fijo'), zona = $('.explora'), caja = $('.paneles'), luz = $('.luz-sol'), pista = $('.pista-sol'), frases = $$('.f-sol>*');
  const ACTOS = ['web', 'pedidos', 'dashboard'];          // las tres pantallas que arma el scroll; la última es la que queda abierta
  const chico = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mz = (a, b, u) => a + (b - a) * u, tramo = (t, a, b) => lim((t - a) / (b - a));
  const vaiven = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, sale = u => 1 - Math.pow(1 - u, 3), suave = (t, a, b) => { const u = tramo(t, a, b); return u * u * (3 - 2 * u); };
  let semilla = 7; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const MONO = 'ui-monospace,"Cascadia Code","SF Mono",Menlo,Consolas,monospace', LINEA = '#F3F5F8';
  const BRILLO = .85;          // fuerza del resplandor con la pantalla quieta
  const TINTA = { p: '#7C88A6', t: '#7FB0FF', a: '#A5B3D1', s: '#C9DBFF', x: '#FFFFFF', n: '#7FB0FF', c: '#A5B3D1', v: '#FFFFFF' };
  const XP = $$('.isla-marca path').slice(3, 5).map(p => new Path2D(p.getAttribute('d')));

  /* ---- leer la pantalla: dónde está cada letra y cada bloque de color ---- */
  const FUERA = 'svg,canvas,.oculto,[hidden],.no';
  function leer(panel) {
    const demo = $('.demo', panel), oc = panel.hidden, tr = demo.style.transform; panel.hidden = false; demo.style.transform = 'none';
    const R = demo.getBoundingClientRect(), letras = [], cajas = [{ x: 0, y: 0, w: R.width, h: R.height, r: chico.matches ? 16 : 20, col: 'rgb(14, 16, 22)', el: demo, marco: true }], est = new Map(), w = document.createTreeWalker(demo, NodeFilter.SHOW_TEXT), rg = document.createRange();
    const ver = p => {
      let e = est.get(p); if (e) return e; const s = getComputedStyle(p), b = p.getBoundingClientRect();
      e = { f: [s.fontStyle + ' ' + s.fontWeight, s.fontFamily], z: parseFloat(s.fontSize), c: s.color, may: s.textTransform === 'capitalize', si: s.visibility === 'visible' && b.width > 0 && !p.closest(FUERA), der: s.overflow === 'hidden' ? b.right : 1e9 }; est.set(p, e); return e; };
    for (let n; (n = w.nextNode()) && letras.length < 900;) {
      const t = n.data; if (!t.trim()) continue; const p = n.parentElement, e = ver(p); if (!e.si) continue;
      for (let i = 0; i < t.length; i++) {
        if (t[i] <= ' ' || t[i] === ' ') continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const b = rg.getBoundingClientRect(), x = b.left - R.left, y = b.top - R.top;
        if (!b.width || x < 0 || y < 0 || x > R.width || y + b.height > R.height || b.right > e.der + 1) continue;
        letras.push({ c: e.may && !i ? t[i].toUpperCase() : t[i], x: x + b.width / 2, y: y + b.height / 2, f: e.f, z: e.z, col: e.c, el: p });
      }
    }
    for (const el of demo.querySelectorAll('*')) {
      if (cajas.length > 130) break; if (el.closest(FUERA)) continue; const s = getComputedStyle(el), img = el.tagName === 'IMG' ? el : null;
      if (!img && (s.backgroundColor === 'rgba(0, 0, 0, 0)' || s.visibility !== 'visible')) continue; const b = el.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || b.bottom - R.top > R.height + 2) continue;
      cajas.push({ x: b.left - R.left, y: b.top - R.top, w: b.width, h: b.height, r: Math.min(parseFloat(s.borderTopLeftRadius) || 0, b.width / 2, b.height / 2), col: s.backgroundColor, img, cabe: s.objectFit === 'contain', el });
    }
    demo.style.transform = tr; panel.hidden = oc; return { panel, demo, letras, cajas, W: R.width, H: R.height };
  }

  /* ---- escribir su código: las etiquetas a la izquierda y los estilos a la derecha ---- */
  const nom = el => el.tagName.toLowerCase(), clase = el => [...el.classList].filter(c => !/^(armando|llega|por-armar|ya|no|entra|nuevo)$/.test(c)).slice(0, 2).join(' ');
  const hexa = c => { const m = c.match(/[\d.]+/g).map(Number); return m.length > 3 && m[3] < 1 ? `rgb(${m[0]} ${m[1]} ${m[2]} / ${Math.round(m[3] * 100)}%)` : '#' + m.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  const PEGADOS = new Set(['SMALL', 'EM', 'SPAN', 'B', 'STRONG', 'I', 'svg', 'OUTPUT', 'DT', 'DD']);
  function codigo(P, M) {
    const cel = P.W < 620, oc = P.panel.hidden; P.panel.hidden = false; const z = cel ? 13 : 15, al = cel ? 21 : 25, g = document.createElement('canvas').getContext('2d'); g.font = `500 ${z}px ${MONO}`; const an = g.measureText('m').width;
    const Y0 = -M * .55, alto = (cel ? Math.min(P.H, 590) : Math.min(P.H, 700)) + M * 1.1, X1 = cel ? 14 : -M * .3, X2 = P.W * .62 + 30, L = Math.floor(alto / al), M1 = Math.floor(((cel ? P.W + M : X2 - 44) - X1) / an), M2 = Math.floor((P.W + M - X2) / an);
    const hs = [], de = new Map(), regla = new Map();
    const abre = el => { const k = clase(el), t = [['<', 'p'], [nom(el), 't']]; if (nom(el) === 'img') t.push([' src=', 'a'], [`"${el.getAttribute('src').split('/').pop()}"`, 's']); else if (k) t.push([' class=', 'a'], [`"${k}"`, 's']); t.push(['>', 'p']); return t; }, cierra = el => [['</', 'p'], [nom(el), 't'], ['>', 'p']];
    const mira = el => !el.matches('canvas,.oculto,.no,[hidden]') && el.getBoundingClientRect().width > 0;
    const adentro = el => [...el.childNodes].flatMap(n => n.nodeType === 3 ? (n.data.trim() ? [[n.data.replace(/\s+/g, ' '), 'x']] : []) : n.nodeType === 1 && nom(n) !== 'svg' && mira(n) ? (de.set(n, hs.length), [...abre(n), ...adentro(n), ...cierra(n)]) : []);
    (function anda(padre, p) {
      let ant = '', rep = 0;
      for (const el of padre.children) {
        if (nom(el) === 'svg' || !mira(el)) continue; const f = nom(el) + clase(el); rep = f === ant ? rep + 1 : 0; ant = f;
        if (rep > 3 || (rep && !el.textContent.trim())) { de.set(el, hs.length - 1); continue; } de.set(el, hs.length);
        if (nom(el) === 'img') hs.push([p, abre(el)]);
        else if ([...el.children].every(h => PEGADOS.has(h.tagName))) hs.push([p, [...abre(el), ...adentro(el), ...cierra(el)]]);
        else { hs.push([p, abre(el)]); anda(el, p + 1); hs.push([p, cierra(el)]); }
      }
    })(P.demo, 0);
    if (!P.demo.contains(document.querySelector('#x'))) while (hs.length > 6 && hs.length < L) hs.push(...hs.slice(0, L - hs.length));          // si el código es corto, se repite para llenar la altura
    const glifos = [], pone = (partes, x, i, M, p, col, regla) => { const y = Y0 + (i + .5) * al; let k = p * 2; for (const [t, tipo] of partes) for (const c of t) { if (k < M && c !== ' ' && c !== ' ') glifos.push({ c, x: x + (k + .5) * an, y, tipo, i, col, regla }); k++; } };
    hs.slice(0, L).forEach(([p, t], i) => pone(t, X1, i, M1, p, 0));
    if (!cel) {
      let i = 0; const vistos = new Set();
      for (const c of P.cajas) {
        if (c.img) continue; const n1 = clase(c.el).split(' ')[0], k = n1 ? '.' + n1 : nom(c.el), s = k + c.col; if (vistos.has(s)) { c.regla = regla.get(s); continue; } if (i + 4 > L) continue; vistos.add(s);
        const q = { x: X2 + 14 * an, y: Y0 + (i + 1.5) * al, s: z * .9, col: c.col }; regla.set(s, q); c.regla = q;
        pone([[k, 'n'], [' {', 'p']], X2, i++, M2, 0, 1, q); pone([['background', 'c'], [':    ', 'p'], [hexa(c.col), 'v'], [';', 'p']], X2, i++, M2, 1, 1, q);
        if (c.r && i + 2 <= L) pone([['border-radius', 'c'], [': ', 'p'], [Math.round(c.r) + 'px', 'v'], [';', 'p']], X2, i++, M2, 1, 1, q); pone([['}', 'p']], X2, i++, M2, 0, 1, q); if (i + 4 <= L) i++;
      }
    }
    P.panel.hidden = oc; const busca = el => { for (; el && el !== P.demo; el = el.parentElement) if (de.has(el)) return de.get(el); return -1; };
    return { glifos, reglas: [...regla.values()], busca, z, al, cel, L, an, X1, X2, Y0, alto };
  }

  /* ---- todas las letras se dibujan una sola vez en una hoja y de ahí se copian ---- */
  function hoja(dpr) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), m = new Map(); c.width = 2048; c.height = 900; let x = 0, y = 0, alto = 0;
    return { c, de(t, f, z, col) {
      const k = t + f[0] + f[1].slice(0, 12) + z + col; let s = m.get(k); if (s) return s; g.font = `${f[0]} ${z * dpr}px ${f[1]}`; g.textBaseline = 'alphabetic'; const q = g.measureText(t), as = q.fontBoundingBoxAscent, w = Math.ceil(Math.max(q.width, q.actualBoundingBoxRight)) + 4, h = Math.ceil(as + q.fontBoundingBoxDescent) + 4;
      if (x + w > 2048) { x = 0; y += alto + 1; alto = 0; } if (y + h > 900) return m.values().next().value; g.fillStyle = col; g.fillText(t, x + 2, y + 2 + as); s = { x, y, w, h }; m.set(k, s); x += w + 1; alto = Math.max(alto, h); return s;
    } };
  }

  /* ---- preparar una transformación: devuelve cómo se ve en cada instante. Sirve igual para el scroll y para el reloj ---- */
  const lienzo = document.createElement('canvas'), g = lienzo.getContext('2d'); lienzo.className = 'lienzo'; lienzo.setAttribute('aria-hidden', 'true');
  const RITMO = { escena: { f: 1, q: .25, r: 1.75 }, rapido: { f: .5, q: .16, r: 1 }, paseo: { f: .85, q: .4, r: 1.45 } };
  function crea(P, previa, modo) {
    const M = chico.matches ? 60 : modo === 'escena' ? 230 : 130, K = codigo(P, M), { W, H } = P, V = RITMO[modo], T1 = V.f, T2 = V.f + V.q, T3 = T2 + V.r, dpr = Math.min(devicePixelRatio || 1, K.cel ? 2 : 1.6), hj = hoja(dpr), fm = ['500', MONO]; semilla = 7;
    const ny = y => lim((y - K.Y0) / K.alto);
    /* cada letra de la pantalla sale de una letra de su propia línea de código */
    const G = K.glifos.map(q => ({ ...q, sp: hj.de(q.c, fm, K.z, TINTA[q.tipo]) })), porL = []; G.forEach(q => { if (!q.col) (porL[q.i] = porL[q.i] || []).push(q); });
    P.letras.forEach((l, n) => {
      let i = K.busca(l.el); if (i < 0 || !porL[i]) i = Math.floor(l.y / H * porL.length) % porL.length; const fila = porL[i] || G; let q = fila.find(x => !x.fin && x.c === l.c) || fila.find(x => !x.fin && x.tipo !== 'x');
      if (!q) { q = { ...(fila.find(x => x.c === l.c) || fila[n % fila.length]), clon: true, fin: null }; G.push(q); } q.fin = { x: l.x, y: l.y, sp: hj.de(l.c, l.f, l.z, l.col), k: l.z / K.z }; });
    const marcos = P.cajas.filter(c => !c.img && c.w > 40);
    G.forEach(q => {
      if (!q.fin) { const c = (q.regla && azar() < .5 && P.cajas.find(x => x.regla === q.regla)) || marcos[Math.floor(azar() * marcos.length)], d = azar() * 2 * (c.w + c.h); q.fin = { k: .7, ...(d < c.w ? { x: c.x + d, y: c.y } : d < c.w + c.h ? { x: c.x + c.w, y: c.y + d - c.w } : d < 2 * c.w + c.h ? { x: c.x + d - c.w - c.h, y: c.y + c.h } : { x: c.x, y: c.y + d - 2 * c.w - c.h }) }; }
      q.t = T2 + V.r * (.02 + .36 * ny(q.y) + .06 * azar()); q.d = V.r * (.42 + .1 * azar()); q.amp = (azar() - .5) * (K.cel ? 90 : 230); q.alto = .5 + azar() * 1.2; q.ve = V.f * .86 * (q.i / K.L * .7 + (q.x - (q.col ? K.X2 : K.X1)) / W * .42) + azar() * .03; });
    P.cajas.forEach((c, n) => {
      const r = c.regla || K.reglas[n % (K.reglas.length || 1)], i = lim(K.busca(c.el), 0, K.L - 1); c.de = c.marco ? null : r && !c.img ? { x: r.x, y: r.y - r.s / 2, w: r.s, h: r.s, r: 2 } : { x: K.X1, y: K.Y0 + (i + .9) * K.al, w: Math.min(120, c.w), h: 2, r: 1 };
      c.t = T2 + V.r * (c.marco ? 0 : .03 + .26 * lim(c.y / H) + .02 * (n % 5)); c.d = V.r * (c.marco ? .62 : .56); });

    /* si viene de otra pantalla, sus letras se vuelven este código y sus bloques se guardan en los cuadritos de color */
    const orig = G.filter(q => !q.clon), sobra = [];
    if (previa && previa.letras.length) { const paso = Math.max(1, orig.length / previa.letras.length); previa.letras.forEach((l, n) => { const sp = hj.de(l.c, l.f, l.z, l.col), q = orig[Math.floor(n * paso)]; if (q && !q.prev) { q.prev = { x: l.x, y: l.y, sp, k: l.z / K.z }; q.ve = V.f * (.02 + .3 * azar()); } else sobra.push({ x: l.x, y: l.y, sp }); }); }
    const cajasA = previa ? previa.cajas.slice(0, 90).map((c, n) => ({ ...c, a: c.marco ? null : K.reglas.length ? K.reglas[n % K.reglas.length] : { x: K.X1, y: K.Y0 + (n % K.L + .5) * K.al, s: 4 } })) : [];

    const X = v => (v + M) * dpr, E = v => v * dpr, anchoL = Math.round((W + 2 * M) * dpr), altoL = Math.round((H + 2 * M) * dpr);
    const ruta = (x, y, w, h, r) => { g.beginPath(); g.roundRect(X(x), X(y), E(Math.max(0, w)), E(Math.max(0, h)), E(Math.max(0, r))); };
    const sello = (sp, x, y, k, a) => { if (a <= .01 || k <= 0) return; g.globalAlpha = a; const w = sp.w * k, h = sp.h * k; g.drawImage(hj.c, sp.x, sp.y, sp.w, sp.h, X(x) - w / 2, X(y) - h / 2, w, h); };
    const trazar = (c, u) => { const L = E(2 * (c.w + c.h)); g.setLineDash([L * u, L]); ruta(c.x, c.y, c.w, c.h, c.r); g.stroke(); g.setLineDash([]); };
    const estela = !K.cel;
    function pinta(t) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, anchoL, altoL); g.lineWidth = E(K.cel ? 1.3 : 1.6); g.strokeStyle = LINEA; const ult = [];
      for (const c of cajasA) {
        const u = vaiven(tramo(t, 0, V.f * .66)); if (u >= 1) break;
        if (c.marco) { g.globalAlpha = 1 - suave(u, 0, .6); g.fillStyle = c.col; ruta(c.x, c.y, c.w, c.h, c.r); g.fill(); g.globalAlpha = suave(u, 0, .15); trazar(c, 1 - suave(u, .25, 1)); continue; }
        const a = c.a, x = mz(c.x, a.x, u), y = mz(c.y, a.y - a.s / 2, u), w = mz(c.w, a.s, u), h = mz(c.h, a.s, u); ruta(x, y, w, h, mz(c.r, 2, u)); g.globalAlpha = 1 - .85 * suave(u, .02, .4); g.fillStyle = c.col; g.fill(); g.globalAlpha = suave(u, 0, .2) * (1 - suave(u, .7, 1)) * .8; g.stroke();
      }
      for (const r of K.reglas) { const a = suave(t, T1 * .55, T1) * (1 - suave(t, T2 + V.r * .25, T2 + V.r * .5)); if (a > 0) { g.globalAlpha = a; g.fillStyle = r.col; ruta(r.x, r.y - r.s / 2, r.s, r.s, 2); g.fill(); g.globalAlpha = a * .5; g.lineWidth = E(1); g.stroke(); g.lineWidth = E(K.cel ? 1.3 : 1.6); } }
      for (const c of P.cajas) {
        const p = tramo(t, c.t, c.t + c.d); if (p <= 0) continue; const llena = suave(p, .62, .96), raya = 1 - suave(p, .74, 1);
        if (c.marco) { g.globalAlpha = llena; g.fillStyle = c.col; ruta(c.x, c.y, c.w, c.h, c.r); g.fill(); if (raya > 0) { g.globalAlpha = raya; trazar(c, sale(tramo(p, 0, .6))); } ult.push(c); continue; }
        const u = vaiven(tramo(p, 0, .82)), o = c.de, x = mz(o.x, c.x, u), y = mz(o.y, c.y, u), w = mz(o.w, c.w, u), h = mz(o.h, c.h, u), r = mz(o.r, c.r, u); ruta(x, y, w, h, r);
        if (c.img) { g.save(); g.clip(); const n = c.img; if (n.naturalWidth) { const f = c.cabe ? Math.min(w / n.naturalWidth, h / n.naturalHeight) : Math.max(w / n.naturalWidth, h / n.naturalHeight), a = n.naturalWidth * f, b = n.naturalHeight * f; g.globalAlpha = llena; g.drawImage(n, X(x + (w - a) / 2), X(y + (h - b) / 2), E(a), E(b)); } g.restore(); ruta(x, y, w, h, r); }
        else if (c.w > 200 && c.h > 110) { g.globalAlpha = (1 - suave(p, .02, .25)) * .9; g.fillStyle = c.col; g.fill(); if (llena > 0) { g.save(); g.clip(); g.globalAlpha = 1; g.fillRect(X(x), X(y), E(w), E(h * vaiven(tramo(p, .5, .98)))); g.restore(); ruta(x, y, w, h, r); } }
        else { g.globalAlpha = Math.max(llena, 1 - suave(p, .02, .3) * .9); g.fillStyle = c.col; g.fill(); }
        if (raya > 0) { g.globalAlpha = suave(p, 0, .1) * raya * (w > 60 ? .95 : .5); g.stroke(); } ult.push({ x, y, w, h, r, col: c.img ? '#8C7A62' : c.col });
      }
      const b = (t - T2) / (V.r * .56), luzY = K.Y0 + K.alto * vaiven(lim(b)), la = b > 0 ? suave(b, 0, .1) * (1 - suave(b, .9, 1.12)) : 0;          // la línea de luz que va convirtiendo, con la X completa de APEX adelante
      if (la > .01) { const gr = g.createLinearGradient(0, 0, anchoL, 0); [[0, 0], [.16, .95], [.6, .6], [1, 0]].forEach(([p, a]) => gr.addColorStop(p, `rgba(143,182,255,${a})`)); g.globalAlpha = la; g.fillStyle = gr; g.fillRect(0, X(luzY) - E(1), anchoL, E(2)); }
      const vuelo = (dt, f) => { for (const q of G) {
        const p = tramo(t - dt, q.t, q.t + q.d);
        if (p <= 0) {
          if (q.clon || dt) continue; const n = tramo(t, q.ve, q.ve + V.f * (q.prev ? .62 : .1)); let x = q.x, y = q.y; q.v = n > 0 || !!q.prev;
          if (q.prev) { const u = vaiven(n), o = q.prev, ar = Math.sin(Math.PI * u), m = suave(u, .3, .7), ll = 1 + .7 * q.alto * ar; x = mz(o.x, q.x, u) + q.amp * .5 * ar; y = mz(o.y, q.y, u) - 34 * ar; if (m < 1) sello(o.sp, x, y, mz(1, 1 / o.k, u) * ll, 1 - m); if (m > 0) sello(q.sp, x, y, mz(o.k, 1, u) * ll, m); }
          else if (n > 0) sello(q.sp, x, y - 6 * (1 - n), 1, n);
          q.cx = x; q.cy = y; continue;
        }
        if (dt && p >= 1) continue; const o = q.fin, u = vaiven(p), ar = Math.sin(Math.PI * u), x = mz(q.x, o.x, u) + q.amp * ar, y = mz(q.y, o.y, u) - 54 * q.alto * ar, ll = 1 + q.alto * ar, m = suave(p, .35, .68);
        if (!o.sp) sello(q.sp, x, y, mz(1, o.k, u) * ll, f * (1 - suave(p, .45, .85))); else { if (m < 1) sello(q.sp, x, y, mz(1, o.k, u) * ll, f * (1 - m)); if (m > 0) sello(o.sp, x, y, mz(1 / o.k, 1, u) * ll, f * m); } if (!dt) { q.v = !!o.sp || p < .6; q.cx = x; q.cy = y; } } };
      if (estela && t > T2) { vuelo(.05, .14); vuelo(.025, .3); } vuelo(0, 1);
      const sa = 1 - suave(t, 0, V.f * .4); if (sa > 0) for (const l of sobra) sello(l.sp, l.x, l.y - 40 * t, 1, sa);
      if (!previa && t < T1 && t > 0) { let q = null; for (const x of G) if (!x.clon && !x.col && x.ve <= t && (!q || x.ve > q.ve)) q = x; if (q) { g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(X(q.x + K.an * .7), X(q.y - K.al * .36), E(2), E(K.al * .72)); } }
      if (la > .01) { const e = E(K.cel ? 44 : 74) / 484, px = K.cel ? X(6) : X(-M * .3) - E(86), py = X(luzY); g.globalAlpha = la; g.setTransform(e, 0, 0, e, px - 1155 * e, py - 179.75 * e); g.fillStyle = '#fff'; g.fill(XP[0]); g.fillStyle = '#1C6CFC'; g.fill(XP[1]); g.setTransform(1, 0, 0, 1, 0, 0); }
      g.globalAlpha = 1; s.ult = ult;
    }
    const s = { P, demo: P.demo, G, pinta, T1, T2, T3, V, M, W, H, modo, ult: [], anchoL, altoL };
    return s;
  }
  function monta(s) { if (lienzo.parentElement !== s.demo || lienzo.width !== s.anchoL || lienzo.height !== s.altoL) { lienzo.width = s.anchoL; lienzo.height = s.altoL; lienzo.style.cssText = `left:${-s.M}px;top:${-s.M}px;width:${s.W + 2 * s.M}px;height:${s.H + 2 * s.M}px`; s.demo.append(lienzo); } }
  function poner(s, t) {          // dibuja el instante t y, al final, le pasa la pantalla a la demostración de verdad
    const f = suave(t, s.T3 - s.V.r * .1, s.T3); s.demo.classList.toggle('llega', f > 0); lienzo.style.opacity = 1 - f; lienzo.style.visibility = f >= 1 ? 'hidden' : ''; if (f < 1) s.pinta(t);
  }
  const soltar = demo => { demo.classList.remove('armando', 'llega'); demo.style.transform = ''; demo.style.willChange = ''; if (lienzo.parentElement === demo) lienzo.remove(); };
  const camara = (demo, x, y, e, a, gira) => { const c = chico.matches ? [16, -15, 3] : [25, -31, 7]; demo.style.transform = a < .0005 && e === 1 && !x && !y ? 'none' : `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) perspective(1400px) rotateX(${(c[0] * a).toFixed(3)}deg) rotateY(${(c[1] * a + gira).toFixed(3)}deg) rotateZ(${(c[2] * a).toFixed(3)}deg) scale(${e.toFixed(4)})`; };

  /* ================= 1. la escena con el scroll ================= */
  /* todo se mide en pantallas de scroll. Cada acto: cuándo empieza a formarse el código, cuándo despega, cuándo está lista la pantalla */
  const PASO = [[-.5, .32, 1.15], [1.4, 1.86, 2.6], [2.85, 3.31, 4.05]], MUELLE = [4.0, 4.5], FIN = 4.75, ESC = .84;
  let actos = null, H = innerHeight, fija = false, acto = -1, t = -9, corre = false, activa = false, antes = 0, centro = null;
  const meta = () => lim(-sec.getBoundingClientRect().top / (H * ESC), -1.2, FIN), panelDe = k => $('#panel-' + k);
  function medir() {
    H = fijo.clientHeight && chico.matches ? $('.luz-sol').clientHeight : innerHeight; pista.style.height = Math.round(H * ESC * FIN) + 'px'; actos = obra = null; acto = -1; centro = null; if (fija) t = meta();
  }
  let obra = null, mueve = 0; addEventListener('scroll', () => { mueve = performance.now(); }, { passive: true });          // se prepara por partes, cuando la persona no está bajando; si la escena la necesita antes, termina de una
  const todos = $$('.panel', caja), sola = (k, f) => { const eran = todos.map(p => p.hidden), p = panelDe(k); todos.forEach(q => { q.hidden = q !== p; }); const r = f(p); todos.forEach((q, i) => { q.hidden = eran[i]; }); return r; };
  function sitio(p) {          // dónde y de qué tamaño se ve la ventana durante la escena
    const F = fijo.getBoundingClientRect(), d = $('.demo', p), tr = d.style.transform; d.style.transform = 'none'; const r = d.getBoundingClientRect(), ce = chico.matches, an = raizW(); d.style.transform = tr;
    const e = ce ? Math.min(1, H * .66 / r.height, an * .9 / r.width) : Math.min(an * .57 / r.width, (H - 110) / r.height, 1.35), cx = ce ? an / 2 : an - Math.max(an * .03, (an - 1720) / 2) - r.width * e / 2, cy = ce ? 30 + r.height * e / 2 : H / 2; return { e, x: cx - (r.left - F.left) - r.width / 2, y: cy - (r.top - F.top) - r.height / 2 };
  }
  function* pasos() { const L = [], A = [], C = []; for (const k of ACTOS) { L.push(sola(k, leer)); C.push(sola(k, sitio)); yield; } for (let i = 0; i < L.length; i++) { A.push(sola(ACTOS[i], () => crea(L[i], i ? L[i - 1] : null, 'escena'))); yield; } if (acto < 0 && !ahora && window.createImageBitmap) { const p = A[0]; lienzo.width = p.anchoL; lienzo.height = p.altoL; for (const u of [.08, .3, .6]) { p.pinta(p.T2 + p.V.r * u); createImageBitmap(lienzo, 0, 0, 8, 8).catch(() => {}); yield; } } actos = A; centro = C; obra = null; }          // tres cuadros de calentamiento: la tarjeta gráfica queda lista y el primero de verdad no se traba
  function preparar() { obra = obra || pasos(); while (!obra.next().done); }
  const ratito = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 400 }) : f => setTimeout(f, 30), adelanta = () => { if (actos || fija) return; if (performance.now() - mueve < 160 && sec.getBoundingClientRect().top > H * 1.3) return setTimeout(adelanta, 90); obra = obra || pasos(); obra.next(); if (!actos) ratito(adelanta); };
  const raizW = () => document.documentElement.clientWidth;
  function escena(t) {
    const m = suave(t, ...MUELLE), n = t < PASO[1][0] ? 0 : t < PASO[2][0] ? 1 : 2;
    if (t >= MUELLE[1] - .001) { if (!fija) fijar(); return; } if (fija) zafar(); if (!actos) preparar();
    if (acto !== n || panelDe(ACTOS[n]).hidden) { const a = acto; acto = n; ponerTab(ACTOS[n]); if (a >= 0) soltar(actos[a].demo); actos[n].demo.classList.add('armando'); actos[n].demo.style.willChange = 'transform'; }
    const s = actos[n], [a, b, c] = PASO[n], u = t < b ? tramo(t, a, b) * s.T2 : s.T2 + tramo(t, b, c) * s.V.r, k = centro[n], v = k.e; monta(s); poner(s, u);
    const abre = n ? suave(t, a, a + (b - a) * .9) : 1, junta = vaiven(tramo(t, b + (c - b) * .12, c - (c - b) * .06)), al = abre * (1 - junta), lejos = chico.matches ? .25 : .3;
    camara(s.demo, mz(k.x + al * raizW() * (chico.matches ? .02 : .015), 0, m), mz(k.y, 0, m), mz(v * (1 + lejos * al), 1, m), al, (t - b) * 5 * al);
    fijo.style.setProperty('--d', m.toFixed(4)); luz.style.opacity = (suave(t, -.55, .12) * mz(.55 + .45 * Math.max(al, 1 - abre), BRILLO, m)).toFixed(3);
    const fr = [suave(t, -.5, -.15) * (1 - suave(t, .5, .68)), suave(t, .72, .9) * (1 - suave(t, 1.42, 1.6)), suave(t, 2.1, 2.3) * (1 - suave(t, 2.87, 3.05)), suave(t, 3.5, 3.7) * (1 - suave(t, 4.05, 4.2))];
    frases.forEach((f, i) => { f.style.opacity = fr[i]; f.style.visibility = fr[i] ? 'visible' : 'hidden'; f.style.transform = `translate3d(0,${((1 - fr[i]) * 18).toFixed(1)}px,0)`; });
  }
  function fijar() { fija = true; if (acto >= 0 && actos) soltar(actos[acto].demo); acto = -1; fijo.style.setProperty('--d', 1); fijo.classList.remove('rodando'); luz.style.opacity = BRILLO; frases.forEach(f => { f.style.opacity = 0; f.style.visibility = 'hidden'; }); intenta(); }
  function zafar() { fija = false; if (ahora) ahora.tl.progress(1); pend = null; $$('.por-armar').forEach(d => d.classList.remove('por-armar')); fijo.classList.add('rodando'); actos = obra = null; acto = -1; }
  function cuadro(q) {
    if (!activa) { corre = false; return; } requestAnimationFrame(cuadro); const dt = Math.min(.05, (q - antes) / 1000 || .016), m = meta(); antes = q; const v = Math.abs(m - t) > 1.8 ? m : t + (m - t) * (1 - Math.exp(-dt * 11)); if (v === t && (fija || acto >= 0)) return; t = Math.abs(m - v) < .0006 ? m : v; escena(t);
  }

  /* ================= 2. cambiar de área ================= */
  let gs = null, cargando = null, ahora = null, pend = null;
  const carga = () => cargando = cargando || new Promise((ok, mal) => { const s = document.createElement('script'); s.src = 'js/gsap.min.js'; s.onload = () => { gs = window.gsap; ok(); }; s.onerror = mal; document.head.append(s); });
  function foto(panel) {          // lo que hay ahora en la pantalla, para convertirlo en el código siguiente
    if (!gs || !fija) return null; if (ahora) { const s = ahora, L = s.G.filter(q => q.v && q.cx !== undefined).slice(0, 900).map(q => { const l = q.fin && q.fin.l; return { c: q.c, x: q.cx, y: q.cy, f: ['500', MONO], z: 15, col: TINTA[q.tipo] }; }), C = s.ult.slice(); s.tl.kill(); limpia(s); return { letras: L, cajas: C }; }
    const b = panel.getBoundingClientRect(); return b.bottom < 0 || b.top > innerHeight ? null : leer(panel);
  }
  function limpia(s) { ahora = null; soltar(s.demo); gs.set(s.textos, { clearProps: 'all' }); luz.style.opacity = BRILLO; s.avisa(); }
  function arma(panel, previa, rapido) {
    let avisa; const fin = new Promise(r => avisa = r); $('.demo', panel).classList.remove('por-armar'); if (!gs) { avisa(); return fin; } if (ahora) { ahora.tl.kill(); limpia(ahora); }
    const s = crea(leer(panel), previa, rapido ? 'rapido' : 'paseo'), o = { t: 0 }, { T2, T3, V } = s, h3 = $('.dice h3', panel), resto = [$('.dice p', panel), $('.pie-area', panel)]; s.demo.classList.add('armando'); s.demo.style.willChange = 'transform'; monta(s);
    if (!$('.pal', h3)) h3.innerHTML = h3.textContent.split(' ').map(p => `<span class="pal"><span>${p}</span></span>`).join(' '); const pal = $$('.pal>span', h3); s.textos = [...pal, ...resto];
    const dibuja = () => { const t = o.t, a = suave(t, 0, V.f * .9) * (1 - vaiven(tramo(t, T2 + V.r * .1, T2 + V.r * .9))) * (rapido ? .62 : 1); poner(s, t); camara(s.demo, 0, 0, 1 - .1 * a, a, (t - T2) * 4 * a); luz.style.opacity = BRILLO + (1 - BRILLO) * a; };
    s.tl = gs.timeline({ onComplete: () => limpia(s) }).to(o, { t: T3, duration: T3, ease: 'none', onUpdate: dibuja }, 0)
      .fromTo(pal, { yPercent: 112 }, { yPercent: 0, duration: rapido ? .5 : .8, ease: 'power4.out', stagger: { amount: rapido ? .12 : .26, ease: 'power1.in' } }, rapido ? .04 : .15).fromTo(resto, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .55, ease: 'power3.out', stagger: .07 }, rapido ? .16 : .5);
    s.avisa = avisa; s.fin = fin; ahora = s; dibuja(); return fin;
  }
  const libera = () => { pend = null; $$('.por-armar').forEach(d => d.classList.remove('por-armar')); }, intenta = () => { if (pend && fija && gs) { const p = pend; pend = null; if (p.hidden) ponerTab(p.id.slice(6)); arma(p, null, true); } };
  const espera = panel => { libera(); pend = panel; $('.demo', panel).classList.add('por-armar'); carga().then(intenta, libera); setTimeout(() => { if (pend === panel && !gs) libera(); }, 700); };          // con mala señal no se espera a la librería: la demostración aparece lista

  /* ---- cuándo ---- */
  window.armado = {
    foto, arma, espera, fija: () => fija, termina: () => { if (ahora) ahora.tl.progress(1); }, y: (baja = 0) => Math.round(sec.getBoundingClientRect().top + scrollY + H * ESC * (baja > 0 ? FIN : MUELLE[1] + .02) + Math.max(0, baja)),          // «baja»: cuánto más abajo del comienzo se quiere quedar
    arriba() { const y = armado.y(); if (scrollY > y) deslizar(y); },
    async listo() { while (!fija || pend || ahora) { if (ahora) await ahora.fin; else await new Promise(r => setTimeout(r, 120)); } } };
  new IntersectionObserver(es => { activa = es[es.length - 1].isIntersecting; if (activa && !corre) { corre = true; antes = performance.now(); requestAnimationFrame(cuadro); } }, { rootMargin: '10% 0px' }).observe(sec);
  const cerca = new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) return; cerca.disconnect(); $$('img[loading=lazy]', zona).forEach(i => { i.loading = 'eager'; }); carga().catch(() => {}); ratito(adelanta); }, { rootMargin: '110% 0px 380% 0px' }); cerca.observe(sec);
  zona.addEventListener('pointerdown', e => { if (ahora && e.target.closest('.demo')) armado.termina(); }, true);
  fijo.addEventListener('click', e => { if (!fija && e.target.closest('.demo') && acto >= 0) { e.stopPropagation(); abrirDemo(ACTOS[acto]); scrollTo({ top: armado.y(), behavior: 'instant' }); } }, true);          // tocar la pantalla mientras se arma la deja lista para usar
  let ancho = innerWidth, alto = innerHeight; addEventListener('resize', () => { if (innerWidth === ancho && Math.abs(innerHeight - alto) < 130) return; ancho = innerWidth; alto = innerHeight; armado.termina(); medir(); t = -9; if (!fija) fijo.classList.add('rodando'); });
  fijo.classList.add('rodando'); medir(); document.fonts && document.fonts.ready.then(() => { if (acto < 0) actos = obra = null; });
})();

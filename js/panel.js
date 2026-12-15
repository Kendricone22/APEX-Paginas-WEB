/* Panel administrativo: la pantalla de inicio completa, con un negocio ficticio.
   Cada día tiene sus pedidos inventados y de ellos salen todas las cifras, así que las tarjetas, la gráfica,
   la tabla y lo más vendido siempre coinciden. Nada se envía ni se guarda. Va después de areas.js */
(() => {
  const d = document.querySelector('#demo-panel'); if (!d) return;
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const probo = () => dispatchEvent(new CustomEvent('apex:tema', { detail: { tema: 'panel', demo: true } }));
  const plata = n => '$' + Math.round(n).toLocaleString('es-CO'), dos = n => String(n).padStart(2, '0');
  const corto = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(v % 1e6 ? 1 : 0).replace('.', ',') + ' M' : v >= 1e3 ? '$' + Math.round(v / 1e3) + ' mil' : '$' + v;
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], SEM = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const may = s => s[0].toUpperCase() + s.slice(1), hora = m => { const h = Math.floor(m / 60); return `${h % 12 || 12}:${dos(m % 60)} ${h < 12 ? 'a. m.' : 'p. m.'}`; }, horaC = h => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
  const suma = (a, f) => a.reduce((t, x) => t + f(x), 0);

  /* ---------- el negocio inventado ---------- */
  const ABRE = 9 * 60, CIERRA = 19 * 60, AHORA = 17 * 60 + 20;      // en la demostración siempre son las 5:20 p. m.
  const PROD = [['Ramo de rosas', 95000, 30], ['Orquídea blanca', 120000, 15], ['Ramo de girasoles', 78000, 24], ['Suculentas en caja', 46000, 18], ['Lirios en jarrón', 88000, 11], ['Flores silvestres', 62000, 16]];
  const GENTE = ['Camila R.', 'Jorge T.', 'Marta L.', 'Iván S.', 'Paula G.', 'Andrés M.', 'Lucía V.', 'Felipe O.', 'Sara N.', 'Diego C.', 'Valentina P.', 'Tomás H.', 'Elena B.', 'Nicolás F.'];
  const EST = [['nuevo', 'Nuevo'], ['prep', 'En preparación'], ['camino', 'En camino'], ['listo', 'Entregado']];
  const clave = f => `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`, fecha = k => { const [a, m, x] = k.split('-').map(Number); return new Date(a, m - 1, x); };
  const mas = (k, n) => { const f = fecha(k); f.setDate(f.getDate() + n); return clave(f); };
  const HOY = clave(new Date()), PRIMERO = (new Date().getFullYear() - 2) + '-08-01';
  const azar = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const TEMP = [.9, 1.3, 1, .95, 1.6, 1.05, .95, 1, 1.45, 1, 1.05, 1.3], BASE = [10, 8, 8, 9, 9, 11, 12];
  const DIAS = new Map();
  function dia(k) {        // los pedidos de un día: siempre los mismos para la misma fecha
    if (DIAS.has(k)) return DIAS.get(k);
    const L = [];
    if (k >= PRIMERO && k <= HOY) {
      const f = fecha(k), r = azar(+k.replace(/-/g, '') * 7919), crece = .62 + .19 * (f.getFullYear() - +PRIMERO.slice(0, 4)) + .012 * f.getMonth();
      const n = Math.max(2, Math.round(BASE[f.getDay()] * TEMP[f.getMonth()] * crece * (.82 + r() * .4)));
      for (let i = 0; i < n; i++) {
        const items = [], t = Math.round(ABRE + 12 + (CIERRA - ABRE - 24) * Math.min(1, Math.max(0, (r() + r()) / 2 * 1.12 - .02)));
        for (let q = r() < .22 ? 2 : 1; q--;) { let x = r() * 114, p = 0; while ((x -= PROD[p][2]) > 0) p++; if (!items.some(z => z.p === p)) items.push({ p, n: r() < .1 ? 2 : 1 }); }
        L.push({ k, t, c: GENTE[Math.floor(r() * GENTE.length)], items, v: suma(items, z => PROD[z.p][1] * z.n), e: 3 });
      }
      L.sort((a, b) => b.t - a.t);
    }
    const D = k === HOY ? L.filter(x => x.t <= AHORA - 4) : L;
    if (k === HOY) [0, 0, 1, 1, 2].forEach((e, i) => { if (D[i]) D[i].e = e; });
    DIAS.set(k, D); return D;
  }
  const ventas = k => suma(dia(k), x => x.v);

  /* ---------- tarjetas ---------- */
  let sel = HOY; const kp = { v: $('[data-k=v]'), p: $('[data-k=p]'), t: $('[data-k=t]'), q: $('[data-k=q]') };
  function contar(el, hasta, f) {
    const desde = +el.dataset.n || 0; el.dataset.n = hasta; if (desde === hasta) { el.textContent = f(hasta); return; }
    const t0 = performance.now(), yo = el._c = Symbol(); const paso = t => { if (el._c !== yo) return; const u = Math.min(1, Math.max(0, (t - t0) / 700)), s = 1 - (1 - u) ** 3; el.textContent = f(desde + (hasta - desde) * s); if (u < 1) requestAnimationFrame(paso); }; requestAnimationFrame(paso);
  }
  const TOTAL = () => { let t = 0; for (let k = PRIMERO; k <= HOY; k = mas(k, 1)) t += ventas(k); return t; }; let total = null;
  function tarjetas() {
    const a = dia(sel), b = dia(mas(sel, -1)).filter(x => sel !== HOY || x.t <= AHORA), va = suma(a, x => x.v), vb = suma(b, x => x.v), contra = sel === HOY ? 'a ayer a esta hora' : 'al día anterior';
    const dif = (el, x, y) => { const s = el.parentElement.querySelector('small'), p = y ? Math.round((x - y) / y * 100) : null; s.className = p === null ? '' : p >= 0 ? 'sube' : 'baja'; s.textContent = p === null ? 'Sin datos para comparar' : `${p >= 0 ? '↗' : '↘'} ${Math.abs(p)}% frente ${contra}`; };
    total ??= TOTAL(); contar(kp.v, va, plata); contar(kp.p, a.length, n => String(Math.round(n))); contar(kp.t, total, plata); contar(kp.q, a.length ? va / a.length : 0, plata);
    dif(kp.v, va, vb); dif(kp.p, a.length, b.length); dif(kp.q, a.length ? va / a.length : 0, b.length ? vb / b.length : 0);
  }

  /* ---------- gráfica: 7 días, por mes o por año; al tocar un punto se baja un nivel ---------- */
  const caja = $('.pn-graf'), tit = $('.pn-graf-tit'), atras = $('.pn-atras'), per = $$('[data-g]'), pista = $('.pn-pista'); let g = 'dia', pila = [], serie = [], act = -1;
  const diasMes = m => { const [a, x] = m.split('-').map(Number), n = new Date(a, x, 0).getDate(), o = []; for (let i = 1; i <= n; i++) { const k = `${m}-${dos(i)}`; if (k <= HOY && k >= PRIMERO) o.push(k); } return o; };
  const punto = (k, ks) => ({ k, v: suma(ks, ventas), n: suma(ks, x => dia(x).length) });
  const mesesDe = a => { const o = []; for (let m = 1; m <= 12; m++) { const k = `${a}-${dos(m)}`; if (k <= HOY.slice(0, 7) && k >= PRIMERO.slice(0, 7)) o.push(punto(k, diasMes(k))); } return o; };
  function datos() {
    const z = pila.at(-1), n = z ? z.n : g;
    if (z) {
      if (n === 'mes') return [n, `Ventas de ${z.k}, por mes`, mesesDe(z.k)];
      if (n === 'dia') return [n, `Ventas de ${MES[+z.k.slice(5) - 1]} de ${z.k.slice(0, 4)}, por día`, diasMes(z.k).map(k => punto(k, [k]))];
      const L = dia(z.k), f = fecha(z.k), o = []; for (let h = ABRE / 60; h < CIERRA / 60; h++) { const q = L.filter(x => Math.floor(x.t / 60) === h); o.push({ k: String(h), v: suma(q, x => x.v), n: q.length }); }
      return [n, `Ventas del ${SEM[f.getDay()]} ${f.getDate()} de ${MES[f.getMonth()]}, por hora`, o];
    }
    if (g === 'dia') return [g, 'Ventas de los últimos 7 días', Array.from({ length: 7 }, (_, i) => mas(HOY, i - 6)).map(k => punto(k, [k]))];
    if (g === 'mes') { const o = [], f = new Date(); for (let i = 11; i >= 0; i--) { const q = new Date(f.getFullYear(), f.getMonth() - i, 1), k = clave(q).slice(0, 7); o.push(punto(k, diasMes(k))); } return [g, 'Ventas por mes, últimos 12', o]; }
    const o = []; for (let a = +PRIMERO.slice(0, 4); a <= +HOY.slice(0, 4); a++) { const m = mesesDe(a); o.push({ k: String(a), v: suma(m, x => x.v), n: suma(m, x => x.n) }); } return [g, 'Ventas por año', o];
  }
  const etiq = (n, k, muchos) => n === 'anio' ? k : n === 'mes' ? MES[+k.slice(5, 7) - 1].slice(0, 3) : n === 'hora' ? horaC(+k) : muchos ? String(+k.slice(8)) : `${SEM[fecha(k).getDay()].slice(0, 3)} ${+k.slice(8)}`;
  const larga = (n, k) => { if (n === 'anio') return 'Año ' + k; if (n === 'mes') return `${may(MES[+k.slice(5, 7) - 1])} de ${k.slice(0, 4)}`; if (n === 'hora') return `De ${horaC(+k)} a ${horaC(+k + 1)}`; const f = fecha(k); return `${may(SEM[f.getDay()])} ${f.getDate()} de ${MES[f.getMonth()]}`; };
  let M = null, nivel = 'dia', anima = true;
  function grafica() {
    const [n, t, s] = datos(); nivel = n; serie = s; act = -1; pista.classList.add('no'); tit.textContent = t; atras.hidden = !pila.length; per.forEach(b => b.setAttribute('aria-pressed', !pila.length && b.dataset.g === g));
    const W = Math.max(260, caja.clientWidth), H = W < 480 ? 210 : 232, L = 62, R = 14, T = 12, B = 30, mx = Math.max(...s.map(x => x.v), 1), mag = 10 ** Math.floor(Math.log10(mx)), r = mx / mag, paso = (r <= 1 ? .25 : r <= 2 ? .5 : r <= 5 ? 1 : 2) * mag, tope = Math.ceil(mx / paso) * paso, barras = n === 'anio' || s.length < 2;
    const x = i => barras ? L + (i + .5) * (W - L - R) / s.length : L + i / (s.length - 1) * (W - L - R), y = v => T + (H - T - B) * (1 - v / tope), sal = Math.max(1, Math.ceil(s.length / (W < 480 ? 4 : 7))); M = { W, H, x, y };
    let o = ''; for (let v = 0; v <= tope + 1; v += paso) o += `<line class="guia" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 10}" y="${y(v) + 4}" text-anchor="end">${corto(v)}</text>`;
    if (barras) o += s.map((p, i) => { const a = Math.min(70, (W - L - R) / s.length * .55); return `<rect class="barra" x="${x(i) - a / 2}" y="${y(p.v)}" width="${a}" height="${Math.max(2, H - B - y(p.v))}" rx="4"/>`; }).join('');
    else { const li = s.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(''); o += `<path class="area" d="${li}L${x(s.length - 1)} ${H - B}L${x(0)} ${H - B}Z"/><path class="linea" pathLength="1" d="${li}"/>` + (s.length < 16 ? s.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="4"/>`).join('') : ''); }
    o += s.map((p, i) => (s.length - 1 - i) % sal ? '' : `<text class="pie" x="${i === s.length - 1 && !barras ? W - R + 10 : x(i)}" y="${H - 8}" text-anchor="${i === s.length - 1 && !barras ? 'end' : 'middle'}">${etiq(n, p.k, s.length > 12)}</text>`).join('');
    const an = (W - L - R) / Math.max(1, barras ? s.length : s.length - 1);
    o += '<line class="cursor" y1="' + T + '" y2="' + (H - B) + '"/><circle class="foco" r="6"/>' + s.map((p, i) => `<rect class="zona" data-i="${i}" x="${x(i) - an / 2}" y="${T}" width="${an}" height="${H - T}" ${n === 'hora' ? '' : 'role="button"'} tabindex="${s.length > 12 ? -1 : 0}" aria-label="${larga(n, p.k)}: ${plata(p.v)}, ${p.n} pedidos"/>`).join('');
    caja.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="group" aria-label="${t}">${o}</svg>`;
    if (anima) { const c = { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' }; $('.linea', caja)?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], c); $('.area', caja)?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 450, fill: 'backwards' }); $$('.barra', caja).forEach((b, i) => b.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 520, delay: i * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); }
    anima = true;
  }
  function decir(i) {
    act = i; const c = $('.cursor', caja), f = $('.foco', caja); if (!c) return; const si = i >= 0; c.classList.toggle('si', si); f.classList.toggle('si', si); if (!si) { pista.classList.add('no'); return; }
    const p = serie[i], X = M.x(i), Y = M.y(p.v); c.setAttribute('x1', X); c.setAttribute('x2', X); f.setAttribute('cx', X); f.setAttribute('cy', Y);
    pista.innerHTML = `<b>${plata(p.v)}</b><span>${larga(nivel, p.k)}</span><span>${p.n} ${p.n === 1 ? 'pedido' : 'pedidos'}${nivel === 'hora' ? '' : ' · toca para ver más'}</span>`; pista.classList.remove('no'); const w = pista.offsetWidth, h = pista.offsetHeight; pista.style.transform = `translate(${Math.min(M.W - w, Math.max(0, X - w / 2))}px,${Y - h - 14 < 0 ? Y + 16 : Y - h - 14}px)`;
  }
  const bajar = i => { const p = serie[i]; if (!p || nivel === 'hora') return; pila.push({ n: { anio: 'mes', mes: 'dia', dia: 'hora' }[nivel], k: p.k }); probo(); grafica(); };
  caja.addEventListener('pointermove', e => { const z = e.target.closest('.zona'); if (z && +z.dataset.i !== act) decir(+z.dataset.i); }); caja.addEventListener('pointerleave', () => decir(-1));
  caja.addEventListener('focusin', e => { const z = e.target.closest('.zona'); if (z && z.matches(':focus-visible')) decir(+z.dataset.i); }); caja.addEventListener('focusout', () => decir(-1));
  caja.addEventListener('click', e => { const z = e.target.closest('.zona'); z && bajar(+z.dataset.i); });
  caja.addEventListener('keydown', e => { const z = e.target.closest('.zona'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); bajar(+z.dataset.i); (atras.hidden ? per[0] : atras).focus({ preventScroll: true }); } });
  per.forEach(b => b.addEventListener('click', () => { g = b.dataset.g; pila = []; probo(); grafica(); })); atras.addEventListener('click', () => { pila.pop(); grafica(); if (atras.hidden) per.find(b => b.dataset.g === g).focus({ preventScroll: true }); });

  /* ---------- pedidos, más vendidos y actividad ---------- */
  const cuerpo = $('.pn-tabla tbody'), tp = $('.pn-ped-tit'), top = $('.pn-top'), activ = $('.pn-activ'), bad = $$('.pn-nuevos'), campana = $('.pn-campana'), decirFin = $('.pn-aviso'); let reciente = null;
  const ultimos = () => { let L = dia(sel).slice(); if (sel === HOY) for (let k = mas(HOY, -1); L.length < 6; k = mas(k, -1)) L = L.concat(dia(k)); return L.slice(0, 6); };
  const cosas = x => x.items.map(z => `${PROD[z.p][0]} x${z.n}`).join(', '), foto = p => `<i class="pn-foto" style="background-position:${p % 3 * 50}% ${Math.floor(p / 3) * 100}%"></i>`;
  function pedidos() {
    const L = ultimos(), f = fecha(sel); tp.textContent = sel === HOY ? 'Pedidos recientes' : `Pedidos del ${f.getDate()} de ${MES[f.getMonth()]}`;
    cuerpo.innerHTML = L.map((x, i) => `<tr class="${x === reciente ? 'nuevo' : ''}"><td>${x.c}</td><td>${cosas(x)}</td><td>${plata(x.v)}</td><td><button type="button" class="pn-pill ${EST[x.e][0]}" data-i="${i}" aria-label="Pedido de ${x.c}: ${EST[x.e][1]}. ${x.e < 3 ? 'Avanzar estado' : 'Volver a Nuevo'}">${EST[x.e][1]}</button></td><td>${x.k === HOY || sel !== HOY ? hora(x.t) : 'Ayer'}</td></tr>`).join('');
    const n = dia(HOY).filter(x => !x.e).length; bad.forEach(b => { b.textContent = n; b.hidden = !n; }); campana.setAttribute('aria-label', n ? `${n} pedidos nuevos` : 'Sin pedidos nuevos');
  }
  function listas() {
    const c = PROD.map((_, p) => ({ p, n: 0 })); for (let i = 0; i < 30; i++) dia(mas(HOY, -i)).forEach(x => x.items.forEach(z => { c[z.p].n += z.n; }));
    top.innerHTML = c.sort((a, b) => b.n * PROD[b.p][1] - a.n * PROD[a.p][1]).slice(0, 5).map((x, i) => `<li><em>${i + 1}</em>${foto(x.p)}<span><b>${PROD[x.p][0]}</b><small>${x.n} vendidos</small></span><strong>${plata(x.n * PROD[x.p][1])}</strong></li>`).join('');
    const H = dia(HOY).slice(0, 3).map(x => ({ t: x.t, i: 'carrito', a: 'Nuevo pedido', b: x.c, v: x.v })), P = [{ t: AHORA - 47, i: 'lapiz', a: 'Producto actualizado', b: 'Orquídea blanca' }, { t: AHORA - 190, i: 'lapiz', a: 'Producto actualizado', b: 'Suculentas en caja' }];
    activ.innerHTML = [...H, ...P].sort((a, b) => b.t - a.t).map(x => { const m = Math.max(0, AHORA - x.t), h = Math.round(m / 60); return `<li><i class="pn-ic ${x.i}"><svg aria-hidden="true"><use href="#pn-${x.i}"/></svg></i><span><b>${x.a}</b><small>${x.b} · ${m < 1 ? 'ahora' : m < 60 ? `hace ${m} min` : `hace ${h} h`}</small></span>${x.v ? `<strong>+${plata(x.v)}</strong>` : ''}</li>`; }).join('');
  }
  cuerpo.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const x = ultimos()[b.dataset.i]; x.e = (x.e + 1) % 4; reciente = null; probo(); pedidos(); $(`[data-i="${b.dataset.i}"]`, cuerpo).focus({ preventScroll: true }); avisa(`Pedido de ${x.c}: ${EST[x.e][1].toLowerCase()}.`); });

  /* ---------- fecha, pedido nuevo, sonido y avisos ---------- */
  const campo = $('.pn-fecha input'), texto = $('.pn-fecha b'), hoyB = $('.pn-hoy'); campo.min = mas(PRIMERO, 1); campo.max = HOY; campo.value = HOY;
  const elegir = k => { sel = k && k <= HOY && k >= campo.min ? k : HOY; campo.value = sel; reciente = null; texto.textContent = sel === HOY ? 'Hoy' : `${+sel.slice(8)} de ${MES[+sel.slice(5, 7) - 1]}`; hoyB.hidden = sel === HOY; probo(); tarjetas(); pedidos(); };
  campo.addEventListener('change', () => elegir(campo.value)); hoyB.addEventListener('click', () => { elegir(HOY); campo.focus({ preventScroll: true }); }); campo.addEventListener('click', () => { try { campo.showPicker(); } catch {} });
  let tiempo; function avisa(t) { decirFin.firstElementChild.textContent = t; decirFin.classList.add('si'); clearTimeout(tiempo); tiempo = setTimeout(() => decirFin.classList.remove('si'), 3600); }
  let voz = null; const son = $('.pn-son'); son.addEventListener('click', () => { const si = son.getAttribute('aria-pressed') !== 'true'; son.setAttribute('aria-pressed', si); son.setAttribute('aria-label', si ? 'Sonido de pedidos activado' : 'Sonido de pedidos apagado'); $('use', son).setAttribute('href', si ? '#pn-sonido' : '#pn-silencio'); if (si) { voz ??= new (window.AudioContext || window.webkitAudioContext)(); timbre(); } avisa(si ? 'Con el sonido activo, cada pedido nuevo suena así.' : 'Sonido apagado.'); });
  function timbre() { if (!voz || son.getAttribute('aria-pressed') !== 'true') return; [880, 1320].forEach((f, i) => { const o = voz.createOscillator(), v = voz.createGain(), t = voz.currentTime + i * .13; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.12, t + .01); v.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(v).connect(voz.destination); o.start(t); o.stop(t + .55); }); }
  let vez = 0; $('.pn-nuevo-pedido').addEventListener('click', () => {
    const p = [2, 0, 5, 1, 3, 4][vez % 6], x = { k: HOY, t: AHORA, c: ['Julián A.', 'Mariana E.', 'Óscar D.', 'Laura Z.'][vez++ % 4], items: [{ p, n: 1 }], v: PROD[p][1], e: 0 };
    dia(HOY).unshift(x); total += x.v; sel = HOY; elegir(HOY); reciente = x; pedidos(); listas(); pila = []; g = 'dia'; anima = false; grafica(); timbre(); avisa(`Entró un pedido: ${PROD[p][0].toLowerCase()}, ${plata(x.v)}.`);
    campana.animate([{ rotate: '0deg' }, { rotate: '16deg' }, { rotate: '-13deg' }, { rotate: '8deg' }, { rotate: '0deg' }], { duration: 620 });
  });
  campana.addEventListener('click', () => avisa(bad[0].hidden ? 'No hay pedidos nuevos.' : `Tienes ${bad[0].textContent} por atender. Toca su estado para avanzarlos.`));
  d.addEventListener('click', e => { const b = e.target.closest('[data-dice]'); if (b) { probo(); avisa(b.dataset.dice); } });
  const todo = $('.pn-todo'), abre = si => { d.classList.toggle('todo', si); todo.setAttribute('aria-expanded', si); todo.textContent = si ? 'Ver menos' : 'Ver todo el panel'; };          // la pantalla es larga: se ve el comienzo y se abre completa con el botón
  todo.addEventListener('click', () => { const si = !d.classList.contains('todo'); abre(si); if (!si) armado.arriba(); });
  d.addEventListener('focusin', e => { if (!d.classList.contains('todo') && e.target !== todo && e.target.getBoundingClientRect().bottom > d.getBoundingClientRect().bottom - 60) { d.scrollTop = 0; abre(true); e.target.scrollIntoView({ block: 'nearest' }); } });
  const menu = $('.pn-menu'), lat = $('.pn-lat'); menu.addEventListener('click', () => { const si = lat.classList.toggle('abierto'); menu.setAttribute('aria-expanded', si); menu.setAttribute('aria-label', si ? 'Cerrar el menú del panel' : 'Abrir el menú del panel'); });

  /* ---------- primera vez que se ve: entra en cascada ---------- */
  const f = new Date(); $('.pn-larga').textContent = `${may(SEM[f.getDay()])}, ${f.getDate()} de ${MES[f.getMonth()]}`;
  let ancho = 0, listo = false;
  new ResizeObserver(() => { const w = caja.clientWidth; if (!w || w === ancho) return; const antes = ancho; ancho = w; if (listo) { anima = false; grafica(); } else if (!antes) { listo = true; tarjetas(); pedidos(); listas(); grafica(); { $$('.pn-kpi,.pn-tar').forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' })); } } }).observe(caja);
})();

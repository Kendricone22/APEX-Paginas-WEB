/* Video de la portada. Va escrito dentro de index.html (lo pone arma.py) para arrancar sin esperar a ningún otro archivo.
   1. La versión ligera arranca de inmediato y desde el comienzo, también con las animaciones del sistema apagadas.
   2. Si la señal da, se baja la de alta completa y reemplaza a la ligera en el mismo punto, sin corte.
   3. Si el navegador bloquea la reproducción (ahorro de batería del iPhone), se muestra como imagen en movimiento y arranca al primer toque. */
(() => {
  const v = document.getElementById('intro'), caja = v.parentElement, red = navigator.connection || {};
  let ahora = v, pausa = false, aLaVista = true, imagen = null, intentos = 0, oculta = document.hidden;
  const toca = () => !pausa && aLaVista && !document.hidden;
  // Antes de arrancar junta 2 segundos de video, para que no se trabe con mala señal (Safari ya lo hace solo). Mientras tanto se ve el primer cuadro.
  const apple = /Apple/.test(navigator.vendor), nace = performance.now(); let empezo = false;
  const junto = () => empezo || apple || v.readyState > 3 || (v.buffered.length && v.buffered.end(0) > 2) || performance.now() - nace > 9000;
  const cerca = () => caja.classList.toggle('cerca', ahora.currentTime < 9.5 || ahora.currentTime > 12.85);      // tomas de cerca: el video se funde más con el texto
  function sigue() {
    if (!toca() || !junto()) return; ahora.muted = true;
    const p = ahora.play(); if (p) p.then(() => { if (imagen) { caja.removeChild(imagen); imagen = null; } }, e => { if (e.name === 'NotAllowedError') bloqueado(); });
  }
  function bloqueado() {
    if (imagen) return; const i = new Image(); i.alt = ''; i.onload = () => { if (!imagen && ahora.paused) { imagen = i; caja.append(i); } };
    i.onerror = () => { v.poster = 'video/v11-logo.jpg'; }; i.src = 'video/v11-ligera-h264.mp4';
  }
  function reintenta() { if (ahora !== v || intentos > 8) return; setTimeout(() => { const t = v.currentTime || 0; v.load(); if (t) v.currentTime = t; sigue(); }, Math.min(8000, 1200 * ++intentos)); }
  v.muted = v.defaultMuted = true; cerca(); sigue();
  ['loadeddata', 'progress', 'canplay', 'canplaythrough'].forEach(e => v.addEventListener(e, () => { if (v.paused) sigue(); }));
  v.addEventListener('playing', () => { empezo = true; intentos = 0; }); v.addEventListener('timeupdate', cerca);
  v.addEventListener('error', reintenta); v.lastElementChild.addEventListener('error', reintenta);
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(e => addEventListener(e, () => { if (ahora.paused) sigue(); }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (oculta) { oculta = false; ahora.currentTime = 0; } sigue(); });
  addEventListener('pageshow', sigue); addEventListener('online', sigue); setInterval(() => { if (ahora.paused) sigue(); }, 2500);
  new IntersectionObserver(es => { aLaVista = es[es.length - 1].isIntersecting; if (aLaVista) sigue(); else ahora.pause(); }).observe(caja);
  window.introVideo = { pausa(si) { pausa = si; if (si) ahora.pause(); else sigue(); } };

  /* ---- de ligera a alta ---- */
  const espera = ms => new Promise(r => setTimeout(r, ms)), una = (el, e) => new Promise(r => el.addEventListener(e, r, { once: true }));
  async function elige() {
    const g = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches || innerWidth * devicePixelRatio <= 1500, n = g ? 720 : 1080;
    for (const [f, c] of [['av1', g ? 'av01.0.08M.08' : 'av01.0.09M.08'], ...(g ? [['hevc', 'hvc1.1.6.L120.B0']] : [])]) {
      const tipo = `video/mp4; codecs="${c}"`; if (!v.canPlayType(tipo)) continue;
      try { const i = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: tipo, width: g ? 1280 : 1920, height: n, bitrate: 2e6, framerate: 60 } }); if (i.supported && i.smooth && i.powerEfficient) return `video/v11-${n}-${f}.mp4`; } catch (e) {}
    }
    return `video/v11-${n}-h264.mp4`;
  }
  async function alta() {
    if (red.saveData || /2g|3g/.test(red.effectiveType || '')) return;
    const lista = () => v.buffered.length && v.buffered.end(v.buffered.length - 1) > v.duration - .4;
    for (let i = 0; i < 60 && !lista(); i++) await espera(500);                  // primero termina de bajar la ligera
    if (!lista() || imagen) return;
    const corta = new AbortController(), r = await fetch(await elige(), { signal: corta.signal, priority: 'low' }); if (!r.ok) return;
    const total = +r.headers.get('content-length') || 4e6, lee = r.body.getReader(), partes = [], t0 = performance.now(); let n = 0;
    for (;;) {
      const { done, value } = await lee.read(); if (done) break; partes.push(value); n += value.length;
      const s = (performance.now() - t0) / 1000; if (s > 1.5 && total / n * s > 14) { corta.abort(); return; }      // señal floja: se queda la ligera
    }
    const a = document.createElement('video'); a.muted = a.defaultMuted = a.loop = a.playsInline = true; a.setAttribute('playsinline', ''); a.preload = 'auto'; a.className = 'alta';
    const lleno = una(a, 'loadeddata'); a.src = URL.createObjectURL(new Blob(partes, { type: 'video/mp4' })); a.load(); await lleno; caja.append(a);
    while (v.paused || v.currentTime > 13.8) await espera(200);
    const puesto = una(a, 'seeked'); a.currentTime = v.currentTime + .35; await puesto;
    while (!v.paused && v.currentTime < a.currentTime - .012 && a.currentTime - v.currentTime < 1) await new Promise(requestAnimationFrame);
    await a.play(); ahora = a; a.classList.add('ya'); a.addEventListener('timeupdate', cerca); await espera(450);
    v.pause(); if (!toca()) a.pause();
  }
  const luego = () => setTimeout(() => alta().catch(() => {}), 300); if (document.readyState === 'complete') luego(); else addEventListener('load', luego);
})();

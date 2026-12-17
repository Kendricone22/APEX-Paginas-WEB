/* El caso de la persona: qué necesita y qué negocio tiene. Lo elige una vez y lo acompaña en las demostraciones y en el contacto.
   Se recuerda solo en esta pestaña del navegador (para no perderlo al visitar Pulpa o Niebla): no se envía a ningún lado. Va después de pagina.js y antes de contacto.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = JSON.parse($('#datos-caso').textContent), hilo = $('.hilo'), c = { necesidad: '', sector: '' };
  const memoria = window.recuerda = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem('apex_' + k)); sessionStorage.setItem('apex_' + k, JSON.stringify(v)); } catch (_) { return null; } };
  const viejo = memoria('caso'); if (viejo) { if (D.necesidades[viejo.necesidad]) c.necesidad = viejo.necesidad; if (D.sectores[viejo.sector] || viejo.sector === 'otro') c.sector = viejo.sector; }

  /* de qué experiencia vuelve. Se quita de la dirección para que no quede si comparte el enlace */
  const q = new URLSearchParams(location.search), desde = /^(pulpa|niebla)$/.test(q.get('desde')) ? q.get('desde') : '';
  if (desde) { document.documentElement.dataset.desde = desde; q.delete('desde'); history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '') + location.hash); }

  const abierta = () => $('[role=tab][aria-selected=true]').id.slice(4), boton = (t, atributos, clase = '') => { const b = document.createElement('a'); b.className = clase; b.textContent = t; for (const k in atributos) b.setAttribute(k, atributos[k]); return b; };
  function pinta() {          // la franja sobre la demostración: qué se adaptaría en su caso y cómo cambiarlo
    const k = abierta(), s = D.sectores[c.sector], n = D.necesidades[c.necesidad]; hilo.hidden = !s && !n; hilo.textContent = ''; if (hilo.hidden) return;
    const p = document.createElement('p'), b = document.createElement('b'), botones = document.createElement('div'); b.textContent = (s ? s.n : n.t) + '.';
    p.append(b, ' ' + (s ? s.demos[k] || 'Este ejemplo se ajustaría a la forma en que trabaja tu negocio.' : k === n.demo ? 'Si nos dices qué negocio tienes, verás qué se adaptaría.' : 'Estás viendo otro ejemplo.'));
    if (s) { Object.keys(s.demos).filter(d => d !== k).slice(0, 2).forEach(d => botones.append(boton('Ver ' + D.areas[d].toLowerCase(), { href: '#soluciones', 'data-demo': d }))); if (s.mas) botones.append(boton(s.mas[1], { href: s.mas[0] })); }
    else if (k !== n.demo) botones.append(boton('Volver a ' + D.areas[n.demo].toLowerCase(), { href: '#soluciones', 'data-demo': n.demo }));
    else if (c.necesidad === 'presentar') botones.append(boton('Ver Pulpa y Niebla', { href: '#experiencias' }));
    botones.append(boton(s ? 'Cambiar' : 'Elegir mi negocio', { href: '#elige', 'data-volver': s ? `[data-sector=${c.sector}]` : '[data-sector]' }, 'cambiar')); hilo.append(p, botones);
  }
  const marca = () => { $$('[data-necesidad]').forEach(a => a.toggleAttribute('aria-current', a.dataset.necesidad === c.necesidad)); $$('[data-sector]').forEach(a => a.toggleAttribute('aria-current', a.dataset.sector === c.sector)); $$('.elige [aria-current]').forEach(a => a.setAttribute('aria-current', 'true')); };
  window.caso = {
    D, desde, get necesidad() { return c.necesidad; }, get sector() { return c.sector; },
    elige({ necesidad, sector }) {          // la última elección manda; la otra se conserva
      if (necesidad) c.necesidad = necesidad; if (sector) c.sector = sector; memoria('caso', c); marca(); pinta();
      dispatchEvent(new CustomEvent('apex:caso', { detail: { tipo: necesidad ? 'necesidad' : 'sector', valor: necesidad || sector } }));
    }
  };
  addEventListener('apex:area', pinta); marca(); pinta();
})();

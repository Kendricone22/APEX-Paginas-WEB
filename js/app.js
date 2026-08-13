/* ============================================================
   APEX — lógica de la página
   ============================================================ */
(function () {
  'use strict';

  var CFG   = window.APEX_CONFIG  || {};
  var I18N  = window.APEX_I18N    || {};

  var LANGS = ['es', 'en'];
  var lang  = 'es';

  // URL de este mismo archivo, capturada mientras el script se ejecuta.
  // Sirve para resolver scene.js sin depender de si el navegador resuelve
  // los import() dinámicos contra el documento o contra el script, y sin
  // romperse si el sitio se publica en un subdirectorio.
  var SELF_URL = (document.currentScript && document.currentScript.src) || '';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------ helpers */

  // Resuelve 'hero.title1' dentro del diccionario del idioma activo.
  function t(path) {
    var parts = String(path).split('.');
    var node = I18N[lang];
    for (var i = 0; i < parts.length && node != null; i++) node = node[parts[i]];
    return (node == null) ? '' : node;
  }

  // ¿El sistema pide menos movimiento? Se consulta en vivo (no se
  // cachea) para que el cambio se note sin recargar. __apexForceMotion
  // existe solo para poder probar la rama contraria.
  var mqReduce = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function reducedMotion() {
    if (window.__apexForceMotion === true) return false;
    if (window.__apexForceMotion === 'reduce') return true;
    // Mismo criterio que el CSS y que la escena 3D: si config.js dice
    // 'always', las animaciones se ven aunque el sistema pida menos.
    if ((CFG.motion || 'always') === 'always') return false;
    return !!(mqReduce && mqReduce.matches);
  }

  function finePointer() {
    return !!(window.matchMedia && window.matchMedia('(pointer:fine)').matches);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Enlace de WhatsApp. Si no hay número configurado cae a correo,
  // así la página nunca queda con un botón roto.
  function contactLink() {
    var num = String(CFG.whatsapp || '').replace(/\D/g, '');
    var msg = (CFG.waMessage && CFG.waMessage[lang]) || '';
    if (!num) {
      // El aviso lo da init() una sola vez; aquí solo se cae al correo.
      return 'mailto:' + (CFG.email || '') +
             '?subject=' + encodeURIComponent('APEX — cotización') +
             '&body=' + encodeURIComponent(msg);
    }
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
  }

  function mailLink() {
    var msg = (CFG.waMessage && CFG.waMessage[lang]) || '';
    return 'mailto:' + (CFG.email || '') +
           '?subject=' + encodeURIComponent('APEX — cotización') +
           '&body=' + encodeURIComponent(msg);
  }

  /* ------------------------------------------------ iconos */

  var SCOPE_ICONS = {
    // se entrega
    yes:   '<path d="M4 12.5l5 5L20 6.5"/>',
    // se define contigo
    maybe: '<path d="M4 21v-6M4 11V3M12 21v-9M12 8V3M20 21v-4M20 13V3M1.5 15h5M9.5 8h5M17.5 17h5"/>',
    // sigue siendo del negocio
    no:    '<path d="M3 9l1.6-5h14.8L21 9"/><path d="M4 9h16v11H4z"/><path d="M9.5 20v-6h5v6"/>'
  };

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.3-4.3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.2"/><path d="M12 11.4v1.2"/>',
    grow:   '<path d="M3 17l5.5-5.5 4 4L21 6.5"/><path d="M21 12V6.5h-5.5"/>',
    zero:   '<circle cx="12" cy="12" r="9"/><path d="M5.64 5.64l12.72 12.72"/>',
    code:   '<path d="M9 18l-6-6 6-6"/><path d="M15 6l6 6-6 6"/>',
    hand:   '<path d="M4 20l4-1 9.5-9.5a2.12 2.12 0 10-3-3L5 16l-1 4z"/>',
    chat:   '<path d="M21 12a8 8 0 01-8 8H7l-4 3V12a8 8 0 018-8h2a8 8 0 018 8z"/>',
    phone:  '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 18h3"/>',
    edit:   '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/>'
  };

  /* ------------------------------ datos visuales de cada caso */

  var CASE_ART = {
    porton: {
      img: 'assets/porton-hero.jpg',
      logo: 'assets/porton-logo.png',
      brand: '#E53E3E',
      glow: 'rgba(229,62,62,.38)',
      href: 'https://el-porton-cajica.vercel.app',
      live: true
    },
    arepas: {
      // El cono es su empaque insignia y, siendo un objeto vertical,
      // aguanta el recorte 9:19 del marco del teléfono. Las fotos de
      // plato son apaisadas y se recortarían mal.
      img: 'assets/arepas-cono.jpg',
      logo: 'assets/arepas-logo.png',
      brand: '#D8AE29',
      glow: 'rgba(216,174,41,.34)',
      // Aún no está publicado: sin enlace en vivo, solo la insignia
      // "Entrega en curso". Nunca un dominio inventado.
      href: '',
      live: false
    }
  };

  /* ============================================ RENDER DINÁMICO */

  // Cuenta ascendente. El valor final se escribe YA en el HTML; el
  // contador solo lo baja a cero cuando de verdad va a animar, así que
  // si esto nunca corre, la cifra correcta se ve igual.
  function animateCount(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';

    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;

    var fin = function () { el.textContent = target + suffix; };
    if (reducedMotion()) { fin(); return; }

    var DUR = 950, t0 = null;
    el.textContent = '0' + suffix;
    // Red de seguridad: si rAF no corre (pestaña en segundo plano), la
    // cifra no se queda en cero.
    setTimeout(fin, DUR + 400);

    requestAnimationFrame(function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / DUR);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    });
  }

  function renderStats() {
    var el = $('#hero-stats'); if (!el) return;
    el.innerHTML = (t('stats') || []).map(function (s, i) {
      var m = String(s.n).match(/^(\d+)(.*)$/);
      var num = m
        ? '<span class="n" data-count="' + m[1] + '" data-suffix="' + esc(m[2]) + '">' + esc(s.n) + '</span>'
        : '<span class="n">' + esc(s.n) + '</span>';
      return '<li class="reveal" data-delay="' + (i + 1) + '">' + num +
             '<span class="l">' + esc(s.label) + '</span></li>';
    }).join('');
  }

  function renderMarquee() {
    var track = $('#marquee-track'); if (!track) return;
    var cases = t('cases') || [];
    var html = cases.map(function (c, i) {
      var art = CASE_ART[c.id] || {};
      return '<span class="mq-item reveal" data-delay="' + (i + 2) + '">' +
               (art.logo ? '<img src="' + esc(art.logo) + '" alt="" loading="lazy">' : '') +
               '<span>' + esc(c.name) + '</span>' +
               '<span class="mq-kind">' + esc(c.place) + '</span>' +
             '</span>';
    }).join('');
    // Con pocos clientes se ve mejor centrado y quieto que repitiéndose.
    var few = cases.length <= 4;
    var box = $('#marquee');
    track.classList.toggle('no-scroll', few);
    if (box) box.classList.toggle('is-static', few);
    track.innerHTML = few ? html : html + html;
  }

  // Formas reales en que un dueño describe su problema. Sin tachado:
  // aquí no son enemigos, son el punto de partida.
  function renderProblemChips() {
    var el = $('#problem-chips'); if (!el) return;
    el.innerHTML = (t('problem.chips') || []).map(function (d) {
      return '<span class="chip">' + esc(d) + '</span>';
    }).join('');
  }

  // Contraste entre el camino habitual y el nuestro. Es el diferenciador
  // de la marca, por eso se dibuja en vez de solo contarse.
  function renderApproach() {
    var el = $('#approach-visual'); if (!el) return;

    var fila = function (label, pasos, esApex) {
      return '<div class="flow' + (esApex ? ' flow-apex' : '') + '">' +
               '<span class="flow-label">' + esc(label) + '</span>' +
               '<ol class="flow-steps">' + (pasos || []).map(function (p) {
                 return '<li class="flow-step">' + esc(p) + '</li>';
               }).join('') + '</ol>' +
             '</div>';
    };

    el.innerHTML =
      '<div class="reveal">' + fila(t('approach.commonLabel'), t('approach.commonFlow'), false) + '</div>' +
      '<div class="reveal" data-delay="2">' + fila(t('approach.apexLabel'), t('approach.apexFlow'), true) + '</div>';
  }

  // Aplicaciones: reutiliza la tarjeta .svc (luz superior + spotlight).
  // La última es una tarjeta de cierre que invita a escribir.
  function renderApplications() {
    var el = $('#applications-grid'); if (!el) return;
    var items = t('applications.items') || [];
    var cta = t('applications.ctaCard') || {};

    var html = items.map(function (s, i) {
      return '<article class="svc reveal" data-delay="' + ((i % 2) + 1) + '">' +
               '<span class="svc-num">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
               '<h3 class="svc-name">' + esc(s.name) + '</h3>' +
               '<p class="svc-desc">' + esc(s.desc) + '</p>' +
             '</article>';
    }).join('');

    if (cta.name) {
      html += '<article class="svc svc-cta reveal" data-delay="2">' +
                '<h3 class="svc-name">' + esc(cta.name) + '</h3>' +
                '<p class="svc-desc">' + esc(cta.desc) + '</p>' +
                '<a class="svc-cta-link" href="#contact">' +
                  '<span>' + esc(cta.link) + '</span><span class="arrow">→</span>' +
                '</a>' +
              '</article>';
    }
    el.innerHTML = html;
  }

  function renderCases() {
    var el = $('#cases'); if (!el) return;
    el.innerHTML = (t('cases') || []).map(function (c) {
      var a = CASE_ART[c.id] || {};
      var foot = a.live
        ? '<a class="btn btn-ghost case-link magnetic" href="' + esc(a.href) + '" target="_blank" rel="noopener">' +
            '<span>' + esc(t('work.viewLive')) + '</span><span class="arrow">→</span></a>'
        : '<span class="case-badge">' + esc(t('work.inProgress')) + '</span>';

      return '<article class="case" style="--case-brand:' + esc(a.brand) + ';--case-glow:' + esc(a.glow) + '">' +
        '<div class="case-visual reveal">' +
          '<div class="phone">' +
            '<div class="phone-screen">' +
              '<img src="' + esc(a.img) + '" alt="" loading="lazy">' +
              '<div class="phone-scrim"></div>' +
              '<div class="phone-notch"></div>' +
              '<div class="phone-ui">' +
                '<img class="phone-logo" src="' + esc(a.logo) + '" alt="" loading="lazy">' +
                '<div class="phone-body">' +
                  '<span class="phone-kicker">' + esc(c.kind) + '</span>' +
                  '<h4 class="phone-title">' + esc(c.mockTitle) + '</h4>' +
                  '<p class="phone-price">' + esc(c.mockPrice) + '</p>' +
                  '<span class="phone-btn">' + esc(c.mockBtn) + '</span>' +
                  '<div class="phone-bar"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="case-info">' +
          '<div class="case-meta reveal">' +
            '<span class="kind">' + esc(c.kind) + '</span>' +
            '<span>' + esc(c.place) + '</span>' +
            '<span>' + esc(c.year) + '</span>' +
          '</div>' +
          '<h3 class="case-name reveal" data-delay="1">' + esc(c.name) + '</h3>' +
          // Problema → lo que construimos → qué resuelve. El proyecto es
          // la prueba de que la tecnología se adapta al negocio, no al revés.
          '<div class="case-story reveal" data-delay="2">' +
            '<div class="case-block case-block-problem">' +
              '<span class="case-label">' + esc(t('work.labelProblem')) + '</span>' +
              '<p>' + esc(c.problem) + '</p>' +
            '</div>' +
            '<div class="case-block">' +
              '<span class="case-label">' + esc(t('work.labelBuilt')) + '</span>' +
              '<p>' + esc(c.built) + '</p>' +
            '</div>' +
            '<div class="case-block case-block-solves">' +
              '<span class="case-label">' + esc(t('work.labelSolves')) + '</span>' +
              '<p>' + esc(c.solves) + '</p>' +
            '</div>' +
          '</div>' +
          '<ul class="case-list reveal" data-delay="3">' + (c.bullets || []).map(function (b) {
            return '<li>' + esc(b) + '</li>';
          }).join('') + '</ul>' +
          '<div class="reveal" data-delay="4">' + foot + '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  // Los tres niveles de solución. La barra superior crece con el nivel
  // (33 / 66 / 100 %): comunica la complejidad creciente sin explicarla.
  function renderSolutions() {
    var el = $('#solutions-grid'); if (!el) return;
    var items = t('solutions.items') || [];
    el.innerHTML = items.map(function (f, i) {
      var w = Math.round(((i + 1) / items.length) * 100);
      return '<li class="fit-item reveal' + (f.featured ? ' fit-featured' : '') +
                 '" data-delay="' + (i + 1) + '" style="--fit-w:' + w + '%">' +
               '<span class="fit-step">' + esc(f.step) + '</span>' +
               '<h3 class="fit-name">' + esc(f.name) + '</h3>' +
               '<p class="fit-desc">' + esc(f.desc) + '</p>' +
               '<div class="fit-tags">' + (f.tags || []).map(function (g) {
                 return '<span>' + esc(g) + '</span>';
               }).join('') + '</div>' +
             '</li>';
    }).join('');
  }

  function renderScope() {
    var el = $('#scope-grid'); if (!el) return;
    el.innerHTML = (t('scope.groups') || []).map(function (g, i) {
      return '<article class="scope-group reveal" data-delay="' + (i + 1) + '" data-kind="' + esc(g.kind) + '">' +
               '<h3 class="scope-head">' +
                 '<span class="scope-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' +
                   (SCOPE_ICONS[g.kind] || SCOPE_ICONS.maybe) + '</svg></span>' +
                 '<span>' + esc(g.title) + '</span>' +
               '</h3>' +
               '<ul class="scope-list">' + (g.items || []).map(function (it) {
                 return '<li>' + esc(it) + '</li>';
               }).join('') + '</ul>' +
             '</article>';
    }).join('');
  }

  function renderWhy() {
    var el = $('#why-grid'); if (!el) return;
    el.innerHTML = (t('why.items') || []).map(function (w, i) {
      return '<article class="why-item reveal" data-delay="' + ((i % 3) + 1) + '">' +
               '<div class="why-ico"><svg viewBox="0 0 24 24">' + (ICONS[w.icon] || ICONS.code) + '</svg></div>' +
               '<h3 class="why-name">' + esc(w.name) + '</h3>' +
               '<p class="why-desc">' + esc(w.desc) + '</p>' +
             '</article>';
    }).join('');
  }

  function renderSteps() {
    var el = $('#steps'); if (!el) return;
    el.innerHTML = (t('process.items') || []).map(function (s) {
      return '<li class="step reveal">' +
               '<span class="step-n">' + esc(s.n) + '</span>' +
               '<h3 class="step-name">' + esc(s.name) + '</h3>' +
               '<p class="step-desc">' + esc(s.desc) + '</p>' +
             '</li>';
    }).join('');
  }

  function renderFaq() {
    var el = $('#faq-list'); if (!el) return;
    el.innerHTML = (t('faq.items') || []).map(function (f, i) {
      return '<div class="faq-item reveal">' +
               '<button class="faq-q" type="button" aria-expanded="false" aria-controls="fa-' + i + '">' +
                 '<span>' + esc(f.q) + '</span><span class="faq-sign" aria-hidden="true"></span>' +
               '</button>' +
               '<div class="faq-a" id="fa-' + i + '" role="region">' +
                 '<div class="faq-a-inner">' + esc(f.a) + '</div>' +
               '</div>' +
             '</div>';
    }).join('');
    initFaq();
  }

  function hasWhatsApp() {
    return !!String(CFG.whatsapp || '').replace(/\D/g, '');
  }

  function renderContactLinks() {
    var wa = hasWhatsApp();

    // Botón principal. Sin número configurado NO se anuncia como
    // WhatsApp: cambia etiqueta, icono y se explica debajo.
    var main = $('#cta-wa');
    if (main) {
      main.href = contactLink();
      main.classList.toggle('is-mail', !wa);
      var lbl = $('#cta-wa-label');
      if (lbl) lbl.textContent = wa ? t('contact.wa') : t('contact.waFallback');
    }

    var warn = $('#contact-warn');
    if (warn) {
      warn.hidden = wa;
      warn.textContent = wa ? '' : t('contact.waFallbackNote');
    }

    // El CTA del hero SIEMPRE baja al bloque de contacto, aunque haya
    // WhatsApp: quien aterriza y salta directo al chat llega frío. Que
    // recorra la página primero. El salto a WhatsApp está abajo.
    var hero = $('#cta-hero');
    if (hero) hero.href = '#contact';

    var ml = $('#cta-mail'); if (ml) ml.href = mailLink();

    // Al cambiar de idioma la nota del correo quedaría en el idioma
    // anterior: se cierra y ya se volverá a mostrar si vuelven a pulsar.
    var mn = $('#contact-mail-note');
    if (mn) { mn.hidden = true; mn.textContent = ''; }

    var loc = $('#footer-loc'); if (loc) loc.textContent = CFG.location || '';
    var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
  }

  /* ================================================== I18N */

  function applyStatic() {
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (typeof v === 'string' && v) el.textContent = v;
    });
    document.documentElement.lang = lang;
    document.title = t('meta.title') || document.title;
    var md = $('#meta-desc'); if (md) md.setAttribute('content', t('meta.desc') || '');
    var cur = $('.lang-current'); if (cur) cur.textContent = lang.toUpperCase();
  }

  function renderAll() {
    applyStatic();
    renderStats();
    renderMarquee();
    renderProblemChips();
    renderApproach();
    renderSolutions();
    renderApplications();
    renderCases();
    renderWhy();
    renderScope();
    renderSteps();
    renderFaq();
    renderContactLinks();
    Reveal.scan();
    Reveal.rearm();
  }

  function setLang(next, persist) {
    if (LANGS.indexOf(next) === -1) next = 'es';
    lang = next;
    if (persist !== false) {
      try { localStorage.setItem('apex_lang', lang); } catch (e) {}
    }
    renderAll();
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem('apex_lang'); } catch (e) {}
    if (!saved) {
      var nav = (navigator.language || 'es').toLowerCase();
      saved = nav.indexOf('es') === 0 ? 'es' : 'en';
    }
    setLang(saved, false);

    var btn = $('#lang-toggle');
    if (btn) btn.addEventListener('click', function () {
      setLang(lang === 'es' ? 'en' : 'es');
    });
  }

  /* ============================================ SCROLL REVEAL
     Blindado a propósito: los elementos arrancan invisibles, así que
     un fallo dejaría la página en blanco. Tres caminos redundantes
     (IntersectionObserver + scroll + reintentos) y una red final. */

  var Reveal = (function () {
    var items = [];
    var io = null;

    function markIn(el) {
      if (el.classList.contains('in')) return;
      el.classList.add('in');
      // Las cifras arrancan su cuenta justo cuando aparecen.
      var n = el.querySelector && el.querySelector('.n[data-count]');
      if (n) animateCount(n);
    }

    function scan() {
      items = $$('.reveal');
      if (io) {
        items.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
      }
    }

    // Marca todo lo que esté dentro del viewport O ya por encima de él.
    // Lo de arriba importa: al cambiar de idioma se regenera el DOM y, si
    // el visitante estaba a mitad de página, esos bloques nacerían
    // invisibles y nada volvería a mostrarlos.
    function check() {
      var h = window.innerHeight || 800;
      items.forEach(function (el) {
        if (el.classList.contains('in')) return;
        if (el.getBoundingClientRect().top < h * 0.92) markIn(el);
      });
    }

    function all() { $$('.reveal').forEach(markIn); }

    // Reintentos escalonados. Se vuelven a lanzar tras cada re-render.
    function rearm() {
      [0, 120, 400, 1000].forEach(function (ms) { setTimeout(check, ms); });
    }

    function init() {
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { markIn(e.target); io.unobserve(e.target); }
          });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
      }
      scan();
      // El evento scroll SÍ dispara siempre; el IO a veces no en entornos headless.
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check, { passive: true });
      rearm();
      // Última red: a los 8 s se muestra todo. Tan tarde que ya no se
      // pierde la animación de entrada, pero garantiza que nunca queda
      // contenido invisible si fallaran a la vez el observer y el scroll.
      setTimeout(all, 8000);
    }

    return { init: init, scan: scan, check: check, all: all, rearm: rearm };
  })();

  /* ======================== DESPLAZAMIENTO CONTROLADO
     El CTA del hero no salta a WhatsApp: baja hasta el bloque de
     contacto recorriendo la página entera, para que se vea que hay
     mucho más contenido y den ganas de volver a subir.

     El scroll nativo (scroll-behavior:smooth) recorre 11.000 px en un
     parpadeo, así que se anima a mano con una duración acotada. */

  function easeInOutCubic(p) {
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  }

  function scrollToSection(el) {
    if (!el) return;

    var navH = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
    ) || 68;

    var start = window.scrollY || window.pageYOffset || 0;
    var target = Math.max(0, start + el.getBoundingClientRect().top - navH - 12);
    var dist = target - start;
    if (Math.abs(dist) < 4) return;

    var aterrizar = function () {
      window.scrollTo({ top: target, behavior: 'auto' });
      // Mueve el foco al destino para quien navega con teclado o lector.
      // Con tabindex -1 y foco programático no se pinta el anillo.
      el.setAttribute('tabindex', '-1');
      try { el.focus({ preventScroll: true }); } catch (e) { /* navegador viejo */ }
    };

    if (reducedMotion()) { aterrizar(); return; }

    // Ni tan corto que no se vea la página, ni tan largo que impaciente.
    var dur = Math.min(1600, Math.max(700, Math.abs(dist) * 0.16));
    var t0 = null, cancelado = false;

    var soltar = function () {
      window.removeEventListener('wheel', cancelar);
      window.removeEventListener('touchstart', cancelar);
      window.removeEventListener('keydown', cancelar);
    };
    // Si el visitante toca la rueda, la pantalla o el teclado, mandamos
    // nosotros a un lado: jamás pelear contra su scroll.
    var cancelar = function () { cancelado = true; soltar(); };

    window.addEventListener('wheel', cancelar, { passive: true });
    window.addEventListener('touchstart', cancelar, { passive: true });
    window.addEventListener('keydown', cancelar);

    // Red de seguridad: si rAF no corre, se llega igual al destino.
    var red = setTimeout(function () {
      if (!cancelado) aterrizar();
      soltar();
    }, dur + 350);

    requestAnimationFrame(function paso(ts) {
      if (cancelado) { clearTimeout(red); return; }
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      // behavior:'auto' evita que el suavizado del CSS pelee con esto
      window.scrollTo({ top: Math.round(start + dist * easeInOutCubic(p)), behavior: 'auto' });
      if (p < 1) { requestAnimationFrame(paso); }
      else { clearTimeout(red); soltar(); aterrizar(); }
    });
  }

  function initHeroScroll() {
    var btn = $('#cta-hero');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      var destino = $('#contact');
      if (!destino) return;                 // sin destino, que siga el enlace
      e.preventDefault();
      scrollToSection(destino);
      if (history.replaceState) history.replaceState(null, '', '#contact');
    });
  }

  /* ============================ CORREO SIN CLIENTE
     En escritorio, un mailto: no hace absolutamente nada si el sistema
     no tiene cliente de correo predeterminado (el caso más común en
     Windows). El botón parecía roto. Ahora, además de intentar abrir el
     cliente, copia la dirección y la deja escrita en pantalla, así el
     visitante nunca se queda sin saber a dónde escribir. */

  function initMailFallback() {
    var btn = $('#cta-mail');
    var nota = $('#contact-mail-note');
    if (!btn || !nota) return;

    var limpiar = null;

    btn.addEventListener('click', function () {
      var dir = CFG.email || '';
      if (!dir) return;

      var mostrar = function (txt) {
        nota.textContent = txt;
        nota.hidden = false;
        if (limpiar) clearTimeout(limpiar);
        limpiar = setTimeout(function () { nota.hidden = true; }, 12000);
      };

      // El portapapeles solo existe en contexto seguro (https/localhost);
      // en file:// falla, y por eso siempre se muestra la dirección.
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(dir).then(
          function () { mostrar(t('contact.mailCopied') + ' ' + dir); },
          function () { mostrar(t('contact.mailManual') + ' ' + dir); }
        );
      } else {
        mostrar(t('contact.mailManual') + ' ' + dir);
      }
      // No se hace preventDefault: si hay cliente de correo, que se abra.
    });
  }

  /* ==================================================== NAV */

  function initNav() {
    var nav = $('#nav');
    var burger = $('#nav-burger');
    var panel = $('#nav-mobile');

    function onScroll() {
      if (nav) nav.classList.toggle('is-stuck', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (burger && panel) {
      burger.addEventListener('click', function () {
        var open = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', String(!open));
        panel.hidden = open;
      });
      panel.addEventListener('click', function (e) {
        if (closestFrom(e, 'a')) {
          burger.setAttribute('aria-expanded', 'false');
          panel.hidden = true;
        }
      });
    }
  }

  /* ==================================================== FAQ */

  // Abre el panel hasta su altura real y luego lo deja en 'auto', para que
  // no se recorte si cambia el ancho o el idioma con la pregunta abierta.
  // El temporizador es la red de seguridad: si 'transitionend' no llega
  // (pestaña en segundo plano, compositor detenido), la respuesta se
  // muestra igual en vez de quedarse invisible para siempre.
  function openPanel(a) {
    a.style.height = a.scrollHeight + 'px';
    var settled = false;
    var finish = function (e) {
      if (settled || (e && e.propertyName !== 'height')) return;
      settled = true;
      a.style.height = 'auto';
      a.removeEventListener('transitionend', finish);
    };
    a.addEventListener('transitionend', finish);
    setTimeout(finish, 520);
  }

  function closePanel(a) {
    // Fijar la altura actual en píxeles antes de ir a 0, si no, no hay
    // valor inicial desde el que interpolar y el cierre no se anima.
    a.style.height = a.scrollHeight + 'px';
    void a.offsetHeight;
    a.style.height = '0px';
  }

  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var q = $('.faq-q', item);
      var a = $('.faq-a', item);
      if (!q || !a) return;
      q.addEventListener('click', function () {
        var open = item.classList.contains('is-open');
        // acordeón: cerrar los demás
        $$('.faq-item.is-open').forEach(function (o) {
          if (o === item) return;
          o.classList.remove('is-open');
          var oa = $('.faq-a', o), oq = $('.faq-q', o);
          if (oa) closePanel(oa);
          if (oq) oq.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', !open);
        q.setAttribute('aria-expanded', String(!open));
        if (open) closePanel(a); else openPanel(a);
      });
    });
  }

  /* ======================================= CURSOR + MAGNÉTICO */

  function initCursor() {
    // decorativo: fuera si hay puntero grueso o se pide menos movimiento
    if (!finePointer() || reducedMotion()) return;
    var c = $('#cursor'); if (!c) return;
    var dot = $('.cursor-dot', c), ring = $('.cursor-ring', c);
    var tx = 0, ty = 0, rx = 0, ry = 0, raf = null;

    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (dot) dot.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
      if (!raf) loop();
    });

    function loop() {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ring) ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      raf = (Math.abs(tx - rx) > 0.4 || Math.abs(ty - ry) > 0.4)
        ? requestAnimationFrame(loop) : null;
    }

    var HOT = 'a, button, .svc, .case-visual, .faq-q, .why-item';
    document.addEventListener('mouseover', function (e) {
      if (closestFrom(e, HOT)) document.body.classList.add('cursor-hot');
    });
    document.addEventListener('mouseout', function (e) {
      if (closestFrom(e, HOT)) document.body.classList.remove('cursor-hot');
    });
  }

  // El target de un evento no siempre es un Element (puede ser document
  // o un nodo de texto), y entonces no tiene closest(). Sin esta guarda
  // el manejador lanza una excepción en cada movimiento del ratón.
  function closestFrom(e, sel) {
    var n = e && e.target;
    if (n && n.nodeType === 3) n = n.parentElement;      // nodo de texto
    return (n && typeof n.closest === 'function') ? n.closest(sel) : null;
  }

  function initMagnetic() {
    if (!finePointer() || reducedMotion()) return;
    document.addEventListener('mousemove', function (e) {
      var el = closestFrom(e, '.magnetic');
      $$('.magnetic').forEach(function (m) {
        if (m !== el && m.style.transform) m.style.transform = '';
      });
      if (!el) return;
      var r = el.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      var dy = (e.clientY - (r.top + r.height / 2)) * 0.32;
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    });
  }

  // Luz que sigue al cursor dentro de las tarjetas de servicio.
  function initSpotlight() {
    if (!finePointer() || reducedMotion()) return;
    document.addEventListener('mousemove', function (e) {
      var card = closestFrom(e, '.svc');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ================================== CARGA DEL 3D BAJO DEMANDA
     three.js pesa ~150 KB comprimidos. No se los bajamos a alguien con
     ahorro de datos, en 2G o sin WebGL: la página se ve completa sin la
     escena (el hero mantiene su degradado y su rejilla). */

  function shouldLoad3D() {
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return { ok: false, why: 'sin-webgl' };
    } catch (e) { return { ok: false, why: 'sin-webgl' }; }

    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
      if (conn.saveData) return { ok: false, why: 'ahorro-de-datos' };
      if (/(^|-)(2g|slow-2g)$/.test(String(conn.effectiveType || ''))) {
        return { ok: false, why: 'conexion-lenta' };
      }
    }
    return { ok: true, why: 'ok' };
  }

  // Scripts CLÁSICOS, no módulos: los módulos ES fallan por CORS cuando
  // la página se abre con doble clic (file://) y ahí el 3D no salía.
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;           // conserva el orden: three antes que scene
      s.onload = function () { resolve(src); };
      s.onerror = function () { reject(new Error('no se pudo cargar ' + src)); };
      document.head.appendChild(s);
    });
  }

  function load3D() {
    var verdict = shouldLoad3D();
    window.__apex3D = verdict;
    if (!verdict.ok) return Promise.resolve(null);

    // Carpeta de este archivo, para que funcione igual servido que en
    // file:// y aunque el sitio cuelgue de un subdirectorio.
    var base = SELF_URL ? SELF_URL.replace(/[^/]*$/, '') : 'js/';

    return loadScript(base + 'vendor/three.min.js')
      .then(function () { return loadScript(base + 'scene.js'); })
      .catch(function (e) {
        console.warn('[APEX] no se pudo cargar la escena 3D:', e.message || e);
        return null;
      });
  }

  /* =================================================== INIT */

  function init() {
    initNav();
    Reveal.init();
    initLang();      // dispara el primer render completo
    initCursor();
    initMagnetic();
    initSpotlight();
    initHeroScroll();
    initMailFallback();
    load3D();

    // Aviso de configuración. Sin número, el CTA principal se presenta
    // como correo (etiqueta, icono y nota bajo los botones), nunca como
    // un botón de WhatsApp que en realidad abre otra cosa.
    if (!hasWhatsApp()) {
      console.warn('[APEX] Falta `whatsapp` en js/config.js. El CTA principal ' +
                   'se muestra como correo hasta que lo configures.');
    }

    // Punto de entrada para pruebas manuales.
    window.__apex = {
      setLang: setLang,
      getLang: function () { return lang; },
      revealAll: Reveal.all,
      contactLink: contactLink,
      shouldLoad3D: shouldLoad3D,
      load3D: load3D,
      reducedMotion: reducedMotion,
      hasWhatsApp: hasWhatsApp
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

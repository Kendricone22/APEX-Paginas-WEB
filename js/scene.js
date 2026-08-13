/* ============================================================
   APEX — escena 3D del hero
   Un octaedro = dos pirámides unidas = la cúspide (apex).
   Núcleo facetado + coraza de alambre + halo fresnel + partículas.

   Script CLÁSICO a propósito (no módulo ES): los módulos están
   bloqueados por CORS cuando la página se abre con doble clic
   (file://), y ahí el 3D no aparecía. Usa el global THREE.
   ============================================================ */
(function () {
  'use strict';

  var canvas = document.getElementById('scene');
  if (!canvas) return;

  if (typeof THREE === 'undefined') {
    console.warn('[APEX] three.js no está cargado; el hero se queda con el fondo estático.');
    return;
  }

  /* ------------------------------- ¿debe animarse la escena?
     El interruptor vive en js/config.js:
       motion: 'always' → gira siempre (por defecto)
       motion: 'auto'   → obedece a "reducir movimiento" del sistema
     Ojo: esto SOLO controla la escena 3D. El grano, el cursor, el
     magnetismo y las apariciones al scroll siguen obedeciendo al
     sistema pase lo que pase. */
  function osReduced() {
    return !!(window.matchMedia &&
              window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function shouldAnimate() {
    if (window.__apexForceMotion === true) return true;
    if (window.__apexForceMotion === 'reduce') return false;
    var mode = (window.APEX_CONFIG && window.APEX_CONFIG.motion) || 'always';
    if (mode === 'always') return true;
    return !osReduced();
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (e) {
    // Sin WebGL la página se queda con el degradado CSS del hero. No pasa nada.
    console.warn('[APEX] WebGL no disponible, se usa el fondo estático.', e);
    return;
  }

  /* ---------------------------------------------- calidad */
  var lowEnd =
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4);

  var maxDpr = lowEnd ? 1.25 : 1.9;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearAlpha(0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6.4);

  var group = new THREE.Group();
  scene.add(group);

  var ACCENT = 0x4c7dff;
  var ACCENT_SOFT = 0x8aa9ff;
  var WARM = 0xff9a4d;

  /* ------------------------------------------ núcleo facetado */
  var coreGeo = new THREE.OctahedronGeometry(1.55, 0);
  var core = new THREE.Mesh(
    coreGeo,
    new THREE.MeshStandardMaterial({
      color: 0x11141d,
      metalness: 0.42,
      roughness: 0.26,
      flatShading: true,
      emissive: 0x0a1636,
      emissiveIntensity: 0.6
    })
  );
  group.add(core);

  /* ------------------------------------------- halo fresnel */
  var fresnelMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(ACCENT_SOFT) },
      uPower: { value: 2.6 },
      uIntensity: { value: 1.15 }
    },
    vertexShader: [
      'varying vec3 vN;',
      'varying vec3 vP;',
      'void main() {',
      '  vN = normalize(normalMatrix * normal);',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  vP = mv.xyz;',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'uniform vec3 uColor;',
      'uniform float uPower;',
      'uniform float uIntensity;',
      'varying vec3 vN;',
      'varying vec3 vP;',
      'void main() {',
      '  vec3 V = normalize(-vP);',
      '  float f = pow(1.0 - max(dot(normalize(vN), V), 0.0), uPower);',
      '  gl_FragColor = vec4(uColor * f * uIntensity, f);',
      '}'
    ].join('\n'),
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false
  });
  var halo = new THREE.Mesh(coreGeo, fresnelMat);
  halo.scale.setScalar(1.16);
  group.add(halo);

  /* -------------------------------------- coraza de alambre */
  var shell = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.42, 0),
    new THREE.MeshBasicMaterial({
      color: ACCENT, wireframe: true, transparent: true, opacity: 0.2
    })
  );
  group.add(shell);

  var shell2 = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3.1, 0),
    new THREE.MeshBasicMaterial({
      color: ACCENT_SOFT, wireframe: true, transparent: true, opacity: 0.075
    })
  );
  group.add(shell2);

  /* ------------------------------------------ chispa interior */
  var spark = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshBasicMaterial({
      color: ACCENT_SOFT, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
  );
  group.add(spark);

  /* --------------------------------------------- partículas */
  var COUNT = lowEnd ? 260 : 620;
  var pos = new Float32Array(COUNT * 3);
  for (var i = 0; i < COUNT; i++) {
    var r = 3.4 + Math.random() * 4.2;
    var th = Math.random() * Math.PI * 2;
    var ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3]     = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.72;
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var dust = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      color: ACCENT_SOFT, size: 0.028, transparent: true, opacity: 0.75,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
    })
  );
  scene.add(dust);

  /* ------------------------------------------------- luces */
  var key = new THREE.DirectionalLight(ACCENT, 3.4);
  key.position.set(3.4, 4.2, 5);
  scene.add(key);

  var rim = new THREE.DirectionalLight(WARM, 1.9);
  rim.position.set(-4.2, -1.4, -2.6);
  scene.add(rim);

  var inner = new THREE.PointLight(ACCENT_SOFT, 3.2, 7);
  inner.position.set(0, 0, 0);
  scene.add(inner);

  scene.add(new THREE.AmbientLight(0x2a3350, 0.75));

  /* ------------------------------------------------ tamaño
     Se comprueba en cada frame en vez de confiar en el evento resize:
     al arrancar, clientWidth puede valer 0 si el layout aún no asentó,
     y así también se corrige solo cuando cargan las fuentes o cuando
     la barra del navegador móvil aparece y desaparece. */
  var host = canvas.parentElement || document.body;
  var lastW = -1, lastH = -1;

  function measure() {
    var rect = host.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width  || canvas.clientWidth  || window.innerWidth  || 1));
    var h = Math.max(1, Math.round(rect.height || canvas.clientHeight || window.innerHeight || 1));
    if (w !== lastW || h !== lastH) { lastW = w; lastH = h; applySize(w, h); }
  }

  function applySize(w, h) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;

    // Se decide con innerWidth (que es lo que miran las media queries),
    // no con el ancho del hero, que va sin barra de desplazamiento.
    var vw = window.innerWidth || w;
    if (vw >= 1100)      { group.position.set(2.5, 0.15, 0);  camera.fov = 42; }
    else if (vw >= 900)  { group.position.set(1.8, 0.25, 0);  camera.fov = 46; }
    else                 { group.position.set(0, 1.05, -1.1); camera.fov = 54; }

    group.userData.baseY = group.position.y;
    group.userData.baseZ = group.position.z;

    camera.updateProjectionMatrix();
  }
  measure();
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('orientationchange', measure, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  // Reintentos escalonados: si el primer measure() cae antes de que el
  // layout asiente, el rect del hero puede valer 0 y el buffer nacería
  // con 1 px de ancho. El bucle lo corregiría al frame siguiente, pero
  // no dependemos de eso: un canvas roto se ve, y se ve feo.
  [60, 200, 600, 1500].forEach(function (ms) { setTimeout(measure, ms); });

  /* ------------------------------------------------- mouse */
  var mx = 0, my = 0, tmx = 0, tmy = 0, scrollY = 0;

  if (shouldAnimate()) {
    window.addEventListener('mousemove', function (e) {
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    window.addEventListener('scroll', function () {
      scrollY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });
  }

  /* ------------------------------------------- pose + render */
  var clock = new THREE.Clock();
  var ready = false;

  function markReady() {
    if (ready) return;
    ready = true;
    canvas.classList.add('is-ready');
    // El canvas nace en opacity:0 y sube por transición CSS. Si esa
    // transición no llega a correr, la escena quedaría invisible pese a
    // estarse dibujando: forzamos la opacidad pasado el tiempo de la
    // animación. En un navegador normal esto ya no cambia nada.
    setTimeout(function () { canvas.style.opacity = '1'; }, 1400);
  }

  // Coloca la figura para un instante t y un avance de scroll sp.
  function pose(t, sp) {
    group.rotation.y = t * 0.16 + mx * 0.62;
    group.rotation.x = Math.sin(t * 0.32) * 0.09 + my * 0.34;
    group.position.y = group.userData.baseY + Math.sin(t * 0.7) * 0.075;

    shell.rotation.y = -t * 0.11 - mx * 0.3;
    shell.rotation.z = t * 0.07;
    shell2.rotation.y = t * 0.05;
    shell2.rotation.x = -t * 0.04;

    spark.scale.setScalar(1 + Math.sin(t * 1.9) * 0.14);
    spark.rotation.y = -t * 0.5;
    spark.rotation.x = t * 0.33;
    inner.intensity = 2.6 + Math.sin(t * 1.9) * 0.9;

    fresnelMat.uniforms.uIntensity.value = 1.05 + Math.sin(t * 1.2) * 0.22;

    dust.rotation.y = t * 0.028 + mx * 0.1;
    dust.rotation.x = my * 0.06;

    group.position.z = group.userData.baseZ - sp * 2.2;
    camera.position.y = -sp * 0.5;

    renderer.render(scene, camera);
    markReady();
  }

  var frames = 0;

  function frame() {
    requestAnimationFrame(frame);
    measure();
    frames++;

    // Deja de dibujar cuando el hero ya no se ve (ahorra batería sin
    // depender de document.hidden, que en algunos entornos miente).
    var heroH = lastH || window.innerHeight;
    if (scrollY > heroH * 1.15) return;

    mx += (tmx - mx) * 0.045;
    my += (tmy - my) * 0.045;
    pose(clock.getElapsedTime(), scrollY / (heroH || 1));
  }

  // Una sola imagen, sin bucle: la figura se ve pero no se mueve.
  function drawStatic() {
    measure();
    pose(0.85, 0);
  }

  if (shouldAnimate()) {
    frame();
  } else {
    drawStatic();
    window.addEventListener('resize', drawStatic, { passive: true });
    window.addEventListener('orientationchange', drawStatic, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawStatic);
  }

  // Gancho de depuración, en línea con window.__apex de app.js
  window.__apexScene = {
    scene: scene, camera: camera, renderer: renderer, group: group,
    measure: measure, drawStatic: drawStatic,
    isReady: function () { return ready; },
    animando: shouldAnimate,
    frames: function () { return frames; },
    size: function () { return [lastW, lastH]; }
  };
})();

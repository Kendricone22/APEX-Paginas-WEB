# APEX — sitio de marca

Sitio de una sola página, bilingüe (ES/EN), con escena 3D en el hero.
Vanilla HTML + CSS + JS. Sin build step, sin npm, sin frameworks.

---

## 0. Posicionamiento (léelo antes de tocar el copy)

**APEX es un estudio de soluciones digitales para negocios**, no una agencia
de páginas web ni una empresa de restaurantes. La frase central de marca es:

> No vendemos tecnología. Construimos soluciones.

La lógica de la marca es **negocio → problema → análisis → solución →
construcción → implementación → evolución**. Nunca *cliente → página web*.

Las soluciones se explican en tres niveles (no son planes cerrados):

1. **Soluciones puntuales** — landings, catálogos, páginas informativas,
   menús digitales, portafolios, formularios.
2. **Soluciones funcionales** — catálogos administrables, reservas,
   cotizadores, pedidos, captación, automatizaciones.
3. **Sistemas digitales** — gestión, inventarios, CRM, paneles, bases de
   datos, integraciones. **Este es el fuerte y va marcado visualmente.**

Los restaurantes son **un caso de aplicación**, no el centro de la marca.
Aparecen en dos sitios y solo en dos: la sección Aplicaciones y los proyectos
del portafolio.

**Tampoco** convertir APEX en agencia de todo: nada de logos, redes,
publicidad, video ni branding. La línea es soluciones digitales.

---

## 1. Lo único que tienes que editar

Abre **`js/config.js`** y llena estos dos campos:

```js
whatsapp: '573214429097',
email: 'Jesusrossew12@gmail.com',
```

Mientras `whatsapp` esté vacío la página **no finge**: el botón principal
cambia su etiqueta a *«Escríbenos por correo»*, cambia el icono, abre el
correo y aparece una nota bajo los botones explicándolo. Además la consola te
avisa. Nunca hay un botón que diga WhatsApp y abra otra cosa.

Cuando pongas el número, ese mismo botón pasa a WhatsApp con el mensaje de
diagnóstico ya escrito (negocio, ciudad, cómo recibe pedidos hoy y qué quiere
mejorar). El texto está en `waMessage`, dentro del mismo archivo.

Opcionales: `instagram`, `linkedin` (déjalos vacíos para ocultarlos) y
`location`.

### El interruptor del movimiento

```js
motion: 'always',   // todas las animaciones se ven  ← por defecto
motion: 'auto',     // obedece a "reducir movimiento" del sistema
```

**Si tienes Windows con las animaciones desactivadas** (Configuración ›
Accesibilidad › Efectos visuales › *Efectos de animación*), con `'auto'` verás
la página entera congelada: sin barrido de luz en las tarjetas, sin
apariciones al hacer scroll, sin conteo en las cifras y con el hero quieto.
No está rota: te está haciendo caso.

`motion` controla **todas** las animaciones, no solo el 3D. Funciona así:

- El script del `<head>` lee `config.js` **antes del primer pintado** (por eso
  `config.js` se carga arriba y no al final) y añade la clase `motion-always`
  al `<html>`.
- Todo el bloque `@media (prefers-reduced-motion: reduce)` del CSS cuelga de
  `html:not(.motion-always)`.
- `reducedMotion()` en `app.js` y `shouldAnimate()` en `scene.js` aplican el
  mismo criterio, así que JS y CSS nunca se contradicen.

Con `'auto'` la accesibilidad manda por completo. Con `'always'` la decisión es
del dueño del sitio: se muestran las animaciones aunque el sistema pida menos.

---

## 1.b Cómo se cobra (lo que dice la página, y por qué)

Esto no es solo copy: es el compromiso que la página deja por escrito.

- **Precio fijo por alcance.** Cada proyecto se cotiza cerrado, después de la
  llamada inicial. No hay tarifa por hora ni ajustes sobre la marcha.
- **Sin comisión de APEX por pedido.** APEX no toma un porcentaje de las
  ventas. Es la única frase que se usa: no digas «sin intermediarios», «sin
  retenciones» ni «no cobramos nada» — el negocio sí paga otras cosas
  (pasarelas, plataformas de domicilio, su banco) y prometer lo contrario
  es mentira.
- **Costos externos, explicados antes de empezar.** Dominio, hosting, cuentas
  técnicas y pasarelas se configuran **a nombre del cliente** y sus costos se
  detallan en la propuesta. No prometas hosting gratis: depende del caso.
- **Mantenimiento opcional.** Soporte y cambios posteriores se contratan
  aparte y solo si el cliente los quiere. No hay mensualidad obligatoria.
- **La propiedad es la que se entrega de verdad.** La página dice «recibes los
  accesos acordados», no «te entrego el repositorio». Si en un proyecto vas a
  entregar repo o credenciales, ponlo en la propuesta de ESE proyecto.

---

## 2. Verlo en local

```bash
perl .claude/server-apex.pl
```

Luego abre <http://localhost:4326>.
(También está como configuración `apex-web` en `.claude/launch.json`.)

---

## 3. Publicarlo

Es estático: sirve cualquier hosting gratis. Igual que El Portón:

1. Crea un repo en GitHub y sube el contenido de `apex-web/`.
2. Conéctalo en Vercel → *Framework Preset: **Other***, sin build command.
3. Listo. Cada `git push` redespliega.

No hay variables de entorno ni backend que configurar.

---

## 4. Dónde está cada cosa

| Archivo | Qué contiene |
|---|---|
| `js/config.js` | Tus datos de contacto. **Lo único obligatorio.** |
| `js/data.js` | **Todo el texto**, en español e inglés. Casos, servicios, FAQ, proceso. |
| `js/app.js` | Render, cambio de idioma, scroll reveal, cursor, acordeón. |
| `js/scene.js` | La escena 3D (Three.js). |
| `js/vendor/` | Three.js. No lo toques. |
| `css/styles.css` | Diseño completo. Las variables están arriba del todo. |
| `assets/` | Logos y fotos de los clientes. |

**Para cambiar cualquier texto, ve a `data.js`.** Está partido en `es` y `en`;
si editas uno, edita el otro o quedará desparejo.

### Reglas de redacción (están al inicio de `data.js`, no las rompas)

1. **Una sola voz: plural.** «Construimos», «te decimos», «we build». Nunca
   «yo» ni «I». Mezclar las dos suena a improvisación.
2. **Nada que limite APEX a restaurantes.** Prohibido «tu negocio de comida»,
   «sitios web para restaurantes», o poner el menú y los pedidos como producto
   principal. Ver la sección 0.
3. **Cero métricas sin fuente.** Nada de «carga en 2,5 s», «9 de cada 10
   clientes», «las plataformas cobran 15-30%». Si no lo puedes probar con un
   enlace, no va.
4. **Nada de posicionamiento en Google.** Se habla de *presencia oficial* y de
   *canal propio*, no de rankear.
5. **APEX no opera el negocio.** La solución organiza; confirmación, cobro,
   logística y atención siguen siendo del cliente. Hay una columna del bloque
   Alcance dedicada a esto.
6. **Ningún dominio, testimonio ni resultado inventado.** Arepas 1941 muestra
   su Instagram real y la insignia «Entrega en curso» porque su sitio todavía
   no está publicado.

### El orden de las secciones cuenta una historia

```
hero → prueba → problema → enfoque → soluciones → aplicaciones
     → trabajo → por qué → alcance → proceso → preguntas → contacto
```

Cada una responde a una pregunta del visitante, en el orden en que se la hace:
*qué hacen → a quién le creo → ¿esto me pasa a mí? → ¿cómo piensan? →
¿qué pueden construir? → ¿sirve para lo mío? → ¿lo han hecho? → ¿por qué
ustedes? → ¿qué me van a cobrar? → ¿cómo trabajamos? → dudas → hablemos.*

### Secciones y componentes

- **`#approach`** — el diferenciador de la marca dibujado como **contraste**:
  «Lo habitual: Cliente → Página web» contra «Cómo trabajamos: Negocio →
  Problema → Análisis → Solución → Evolución». Se pinta en `renderApproach()`.
  Las cadenas son **verticales a propósito**: en horizontal, cinco pasos se
  parten en dos filas y dejan flechas colgando; en vertical no se rompe a
  ningún ancho y el contraste (dos eslabones contra cinco) se ve solo.
- **`#solutions`** — los tres niveles. Reutiliza el componente `.fit-item`
  (`renderSolutions()`): la barra superior crece con el nivel (33 / 66 / 100 %
  vía `--fit-w`), así la complejidad creciente se comunica sin explicarla. El
  tercero lleva `featured: true` en los datos → clase `.fit-featured`.
- **`#applications`** — cinco industrias de ejemplo + una tarjeta de cierre.
  Reutiliza `.svc` (`renderApplications()`), con su luz superior y su
  spotlight. La sexta tarjeta lleva `.svc-cta` y enlaza a contacto.
- **`#work`** — cada proyecto se cuenta como **problema → lo que construimos →
  qué resuelve** (`.case-story`, encadenado con una línea vertical). No como
  «website para X».
- **`#scope`** — tres columnas: qué incluye, qué se define contigo y qué sigue
  siendo del negocio. Cada grupo lleva `data-kind="yes|maybe|no"`, que decide
  el icono y el marcador.

Todas son **texto plano siempre visible**: nada depende de pasar el cursor por
encima ni de abrir un acordeón, porque en móvil eso no existe.

### `.statement`: un solo componente para las frases destacadas

La caja con borde de acento se usa en Problema («Ahí entra APEX»), Enfoque,
Alcance y —centrada, con `.statement-center`— en Soluciones («Los sistemas
digitales son nuestro fuerte»). Si necesitas otra frase de remate, usa esta
clase en vez de inventar una nueva.

---

## 5. Añadir un cliente nuevo

Dos pasos:

**a)** En `js/data.js`, añade una entrada al array `cases` **en los dos idiomas**:

```js
{
  id: 'micliente',                    // debe coincidir con el paso (b)
  name: 'Nombre del negocio',
  kind: 'Sistema de gestión',         // etiqueta corta de qué se construyó
  place: 'Ciudad, País',
  year: '2026',
  problem: 'Qué estaba roto ANTES. Concreto, sin adornos.',
  built:   'Qué se construyó para resolverlo.',
  solves:  'Qué cambió para el negocio ahora.',
  bullets: ['Detalle 1', 'Detalle 2', 'Detalle 3'],
  mockTitle: 'TEXTO DEL MOCKUP',      // lo que sale en el teléfono
  mockPrice: 'Desde $00.000',
  mockBtn: 'Acción'
}
```

> Los tres campos `problem` / `built` / `solves` son obligatorios: son lo que
> convierte el proyecto en evidencia de que la tecnología se adapta al
> negocio. Sin ellos el caso vuelve a ser «una web para X».

**b)** En `js/app.js`, añade el bloque visual en `CASE_ART`:

```js
micliente: {
  img:  'assets/micliente-foto.jpg',  // foto VERTICAL (el marco es 9:19)
  logo: 'assets/micliente-logo.png',  // PNG con fondo transparente
  brand: '#RRGGBB',                   // color de la marca del cliente
  glow:  'rgba(R,G,B,.35)',
  url:   'sudominio.com',
  href:  'https://sudominio.com',     // vacío si aún no está publicado
  live:  true                         // false → muestra "Entrega en curso"
}
```

> **La foto tiene que ser vertical.** El marco del teléfono es 9:19,2; una foto
> apaisada se recorta al 28% central y queda fatal. Por eso el caso de Arepas
> usa el cono (objeto vertical) y no una foto de plato.

Las cifras de la franja superior se editan en `stats`, dentro de `data.js`.

---

## 6. Decisiones que conviene no romper

- **El 3D se carga bajo demanda.** `app.js` solo descarga Three.js (~150 KB
  comprimidos) si hay WebGL y la conexión no está en ahorro de datos ni en 2G.
  La página se ve completa sin él. Por eso `scene.js` **no** está en el HTML.
- **Nada de módulos ES: `three.min.js` y `scene.js` son scripts clásicos.**
  Es deliberado. Con `import()` el 3D no aparecía al abrir `index.html` con
  doble clic, porque el navegador bloquea los módulos bajo `file://` por CORS.
  Si algún día vuelves a `import`, el sitio seguirá funcionando servido pero
  se romperá otra vez al abrirlo como archivo. Three.js está fijado en **r159**
  porque es la última versión con build UMD (a partir de r160 solo hay ES).
- **El hero está calculado para caber en 720px de alto.** Si agrandas el
  título o le metes otra línea, revisa que siga cabiendo en una laptop.
- **El velo lateral del hero (≥900px) y la posición del 3D usan el mismo corte
  de 900px.** Si mueves uno, mueve el otro, o el titular quedará sobre la
  figura sin contraste garantizado.
- **La aparición al scroll cuelga de la clase `.js`**, que añade un script en
  el `<head>`. Sin JavaScript esas reglas no existen y el contenido nace
  visible. La opacidad nunca puede ser la condición de que algo exista. Encima
  hay tres caminos redundantes (observer + scroll + reintentos) y una red
  final a los 8 s.
- **`prefers-reduced-motion` se respeta de verdad:** se apagan grano, cursor,
  magnetismo, marquesina, levitaciones e inclinaciones, y la escena 3D se
  dibuja **una sola vez** en vez de animarse. Para probar la rama contraria
  sin cambiar los ajustes del sistema: `window.__apexForceMotion = true`
  **antes** de que cargue `app.js`.
- **Los botones sin JS siguen funcionando:** el CTA de contacto lleva un
  `mailto:` real en el HTML y JS solo lo asciende a WhatsApp si hay número.
- **El CTA del hero NO abre WhatsApp: baja hasta `#contact`.** Es a propósito.
  Quien aterriza y salta directo al chat llega frío; bajándolo por toda la
  página ve que hay más contenido y suele volver a subir. El desplazamiento se
  anima a mano (`scrollToSection` en `app.js`) porque el nativo recorre 10.000
  px en un parpadeo: dura entre 0,7 y 1,6 s según la distancia y **se cancela
  solo si el visitante toca la rueda, la pantalla o el teclado** — nunca se
  pelea con su scroll. Con "menos movimiento" activado salta directo, sin
  animación. El botón de WhatsApp de verdad es el del bloque de contacto.
- **"Enviar un correo" además copia la dirección y la muestra en pantalla.**
  Un `mailto:` no hace *nada* en un escritorio sin cliente de correo
  predeterminado (lo normal en Windows) y el botón parecía roto. Ahora intenta
  abrir el cliente Y deja la dirección visible; si el portapapeles no está
  disponible (pasa en `file://`, que no es contexto seguro) muestra igual la
  dirección para copiarla a mano.
- **Nada de dominios inventados.** El caso de Arepas muestra su Instagram real
  porque el sitio todavía no está publicado.

---

## 7. Ganchos de depuración

En la consola del navegador:

```js
__apex.setLang('en')        // cambiar idioma
__apex.shouldLoad3D()       // por qué se cargó (o no) el 3D
__apex.reducedMotion()      // si se está respetando "menos movimiento"
__apex.hasWhatsApp()        // si el CTA es WhatsApp o correo
__apexScene.size()          // tamaño real del buffer del canvas
__apexScene.measure()       // recalcular tamaño de la escena
__apexScene.drawStatic()    // redibujar un fotograma sin animar
```

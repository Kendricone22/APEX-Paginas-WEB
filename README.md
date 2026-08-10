# APEX — portafolio

Sitio de una sola página, bilingüe (ES/EN), con escena 3D en el hero.
Vanilla HTML + CSS + JS. Sin build step, sin npm, sin frameworks.

---

## 1. Lo único que tienes que editar

Abre **`js/config.js`** y llena estos dos campos:

```js
whatsapp: '',                              // ← tu número: 573001234567 (sin + ni espacios)
email: 'kendricrossew122@gmail.com',       // ← cámbialo si quieres otro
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
motion: 'always',   // la figura 3D gira siempre  ← por defecto
motion: 'auto',     // obedece a "reducir movimiento" del sistema
```

**Si tienes Windows con las animaciones desactivadas** (Configuración ›
Accesibilidad › Efectos visuales › *Efectos de animación*), con `'auto'` verás
el hero congelado y parecerá que está roto. No lo está: te está haciendo caso.

`motion` **solo controla la escena 3D**. El grano, el cursor, el magnetismo y
las apariciones al hacer scroll obedecen al sistema siempre, así que quien
pida menos movimiento igual recibe una página tranquila: lo único que se mueve
es una figura lenta que no da tirones al hacer scroll.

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
2. **«Sin comisión de APEX por pedido».** Esa frase exacta. Prohibidas:
   *sin intermediarios, no cobramos nada, sin retenciones, gratis, se paga
   solo*.
3. **Cero métricas sin fuente.** Nada de «carga en 2,5 s», «9 de cada 10
   clientes», «las plataformas cobran 15-30%». Si no lo puedes probar con un
   enlace, no va.
4. **Nada de posicionamiento en Google.** Se habla de *presencia oficial* y de
   *canal propio*, no de rankear.
5. **El sistema organiza el pedido; no opera el negocio.** Confirmación,
   cobro, despacho, repartidores, inventario y atención siguen siendo del
   cliente. Hay una pregunta del FAQ dedicada a esto.
6. **Ningún dominio, testimonio ni resultado inventado.** Arepas 1941 muestra
   su Instagram real y la insignia «Entrega en curso» porque su sitio todavía
   no está publicado.

### Secciones `fit` y `scope`

- **`fit`** (`#fit`, entre Servicios y Trabajo) — tres escalones para que el
  visitante se ubique: menú digital → pedidos directos → sistema completo. Se
  pinta en `renderFit()` como una lista ordenada de tarjetas; la barra
  superior crece con el escalón (33% / 66% / 100%) vía `--fit-w`.
- **`scope`** (`#scope`, justo antes de Proceso) — tres columnas: qué incluye,
  qué se define contigo y qué sigue siendo del negocio. Se pinta en
  `renderScope()`; cada grupo lleva `data-kind="yes|maybe|no"`, que decide el
  icono y el estilo del marcador.

Las dos son **texto plano siempre visible**: nada depende de pasar el cursor
por encima ni de abrir un acordeón, porque en móvil eso no existe.

---

## 5. Añadir un cliente nuevo

Dos pasos:

**a)** En `js/data.js`, añade una entrada al array `cases` **en los dos idiomas**:

```js
{
  id: 'micliente',                    // debe coincidir con el paso (b)
  name: 'Nombre del negocio',
  kind: 'Menú digital',               // etiqueta corta
  place: 'Ciudad, País',
  year: '2026',
  desc: 'Qué problema tenían y qué se construyó.',
  bullets: ['Cosa 1', 'Cosa 2', 'Cosa 3'],
  mockTitle: 'PLATO ESTRELLA',        // texto que sale en el teléfono
  mockPrice: 'Desde $00.000',
  mockBtn: 'Ordenar'
}
```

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

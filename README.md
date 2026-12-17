# APEX, sitio de la marca

Página de una sola pieza en HTML, CSS y JavaScript. No necesita instalación ni compilación para funcionar.

## Carpetas

| Carpeta o archivo | Qué hay |
|---|---|
| `index.html` | La página. Se genera sola: no editar a mano |
| `_fuente/arma.py` | Todos los textos y datos. Se cambia aquí y se ejecuta `python _fuente/arma.py` |
| `_fuente/logo.txt` | Los trazos del logo, ya enderezado: A, P, E, X y la pieza azul. Solo con líneas rectas (M y L): la escena que lo dibuja no lee curvas. La X también está copiada en `css/estilos.css`, `js/areas.js` y `js/demos.js` |
| `css/estilos.css` | El diseño |
| `js/escenas.js` | El logo que se dibuja y la escena de El Portón |
| `js/demos.js`, `js/areas.js` | Las demostraciones de cada área |
| `js/panel.js` | El panel administrativo de ejemplo: la pantalla de inicio completa de una floristería. Los productos, precios y nombres están en las primeras líneas |
| `js/pagina.js` | Menú, enlaces que llevan directo a cada parte, clips de las experiencias y proceso |
| `js/caso.js` | El caso de la persona: qué necesita y qué negocio tiene. Abre la demostración que corresponde, muestra qué se adaptaría y lo recuerda en esa pestaña |
| `js/contacto.js` | El mensaje de WhatsApp. Se arma con lo elegido y lo probado. Si la persona lo corrige, no se vuelve a tocar: lo nuevo se ofrece en un botón |
| `js/armado.js` | La escena de «Mira lo que podemos construir»: el código que se vuelve líneas y luego la pantalla real, al bajar y al cambiar de área |
| `js/gsap.min.js` | Librería de animación (GSAP). Se carga sola al acercarse a esa sección |
| `js/muestra.js` | El cursor que usa las demostraciones: primero Catálogos y pedidos y luego las demás al azar. Se quita cuando la persona hace clic |
| `js/video.js` | El video de la portada. `arma.py` lo escribe dentro de `index.html`: después de cambiarlo hay que volver a ejecutar `arma.py` |
| `pulpa/`, `niebla/` | Las dos experiencias. Son copias de `apex-demos/paletas` y `apex-demos/glamping` adaptadas a la web; los originales no se tocan |
| `css/salida.css` | La barra de APEX que llevan Pulpa y Niebla arriba: volver y consultar |
| `js/medir.js`, `api/` | La medición anónima de visitas y la puerta que la guarda. Guía en `../apex-panel/README.md` |
| `panel/` | El panel privado con las visitas (`/panel`) |
| `video/` | Clips cortos de Pulpa y Niebla (`exp-…`) y video de la portada en versión ligera y de alta (720p y 1080p), su primer cuadro y el logo completo |
| `vercel.json` | El enlace `/t` del QR de la tarjeta, la seguridad del panel y la tarea diaria de la base. También guarda los videos en el navegador del visitante, para que la segunda visita sea inmediata |
| `img/` | Capturas de El Portón, fotos de la floristería, ícono e imagen para compartir |
| `img/demos/` | Los doce objetos 3D de las demostraciones |

## Lo que más se cambia

En la parte de arriba de `_fuente/arma.py`:

- `NECESIDADES` y `SECTORES`: las opciones de «¿Qué necesita tu negocio?», la demostración que abre cada una y la frase de qué se adaptaría.
- `EXPERIENCIAS` y `COMPROMISOS`: los textos de Pulpa y Niebla, y lo que APEX se compromete a cumplir.
- `WHATSAPP`: el número que usan todos los botones.
- `REDES`: Instagram, TikTok y Facebook. Salen en el pie de la página y en los datos para buscadores; el panel las cuenta como botón ("Red: …").
- `SITIO`: la dirección pública. Hoy es `https://www.apexestudios.company`, el dominio propio (comprado en diciembre de 2026; sin `www` redirige solo). Si cambia, se cambia aquí y se vuelve a ejecutar. De ahí salen la imagen al compartir el enlace y la dirección que recibe Google.

## Reglas de contenido

- La frase central es «No vendemos tecnología. Construimos soluciones.»
- Sin precios, sin cifras ni testimonios inventados. En las demostraciones nunca se escribe «ficticio», «inventado» ni «conceptual»: cada una lleva el tipo de negocio (Panadería, Peluquería). Solo El Portón lleva «Proyecto real».
- Pulpa y Niebla llevan «Experiencia de APEX». Nunca se presentan como clientes, ventas ni negocios con resultados, y no dicen que reciben pagos, pedidos ni reservas.
- Ningún texto promete clientes, ventas ni tiempos de respuesta. Los compromisos son cosas que se pueden comprobar.
- APEX atiende en toda Colombia: no se escribe que está en Cajicá o Chía.
- El único proyecto real que se muestra es El Portón, sin precios en las imágenes.
- La pieza azul nunca va sola: siempre la X completa.
- Sin rayas largas en los textos visibles.

Las animaciones funcionan siempre: la página no mira la preferencia de movimiento del sistema ni tiene botón para pausarlas.

## Cómo está pensado el recorrido

1. La portada dice qué hace APEX y lleva a «¿Qué necesita tu negocio?».
2. La persona elige una necesidad o su tipo de negocio y cae directo en la demostración, ya armada. La escena del código se ve al bajar normal y tiene un botón para ir directo.
3. La franja sobre la demostración dice qué se adaptaría en su caso y deja cambiarlo.
4. El Portón es el proyecto real. Pulpa y Niebla son experiencias para explorar.
5. El contacto llega con lo que eligió. Nada es obligatorio.

Las secciones son diez y su orden importa para el panel de visitas: si cambia, hay que actualizar `PARTES` en `panel/panel.js` y las miniaturas.

## Pulpa y Niebla

- El escenario empieza debajo de la barra de APEX, por eso la barra nunca tapa sus controles.
- Niebla muestra primero una foto y va bajando los videos en el orden en que se necesitan: unos 5 MB en la versión ligera. La alta (12 MB) solo se baja en pantallas grandes con buena señal.
- Llevan `noindex`: no aparecen en Google por su cuenta.

## El video de la portada


- Arranca siempre, desde el comienzo, también si el sistema tiene las animaciones apagadas.
- Primero sale la versión ligera (unos 640 KB), que funciona con mala señal. Si la señal da, se baja la de alta y la reemplaza sin corte.
- Cada versión está en varios formatos: AV1, HEVC (iPhone) y H.264 (cualquier equipo).
- Si el iPhone está en ahorro de batería y bloquea el video, se muestra como imagen en movimiento o arranca al primer toque.
- Los archivos llevan el número de versión del video (`v11`). Si cambia el video, hay que cambiar ese número, porque el navegador los guarda un año.
- `js/video.js` usa un dato del video: entre los segundos 9,5 y 12,85 el logo se ve completo y el borde izquierdo se abre.

## Verla en este computador

Servidor `apex-web` de `.claude/launch.json`, en http://localhost:4326.

La versión anterior a este recorrido está en `respaldos/apex-web-antes-conversion-2026-12-17/`. La de agosto está completa en `respaldos/apex-web_antes_13dic2026/`.

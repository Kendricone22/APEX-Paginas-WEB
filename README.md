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
| `js/pagina.js` | Menú, proceso y el formulario que arma el mensaje de WhatsApp |
| `js/armado.js` | La escena de «Mira lo que podemos construir»: el código que se vuelve líneas y luego la pantalla real, al bajar y al cambiar de área |
| `js/gsap.min.js` | Librería de animación (GSAP). Se carga sola al acercarse a esa sección |
| `js/muestra.js` | El cursor que usa las demostraciones: primero Catálogos y pedidos y luego las demás al azar. Se quita cuando la persona hace clic |
| `js/video.js` | El video de la portada. `arma.py` lo escribe dentro de `index.html`: después de cambiarlo hay que volver a ejecutar `arma.py` |
| `video/` | Video de la portada en versión ligera y de alta (720p y 1080p), su primer cuadro y el logo completo |
| `vercel.json` | Guarda los videos en el navegador del visitante, para que la segunda visita sea inmediata |
| `img/` | Capturas de El Portón, fotos de la floristería, ícono e imagen para compartir |
| `img/demos/` | Los doce objetos 3D de las demostraciones, hechos en Blender |

## Lo que más se cambia

En la parte de arriba de `_fuente/arma.py`:

- `WHATSAPP`: el número que usan todos los botones.
- `SITIO`: la dirección pública. Hoy es `https://apex-paginas-web.vercel.app`. Si se compra un dominio, se cambia aquí y se vuelve a ejecutar. De ahí salen la imagen al compartir el enlace y la dirección que recibe Google.

## Reglas de contenido

- La frase central es «No vendemos tecnología. Construimos soluciones.»
- Sin precios, sin cifras ni testimonios inventados. En las demostraciones nunca se escribe «ficticio», «inventado» ni «conceptual»: cada una lleva el tipo de negocio (Panadería, Peluquería). Solo El Portón lleva «Proyecto real».
- APEX atiende en toda Colombia: no se escribe que está en Cajicá o Chía.
- El único proyecto real que se muestra es El Portón, sin precios en las imágenes.
- La pieza azul nunca va sola: siempre la X completa.
- Sin rayas largas en los textos visibles.

Las animaciones funcionan siempre: la página no mira la preferencia de movimiento del sistema ni tiene botón para pausarlas.

## El video de la portada

Se arma en `apex-video-logo/blender/apex_v11.py`.

- Arranca siempre, desde el comienzo, también si el sistema tiene las animaciones apagadas.
- Primero sale la versión ligera (unos 640 KB), que funciona con mala señal. Si la señal da, se baja la de alta y la reemplaza sin corte.
- Cada versión está en varios formatos: AV1, HEVC (iPhone) y H.264 (cualquier equipo).
- Si el iPhone está en ahorro de batería y bloquea el video, se muestra como imagen en movimiento o arranca al primer toque.
- Los archivos llevan el número de versión del video (`v11`). Si cambia el video, hay que cambiar ese número, porque el navegador los guarda un año.
- `js/video.js` usa un dato del video: entre los segundos 9,5 y 12,85 el logo se ve completo y el borde izquierdo se abre.

## Verla en este computador

Servidor `apex-web` de `.claude/launch.json`, en http://localhost:4326.

La versión de agosto está completa en `respaldos/apex-web_antes_13dic2026/`.

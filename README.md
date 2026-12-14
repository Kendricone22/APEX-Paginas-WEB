# APEX, sitio de la marca

Página de una sola pieza en HTML, CSS y JavaScript. No necesita instalación ni compilación para funcionar.

## Carpetas

| Carpeta o archivo | Qué hay |
|---|---|
| `index.html` | La página. Se genera sola: no editar a mano |
| `_fuente/arma.py` | Todos los textos y datos. Se cambia aquí y se ejecuta `python _fuente/arma.py` |
| `_fuente/logo.txt` | Los trazos del logo: A, P, E, X y la pieza azul |
| `css/estilos.css` | El diseño |
| `js/escenas.js` | El logo que se dibuja y la escena de El Portón |
| `js/demos.js`, `js/areas.js` | Las demostraciones de cada área |
| `js/panel.js` | El panel administrativo de ejemplo: la pantalla de inicio completa de una floristería inventada. Los productos, precios y nombres están en las primeras líneas |
| `js/pagina.js` | Video, menú, proceso y el formulario que arma el mensaje de WhatsApp |
| `video/` | Video de la portada: 720p para celular, 1080p para pantallas grandes, y su imagen de espera |
| `img/` | Capturas de El Portón, fotos de la floristería inventada, ícono e imagen para compartir |

## Lo que más se cambia

En la parte de arriba de `_fuente/arma.py`:

- `WHATSAPP`: el número que usan todos los botones.
- `SITIO`: la dirección pública. Hoy es `https://apex-paginas-web.vercel.app`. Si se compra un dominio, se cambia aquí y se vuelve a ejecutar. De ahí salen la imagen al compartir el enlace y la dirección que recibe Google.

## Reglas de contenido

- La frase central es «No vendemos tecnología. Construimos soluciones.»
- Sin precios, sin cifras ni testimonios inventados. Las demostraciones dicen que son ficticias.
- El único proyecto real que se muestra es El Portón, sin precios en las imágenes.
- La pieza azul nunca va sola: siempre la X completa.
- Sin rayas largas en los textos visibles.

## El video de la portada

Se arma en `apex-video-logo/blender/apex_v11.py`. `js/pagina.js` usa dos datos de ese video: arranca en el segundo 11,5 (logo completo) y, entre 9,5 y 12,85, el borde izquierdo se abre para que el logo se vea blanco entero. Si cambia el video, hay que revisar esos números.

## Verla en este computador

Servidor `apex-web` de `.claude/launch.json`, en http://localhost:4326.

La versión de agosto está completa en `respaldos/apex-web_antes_13dic2026/`.

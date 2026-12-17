"""Arma index.html de la página de APEX. Los textos y los datos salen de aquí: no editar index.html a mano.
Uso:  python _fuente/arma.py"""
import json, os, urllib.parse as U
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(os.path.dirname(AQUI))

# ------------------------------------------------------------ datos que puedes cambiar
WHATSAPP = '573336275678'          # formato internacional, sin + ni espacios
SITIO = 'https://www.apexestudios.company'   # dirección pública con https:// y sin / al final. Es el dominio propio; sin www redirige aquí
# ------------------------------------------------------------------------------------

WA = f'https://wa.me/{WHATSAPP}?text='
hola = WA + U.quote('Hola APEX. Quiero conversar sobre una solución para mi negocio.')
TITULO = 'APEX · Páginas web y sistemas a medida en Colombia'
DESC = 'Creamos páginas web y sistemas a medida para que tus clientes puedan pedir o reservar, y tú puedas organizar mejor tu negocio.'
trazos = open(os.path.join(AQUI, 'logo.txt'), encoding='utf-8').read().split('\n')[:5]          # A, P, E, X y la pieza azul
li = lambda xs: ''.join(f'<li>{x}</li>' for x in xs)
LOGO = '<svg viewBox="0 0 1631.25 359.5" fill="currentColor" fill-rule="evenodd" aria-hidden="true">' + ''.join(f'<path{" fill=#1C6CFC" if i == 4 else ""} d="{d}"/>' for i, d in enumerate(trazos)) + '</svg>'
LOGO = LOGO.replace('fill=#1C6CFC', 'fill="#1C6CFC"')

# ---- la entrada: qué necesita la persona y qué negocio tiene. Cada opción abre una demostración que ya existe
# clave: (lo que necesita, el problema, demostración que abre, nombre técnico, qué se marca en el contacto)
NECESIDADES = {
 'pedidos': ('Recibir pedidos completos', 'Llegan por partes al chat y toca preguntar lo que falta.', 'pedidos', 'Catálogo y pedidos', 'recibir pedidos'),
 'citas': ('Organizar citas', 'La agenda vive en una libreta o entre mensajes.', 'citas', 'Reservas y agenda', 'organizar citas'),
 'presentar': ('Presentar mis productos o servicios', 'Lo que ofreces, tu horario o tu contacto son difíciles de hallar.', 'web', 'Página web', 'presentar mis productos o servicios'),
 'inventario': ('Controlar inventario', 'Te enteras de que algo falta cuando ya lo pidieron.', 'operacion', 'Inventario', 'controlar el inventario'),
 'ventas': ('Entender las ventas', 'Para saber cómo va el mes hay que hacer cuentas a mano.', 'dashboard', 'Dashboard', 'entender mis ventas'),
 'conectar': ('Conectar la operación', 'Ventas, inventario y clientes están en lugares distintos.', 'sistema', 'Sistema completo', 'conectar las partes de mi negocio')}
# clave: nombre, qué verá, cómo se dice en el mensaje, y por cada demostración qué se adaptaría. «mas» es un acceso adicional
SECTORES = {
 'restaurantes': {'n': 'Restaurantes', 'v': 'Catálogo • Pedidos', 'tipo': 'un restaurante', 'demos': {'pedidos': 'Se adaptarían tu menú por categorías, las adiciones y la entrega a domicilio o para recoger.'}, 'mas': ['#proyecto', 'Ver El Portón']},
 'belleza': {'n': 'Peluquerías y spas', 'v': 'Reservas • Agenda', 'tipo': 'una peluquería o spa', 'demos': {'citas': 'Se adaptarían tus servicios, cuánto dura cada uno y quién atiende.'}},
 'comercio': {'n': 'Comercio', 'v': 'Catálogo • Inventario', 'tipo': 'un comercio', 'demos': {'pedidos': 'Se adaptarían tus productos, sus tallas o colores y la forma de entrega.', 'operacion': 'Se adaptarían tus productos, el mínimo de cada uno y quién puede mover existencias.'}},
 'mascotas': {'n': 'Mascotas', 'v': 'Reservas', 'tipo': 'un negocio de mascotas', 'demos': {'citas': 'La reserva funciona igual. Se adaptarían los datos de la mascota, su tamaño y la duración de cada servicio.', 'sistema': 'Este ejemplo ya es de una tienda de mascotas. Se adaptarían tus productos y el historial de cada mascota.'}},
 'gimnasios': {'n': 'Gimnasios y academias', 'v': 'Reserva de horarios • Recordatorios', 'tipo': 'un gimnasio o academia', 'demos': {'citas': 'Aquí se prueba la reserva de un horario. Se adaptarían los cupos por clase, los planes y la asistencia.', 'auto': 'Toca «Un cobro» para ver el recordatorio de pago. Se adaptarían las fechas y los valores de cada plan.'}}}
FILAS = ''.join(f'<li><a href="#soluciones" data-necesidad="{k}" data-demo="{d}"><b>{t}</b><span>{p}</span><em>{e}</em></a></li>' for k, (t, p, d, e, _) in NECESIDADES.items())
NEGOCIOS = ''.join(f'<li><a href="#soluciones" data-sector="{k}" data-demo="{next(iter(x["demos"]))}"><b>{x["n"]}</b><span>{x["v"]}</span></a></li>' for k, x in SECTORES.items()) + '<li><a href="#contacto" data-sector="otro"><b>Otro negocio</b><span>Cuéntanos cómo funciona y vemos qué necesita</span></a></li>'

# la X completa del logo, con su pieza azul: es la única marca pequeña que se usa en la página (nunca la pieza sola)
CAJA_X = '1155 -4 484 367.5'
X = lambda cls='': f'<svg class="equis {cls}" viewBox="{CAJA_X}" aria-hidden="true"><path fill="currentColor" d="{trazos[3]}"/><path class="pz" d="{trazos[4]}"/></svg>'
def I(d, cx, cy, w):
    e = w / 484
    return f'<svg viewBox="0 0 54 38" aria-hidden="true"><rect x="1" y="1" width="52" height="36" pathLength="1"/><path d="{d}" pathLength="1"/><g transform="translate({cx - 1397 * e:.2f} {cy - 179.75 * e:.2f}) scale({e:.5f})"><path class="cx" d="{trazos[3]}"/><path class="pz" d="{trazos[4]}"/></g></svg>'
AREAS = {   # clave: (lo que la persona quiere, nombre técnico, dibujo, dónde va la X y qué ancho tiene)
 'web': ('Presentar mi negocio', 'Página web', 'M1 9H53M6 15H24M6 20H20M6 25H24M6 31H48', (38.5, 20, 19)),
 'landing': ('Promocionar un producto o servicio', 'Landing page', 'M14 1V37M40 1V37M20 8H34M20 13H34', (27, 25.5, 20)),
 'pedidos': ('Recibir pedidos completos', 'Catálogo y pedidos', 'M6 6H17V19H6ZM20 6H31V19H20ZM6 25H48V32H6Z', (42.3, 12.5, 17)),
 'citas': ('Organizar citas', 'Reservas y agenda', 'M1 9H53M17 9V37M37 9V37M1 22H53', (27, 29.4, 17)),
 'operacion': ('Controlar inventario', 'Inventario', 'M6 8H30M6 15H26M6 22H30M6 29H22M37 7H48M37 31H48', (42, 19, 18)),
 'panel': ('Administrar desde un solo lugar', 'Panel administrativo', 'M22 1V37M27 9H48M27 18H43M27 27H47M6 21H16M6 28H16', (11.5, 10.5, 16)),
 'dashboard': ('Entender mis ventas', 'Dashboard', 'M6 32H48M9 32V24H15V32M19 32V17H25V32M29 32V21H35V32M39 32V19H45V32', (40.5, 10, 17)),
 'sistema': ('Conectar las partes de mi negocio', 'Sistema completo', 'M5 5H17V13H5ZM37 5H49V13H37ZM5 25H17V33H5ZM37 25H49V33H37ZM17 9H37M17 29H37M11 13V25M43 13V25', (27, 19, 20)),
 'auto': ('Dejar de repetir tareas', 'Automatización', 'M4 14H13V24H4ZM19 14H28V24H19ZM13 19H19M28 19H33', (43.3, 19, 17))}
FAV = 'data:image/svg+xml,' + U.quote(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="1097 -120.25 600 600"><rect x="1097" y="-120.25" width="600" height="600" rx="120" fill="#0B0E14"/><path fill="#fff" d="{trazos[3]}"/><path fill="#1C6CFC" d="{trazos[4]}"/></svg>')
TABS = ''.join(f'<button type="button" role="tab" id="tab-{k}" aria-controls="panel-{k}" aria-selected="{"true" if i == 0 else "false"}"{"" if i == 0 else " tabindex=" + chr(34) + "-1" + chr(34)}>{I(d, *z)}<span>{n}</span><small>{te}</small></button>' for i, (k, (n, te, d, z)) in enumerate(AREAS.items()))


def area(k, t, p, prueba, pasa, recibe, adapta, demo, tipo):
    """Una ficha del explorador: qué logra, qué probar, qué sucede, qué recibe el negocio y qué se puede adaptar."""
    return f'''<div class="panel" id="panel-{k}" role="tabpanel" aria-labelledby="tab-{k}"{"" if k == "web" else " hidden"}>
      <div class="dice"><h3>{t}</h3><p>{p}</p></div>
      <div class="demo" id="demo-{k}"><div class="demo-cab"><span class="sello">{tipo}</span><span class="nota-demo">{prueba}</span></div>{demo}</div>
      <div class="pie-area"><div><h4>Qué pasa al usarla</h4><p>{pasa}</p></div><div><h4>Qué recibe tu negocio</h4><p>{recibe}</p></div><div><h4>Qué se puede adaptar</h4><ul>{li(adapta)}</ul></div><a class="btn" href="#contacto" data-tema="{k}">Quiero algo así</a></div>
    </div>'''


cambia = lambda a, b: f'<div class="cambia" role="group" aria-label="Qué lado quieres ver"><button type="button" data-lado="cliente" aria-pressed="true">{a}</button><button type="button" data-lado="negocio" aria-pressed="false">{b}</button></div>'
tit = lambda a, b='': f'<div class="lado-tit"><span>{a}</span>{b}</div>'
bot = lambda attr, xs: ''.join(f'<button type="button" {attr}="{v}" aria-pressed="{"true" if i == 0 else "false"}">{n}</button>' for i, (v, n) in enumerate(xs))

D_WEB = f'''<div class="filtros vista" role="group" aria-label="Tamaño de pantalla">{bot("data-v", [("pc", "Computador"), ("cel", "Celular")])}</div>
      <div class="banco"><div class="navegador" data-v="pc"><div class="barra-url" aria-hidden="true"><span class="url"></span></div><div class="sitio-nav" role="group" aria-label="Páginas del sitio"><b>Taller Nogal</b><button type="button" data-p="inicio">Inicio</button><button type="button" data-p="servicios">Servicios</button><button type="button" data-p="contacto">Contacto</button></div><div class="sitio"></div></div></div>'''
D_LANDING = f'''{cambia("La landing", "Tu negocio")}<div class="lados" data-ver="cliente"><section class="lado cliente landing" aria-label="La landing">{tit("Una página, una sola acción")}<img src="img/demos/ceramica.webp" width="1120" height="448" alt="" loading="lazy"><h4>Aprende cerámica en una tarde</h4><p>Taller para principiantes, con materiales incluidos. Cupos de 8 personas.</p><div class="l-form"><div class="par" role="group" aria-label="Horario"><button type="button" class="op" data-h="Jueves en la noche" aria-pressed="false">Jueves, noche</button><button type="button" class="op" data-h="Sábado en la mañana" aria-pressed="false">Sábado, mañana</button></div><button type="button" class="btn" disabled>Elige un horario</button></div><p class="l-nota" role="status"></p></section>
      <section class="lado negocio" aria-label="Lo que recibe tu negocio">{tit("Lo que recibe tu negocio", '<span class="cuantos"></span>')}<h4>Personas interesadas</h4><ul class="lista interesados"></ul><p class="vacio">Cada registro llega con el horario que eligió, listo para confirmar.</p></section></div>'''
D_CITAS = f'''{cambia("Tu cliente", "Tu negocio")}<div class="lados" data-ver="cliente">
        <section class="lado cliente" aria-label="Lo que ve tu cliente">{tit("Lo que ve tu cliente")}<div class="paso"></div></section>
        <section class="lado negocio" aria-label="Lo que ve tu negocio">{tit("Lo que ve tu negocio", '<span class="fecha"></span>')}<div class="dias" role="group" aria-label="Día de la agenda"></div><div class="agenda"></div><div class="aviso no" role="status"></div></section></div>'''
D_PEDIDOS = f'''{cambia("Catálogo", "Pedido")}<div class="lados" data-ver="cliente">
        <section class="lado cliente" aria-label="Catálogo">{tit("Catálogo")}<div class="productos" role="group" aria-label="Productos"></div><div class="paso ficha-prod"></div></section>
        <section class="lado negocio" aria-label="Pedido">{tit("Pedido", '<span class="cuantos"></span>')}<div class="paso carrito" aria-live="polite"></div></section></div>'''
D_INV = f'''<div class="lados"><section class="lado negocio solo" aria-label="Inventario">{tit("Inventario", '<span class="resumen-inv" role="status"></span>')}
        <div class="filtros" role="group" aria-label="Filtrar productos">{bot("data-f", [("todos", "Todos"), ("bajo", "Por agotarse")])}</div>
        <table class="tabla"><thead><tr><th scope="col">Producto</th><th scope="col">Nivel</th><th scope="col">Estado</th><th scope="col">Existencia</th></tr></thead><tbody></tbody></table></section></div>'''
# --- panel de inicio: misma estructura que el panel de El Portón, con un negocio inventado
PN = {   # íconos de línea, 24 x 24
 'inicio': '<path d="M4 10.5 12 4l8 6.5M6 9v10.5h4.5V15h3v4.5H18V9"/>', 'pedidos': '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8h6M9 12h6M9 16h3.5"/>', 'carta': '<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3v-12z"/><path d="M5 16.5a3 3 0 0 1 3-3h11M9 8h6"/>',
 'etiqueta': '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.6 6.6a1.4 1.4 0 0 1-2 0L3.5 12.2z"/><circle cx="8" cy="8" r="1.4"/>', 'reloj': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 'grafica': '<path d="M4 19.5h16M7 16v-4M11 16V8M15 16v-6M19 16V5.5"/>', 'ojo': '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
 'crece': '<path d="M4 17l5-5 4 4 7-7.5M15 8.5h5v5"/>', 'usuarios': '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M15.5 6.2a3 3 0 0 1 0 5.6M17 14.8c1.9.5 3.1 1.9 3.5 4.2"/>', 'candado': '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>', 'externo': '<path d="M14 4.5h5.5V10M19.5 4.5 11 13M18 14v4.5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1H10"/>',
 'recargar': '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>', 'sonido': '<path d="M4 9.5h3l5-4v13l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', 'silencio': '<path d="M4 9.5h3l5-4v13l-5-4H4zM16 9.5l5 5M21 9.5l-5 5"/>', 'campana': '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15l1.5-2zM10 20.5a2 2 0 0 0 4 0"/>', 'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
 'dinero': '<rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>', 'bolsa': '<path d="M5.5 8h13l-1 12.5h-11L5.5 8zM9 8V6.5a3 3 0 0 1 6 0V8"/>', 'suma': '<path d="M4 17l5-5 4 4 7-7.5M4 20.5h16"/>', 'recibo': '<path d="M6 3.5h12v17l-2.5-1.5-2 1.5-1.5-1.5-1.5 1.5-2-1.5L6 20.5v-17zM9 8h6M9 11.5h6M9 15h4"/>', 'tienda': '<path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 11.5v8h13v-8M10 19.5v-4.5h4v4.5"/>',
 'fecha': '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>', 'carrito': '<path d="M3.5 4.5h2l2.2 10h10.3l2-7H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>', 'lapiz': '<path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4zM13 7l4 4"/>', 'mas': '<path d="M12 5v14M5 12h14"/>', 'agotar': '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>', 'hoja': '<path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8L14 3.5zM14 3.5V8h4.5M9 13h6M9 16.5h6"/>'}
pi = lambda n: f'<svg aria-hidden="true"><use href="#pn-{n}"/></svg>'
solo = 'Esta sección se diseña según lo que necesite tu negocio.'
MENU_PN = ''.join((f'<p>{t}</p>' if t else '') + ''.join(f'<button type="button" {"aria-current=" + chr(34) + "page" + chr(34) if i == "inicio" else f"data-dice={chr(34)}{solo}{chr(34)}"}>{pi(i)}<span>{n}</span>{"<em class=" + chr(34) + "pn-nuevos" + chr(34) + " hidden></em>" if i == "pedidos" else ""}</button>' for i, n in xs) for t, xs in (
 ('', [('inicio', 'Inicio')]), ('Gestión', [('pedidos', 'Pedidos'), ('carta', 'Productos'), ('etiqueta', 'Precios'), ('reloj', 'Tiempos')]), ('Analítica', [('grafica', 'Ventas'), ('ojo', 'Visitas'), ('crece', 'Crecimiento')]), ('Cuenta', [('usuarios', 'Usuarios'), ('candado', 'Seguridad'), ('externo', 'Ver la web')])))
kpi = lambda i, tono, k, n, nota='': f'<div class="pn-kpi"><i class="pn-ic {tono}">{pi(i)}</i><div><span>{n}</span><strong data-k="{k}">0</strong><small>{nota}</small></div></div>'
ACC = [('mas', 'Nuevo producto', 'Agregar al catálogo', 'Aquí se abre el formulario para agregar un producto con su foto y su precio.'), ('pedidos', 'Ver pedidos', 'Cambiar estados', 'Aquí se abre la lista completa de pedidos, con filtros y estados.'), ('agotar', 'Agotar un producto', 'Ocultarlo de la web', 'Aquí escoges un producto y deja de aparecer en tu página al momento.'), ('externo', 'Ver la web', 'Como la ven tus clientes', 'Aquí se abre tu página pública, como la ven tus clientes.'), ('hoja', 'Exportar ventas', 'Archivo para Excel', 'Aquí se descarga un archivo con las ventas del periodo que elijas.')]
D_PANEL = f"""<svg class="oculto" aria-hidden="true">{"".join(f'<symbol id="pn-{k}" viewBox="0 0 24 24">{v}</symbol>' for k, v in PN.items())}</svg>
      <section class="pn" aria-label="Panel administrativo">
        <div class="pn-lat" role="group" aria-label="Menú del panel"><div class="pn-marca"><b>Flor de Sol</b><button type="button" class="pn-menu" aria-expanded="false" aria-label="Abrir el menú del panel">{pi("menu")}</button></div><div class="pn-nav">{MENU_PN}</div><div class="pn-tienda"><b><i></i>Tienda abierta</b><small>Cierra hoy a las 7:00 p. m.</small></div></div>
        <div class="pn-pri">
          <div class="pn-cab"><div><h4>Inicio</h4><p>Resumen general del negocio · <span class="pn-larga"></span></p></div><button type="button" class="pn-nuevo-pedido">{pi("recargar")}<span>Recibir un pedido</span></button><button type="button" class="pn-red pn-son" aria-pressed="false" aria-label="Sonido de pedidos apagado">{pi("silencio")}</button><button type="button" class="pn-red pn-campana" aria-label="Pedidos nuevos">{pi("campana")}<em class="pn-nuevos" hidden></em></button><span class="pn-yo" aria-hidden="true">A</span></div>
          <div class="pn-dia"><label class="pn-fecha">{pi("fecha")}<b>Hoy</b><input type="date" aria-label="Elegir un día"></label><button type="button" class="pn-hoy" hidden>Volver a hoy</button></div>
          <div class="pn-kpis">{kpi("dinero", "az", "v", "Ventas del día")}{kpi("bolsa", "az", "p", "Pedidos del día")}{kpi("suma", "am", "t", "Ingreso total", "Desde el inicio")}{kpi("recibo", "ve", "q", "Venta promedio")}</div>
          <div class="pn-tar pn-ventas"><div class="pn-tc"><button type="button" class="pn-atras" hidden aria-label="Volver al nivel anterior">←</button><h5 class="pn-graf-tit"></h5><div class="pn-seg" role="group" aria-label="Periodo de la gráfica"><button type="button" data-g="dia" aria-pressed="true">7 días</button><button type="button" data-g="mes" aria-pressed="false">Por mes</button><button type="button" data-g="anio" aria-pressed="false">Por año</button></div></div><div class="pn-gc"><div class="pn-graf"></div><div class="pn-pista no" aria-hidden="true"></div></div></div>
          <div class="pn-tar pn-estado"><h5>Estado de la tienda</h5><div><p><b><i></i>Abierta</b><span>Cierra hoy a las 7:00 p. m.</span><small>Todos los días, de 9:00 a. m. a 7:00 p. m.</small></p><span class="pn-anillo"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/></svg>{pi("tienda")}<small>Abierto</small></span></div></div>
          <div class="pn-tar pn-pedidos"><div class="pn-tc"><h5 class="pn-ped-tit">Pedidos recientes</h5><button type="button" class="pn-liga" data-dice="Aquí se abre la lista completa de pedidos, con filtros y estados.">Ver todos</button></div><table class="pn-tabla"><thead><tr><th scope="col">Cliente</th><th scope="col">Productos</th><th scope="col">Total</th><th scope="col">Estado</th><th scope="col">Hora</th></tr></thead><tbody></tbody></table></div>
          <div class="pn-tar pn-mas"><div class="pn-tc"><h5>Más vendidos</h5><small>Últimos 30 días</small></div><ol class="pn-top"></ol></div>
          <div class="pn-tar pn-ult"><h5>Actividad reciente</h5><ul class="pn-activ"></ul></div>
          <div class="pn-tar pn-rap"><h5>Acciones rápidas</h5><div class="pn-acc">{"".join(f'<button type="button" data-dice="{t}">{pi(i)}<b>{a}</b><small>{b}</small></button>' for i, a, b, t in ACC)}</div></div>
          <p class="pn-aviso" role="status"><span></span></p>
        </div></section><button type="button" class="pn-todo" aria-expanded="false">Ver todo el panel</button>"""
D_DASH = f'''<div class="lados"><section class="lado negocio solo" aria-label="Dashboard de ventas"><div class="g-filtros"><div class="filtros" role="group" aria-label="Periodo">{bot("data-per", [("semana", "Semana"), ("mes", "Mes"), ("ano", "Año")])}</div><div class="filtros" role="group" aria-label="Canal">{bot("data-can", [("todo", "Todo"), ("local", "Local"), ("linea", "En línea")])}</div></div><dl class="kpis"></dl><div class="g-cab"><h4 class="g-tit"></h4><button type="button" class="ver-tabla">Ver como tabla</button></div><div class="g-caja"><div class="grafica"></div><div class="g-tabla" hidden></div><div class="pista no" role="status"></div></div></section></div>'''
D_SIS = f'''<div class="lados sis"><section class="lado cliente s-ventas" aria-label="Ventas">{tit("Módulo de ventas")}<h4>Registra una venta</h4><div class="opciones" role="group" aria-label="Producto vendido"><button type="button" class="op" aria-pressed="true"><img src="img/demos/concentrado.webp" width="400" height="400" alt="" loading="lazy"><span>Concentrado 2 kg</span><small>$48.000</small></button><button type="button" class="op" aria-pressed="false"><img src="img/demos/collar.webp" width="400" height="400" alt="" loading="lazy"><span>Collar ajustable</span><small>$26.000</small></button><button type="button" class="op" aria-pressed="false"><img src="img/demos/juguete.webp" width="400" height="400" alt="" loading="lazy"><span>Juguete de cuerda</span><small>$18.000</small></button></div><button type="button" class="btn">Registrar venta</button><p class="s-aviso" role="status"></p></section>
        <div class="modulos">{"".join(f'<section class="modulo" data-m="{k}"><h4>{n}</h4><strong></strong><small></small></section>' for k, n in (("inventario", "Inventario"), ("caja", "Caja"), ("clientes", "Clientes"), ("reportes", "Reportes")))}</div></div>'''
D_AUTO = f'''<div class="lados"><section class="lado negocio solo" aria-label="Flujo automático"><div class="filtros" role="group" aria-label="Caso">{bot("data-caso", [("cita", "Una cita"), ("pedido", "Un pedido"), ("pago", "Un cobro")])}</div><ol class="flujo"></ol><div class="a-pie"><button type="button" class="btn a-ir">Probar el flujo</button><p class="a-fin" role="status"></p></div></section></div>'''
PANELES = '\n    '.join([
 area('web', 'Tu negocio, bien presentado en internet.', 'Un sitio con varias páginas que explica qué haces, muestra lo que ofreces y dice cómo contactarte.', 'Entra a Servicios y después pásalo a celular.', 'Cada página responde una duda: qué haces, qué ofreces, cuándo atiendes y cómo llegar.', 'Un lugar propio para enviar a tus clientes, con tu información al día.', ['Páginas y textos', 'Fotos de tu trabajo', 'Formulario o WhatsApp', 'SEO técnico básico'], D_WEB, 'Carpintería'),
 area('landing', 'Una página con un solo objetivo.', 'Presenta una oferta, un evento o un servicio y lleva a una única acción.', 'Elige un horario y reserva un cupo.', 'La persona elige, confirma y ve que su cupo quedó separado.', 'Cada registro con el horario elegido, en una lista para confirmar.', ['Mensaje y oferta', 'Datos que pide el registro', 'Botón a WhatsApp', 'Medición de visitas'], D_LANDING, 'Taller de cerámica'),
 area('pedidos', 'El pedido llega completo, en un solo mensaje.', 'Tu cliente ve lo que vendes, escoge las opciones y arma su pedido.', 'Agrega un producto y mira el mensaje que le llega al negocio.', 'El pedido va sumando productos, opciones y cantidades a medida que se escogen.', 'Un mensaje con los productos y la forma de entrega, listo para preparar.', ['Categorías y productos', 'Opciones y adiciones', 'Domicilio o para recoger', 'Pedido por WhatsApp'], D_PEDIDOS, 'Panadería'),
 area('citas', 'Tu cliente reserva. La cita aparece en tu agenda.', 'Cada persona ve solo las horas libres y elige la suya.', 'Reserva una hora y mírala entrar en la agenda.', 'La hora elegida queda ocupada y deja de ofrecerse. Si se cancela, vuelve a estar libre.', 'La agenda del día por profesional, con el servicio y la hora.', ['Servicios y duración', 'Horarios por profesional', 'Datos que pides al reservar', 'Confirmación de la reserva'], D_CITAS, 'Peluquería'),
 area('operacion', 'Sabes qué hay y qué se está acabando.', 'Registras una venta y la existencia baja. Lo que llega a su mínimo queda marcado.', 'Resta unidades hasta que un producto quede por agotarse.', 'El nivel cambia al instante y el producto se marca al llegar a su mínimo.', 'La lista de lo que hay y un filtro con lo que toca pedir.', ['Productos y variantes', 'Mínimo de cada uno', 'Ventas y entradas', 'Proveedores'], D_INV, 'Papelería'),
 area('panel', 'Administras todo desde un solo lugar.', 'Las ventas del día, los pedidos, lo más vendido y lo último que pasó, en la misma pantalla.', 'Recibe un pedido o toca la gráfica.', 'Al entrar un pedido cambian las ventas del día y la lista de pedidos.', 'El estado del negocio y los controles del día a día, para que los manejes tú.', ['Usuarios y permisos', 'Estados de pedidos', 'Contenido que puedes editar', 'Búsqueda y filtros'], D_PANEL, 'Floristería'),
 area('dashboard', 'Tus números, claros de un vistazo.', 'Las ventas registradas se suman y se comparan por fecha y por canal.', 'Cambia entre semana, mes y año, y compara el local con las ventas en línea.', 'La gráfica y los totales se recalculan con cada filtro.', 'El total, el promedio y el mejor resultado de cada periodo.', ['Indicadores que te importan', 'Canales o sedes', 'Gráficas y tablas', 'Descarga de reportes'], D_DASH, 'Cafetería'),
 area('sistema', 'Una venta mueve todo tu negocio.', 'Ventas, inventario, caja, clientes y reportes comparten la misma información.', 'Registra una venta y mira cambiar los cuatro módulos.', 'Una sola venta descuenta el producto, suma en caja y actualiza el historial y el reporte.', 'Los mismos datos en todas las áreas, sin copiarlos de un lado a otro.', ['Módulos según tu operación', 'Permisos por persona', 'Reportes', 'Capacitación y soporte según el contrato'], D_SIS, 'Tienda de mascotas'),
 area('auto', 'Lo repetitivo se hace solo.', 'Avisos, registros y recordatorios salen sin que nadie los copie.', 'Escoge un caso y prueba el flujo.', 'Cada paso se activa cuando termina el anterior.', 'La tarea terminada y el registro de lo que quedó hecho.', ['Qué inicia el flujo', 'Mensajes y tiempos', 'Programas que ya usas', 'Quién recibe los avisos'], D_AUTO, 'Flujo automático')])


pasos = [('Diagnóstico', 'Entendemos el negocio, su operación y la necesidad.'), ('Propuesta', 'Definimos alcance, entregables, inversión y calendario estimado.'), ('Desarrollo', 'Construimos la solución y compartimos avances según lo acordado.'),
         ('Validación', 'Revisamos funcionamiento, pruebas y ajustes incluidos.'), ('Entrega', 'Ponemos en funcionamiento la solución y entregamos los recursos acordados.'), ('Acompañamiento', 'Mantenimiento o soporte cuando esté contemplado en el contrato.')]
faq = [('¿Cuánto cuesta desarrollar una página o un sistema?', 'Depende del alcance, las funcionalidades y las integraciones. Después de entender la necesidad, presentamos una propuesta con la inversión correspondiente.'),
       ('¿Cuánto tiempo tarda un proyecto?', 'El plazo se estima tras definir el alcance. Depende de la complejidad, la información disponible y tus validaciones.'),
       ('¿Pueden trabajar sobre mi página o sistema actual?', 'Podemos evaluar lo que ya tienes y decirte si conviene mejorarlo, integrarlo o construir algo nuevo.'),
       ('¿Qué pasa cuando el proyecto está terminado?', 'La entrega, los accesos, la documentación, la capacitación y el soporte se establecen en la propuesta y el contrato según el proyecto.'),
       ('¿Trabajan con negocios que no tienen experiencia tecnológica?', 'Sí. El diagnóstico explica las alternativas en términos de cómo funciona tu negocio.'),
       ('¿También ofrecen marketing o publicidad?', 'No. APEX se enfoca en desarrollo web y sistemas empresariales.'),
       ('¿Cómo comenzamos?', 'Cuéntanos qué hace tu negocio y qué necesitas mejorar. Evaluaremos la solución y los siguientes pasos.')]
tipos = [('Restaurante', 'un restaurante'), ('Peluquería o spa', 'una peluquería o spa'), ('Comercio', 'un comercio'), ('Mascotas', 'un negocio de mascotas'), ('Gimnasio o academia', 'un gimnasio o academia'), ('Otro', 'un negocio')]
metas = [('Recibir pedidos', 'recibir pedidos'), ('Organizar citas', 'organizar citas'), ('Presentar lo que ofrezco', 'presentar mis productos o servicios'), ('Promocionar algo', 'promocionar un producto o servicio'), ('Controlar inventario', 'controlar el inventario'), ('Entender mis ventas', 'entender mis ventas'), ('Administrar desde un lugar', 'administrar todo desde un solo lugar'), ('Conectar mi operación', 'conectar las partes de mi negocio'), ('Dejar de repetir tareas', 'dejar de repetir tareas')]
chip = lambda t, n, v, l: f'<label><input type="{t}" name="{n}" value="{v}"><span>{l}</span></label>'
ruta = [('porton-catalogo', '.14', 'Encontrar productos', 'El menú está por categorías y cada plato muestra qué trae.', 'Catálogo de hamburguesas de El Portón, cada una con su botón Personalizar'),
        ('porton-producto', '.08', 'Personalizar', 'Se elige la carne, las adiciones y si va en combo.', 'Ficha de la Cheese Bacon con opciones de carne y adiciones'),
        ('porton-carrito', '0', 'Armar el pedido', 'El carrito reúne los platos y pregunta si es a domicilio o para recoger.', 'Carrito con una Cheese Bacon y las opciones domicilio o recoger'),
        ('porton-carrito', '1', 'Enviar por WhatsApp', 'El restaurante recibe un solo mensaje con el pedido completo.', 'Parte final del carrito con el botón Enviar pedido por WhatsApp')]
RUTA = ''.join(f'<li><div class="corte"><img src="img/{i}.webp" width="640" height="1386" loading="lazy" decoding="async" style="--y:{float(y) * 100:g}%" alt="{alt}"></div><div><h3>{t}</h3><p>{p}</p></div></li>' for i, y, t, p, alt in ruta)
caso = '<div class="caso"{}><span class="sello real">Proyecto real</span><h3>El Portón</h3><p>Plataforma web de pedidos para un restaurante de Cajicá.</p></div>'
campo = lambda i, a, b, t: f'<div class="campo c{i}{"" if i == 1 else " fuera"}"><div class="palabra" aria-hidden="true"><span>{a}</span><span>{b}</span></div>{caso.format("" if i == 1 else " aria-hidden=" + chr(34) + "true" + chr(34))}<p class="hace">{t}</p></div>'
TEL = ''.join(f'<img src="img/porton-{n}.webp" width="640" height="1386" loading="lazy" decoding="async" alt="">' for n in ('inicio', 'catalogo', 'producto', 'carrito'))

# ---- experiencias para explorar: se abren de verdad en /pulpa/ y /niebla/
EXPERIENCIAS = [
 {'k': 'pulpa', 'n': 'Pulpa', 's': 'Productos y sabores', 't': 'Cada sabor se ve, se gira y se escoge, en vez de leerse en una lista.', 'alt': 'La experiencia Pulpa: una rueda de paletas de fruta que cambia de sabor y de color',
  'd': [('Para qué sirve', 'Mostrar productos con variantes: sabores, colores, tamaños o presentaciones.'), ('Qué puedes hacer', 'Gira la rueda, cambia de sabor, muerde una paleta y arma una caja de seis.'), ('Qué construyó APEX', 'El diseño, la rueda de productos, el movimiento y la caja.'), ('Qué se adaptaría', 'Tus productos, tus variantes y el paso final: un pedido, una cotización o un mensaje.')], 'a': 'Explorar Pulpa', 'b': 'Quiero presentar mis productos así'},
 {'k': 'niebla', 'n': 'Niebla', 's': 'Alojamiento y experiencia', 't': 'La persona recorre el lugar y siente su ambiente antes de hacer una consulta.', 'alt': 'La experiencia Niebla: un domo entre las nubes que se recorre de la noche al amanecer',
  'd': [('Para qué sirve', 'Dar a conocer un alojamiento, un restaurante o un espacio por su ambiente.'), ('Qué puedes hacer', 'Despeja la niebla, entra al domo, mira el amanecer y elige una noche.'), ('Qué construyó APEX', 'El diseño, el recorrido, la niebla que responde al cursor o al dedo y el calendario.'), ('Qué se adaptaría', 'Las imágenes de tu lugar, las paradas del recorrido y el canal para consultar.')], 'a': 'Explorar Niebla', 'b': 'Quiero una experiencia para mi negocio'}]
EXPS = ''.join(f'''<article class="exp {x['k']}" id="exp-{x['k']}"><a class="exp-media" href="{x['k']}/" aria-label="{x['a']}"><video data-src="video/exp-{x['k']}-v1.mp4" poster="img/exp-{x['k']}.webp" width="960" height="540" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video><img src="img/exp-{x['k']}.webp" width="960" height="540" loading="lazy" decoding="async" alt="{x['alt']}"></a>
    <div class="exp-dice"><span class="sello">Experiencia de APEX</span><h3>{x['n']} <span><i>· </i>{x['s']}</span></h3><p class="exp-t">{x['t']}</p><dl>{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in x['d'])}</dl><div class="acciones"><a class="btn" href="{x['k']}/">{x['a']}</a><a class="btn sec" href="#contacto" data-tema="{x['k']}">{x['b']}</a></div></div></article>''' for x in EXPERIENCIAS)
COMPROMISOS = [('Alcance definido antes de comenzar', 'Sabes qué incluye y qué no incluye el proyecto antes de aprobarlo.'), ('Entregables acordados', 'La propuesta dice qué se entrega y para qué sirve cada cosa.'), ('Revisión del funcionamiento', 'Antes de entregar se prueba que lo acordado funcione.'),
               ('Recursos y accesos según lo pactado', 'Recibes los accesos y archivos que quedaron acordados.'), ('Soporte cuando esté incluido', 'Si tu contrato lo contempla, dice qué cubre y por cuánto tiempo.')]
CASO = json.dumps({'necesidades': {k: {'t': t, 'demo': d, 'meta': m} for k, (t, _, d, _, m) in NECESIDADES.items()}, 'sectores': SECTORES, 'areas': {k: v[1] for k, v in AREAS.items()}}, ensure_ascii=False)

# lo que solo se puede escribir cuando la página tiene dirección pública
PUBLICA = f'''<link rel="canonical" href="{SITIO}/">
<meta property="og:url" content="{SITIO}/">
<meta property="og:image" content="{SITIO}/img/compartir.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
''' if SITIO else ''
# Redes de APEX: nombre, dirección pública e ícono (24 × 24). Salen en el pie de la página y en los datos para buscadores
REDES = [
    ('Instagram', 'https://www.instagram.com/apex.studios27',
     'M7.300000000000001 0.4H16.700000000000003A6.9 6.9 0 0 1 23.6 7.300000000000001V16.700000000000003A6.9 6.9 0 0 1 16.700000000000003 23.6H7.300000000000001A6.9 6.9 0 0 1 0.4 16.700000000000003V7.300000000000001A6.9 6.9 0 0 1 7.300000000000001 0.4ZM7.4 2.6A4.8 4.8 0 0 0 2.6 7.4V16.599999999999998A4.8 4.8 0 0 0 7.4 21.4H16.599999999999998A4.8 4.8 0 0 0 21.4 16.599999999999998V7.4A4.8 4.8 0 0 0 16.599999999999998 2.6ZM6.1 12A5.9 5.9 0 0 1 17.9 12A5.9 5.9 0 0 1 6.1 12ZM8.25 12A3.75 3.75 0 0 0 15.75 12A3.75 3.75 0 0 0 8.25 12ZM16.650000000000002 5.9A1.45 1.45 0 0 1 19.55 5.9A1.45 1.45 0 0 1 16.650000000000002 5.9Z'),
    ('TikTok', 'https://www.tiktok.com/@apex.studios27',
     'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'),
    ('Facebook', 'https://www.facebook.com/profile.php?id=61597562344697',
     'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'),
]
REDES_HTML = ''.join(f'<a href="{u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{d}"/></svg>{n}</a>' for n, u, d in REDES)
EMPRESA = {'@context': 'https://schema.org', '@type': 'ProfessionalService', 'name': 'APEX', 'description': DESC, 'telephone': '+' + WHATSAPP, 'sameAs': [u for _, u, _ in REDES], 'areaServed': {'@type': 'Country', 'name': 'Colombia'},
           'address': {'@type': 'PostalAddress', 'addressCountry': 'CO'}, **({'url': SITIO + '/', 'image': SITIO + '/img/compartir.jpg'} if SITIO else {})}
# en pantallas grandes se usa la versión de 1080p, cuando existe
# Video de la portada: la versión ligera va en el HTML para que arranque sola; js/video.js pone la de alta si la señal da
FUENTES = ''.join(f'<source src="video/v11-ligera-{f}.mp4" type=\'video/mp4; codecs="{c}"\'>' for f, c in (('av1', 'av01.0.04M.08'), ('hevc', 'hvc1.1.6.L90.B0'), ('h264', 'avc1.640028')))
VIDEOJS = open('js/video.js', encoding='utf-8').read().strip()
LETRAS = 'https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&family=Space+Grotesk:wght@700&display=swap'

html = f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{TITULO}</title>
<link rel="icon" href="{FAV}">
<meta name="description" content="{DESC}">
<meta name="theme-color" content="#07080B">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:site_name" content="APEX">
<meta property="og:title" content="{TITULO}">
<meta property="og:description" content="{DESC}">
<meta name="twitter:card" content="summary_large_image">
{PUBLICA}<link rel="apple-touch-icon" href="img/icono.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="image" href="video/v11-inicio.webp" fetchpriority="high">
<link rel="preload" as="style" href="{LETRAS}" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="{LETRAS}"></noscript>
<link rel="stylesheet" href="css/estilos.css">
<script type="application/ld+json">{json.dumps(EMPRESA, ensure_ascii=False)}</script>
</head>
<body>
<a class="saltar" href="#elige">Ir a las soluciones</a>
<header class="isla">
  <a class="isla-marca" href="#inicio" aria-label="APEX, ir al inicio">{LOGO}</a>
  <button class="isla-donde" type="button" aria-expanded="false" aria-controls="menu"><span>Menú</span><i aria-hidden="true"></i></button>
  <nav class="isla-links" id="menu" aria-label="Secciones"><a href="#soluciones">Soluciones</a><a href="#proyecto">Proyecto</a><a href="#experiencias">Experiencias</a><a href="#proceso">Proceso</a><a href="#preguntas">Preguntas</a><a class="ir" href="#contacto">Hablemos</a></nav>
</header>

<main>
<section class="hero" id="inicio" data-nombre="Menú">
  <div class="escena" aria-hidden="true"><video id="intro" poster="video/v11-inicio.webp" autoplay muted loop playsinline preload="auto">{FUENTES}</video></div>
  <script>{VIDEOJS}</script>
  <div class="texto">
    <h1>No vendemos tecnología.<br>Construimos soluciones.</h1>
    <p class="que">{DESC}</p>
    <div class="acciones"><a class="btn" href="#elige">Ver soluciones para mi negocio</a><a class="btn sec" href="#contacto">Hablemos de tu proyecto</a></div>
    <a class="dato" href="#proyecto"><span>Proyecto real: <b>El Portón</b></span></a>
  </div>
</section>

<section class="elige" id="elige" data-nombre="Elige tu caso">
  <div class="entrada"><div class="intro"><h2>¿Qué necesita tu negocio?</h2><p>Elige una opción y se abre una demostración que puedes usar ahí mismo. Cámbiala cuando quieras.</p></div>
  <ul class="filas">{FILAS}</ul></div>
  <div class="entrada"><div class="intro"><h3>O empieza por tu tipo de negocio.</h3><p>Verás la demostración más cercana y qué se adaptaría en tu caso.</p></div>
  <ul class="sectores">{NEGOCIOS}</ul></div>
</section>

<section class="cine" id="recorrido" data-escena="trazo" data-nombre="Cómo pensamos" aria-label="Cómo pensamos una solución">
  <div class="pantalla"><canvas id="trazo" aria-hidden="true"></canvas>
    <div class="frases"><h2>Antes de escribir código, entendemos cómo funciona tu empresa.</h2><p>Después construimos alrededor de tu negocio.</p></div></div>
</section>

<section class="soluciones" id="soluciones" data-nombre="Qué construimos" aria-label="Qué construimos">
  <div class="sol-fijo"><div class="luz-sol" aria-hidden="true"></div>
    <div class="f-sol"><div><h2>Mira lo que podemos construir.</h2><p>Nueve soluciones que puedes usar aquí mismo, desde una página hasta un sistema completo.</p></div>{"".join(f'<p aria-hidden="true">{x}</p>' for x in ("Tu negocio, bien presentado en internet.", "El pedido llega completo, en un solo mensaje.", "Tus números, claros de un vistazo."))}</div>
    <a class="directo" href="#soluciones">Ir directo a las demostraciones</a>
    <div class="explora">
      <div class="pestanas" role="tablist" aria-label="Qué quieres lograr"><i class="luz-tab" aria-hidden="true"></i>{TABS}</div>
      <div class="hilo" role="group" aria-label="Tu caso" hidden></div>
      <div class="paneles">
    {PANELES}
      </div>
    </div>
  </div>
  <div class="pista-sol" aria-hidden="true"></div>
</section>

<div id="proyecto" data-nombre="Proyecto real">
<section class="cine" data-escena="porton" aria-label="El Portón: cómo pide un cliente"><div class="pantalla">
  {campo(1, 'Eli', 'ge', 'El cliente encuentra el menú por categorías, con los favoritos de la casa.')}
  {campo(2, 'Ar', 'ma', 'Cada plato se arma con sus opciones, adiciones y notas.')}
  {campo(3, 'Pi', 'de', 'A domicilio o para recoger. El pedido llega por WhatsApp.')}
  <div class="tel-caja fuera" aria-hidden="true"><div class="tel"><div>{TEL}</div></div></div>
</div></section>
<section class="detalle">
  <div class="det-cab"><div><span class="sello real">Proyecto real, publicado</span><h2>El Portón: plataforma web de pedidos.</h2></div><p>La desarrollamos para facilitar la consulta de productos y el proceso de pedido de un restaurante de Cajicá.</p></div>
  <ol class="ruta" aria-label="Recorrido de un pedido">{RUTA}</ol>
  <div class="det-tres">
    <div><h3>La necesidad</h3><p>Un pedido por chat suele llegar por partes, y toca preguntar lo que falta antes de prepararlo.</p></div>
    <div><h3>Lo que construimos</h3><p>Una página con el menú, la ficha de cada plato y un carrito que arma un solo mensaje para el restaurante.</p></div>
    <div><h3>Qué puedes probar</h3><p>En la web publicada puedes buscar un plato, personalizarlo y armar el carrito.</p></div>
    <div><h3>Qué se adaptaría</h3><p>Tus categorías, las opciones de cada producto y las formas de entrega de tu negocio.</p></div>
  </div>
  <div class="det-img"><img src="img/porton-pc.webp" width="1440" height="900" loading="lazy" decoding="async" alt="La página de El Portón en un computador, con la hamburguesa Cheese Bacon en la portada">
    <div><h3>Alcance entregado</h3><ul>{li(['Menú por categorías', 'Opciones y adiciones por plato', 'Carrito de compra', 'Domicilio o para recoger', 'Pedido por WhatsApp', 'Adaptada a celular'])}</ul></div></div>
  <div class="acciones"><a class="btn" href="#contacto" data-tema="porton">Quiero algo así</a><a class="btn sec" href="https://elportoncajica.com" target="_blank" rel="noopener">Visitar la web de El Portón<small>Se abre en otra pestaña</small></a></div>
</section></div>

<section class="experiencias" id="experiencias" data-nombre="Experiencias" aria-label="Experiencias para explorar">
  <div class="exp-cab"><h2>Experiencias para explorar.</h2><p>Dos páginas creadas por APEX para mostrar cómo se puede presentar un producto o un lugar. Ábrelas y úsalas.</p></div>
  {EXPS}
</section>

<section class="proceso" id="proceso" data-nombre="Cómo trabajamos">
  <div class="pro-cab"><h2>Cómo trabajamos.</h2><p>Seis pasos, desde la primera conversación hasta la entrega.</p></div>
  <div class="linea"><span class="riel"></span><span class="avance"></span>{X('ficha-azul')}<ol>{''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in pasos)}</ol></div>
  <div class="alcance"><h2>Alcance claro.<br>Sin letra pequeña.</h2>
    <div><h3>Tu propuesta define por escrito</h3><ul>{li(['Qué funciones tendrá', 'Qué se entrega', 'Cuánto cuesta', 'Tiempos estimados', 'Quién se encarga de qué'])}</ul></div>
    <div><h3>Se acuerda antes de sumarlo</h3><ul>{li(['Servicios adicionales', 'Integraciones', 'Mantenimiento', 'Costos de terceros'])}</ul></div></div>
</section>

<section class="porque" id="porque" data-nombre="Por qué APEX">
  <div class="quien"><h2>Lo que puedes esperar de APEX.</h2><div class="persona">{X()}<div><h3>Kendric Reyes</h3><p>Fundador de APEX</p></div></div><p>APEX es un estudio de soluciones digitales para negocios de toda Colombia. Construimos páginas web y sistemas alrededor de la forma en que trabaja cada negocio.</p></div>
  <ul>{''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in COMPROMISOS)}</ul>
</section>

<section class="preguntas" id="preguntas" data-nombre="Preguntas"><h2>Preguntas frecuentes.</h2>
  <div>{''.join(f'<details name="faq"{" open" if i == 0 else ""}><summary>{a}</summary><p>{b}</p></details>' for i, (a, b) in enumerate(faq))}</div>
</section>

<section class="contacto" id="contacto" data-nombre="Hablemos">
  <div class="con-cab"><h2 tabindex="-1">¿Qué quieres resolver?</h2><p>Marca lo que aplique o escribe a tu manera. Nada es obligatorio y puedes cambiar el mensaje antes de enviarlo.</p>
    <div class="sigue"><h3>Qué sigue después</h3><p>Conversamos sobre lo que necesitas. Si podemos ayudarte, definimos una propuesta según el alcance.</p></div></div>
  <form id="diagnostico" autocomplete="off">
    <fieldset><legend>Mi negocio es</legend><div class="chips">{''.join(chip('radio', 'tipo', v, l) for l, v in tipos)}</div></fieldset>
    <fieldset><legend>Quiero mejorar</legend><div class="chips">{''.join(chip('checkbox', 'meta', v, l) for l, v in metas)}</div><p class="nota" role="status"></p></fieldset>
    <div><label class="etiqueta" for="mensaje">Tu mensaje</label><textarea id="mensaje" name="mensaje" rows="4" maxlength="900">Hola APEX. Quiero conversar sobre una solución para mi negocio.</textarea>
      <div class="bajo-msj"><span class="pie-msj">Puedes editarlo.</span><button type="button" id="sumar" hidden>Agregar lo que elegí</button><button type="button" id="rearmar" hidden>Volver al mensaje automático</button></div></div>
    <div class="enviar"><a class="btn" id="enviar" href="{hola}" target="_blank" rel="noopener">Escribir por WhatsApp</a><p>Se abre WhatsApp con este mensaje y tú decides si lo envías. Lo que escribes aquí no nos llega hasta entonces.</p></div>
  </form>
</section>
</main>

<footer class="pie">{LOGO}<div><p>No vendemos tecnología. Construimos soluciones.</p><p>Colombia</p><p><a href="{hola}" target="_blank" rel="noopener">WhatsApp</a></p></div><nav class="redes" aria-label="Redes de APEX">{REDES_HTML}</nav></footer>

<script src="js/escenas.js"></script>
<script src="js/demos.js"></script>
<script src="js/areas.js"></script>
<script src="js/panel.js"></script>
<script src="js/armado.js"></script>
<script src="js/muestra.js"></script>
<script type="application/json" id="datos-caso">{CASO}</script>
<script src="js/pagina.js"></script>
<script src="js/caso.js"></script>
<script src="js/contacto.js"></script>
<script src="js/medir.js" defer></script>
</body>
</html>
'''
open('index.html', 'w', encoding='utf-8', newline='\n').write(html)
print('index.html', len(html))

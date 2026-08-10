/* ============================================================
   APEX — CONTENIDO (fuente única de verdad, ES + EN)

   Reglas de redacción, no las rompas:
   - Una sola voz: PLURAL ("construimos" / "we"). Nunca "yo" ni "I".
   - "Sin comisión de APEX por pedido". Nunca "sin intermediarios",
     "no cobramos nada", "sin retenciones", "gratis" ni "se paga solo".
   - Nada de métricas sin fuente (tiempos de carga, porcentajes de
     mercado, "9 de cada 10") ni de promesas de posicionamiento en
     Google. Se habla de presencia oficial y de canal propio.
   - Nada que no se entregue de verdad (repositorios, credenciales).
   ============================================================ */

window.APEX_I18N = {

  /* ---------------------------------------------------------- ES */
  es: {
    meta: {
      title: 'APEX — Menús digitales y pedidos por WhatsApp',
      desc: 'Diseñamos menús digitales y pedidos directos por WhatsApp para negocios de comida. Sin comisión de APEX por pedido.'
    },

    nav: {
      work: 'Trabajo',
      services: 'Servicios',
      process: 'Proceso',
      faq: 'Preguntas',
      cta: 'Contáctanos'
    },

    hero: {
      eyebrow: 'Estudio de producto digital',
      // Tres líneas cortas a propósito: "Sitios web que reciben" entero
      // no cabe en el ancho del titular y se partía en dos.
      title1: 'Sitios web que',
      titleAccent: 'reciben pedidos',
      title2: 'no visitas.',
      sub: 'Diseñamos menús digitales y pedidos directos por WhatsApp para negocios de comida que quieren dejar atrás las fotos, los mensajes confusos y los precios desactualizados. Sin comisión de APEX por pedido.',
      cta1: 'Ver qué necesita mi negocio',
      cta2: 'Ver el trabajo',
      scroll: 'Desliza'
    },

    stats: [
      // "en producción" sería inexacto: uno de los dos proyectos sigue
      // en entrega. "Construidos" es lo que se puede sostener.
      { n: '2',     label: 'proyectos construidos' },
      { n: '43',    label: 'productos configurados' },
      { n: '0%',    label: 'comisión de APEX por pedido' },
      { n: 'Móvil', label: 'como prioridad de diseño' }
    ],

    trust: { label: 'Negocios que ya trabajan con APEX' },

    problem: {
      tag: 'El problema',
      title: 'Tu negocio ya está en Google.',
      titleAccent: 'El problema es quién lo controla.',
      body: 'Busca el nombre de tu restaurante ahora mismo. Vas a encontrar tu menú en cuatro o cinco páginas que nunca creaste: precios viejos, horarios equivocados, fotos que no son tuyas. Esas páginas viven de tu nombre y tú no puedes cambiar ni una coma.',
      chipsLabel: 'Páginas reales que aparecen con el nombre de restaurantes latinos:',
      solution: 'APEX crea tu presencia oficial: menú, horarios, fotos y enlace de pedidos correctos en un solo lugar. Así puedes dirigir desde Google, Instagram y tus QR hacia el canal que sí controlas.'
    },

    services: {
      tag: 'Servicios',
      title: 'Lo que construimos',
      sub: 'Cuatro piezas que funcionan solas o como un sistema completo.',
      items: [
        {
          num: '01',
          name: 'Menú digital interactivo',
          desc: 'Tu carta completa con fotos, categorías y personalización por producto. El cliente elige proteína, tamaño, adiciones o sabores y ve el precio actualizarse en vivo.',
          tags: ['Fotos optimizadas', 'Filtros por categoría', 'Personalización por plato']
        },
        {
          num: '02',
          name: 'Motor de pedidos por WhatsApp',
          desc: 'El cliente arma su pedido y el mensaje llega a tu WhatsApp ya formateado, sumado y con los datos de despacho. No necesita descargar ninguna aplicación.',
          tags: ['Carrito con memoria', 'Combos y adiciones', 'Sin comisión de APEX']
        },
        {
          num: '03',
          name: 'Panel de administración',
          desc: 'Cambias precios, subes fotos y marcas platos agotados por tu cuenta. Y ves qué se pidió, cuánto y a qué hora, con acceso para varios administradores.',
          tags: ['Editor de menú', 'Analítica de pedidos', 'Multi-usuario']
        },
        {
          num: '04',
          name: 'Landing de marca',
          desc: 'Para negocios que todavía no venden en línea: una página con tu identidad, para que quien te busque encuentre tu información correcta y una forma clara de escribirte.',
          tags: ['Diseño a medida', 'Información oficial', 'Listo para QR']
        }
      ]
    },

    fit: {
      tag: 'Encuentra tu punto de partida',
      title: 'No todos necesitan el mismo sistema',
      sub: 'Elige la situación en la que estás hoy. La conversación empieza por ahí.',
      items: [
        {
          step: '01',
          name: 'Dejar atrás la foto por WhatsApp',
          desc: 'Empieza con un menú digital claro, fácil de abrir desde Instagram, Google o un QR.',
          need: 'Menú digital'
        },
        {
          step: '02',
          name: 'Ordenar pedidos directos',
          desc: 'Agrega carrito y un mensaje estructurado a WhatsApp para reducir preguntas y errores.',
          need: 'Menú + motor de pedidos'
        },
        {
          step: '03',
          name: 'Centralizar tu presencia web',
          desc: 'Construye una web de marca con menú, pedidos, información actualizada y herramientas de gestión según el alcance.',
          need: 'Sistema completo'
        }
      ]
    },

    work: {
      tag: 'Trabajo',
      title: 'Proyectos construidos',
      sub: 'Proyectos reales para negocios reales, no maquetas.',
      viewLive: 'Ver en vivo',
      inProgress: 'Entrega en curso'
    },

    cases: [
      {
        id: 'porton',
        name: 'El Portón Cajicá',
        kind: 'Sistema completo de pedidos',
        place: 'Cajicá, Colombia',
        year: '2026',
        desc: 'Comidas rápidas y pizzería artesanal. Pasaron de recibir pedidos sueltos por chat a un sistema que arma el pedido completo —con combos, adiciones y pizzas por mitades— y lo entrega formateado al WhatsApp del negocio.',
        bullets: [
          '43 productos con personalización individual',
          'Carrito que recuerda el pedido si el cliente se sale',
          'Pizzas divididas en mitades y cuartos, con selector visual',
          'Panel con analítica, editor de menú y carga de fotos',
          'Acceso para varios administradores con verificación en dos pasos'
        ],
        mockTitle: 'CHEESE BACON',
        mockPrice: 'Desde $29.000',
        mockBtn: 'Personalizar'
      },
      {
        id: 'arepas',
        name: 'Arepas 1941',
        kind: 'Menú digital + configurador',
        place: 'Chía, Colombia',
        year: '2026',
        desc: 'Arepería artesanal que no tenía presencia web fuera de Instagram. Se construyó un menú digital que se abre con un QR en la mesa, con un configurador que calcula el precio en vivo mientras el cliente elige sus toppings.',
        bullets: [
          'Menú completo dividido por franjas horarias',
          'Configurador “Crea tu arepa” con 8 toppings',
          'Precio calculado en vivo, con tope y aviso',
          'Diseñado para abrirse con un QR en la mesa',
          'Se consulta sin instalar ninguna aplicación'
        ],
        mockTitle: 'CREA TU AREPA',
        mockPrice: 'Desde $10.500',
        mockBtn: 'Armar la mía'
      }
    ],

    why: {
      tag: 'Por qué APEX',
      title: 'Control para vender a tu manera',
      items: [
        { icon: 'zero',  name: 'Sin comisión de APEX por pedido', desc: 'Tus clientes pueden pedirte directamente. APEX no cobra un porcentaje de cada venta: mantienes el control de tus precios y de la relación con quien te compra.' },
        { icon: 'code',  name: 'El proyecto queda bajo tu control', desc: 'Al entregar, recibes los accesos acordados al sitio y sus herramientas. No quedas atado a APEX para seguir usando tu canal o contratar soporte después.' },
        { icon: 'hand',  name: 'Diseñado para tu operación', desc: 'No partimos de un menú genérico. Organizamos productos, opciones y recorridos de pedido alrededor de cómo vendes hoy.' },
        { icon: 'chat',  name: 'Hablamos el mismo idioma', desc: 'Atención en español, en tu horario y por WhatsApp. Sin tickets de soporte ni traductores de por medio.' },
        { icon: 'phone', name: 'Pensado primero para celular', desc: 'El recorrido de menú y pedido se diseña para que sea claro en la pantalla donde la mayoría de clientes lo consulta.' },
        { icon: 'edit',  name: 'Actualizaciones sin dependencia', desc: 'Si tu proyecto incluye panel, puedes cambiar precios, fotos y disponibilidad. Te enseñamos a usar las herramientas que se entreguen.' }
      ]
    },

    scope: {
      tag: 'Antes de empezar',
      title: 'Alcance claro. Sin letra pequeña.',
      intro: 'La propuesta final deja por escrito qué se entrega, qué gestiona tu negocio y qué servicios externos pueden tener costo.',
      groups: [
        {
          kind: 'yes',
          title: 'Normalmente incluye',
          items: [
            'Diseño y desarrollo del alcance contratado',
            'Configuración de menú y flujo de pedido acordados',
            'Publicación inicial y prueba en celular',
            'Capacitación sobre las herramientas entregadas'
          ]
        },
        {
          kind: 'maybe',
          title: 'Se define según tu operación',
          items: [
            'Panel de administración y permisos de usuarios',
            'Dominio, hosting y cuentas técnicas a tu nombre',
            'Pagos en línea, si realmente los necesitas',
            'SEO local, QR, fotografía y nuevas integraciones'
          ]
        },
        {
          kind: 'no',
          title: 'Tu negocio sigue controlando',
          items: [
            'Confirmación de pedidos, cobro y despacho',
            'Repartidores, inventario y atención por WhatsApp',
            'Costos o reglas de plataformas externas'
          ]
        }
      ]
    },

    process: {
      tag: 'Proceso',
      title: 'Cómo trabajamos',
      sub: 'Cuatro pasos. Sin sorpresas al final.',
      items: [
        { n: '01', name: 'Llamada de 20 minutos', desc: 'Nos cuentas qué vendes y cómo recibes los pedidos hoy. Salimos de ahí con el alcance claro y un precio fijo por escrito.' },
        { n: '02', name: 'Diseño sobre tu marca', desc: 'Trabajamos con tus colores, tu logo y tus fotos. Si las fotos no dan la talla, te decimos exactamente cuáles necesitamos y cómo tomarlas.' },
        { n: '03', name: 'Construcción por bloques', desc: 'Te mostramos el sitio sección por sección y apruebas cada una antes de seguir. Nunca llegas al final con algo que no esperabas.' },
        { n: '04', name: 'Entrega y entrenamiento', desc: 'Publicamos el sitio y te acompañamos en una llamada para que manejes las herramientas que se entregaron.' }
      ]
    },

    faq: {
      tag: 'Preguntas',
      title: 'Lo que todos preguntan',
      items: [
        { q: '¿Cuánto se demora?', a: 'Entre una y tres semanas según el alcance. Un menú digital suele salir en una semana; un sistema de pedidos con panel de administración toma dos o tres.' },
        { q: '¿Tengo que pagar una mensualidad?', a: 'No hay una mensualidad obligatoria ni una comisión de APEX por pedido. El proyecto se cotiza con precio fijo según el alcance. Dominio, hosting u otros servicios externos se configuran a tu nombre y sus costos se explican antes de empezar. Mantenimiento y nuevos cambios pueden contratarse aparte si los necesitas.' },
        { q: 'Ya tengo una página, ¿me sirve?', a: 'La revisamos sin costo y te decimos con honestidad si vale la pena rehacerla o si solo hay que ajustar un par de cosas. A veces la respuesta es que no nos necesitas, y también te la damos.' },
        { q: '¿Trabajan con negocios fuera de Colombia?', a: 'Sí. Trabajamos de forma remota con negocios en Estados Unidos y el resto de Latinoamérica, en español o en inglés. El pago se coordina por transferencia internacional y el proceso es el mismo.' },
        { q: '¿Y si no me gusta cómo va quedando?', a: 'Por eso construimos por bloques: apruebas cada sección antes de pasar a la siguiente. Si algo no te convence, se corrige ahí mismo y no al final, cuando ya es tarde.' },
        { q: '¿Necesito una pasarela de pagos?', a: 'No necesariamente. Si hoy cobras en el local, contraentrega o por transferencia, el pedido puede llegar estructurado a WhatsApp y conservar tu forma de cobro. Si necesitas pagos en línea, evaluamos una pasarela compatible con tu país y tu operación.' },
        { q: '¿Qué pasa después de que llega un pedido?', a: 'El sistema organiza la solicitud; tu equipo confirma disponibilidad, cobro, tiempo y despacho por el canal que ya utiliza. APEX no reemplaza repartidores, atención al cliente ni la operación interna del negocio.' }
      ]
    },

    contact: {
      tag: 'Hablemos',
      title: '¿Tu menú todavía se manda como foto por WhatsApp?',
      sub: 'Cuéntanos qué vendes y cómo recibes pedidos hoy. Te decimos qué necesitas de verdad — y si resulta que no necesitas nada, también te lo decimos.',
      wa: 'Escríbenos por WhatsApp',
      mail: 'Enviar un correo',
      note: 'Respondemos el mismo día, en español o en inglés.',
      // Se usa cuando no hay WhatsApp configurado: el botón principal
      // abre el correo y lo dice con todas sus letras.
      waFallback: 'Escríbenos por correo',
      waFallbackNote: 'Todavía no hay un número de WhatsApp configurado: el botón abre tu aplicación de correo.',
      // Se muestran al pulsar "Enviar un correo"
      mailCopied: 'Correo copiado al portapapeles:',
      mailManual: 'Escríbenos a:'
    },

    footer: {
      tagline: 'Menús digitales y pedidos directos por WhatsApp.',
      built: 'Diseñado y programado a la medida.',
      rights: 'Todos los derechos reservados.'
    },

    ui: { langLabel: 'EN', menu: 'Menú', close: 'Cerrar' }
  },

  /* ---------------------------------------------------------- EN */
  en: {
    meta: {
      title: 'APEX — Digital menus and WhatsApp ordering',
      desc: 'We design digital menus and direct WhatsApp ordering for food businesses. No APEX commission per order.'
    },

    nav: {
      work: 'Work',
      services: 'Services',
      process: 'Process',
      faq: 'FAQ',
      cta: 'Contact us'
    },

    hero: {
      eyebrow: 'Digital product studio',
      title1: 'Websites that',
      titleAccent: 'take orders',
      title2: 'not just visits.',
      sub: 'We design digital menus and direct WhatsApp ordering for food businesses that want to move past photos, confusing messages and outdated prices. No APEX commission per order.',
      cta1: 'See what my business needs',
      cta2: 'See the work',
      scroll: 'Scroll'
    },

    stats: [
      { n: '2',      label: 'projects built' },
      { n: '43',     label: 'products configured' },
      { n: '0%',     label: 'APEX commission per order' },
      { n: 'Mobile', label: 'as the design priority' }
    ],

    trust: { label: 'Businesses already working with APEX' },

    problem: {
      tag: 'The problem',
      title: 'Your business is already on Google.',
      titleAccent: 'The problem is who controls it.',
      body: 'Search your restaurant’s name right now. You’ll find your menu on four or five pages you never created: old prices, wrong hours, photos that aren’t yours. Those pages live off your name and you can’t change a single line.',
      chipsLabel: 'Real pages that show up under the names of Latino restaurants:',
      solution: 'APEX builds your official presence: menu, hours, photos and the right ordering link in one place. From there you can point Google, Instagram and your QR codes to the channel you actually control.'
    },

    services: {
      tag: 'Services',
      title: 'What we build',
      sub: 'Four pieces that work on their own or as one complete system.',
      items: [
        {
          num: '01',
          name: 'Interactive digital menu',
          desc: 'Your full menu with photos, categories and per-item customization. Customers pick protein, size, add-ons or flavors and watch the price update live.',
          tags: ['Optimized photos', 'Category filters', 'Per-item options']
        },
        {
          num: '02',
          name: 'WhatsApp ordering engine',
          desc: 'The customer builds the order and the message lands on your WhatsApp already formatted, totaled and with delivery details. They don’t need to download any app.',
          tags: ['Cart that remembers', 'Combos and add-ons', 'No APEX commission']
        },
        {
          num: '03',
          name: 'Admin panel',
          desc: 'Change prices, upload photos and mark items sold out on your own. Plus see what was ordered, how much and when — with access for several admins.',
          tags: ['Menu editor', 'Order analytics', 'Multi-user']
        },
        {
          num: '04',
          name: 'Brand landing page',
          desc: 'For businesses not selling online yet: a page with your identity, so whoever looks you up finds the right information and a clear way to message you.',
          tags: ['Custom design', 'Official information', 'QR ready']
        }
      ]
    },

    fit: {
      tag: 'Find your starting point',
      title: 'Not every business needs the same system',
      sub: 'Pick the situation you’re in today. That’s where the conversation starts.',
      items: [
        {
          step: '01',
          name: 'Move beyond WhatsApp menu photos',
          desc: 'Start with a clear digital menu that opens from Instagram, Google or a QR code.',
          need: 'Digital menu'
        },
        {
          step: '02',
          name: 'Organize direct orders',
          desc: 'Add a cart and a structured WhatsApp message to reduce questions and errors.',
          need: 'Menu + ordering engine'
        },
        {
          step: '03',
          name: 'Centralize your web presence',
          desc: 'Build a branded website with menu, orders, current information and management tools based on scope.',
          need: 'Complete system'
        }
      ]
    },

    work: {
      tag: 'Work',
      title: 'Projects built',
      sub: 'Real projects for real businesses, not mockups.',
      viewLive: 'View live',
      inProgress: 'In delivery'
    },

    cases: [
      {
        id: 'porton',
        name: 'El Portón Cajicá',
        kind: 'Full ordering system',
        place: 'Cajicá, Colombia',
        year: '2026',
        desc: 'Fast food and artisan pizzeria. They went from loose orders over chat to a system that assembles the full order —combos, add-ons and half-and-half pizzas— and delivers it formatted straight to the business WhatsApp.',
        bullets: [
          '43 products with individual customization',
          'Cart that remembers the order if the customer leaves',
          'Pizzas split into halves and quarters with a visual picker',
          'Admin panel with analytics, menu editor and photo upload',
          'Multi-admin access with two-factor verification'
        ],
        mockTitle: 'CHEESE BACON',
        mockPrice: 'From $29.000',
        mockBtn: 'Customize'
      },
      {
        id: 'arepas',
        name: 'Arepas 1941',
        kind: 'Digital menu + builder',
        place: 'Chía, Colombia',
        year: '2026',
        desc: 'An artisan arepa shop with no web presence beyond Instagram. We built a digital menu that opens from a QR code at the table, with a builder that calculates the price live as the customer picks toppings.',
        bullets: [
          'Full menu split by time of day',
          '“Build your arepa” tool with 8 toppings',
          'Live price calculation with a cap and warning',
          'Designed to open from a QR code at the table',
          'Opens without installing any app'
        ],
        mockTitle: 'BUILD YOUR AREPA',
        mockPrice: 'From $10.500',
        mockBtn: 'Build mine'
      }
    ],

    why: {
      tag: 'Why APEX',
      title: 'Control to sell your way',
      items: [
        { icon: 'zero',  name: 'No APEX commission per order', desc: 'Your customers can order from you directly. APEX does not take a percentage of each sale: you keep control of your prices and of the relationship with whoever buys from you.' },
        { icon: 'code',  name: 'The project stays under your control', desc: 'On handover you receive the agreed access to the site and its tools. You are not tied to APEX to keep using your channel or to hire support later.' },
        { icon: 'hand',  name: 'Designed around your operation', desc: 'We don’t start from a generic menu. We organize products, options and ordering paths around how you sell today.' },
        { icon: 'chat',  name: 'We speak the same language', desc: 'Support in Spanish, on your schedule and over WhatsApp. No support tickets and no translators in between.' },
        { icon: 'phone', name: 'Designed for the phone first', desc: 'The menu and ordering path is designed to be clear on the screen where most customers will open it.' },
        { icon: 'edit',  name: 'Updates without dependence', desc: 'If your project includes a panel, you can change prices, photos and availability. We train you on the tools that are delivered.' }
      ]
    },

    scope: {
      tag: 'Before we begin',
      title: 'Clear scope. No fine print.',
      intro: 'Your proposal states what is delivered, what your business manages and which external services may have a cost.',
      groups: [
        {
          kind: 'yes',
          title: 'Usually included',
          items: [
            'Design and development for the agreed scope',
            'Menu setup and agreed ordering flow',
            'Initial launch and mobile testing',
            'Training on the delivered tools'
          ]
        },
        {
          kind: 'maybe',
          title: 'Defined for your operation',
          items: [
            'Admin panel and user permissions',
            'Domain, hosting and technical accounts in your name',
            'Online payments, only if you need them',
            'Local SEO, QR, photography and new integrations'
          ]
        },
        {
          kind: 'no',
          title: 'Your business remains in control of',
          items: [
            'Order confirmation, collection and dispatch',
            'Drivers, inventory and WhatsApp support',
            'Costs or rules of third-party platforms'
          ]
        }
      ]
    },

    process: {
      tag: 'Process',
      title: 'How we work',
      sub: 'Four steps. No surprises at the end.',
      items: [
        { n: '01', name: '20-minute call', desc: 'You tell us what you sell and how you take orders today. We leave with a clear scope and a fixed price in writing.' },
        { n: '02', name: 'Designed around your brand', desc: 'We work with your colors, your logo and your photos. If the photos aren’t good enough, we tell you exactly which ones we need and how to shoot them.' },
        { n: '03', name: 'Built block by block', desc: 'We show you the site section by section and you approve each one before we move on. You never reach the end with something you didn’t expect.' },
        { n: '04', name: 'Handover and training', desc: 'We publish the site and walk you through a call so you can manage the tools that were delivered.' }
      ]
    },

    faq: {
      tag: 'FAQ',
      title: 'What everyone asks',
      items: [
        { q: 'How long does it take?', a: 'Between one and three weeks depending on scope. A digital menu usually ships in a week; an ordering system with an admin panel takes two or three.' },
        { q: 'Do I have to pay a monthly fee?', a: 'There is no mandatory monthly fee and no APEX commission per order. The project is quoted at a fixed price based on scope. Domain, hosting and other external services are set up in your name and their costs are explained before we start. Maintenance and new changes can be contracted separately if you need them.' },
        { q: 'I already have a website — is it worth it?', a: 'We review it at no cost and tell you honestly whether it’s worth rebuilding or whether a couple of fixes will do. Sometimes the answer is that you don’t need us, and we’ll tell you that too.' },
        { q: 'Do you work with businesses outside Colombia?', a: 'Yes. We work remotely with businesses in the United States and across Latin America, in Spanish or English. Payment is arranged by international transfer and the process is the same.' },
        { q: 'What if I don’t like how it’s going?', a: 'That’s why we build in blocks: you approve each section before we move to the next. If something doesn’t convince you it gets fixed right there, not at the end when it’s too late.' },
        { q: 'Do I need a payment gateway?', a: 'Not necessarily. If today you collect in person, on delivery or by transfer, the order can arrive structured on WhatsApp and keep your current way of charging. If you need online payments, we evaluate a gateway compatible with your country and your operation.' },
        { q: 'What happens after an order comes in?', a: 'The system organizes the request; your team confirms availability, payment, timing and dispatch through the channel it already uses. APEX does not replace drivers, customer service or the internal operation of the business.' }
      ]
    },

    contact: {
      tag: 'Let’s talk',
      title: 'Is your menu still going out as a WhatsApp photo?',
      sub: 'Tell us what you sell and how you take orders today. We’ll tell you what you actually need — and if it turns out you need nothing, we’ll tell you that too.',
      wa: 'Message us on WhatsApp',
      mail: 'Send an email',
      note: 'We reply the same day, in Spanish or English.',
      waFallback: 'Email us',
      waFallbackNote: 'No WhatsApp number is configured yet: this button opens your email app.',
      mailCopied: 'Email copied to clipboard:',
      mailManual: 'Write to us at:'
    },

    footer: {
      tagline: 'Digital menus and direct WhatsApp ordering.',
      built: 'Designed and coded to measure.',
      rights: 'All rights reserved.'
    },

    ui: { langLabel: 'ES', menu: 'Menu', close: 'Close' }
  }
};

/* Dominios que aparecen en buscadores con nombres de restaurantes
   latinos en EE.UU. Se muestran como evidencia del problema. */
window.APEX_GHOST_DOMAINS = [
  'zmenu.com', 'hey-restaurants.com', 'wheree.com', 'res-menu.net',
  'mappway.com', 'restaurantji.com', 'weeblyte.com', 'foodjoyy.com',
  'restaurants-world.net', 'novacircle.com'
];

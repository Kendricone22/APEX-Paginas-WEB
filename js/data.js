/* ============================================================
   APEX — CONTENIDO (fuente única de verdad, ES + EN)

   Reglas de redacción, no las rompas:
   - Una sola voz: PLURAL ("construimos" / "we"). Nunca "yo" ni "I".
   - APEX construye SOLUCIONES DIGITALES para cualquier negocio. Los
     restaurantes son UN caso de aplicación, no el centro de la marca.
     No escribas "tu negocio de comida", "sitios web para restaurantes"
     ni pongas el menú o los pedidos como producto principal.
   - Tampoco convertir APEX en agencia de todo: nada de logos, redes,
     publicidad, video ni branding. La línea es: soluciones digitales.
   - Nada de métricas sin fuente (tiempos de carga, porcentajes de
     mercado, "9 de cada 10") ni de promesas de posicionamiento en
     Google. Se habla de presencia oficial y de canal propio.
   - Nada que no se entregue de verdad (repositorios, credenciales).
   ============================================================ */

window.APEX_I18N = {

  /* ---------------------------------------------------------- ES */
  es: {
    meta: {
      title: 'APEX — Soluciones digitales para negocios',
      desc: 'Construimos soluciones digitales alrededor de los problemas de cada negocio. Desde landing pages y catálogos hasta sistemas digitales personalizados.'
    },

    nav: {
      solutions: 'Soluciones',
      work: 'Trabajo',
      process: 'Proceso',
      faq: 'Preguntas',
      cta: 'Contáctanos'
    },

    hero: {
      eyebrow: 'Estudio de soluciones digitales',
      // La negación va pequeña y apagada; la afirmación, grande. Además
      // de leerse mejor, evita que una línea de 23 caracteres se parta.
      title1: 'No vendemos tecnología.',
      titleAccent: 'Construimos',
      title2: 'soluciones.',
      sub: 'Diseñamos y construimos soluciones digitales alrededor de la forma en que funciona cada negocio. Desde una solución puntual hasta un sistema digital completo.',
      cta1: 'Descubre qué necesita tu negocio',
      cta2: 'Ver nuestro trabajo',
      scroll: 'Desliza'
    },

    stats: [
      { n: '2',     label: 'proyectos construidos' },
      { n: '43',    label: 'productos gestionados desde un panel a medida' },
      { n: '0',     label: 'plantillas: todo se construye a medida' },
      { n: 'Móvil', label: 'como prioridad de diseño' }
    ],

    trust: { label: 'Negocios que ya trabajan con APEX' },

    problem: {
      tag: 'El problema',
      title: 'Cada negocio tiene',
      titleAccent: 'problemas diferentes.',
      body: 'Algunos necesitan una presencia digital profesional. Otros necesitan vender, captar clientes, gestionar información o automatizar procesos que hoy se hacen a mano. El problema casi nunca es «necesito una página web»: el problema es encontrar la solución digital adecuada.',
      chipsLabel: 'Así suena el mismo problema en negocios distintos:',
      // Formas reales en que un dueño describe su problema. Ninguna
      // menciona tecnología: por eso el punto de partida es el negocio.
      chips: [
        'Se me pierden los pedidos',
        'No tengo dónde mostrar lo que vendo',
        'Actualizo los precios a mano en cinco sitios',
        'Me preguntan lo mismo todo el día',
        'No sé qué se vende más',
        'Llevo el inventario en un cuaderno',
        'Cada reserva es una llamada',
        'Mi información en internet está desactualizada'
      ],
      chipReal: 'Una solución construida para el tuyo',
      solution: 'Ahí entra APEX.'
    },

    approach: {
      tag: 'Nuestro enfoque',
      title: 'Construimos alrededor de',
      titleAccent: 'tu negocio.',
      body: 'Primero entendemos cómo funciona tu negocio, qué necesitas y dónde hay oportunidades de mejora. Después diseñamos y construimos la solución que de verdad tiene sentido para ti.',
      commonLabel: 'Lo habitual',
      commonFlow: ['Cliente', 'Página web'],
      apexLabel: 'Cómo trabajamos',
      apexFlow: ['Negocio', 'Problema', 'Análisis', 'Solución', 'Evolución'],
      statement: 'La tecnología es el medio. El punto de partida siempre es el problema del negocio.'
    },

    solutions: {
      tag: 'Lo que construimos',
      title: 'Una solución para cada problema.',
      sub: 'No todos los negocios necesitan un sistema complejo. Y no todos los problemas se resuelven con una página. Construimos exactamente lo que el negocio necesita.',
      items: [
        {
          step: '01',
          name: 'Soluciones puntuales',
          desc: 'Cuando el negocio necesita algo concreto: existir bien en internet, mostrar lo que ofrece o recibir un contacto.',
          tags: ['Landing pages', 'Catálogos digitales', 'Páginas informativas', 'Menús digitales', 'Portafolios', 'Formularios']
        },
        {
          step: '02',
          name: 'Soluciones funcionales',
          desc: 'Cuando la presencia digital tiene que hacer algo más que informar: capturar, calcular, agendar o conectar herramientas entre sí.',
          tags: ['Catálogos administrables', 'Reservas', 'Cotizadores', 'Sistemas de pedidos', 'Captación de clientes', 'Automatizaciones']
        },
        {
          step: '03',
          name: 'Sistemas digitales',
          desc: 'Cuando el negocio necesita una herramienta propia que sostenga su operación diaria y crezca con él.',
          tags: ['Gestión e inventarios', 'CRM', 'Paneles administrativos', 'Sistemas de ventas', 'Bases de datos', 'Integraciones complejas'],
          featured: true
        }
      ],
      highlight: 'Los sistemas digitales son nuestro fuerte.',
      note: 'No son planes cerrados: son una forma de explicar el rango de lo que podemos construir.'
    },

    applications: {
      tag: 'Aplicaciones',
      title: 'El problema cambia. La solución también.',
      sub: 'Ejemplos de cómo cambia una solución según el negocio. No es una lista cerrada.',
      items: [
        { name: 'Restaurantes',            desc: 'Pedidos, menú digital, reservas, gestión del catálogo y automatización de lo que hoy se hace a mano.' },
        { name: 'Automotriz',              desc: 'Inventario de vehículos, catálogo con filtros, ficha de cada unidad y captación de compradores interesados.' },
        { name: 'Servicios profesionales', desc: 'Presencia digital, captación de clientes, reservas de cita, formularios y automatización del seguimiento.' },
        { name: 'Comercio',                desc: 'Catálogos de producto, pedidos, control de lo que hay disponible y herramientas de gestión diaria.' },
        { name: 'Negocios locales',        desc: 'Presencia en internet, contacto directo, servicios, ubicación y soluciones hechas a su medida.' }
      ],
      ctaCard: {
        name: '¿Tu negocio funciona diferente?',
        desc: 'Precisamente por eso construimos soluciones personalizadas. Cuéntanos cómo funciona el tuyo.',
        link: 'Hablemos de tu negocio'
      }
    },

    work: {
      tag: 'Trabajo',
      title: 'Proyectos reales. Problemas reales. Soluciones reales.',
      sub: 'Cada proyecto empieza por un problema concreto. Esto es lo que había, lo que construimos y qué resuelve.',
      viewLive: 'Ver en vivo',
      inProgress: 'Entrega en curso',
      labelProblem: 'El problema',
      labelBuilt: 'Lo que construimos',
      labelSolves: 'Qué resuelve'
    },

    cases: [
      {
        id: 'porton',
        name: 'El Portón Cajicá',
        kind: 'Sistema de pedidos y gestión',
        place: 'Cajicá, Colombia',
        year: '2026',
        problem: 'Recibían los pedidos sueltos por chat. Cada uno llegaba incompleto, había que preguntar dos o tres veces para armarlo, y los precios quedaban desactualizados en cada foto del catálogo que circulaba.',
        built: 'Un sistema que arma el pedido completo —con opciones, adiciones y divisiones por producto—, lo suma y lo entrega formateado junto con los datos de entrega. Más un panel donde el negocio administra todo por su cuenta.',
        solves: 'El pedido llega listo para preparar, el catálogo lo actualiza el propio negocio y por primera vez hay datos de qué se pide, cuánto y a qué hora.',
        bullets: [
          '43 productos con personalización individual',
          'Carrito que recuerda el pedido si el cliente se sale',
          'Divisiones por producto con selector visual',
          'Panel con analítica, editor de catálogo y carga de fotos',
          'Acceso para varios administradores con verificación en dos pasos'
        ],
        mockTitle: 'CHEESE BACON',
        mockPrice: 'Desde $29.000',
        mockBtn: 'Personalizar'
      },
      {
        id: 'arepas',
        name: 'Arepas 1941',
        kind: 'Catálogo digital + configurador',
        place: 'Chía, Colombia',
        year: '2026',
        problem: 'No existían fuera de Instagram: quien los buscaba no encontraba su carta ni su información. Y explicar en cada mesa las combinaciones posibles consumía tiempo del equipo.',
        built: 'Un catálogo digital que se abre con un código QR, con un configurador que calcula el precio en vivo mientras el cliente arma su propia combinación.',
        solves: 'El cliente decide solo, sin ocupar a nadie del local, y el negocio deja de depender de una foto para mostrar lo que vende.',
        bullets: [
          'Catálogo completo dividido por franjas horarias',
          'Configurador de 8 opciones combinables',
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
      title: 'Primero el problema. Después la tecnología.',
      items: [
        { icon: 'search', name: 'No usamos una solución genérica', desc: 'Cada negocio tiene una estructura distinta. Empezamos entendiendo la tuya, no aplicando algo que ya teníamos hecho.' },
        { icon: 'hand',   name: 'Construimos alrededor del negocio', desc: 'La solución se adapta a cómo trabajas hoy. No al revés: nadie debería cambiar su operación para que le encaje una herramienta.' },
        { icon: 'target', name: 'Cada función tiene una razón', desc: 'No construimos por construir. Si una funcionalidad no resuelve algo concreto, no entra: cuesta dinero y estorba.' },
        { icon: 'grow',   name: 'Soluciones que pueden crecer', desc: 'Lo que empieza siendo una landing puede convertirse después en una herramienta completa. Se construye pensando en eso desde el principio.' },
        { icon: 'chat',   name: 'No necesitas saber de tecnología', desc: 'Tú conoces tu negocio. Nosotros traducimos sus necesidades a una solución digital, en tu idioma y sin tecnicismos.' },
        { icon: 'code',   name: 'El proyecto queda bajo tu control', desc: 'Al entregar recibes los accesos acordados a la solución y sus herramientas. No quedas atado a APEX para seguir usándola.' }
      ]
    },

    scope: {
      tag: 'Antes de empezar',
      title: 'Alcance claro. Sin letra pequeña.',
      intro: 'La propuesta final deja por escrito qué se entrega, qué gestiona tu negocio y qué servicios externos pueden tener costo.',
      statement: 'No necesitas saber qué tecnología necesitas. Tú conoces tu negocio; nosotros nos encargamos de traducir sus necesidades y problemas en una solución digital.',
      groups: [
        {
          kind: 'yes',
          title: 'Normalmente incluye',
          items: [
            'Diseño y desarrollo del alcance acordado',
            'Configuración de la solución y de sus contenidos',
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
            'Integraciones, automatizaciones y nuevas funcionalidades'
          ]
        },
        {
          kind: 'no',
          title: 'Tu negocio sigue controlando',
          items: [
            'La operación diaria y las decisiones del negocio',
            'Atención a clientes, cobros y logística',
            'Costos o reglas de plataformas externas'
          ]
        }
      ]
    },

    process: {
      tag: 'Proceso',
      title: 'Cómo trabajamos',
      sub: 'Seis pasos. El primero no tiene nada que ver con tecnología.',
      items: [
        { n: '01', name: 'Descubrimos',  desc: 'Entendemos el negocio: qué vende, cómo opera, qué objetivos tiene y dónde están hoy los problemas.' },
        { n: '02', name: 'Analizamos',   desc: 'Identificamos qué se puede resolver o mejorar con tecnología, y qué conviene dejar como está.' },
        { n: '03', name: 'Diseñamos',    desc: 'Definimos la estructura de la solución y cómo se va a usar, sobre tu marca y tu forma de trabajar.' },
        { n: '04', name: 'Construimos',  desc: 'Desarrollamos la solución por bloques y apruebas cada uno antes de seguir. Nunca hay sorpresas al final.' },
        { n: '05', name: 'Implementamos', desc: 'La ponemos en funcionamiento y te acompañamos para que manejes las herramientas que se entregaron.' },
        { n: '06', name: 'Evolucionamos', desc: 'A medida que el negocio crece, la solución puede crecer con él. Lo que se construyó pequeño puede ampliarse.' }
      ]
    },

    faq: {
      tag: 'Preguntas',
      title: 'Lo que todos preguntan',
      items: [
        { q: '¿Trabajan con cualquier tipo de negocio?', a: 'Sí. La solución se adapta al modelo, los procesos y las necesidades de cada negocio. Lo que cambia no es el tipo de empresa, sino el problema que hay que resolver.' },
        { q: '¿Solamente hacen páginas web?', a: 'No. Una página puede ser la solución adecuada para un problema concreto, pero también construimos catálogos administrables, herramientas funcionales, automatizaciones y sistemas digitales completos.' },
        { q: '¿Tengo que saber exactamente qué necesito?', a: 'No. El proceso empieza entendiendo tu negocio y detectando qué solución tiene sentido. Si resulta que lo que necesitas es más simple de lo que creías, también te lo decimos.' },
        { q: '¿Pueden empezar con algo pequeño?', a: 'Sí. Una solución puede comenzar siendo pequeña y evolucionar conforme cambien las necesidades del negocio. De hecho suele ser la forma más sensata de empezar.' },
        { q: '¿Construyen sistemas personalizados?', a: 'Sí. Los sistemas digitales personalizados son una de nuestras áreas principales: gestión, inventarios, paneles administrativos, bases de datos e integraciones entre herramientas.' },
        { q: '¿Cuánto se demora?', a: 'Depende del alcance. Una solución puntual puede salir en una semana; un sistema digital con panel de administración toma varias más. En la primera llamada sale un plazo concreto por escrito.' },
        { q: '¿Tengo que pagar una mensualidad?', a: 'No hay una mensualidad obligatoria. El proyecto se cotiza con precio fijo según el alcance. Dominio, hosting u otros servicios externos se configuran a tu nombre y sus costos se explican antes de empezar. Mantenimiento y nuevos cambios pueden contratarse aparte si los necesitas.' },
        { q: '¿Trabajan con negocios fuera de Colombia?', a: 'Sí. Trabajamos de forma remota con negocios en Estados Unidos y el resto de Latinoamérica, en español o en inglés. El pago se coordina por transferencia internacional y el proceso es el mismo.' }
      ]
    },

    contact: {
      tag: 'Hablemos',
      title: '¿Qué necesita realmente tu negocio?',
      sub: 'Cuéntanos qué estás intentando resolver. Encontraremos la forma de convertir ese problema en una solución digital.',
      wa: 'Hablemos de tu negocio',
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
      tagline: 'No vendemos tecnología. Construimos soluciones.',
      built: 'Diseñado y programado a la medida.',
      rights: 'Todos los derechos reservados.'
    },

    ui: { langLabel: 'EN', menu: 'Menú', close: 'Cerrar' }
  },

  /* ---------------------------------------------------------- EN */
  en: {
    meta: {
      title: 'APEX — Digital solutions for businesses',
      desc: 'We build digital solutions around the problems of each business. From landing pages and catalogs to custom digital systems.'
    },

    nav: {
      solutions: 'Solutions',
      work: 'Work',
      process: 'Process',
      faq: 'FAQ',
      cta: 'Contact us'
    },

    hero: {
      eyebrow: 'Digital solutions studio',
      title1: 'We don’t sell technology.',
      titleAccent: 'We build',
      title2: 'solutions.',
      sub: 'We design and build digital solutions around the way each business actually works. From a single focused solution to a complete digital system.',
      cta1: 'Find out what your business needs',
      cta2: 'See our work',
      scroll: 'Scroll'
    },

    stats: [
      { n: '2',      label: 'projects built' },
      { n: '43',     label: 'products managed from a custom panel' },
      { n: '0',      label: 'templates: everything built to measure' },
      { n: 'Mobile', label: 'as the design priority' }
    ],

    trust: { label: 'Businesses already working with APEX' },

    problem: {
      tag: 'The problem',
      title: 'Every business has',
      titleAccent: 'a different problem.',
      body: 'Some need a professional digital presence. Others need to sell, capture customers, manage information or automate processes that today are done by hand. The problem is almost never “I need a website”: the problem is finding the right digital solution.',
      chipsLabel: 'The same problem, as it sounds in different businesses:',
      chips: [
        'Orders keep slipping through',
        'I have nowhere to show what I sell',
        'I update prices by hand in five places',
        'People ask me the same thing all day',
        'I don’t know what sells most',
        'My inventory lives in a notebook',
        'Every booking is a phone call',
        'My information online is out of date'
      ],
      chipReal: 'A solution built for yours',
      solution: 'That’s where APEX comes in.'
    },

    approach: {
      tag: 'Our approach',
      title: 'We build around',
      titleAccent: 'your business.',
      body: 'First we understand how your business works, what you need and where there is room to improve. Then we design and build the solution that actually makes sense for you.',
      commonLabel: 'The usual way',
      commonFlow: ['Client', 'Website'],
      apexLabel: 'How we work',
      apexFlow: ['Business', 'Problem', 'Analysis', 'Solution', 'Evolution'],
      statement: 'Technology is the means. The starting point is always the problem the business has.'
    },

    solutions: {
      tag: 'What we build',
      title: 'A solution for each problem.',
      sub: 'Not every business needs a complex system. And not every problem is solved with a page. We build exactly what the business needs.',
      items: [
        {
          step: '01',
          name: 'Focused solutions',
          desc: 'When the business needs something specific: to exist properly online, to show what it offers or to receive an enquiry.',
          tags: ['Landing pages', 'Digital catalogs', 'Information pages', 'Digital menus', 'Portfolios', 'Forms']
        },
        {
          step: '02',
          name: 'Functional solutions',
          desc: 'When the digital presence has to do more than inform: capture, calculate, schedule or connect tools to each other.',
          tags: ['Manageable catalogs', 'Bookings', 'Quote builders', 'Ordering systems', 'Lead capture', 'Automations']
        },
        {
          step: '03',
          name: 'Digital systems',
          desc: 'When the business needs a tool of its own to hold up its daily operation and grow along with it.',
          tags: ['Management and inventory', 'CRM', 'Admin panels', 'Sales systems', 'Databases', 'Complex integrations'],
          featured: true
        }
      ],
      highlight: 'Digital systems are where we are strongest.',
      note: 'These are not fixed packages: they are a way to explain the range of what we can build.'
    },

    applications: {
      tag: 'Applications',
      title: 'The problem changes. So does the solution.',
      sub: 'Examples of how a solution changes depending on the business. This is not a closed list.',
      items: [
        { name: 'Restaurants',           desc: 'Orders, digital menu, bookings, catalog management and automation of what is done by hand today.' },
        { name: 'Automotive',            desc: 'Vehicle inventory, catalog with filters, a page per unit and capture of interested buyers.' },
        { name: 'Professional services', desc: 'Digital presence, lead capture, appointment booking, forms and automated follow-up.' },
        { name: 'Retail',                desc: 'Product catalogs, orders, control of what is available and everyday management tools.' },
        { name: 'Local businesses',      desc: 'Online presence, direct contact, services, location and solutions built to fit them.' }
      ],
      ctaCard: {
        name: 'Does your business work differently?',
        desc: 'That is exactly why we build custom solutions. Tell us how yours works.',
        link: 'Let’s talk about your business'
      }
    },

    work: {
      tag: 'Work',
      title: 'Real projects. Real problems. Real solutions.',
      sub: 'Every project starts from a concrete problem. This is what was there, what we built and what it solves.',
      viewLive: 'View live',
      inProgress: 'In delivery',
      labelProblem: 'The problem',
      labelBuilt: 'What we built',
      labelSolves: 'What it solves'
    },

    cases: [
      {
        id: 'porton',
        name: 'El Portón Cajicá',
        kind: 'Ordering and management system',
        place: 'Cajicá, Colombia',
        year: '2026',
        problem: 'Orders arrived loose over chat. Each one came in incomplete, took two or three rounds of questions to assemble, and prices went stale in every catalog photo going around.',
        built: 'A system that assembles the complete order —with options, add-ons and per-product splits—, totals it and delivers it formatted along with the delivery details. Plus a panel where the business manages everything on its own.',
        solves: 'The order arrives ready to prepare, the business updates its own catalog, and for the first time there is data on what gets ordered, how much and when.',
        bullets: [
          '43 products with individual customization',
          'Cart that remembers the order if the customer leaves',
          'Per-product splits with a visual picker',
          'Panel with analytics, catalog editor and photo upload',
          'Multi-admin access with two-factor verification'
        ],
        mockTitle: 'CHEESE BACON',
        mockPrice: 'From $29.000',
        mockBtn: 'Customize'
      },
      {
        id: 'arepas',
        name: 'Arepas 1941',
        kind: 'Digital catalog + builder',
        place: 'Chía, Colombia',
        year: '2026',
        problem: 'They did not exist beyond Instagram: anyone looking them up found neither their offer nor their information. And explaining the possible combinations at every table ate up the team’s time.',
        built: 'A digital catalog that opens from a QR code, with a builder that calculates the price live while the customer puts together their own combination.',
        solves: 'The customer decides on their own without taking up anyone’s time, and the business stops depending on a photo to show what it sells.',
        bullets: [
          'Full catalog split by time of day',
          'Builder with 8 combinable options',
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
      title: 'The problem first. Technology after.',
      items: [
        { icon: 'search', name: 'We don’t reuse a generic solution', desc: 'Every business has a different structure. We start by understanding yours, not by applying something we already had lying around.' },
        { icon: 'hand',   name: 'We build around the business', desc: 'The solution adapts to how you work today. Not the other way around: nobody should change their operation to fit a tool.' },
        { icon: 'target', name: 'Every feature has a reason', desc: 'We don’t build for the sake of building. If a feature doesn’t solve something concrete it doesn’t go in: it costs money and gets in the way.' },
        { icon: 'grow',   name: 'Solutions that can grow', desc: 'What starts as a landing page can later become a complete tool. It is built with that in mind from the beginning.' },
        { icon: 'chat',   name: 'You don’t need to know technology', desc: 'You know your business. We translate its needs into a digital solution, in your language and without jargon.' },
        { icon: 'code',   name: 'The project stays under your control', desc: 'On handover you receive the agreed access to the solution and its tools. You are not tied to APEX to keep using it.' }
      ]
    },

    scope: {
      tag: 'Before we begin',
      title: 'Clear scope. No fine print.',
      intro: 'Your proposal states what is delivered, what your business manages and which external services may have a cost.',
      statement: 'You don’t need to know what technology you need. You know your business; we take care of translating its needs and problems into a digital solution.',
      groups: [
        {
          kind: 'yes',
          title: 'Usually included',
          items: [
            'Design and development of the agreed scope',
            'Setup of the solution and its content',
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
            'Integrations, automations and new features'
          ]
        },
        {
          kind: 'no',
          title: 'Your business remains in control of',
          items: [
            'The daily operation and the decisions of the business',
            'Customer service, payments and logistics',
            'Costs or rules of third-party platforms'
          ]
        }
      ]
    },

    process: {
      tag: 'Process',
      title: 'How we work',
      sub: 'Six steps. The first one has nothing to do with technology.',
      items: [
        { n: '01', name: 'We discover',  desc: 'We understand the business: what it sells, how it operates, what its goals are and where the problems are today.' },
        { n: '02', name: 'We analyze',   desc: 'We identify what can be solved or improved with technology, and what is better left exactly as it is.' },
        { n: '03', name: 'We design',    desc: 'We define the structure of the solution and how it will be used, around your brand and your way of working.' },
        { n: '04', name: 'We build',     desc: 'We develop the solution in blocks and you approve each one before we move on. There are never surprises at the end.' },
        { n: '05', name: 'We implement', desc: 'We put it into operation and walk you through it so you can handle the tools that were delivered.' },
        { n: '06', name: 'We evolve',    desc: 'As the business grows, the solution can grow with it. What was built small can be extended later.' }
      ]
    },

    faq: {
      tag: 'FAQ',
      title: 'What everyone asks',
      items: [
        { q: 'Do you work with any kind of business?', a: 'Yes. The solution adapts to the model, the processes and the needs of each business. What changes is not the type of company, it is the problem that has to be solved.' },
        { q: 'Do you only build websites?', a: 'No. A page can be the right solution for a specific problem, but we also build manageable catalogs, functional tools, automations and complete digital systems.' },
        { q: 'Do I have to know exactly what I need?', a: 'No. The process starts by understanding your business and working out which solution makes sense. If it turns out you need something simpler than you thought, we will tell you that too.' },
        { q: 'Can we start with something small?', a: 'Yes. A solution can start small and evolve as the needs of the business change. In fact that is usually the most sensible way to begin.' },
        { q: 'Do you build custom systems?', a: 'Yes. Custom digital systems are one of our main areas: management, inventory, admin panels, databases and integrations between tools.' },
        { q: 'How long does it take?', a: 'It depends on scope. A focused solution can ship in a week; a digital system with an admin panel takes several more. The first call ends with a concrete timeline in writing.' },
        { q: 'Do I have to pay a monthly fee?', a: 'There is no mandatory monthly fee. The project is quoted at a fixed price based on scope. Domain, hosting and other external services are set up in your name and their costs are explained before we start. Maintenance and new changes can be contracted separately if you need them.' },
        { q: 'Do you work with businesses outside Colombia?', a: 'Yes. We work remotely with businesses in the United States and across Latin America, in Spanish or English. Payment is arranged by international transfer and the process is the same.' }
      ]
    },

    contact: {
      tag: 'Let’s talk',
      title: 'What does your business actually need?',
      sub: 'Tell us what you are trying to solve. We will find a way to turn that problem into a digital solution.',
      wa: 'Let’s talk about your business',
      mail: 'Send an email',
      note: 'We reply the same day, in Spanish or English.',
      waFallback: 'Email us',
      waFallbackNote: 'No WhatsApp number is configured yet: this button opens your email app.',
      mailCopied: 'Email copied to clipboard:',
      mailManual: 'Write to us at:'
    },

    footer: {
      tagline: 'We don’t sell technology. We build solutions.',
      built: 'Designed and coded to measure.',
      rights: 'All rights reserved.'
    },

    ui: { langLabel: 'ES', menu: 'Menu', close: 'Close' }
  }
};

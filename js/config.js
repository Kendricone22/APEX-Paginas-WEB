/* ============================================================
   APEX — CONFIGURACIÓN
   ------------------------------------------------------------
   ESTO ES LO ÚNICO QUE TIENES QUE EDITAR TÚ.
   Cambia los datos de abajo y guarda. Nada más.
   ============================================================ */

window.APEX_CONFIG = {

  /* --- TU WHATSAPP ---------------------------------------------
     Formato internacional SIN + ni espacios ni guiones.
     Ejemplo Colombia: 573001234567
     Si lo dejas vacío, todos los botones de WhatsApp usan el correo
     automáticamente (la página nunca queda con un enlace roto).      */
  whatsapp: '573214429097',

  /* --- TU CORREO ----------------------------------------------- */
  email: 'Jesusrossew12@gmail.com',

  /* --- REDES (opcional) ----------------------------------------
     Deja el string vacío '' para ocultar el enlace por completo.    */
  instagram: '',
  linkedin: '',

  /* --- CIUDAD / UBICACIÓN -------------------------------------- */
  location: 'Cajicá, Colombia',

  /* --- MOVIMIENTO DE LA ESCENA 3D -------------------------------
     'always' → la figura del hero gira siempre.
     'auto'   → obedece al ajuste "reducir movimiento" del sistema
                (en Windows: Configuración › Accesibilidad › Efectos
                visuales › Efectos de animación).

     Solo afecta a la escena 3D. El grano, el cursor, el magnetismo y
     las apariciones al hacer scroll SIEMPRE obedecen al sistema, así
     que quien pida menos movimiento igual recibe una página tranquila:
     lo único que se mueve es una figura lenta que no reacciona al
     scroll de forma brusca.                                          */
  motion: 'always',

  /* --- MENSAJE PRECARGADO DEL WHATSAPP --------------------------
     No pide "cotización": abre una conversación de diagnóstico. Llega
     con los cuatro datos que hacen falta para saber qué necesita el
     negocio antes de hablar de alcance o de precio.                   */
  waMessage: {
    es: 'Hola APEX. Tengo un negocio de comida y quiero mejorar cómo recibo los pedidos.\n\n' +
        '• Negocio:\n' +
        '• Ciudad:\n' +
        '• Cómo recibo pedidos hoy:\n' +
        '• Qué me gustaría mejorar:',
    en: 'Hi APEX. I run a food business and I want to improve how I take orders.\n\n' +
        '• Business:\n' +
        '• City:\n' +
        '• How I take orders today:\n' +
        '• What I would like to improve:'
  }
};

/**
 * Configuración central de Ferretería Zelaya.
 * Todos los datos aquí son los proporcionados por el negocio.
 * Cambiar los valores de este archivo actualiza toda la página.
 */
window.CONFIG = {
  nombre: 'Ferretería Zelaya',
  eslogan: 'Todo lo que necesitas para construir',

  // Número proporcionado. Se guarda solo con dígitos para wa.me.
  whatsapp: '50370455139',
  telefono: '50370455139',
  telefonoVisible: '+503 7045 5139',

  direccion: 'Polígono 18, San Sebastián Salitrillo, Santa Ana, El Salvador',
  horario: 'Domingo a viernes, 7:00 a.m. a 5:00 p.m.',

  // URL pública definitiva (Vercel). El generador de QR la precarga automáticamente.
  sitioUrl: 'https://ferreteria-zelaya.vercel.app/',

  mapsQuery: 'Polígono 18, San Sebastián Salitrillo, Santa Ana, El Salvador',

  redes: [
    { nombre: 'WhatsApp', icono: 'bi-whatsapp', url: 'https://wa.me/50370455139' }
  ],

  mensajes: {
    bienvenida: 'Hola, Ferretería Zelaya. He visitado su página web y me gustaría obtener información sobre sus productos.',
    cotizacion: 'Hola, Ferretería Zelaya. Me gustaría solicitar una cotización.',
    producto: function (nombre) {
      return 'Hola, Ferretería Zelaya. Estoy interesado en el producto: ' + nombre +
        '. ¿Podrían brindarme más información sobre su precio y disponibilidad?';
    }
  }
};

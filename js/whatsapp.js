/**
 * Integración con WhatsApp.
 * Construye enlaces wa.me con el número en formato internacional sin signos.
 * Todos los mensajes se codifican con encodeURIComponent().
 */
(function () {
  'use strict';

  function numeroLimpio() {
    return String(window.CONFIG.whatsapp || '').replace(/\D/g, '');
  }

  function buildUrl(mensaje) {
    var numero = numeroLimpio();
    var url = 'https://wa.me/' + numero;
    if (mensaje) {
      url += '?text=' + encodeURIComponent(mensaje);
    }
    return url;
  }

  function aplicar(id, mensaje, ariaLabel) {
    var elemento = document.getElementById(id);
    if (!elemento) return;
    elemento.href = buildUrl(mensaje);
    elemento.target = '_blank';
    elemento.rel = 'noopener noreferrer';
    if (ariaLabel) elemento.setAttribute('aria-label', ariaLabel);
  }

  function bindProducto(boton, nombre) {
    boton.href = buildUrl(window.CONFIG.mensajes.producto(nombre));
    boton.target = '_blank';
    boton.rel = 'noopener noreferrer';
    boton.setAttribute('aria-label', 'Consultar ' + nombre + ' por WhatsApp');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var mensajes = window.CONFIG.mensajes;

    aplicar('heroWhatsapp', mensajes.bienvenida, 'Contactar por WhatsApp');
    aplicar('navWhatsapp', mensajes.bienvenida, 'Contactar por WhatsApp');
    aplicar('floatWhatsapp', mensajes.bienvenida, 'Contactar a Ferretería Zelaya por WhatsApp');
    aplicar('footerWhatsapp', mensajes.bienvenida, 'Contactar por WhatsApp');
    aplicar('contactWhatsapp', mensajes.bienvenida, 'Iniciar conversación por WhatsApp');

    aplicar('quoteBtn', mensajes.cotizacion, 'Solicitar cotización por WhatsApp');
    aplicar('ctaWhatsapp', mensajes.cotizacion, 'Solicitar cotización por WhatsApp');
  });

  window.Whatsapp = {
    buildUrl: buildUrl,
    bindProducto: bindProducto,
    mensajes: window.CONFIG.mensajes
  };
})();

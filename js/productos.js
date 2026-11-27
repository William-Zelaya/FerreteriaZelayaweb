/**
 * Catálogo visual de Ferretería Zelaya.
 * ARCHIVO INDEPENDIENTE: edita este arreglo para cambiar productos, categorías,
 * descripciones, imágenes, marca o precios. No se necesita base de datos.
 *
 * Las fotografías están guardadas en img/productos/ y muestran exactamente
 * el producto indicado (créditos y licencias en img/productos/CREDITOS.md).
 *
 * marca: texto OPCIONAL. Se muestra como "Marca: ..." en la tarjeta.
 * precio: texto OPCIONAL. Los precios son referenciales; el precio final
 * se confirma por WhatsApp.
 */
(function () {
  'use strict';

  var IMG = 'img/productos/';

  window.CATEGORIAS = [
    'Todos',
    'Herramientas',
    'Construcción',
    'Electricidad',
    'Fontanería',
    'Pinturas',
    'Tornillería',
    'Accesorios'
  ];

  window.PRODUCTOS = [
    {
      nombre: 'Taladro percutor inalámbrico',
      categoria: 'Herramientas',
      descripcion: 'Taladro eléctrico inalámbrico para perforar y atornillar en diferentes materiales.',
      imagen: IMG + 'taladro-percutor.jpg',
      marca: 'Total',
      precio: '$45.00'
    },
    {
      nombre: 'Martillo de carpintero',
      categoria: 'Herramientas',
      descripcion: 'Martillo de uña para clavado, extracción de clavos y trabajos de carpintería.',
      imagen: IMG + 'martillo-carpintero.jpg',
      precio: 'Desde $9.50'
    },
    {
      nombre: 'Set de llaves y dados',
      categoria: 'Herramientas',
      descripcion: 'Juego de llaves de dados con sus accesorios para tuercas y pernos.',
      imagen: IMG + 'set-llaves-dados.jpg'
    },
    {
      nombre: 'Cinta métrica 5 m',
      categoria: 'Construcción',
      descripcion: 'Cinta métrica retráctil para medir con rapidez en obras, cortes y armado de muebles.',
      imagen: IMG + 'cinta-metrica.jpg',
      precio: 'Desde $6.00'
    },
    {
      nombre: 'Nivel de burbuja',
      categoria: 'Construcción',
      descripcion: 'Nivel de burbuja para comprobar superficies horizontales y verticales.',
      imagen: IMG + 'nivel-burbuja.jpg'
    },
    {
      nombre: 'Guantes de trabajo',
      categoria: 'Construcción',
      descripcion: 'Guantes de cuero para proteger las manos durante labores de construcción y reparación.',
      imagen: IMG + 'guantes-trabajo.jpg',
      precio: 'Desde $4.50'
    },
    {
      nombre: 'Enchufe universal',
      categoria: 'Electricidad',
      descripcion: 'Enchufe / tomacorriente para instalaciones eléctricas domiciliarias y comerciales.',
      imagen: IMG + 'enchufe.jpg',
      precio: 'Desde $2.75'
    },
    {
      nombre: 'Cable eléctrico',
      categoria: 'Electricidad',
      descripcion: 'Cable eléctrico para tendidos internos y conexiones de uso general.',
      imagen: IMG + 'cable-electrico.jpg'
    },
    {
      nombre: 'Tubería PVC',
      categoria: 'Fontanería',
      descripcion: 'Tubos de PVC para conducción de agua e instalaciones sanitarias.',
      imagen: IMG + 'tuberia-pvc.png',
      precio: 'Desde $3.20'
    },
    {
      nombre: 'Llave de paso',
      categoria: 'Fontanería',
      descripcion: 'Válvula de bola para controlar el paso de agua en la instalación.',
      imagen: IMG + 'llave-paso.jpg'
    },
    {
      nombre: 'Pintura látex interior',
      categoria: 'Pinturas',
      descripcion: 'Pintura en lata para paredes y techos en ambientes interiores.',
      imagen: IMG + 'pintura-latex.jpg',
      precio: 'Desde $18.00'
    },
    {
      nombre: 'Rodillo y brochas',
      categoria: 'Pinturas',
      descripcion: 'Rodillo y brocha para aplicar pintura en superficies grandes y detalles.',
      imagen: IMG + 'rodillo-brochas.jpg'
    },
    {
      nombre: 'Tornillos, tuercas y arandelas',
      categoria: 'Tornillería',
      descripcion: 'Elementos de fijación en distintas medidas para madera, metal y más.',
      imagen: IMG + 'tornillos-tuercas.jpg',
      precio: 'Desde $1.50'
    },
    {
      nombre: 'Anclajes y tacos',
      categoria: 'Tornillería',
      descripcion: 'Tacos universales para fijar tornillos en muros, concreto y paneles.',
      imagen: IMG + 'tacos-anclajes.jpg'
    },
    {
      nombre: 'Maletín de herramientas',
      categoria: 'Accesorios',
      descripcion: 'Caja de herramientas para organizar y transportar herramientas de uso diario.',
      imagen: IMG + 'maletin-herramientas.jpg',
      precio: 'Desde $22.00'
    },
    {
      nombre: 'Escuadra de carpintero',
      categoria: 'Accesorios',
      descripcion: 'Escuadra para trazar y comprobar ángulos rectos con precisión.',
      imagen: IMG + 'escuadra-carpintero.jpg'
    }
  ];
})();

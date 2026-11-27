/**
 * Lógica principal de la página de Ferretería Zelaya.
 * Sin backend, sin base de datos: todo se renderiza en el navegador.
 */
(function () {
  'use strict';

  var estado = {
    filtro: 'Todos'
  };

  function porId(id) {
    return document.getElementById(id);
  }

  function ponerTexto(id, texto) {
    var el = porId(id);
    if (el) el.textContent = texto;
  }

  function escapar(texto) {
    return String(texto == null ? '' : texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Información del negocio ---------- */
  function inicializarInfo() {
    ponerTexto('contactWhatsappNumber', CONFIG.telefonoVisible);
    ponerTexto('contactPhone', CONFIG.telefonoVisible);
    ponerTexto('contactAddress', CONFIG.direccion);
    ponerTexto('aboutAddress', CONFIG.direccion);
    ponerTexto('contactHours', CONFIG.horario);
    ponerTexto('year', new Date().getFullYear());

    var maps = porId('mapsLink');
    if (maps) {
      maps.href = 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(CONFIG.mapsQuery);
    }

    var redes = porId('socialLinks');
    if (redes) {
      redes.innerHTML = CONFIG.redes.map(function (r) {
        var url = /whatsapp/i.test(r.nombre)
          ? Whatsapp.buildUrl(CONFIG.mensajes.bienvenida)
          : r.url;
        return '<a href="' + escapar(url) + '" target="_blank" rel="noopener noreferrer">' +
          '<i class="bi ' + escapar(r.icono) + '"></i> ' + escapar(r.nombre) + '</a>';
      }).join('');
    }
  }

  /* ---------- Navegación ---------- */
  function inicializarNav() {
    var nav = porId('mainNav');
    window.addEventListener('scroll', function () {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    var enlaces = document.querySelectorAll('.navbar-nav .nav-link');
    var secciones = document.querySelectorAll('main section[id]');
    if (!('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        enlaces.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entrada.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });

    secciones.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Animaciones de entrada ---------- */
  function inicializarReveal() {
    var elementos = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elementos.forEach(function (e) { e.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.1 });

    elementos.forEach(function (e) { observer.observe(e); });
  }

  /* ---------- Catálogo ---------- */
  function renderizarFiltros() {
    var contenedor = porId('filtros');
    contenedor.innerHTML = CATEGORIAS.map(function (cat, i) {
      return '<button type="button" class="filtro-btn' + (i === 0 ? ' activo' : '') +
        '" data-cat="' + escapar(cat) + '">' + escapar(cat) + '</button>';
    }).join('');

    contenedor.addEventListener('click', function (e) {
      var boton = e.target.closest('.filtro-btn');
      if (!boton) return;
      estado.filtro = boton.getAttribute('data-cat');
      contenedor.querySelectorAll('.filtro-btn').forEach(function (b) {
        b.classList.toggle('activo', b === boton);
      });
      renderizarProductos();
    });
  }

  function renderizarProductos() {
    var grid = porId('productosGrid');
    var lista = estado.filtro === 'Todos'
      ? PRODUCTOS
      : PRODUCTOS.filter(function (p) { return p.categoria === estado.filtro; });

    if (!lista.length) {
      grid.innerHTML = '<div class="col-12"><div class="alert alert-info mb-0">' +
        'No hay productos registrados en esta categoría. Escríbenos por WhatsApp para consultar.</div></div>';
      return;
    }

    grid.innerHTML = lista.map(function (p) {
      var marca = p.marca
        ? '<span class="product-brand">Marca: ' + escapar(p.marca) + '</span>'
        : '';
      var precio = p.precio
        ? '<span class="price-badge">' + escapar(p.precio) + '</span>'
        : '';
      return '' +
        '<div class="col-12 col-sm-6 col-lg-4">' +
          '<article class="card product-card">' +
            '<div class="position-relative">' +
              '<img class="product-img" src="' + escapar(p.imagen) + '" alt="' + escapar(p.nombre) +
                '" loading="lazy" onerror="this.src=\'img/logo.png\'">' +
              '<span class="product-cat">' + escapar(p.categoria) + '</span>' +
            '</div>' +
            '<div class="card-body product-body">' +
              '<h3 class="product-title">' + escapar(p.nombre) + '</h3>' +
              marca +
              '<p class="product-desc">' + escapar(p.descripcion) + '</p>' +
              precio +
              '<a class="btn btn-consulta" href="#" target="_blank" rel="noopener noreferrer" ' +
                'data-producto="' + escapar(p.nombre) + '">' +
                '<i class="bi bi-whatsapp"></i> CONSULTAR POR WHATSAPP' +
              '</a>' +
            '</div>' +
          '</article>' +
        '</div>';
    }).join('');

    grid.querySelectorAll('[data-producto]').forEach(function (boton) {
      Whatsapp.bindProducto(boton, boton.getAttribute('data-producto'));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    inicializarInfo();
    inicializarNav();
    inicializarReveal();
    renderizarFiltros();
    renderizarProductos();
  });
})();

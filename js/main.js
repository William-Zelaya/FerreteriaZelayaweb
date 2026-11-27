/**
 * Lógica principal de la página de Ferretería Zelaya.
 * Sin backend, sin base de datos: todo se renderiza en el navegador.
 */
(function () {
  'use strict';

  var estado = {
    filtro: 'Todos',
    qrSvg: '',
    qrUrl: '',
    qrToken: 0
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

    if (CONFIG.sitioUrl) porId('qrUrl').value = CONFIG.sitioUrl;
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
      var precio = p.precioEjemplo
        ? '<span class="price-badge"><small>Precio de ejemplo</small>' +
          escapar(p.precioEjemplo) + '</span>'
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

  /* ---------- Código QR ---------- */
  function inicializarQR() {
    var input = porId('qrUrl');
    var canvas = porId('qrCanvas');
    var placeholder = porId('qrPlaceholder');
    var status = porId('qrStatus');
    var badge = porId('qrModeBadge');
    var logoCheck = porId('qrLogo');
    var sizeSelect = porId('qrSize');
    var btnGenerar = porId('qrGenerate');
    var btnPng = porId('qrDownloadPng');
    var btnSvg = porId('qrDownloadSvg');
    var btnDemo = porId('qrDemo');

    var svgHost = document.createElement('div');
    svgHost.id = 'qrSvgHost';
    svgHost.style.position = 'absolute';
    svgHost.style.left = '-9999px';
    document.body.appendChild(svgHost);

    function mensaje(texto, ok) {
      status.textContent = texto;
      status.className = 'qr-status ' + (ok ? 'ok' : 'err');
    }

    function validar(valor) {
      var texto = (valor || '').trim();
      if (!texto) return { error: 'Ingresa la URL pública de la página antes de generar el QR.' };
      if (/localhost|127\.0\.0\.1|\[::1\]|file:\/\//i.test(texto)) {
        return { error: 'No uses localhost, 127.0.0.1 ni archivos locales. Publica la página y usa la URL pública.' };
      }
      try {
        var url = new URL(texto);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
          return { error: 'La URL debe comenzar con https:// o http://' };
        }
        return { url: url.href };
      } catch (e) {
        return { error: 'La URL no es válida. Ejemplo: https://tusitio.github.io/ferreteria-zelaya/' };
      }
    }

    function rectanguloRedondeado(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function dimensionesLogo(tamano) {
      var lado = Math.round(tamano * 0.17);
      var padding = Math.max(2, Math.round(lado * 0.06));
      var radio = Math.max(2, Math.round(lado * 0.16));
      return {
        lado: lado,
        padding: padding,
        radio: radio,
        x: (tamano - lado) / 2,
        y: (tamano - lado) / 2
      };
    }

    function overlaySvg(tamano) {
      var d = dimensionesLogo(tamano);
      return '<rect x="' + (d.x - d.padding) + '" y="' + (d.y - d.padding) +
          '" width="' + (d.lado + d.padding * 2) + '" height="' + (d.lado + d.padding * 2) +
          '" rx="' + d.radio + '" fill="#FFFFFF"/>' +
        '<image href="' + window.LOGO_DATA_URL + '" x="' + d.x + '" y="' + d.y +
          '" width="' + d.lado + '" height="' + d.lado + '"/>';
    }

    /* Dibuja el QR directamente desde la matriz: nitidez garantizada a cualquier resolución. */
    function dibujarCanvas(qr, size) {
      var ctx = canvas.getContext('2d');
      canvas.width = size;
      canvas.height = size;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, size, size);

      var modulos = qr.getModuleCount();
      var margen = 4;
      var total = modulos + margen * 2;
      ctx.fillStyle = '#111111';
      for (var fila = 0; fila < modulos; fila++) {
        for (var col = 0; col < modulos; col++) {
          if (!qr.isDark(fila, col)) continue;
          var x1 = Math.floor((col + margen) * size / total);
          var x2 = Math.floor((col + margen + 1) * size / total);
          var y1 = Math.floor((fila + margen) * size / total);
          var y2 = Math.floor((fila + margen + 1) * size / total);
          ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
        }
      }
    }

    function dibujarLogo(size, alTerminar) {
      if (!logoCheck.checked || !window.LOGO_DATA_URL) {
        alTerminar();
        return;
      }
      var img = new Image();
      img.onload = function () {
        var ctx = canvas.getContext('2d');
        var d = dimensionesLogo(size);
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        rectanguloRedondeado(ctx,
          d.x - d.padding, d.y - d.padding,
          d.lado + d.padding * 2, d.lado + d.padding * 2, d.radio);
        ctx.fill();
        ctx.drawImage(img, d.x, d.y, d.lado, d.lado);
        ctx.restore();
        alTerminar();
      };
      img.onerror = alTerminar;
      img.src = window.LOGO_DATA_URL;
    }

    function generar(url, esDemo) {
      var size = parseInt(sizeSelect.value, 10) || 2048;
      var token = ++estado.qrToken;
      var errorSvg = '';

      btnPng.disabled = true;
      btnSvg.disabled = true;
      mensaje('Generando código QR...', true);

      var qr;
      try {
        qr = qrcode(0, 'H');
        qr.addData(url);
        qr.make();
      } catch (err) {
        mensaje('No se pudo generar el QR: ' + (err && err.message ? err.message : err), false);
        return;
      }

      dibujarCanvas(qr, size);

      try {
        var cellSize = 10;
        var tamanoSvg = qr.getModuleCount() * cellSize + cellSize * 8;
        var svg = qr.createSvgTag({
          cellSize: cellSize,
          margin: cellSize * 4,
          scalable: false,
          alt: 'Código QR de Ferretería Zelaya'
        })
          .replace(/fill="black"/g, 'fill="#111111"')
          .replace(/fill="white"/g, 'fill="#FFFFFF"');

        if (logoCheck.checked && window.LOGO_DATA_URL) {
          svg = svg.replace('</svg>', overlaySvg(tamanoSvg) + '</svg>');
        }
        estado.qrSvg = svg;
        svgHost.innerHTML = svg;
        btnSvg.disabled = false;
      } catch (err) {
        estado.qrSvg = '';
        svgHost.innerHTML = '';
        errorSvg = err && err.message ? err.message : String(err);
      }

      dibujarLogo(size, function () {
        if (token !== estado.qrToken) return;
        estado.qrUrl = url;
        placeholder.style.display = 'none';
        btnPng.disabled = false;
        badge.textContent = esDemo ? 'URL de ejemplo' : 'Listo para descargar';
        var texto = esDemo
          ? 'QR de ejemplo generado. Sustituye la URL por la definitiva antes de imprimir.'
          : 'QR generado correctamente con la URL pública. Ya puedes descargarlo en PNG o SVG.';
        mensaje(errorSvg ? texto + ' (SVG no disponible: ' + errorSvg + ')' : texto,
          !esDemo && !errorSvg);
      });
    }

    btnGenerar.addEventListener('click', function () {
      var resultado = validar(input.value);
      if (resultado.error) {
        mensaje(resultado.error, false);
        return;
      }
      generar(resultado.url, false);
    });

    btnDemo.addEventListener('click', function () {
      input.value = 'https://ejemplo.com/ferreteria-zelaya';
      generar(input.value, true);
    });

    function descargar(blob, nombre) {
      var href = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = href;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(href); }, 1500);
    }

    btnPng.addEventListener('click', function () {
      canvas.toBlob(function (blob) {
        if (blob) descargar(blob, 'ferreteria-zelaya-qr.png');
      }, 'image/png');
    });

    btnSvg.addEventListener('click', function () {
      if (!estado.qrSvg) return;
      descargar(new Blob([estado.qrSvg], { type: 'image/svg+xml;charset=utf-8' }),
        'ferreteria-zelaya-qr.svg');
    });

    logoCheck.addEventListener('change', function () {
      if (!estado.qrUrl) return;
      generar(estado.qrUrl, /ejemplo\.com/i.test(estado.qrUrl));
    });

    if (CONFIG.sitioUrl) {
      var inicial = validar(CONFIG.sitioUrl);
      if (!inicial.error) generar(inicial.url, false);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    inicializarInfo();
    inicializarNav();
    inicializarReveal();
    renderizarFiltros();
    renderizarProductos();
    inicializarQR();
  });
})();

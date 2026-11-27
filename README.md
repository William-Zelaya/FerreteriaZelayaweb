# Ferretería Zelaya — página web estática + QR

Página de presentación digital para **Ferretería Zelaya**, construida únicamente con **HTML5, CSS3, JavaScript y Bootstrap 5**.

- ❌ Sin base de datos
- ❌ Sin PHP
- ❌ Sin backend
- ❌ Sin autenticación
- ✅ Funciona en GitHub Pages, Netlify, Vercel o cualquier hosting estático
- ✅ Prioridad: contacto por WhatsApp en un clic

---

## 1. Ejecutar en local

Hay dos formas:

### Opción A — abrir directamente
Abre `index.html` con doble clic. La mayor parte funciona, pero algunos navegadores limitan ciertas descargas con `file://`.

### Opción B — servidor local (recomendado)
Desde la carpeta del proyecto:

```powershell
python -m http.server 8080
```

Luego visita:

```
http://localhost:8080
```

Si tienes Node.js:

```bash
npx serve .
```

> Las 16 fotos de productos están incluidas en `img/productos/` (funcionan sin internet). Las imágenes del banner y de la sección “Nosotros” se cargan desde Unsplash. Las librerías están incluidas en `css/` y `js/vendor/`.

---

## 2. Estructura

```
ferreteria-zelaya/
├── index.html
├── css/
│   ├── bootstrap.min.css
│   ├── bootstrap-icons.min.css
│   ├── fonts/            # fuentes de Bootstrap Icons (locales)
│   └── styles.css        # diseño personalizado
├── js/
│   ├── config.js         # datos del negocio (número, dirección, horario, URL)
│   ├── logo-data.js      # logo en base64 para incrustar en el QR (generado)
│   ├── whatsapp.js       # enlaces wa.me con mensajes codificados
│   ├── productos.js      # catálogo editable
│   ├── main.js           # renderizado, filtros y generador de QR
│   └── vendor/           # Bootstrap y qrcode-generator (locales, sin CDN)
├── img/
│   ├── logo.png          # logotipo provisional
│   ├── productos/        # fotos reales de cada producto + CREDITOS.md
│   └── banners/
├── generar_logo.ps1      # regenera logo.png y logo-data.js
└── README.md
```

---

## 3. Configurar los datos del negocio

Edita `js/config.js`:

```js
whatsapp: '50370455139',        // solo dígitos, con código de país 503
telefonoVisible: '+503 7045 5139',
direccion: 'Polígono 18, San Sebastián Salitrillo, Santa Ana, El Salvador',
horario: 'Domingo a viernes, 7:00 a.m. a 5:00 p.m.',
sitioUrl: ''                    // se llena DESPUÉS de publicar
```

El enlace de WhatsApp se construye así:

```
https://wa.me/50370455139?text=MENSAJE_CODIFICADO
```

Todos los mensajes usan `encodeURIComponent()`. El número se limpia con `replace(/\D/g, '')`, por lo que aceptar `+503 7045 5139` o `503-7045-5139` sin problema.

### Mensajes disponibles
- Bienvenida: botones de hero, menú, contacto, botón flotante y footer.
- Cotización: botón “Solicitar cotización” del catálogo y la banda roja.
- Producto: botón de cada tarjeta, con el nombre del producto incluido.

---

## 4. Editar productos

Edita el arreglo `PRODUCTOS` en `js/productos.js`:

```js
{
  nombre: 'Taladro percutor inalámbrico',
  categoria: 'Herramientas',
  descripcion: 'Texto del producto.',
  imagen: 'URL de la foto',
  precioEjemplo: 'Desde $65.00'   // opcional
}
```

Categorías disponibles: `Herramientas`, `Construcción`, `Electricidad`, `Fontanería`, `Pinturas`, `Tornillería`, `Accesorios`.

Los precios siempre se muestran con la etiqueta **“Precio de ejemplo”** y una nota aclaratoria. No son precios reales ni inventario confirmado.

Cada producto usa una foto real guardada en `img/productos/` que muestra exactamente el artículo indicado (por ejemplo, el martillo muestra un martillo). Si reemplazas una imagen, coloca el archivo en esa carpeta, actualiza la ruta en `productos.js` y su línea en `img/productos/CREDITOS.md` (las fotos actuales provienen de Wikimedia Commons con licencias CC/dominio público).

---

## 5. Generar el código QR

1. Publica la página (paso 6).
2. Copia la URL pública definitiva, por ejemplo:
   `https://tusuario.github.io/ferreteria-zelaya/`
3. Entra a la sección **Código QR** de la página.
4. Pega la URL y pulsa **Generar código QR**.
5. Descarga el **PNG** (hasta 4096 px) o el **SVG**.

El QR usa:
- Corrección de errores **H** (alta).
- Colores negro sobre blanco.
- Logotipo opcional en el centro (se puede desactivar).
- Zona de silencio para impresión.

> No generes el QR definitivo con `localhost`, `127.0.0.1` ni `file://`. La página lo bloquea a propósito. El botón **“Probar con URL de ejemplo”** solo sirve para verificar que el generador funciona.

Si publicas en otra URL, actualiza también `sitioUrl` en `js/config.js` para que el campo venga precargado.

---

## 6. Publicar gratis

### GitHub Pages

1. Crea un repositorio, por ejemplo `ferreteria-zelaya`.
2. Sube todos los archivos de esta carpeta.
3. En GitHub: **Settings → Pages → Source → Deploy from a branch → main / root → Save**.
4. Espera un minuto. La URL será:
   `https://TU-USUARIO.github.io/ferreteria-zelaya/`
5. Pega esa URL en `js/config.js` (`sitioUrl`) y vuelve a subir el archivo.
6. Genera el QR definitivo desde la sección **Código QR**.

### Netlify

1. Entra a [netlify.com](https://www.netlify.com/) y elige **Add new site → Import an existing project**.
2. Conecta tu repositorio de GitHub.
3. Build command: **dejar vacío**. Publish directory: **`.`** (raíz).
4. Publica. Netlify te dará una URL como:
   `https://ferreteria-zelaya.netlify.app`
5. Actualiza `sitioUrl` en `js/config.js` y generar el QR con esa URL.

---

## 7. Reemplazar el logotipo provisional

El logo actual es provisional, creado con los colores rojo, negro y blanco.

1. Reemplaza `img/logo.png` por el logo real ( PNG con fondo transparente, idealmente 512×512 ).
2. Si quieres que el nuevo logo aparezca también en el centro del QR:
   - Ejecuta `powershell -ExecutionPolicy Bypass -File generar_logo.ps1`
   - Ese script regenera `img/logo.png` y `js/logo-data.js`.
   - Si ya pusiste tu propio logo, el script lo sobrescribirá: guarda una copia antes o edita solo `js/logo-data.js` con el base64 de tu logo.

---

## 8. Verificación recomendada antes de imprimir QR

- Escanear el QR con dos teléfonos distintos (Android y iPhone).
- Confirmar que abre la URL pública (no localhost).
- Probar los 5 botones de WhatsApp desde el celular.
- Probar un filtro de categoría y la consulta de un producto.
- Descargar el PNG y el SVG y verificar que se vean nítidos.
